<!--
Source: dsa-all-course.html
Title: DSA All Course | TechToday
Description: Data structures and algorithms from basic to advanced: arrays, lists, hashing, trees, heaps, tries, range queries and graphs, then array patterns, sorting, searching, strings, backtracking, greedy, graph algorithms and dynamic programming.
Theme-color: #0b0d10
Stylesheets: dsa-study.css, ../../site-header.css
Scripts: dsa-all-viz.js, dsa-all-walk.js, dsa-study.js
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

> **Interactive animation:** `all-t01-more-amortized`

<a id="1-time-space-complexity-using-constraints-to-choose-an-approach"></a>

#### Using constraints to choose an approach

1. A judge or service typically allows around `10^7` to `10^8` simple steps per second.
2. `N <= 20` permits `O(2^N)`: subsets and bitmasks.
3. `N <= 500` permits `O(N^3)`; `N <= 5,000` permits `O(N^2)`.
4. `N <= 10^6` needs `O(N log N)` or `O(N)`.
5. `N` around `10^18` needs `O(log N)` or a formula.

> **Interactive animation:** `all-t01-budget`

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

```javascript
function countHalvings(n) {
    let steps = 0;
    while (n > 1) {
        n = Math.floor(n / 2);   // the problem halves, so the loop runs log2(n) times
        steps++;
    }
    return steps;
}

console.log(countHalvings(1024));  // 10
console.log(countHalvings(1_000_000));  // 19
```

> **Interactive animation:** `code 1-c1`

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

> **Interactive animation:** `all-t01-halving` with `code 1-q1`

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

> **Interactive animation:** `all-t01-pairing` with `code 1-q2`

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

> **Interactive animation:** `all-t01-amortized` with `code 1-q3`

<a id="unit-2"></a>

## Unit 2 — Data Structures · Arrays, Matrices & Strings

Contiguous storage: the structure behind most problems and most other structures.

<a id="2-arrays-subarrays"></a>

## 2. Arrays & Subarrays

### Theory

- **Read by index** `O(1)` <!-- great -->
- **Append** `O(1) amortized` <!-- great -->
- **Insert or delete in the middle** `O(N)` <!-- bad -->
- **Search unsorted** `O(N)` <!-- bad -->

An array stores elements side by side in one block of memory. Because every slot has the same size, the machine finds element `i` with one calculation: `base + i * size`. That is why reading any index costs `O(1)`.

1. **Indexes start at 0.** The last valid index is `N - 1`.
2. **Static arrays** have a fixed length. **Dynamic arrays**, such as Python `list` and JavaScript `Array`, grow by copying into a larger block.
3. **Inserting or deleting in the middle shifts** every element after it, so it costs `O(N)`.
4. **Working at the end is cheap.** `append` and `pop` touch one slot.
5. **Overwriting is cheap.** If order does not matter, delete by copying the last element into the gap and popping the end.

> **Interactive animation:** `all-t02-insert`

<a id="2-arrays-subarrays-subarrays"></a>

#### Subarrays

1. A **subarray** is a contiguous slice `A[start..end]`. Its length is `end - start + 1`.
2. An array of `N` elements has `N(N + 1) / 2` subarrays: `N` start at index 0, `N - 1` at index 1, and so on.
3. A **subsequence** keeps the order but may skip elements. There are `2^N` of those, so do not mix the two words up.

```text
A = [3, 1, 4]
Subarrays      [3] [3,1] [3,1,4] [1] [1,4] [4]    -> 3 * 4 / 2 = 6
Subsequence    [3, 4] is a subsequence but not a subarray
```

> **Interactive animation:** `all-t02-more-subarrays`

```python
nums = [10, 20, 30, 40]
nums.append(50)       # O(1) amortized
nums.insert(1, 15)    # O(N): shifts 20, 30, 40, 50
print(nums)  # [10, 15, 20, 30, 40, 50]
nums.pop()            # O(1)
del nums[0]           # O(N): shifts everything left
print(nums)  # [15, 20, 30, 40]
print(nums[1:3])      # a slice copies its elements, O(k)  # [20, 30]
```

```javascript
const nums = [10, 20, 30, 40];
nums.push(50);              // O(1) amortized
nums.splice(1, 0, 15);      // O(N): shifts 20, 30, 40, 50
console.log(nums);  // [ 10, 15, 20, 30, 40, 50 ]
nums.pop();                 // O(1)
nums.shift();               // O(N): shifts everything left
console.log(nums);  // [ 15, 20, 30, 40 ]
console.log(nums.slice(1, 3));  // a slice copies its elements, O(k)  // [ 20, 30 ]
```

> **Interactive animation:** `code 2-c1`

> **Analogy** 🎟️
>
> **Picture it — numbered cinema seats**
>
> Knowing your seat number takes you straight to it, which is indexing. Squeezing a friend into the middle of a full row makes everyone after them stand up and move one seat along, which is insertion.

<a id="2-arrays-subarrays-how-to-approach-array-problems"></a>

#### How to approach array problems

1. Ask whether the array is **sorted**. If it is, think of two pointers or binary search.
2. Ask whether the answer is a **contiguous** piece. If it is, think of prefix sums, a sliding window or Kadane's algorithm.
3. Ask whether you may **change the array**. If you can, a read pointer and a write pointer often remove the need for extra memory.
4. Draw the row of boxes and mark what is already finished. The boundary between finished and unfinished is your invariant.

- **Strength — Fast access and cache friendly.** Neighbouring elements load together, so a linear scan is very quick in practice.
- **Weakness — Rigid layout.** Inserting, deleting at the front, or growing means moving data.

> **Warning**
>
> Do not remove items from an array while looping forward over it. The next element slides into the current index and gets skipped. Loop backward, or write the kept items with a second pointer.

> **Interview**
>
> Interviewers often follow up with "can you do it in place?" That is a hint to use a write pointer or swap from both ends.

### Questions

1. Reverse an array in place

Reverse the order of the elements without creating a second array.

```text
[1, 2, 3, 4, 5]  ->  [5, 4, 3, 2, 1]
```

<a id="2-arrays-subarrays-q1-swap-from-both-ends"></a>

#### Swap from both ends **T(N), S(1)**

Put one finger on each end, swap, then move both inward. Everything outside the fingers is already final, so stop when they meet. **Tip:** `left < right` handles odd lengths too, because the middle element stays put.

```python
# Approach: Swap from both ends
def reverse(nums):
    left, right = 0, len(nums) - 1
    while left < right:
        nums[left], nums[right] = nums[right], nums[left]
        left += 1
        right -= 1
    return nums

print(reverse([1, 2, 3, 4, 5]))  # [5, 4, 3, 2, 1]
print(reverse([7, 8]))  # [8, 7]

# Time Complexity: O(N) - N / 2 swaps
# Space Complexity: O(1) - two indexes
```

```javascript
// Approach: Swap from both ends
function reverse(nums) {
    let left = 0, right = nums.length - 1;
    while (left < right) {
        [nums[left], nums[right]] = [nums[right], nums[left]];
        left++;
        right--;
    }
    return nums;
}

console.log(reverse([1, 2, 3, 4, 5]));  // [ 5, 4, 3, 2, 1 ]
console.log(reverse([7, 8]));  // [ 8, 7 ]

// Time Complexity: O(N) - N / 2 swaps
// Space Complexity: O(1) - two indexes
```

> **Interactive animation:** `all-t02-reverse` with `code 2-q1`

2. Rotate an array to the right by K

Move every element `k` places to the right. Elements that fall off the end come back at the front. `k` may be larger than the length.

```text
[1, 2, 3, 4, 5, 6, 7], k = 3  ->  [5, 6, 7, 1, 2, 3, 4]
```

<a id="2-arrays-subarrays-q2-copy-into-a-new-array"></a>

#### 1. Copy into a new array **T(N), S(N)**

The element at index `i` lands at `(i + k) % N`. This is the direct reading of the problem and a good baseline, but it needs a second array.

```python
# Approach: Copy into a new array
def rotate(nums, k):
    n = len(nums)
    out = [0] * n
    for i, value in enumerate(nums):
        out[(i + k) % n] = value
    return out

print(rotate([1, 2, 3, 4, 5, 6, 7], 3))  # [5, 6, 7, 1, 2, 3, 4]
print(rotate([1, 2, 3], 4))  # [3, 1, 2]

# Time Complexity: O(N) - one pass
# Space Complexity: O(N) - a second array
```

```javascript
// Approach: Copy into a new array
function rotate(nums, k) {
    const n = nums.length;
    const out = Array(n);
    nums.forEach((value, i) => {
        out[(i + k) % n] = value;
    });
    return out;
}

console.log(JSON.stringify(rotate([1, 2, 3, 4, 5, 6, 7], 3)));  // [5,6,7,1,2,3,4]
console.log(rotate([1, 2, 3], 4));  // [ 3, 1, 2 ]

// Time Complexity: O(N) - one pass
// Space Complexity: O(N) - a second array
```

<a id="2-arrays-subarrays-q2-three-reversals"></a>

#### 2. Three reversals **T(N), S(1)**

Reversing everything brings the last `k` elements to the front, but each part is backwards. Reverse the first `k`, then the rest, and both parts read correctly again. **Watch out:** take `k % N` first, or a large `k` runs out of range.

```python
# Approach: Three reversals
def rotate(nums, k):
    def flip(left, right):
        while left < right:
            nums[left], nums[right] = nums[right], nums[left]
            left += 1
            right -= 1

    n = len(nums)
    k %= n
    flip(0, n - 1)     # last k elements are now in front
    flip(0, k - 1)     # fix the order of the first part
    flip(k, n - 1)     # fix the order of the second part
    return nums

print(rotate([1, 2, 3, 4, 5, 6, 7], 3))  # [5, 6, 7, 1, 2, 3, 4]
print(rotate([1, 2, 3], 4))  # [3, 1, 2]

# Time Complexity: O(N) - every element is swapped at most twice
# Space Complexity: O(1) - in place
```

```javascript
// Approach: Three reversals
function rotate(nums, k) {
    const flip = (left, right) => {
        while (left < right) {
            [nums[left], nums[right]] = [nums[right], nums[left]];
            left++;
            right--;
        }
    };
    const n = nums.length;
    k %= n;
    flip(0, n - 1);     // last k elements are now in front
    flip(0, k - 1);     // fix the order of the first part
    flip(k, n - 1);     // fix the order of the second part
    return nums;
}

console.log(JSON.stringify(rotate([1, 2, 3, 4, 5, 6, 7], 3)));  // [5,6,7,1,2,3,4]
console.log(rotate([1, 2, 3], 4));  // [ 3, 1, 2 ]

// Time Complexity: O(N) - every element is swapped at most twice
// Space Complexity: O(1) - in place
```

> **Interactive animation:** `all-t02-rotate` with `code 2-q2`

3. Print every subarray and count them

Return all subarrays of the input and confirm the count formula.

```text
[3, 1, 4]  ->  [3] [3,1] [3,1,4] [1] [1,4] [4]   (6 subarrays)
```

<a id="2-arrays-subarrays-q3-fix-the-start-extend-the-end"></a>

#### Fix the start, extend the end **T(N^3), S(N)**

The outer loop pins the left edge and the inner loop pushes the right edge outward. Picture a rubber band that grows, snaps back, and starts one step later. Every subarray brute force has these two loops, so later techniques are about removing one of them.

```python
# Approach: Fix the start, extend the end
def all_subarrays(nums):
    out = []
    for start in range(len(nums)):
        for end in range(start, len(nums)):
            out.append(nums[start:end + 1])
    return out

print(all_subarrays([3, 1, 4]))  # [[3], [3, 1], [3, 1, 4], [1], [1, 4], [4]]
print(len(all_subarrays([1, 2, 3, 4, 5])), 5 * 6 // 2)  # 15 15

# Time Complexity: O(N^3) - N(N + 1) / 2 subarrays, each copied in up to N steps
# Space Complexity: O(N) - one subarray at a time, not counting the output
```

```javascript
// Approach: Fix the start, extend the end
function allSubarrays(nums) {
    const out = [];
    for (let start = 0; start < nums.length; start++) {
        for (let end = start; end < nums.length; end++) {
            out.push(nums.slice(start, end + 1));
        }
    }
    return out;
}

console.log(JSON.stringify(allSubarrays([3, 1, 4])));  // [[3],[3,1],[3,1,4],[1],[1,4],[4]]
console.log(allSubarrays([1, 2, 3, 4, 5]).length, (5 * 6) / 2);  // 15 15

// Time Complexity: O(N^3) - N(N + 1) / 2 subarrays, each copied in up to N steps
// Space Complexity: O(N) - one subarray at a time, not counting the output
```

> **Interactive animation:** `all-t02-subarrays` with `code 2-q3`

<a id="3-matrices-grids"></a>

## 3. Matrices & Grids

### Theory

- **Read a cell** `O(1)` <!-- great -->
- **Scan all cells** `O(R * C)` <!-- good -->
- **Search row and column sorted** `O(R + C)` <!-- good -->

A matrix is a grid of `R` rows and `C` columns. In code it is an array of rows, so `grid[r][c]` first picks the row and then the column.

1. **Row first, then column.** `r` runs from `0` to `R - 1`, and `c` from `0` to `C - 1`.
2. **Row-major order** stores rows one after another. Cell `(r, c)` sits at flat index `r * C + c`; going back, `r = index // C` and `c = index % C`.
3. **Loop rows on the outside.** Neighbouring cells of a row sit together in memory, so this order is faster.
4. **Diagonals** have fixed keys: `r - c` is constant on every `\` diagonal, and `r + c` is constant on every `/` diagonal.
5. **Neighbours** of a cell come from a small list of offsets. Always check the bounds before reading.

> **Interactive animation:** `all-t03-flat`

<a id="3-matrices-grids-grids-are-graphs-in-disguise"></a>

#### Grids are graphs in disguise

1. Treat each cell as a point and each shared side as a connection. Islands, mazes and flood fill all use this view.
2. Keep the four offsets in a list, so you write the bounds check once.

> **Interactive animation:** `all-t03-flood`

```python
grid = [[1, 2, 3],
        [4, 5, 6]]
rows, cols = len(grid), len(grid[0])
STEPS = [(-1, 0), (1, 0), (0, -1), (0, 1)]

def neighbours(r, c):
    return [grid[r + dr][c + dc] for dr, dc in STEPS
            if 0 <= r + dr < rows and 0 <= c + dc < cols]

print(neighbours(0, 1))   # around 2  # [5, 1, 3]
print(5 // cols, 5 % cols, grid[5 // cols][5 % cols])   # flat index 5  # 1 2 6
```

```javascript
const grid = [[1, 2, 3],
              [4, 5, 6]];
const rows = grid.length, cols = grid[0].length;
const STEPS = [[-1, 0], [1, 0], [0, -1], [0, 1]];

function neighbours(r, c) {
    return STEPS.map(([dr, dc]) => grid[r + dr]?.[c + dc]).filter((v) => v !== undefined);
}

console.log(neighbours(0, 1));   // around 2  // [ 5, 1, 3 ]
console.log(Math.floor(5 / cols), 5 % cols, grid[Math.floor(5 / cols)][5 % cols]);   // flat index 5  // 1 2 6
```

> **Interactive animation:** `code 3-c1`

<a id="3-matrices-grids-sparse-matrices"></a>

#### Sparse matrices

1. If almost every cell is zero, storing all `R * C` cells wastes memory.
2. Store only the non-zero cells in a map from `(row, col)` to value. Memory drops to `O(K)` for `K` non-zero cells.
3. Reading a missing key returns zero.

```text
Dense   1000 x 1000 with 3 values    -> 1,000,000 cells stored
Sparse  {(0,5): 7, (20,1): 2, (999,999): 4} -> 3 entries stored
```

> **Analogy** 🗺️
>
> **Picture it — a street map**
>
> Rows are streets and columns are avenues. "Street 2, avenue 5" takes you straight to a corner, and from any corner you can walk to at most four others. A sparse matrix is a list of only the corners that have a shop.

> **Tip**
>
> Copy a grid with care. In Python `[[0] * C] * R` repeats the same row object `R` times, so changing one row changes all of them. Use `[[0] * C for _ in range(R)]`.

> **Warning**
>
> Do not assume the grid is square. Read `C` from `len(grid[0])`, and check for an empty grid before you do.

> **Interview**
>
> Say which cells you visit and in what order. Most matrix bugs come from a boundary that was never stated.

> **Interactive animation:** `all-t03-more-sparse`

### Questions

1. Row sums, column sums and diagonal sum

Given a square matrix, return the sum of each row, the sum of each column, and the sum of the main diagonal.

```text
1 2 3
4 5 6    rows [6, 15, 24]   columns [12, 15, 18]   diagonal 1 + 5 + 9 = 15
7 8 9
```

<a id="3-matrices-grids-q1-one-pass"></a>

#### One pass **T(R * C), S(R + C)**

Visit each cell once and let it add itself to every total it belongs to. The diagonal is simply the cells where `r == c`.

```python
# Approach: One pass
def sums(grid):
    rows = [0] * len(grid)
    cols = [0] * len(grid[0])
    diagonal = 0
    for r, line in enumerate(grid):
        for c, value in enumerate(line):
            rows[r] += value
            cols[c] += value
            if r == c:
                diagonal += value
    return rows, cols, diagonal

print(sums([[1, 2, 3], [4, 5, 6], [7, 8, 9]]))  # ([6, 15, 24], [12, 15, 18], 15)

# Time Complexity: O(R * C) - each cell once
# Space Complexity: O(R + C) - the two lists of totals
```

```javascript
// Approach: One pass
function sums(grid) {
    const rows = Array(grid.length).fill(0);
    const cols = Array(grid[0].length).fill(0);
    let diagonal = 0;
    grid.forEach((line, r) => line.forEach((value, c) => {
        rows[r] += value;
        cols[c] += value;
        if (r === c) diagonal += value;
    }));
    return [rows, cols, diagonal];
}

console.log(sums([[1, 2, 3], [4, 5, 6], [7, 8, 9]]));  // [ [ 6, 15, 24 ], [ 12, 15, 18 ], 15 ]

// Time Complexity: O(R * C) - each cell once
// Space Complexity: O(R + C) - the two lists of totals
```

> **Interactive animation:** `all-t03-sums` with `code 3-q1`

2. Search a matrix sorted by row and by column

Every row increases from left to right and every column increases from top to bottom. Decide whether a target exists.

```text
1  4  7 11
2  5  8 12    target 6 -> true
3  6  9 16    target 13 -> false
```

<a id="3-matrices-grids-q2-walk-from-the-top-right-corner"></a>

#### Walk from the top-right corner **T(R + C), S(1)**

At the top-right corner everything to the left is smaller and everything below is larger. So one comparison always removes a whole column or a whole row. **Tip:** the bottom-left corner works the same way, but the other two corners do not, because both directions increase or both decrease.

```python
# Approach: Walk from the top-right corner
def search(grid, target):
    r, c = 0, len(grid[0]) - 1
    while r < len(grid) and c >= 0:
        if grid[r][c] == target:
            return True
        if grid[r][c] > target:
            c -= 1      # the rest of this column is even larger
        else:
            r += 1      # the rest of this row is even smaller
    return False

grid = [[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16]]
print(search(grid, 6))  # True
print(search(grid, 13))  # False

# Time Complexity: O(R + C) - each step removes one row or one column
# Space Complexity: O(1) - two indexes
```

```javascript
// Approach: Walk from the top-right corner
function search(grid, target) {
    let r = 0, c = grid[0].length - 1;
    while (r < grid.length && c >= 0) {
        if (grid[r][c] === target) return true;
        if (grid[r][c] > target) c--;    // the rest of this column is even larger
        else r++;                        // the rest of this row is even smaller
    }
    return false;
}

const grid = [[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16]];
console.log(search(grid, 6));  // true
console.log(search(grid, 13));  // false

// Time Complexity: O(R + C) - each step removes one row or one column
// Space Complexity: O(1) - two indexes
```

> **Interactive animation:** `all-t03-staircase` with `code 3-q2`

3. Add two sparse matrices

Each matrix is a list of `[row, col, value]` entries. Return the sum in the same form, sorted by position, and leave out zeros.

```text
A = [[0,0,5], [2,1,3]]
B = [[0,0,-5], [1,2,4]]      ->  [[1,2,4], [2,1,3]]
```

<a id="3-matrices-grids-q3-hash-map-of-coordinates"></a>

#### Hash map of coordinates **T(K log K), S(K)**

Only touch cells that exist. Add both lists into one map keyed by position, then drop the entries that cancelled out. The cost depends on the number of entries, not on the size of the grid.

```python
# Approach: Hash map of coordinates
def add_sparse(a, b):
    total = {}
    for r, c, value in a + b:
        total[(r, c)] = total.get((r, c), 0) + value
    return [[r, c, v] for (r, c), v in sorted(total.items()) if v != 0]

print(add_sparse([[0, 0, 5], [2, 1, 3]], [[0, 0, -5], [1, 2, 4]]))  # [[1, 2, 4], [2, 1, 3]]

# Time Complexity: O(K log K) - K entries, then a sort for tidy output
# Space Complexity: O(K) - the map
```

```javascript
// Approach: Hash map of coordinates
function addSparse(a, b) {
    const total = new Map();
    for (const [r, c, value] of [...a, ...b]) {
        const key = `${r},${c}`;          // arrays compare by identity, so build a string key
        total.set(key, (total.get(key) ?? 0) + value);
    }
    return [...total]
        .filter(([, v]) => v !== 0)
        .map(([key, v]) => [...key.split(",").map(Number), v])
        .sort((x, y) => x[0] - y[0] || x[1] - y[1]);
}

console.log(addSparse([[0, 0, 5], [2, 1, 3]], [[0, 0, -5], [1, 2, 4]]));  // [ [ 1, 2, 4 ], [ 2, 1, 3 ] ]

// Time Complexity: O(K log K) - K entries, then a sort for tidy output
// Space Complexity: O(K) - the map
```

> **Interactive animation:** `all-t03-sparse` with `code 3-q3`

<a id="4-strings"></a>

## 4. Strings

### Theory

- **Read a character** `O(1)` <!-- great -->
- **Compare two strings** `O(N)` <!-- good -->
- **Concatenate in a loop** `O(N^2)` <!-- bad -->
- **Join a list** `O(N)` <!-- good -->

A string is a sequence of characters. It behaves like an array for reading, but in Python and JavaScript it is **immutable**: you cannot change a character in place, only build a new string.

1. **Every edit makes a copy.** `s + "x"` copies all of `s`, so it costs `O(N)`.
2. **Concatenating in a loop can cost `O(N^2)`.** The copies have lengths `1 + 2 + ... + N`. Collect the parts in a list and join once.
3. **Characters are numbers.** `ord("c") - ord("a")` gives `2`, so 26 lowercase letters fit in an array of 26 counters.
4. **A substring** is contiguous, just like a subarray. There are `N(N + 1) / 2` non-empty ones.
5. **Comparison is letter by letter**, so `"10" < "9"` is true for strings.

> **Interactive animation:** `all-t04-concat`

<a id="4-strings-frequency-counting"></a>

#### Frequency counting

1. Many string questions only care about **how many** of each character there are, not where they are.
2. Use an array of 26 when the alphabet is known and small. Use a map when it is not.
3. Two strings are anagrams exactly when their counts match.

> **Interactive animation:** `all-t04-counting`

```python
def counts(s):
    freq = [0] * 26
    for ch in s:
        freq[ord(ch) - ord("a")] += 1
    return freq

print(counts("banana")[:3])  # [3, 1, 0]
print(counts("listen") == counts("silent"))  # True
parts = ["join", "once"]
print("-".join(parts))  # join-once
```

```javascript
function counts(s) {
    const freq = Array(26).fill(0);
    for (const ch of s) freq[ch.charCodeAt(0) - 97]++;
    return freq;
}

console.log(counts("banana").slice(0, 3));  // [ 3, 1, 0 ]
console.log(String(counts("listen")) === String(counts("silent")));  // true
const parts = ["join", "once"];
console.log(parts.join("-"));  // join-once
```

> **Interactive animation:** `code 4-c1`

> **Analogy** 📿
>
> **Picture it — beads on a sealed string**
>
> You can look at any bead, but you cannot swap one. To change a colour you must thread a whole new string. If you plan many changes, lay the beads out in a tray (a list) and thread them once at the end.

<a id="4-strings-how-to-approach-string-problems"></a>

#### How to approach string problems

1. **Order does not matter** (anagrams, permutations): count characters.
2. **Mirror symmetry** (palindromes): two pointers from both ends, or expand from a centre.
3. **Contiguous part with a condition** (longest substring without repeats): sliding window.
4. **Find a pattern inside a text**: start with the direct check, then learn KMP and Rabin-Karp in topic 49.

- **Strength — Easy to index and compare.** Reading and slicing work like arrays.
- **Weakness — Hidden copies.** Slicing, `+`, `replace` and `split` all create new strings.

> **Warning**
>
> Clarify the character set. Uppercase, spaces, digits and emoji all break an array of 26 counters.

> **Interview**
>
> Mention immutability yourself, and explain why you collect parts in a list. It shows you know where the hidden cost is.

### Questions

1. Check whether a string is a palindrome

A palindrome reads the same in both directions. Ignore letter case and anything that is not a letter or digit.

```text
"A man, a plan, a canal: Panama" -> true
"race a car"                     -> false
```

<a id="4-strings-q1-two-pointers-from-both-ends"></a>

#### Two pointers from both ends **T(N), S(1)**

Mirror pairs must match, so compare the outermost pair and move inward. Skip characters that do not count. One mismatch is enough to stop.

```python
# Approach: Two pointers from both ends
def is_palindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
        if not s[left].isalnum():
            left += 1
        elif not s[right].isalnum():
            right -= 1
        elif s[left].lower() != s[right].lower():
            return False
        else:
            left += 1
            right -= 1
    return True

print(is_palindrome("A man, a plan, a canal: Panama"))  # True
print(is_palindrome("race a car"))  # False

# Time Complexity: O(N) - each character is read once
# Space Complexity: O(1) - two indexes
```

```javascript
// Approach: Two pointers from both ends
function isPalindrome(s) {
    const ok = (ch) => /[a-z0-9]/i.test(ch);
    let left = 0, right = s.length - 1;
    while (left < right) {
        if (!ok(s[left])) left++;
        else if (!ok(s[right])) right--;
        else if (s[left++].toLowerCase() !== s[right--].toLowerCase()) return false;
    }
    return true;
}

console.log(isPalindrome("A man, a plan, a canal: Panama"));  // true
console.log(isPalindrome("race a car"));  // false

// Time Complexity: O(N) - each character is read once
// Space Complexity: O(1) - two indexes
```

> **Interactive animation:** `all-t04-palindrome` with `code 4-q1`

2. Are two strings anagrams?

Return true if one string is a rearrangement of the other. Both contain only lowercase letters.

```text
"listen", "silent" -> true
"rat", "car"       -> false
```

<a id="4-strings-q2-sort-both"></a>

#### 1. Sort both **T(N log N), S(N)**

Two anagrams become identical once sorted. This is short to write and a fair baseline, but sorting does more work than we need.

```python
# Approach: Sort both
def is_anagram(a, b):
    return sorted(a) == sorted(b)

print(is_anagram("listen", "silent"))  # True
print(is_anagram("rat", "car"))  # False

# Time Complexity: O(N log N) - two sorts
# Space Complexity: O(N) - the sorted copies
```

```javascript
// Approach: Sort both
function isAnagram(a, b) {
    const sorted = (s) => [...s].sort().join("");
    return sorted(a) === sorted(b);
}

console.log(isAnagram("listen", "silent"));  // true
console.log(isAnagram("rat", "car"));  // false

// Time Complexity: O(N log N) - two sorts
// Space Complexity: O(N) - the sorted copies
```

<a id="4-strings-q2-one-balance-counter"></a>

#### 2. One balance counter **T(N), S(1)**

Add one for each letter of the first string and subtract one for each letter of the second. Equal strings leave every balance at zero. **Tip:** compare lengths first, because different lengths can never match.

```python
# Approach: One balance counter
def is_anagram(a, b):
    if len(a) != len(b):
        return False
    balance = [0] * 26
    for x, y in zip(a, b):
        balance[ord(x) - 97] += 1
        balance[ord(y) - 97] -= 1
    return not any(balance)

print(is_anagram("listen", "silent"))  # True
print(is_anagram("rat", "car"))  # False

# Time Complexity: O(N) - one pass over both strings
# Space Complexity: O(1) - always 26 counters
```

```javascript
// Approach: One balance counter
function isAnagram(a, b) {
    if (a.length !== b.length) return false;
    const balance = Array(26).fill(0);
    for (let i = 0; i < a.length; i++) {
        balance[a.charCodeAt(i) - 97]++;
        balance[b.charCodeAt(i) - 97]--;
    }
    return balance.every((x) => x === 0);
}

console.log(isAnagram("listen", "silent"));  // true
console.log(isAnagram("rat", "car"));  // false

// Time Complexity: O(N) - one pass over both strings
// Space Complexity: O(1) - always 26 counters
```

> **Interactive animation:** `all-t04-anagram` with `code 4-q2`

3. Compress repeated characters

Replace each run of a repeated character with the character and its count. Leave out a count of one.

```text
"aaabbc" -> "a3b2c"
```

<a id="4-strings-q3-scan-run-by-run"></a>

#### Scan run by run **T(N), S(N)**

Hold the start of the current run and move a second pointer to its end. The run length is `end - start`. Collect the pieces in a list, so that building the answer stays linear.

```python
# Approach: Scan run by run
def compress(s):
    parts, start = [], 0
    while start < len(s):
        end = start
        while end < len(s) and s[end] == s[start]:
            end += 1
        run = end - start
        parts.append(s[start] + (str(run) if run > 1 else ""))
        start = end          # the next run begins here
    return "".join(parts)

print(compress("aaabbc"))  # a3b2c
print(compress("abc"))  # abc

# Time Complexity: O(N) - both pointers only move forward
# Space Complexity: O(N) - the output parts
```

```javascript
// Approach: Scan run by run
function compress(s) {
    const parts = [];
    let start = 0;
    while (start < s.length) {
        let end = start;
        while (end < s.length && s[end] === s[start]) end++;
        const run = end - start;
        parts.push(s[start] + (run > 1 ? run : ""));
        start = end;         // the next run begins here
    }
    return parts.join("");
}

console.log(compress("aaabbc"));  // a3b2c
console.log(compress("abc"));  // abc

// Time Complexity: O(N) - both pointers only move forward
// Space Complexity: O(N) - the output parts
```

> **Interactive animation:** `all-t04-compress` with `code 4-q3`

<a id="unit-3"></a>

## Unit 3 — Data Structures · Linked Lists, Stacks & Queues

Structures defined by how elements are linked and in what order they leave.

<a id="5-singly-linked-lists"></a>

## 5. Singly Linked Lists

### Theory

- **Insert at head** `O(1)` <!-- great -->
- **Read index i** `O(N)` <!-- bad -->
- **Delete after a known node** `O(1)` <!-- great -->
- **Search** `O(N)` <!-- bad -->

A linked list is a chain of nodes. Each node holds a value and a reference to the next node. The nodes can live anywhere in memory; only the links give them an order.

1. **`head` is the only way in.** Lose it and you lose the list.
2. **The last node points to nothing**: `None` in Python, `null` in JavaScript.
3. **Changing the list means changing links**, never moving values.
4. **No indexing.** Reaching the i-th node means following `i` links.
5. **Order of link changes matters.** Save the next node before you overwrite a link, or the rest of the list is gone.

```text
head -> [1] -> [2] -> [3] -> nothing
Insert 9 after 1:   first  9.next = 1.next     then  1.next = 9
```

> **Interactive animation:** `all-t05-insert`

The three helpers below are used by every linked list question in this course.

```python
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def build(values):              # list of values -> linked list
    dummy = tail = ListNode()
    for value in values:
        tail.next = ListNode(value)
        tail = tail.next
    return dummy.next

def to_list(node):              # linked list -> list of values
    out = []
    while node:
        out.append(node.val)
        node = node.next
    return out

print(to_list(build([1, 2, 3])))  # [1, 2, 3]
```

```javascript
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

function build(values) {        // array of values -> linked list
    const dummy = new ListNode();
    let tail = dummy;
    for (const value of values) tail = tail.next = new ListNode(value);
    return dummy.next;
}

function toList(node) {         // linked list -> array of values
    const out = [];
    for (; node; node = node.next) out.push(node.val);
    return out;
}

console.log(toList(build([1, 2, 3])));  // [ 1, 2, 3 ]
```

> **Interactive animation:** `code 5-c1`

<a id="5-singly-linked-lists-the-dummy-node"></a>

#### The dummy node

1. Deleting or inserting at the head is a special case, because no node comes before it.
2. Put a **dummy node** in front of the head. Now every real node has a node before it, and the special case disappears.
3. Return `dummy.next` at the end.

> **Analogy** 🗝️
>
> **Picture it — a treasure hunt**
>
> Each clue tells you only where the next clue is. You cannot jump to clue 7, but adding a stop is easy: write one new clue and change one old one. If you erase a clue before copying it, the trail is lost.

> **Interactive animation:** `all-t05-dummy`

<a id="5-singly-linked-lists-how-to-approach-list-problems"></a>

#### How to approach list problems

1. Draw boxes and arrows, then cross out and redraw one arrow per line of code.
2. Decide which pointers you need. Reversal uses `prev`, `cur` and `next`; deletion uses the node **before** the target.
3. If the head can change, use a dummy node.
4. To find the middle or detect a loop, move one pointer twice as fast as another (topic 12).

- **Strength — Constant-time edits.** With the right node in hand, inserting and deleting touch one or two links.
- **Weakness — Slow access and extra memory.** Every node stores a link, and nodes are scattered, so scans are slower than in arrays.

> **Warning**
>
> Test with an empty list, one node and two nodes. Most null-reference errors appear in one of those three.

> **Interview**
>
> A clean answer names each pointer and its job before writing any code.

### Questions

1. Reverse a singly linked list

Return the head of the list after reversing every link.

```text
1 -> 2 -> 3 -> 4   becomes   4 -> 3 -> 2 -> 1
```

<a id="5-singly-linked-lists-q1-three-pointers"></a>

#### 1. Three pointers **T(N), S(1)**

Walk the list once. At each node remember `next`, point the node back at `prev`, then step forward. The invariant: everything behind `cur` is already reversed, and `prev` is its head.

```python
# Approach: Three pointers
# Helpers from Theory above: build, to_list
def reverse(head):
    prev, cur = None, head
    while cur:
        following = cur.next    # save the rest before cutting the link
        cur.next = prev
        prev, cur = cur, following
    return prev

print(to_list(reverse(build([1, 2, 3, 4]))))  # [4, 3, 2, 1]
print(to_list(reverse(build([]))))  # []

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - three pointers
```

```javascript
// Approach: Three pointers
// Helpers from Theory above: build, toList
function reverse(head) {
    let prev = null, cur = head;
    while (cur) {
        const following = cur.next;   // save the rest before cutting the link
        cur.next = prev;
        prev = cur;
        cur = following;
    }
    return prev;
}

console.log(toList(reverse(build([1, 2, 3, 4]))));  // [ 4, 3, 2, 1 ]
console.log(toList(reverse(build([]))));  // []

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - three pointers
```

<a id="5-singly-linked-lists-q1-recursion"></a>

#### 2. Recursion **T(N), S(N)**

Trust the call to reverse everything after this node. The next node is then the tail of the reversed part, so make it point back to this node. **Watch out:** it uses one stack frame per node, so a list of 100,000 nodes overflows the stack.

```python
# Approach: Recursion
# Helpers from Theory above: build, to_list
def reverse(head):
    if head is None or head.next is None:
        return head
    new_head = reverse(head.next)
    head.next.next = head       # the old next node now points back
    head.next = None
    return new_head

print(to_list(reverse(build([1, 2, 3, 4]))))  # [4, 3, 2, 1]
print(to_list(reverse(build([]))))  # []

# Time Complexity: O(N) - one call per node
# Space Complexity: O(N) - the call stack
```

```javascript
// Approach: Recursion
// Helpers from Theory above: build, toList
function reverse(head) {
    if (!head || !head.next) return head;
    const newHead = reverse(head.next);
    head.next.next = head;      // the old next node now points back
    head.next = null;
    return newHead;
}

console.log(toList(reverse(build([1, 2, 3, 4]))));  // [ 4, 3, 2, 1 ]
console.log(toList(reverse(build([]))));  // []

// Time Complexity: O(N) - one call per node
// Space Complexity: O(N) - the call stack
```

> **Interactive animation:** `all-t05-reverse` with `code 5-q1`

2. Merge two sorted lists

Join two sorted lists into one sorted list by relinking the existing nodes.

```text
1 -> 3 -> 5   and   2 -> 3 -> 8   ->   1 -> 2 -> 3 -> 3 -> 5 -> 8
```

<a id="5-singly-linked-lists-q2-dummy-head-and-a-tail-pointer"></a>

#### Dummy head and a tail pointer **T(N + M), S(1)**

The next output node is always one of the two front nodes, so compare the fronts and attach the smaller. When one list runs out, attach the rest of the other in one step. The dummy node means you never ask "is this the first node?"

```python
# Approach: Dummy head and a tail pointer
# Helpers from Theory above: ListNode, build, to_list
def merge(a, b):
    dummy = tail = ListNode()
    while a and b:
        if a.val <= b.val:
            tail.next, a = a, a.next
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b          # the leftover part is already sorted
    return dummy.next

print(to_list(merge(build([1, 3, 5]), build([2, 3, 8]))))  # [1, 2, 3, 3, 5, 8]
print(to_list(merge(build([]), build([4]))))  # [4]

# Time Complexity: O(N + M) - each node is attached once
# Space Complexity: O(1) - nodes are reused
```

```javascript
// Approach: Dummy head and a tail pointer
// Helpers from Theory above: ListNode, build, toList
function merge(a, b) {
    const dummy = new ListNode();
    let tail = dummy;
    while (a && b) {
        if (a.val <= b.val) {
            tail.next = a;
            a = a.next;
        } else {
            tail.next = b;
            b = b.next;
        }
        tail = tail.next;
    }
    tail.next = a ?? b;         // the leftover part is already sorted
    return dummy.next;
}

console.log(toList(merge(build([1, 3, 5]), build([2, 3, 8]))));  // [ 1, 2, 3, 3, 5, 8 ]
console.log(toList(merge(build([]), build([4]))));  // [ 4 ]

// Time Complexity: O(N + M) - each node is attached once
// Space Complexity: O(1) - nodes are reused
```

> **Interactive animation:** `all-t05-merge` with `code 5-q2`

3. Partition a list around a value

Move all nodes smaller than `x` before the nodes that are `x` or larger. Keep the original order inside each part.

```text
1 -> 4 -> 3 -> 2 -> 5 -> 2,  x = 3   ->   1 -> 2 -> 2 -> 4 -> 3 -> 5
```

<a id="5-singly-linked-lists-q3-two-chains-then-join"></a>

#### Two chains, then join **T(N), S(1)**

Deal the nodes into two separate chains, "small" and "large", like sorting letters into two trays. Then connect the end of the first to the start of the second. **Watch out:** end the large chain with nothing, otherwise an old link can create a loop.

```python
# Approach: Two chains, then join
# Helpers from Theory above: ListNode, build, to_list
def partition(head, x):
    small = small_tail = ListNode()
    large = large_tail = ListNode()
    while head:
        if head.val < x:
            small_tail.next = head
            small_tail = head
        else:
            large_tail.next = head
            large_tail = head
        head = head.next
    large_tail.next = None      # cut the old link
    small_tail.next = large.next
    return small.next

print(to_list(partition(build([1, 4, 3, 2, 5, 2]), 3)))  # [1, 2, 2, 4, 3, 5]

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - two dummy nodes
```

```javascript
// Approach: Two chains, then join
// Helpers from Theory above: ListNode, build, toList
function partition(head, x) {
    const small = new ListNode(), large = new ListNode();
    let smallTail = small, largeTail = large;
    for (; head; head = head.next) {
        if (head.val < x) smallTail = smallTail.next = head;
        else largeTail = largeTail.next = head;
    }
    largeTail.next = null;      // cut the old link
    smallTail.next = large.next;
    return small.next;
}

console.log(toList(partition(build([1, 4, 3, 2, 5, 2]), 3)));  // [ 1, 2, 2, 4, 3, 5 ]

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - two dummy nodes
```

> **Interactive animation:** `all-t05-partition` with `code 5-q3`

4. Rotate a list to the right by K

Move the last `k` nodes to the front.

```text
1 -> 2 -> 3 -> 4 -> 5,  k = 2   ->   4 -> 5 -> 1 -> 2 -> 3
```

<a id="5-singly-linked-lists-q4-close-the-ring-then-cut-it"></a>

#### Close the ring, then cut it **T(N), S(1)**

Join the tail to the head to make a circle. The list is the same circle with a different starting point, so walk `N - k` steps and cut there. **Tip:** use `k % N`, because rotating by `N` changes nothing.

```python
# Approach: Close the ring, then cut it
# Helpers from Theory above: build, to_list
def rotate(head, k):
    if not head:
        return None
    length, tail = 1, head
    while tail.next:
        tail = tail.next
        length += 1
    tail.next = head                        # close the ring
    for _ in range(length - k % length):
        tail = tail.next                    # stop on the new tail
    head = tail.next
    tail.next = None                        # cut
    return head

print(to_list(rotate(build([1, 2, 3, 4, 5]), 2)))  # [4, 5, 1, 2, 3]
print(to_list(rotate(build([1, 2, 3]), 3)))  # [1, 2, 3]

# Time Complexity: O(N) - one pass for the length and one to the cut
# Space Complexity: O(1) - a few pointers
```

```javascript
// Approach: Close the ring, then cut it
// Helpers from Theory above: build, toList
function rotate(head, k) {
    if (!head) return null;
    let length = 1, tail = head;
    while (tail.next) {
        tail = tail.next;
        length++;
    }
    tail.next = head;                       // close the ring
    for (let i = length - (k % length); i > 0; i--) tail = tail.next;
    head = tail.next;                       // tail stopped on the new tail
    tail.next = null;                       // cut
    return head;
}

console.log(toList(rotate(build([1, 2, 3, 4, 5]), 2)));  // [ 4, 5, 1, 2, 3 ]
console.log(toList(rotate(build([1, 2, 3]), 3)));  // [ 1, 2, 3 ]

// Time Complexity: O(N) - one pass for the length and one to the cut
// Space Complexity: O(1) - a few pointers
```

> **Interactive animation:** `all-t05-rotate` with `code 5-q4`

<a id="6-stacks"></a>

## 6. Stacks

### Theory

- **Push** `O(1)` <!-- great -->
- **Pop** `O(1)` <!-- great -->
- **Peek** `O(1)` <!-- great -->
- **Search** `O(N)` <!-- bad -->

A stack is a pile where you add and remove only at the top. The last item in is the first item out, written **LIFO**.

1. **Three operations**: `push` adds on top, `pop` removes the top, `peek` looks at the top.
2. **Recent things first.** Use a stack when the newest unfinished item must be handled before older ones.
3. **Nesting is a stack.** Brackets, function calls and undo history all close in the reverse order of opening.
4. **Check for empty** before `pop` or `peek`.

> **Interactive animation:** `all-t06-basics`

<a id="6-stacks-two-ways-to-build-one"></a>

#### Two ways to build one

1. **Dynamic array.** Push and pop at the end. It is the usual choice: `O(1)` amortized and cache friendly.
2. **Linked list.** Push and pop at the head. Every operation is `O(1)` with no resizing, but each item stores an extra link.

> **Interactive animation:** `all-t06-two-stacks`

```python
stack = []
stack.append("a")       # push
stack.append("b")
print(stack[-1])        # peek  # b
print(stack.pop(), stack)  # b ['a']
print(len(stack) == 0)  # False
```

```javascript
const stack = [];
stack.push("a");
stack.push("b");
console.log(stack.at(-1));      // peek  // b
console.log(stack.pop(), stack);  // b [ 'a' ]
console.log(stack.length === 0);  // false
```

> **Interactive animation:** `code 6-c1`

<a id="6-stacks-the-call-stack"></a>

#### The call stack

1. Every function call pushes a **frame** with its arguments, local variables and return address.
2. Returning pops the frame. Very deep recursion runs out of room, which is a stack overflow.
3. Any recursive function can be rewritten with your own stack (topic 51).

> **Analogy** 🥞
>
> **Picture it — a stack of pancakes**
>
> You eat from the top and new pancakes land on the top. The first pancake cooked is the last one eaten. To picture a stack problem, draw the pile and ask what the top item is waiting for.

> **Interactive animation:** `all-t06-frames`

<a id="6-stacks-how-to-recognise-a-stack-problem"></a>

#### How to recognise a stack problem

1. "Matching", "nested" or "valid" pairs: push openers, pop on closers.
2. "Previous" or "next" greater element: a monotonic stack (topic 20).
3. "Undo", "back" or "most recent": push every action.
4. "Evaluate an expression": one stack for numbers and one for operators (topic 21).

- **Strength — Simple and fast.** Every operation touches one end only.
- **Weakness — Narrow access.** You cannot see anything under the top without removing it.

> **Warning**
>
> In Python use a `list`, not `queue.LifoQueue`, for algorithm work. The second one adds locking that you do not need.

> **Interview**
>
> State what each entry on the stack means, for example "indexes still waiting for a larger value". That sentence is usually the whole solution.

### Questions

1. Valid parentheses

A string contains only `()[]{}`. Return true if every bracket is closed by the same type in the correct order.

```text
"{[()]}" -> true
"(]"     -> false
"(("     -> false
```

<a id="6-stacks-q1-push-openers-match-closers"></a>

#### Push openers, match closers **T(N), S(N)**

The most recent opener must be closed first, which is exactly what the top of the stack holds. A closer that does not match the top is an immediate failure. **Watch out:** the string is valid only if the stack is empty at the end.

```python
# Approach: Push openers, match closers
def is_valid(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch not in pairs:
            stack.append(ch)                 # an opener
        elif not stack or stack.pop() != pairs[ch]:
            return False
    return not stack

print(is_valid("{[()]}"), is_valid("(]"), is_valid("(("))  # True False False

# Time Complexity: O(N) - each bracket is pushed and popped at most once
# Space Complexity: O(N) - a string of only openers
```

```javascript
// Approach: Push openers, match closers
function isValid(s) {
    const pairs = { ")": "(", "]": "[", "}": "{" };
    const stack = [];
    for (const ch of s) {
        if (!(ch in pairs)) stack.push(ch);              // an opener
        else if (stack.pop() !== pairs[ch]) return false;
    }
    return stack.length === 0;
}

console.log(isValid("{[()]}"), isValid("(]"), isValid("(("));  // true false false

// Time Complexity: O(N) - each bracket is pushed and popped at most once
// Space Complexity: O(N) - a string of only openers
```

> **Interactive animation:** `all-t06-brackets` with `code 6-q1`

2. Build a stack from a linked list

Implement `push`, `pop` and `peek` without a dynamic array.

<a id="6-stacks-q2-head-as-the-top"></a>

#### Head as the top **T(1), S(N)**

Inserting and removing at the head is `O(1)`, so the head is the top of the stack. Popping reads the head and moves it one node on.

```python
# Approach: Head as the top
# Helpers from topic 5: ListNode
class LinkedStack:
    def __init__(self):
        self.head = None

    def push(self, value):
        self.head = ListNode(value, self.head)

    def pop(self):
        if self.head is None:
            return None
        value, self.head = self.head.val, self.head.next
        return value

    def peek(self):
        return self.head.val if self.head else None

s = LinkedStack()
s.push(1)
s.push(2)
print(s.peek(), s.pop(), s.pop(), s.pop())  # 2 2 1 None

# Time Complexity: O(1) - every operation touches only the head
# Space Complexity: O(N) - one node per item
```

```javascript
// Approach: Head as the top
// Helpers from topic 5: ListNode
class LinkedStack {
    head = null;

    push(value) {
        this.head = new ListNode(value, this.head);
    }

    pop() {
        if (!this.head) return null;
        const value = this.head.val;
        this.head = this.head.next;
        return value;
    }

    peek() {
        return this.head ? this.head.val : null;
    }
}

const s = new LinkedStack();
s.push(1);
s.push(2);
console.log(s.peek(), s.pop(), s.pop(), s.pop());  // 2 2 1 null

// Time Complexity: O(1) - every operation touches only the head
// Space Complexity: O(N) - one node per item
```

> **Interactive animation:** `all-t06-linked` with `code 6-q2`

3. Min stack

Support `push`, `pop`, `top` and `get_min`, all in `O(1)`.

```text
push 5, push 3, push 7, push 3  -> min 3
pop                             -> min 3
pop, pop                        -> min 5
```

<a id="6-stacks-q3-store-the-minimum-with-every-item"></a>

#### Store the minimum with every item **T(1), S(N)**

The minimum of the pile depends only on what is below, so it can be saved at push time. Each entry is `(value, smallest so far)`. When the entry leaves, the old minimum is on top again without any search.

```python
# Approach: Store the minimum with every item
class MinStack:
    def __init__(self):
        self.stack = []

    def push(self, value):
        smallest = min(value, self.stack[-1][1]) if self.stack else value
        self.stack.append((value, smallest))

    def pop(self):
        return self.stack.pop()[0]

    def get_min(self):
        return self.stack[-1][1]

s = MinStack()
for value in [5, 3, 7, 3]:
    s.push(value)
print(s.get_min(), s.pop(), s.get_min())  # 3 3 3
print(s.pop(), s.pop(), s.get_min())  # 7 3 5

# Time Complexity: O(1) - each operation reads or writes the top
# Space Complexity: O(N) - one extra number per item
```

```javascript
// Approach: Store the minimum with every item
class MinStack {
    stack = [];

    push(value) {
        const below = this.stack.at(-1);
        this.stack.push([value, below ? Math.min(value, below[1]) : value]);
    }

    pop() {
        return this.stack.pop()[0];
    }

    getMin() {
        return this.stack.at(-1)[1];
    }
}

const s = new MinStack();
for (const value of [5, 3, 7, 3]) s.push(value);
console.log(s.getMin(), s.pop(), s.getMin());  // 3 3 3
console.log(s.pop(), s.pop(), s.getMin());  // 7 3 5

// Time Complexity: O(1) - each operation reads or writes the top
// Space Complexity: O(N) - one extra number per item
```

> **Interactive animation:** `all-t06-min` with `code 6-q3`

<a id="7-queues-circular-queues"></a>

## 7. Queues & Circular Queues

### Theory

- **Enqueue** `O(1)` <!-- great -->
- **Dequeue** `O(1)` <!-- great -->
- **Front** `O(1)` <!-- great -->
- **Dequeue from a plain array** `O(N)` <!-- bad -->

A queue is a line of waiting items. You add at the back and remove from the front, so the first item in is the first item out, written **FIFO**.

1. **Two ends, two jobs.** `enqueue` works at the back and `dequeue` at the front.
2. **Fairness.** Items leave in the order they arrived. That is why queues run task schedulers, message systems and breadth-first search.
3. **Do not use a plain array as a queue.** Removing index 0 shifts everything: `list.pop(0)` and `Array.shift()` can cost `O(N)`.
4. **Use the right tool.** Python has `collections.deque`. In JavaScript keep a `head` index and move it forward.

> **Interactive animation:** `all-t07-basics`

```python
from collections import deque

q = deque()
q.append("A")          # enqueue at the back
q.append("B")
print(q[0])            # look at the front  # A
print(q.popleft(), list(q))  # A ['B']
```

```javascript
class Queue {
    items = [];
    head = 0;

    push(value) {
        this.items.push(value);
    }

    shift() {
        return this.head < this.items.length ? this.items[this.head++] : undefined;
    }

    get size() {
        return this.items.length - this.head;
    }
}

const q = new Queue();
q.push("A");
q.push("B");
console.log(q.items[q.head]);  // A
console.log(q.shift(), q.items.slice(q.head));  // A [ 'B' ]
```

> **Interactive animation:** `code 7-c1`

<a id="7-queues-circular-queues-circular-queues"></a>

#### Circular queues

1. A **ring buffer** has a fixed number of slots. When an index passes the last slot it wraps to 0 with `% capacity`.
2. Keep `head` and `size`. The next free slot is `(head + size) % capacity`.
3. No element ever moves, so both operations are always `O(1)`.
4. Ring buffers fit streaming audio, network cards and logs that keep only the last `K` entries.

```text
capacity 4      [ 40 | 20 | 30 | .. ]     head = 1, size = 3
                      ^head               order: 20, 30, then the ring wraps
```

> **Analogy** 🚌
>
> **Picture it — a bus stop**
>
> People join at the back and board from the front. A ring buffer is a round table with a fixed number of seats: when the guest at the front leaves, their seat is ready for the next arrival, and nobody has to shift along.

> **Interactive animation:** `all-t07-more-ring`

<a id="7-queues-circular-queues-how-to-recognise-a-queue-problem"></a>

#### How to recognise a queue problem

1. "Process in arrival order" or "first come, first served".
2. "Level by level" or "fewest steps": breadth-first search uses a queue.
3. "Last K items of a stream": a ring buffer or a deque.

- **Strength — Fair and predictable.** The oldest item always leaves next.
- **Weakness — No random access.** Searching for something in the middle costs `O(N)`.

> **Warning**
>
> With a ring buffer, `head == tail` can mean either full or empty. Storing the size removes the doubt.

> **Interview**
>
> Say why the plain array version is slow before you show the ring buffer. The reason, shifting, matters more than the code.

### Questions

1. Design a circular queue

Implement a queue of fixed capacity with `enqueue`, `dequeue` and `front`. `enqueue` returns false when full, and `dequeue` returns false when empty.

```text
capacity 3: enqueue 1, 2, 3 -> true   enqueue 4 -> false
dequeue -> true   enqueue 4 -> true   front -> 2
```

<a id="7-queues-circular-queues-q1-head-index-and-size"></a>

#### Head index and size **T(1), S(K)**

Two numbers describe the ring completely. `head` marks the oldest item, and `size` tells how many follow it. Everything else is computed with `%`.

```python
# Approach: Head index and size
class CircularQueue:
    def __init__(self, capacity):
        self.data = [None] * capacity
        self.head = 0
        self.size = 0

    def enqueue(self, value):
        if self.size == len(self.data):
            return False
        self.data[(self.head + self.size) % len(self.data)] = value
        self.size += 1
        return True

    def dequeue(self):
        if self.size == 0:
            return False
        self.head = (self.head + 1) % len(self.data)
        self.size -= 1
        return True

    def front(self):
        return self.data[self.head] if self.size else None

q = CircularQueue(3)
print([q.enqueue(x) for x in [1, 2, 3, 4]])  # [True, True, True, False]
print(q.dequeue(), q.enqueue(4), q.front(), q.data)  # True True 2 [4, 2, 3]

# Time Complexity: O(1) - index arithmetic only
# Space Complexity: O(K) - the fixed buffer
```

```javascript
// Approach: Head index and size
class CircularQueue {
    constructor(capacity) {
        this.data = Array(capacity).fill(null);
        this.head = 0;
        this.size = 0;
    }

    enqueue(value) {
        if (this.size === this.data.length) return false;
        this.data[(this.head + this.size) % this.data.length] = value;
        this.size++;
        return true;
    }

    dequeue() {
        if (this.size === 0) return false;
        this.head = (this.head + 1) % this.data.length;
        this.size--;
        return true;
    }

    front() {
        return this.size ? this.data[this.head] : null;
    }
}

const q = new CircularQueue(3);
console.log([1, 2, 3, 4].map((x) => q.enqueue(x)));  // [ true, true, true, false ]
console.log(q.dequeue(), q.enqueue(4), q.front(), q.data);  // true true 2 [ 4, 2, 3 ]

// Time Complexity: O(1) - index arithmetic only
// Space Complexity: O(K) - the fixed buffer
```

> **Interactive animation:** `all-t07-ring` with `code 7-q1`

2. Build a queue from two stacks

Implement a queue using only stack operations.

```text
push 1, push 2, pop -> 1, push 3, pop -> 2, pop -> 3
```

<a id="7-queues-circular-queues-q2-inbox-and-outbox"></a>

#### Inbox and outbox **T(1) amortized, S(N)**

Pushing goes to the inbox. When the outbox is empty, pour the whole inbox into it; pouring reverses the order, so the oldest item ends on top. **Tip:** pour only when the outbox is empty, or the order breaks. Each item moves at most once, so the average cost stays constant.

```python
# Approach: Inbox and outbox
class QueueFromStacks:
    def __init__(self):
        self.inbox, self.outbox = [], []

    def push(self, value):
        self.inbox.append(value)

    def pop(self):
        if not self.outbox:
            while self.inbox:                       # reverse the order once
                self.outbox.append(self.inbox.pop())
        return self.outbox.pop()

q = QueueFromStacks()
q.push(1)
q.push(2)
first = q.pop()
q.push(3)
print(first, q.pop(), q.pop())  # 1 2 3

# Time Complexity: O(1) amortized - each item is pushed twice and popped twice
# Space Complexity: O(N) - the two stacks
```

```javascript
// Approach: Inbox and outbox
class QueueFromStacks {
    inbox = [];
    outbox = [];

    push(value) {
        this.inbox.push(value);
    }

    pop() {
        if (!this.outbox.length) {
            while (this.inbox.length) this.outbox.push(this.inbox.pop());  // reverse once
        }
        return this.outbox.pop();
    }
}

const q = new QueueFromStacks();
q.push(1);
q.push(2);
const first = q.pop();
q.push(3);
console.log(first, q.pop(), q.pop());  // 1 2 3

// Time Complexity: O(1) amortized - each item is pushed twice and popped twice
// Space Complexity: O(N) - the two stacks
```

> **Interactive animation:** `all-t07-two-stacks` with `code 7-q2`

3. Count recent requests

`ping(t)` records a request at time `t` milliseconds and returns how many requests arrived in the last 3000 ms, including this one. Times only increase.

```text
ping(1) -> 1   ping(100) -> 2   ping(3001) -> 3   ping(3002) -> 3
```

<a id="7-queues-circular-queues-q3-queue-of-timestamps"></a>

#### Queue of timestamps **T(1) amortized, S(W)**

Old requests leave in the same order they arrived, so a queue is the natural fit. Remove from the front everything older than `t - 3000`; what is left is the answer. This is a sliding window over time.

```python
# Approach: Queue of timestamps
from collections import deque

class RecentCounter:
    def __init__(self):
        self.times = deque()

    def ping(self, t):
        self.times.append(t)
        while self.times[0] < t - 3000:
            self.times.popleft()
        return len(self.times)

counter = RecentCounter()
print([counter.ping(t) for t in [1, 100, 3001, 3002]])  # [1, 2, 3, 3]

# Time Complexity: O(1) amortized - each timestamp enters and leaves once
# Space Complexity: O(W) - the requests inside the window
```

```javascript
// Approach: Queue of timestamps
class RecentCounter {
    times = [];
    head = 0;                 // front of the queue

    ping(t) {
        this.times.push(t);
        while (this.times[this.head] < t - 3000) this.head++;
        return this.times.length - this.head;
    }
}

const counter = new RecentCounter();
console.log([1, 100, 3001, 3002].map((t) => counter.ping(t)));  // [ 1, 2, 3, 3 ]

// Time Complexity: O(1) amortized - each timestamp enters and leaves once
// Space Complexity: O(W) - the requests inside the window
```

> **Interactive animation:** `all-t07-recent` with `code 7-q3`

<a id="unit-4"></a>

## Unit 4 — Data Structures · Hashing

Trading memory for constant-time lookup.

<a id="8-hash-sets-hash-maps"></a>

## 8. Hash Sets & Hash Maps

### Theory

- **Insert** `O(1) average` <!-- great -->
- **Look up** `O(1) average` <!-- great -->
- **Delete** `O(1) average` <!-- great -->
- **Worst case** `O(N)` <!-- bad -->

A **hash set** stores unique keys. A **hash map** stores a value for each unique key. Both answer "have I seen this?" in constant time on average, no matter how many keys they hold.

1. **How it works.** A hash function turns the key into a number, and that number picks a slot in an array. Look-up jumps straight to the slot.
2. **Set versus map.** Use a set when presence is enough. Use a map when you must remember something about the key, such as its count or index.
3. **Keys must be stable.** Python requires hashable keys, such as numbers, strings and tuples. JavaScript `Map` compares objects by identity, so turn a pair into a string key.
4. **Order.** Python `dict` and JavaScript `Map` keep insertion order, but neither is sorted.
5. **Average, not guaranteed.** Many keys in the same slot make it slow. Topic 23 shows how tables avoid that.

> **Interactive animation:** `all-t08-lookup`

<a id="8-hash-sets-hash-maps-four-questions-a-map-answers"></a>

#### Four questions a map answers

1. **Seen before?** Store keys in a set.
2. **How many times?** Store `key -> count`.
3. **Where?** Store `key -> index`.
4. **Which group?** Store `group key -> list of members`.

> **Interactive animation:** `all-t08-questions`

```python
from collections import Counter

seen = {3, 5}
print(5 in seen, 7 in seen)  # True False
counts = Counter("banana")
print(counts["a"], counts["z"])  # 3 0
index_of = {}
for i, name in enumerate(["ann", "bob"]):
    index_of[name] = i
print(index_of.get("bob"), index_of.get("cat", -1))  # 1 -1
```

```javascript
const seen = new Set([3, 5]);
console.log(seen.has(5), seen.has(7));  // true false
const counts = new Map();
for (const ch of "banana") counts.set(ch, (counts.get(ch) ?? 0) + 1);
console.log(counts.get("a"), counts.get("z") ?? 0);  // 3 0
const indexOf = new Map(["ann", "bob"].map((name, i) => [name, i]));
console.log(indexOf.get("bob"), indexOf.get("cat") ?? -1);  // 1 -1
```

> **Interactive animation:** `code 8-c1`

> **Analogy** 🧥
>
> **Picture it — a cloakroom**
>
> You hand over a coat and get ticket 42. Later the attendant walks straight to hook 42 instead of checking every coat. The hash function is the machine that prints the ticket from the coat itself.

<a id="8-hash-sets-hash-maps-how-to-approach-problems-with-hashing"></a>

#### How to approach problems with hashing

1. Write the brute force. If the inner loop is **searching for a value**, replace it with a map look-up.
2. Decide what must be remembered from earlier elements, and make that the key.
3. Check the map **before** inserting the current element when an element may not pair with itself.
4. The price is `O(N)` memory. If memory is tight and the data is sorted, two pointers may do the same job.

- **Strength — Removes a loop.** A nested search of `O(N^2)` often becomes one pass of `O(N)`.
- **Weakness — No order.** You cannot ask for the smallest key or the next larger key. Use a balanced tree for that.

> **Warning**
>
> A plain JavaScript object turns every key into a string and inherits names such as `constructor`. Use `Map` and `Set` for algorithm work.

> **Interview**
>
> Say "constant on average". It shows you know collisions exist.

### Questions

1. Two sum

Return the indexes of two numbers that add up to the target. Exactly one answer exists.

```text
nums = [2, 7, 11, 15], target = 9  ->  [0, 1]
```

<a id="8-hash-sets-hash-maps-q1-check-every-pair"></a>

#### 1. Check every pair **T(N^2), S(1)**

Try each pair until one matches. It needs no extra memory, but the inner loop is just a search, which is the part a map can replace.

```python
# Approach: Check every pair
def two_sum(nums, target):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                return [i, j]

print(two_sum([2, 7, 11, 15], 9))  # [0, 1]
print(two_sum([3, 2, 4], 6))  # [1, 2]

# Time Complexity: O(N^2) - all pairs
# Space Complexity: O(1) - no extra storage
```

```javascript
// Approach: Check every pair
function twoSum(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) return [i, j];
        }
    }
}

console.log(twoSum([2, 7, 11, 15], 9));  // [ 0, 1 ]
console.log(twoSum([3, 2, 4], 6));  // [ 1, 2 ]

// Time Complexity: O(N^2) - all pairs
// Space Complexity: O(1) - no extra storage
```

<a id="8-hash-sets-hash-maps-q1-one-pass-with-a-map"></a>

#### 2. One pass with a map **T(N), S(N)**

For each number the partner is known: `target - value`. Ask the map whether it has already appeared. **Tip:** look first and store second, so that `3 + 3 = 6` never uses the same 3 twice.

```python
# Approach: One pass with a map
def two_sum(nums, target):
    index_of = {}
    for i, value in enumerate(nums):
        if target - value in index_of:
            return [index_of[target - value], i]
        index_of[value] = i

print(two_sum([2, 7, 11, 15], 9))  # [0, 1]
print(two_sum([3, 2, 4], 6))  # [1, 2]

# Time Complexity: O(N) - one look-up per element
# Space Complexity: O(N) - the map
```

```javascript
// Approach: One pass with a map
function twoSum(nums, target) {
    const indexOf = new Map();
    for (let i = 0; i < nums.length; i++) {
        const partner = target - nums[i];
        if (indexOf.has(partner)) return [indexOf.get(partner), i];
        indexOf.set(nums[i], i);
    }
}

console.log(twoSum([2, 7, 11, 15], 9));  // [ 0, 1 ]
console.log(twoSum([3, 2, 4], 6));  // [ 1, 2 ]

// Time Complexity: O(N) - one look-up per element
// Space Complexity: O(N) - the map
```

> **Interactive animation:** `all-t08-two-sum` with `code 8-q1`

2. Group anagrams

Put words that are rearrangements of each other into the same group.

```text
["eat", "tea", "tan", "ate", "nat", "bat"]
-> [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]
```

<a id="8-hash-sets-hash-maps-q2-sorted-word-as-the-key"></a>

#### Sorted word as the key **T(N * K log K), S(N * K)**

Grouping needs a key that is the same for all members and different for others. Sorting the letters gives one. **Tip:** for long words, use the 26 letter counts as the key and save the sort.

```python
# Approach: Sorted word as the key
from collections import defaultdict

def group_anagrams(words):
    groups = defaultdict(list)
    for word in words:
        groups["".join(sorted(word))].append(word)
    return list(groups.values())

print(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))  # [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]

# Time Complexity: O(N * K log K) - N words of length K, each sorted
# Space Complexity: O(N * K) - all words are stored
```

```javascript
// Approach: Sorted word as the key
function groupAnagrams(words) {
    const groups = new Map();
    for (const word of words) {
        const key = [...word].sort().join("");
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(word);
    }
    return [...groups.values()];
}

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));  // [ [ 'eat', 'tea', 'ate' ], [ 'tan', 'nat' ], [ 'bat' ] ]

// Time Complexity: O(N * K log K) - N words of length K, each sorted
// Space Complexity: O(N * K) - all words are stored
```

> **Interactive animation:** `all-t08-anagrams` with `code 8-q2`

3. Longest run of consecutive numbers

Return the length of the longest set of consecutive values. The array is not sorted, and the numbers may be anywhere in it.

```text
[100, 4, 200, 1, 3, 2]  ->  4      (1, 2, 3, 4)
```

<a id="8-hash-sets-hash-maps-q3-set-counting-only-from-the-start-of-a-run"></a>

#### Set, counting only from the start of a run **T(N), S(N)**

Put everything in a set. A number starts a run only if `value - 1` is missing, so count upward from those numbers and ignore the rest. That check is what keeps the two loops linear: every number is counted in exactly one run.

```python
# Approach: Set, counting only from the start of a run
def longest_run(nums):
    values = set(nums)
    best = 0
    for value in values:
        if value - 1 in values:
            continue                # not the start of a run
        length = 1
        while value + length in values:
            length += 1
        best = max(best, length)
    return best

print(longest_run([100, 4, 200, 1, 3, 2]))  # 4
print(longest_run([]))  # 0

# Time Complexity: O(N) - each number is visited at most twice
# Space Complexity: O(N) - the set
```

```javascript
// Approach: Set, counting only from the start of a run
function longestRun(nums) {
    const values = new Set(nums);
    let best = 0;
    for (const value of values) {
        if (values.has(value - 1)) continue;    // not the start of a run
        let length = 1;
        while (values.has(value + length)) length++;
        best = Math.max(best, length);
    }
    return best;
}

console.log(longestRun([100, 4, 200, 1, 3, 2]));  // 4
console.log(longestRun([]));  // 0

// Time Complexity: O(N) - each number is visited at most twice
// Space Complexity: O(N) - the set
```

> **Interactive animation:** `all-t08-run` with `code 8-q3`

<a id="unit-5"></a>

## Unit 5 — Data Structures · Trees & Graphs

Structures that model hierarchy and arbitrary connections.

<a id="9-binary-n-ary-trees"></a>

## 9. Binary & N-ary Trees

### Theory

- **Visit every node** `O(N)` <!-- good -->
- **Height of a balanced tree** `O(log N)` <!-- great -->
- **Height of a chain** `O(N)` <!-- bad -->

A tree is a set of nodes connected without any loop. One node is the **root**, and every other node has exactly one parent. Folders on a disk, the HTML of a page and a company chart are all trees.

1. **Vocabulary.** A node with no children is a **leaf**. Nodes with the same parent are **siblings**. A node and everything under it form a **subtree**.
2. **Edges.** A tree with `N` nodes always has `N - 1` edges.
3. **Depth** is the distance from the root down to a node. **Height** is the longest distance from a node down to a leaf. In this course the height counts nodes, so a single node has height 1.
4. **A binary tree** allows at most two children, called left and right. An **N-ary tree** allows any number, stored in a list.
5. **Trees are recursive.** Each child is the root of a smaller tree, so most solutions say: solve the children, then combine.

> **Interactive animation:** `all-t09-terms`

<a id="9-binary-n-ary-trees-shapes-worth-knowing"></a>

#### Shapes worth knowing

1. **Full**: every node has 0 or 2 children.
2. **Complete**: every level is full except possibly the last, which fills from the left. Heaps have this shape.
3. **Perfect**: every level is full. Height `h` gives `2^h - 1` nodes, so half of the nodes are leaves.
4. **Balanced**: left and right heights differ by at most 1 at every node, so the height is `O(log N)`.
5. **Skewed**: every node has one child. It is a linked list in disguise, with height `N`.

```text
Full          Complete        Perfect         Skewed
   1              1               1            1
  / \            / \             / \            \
 2   3          2   3           2   3            2
    / \        / \  /          / \ / \            \
   4   5      4  5 6          4  5 6  7            3
```

Trees are often written in **level order**, with `None` or `null` for a missing child. These helpers convert between the list and the nodes.

> **Interactive animation:** `all-t09-shapes`

```python
from collections import deque

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build_tree(values):             # level order list -> root
    if not values or values[0] is None:
        return None
    root = TreeNode(values[0])
    queue, i = deque([root]), 1
    while queue and i < len(values):
        node = queue.popleft()
        for side in ("left", "right"):
            if i < len(values) and values[i] is not None:
                setattr(node, side, TreeNode(values[i]))
                queue.append(getattr(node, side))
            i += 1
    return root

root = build_tree([1, 2, 3, None, 4])
print(root.left.right.val, root.left.left)  # 4 None
```

```javascript
class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function buildTree(values) {        // level order array -> root
    if (!values.length || values[0] === null) return null;
    const root = new TreeNode(values[0]);
    const queue = [root];
    let i = 1;
    for (const node of queue) {     // the queue grows while we loop over it
        for (const side of ["left", "right"]) {
            if (i < values.length && values[i] !== null) {
                node[side] = new TreeNode(values[i]);
                queue.push(node[side]);
            }
            i++;
        }
    }
    return root;
}

const root = buildTree([1, 2, 3, null, 4]);
console.log(root.left.right.val, root.left.left);  // 4 null
```

> **Interactive animation:** `code 9-c1`

> **Analogy** 🌳
>
> **Picture it — a family tree**
>
> Ask one ancestor "how many people are in your line?" They ask each child the same question, add up the answers, and add one for themselves. Nobody needs to see the whole tree.

<a id="9-binary-n-ary-trees-how-to-approach-tree-problems"></a>

#### How to approach tree problems

1. Decide what one node should **return** to its parent, such as a height, a count or true/false.
2. Write the empty case first. It is usually `0`, `True` or `None`.
3. Combine the two child answers with the node's own value.
4. If the question speaks about **levels**, use a queue instead (topic 17).

- **Strength — Models hierarchy.** Nested data maps onto a tree directly, and balanced trees keep paths short.
- **Weakness — Shape decides speed.** A skewed tree turns `O(log N)` operations into `O(N)`.

> **Warning**
>
> Check whether a problem counts height in nodes or in edges. The two answers differ by one.

> **Interview**
>
> Say the cost as `O(H)` space for the call stack, then explain `H` for a balanced and for a skewed tree.

### Questions

1. Height, size and leaf count

Return the height, the number of nodes and the number of leaves of a binary tree.

```text
      1
     / \
    2   3        height 3, nodes 5, leaves 3
   / \
  4   5
```

<a id="9-binary-n-ary-trees-q1-solve-the-children-then-combine"></a>

#### Solve the children, then combine **T(N), S(H)**

Each node asks both children for their three numbers. Height is `1 + max`, size is `1 + sum`, and leaves are the sum, except that a leaf returns 1. The empty tree returns zeros.

```python
# Approach: Solve the children, then combine
# Helpers from Theory above: build_tree
def measure(node):
    if node is None:
        return 0, 0, 0
    lh, ln, ll = measure(node.left)
    rh, rn, rl = measure(node.right)
    leaves = ll + rl if ll + rl else 1      # no leaves below, so this is one
    return 1 + max(lh, rh), 1 + ln + rn, leaves

print(measure(build_tree([1, 2, 3, 4, 5])))  # (3, 5, 3)
print(measure(None))  # (0, 0, 0)

# Time Complexity: O(N) - each node once
# Space Complexity: O(H) - the call stack, H is the height
```

```javascript
// Approach: Solve the children, then combine
// Helpers from Theory above: buildTree
function measure(node) {
    if (!node) return [0, 0, 0];
    const [lh, ln, ll] = measure(node.left);
    const [rh, rn, rl] = measure(node.right);
    return [1 + Math.max(lh, rh), 1 + ln + rn, ll + rl || 1];  // no leaves below: this is one
}

console.log(measure(buildTree([1, 2, 3, 4, 5])));  // [ 3, 5, 3 ]
console.log(measure(null));  // [ 0, 0, 0 ]

// Time Complexity: O(N) - each node once
// Space Complexity: O(H) - the call stack, H is the height
```

> **Interactive animation:** `all-t09-measure` with `code 9-q1`

2. Is the tree balanced?

A tree is balanced when, at every node, the heights of the two sides differ by at most 1.

```text
[3, 9, 20, null, null, 15, 7]   -> true
[1, 2, null, 3, null, 4]        -> false
```

<a id="9-binary-n-ary-trees-q2-measure-the-height-at-every-node"></a>

#### 1. Measure the height at every node **T(N^2) worst case, S(H)**

Compute both heights at each node and compare them. It is easy to read, but the lower nodes are measured again and again by every ancestor.

```python
# Approach: Measure the height at every node
# Helpers from Theory above: build_tree
def height(node):
    return 1 + max(height(node.left), height(node.right)) if node else 0

def is_balanced(node):
    if node is None:
        return True
    return (abs(height(node.left) - height(node.right)) <= 1
            and is_balanced(node.left) and is_balanced(node.right))

print(is_balanced(build_tree([3, 9, 20, None, None, 15, 7])))  # True
print(is_balanced(build_tree([1, 2, None, 3, None, 4])))  # False

# Time Complexity: O(N^2) worst case - a skewed tree repeats the height work
# Space Complexity: O(H) - the call stack
```

```javascript
// Approach: Measure the height at every node
// Helpers from Theory above: buildTree
const height = (node) => (node ? 1 + Math.max(height(node.left), height(node.right)) : 0);

function isBalanced(node) {
    if (!node) return true;
    return Math.abs(height(node.left) - height(node.right)) <= 1
        && isBalanced(node.left) && isBalanced(node.right);
}

console.log(isBalanced(buildTree([3, 9, 20, null, null, 15, 7])));  // true
console.log(isBalanced(buildTree([1, 2, null, 3, null, 4])));  // false

// Time Complexity: O(N^2) worst case - a skewed tree repeats the height work
// Space Complexity: O(H) - the call stack
```

<a id="9-binary-n-ary-trees-q2-return-the-height-or-a-failure-mark"></a>

#### 2. Return the height or a failure mark **T(N), S(H)**

One upward pass is enough. Each node returns its height, or `-1` when something below is unbalanced. The `-1` travels straight up, so no node is measured twice. **Tip:** returning a special value is a common way to carry two answers in one number.

```python
# Approach: Return the height or a failure mark
# Helpers from Theory above: build_tree
def is_balanced(root):
    def height(node):
        if node is None:
            return 0
        left, right = height(node.left), height(node.right)
        if left < 0 or right < 0 or abs(left - right) > 1:
            return -1                # unbalanced somewhere below
        return 1 + max(left, right)
    return height(root) >= 0

print(is_balanced(build_tree([3, 9, 20, None, None, 15, 7])))  # True
print(is_balanced(build_tree([1, 2, None, 3, None, 4])))  # False

# Time Complexity: O(N) - one pass
# Space Complexity: O(H) - the call stack
```

```javascript
// Approach: Return the height or a failure mark
// Helpers from Theory above: buildTree
function isBalanced(root) {
    const height = (node) => {
        if (!node) return 0;
        const left = height(node.left), right = height(node.right);
        if (left < 0 || right < 0 || Math.abs(left - right) > 1) return -1;  // unbalanced below
        return 1 + Math.max(left, right);
    };
    return height(root) >= 0;
}

console.log(isBalanced(buildTree([3, 9, 20, null, null, 15, 7])));  // true
console.log(isBalanced(buildTree([1, 2, null, 3, null, 4])));  // false

// Time Complexity: O(N) - one pass
// Space Complexity: O(H) - the call stack
```

> **Interactive animation:** `all-t09-balanced` with `code 9-q2`

3. Total size of a folder

A folder contains files with a size and other folders. Return the total size of a folder. This is an N-ary tree.

```text
root
├── a.txt 10
└── src
    ├── b.js 20
    └── lib
        └── c.js 5       total 35
```

<a id="9-binary-n-ary-trees-q3-recursion-over-a-list-of-children"></a>

#### Recursion over a list of children **T(N), S(H)**

Nothing changes from binary trees except that "left and right" becomes a loop over all children. A file is a leaf with its own size; a folder is the sum of what it holds.

```python
# Approach: Recursion over a list of children
def total(node):
    if "size" in node:
        return node["size"]                     # a file
    return sum(total(child) for child in node["children"])

root = {"children": [
    {"size": 10},
    {"children": [{"size": 20}, {"children": [{"size": 5}]}]},
]}
print(total(root), total({"children": []}))  # 35 0

# Time Complexity: O(N) - each file and folder once
# Space Complexity: O(H) - the depth of the folders
```

```javascript
// Approach: Recursion over a list of children
function total(node) {
    if ("size" in node) return node.size;       // a file
    return node.children.reduce((sum, child) => sum + total(child), 0);
}

const root = { children: [
    { size: 10 },
    { children: [{ size: 20 }, { children: [{ size: 5 }] }] },
] };
console.log(total(root), total({ children: [] }));  // 35 0

// Time Complexity: O(N) - each file and folder once
// Space Complexity: O(H) - the depth of the folders
```

> **Interactive animation:** `all-t09-folder` with `code 9-q3`

<a id="10-graph-representations"></a>

## 10. Graph Representations

### Theory

- **Adjacency list space** `O(V + E)` <!-- great -->
- **Adjacency matrix space** `O(V^2)` <!-- bad -->
- **Matrix edge check** `O(1)` <!-- great -->
- **List all neighbours** `O(degree)` <!-- good -->

A graph is a set of **vertices** (points) joined by **edges** (connections). Unlike a tree, a graph may have loops, separate pieces, and more than one path between two points. We write `V` for the number of vertices and `E` for the number of edges.

1. **Directed or undirected.** A directed edge goes one way, like following someone online. An undirected edge goes both ways, like a handshake.
2. **Weighted or unweighted.** A weight is the cost of using an edge, such as distance or price.
3. **Cyclic or acyclic.** A **DAG** is a directed graph with no cycles. Task dependencies form a DAG.
4. **Bipartite.** The vertices split into two groups, and every edge joins one group to the other.
5. **Degree** is the number of edges at a vertex. In a directed graph, count **in-degree** and **out-degree** separately.

> **Interactive animation:** `all-t10-kinds`

<a id="10-graph-representations-four-ways-to-store-a-graph"></a>

#### Four ways to store a graph

1. **Adjacency list**: for each vertex, a list of its neighbours. It uses `O(V + E)` memory and is the default choice.
2. **Adjacency matrix**: a `V x V` grid where cell `(u, v)` tells whether the edge exists. Use it for dense graphs or many "is there an edge?" checks.
3. **Edge list**: plain `(u, v, weight)` entries. Kruskal and Bellman-Ford work directly on it.
4. **Implicit graph**: no storage at all. Neighbours are computed when needed, as in a grid or a puzzle where each state leads to the next.

```text
Edges: A-B, A-C, B-D          Matrix    A B C D
List   A: B C                      A    0 1 1 0
       B: A D                      B    1 0 0 1
       C: A                        C    1 0 0 0
       D: B                        D    0 1 0 0
```

> **Interactive animation:** `all-t10-store`

```python
def make_graph(edges, directed=False):      # edge list -> adjacency list
    graph = {}
    for u, v in edges:
        graph.setdefault(u, []).append(v)
        graph.setdefault(v, [])             # every vertex gets an entry
        if not directed:
            graph[v].append(u)
    return graph

print(make_graph([("A", "B"), ("A", "C"), ("B", "D")]))  # {'A': ['B', 'C'], 'B': ['A', 'D'], 'C': ['A'], 'D': ['B']}
```

```javascript
function makeGraph(edges, directed = false) {   // edge list -> adjacency list
    const graph = {};
    for (const [u, v] of edges) {
        (graph[u] ??= []).push(v);
        graph[v] ??= [];                        // every vertex gets an entry
        if (!directed) graph[v].push(u);
    }
    return graph;
}

console.log(JSON.stringify(makeGraph([["A", "B"], ["A", "C"], ["B", "D"]])));  // {"A":["B","C"],"B":["A","D"],"C":["A"],"D":["B"]}
```

> **Interactive animation:** `code 10-c1`

> **Analogy** 🚇
>
> **Picture it — a metro map**
>
> Stations are vertices and tracks are edges. An adjacency list is the sign at each station listing the next stops. A matrix is a wall chart with every station on both sides and a mark where two are connected; it is quick to check but mostly blank.

<a id="10-graph-representations-how-to-approach-graph-problems"></a>

#### How to approach graph problems

1. State what a vertex is and what an edge is. This sentence turns many puzzles into standard graph problems.
2. Ask: directed? weighted? can it be disconnected?
3. Choose the storage from the questions you must answer, then choose the algorithm.
4. Keep a `visited` set. Without it, a cycle loops forever.

- **Strength — Models almost anything.** Roads, friendships, dependencies and game states are all graphs.
- **Weakness — Easy to loop forever.** Cycles and separate components need explicit handling.

> **Warning**
>
> For an undirected graph, add both directions. Forgetting one is the most common bug in graph code.

> **Interview**
>
> Give costs as `O(V + E)`, never as `O(N)`. It shows that you counted both the vertices and the edges.

### Questions

1. Adjacency list versus matrix

Build both forms from an edge list and use each for the question it answers best.

<a id="10-graph-representations-q1-build-both"></a>

#### Build both **T(V^2 + E), S(V^2)**

The list is filled by appending each endpoint to the other. The matrix starts with zeros and marks two cells per undirected edge. Compare the memory: 4 vertices with 3 edges need 6 list entries but 16 matrix cells.

```python
# Approach: Build both
def build_both(n, edges):
    neighbours = [[] for _ in range(n)]
    matrix = [[0] * n for _ in range(n)]
    for u, v in edges:
        neighbours[u].append(v)
        neighbours[v].append(u)
        matrix[u][v] = matrix[v][u] = 1
    return neighbours, matrix

neighbours, matrix = build_both(4, [(0, 1), (0, 2), (1, 3)])
print(neighbours)  # [[1, 2], [0, 3], [0], [1]]
print(matrix)  # [[0, 1, 1, 0], [1, 0, 0, 1], [1, 0, 0, 0], [0, 1, 0, 0]]
print(neighbours[0], matrix[2][3] == 1)  # [1, 2] False

# Time Complexity: O(V^2 + E) - the matrix must be created first
# Space Complexity: O(V^2) - the matrix dominates
```

```javascript
// Approach: Build both
function buildBoth(n, edges) {
    const neighbours = Array.from({ length: n }, () => []);
    const matrix = Array.from({ length: n }, () => Array(n).fill(0));
    for (const [u, v] of edges) {
        neighbours[u].push(v);
        neighbours[v].push(u);
        matrix[u][v] = matrix[v][u] = 1;
    }
    return [neighbours, matrix];
}

const [neighbours, matrix] = buildBoth(4, [[0, 1], [0, 2], [1, 3]]);
console.log(JSON.stringify(neighbours));  // [[1,2],[0,3],[0],[1]]
console.log(JSON.stringify(matrix));  // [[0,1,1,0],[1,0,0,1],[1,0,0,0],[0,1,0,0]]
console.log(neighbours[0], matrix[2][3] === 1);  // [ 1, 2 ] false

// Time Complexity: O(V^2 + E) - the matrix must be created first
// Space Complexity: O(V^2) - the matrix dominates
```

> **Interactive animation:** `all-t10-build` with `code 10-q1`

2. Find the town judge

In a town of `n` people, `trust[i] = [a, b]` means `a` trusts `b`. The judge trusts nobody and is trusted by everyone else. Return the judge, or `-1`.

```text
n = 3, trust = [[1,3], [2,3]]          -> 3
n = 3, trust = [[1,3], [2,3], [3,1]]   -> -1
```

<a id="10-graph-representations-q2-count-in-degree-minus-out-degree"></a>

#### Count in-degree minus out-degree **T(V + E), S(V)**

Read "trusts" as a directed edge. The judge is the vertex with in-degree `n - 1` and out-degree `0`. One score per person covers both conditions: add one when trusted, subtract one when trusting. Only the judge can reach `n - 1`.

```python
# Approach: Count in-degree minus out-degree
def find_judge(n, trust):
    score = [0] * (n + 1)
    for a, b in trust:
        score[a] -= 1        # a trusts someone, so a is not the judge
        score[b] += 1
    for person in range(1, n + 1):
        if score[person] == n - 1:
            return person
    return -1

print(find_judge(3, [[1, 3], [2, 3]]))  # 3
print(find_judge(3, [[1, 3], [2, 3], [3, 1]]))  # -1

# Time Complexity: O(V + E) - one pass over edges and one over people
# Space Complexity: O(V) - the scores
```

```javascript
// Approach: Count in-degree minus out-degree
function findJudge(n, trust) {
    const score = Array(n + 1).fill(0);
    for (const [a, b] of trust) {
        score[a]--;          // a trusts someone, so a is not the judge
        score[b]++;
    }
    for (let person = 1; person <= n; person++) {
        if (score[person] === n - 1) return person;
    }
    return -1;
}

console.log(findJudge(3, [[1, 3], [2, 3]]));  // 3
console.log(findJudge(3, [[1, 3], [2, 3], [3, 1]]));  // -1

// Time Complexity: O(V + E) - one pass over edges and one over people
// Space Complexity: O(V) - the scores
```

> **Interactive animation:** `all-t10-judge` with `code 10-q2`

3. Reverse every edge of a directed graph

Return a new adjacency list in which all edges point the other way. This "transpose" is used to ask who can reach a vertex.

```text
A -> B, A -> C, B -> C      becomes      B -> A, C -> A, C -> B
```

<a id="10-graph-representations-q3-walk-every-edge-once"></a>

#### Walk every edge once **T(V + E), S(V + E)**

Give every vertex an empty list first, so vertices without incoming edges are not lost. Then turn each `u -> v` into `v -> u`.

```python
# Approach: Walk every edge once
def transpose(graph):
    flipped = {u: [] for u in graph}
    for u in graph:
        for v in graph[u]:
            flipped[v].append(u)
    return flipped

print(transpose({"A": ["B", "C"], "B": ["C"], "C": []}))  # {'A': [], 'B': ['A'], 'C': ['A', 'B']}

# Time Complexity: O(V + E) - every vertex and every edge once
# Space Complexity: O(V + E) - the new graph
```

```javascript
// Approach: Walk every edge once
function transpose(graph) {
    const flipped = Object.fromEntries(Object.keys(graph).map((u) => [u, []]));
    for (const u in graph) {
        for (const v of graph[u]) flipped[v].push(u);
    }
    return flipped;
}

console.log(JSON.stringify(transpose({ A: ["B", "C"], B: ["C"], C: [] })));  // {"A":[],"B":["A"],"C":["A","B"]}

// Time Complexity: O(V + E) - every vertex and every edge once
// Space Complexity: O(V + E) - the new graph
```

> **Interactive animation:** `all-t10-transpose` with `code 10-q3`

<a id="unit-6"></a>

## Unit 6 — Algorithms · Core Array Patterns

Three patterns that turn quadratic scans into linear ones.

<a id="11-prefix-sums-carry-forward"></a>

## 11. Prefix Sums & Carry Forward

### Theory

- **Build prefix sums** `O(N)` <!-- good -->
- **Range sum query** `O(1)` <!-- great -->
- **Extra space** `O(N)` <!-- ok -->

A **prefix sum** array stores the running total up to each position. After one pass, the sum of any range is a single subtraction.

1. **Definition.** `P[0] = 0` and `P[i + 1] = P[i] + A[i]`. So `P[i]` is the sum of the first `i` elements.
2. **Range sum.** `sum(A[l..r]) = P[r + 1] - P[l]`: everything up to `r`, minus everything before `l`.
3. **The extra zero matters.** With `P[0] = 0`, ranges that start at index 0 need no special case.
4. **It works for anything you can undo.** Sums, counts and XOR work. Maximum does not, because you cannot subtract a maximum.

> **Interactive animation:** `all-t11-build`

<a id="11-prefix-sums-carry-forward-carry-forward"></a>

#### Carry forward

1. Often you do not need the whole array of totals, only the latest one. Keep it in a variable and **carry it forward** as you scan.
2. Typical carried values: running sum, best value so far, count of a letter seen so far, or last index of something.
3. The question to ask at each index is: "what would I like to know about everything on my left?"

> **Interactive animation:** `all-t11-carry`

```python
nums = [3, 1, 4, 1, 5]
prefix = [0]
for value in nums:
    prefix.append(prefix[-1] + value)
print(prefix)  # [0, 3, 4, 8, 9, 14]
print(prefix[4] - prefix[1])    # sum of nums[1..3] = 1 + 4 + 1  # 6
```

```javascript
const nums = [3, 1, 4, 1, 5];
const prefix = [0];
for (const value of nums) prefix.push(prefix.at(-1) + value);
console.log(prefix);  // [ 0, 3, 4, 8, 9, 14 ]
console.log(prefix[4] - prefix[1]);    // sum of nums[1..3] = 1 + 4 + 1  // 6
```

> **Interactive animation:** `code 11-c1`

> **Analogy** 🛣️
>
> **Picture it — kilometre stones on a road**
>
> To find the distance between two towns you do not measure the road again. You subtract the numbers on the two stones. Prefix sums put a stone at every index.

<a id="11-prefix-sums-carry-forward-how-to-recognise-it"></a>

#### How to recognise it

1. **Many range-sum queries on data that does not change**: prefix sums.
2. **"Count subarrays with sum K"**: prefix sum plus a hash map, and it works with negative numbers.
3. **"Left part versus right part"**: total minus prefix gives the right side.
4. **Data changes between queries**: move to a Fenwick or segment tree (topics 28 and 29).

- **Strength — Instant queries.** One `O(N)` preparation makes every range sum `O(1)`.
- **Weakness — Frozen data.** Changing one element means rebuilding every later total.

> **Warning**
>
> Totals can grow large. In languages with fixed-size integers use a 64-bit type; in JavaScript stay below `2^53`.

> **Interview**
>
> Start with the brute force cost for `Q` queries, `O(N * Q)`, then show that prefix sums make it `O(N + Q)`.

### Questions

1. Range sum queries

Answer many queries `(l, r)` with the sum of `A[l..r]`.

```text
A = [2, 4, 1, 6, 3], queries (0,2) (1,3) (4,4)  ->  7, 11, 3
```

<a id="11-prefix-sums-carry-forward-q1-prefix-sums"></a>

#### Prefix sums **T(N + Q), S(N)**

Prepare once, then answer each query with one subtraction. The two "stones" are `P[r + 1]` and `P[l]`.

```python
# Approach: Prefix sums
def range_sums(nums, queries):
    prefix = [0]
    for value in nums:
        prefix.append(prefix[-1] + value)
    return [prefix[r + 1] - prefix[l] for l, r in queries]

print(range_sums([2, 4, 1, 6, 3], [(0, 2), (1, 3), (4, 4)]))  # [7, 11, 3]

# Time Complexity: O(N + Q) - one build, then constant work per query
# Space Complexity: O(N) - the prefix array
```

```javascript
// Approach: Prefix sums
function rangeSums(nums, queries) {
    const prefix = [0];
    for (const value of nums) prefix.push(prefix.at(-1) + value);
    return queries.map(([l, r]) => prefix[r + 1] - prefix[l]);
}

console.log(rangeSums([2, 4, 1, 6, 3], [[0, 2], [1, 3], [4, 4]]));  // [ 7, 11, 3 ]

// Time Complexity: O(N + Q) - one build, then constant work per query
// Space Complexity: O(N) - the prefix array
```

> **Interactive animation:** `all-t11-query` with `code 11-q1`

2. Equilibrium index

Return the first index where the sum of the elements on the left equals the sum on the right, or `-1`.

```text
[1, 7, 3, 6, 5, 6]  ->  3      (1 + 7 + 3 = 11 = 5 + 6)
```

<a id="11-prefix-sums-carry-forward-q2-total-and-a-carried-left-sum"></a>

#### Total and a carried left sum **T(N), S(1)**

You know the total. While scanning, carry the left sum; the right sum is then `total - left - A[i]`. No array is needed, only two numbers.

```python
# Approach: Total and a carried left sum
def equilibrium(nums):
    total, left = sum(nums), 0
    for i, value in enumerate(nums):
        if left == total - left - value:
            return i
        left += value            # carry forward for the next index
    return -1

print(equilibrium([1, 7, 3, 6, 5, 6]))  # 3
print(equilibrium([1, 2, 3]))  # -1

# Time Complexity: O(N) - one pass for the total and one for the scan
# Space Complexity: O(1) - two numbers
```

```javascript
// Approach: Total and a carried left sum
function equilibrium(nums) {
    const total = nums.reduce((a, b) => a + b, 0);
    let left = 0;
    for (let i = 0; i < nums.length; i++) {
        if (left === total - left - nums[i]) return i;
        left += nums[i];         // carry forward for the next index
    }
    return -1;
}

console.log(equilibrium([1, 7, 3, 6, 5, 6]));  // 3
console.log(equilibrium([1, 2, 3]));  // -1

// Time Complexity: O(N) - one pass for the total and one for the scan
// Space Complexity: O(1) - two numbers
```

> **Interactive animation:** `all-t11-equilibrium` with `code 11-q2`

3. Count subarrays with sum K

Return how many subarrays add up to `k`. Numbers may be negative.

```text
[1, 2, 3, -3, 3], k = 3  ->  5
```

<a id="11-prefix-sums-carry-forward-q3-extend-every-start"></a>

#### 1. Extend every start **T(N^2), S(1)**

Fix each start and carry the running sum to the right. This already improves on adding each subarray from scratch, but it still visits every pair.

```python
# Approach: Extend every start
def count_subarrays(nums, k):
    count = 0
    for start in range(len(nums)):
        total = 0
        for end in range(start, len(nums)):
            total += nums[end]
            count += total == k
    return count

print(count_subarrays([1, 2, 3, -3, 3], 3))  # 5
print(count_subarrays([1, 1, 1], 2))  # 2

# Time Complexity: O(N^2) - all start and end pairs
# Space Complexity: O(1) - one running sum
```

```javascript
// Approach: Extend every start
function countSubarrays(nums, k) {
    let count = 0;
    for (let start = 0; start < nums.length; start++) {
        let total = 0;
        for (let end = start; end < nums.length; end++) {
            total += nums[end];
            if (total === k) count++;
        }
    }
    return count;
}

console.log(countSubarrays([1, 2, 3, -3, 3], 3));  // 5
console.log(countSubarrays([1, 1, 1], 2));  // 2

// Time Complexity: O(N^2) - all start and end pairs
// Space Complexity: O(1) - one running sum
```

<a id="11-prefix-sums-carry-forward-q3-prefix-sum-with-a-hash-map"></a>

#### 2. Prefix sum with a hash map **T(N), S(N)**

A subarray ending here has sum `k` when some earlier prefix equals `current - k`. So count how often each prefix has appeared. **Tip:** start the map with `{0: 1}`; the empty prefix stands for subarrays that begin at index 0. A sliding window fails here, because negative numbers mean the sum does not grow steadily.

```python
# Approach: Prefix sum with a hash map
def count_subarrays(nums, k):
    seen = {0: 1}
    prefix = count = 0
    for value in nums:
        prefix += value
        count += seen.get(prefix - k, 0)        # earlier prefixes that fit
        seen[prefix] = seen.get(prefix, 0) + 1
    return count

print(count_subarrays([1, 2, 3, -3, 3], 3))  # 5
print(count_subarrays([1, 1, 1], 2))  # 2

# Time Complexity: O(N) - one pass
# Space Complexity: O(N) - the map of prefixes
```

```javascript
// Approach: Prefix sum with a hash map
function countSubarrays(nums, k) {
    const seen = new Map([[0, 1]]);
    let prefix = 0, count = 0;
    for (const value of nums) {
        prefix += value;
        count += seen.get(prefix - k) ?? 0;     // earlier prefixes that fit
        seen.set(prefix, (seen.get(prefix) ?? 0) + 1);
    }
    return count;
}

console.log(countSubarrays([1, 2, 3, -3, 3], 3));  // 5
console.log(countSubarrays([1, 1, 1], 2));  // 2

// Time Complexity: O(N) - one pass
// Space Complexity: O(N) - the map of prefixes
```

> **Interactive animation:** `all-t11-count-k` with `code 11-q3`

<a id="12-two-pointers"></a>

## 12. Two Pointers

### Theory

- **Typical time** `O(N)` <!-- great -->
- **Extra space** `O(1)` <!-- great -->
- **Needs** `sorted or ordered data` <!-- ok -->

Two pointers means moving two indexes through the data in a planned way, so that each step rules out many possibilities at once. It often replaces a nested loop.

1. **Converging pointers** start at both ends and move inward. Use them on sorted arrays and mirrored strings.
2. **Same-direction pointers** both move right. A **read** pointer scans and a **write** pointer marks where the next kept item goes.
3. **Fast and slow pointers** move at different speeds along a linked list. They find the middle and detect loops.
4. **Why it is linear.** Each pointer only moves forward, or only inward, so the total number of moves is at most `2N`.

> **Interactive animation:** `all-t12-converge`

<a id="12-two-pointers-why-it-is-safe-to-discard"></a>

#### Why it is safe to discard

1. Suppose the array is sorted and `A[L] + A[R]` is too small. Then `A[L]` with anything left of `R` is smaller still.
2. So no partner exists for `A[L]`, and `L` may move on forever.
3. The same argument works for `R` when the sum is too large. **If you cannot make this argument, two pointers is the wrong tool.**

> **Interactive animation:** `all-t12-discard`

```python
def slow_fast_middle(values):
    slow = fast = 0
    while fast + 1 < len(values):
        slow += 1
        fast += 2
    return values[slow]

print(slow_fast_middle([1, 2, 3, 4, 5]))  # 3
```

```javascript
function slowFastMiddle(values) {
    let slow = 0, fast = 0;
    while (fast + 1 < values.length) {
        slow += 1;
        fast += 2;
    }
    return values[slow];
}

console.log(slowFastMiddle([1, 2, 3, 4, 5]));  // 3
```

> **Interactive animation:** `code 12-c1`

> **Analogy** 🏃
>
> **Picture it — two runners on a track**
>
> If one runner is twice as fast, then when the fast one finishes, the slow one is exactly halfway. If the track is a circle, the fast runner must catch the slow one from behind. That is how loops are found.

<a id="12-two-pointers-how-to-recognise-it"></a>

#### How to recognise it

1. **Sorted array and a target pair**: converge from the ends.
2. **"In place", "remove", "move to the end"**: read and write pointers.
3. **Linked list middle, loop, or k-th from the end**: fast and slow pointers.
4. **Unsorted array and a target pair**: use a hash map, or sort first if indexes do not matter.

- **Strength — No extra memory.** Two indexes replace a map or a second array.
- **Weakness — Needs structure.** Without sorted order, or another reason to discard, it gives wrong answers.

> **Warning**
>
> Decide whether the loop runs while `left < right` or `left <= right`. Use `<` when the two pointers must be different elements.

> **Interview**
>
> Explain the discard argument out loud. It is the proof that your linear solution misses nothing.

### Questions

1. Pair with a given sum in a sorted array

Return the 1-based positions of two numbers that add up to the target.

```text
[2, 7, 11, 15], target = 18  ->  [2, 3]
```

<a id="12-two-pointers-q1-converge-from-both-ends"></a>

#### Converge from both ends **T(N), S(1)**

Start with the smallest and the largest. Too small means the left value is useless, so move `left`. Too large means the right value is useless, so move `right`.

```python
# Approach: Converge from both ends
def pair_sum(nums, target):
    left, right = 0, len(nums) - 1
    while left < right:
        total = nums[left] + nums[right]
        if total == target:
            return [left + 1, right + 1]
        if total < target:
            left += 1
        else:
            right -= 1
    return []

print(pair_sum([2, 7, 11, 15], 18))  # [2, 3]
print(pair_sum([1, 2, 3], 10))  # []

# Time Complexity: O(N) - each step discards one element
# Space Complexity: O(1) - two indexes
```

```javascript
// Approach: Converge from both ends
function pairSum(nums, target) {
    let left = 0, right = nums.length - 1;
    while (left < right) {
        const total = nums[left] + nums[right];
        if (total === target) return [left + 1, right + 1];
        if (total < target) left++;
        else right--;
    }
    return [];
}

console.log(pairSum([2, 7, 11, 15], 18));  // [ 2, 3 ]
console.log(pairSum([1, 2, 3], 10));  // []

// Time Complexity: O(N) - each step discards one element
// Space Complexity: O(1) - two indexes
```

> **Interactive animation:** `all-t12-pair` with `code 12-q1`

2. Move zeroes to the end

Move all zeroes to the end and keep the order of the other elements. Work in place.

```text
[0, 1, 0, 3, 12]  ->  [1, 3, 12, 0, 0]
```

<a id="12-two-pointers-q2-read-and-write-pointers"></a>

#### Read and write pointers **T(N), S(1)**

Everything before `write` is finished and contains no zero. `read` looks for the next non-zero and swaps it into place. The gap between the pointers is always filled with zeroes.

```python
# Approach: Read and write pointers
def move_zeroes(nums):
    write = 0
    for read in range(len(nums)):
        if nums[read] != 0:
            nums[write], nums[read] = nums[read], nums[write]
            write += 1
    return nums

print(move_zeroes([0, 1, 0, 3, 12]))  # [1, 3, 12, 0, 0]
print(move_zeroes([0, 0]))  # [0, 0]

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - in place
```

```javascript
// Approach: Read and write pointers
function moveZeroes(nums) {
    let write = 0;
    for (let read = 0; read < nums.length; read++) {
        if (nums[read] !== 0) {
            [nums[write], nums[read]] = [nums[read], nums[write]];
            write++;
        }
    }
    return nums;
}

console.log(moveZeroes([0, 1, 0, 3, 12]));  // [ 1, 3, 12, 0, 0 ]
console.log(moveZeroes([0, 0]));  // [ 0, 0 ]

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - in place
```

> **Interactive animation:** `all-t12-zeroes` with `code 12-q2`

3. Find where a linked list loops

If the list has a cycle, return the value of the node where it begins. Otherwise return nothing.

```text
1 -> 2 -> 3 -> 4 -> 5 -> back to 3      cycle begins at 3
```

<a id="12-two-pointers-q3-floyds-fast-and-slow-pointers"></a>

#### Floyd's fast and slow pointers **T(N), S(1)**

If there is a loop, the fast pointer gains one node per step and must meet the slow one inside it. Then move one pointer back to the head and advance both one step at a time: they meet at the start of the loop. **Why:** when they first meet, the distance from the head to the loop equals the distance from the meeting point to the loop start, plus whole laps.

```python
# Approach: Floyd's fast and slow pointers
# Helpers from topic 5: build
def cycle_start(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:                 # they met inside the loop
            slow = head
            while slow is not fast:
                slow, fast = slow.next, fast.next
            return slow.val
    return None

head = build([1, 2, 3, 4, 5])
print(cycle_start(head))  # None
head.next.next.next.next.next = head.next.next     # 5 -> 3
print(cycle_start(head))  # 3

# Time Complexity: O(N) - at most a few passes over the list
# Space Complexity: O(1) - two pointers instead of a visited set
```

```javascript
// Approach: Floyd's fast and slow pointers
// Helpers from topic 5: build
function cycleStart(head) {
    let slow = head, fast = head;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow === fast) {             // they met inside the loop
            slow = head;
            while (slow !== fast) {
                slow = slow.next;
                fast = fast.next;
            }
            return slow.val;
        }
    }
    return null;
}

const head = build([1, 2, 3, 4, 5]);
console.log(cycleStart(head));  // null
head.next.next.next.next.next = head.next.next;    // 5 -> 3
console.log(cycleStart(head));  // 3

// Time Complexity: O(N) - at most a few passes over the list
// Space Complexity: O(1) - two pointers instead of a visited set
```

> **Interactive animation:** `all-t12-cycle` with `code 12-q3`

4. Container with the most water

Each value is the height of a vertical line. Choose two lines that hold the most water. The amount is the width between them times the shorter height.

```text
[1, 8, 6, 2, 5, 4, 8, 3, 7]  ->  49      (heights 8 and 7, width 7)
```

<a id="12-two-pointers-q4-move-the-shorter-line"></a>

#### Move the shorter line **T(N), S(1)**

Start as wide as possible. Moving inward always loses width, so the only way to gain is a taller short side. The taller line cannot help while the shorter one limits the height, so move the shorter one.

```python
# Approach: Move the shorter line
def most_water(heights):
    left, right, best = 0, len(heights) - 1, 0
    while left < right:
        best = max(best, (right - left) * min(heights[left], heights[right]))
        if heights[left] < heights[right]:
            left += 1
        else:
            right -= 1
    return best

print(most_water([1, 8, 6, 2, 5, 4, 8, 3, 7]))  # 49

# Time Complexity: O(N) - each step discards one line
# Space Complexity: O(1) - two indexes
```

```javascript
// Approach: Move the shorter line
function mostWater(heights) {
    let left = 0, right = heights.length - 1, best = 0;
    while (left < right) {
        best = Math.max(best, (right - left) * Math.min(heights[left], heights[right]));
        if (heights[left] < heights[right]) left++;
        else right--;
    }
    return best;
}

console.log(mostWater([1, 8, 6, 2, 5, 4, 8, 3, 7]));  // 49

// Time Complexity: O(N) - each step discards one line
// Space Complexity: O(1) - two indexes
```

> **Interactive animation:** `all-t12-water` with `code 12-q4`

<a id="13-sliding-window"></a>

## 13. Sliding Window

### Theory

- **Time** `O(N)` <!-- great -->
- **Brute force** `O(N * K) or O(N^2)` <!-- bad -->
- **Extra space** `O(1) to O(K)` <!-- good -->

A sliding window looks at a contiguous part of the data and moves it along. When it moves by one step, only the element that **enters** and the element that **leaves** matter. Everything in between is reused.

1. **Fixed size.** The window length is given as `K`. Each step adds one element on the right and drops one on the left.
2. **Variable size.** The right edge always moves on. The left edge moves only while the window breaks a rule.
3. **State.** Keep something cheap to update: a sum, a count per letter, or a number of distinct values.
4. **Why it is linear.** Each edge passes over each element once, so the total is at most `2N` moves.

> **Interactive animation:** `all-t13-fixed`

<a id="13-sliding-window-longest-versus-shortest"></a>

#### Longest versus shortest

1. **Longest valid window**: shrink while the window is **invalid**, then record its length.
2. **Shortest valid window**: record the length and shrink while the window is still **valid**.
3. Mixing up these two is the usual reason a window solution is off by one.

```text
Longest                          Shortest
for each right:                  for each right:
    add A[right]                     add A[right]
    while invalid: drop left         while valid: record, drop left
    record length
```

> **Interactive animation:** `all-t13-shapes`

<a id="13-sliding-window-when-a-window-is-allowed"></a>

#### When a window is allowed

1. Growing the window must push the condition in one direction, and shrinking must push it back.
2. With only positive numbers, adding elements always raises the sum, so a window works.
3. With negative numbers the sum can go either way. Use prefix sums with a map instead (topic 11).

```python
nums, k = [2, 1, 5, 1, 3, 2], 3
window = sum(nums[:k])
best = window
for right in range(k, len(nums)):
    window += nums[right] - nums[right - k]   # one enters, one leaves
    best = max(best, window)
print(best)  # 9
```

```javascript
const nums = [2, 1, 5, 1, 3, 2], k = 3;
let window = nums.slice(0, k).reduce((a, b) => a + b, 0);
let best = window;
for (let right = k; right < nums.length; right++) {
    window += nums[right] - nums[right - k];  // one enters, one leaves
    best = Math.max(best, window);
}
console.log(best);  // 9
```

> **Interactive animation:** `code 13-c1`

> **Analogy** 🚆
>
> **Picture it — the view from a train**
>
> Your window shows a fixed stretch of the landscape. As the train moves, a new tree appears on one side and an old one disappears on the other. You never look at the whole view again.

<a id="13-sliding-window-how-to-recognise-it"></a>

#### How to recognise it

1. The answer is a **contiguous** subarray or substring.
2. The words "longest", "shortest", "at most K" or "of size K" appear.
3. The brute force recomputes nearly the same thing for neighbouring windows.

- **Strength — Reuses work.** Each step costs constant time, whatever the window size.
- **Weakness — Contiguous only.** It cannot pick elements that are apart, and it needs a condition that moves one way.

> **Warning**
>
> The window length is `right - left + 1`. Update the state for the leaving element **before** you move `left`.

> **Interview**
>
> First name the window's rule, for example "at most two distinct letters". Then say what makes it invalid and how you repair it.

### Questions

1. Maximum sum of a window of size K

Return the largest sum of `k` neighbouring elements.

```text
[2, 1, 5, 1, 3, 2], k = 3  ->  9      (5 + 1 + 3)
```

<a id="13-sliding-window-q1-fixed-window"></a>

#### Fixed window **T(N), S(1)**

Build the first window, then slide. The new sum is the old sum plus the entering value minus the leaving value. Negative numbers are fine here, because the size never depends on the sum.

```python
# Approach: Fixed window
def max_window(nums, k):
    window = sum(nums[:k])
    best = window
    for right in range(k, len(nums)):
        window += nums[right] - nums[right - k]
        best = max(best, window)
    return best

print(max_window([2, 1, 5, 1, 3, 2], 3))  # 9
print(max_window([-4, -2, -7], 2))  # -6

# Time Complexity: O(N) - one step per element
# Space Complexity: O(1) - one running sum
```

```javascript
// Approach: Fixed window
function maxWindow(nums, k) {
    let window = 0;
    for (let i = 0; i < k; i++) window += nums[i];
    let best = window;
    for (let right = k; right < nums.length; right++) {
        window += nums[right] - nums[right - k];
        best = Math.max(best, window);
    }
    return best;
}

console.log(maxWindow([2, 1, 5, 1, 3, 2], 3));  // 9
console.log(maxWindow([-4, -2, -7], 2));  // -6

// Time Complexity: O(N) - one step per element
// Space Complexity: O(1) - one running sum
```

> **Interactive animation:** `all-t13-max-k` with `code 13-q1`

2. Longest substring without repeating characters

Return the length of the longest substring in which every character is different.

```text
"abcabcbb" -> 3   ("abc")
"bbbbb"    -> 1
```

<a id="13-sliding-window-q2-shrink-while-a-repeat-exists"></a>

#### 1. Shrink while a repeat exists **T(N), S(K)**

The rule is "no letter appears twice". When a new letter is already inside, drop letters from the left until it is gone. The set always holds exactly the letters in the window.

```python
# Approach: Shrink while a repeat exists
def longest_unique(s):
    inside, left, best = set(), 0, 0
    for right, ch in enumerate(s):
        while ch in inside:
            inside.remove(s[left])
            left += 1
        inside.add(ch)
        best = max(best, right - left + 1)
    return best

print(longest_unique("abcabcbb"), longest_unique("bbbbb"), longest_unique("pwwkew"))  # 3 1 3

# Time Complexity: O(N) - each letter enters and leaves once
# Space Complexity: O(K) - K distinct letters
```

```javascript
// Approach: Shrink while a repeat exists
function longestUnique(s) {
    const inside = new Set();
    let left = 0, best = 0;
    for (let right = 0; right < s.length; right++) {
        while (inside.has(s[right])) inside.delete(s[left++]);
        inside.add(s[right]);
        best = Math.max(best, right - left + 1);
    }
    return best;
}

console.log(longestUnique("abcabcbb"), longestUnique("bbbbb"), longestUnique("pwwkew"));  // 3 1 3

// Time Complexity: O(N) - each letter enters and leaves once
// Space Complexity: O(K) - K distinct letters
```

<a id="13-sliding-window-q2-jump-with-the-last-seen-index"></a>

#### 2. Jump with the last seen index **T(N), S(K)**

Remember where each letter was last seen. On a repeat, move `left` directly past that position instead of step by step. **Watch out:** never move `left` backward, so use `max`; the old position may already be outside the window.

```python
# Approach: Jump with the last seen index
def longest_unique(s):
    last, left, best = {}, 0, 0
    for right, ch in enumerate(s):
        left = max(left, last.get(ch, -1) + 1)
        last[ch] = right
        best = max(best, right - left + 1)
    return best

print(longest_unique("abcabcbb"), longest_unique("bbbbb"), longest_unique("pwwkew"))  # 3 1 3

# Time Complexity: O(N) - one step per letter
# Space Complexity: O(K) - one index per distinct letter
```

```javascript
// Approach: Jump with the last seen index
function longestUnique(s) {
    const last = new Map();
    let left = 0, best = 0;
    for (let right = 0; right < s.length; right++) {
        left = Math.max(left, (last.get(s[right]) ?? -1) + 1);
        last.set(s[right], right);
        best = Math.max(best, right - left + 1);
    }
    return best;
}

console.log(longestUnique("abcabcbb"), longestUnique("bbbbb"), longestUnique("pwwkew"));  // 3 1 3

// Time Complexity: O(N) - one step per letter
// Space Complexity: O(K) - one index per distinct letter
```

> **Interactive animation:** `all-t13-unique` with `code 13-q2`

3. Smallest subarray with sum at least S

All numbers are positive. Return the length of the shortest subarray whose sum is `s` or more, or 0.

```text
[2, 3, 1, 2, 4, 3], s = 7  ->  2      (4 + 3)
```

<a id="13-sliding-window-q3-shrink-while-still-valid"></a>

#### Shrink while still valid **T(N), S(1)**

Grow until the sum is large enough. Then every element that can leave from the left makes the answer shorter, so keep shrinking while the rule still holds. Positive numbers guarantee that shrinking always lowers the sum.

```python
# Approach: Shrink while still valid
def shortest(nums, s):
    left = total = 0
    best = len(nums) + 1
    for right, value in enumerate(nums):
        total += value
        while total >= s:
            best = min(best, right - left + 1)
            total -= nums[left]
            left += 1
    return best if best <= len(nums) else 0

print(shortest([2, 3, 1, 2, 4, 3], 7))  # 2
print(shortest([1, 1], 5))  # 0

# Time Complexity: O(N) - each edge moves at most N times
# Space Complexity: O(1) - one running sum
```

```javascript
// Approach: Shrink while still valid
function shortest(nums, s) {
    let left = 0, total = 0, best = Infinity;
    for (let right = 0; right < nums.length; right++) {
        total += nums[right];
        while (total >= s) {
            best = Math.min(best, right - left + 1);
            total -= nums[left++];
        }
    }
    return best === Infinity ? 0 : best;
}

console.log(shortest([2, 3, 1, 2, 4, 3], 7));  // 2
console.log(shortest([1, 1], 5));  // 0

// Time Complexity: O(N) - each edge moves at most N times
// Space Complexity: O(1) - one running sum
```

> **Interactive animation:** `all-t13-shortest` with `code 13-q3`

<a id="unit-7"></a>

## Unit 7 — Algorithms · Searching & Simple Sorting

Finding things quickly, and the three sorts that explain what sorting costs.

<a id="14-linear-binary-search"></a>

## 14. Linear & Binary Search

### Theory

- **Linear search** `O(N)` <!-- good -->
- **Binary search** `O(log N)` <!-- great -->
- **Extra space** `O(1)` <!-- great -->
- **Binary search needs** `sorted data` <!-- ok -->

Searching means finding where a value is, or proving that it is missing. **Linear search** checks one element after another and works on any data. **Binary search** checks the middle of a sorted range and throws away the half that cannot contain the answer.

1. **Binary search halves the range**, so one million elements need about 20 checks.
2. **The range is the invariant.** If the target exists, it is always inside `[lo, hi]`.
3. **Every step must shrink the range**, or the loop never ends.
4. **Sorting first costs `O(N log N)`.** For a single search in unsorted data, linear search is cheaper.

> **Interactive animation:** `all-t14-halve`

<a id="14-linear-binary-search-lower-bound-and-upper-bound"></a>

#### Lower bound and upper bound

1. **Lower bound**: the first index whose value is `>= target`. It is also the place where the target could be inserted.
2. **Upper bound**: the first index whose value is `> target`.
3. **Count of a value** is `upper - lower`. If they are equal, the value is missing.
4. Think of the array as a row of `false, false, true, true`. Both bounds find the **first true**, for a different question.

```text
index            0  1  2  3  4  5
A                1  3  3  3  5  8       target 3
A[i] >= 3 ?      F  T  T  T  T  T       lower bound = 1
A[i] >  3 ?      F  F  F  F  T  T       upper bound = 4      count = 3
```

> **Interactive animation:** `all-t14-more-bounds`

```python
from bisect import bisect_left, bisect_right

nums = [1, 3, 3, 3, 5, 8]
print(bisect_left(nums, 3), bisect_right(nums, 3))  # 1 4
print(bisect_left(nums, 4))     # missing: where it would be inserted  # 4
```

```javascript
function lowerBound(nums, target) {     // JavaScript has no built-in version
    let lo = 0, hi = nums.length;
    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

const nums = [1, 3, 3, 3, 5, 8];
console.log(lowerBound(nums, 3), lowerBound(nums, 4));   // upper bound of 3 = lower bound of 4  // 1 4
console.log(lowerBound(nums, 4));     // missing: where it would be inserted  // 4
```

> **Analogy** 📖
>
> **Picture it — guess the number**
>
> I think of a number from 1 to 100 and answer "higher" or "lower". Guessing 50 first removes half of the numbers. Guessing 1, 2, 3 in order is linear search.

<a id="14-linear-binary-search-two-templates-to-remember"></a>

#### Two templates to remember

1. **Exact match**: `lo = 0`, `hi = N - 1`, loop while `lo <= hi`, then move to `mid + 1` or `mid - 1`.
2. **First true**: `lo = 0`, `hi = N`, loop while `lo < hi`, then `hi = mid` or `lo = mid + 1`. The answer is `lo`.
3. Do not mix them. `hi = mid` with `lo <= hi` can loop forever.

- **Strength — Extremely fast on sorted data.** Doubling the data adds only one more step.
- **Weakness — Needs order.** Keeping an array sorted while inserting costs `O(N)` per insert.

> **Warning**
>
> In languages with fixed-size integers `lo + hi` can overflow. Write `lo + (hi - lo) // 2`. In JavaScript, `>> 1` works only below `2^31`.

> **Interview**
>
> Say what `lo` and `hi` mean before you write the loop. Interviewers look for a clear invariant more than for speed.

### Questions

1. Find a value in a sorted array

Return the index of the target, or `-1`.

```text
[2, 5, 8, 12, 16, 23, 38], target = 23  ->  5
```

<a id="14-linear-binary-search-q1-linear-scan"></a>

#### 1. Linear scan **T(N), S(1)**

Check each element in order. It needs no sorting and is perfectly fine for small or unsorted data.

```python
# Approach: Linear scan
def search(nums, target):
    for i, value in enumerate(nums):
        if value == target:
            return i
    return -1

print(search([2, 5, 8, 12, 16, 23, 38], 23))  # 5
print(search([2, 5, 8], 7))  # -1

# Time Complexity: O(N) - the target may be last or missing
# Space Complexity: O(1) - one index
```

```javascript
// Approach: Linear scan
function search(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] === target) return i;
    }
    return -1;
}

console.log(search([2, 5, 8, 12, 16, 23, 38], 23));  // 5
console.log(search([2, 5, 8], 7));  // -1

// Time Complexity: O(N) - the target may be last or missing
// Space Complexity: O(1) - one index
```

<a id="14-linear-binary-search-q1-binary-search"></a>

#### 2. Binary search **T(log N), S(1)**

Look at the middle. If it is too small, the target can only be to its right, so the left half and the middle are gone. When `lo` passes `hi`, the range is empty and the target does not exist.

```python
# Approach: Binary search
def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

print(search([2, 5, 8, 12, 16, 23, 38], 23))  # 5
print(search([2, 5, 8], 7))  # -1

# Time Complexity: O(log N) - the range halves each step
# Space Complexity: O(1) - two bounds
```

```javascript
// Approach: Binary search
function search(nums, target) {
    let lo = 0, hi = nums.length - 1;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (nums[mid] === target) return mid;
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}

console.log(search([2, 5, 8, 12, 16, 23, 38], 23));  // 5
console.log(search([2, 5, 8], 7));  // -1

// Time Complexity: O(log N) - the range halves each step
// Space Complexity: O(1) - two bounds
```

> **Interactive animation:** `all-t14-search` with `code 14-q1`

2. First and last position of a value

A sorted array may contain duplicates. Return the first and last index of the target, or `[-1, -1]`.

```text
[5, 7, 7, 8, 8, 10], target = 8  ->  [3, 4]
[5, 7, 7, 8, 8, 10], target = 6  ->  [-1, -1]
```

<a id="14-linear-binary-search-q2-two-lower-bounds"></a>

#### Two lower bounds **T(log N), S(1)**

Finding any 8 and walking outward costs `O(N)` when all values are equal. Instead ask twice for a "first true": the first index `>= 8`, and the first index `>= 9`. The last 8 sits just before the second one.

```python
# Approach: Two lower bounds
def lower_bound(nums, target):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid             # mid may be the answer, keep it
    return lo

def first_last(nums, target):
    start = lower_bound(nums, target)
    if start == len(nums) or nums[start] != target:
        return [-1, -1]
    return [start, lower_bound(nums, target + 1) - 1]

print(first_last([5, 7, 7, 8, 8, 10], 8))  # [3, 4]
print(first_last([5, 7, 7, 8, 8, 10], 6))  # [-1, -1]

# Time Complexity: O(log N) - two binary searches
# Space Complexity: O(1) - two bounds
```

```javascript
// Approach: Two lower bounds
function lowerBound(nums, target) {
    let lo = 0, hi = nums.length;
    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid;           // mid may be the answer, keep it
    }
    return lo;
}

function firstLast(nums, target) {
    const start = lowerBound(nums, target);
    if (nums[start] !== target) return [-1, -1];
    return [start, lowerBound(nums, target + 1) - 1];
}

console.log(firstLast([5, 7, 7, 8, 8, 10], 8));  // [ 3, 4 ]
console.log(firstLast([5, 7, 7, 8, 8, 10], 6));  // [ -1, -1 ]

// Time Complexity: O(log N) - two binary searches
// Space Complexity: O(1) - two bounds
```

> **Interactive animation:** `all-t14-bounds` with `code 14-q2`

3. Integer square root

Return the square root of `n`, rounded down, without a built-in root function.

```text
n = 8 -> 2      n = 16 -> 4
```

<a id="14-linear-binary-search-q3-binary-search-over-the-numbers-0-n"></a>

#### Binary search over the numbers 0..n **T(log N), S(1)**

There is no array, but the question "is `x * x <= n`?" is true for small `x` and false for large `x`. That single switch from true to false is all binary search needs. Topic 43 builds a whole technique on this idea.

```python
# Approach: Binary search over the numbers 0..n
def int_sqrt(n):
    lo, hi, best = 0, n, 0
    while lo <= hi:
        mid = (lo + hi) // 2
        if mid * mid <= n:
            best = mid           # works, but a larger one may work too
            lo = mid + 1
        else:
            hi = mid - 1
    return best

print(int_sqrt(8), int_sqrt(16), int_sqrt(0))  # 2 4 0

# Time Complexity: O(log N) - the range of candidates halves
# Space Complexity: O(1) - two bounds
```

```javascript
// Approach: Binary search over the numbers 0..n
function intSqrt(n) {
    let lo = 0, hi = n, best = 0;
    while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (mid * mid <= n) {
            best = mid;          // works, but a larger one may work too
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    return best;
}

console.log(intSqrt(8), intSqrt(16), intSqrt(0));  // 2 4 0

// Time Complexity: O(log N) - the range of candidates halves
// Space Complexity: O(1) - two bounds
```

> **Interactive animation:** `all-t14-sqrt` with `code 14-q3`

<a id="15-bubble-selection-insertion-sort"></a>

## 15. Bubble, Selection & Insertion Sort

### Theory

- **Bubble sort** `O(N^2)` <!-- bad -->
- **Selection sort** `O(N^2)` <!-- bad -->
- **Insertion sort, nearly sorted** `O(N)` <!-- great -->
- **Extra space** `O(1)` <!-- great -->

These three sorts are simple, work in place and compare elements directly. They are too slow for large inputs, but they show what sorting costs and one of them, insertion sort, is still used inside real libraries.

1. **Bubble sort** swaps neighbours that are in the wrong order. After pass `i`, the `i` largest elements are in place at the end.
2. **Selection sort** finds the smallest remaining element and swaps it to the front. It makes at most `N - 1` swaps.
3. **Insertion sort** grows a sorted part on the left by sliding each new element into its place.

> **Interactive animation:** `all-t15-three`

<a id="15-bubble-selection-insertion-sort-words-used-to-describe-sorts"></a>

#### Words used to describe sorts

1. **In place**: uses only `O(1)` extra memory.
2. **Stable**: equal elements keep their original order. This matters when you sort by one field and then by another.
3. **Adaptive**: runs faster when the input is almost sorted.
4. **Inversion**: a pair in the wrong order. Bubble and insertion sort fix exactly one inversion per swap, so their swap count equals the number of inversions.

```text
              worst     best      stable   adaptive   swaps
Bubble        O(N^2)    O(N)      yes      yes        many
Selection     O(N^2)    O(N^2)    no       no         at most N - 1
Insertion     O(N^2)    O(N)      yes      yes        many
```

> **Interactive animation:** `all-t15-stable`

```python
people = [("ann", 30), ("bob", 25), ("cat", 30)]
print(sorted(people, key=lambda p: p[1]))    # stable: ann stays before cat  # [('bob', 25), ('ann', 30), ('cat', 30)]
```

```javascript
const people = [["ann", 30], ["bob", 25], ["cat", 30]];
console.log([...people].sort((a, b) => a[1] - b[1]));    // stable: ann stays before cat  // [ [ 'bob', 25 ], [ 'ann', 30 ], [ 'cat', 30 ] ]
```

> **Analogy** 🃏
>
> **Picture it — sorting playing cards**
>
> Most people sort a hand of cards with insertion sort. The cards on the left are in order; you take the next one, slide it past the larger cards, and drop it in the gap.

<a id="15-bubble-selection-insertion-sort-when-to-use-which"></a>

#### When to use which

1. **Small arrays (under about 20 elements)**: insertion sort. Timsort and Introsort switch to it for small parts.
2. **Nearly sorted data**: insertion sort is close to `O(N)`.
3. **Writing is expensive**: selection sort, because it swaps least.
4. **Anything else**: use the built-in sort, which is `O(N log N)`.

- **Strength — Easy to write and reason about.** No recursion and no extra memory.
- **Weakness — Quadratic.** At 100,000 elements, `N^2` is 10 billion steps.

> **Warning**
>
> JavaScript `sort()` without a comparator sorts as text, so `[10, 9, 1].sort()` gives `[1, 10, 9]`. Always pass `(a, b) => a - b` for numbers.

> **Interview**
>
> Know which of the three are stable and why. Selection sort is not, because a long-distance swap can jump over an equal element.

### Questions

1. Bubble sort with early exit

Sort the array in ascending order, and stop as soon as a pass makes no swaps.

```text
[5, 1, 4, 2, 8]  ->  [1, 2, 4, 5, 8]
```

<a id="15-bubble-selection-insertion-sort-q1-swap-neighbours"></a>

#### Swap neighbours **T(N^2), S(1)**

Each pass carries the largest unsorted element to the end, like a bubble rising. So the next pass can stop one position earlier. A pass without swaps proves that the array is sorted.

```python
# Approach: Swap neighbours
def bubble_sort(nums):
    for end in range(len(nums) - 1, 0, -1):
        swapped = False
        for i in range(end):
            if nums[i] > nums[i + 1]:
                nums[i], nums[i + 1] = nums[i + 1], nums[i]
                swapped = True
        if not swapped:
            break                # nothing moved: already sorted
    return nums

print(bubble_sort([5, 1, 4, 2, 8]))  # [1, 2, 4, 5, 8]

# Time Complexity: O(N^2) - O(N) when already sorted
# Space Complexity: O(1) - in place
```

```javascript
// Approach: Swap neighbours
function bubbleSort(nums) {
    for (let end = nums.length - 1; end > 0; end--) {
        let swapped = false;
        for (let i = 0; i < end; i++) {
            if (nums[i] > nums[i + 1]) {
                [nums[i], nums[i + 1]] = [nums[i + 1], nums[i]];
                swapped = true;
            }
        }
        if (!swapped) break;     // nothing moved: already sorted
    }
    return nums;
}

console.log(bubbleSort([5, 1, 4, 2, 8]));  // [ 1, 2, 4, 5, 8 ]

// Time Complexity: O(N^2) - O(N) when already sorted
// Space Complexity: O(1) - in place
```

> **Interactive animation:** `all-t15-bubble` with `code 15-q1`

2. Selection sort

Sort the array using as few swaps as possible.

```text
[64, 25, 12, 22, 11]  ->  [11, 12, 22, 25, 64]
```

<a id="15-bubble-selection-insertion-sort-q2-pick-the-smallest"></a>

#### Pick the smallest **T(N^2), S(1)**

The left part is final. Scan the rest for its smallest element and swap that into the next position. The scan always runs in full, so even sorted input costs `O(N^2)`.

```python
# Approach: Pick the smallest
def selection_sort(nums):
    for i in range(len(nums) - 1):
        smallest = i
        for j in range(i + 1, len(nums)):
            if nums[j] < nums[smallest]:
                smallest = j
        nums[i], nums[smallest] = nums[smallest], nums[i]
    return nums

print(selection_sort([64, 25, 12, 22, 11]))  # [11, 12, 22, 25, 64]

# Time Complexity: O(N^2) - a full scan for each position
# Space Complexity: O(1) - in place
```

```javascript
// Approach: Pick the smallest
function selectionSort(nums) {
    for (let i = 0; i < nums.length - 1; i++) {
        let smallest = i;
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[j] < nums[smallest]) smallest = j;
        }
        [nums[i], nums[smallest]] = [nums[smallest], nums[i]];
    }
    return nums;
}

console.log(selectionSort([64, 25, 12, 22, 11]));  // [ 11, 12, 22, 25, 64 ]

// Time Complexity: O(N^2) - a full scan for each position
// Space Complexity: O(1) - in place
```

> **Interactive animation:** `all-t15-selection` with `code 15-q2`

3. Insertion sort

Sort the array by growing a sorted part from the left.

```text
[7, 3, 5, 2]  ->  [2, 3, 5, 7]
```

<a id="15-bubble-selection-insertion-sort-q3-shift-and-drop"></a>

#### Shift and drop **T(N^2), S(1)**

Take the next element out, shift every larger element one step right, and drop it into the gap. Using shifts instead of swaps halves the writes. **Tip:** use `>` and not `>=` in the comparison, which keeps equal elements in order.

```python
# Approach: Shift and drop
def insertion_sort(nums):
    for i in range(1, len(nums)):
        value, j = nums[i], i - 1
        while j >= 0 and nums[j] > value:
            nums[j + 1] = nums[j]        # shift right
            j -= 1
        nums[j + 1] = value              # drop into the gap
    return nums

print(insertion_sort([7, 3, 5, 2]))  # [2, 3, 5, 7]
print(insertion_sort([1, 2, 3]))  # [1, 2, 3]

# Time Complexity: O(N^2) - O(N) when nearly sorted
# Space Complexity: O(1) - in place
```

```javascript
// Approach: Shift and drop
function insertionSort(nums) {
    for (let i = 1; i < nums.length; i++) {
        const value = nums[i];
        let j = i - 1;
        while (j >= 0 && nums[j] > value) {
            nums[j + 1] = nums[j];       // shift right
            j--;
        }
        nums[j + 1] = value;             // drop into the gap
    }
    return nums;
}

console.log(insertionSort([7, 3, 5, 2]));  // [ 2, 3, 5, 7 ]
console.log(insertionSort([1, 2, 3]));  // [ 1, 2, 3 ]

// Time Complexity: O(N^2) - O(N) when nearly sorted
// Space Complexity: O(1) - in place
```

> **Interactive animation:** `all-t15-insertion` with `code 15-q3`

<a id="unit-8"></a>

## Unit 8 — Algorithms · Recursion & Traversal

Solving a problem through smaller copies of itself, then visiting every node of a tree or graph.

<a id="16-recursion-basics"></a>

## 16. Recursion Basics

### Theory

- **Time** `calls * work per call` <!-- good -->
- **Space** `O(maximum depth)` <!-- ok -->
- **Python default limit** `about 1000 frames` <!-- bad -->

A recursive function solves a problem by calling itself on a **smaller version** of the same problem. It stops at a case so small that the answer is known.

1. **Base case.** The smallest input, answered directly. Without it the calls never end.
2. **Recursive case.** Reduce the input and call the same function. Every call must move closer to the base case.
3. **Trust the call.** Assume the function already works for the smaller input. Your only job is to use that result. This is called the **leap of faith**.
4. **The call stack** keeps one frame per unfinished call, so memory grows with the depth, even if you create no variables.

> **Interactive animation:** `all-t16-stack`

<a id="16-recursion-basics-before-the-call-or-after-the-call"></a>

#### Before the call or after the call

1. Work written **before** the recursive call happens on the way down, in forward order.
2. Work written **after** the call happens on the way back, in reverse order.
3. Swapping two lines can therefore reverse the output.

> **Interactive animation:** `all-t16-before-after`

```python
def down(n):
    if n == 0:
        return []
    return [n] + down(n - 1)     # work before: 3, 2, 1

def up(n):
    if n == 0:
        return []
    return up(n - 1) + [n]       # work after: 1, 2, 3

print(down(3), up(3))  # [3, 2, 1] [1, 2, 3]
```

```javascript
function down(n) {
    if (n === 0) return [];
    return [n, ...down(n - 1)];  // work before: 3, 2, 1
}

function up(n) {
    if (n === 0) return [];
    return [...up(n - 1), n];    // work after: 1, 2, 3
}

console.log(down(3), up(3));  // [ 3, 2, 1 ] [ 1, 2, 3 ]
```

> **Interactive animation:** `code 16-c1`

> **Analogy** 🪆
>
> **Picture it — Russian dolls**
>
> Open a doll and find a smaller one. Keep going until a doll does not open: that is the base case. Then you close them again in the opposite order, which is the returning phase.

<a id="16-recursion-basics-a-recipe-for-writing-recursion"></a>

#### A recipe for writing recursion

1. **Say what the function returns**, in one sentence, for example "the sum of the first `n` numbers".
2. **Find the smaller problem** hidden inside: `sum(n - 1)`.
3. **Combine**: `n + sum(n - 1)`.
4. **Add the base case**: `sum(0) = 0`.
5. **Count the cost** by drawing the call tree: number of calls times the work in each.

- **Strength — Matches recursive data.** Trees, nested lists and divide-and-conquer become short and clear.
- **Weakness — Stack depth.** A chain of 100,000 calls overflows in most languages, where a loop would not.

> **Warning**
>
> Two recursive calls on nearly the same input can explode. Plain `fib(50)` makes billions of calls. Store results (topic 63) when the same input appears again.

> **Interview**
>
> State the base case first and the meaning of the return value second. Then the recursive line almost writes itself.

### Questions

1. Factorial

Return `n! = n * (n - 1) * ... * 1`, with `0! = 1`.

```text
4! = 4 * 3 * 2 * 1 = 24
```

<a id="16-recursion-basics-q1-multiply-on-the-way-back"></a>

#### Multiply on the way back **T(N), S(N)**

If somebody hands you `(n - 1)!`, multiply it by `n`. The calls go down to 0, and the products are formed while returning.

```python
# Approach: Multiply on the way back
def factorial(n):
    if n == 0:
        return 1                     # base case
    return n * factorial(n - 1)      # trust the smaller answer

print(factorial(4), factorial(0))  # 24 1

# Time Complexity: O(N) - one call per number
# Space Complexity: O(N) - N waiting frames
```

```javascript
// Approach: Multiply on the way back
function factorial(n) {
    if (n === 0) return 1;           // base case
    return n * factorial(n - 1);     // trust the smaller answer
}

console.log(factorial(4), factorial(0));  // 24 1

// Time Complexity: O(N) - one call per number
// Space Complexity: O(N) - N waiting frames
```

> **Interactive animation:** `all-t16-factorial` with `code 16-q1`

2. Fibonacci and the call tree

Return the `n`-th Fibonacci number, where `fib(0) = 0`, `fib(1) = 1` and `fib(n) = fib(n - 1) + fib(n - 2)`.

```text
0, 1, 1, 2, 3, 5, 8      fib(6) = 8
```

<a id="16-recursion-basics-q2-two-calls-per-step"></a>

#### 1. Two calls per step **T(2^N), S(N)**

The code copies the definition. The call tree shows the problem: `fib(3)` is computed again and again on different branches, so the work grows exponentially.

```python
# Approach: Two calls per step
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print([fib(i) for i in range(7)])  # [0, 1, 1, 2, 3, 5, 8]

# Time Complexity: O(2^N) - the call tree nearly doubles per level
# Space Complexity: O(N) - the longest branch
```

```javascript
// Approach: Two calls per step
function fib(n) {
    if (n < 2) return n;
    return fib(n - 1) + fib(n - 2);
}

console.log(JSON.stringify([0, 1, 2, 3, 4, 5, 6].map(fib)));  // [0,1,1,2,3,5,8]

// Time Complexity: O(2^N) - the call tree nearly doubles per level
// Space Complexity: O(N) - the longest branch
```

<a id="16-recursion-basics-q2-remember-earlier-answers"></a>

#### 2. Remember earlier answers **T(N), S(N)**

There are only `n + 1` different inputs, so store each answer the first time. Every repeated branch becomes a single look-up. This is **memoization**, the first step of dynamic programming.

```python
# Approach: Remember earlier answers
def fib(n, memo=None):
    memo = {} if memo is None else memo
    if n < 2:
        return n
    if n not in memo:
        memo[n] = fib(n - 1, memo) + fib(n - 2, memo)
    return memo[n]

print([fib(i) for i in range(7)])  # [0, 1, 1, 2, 3, 5, 8]
print(fib(50))  # 12586269025

# Time Complexity: O(N) - each input is computed once
# Space Complexity: O(N) - stored answers and the stack
```

```javascript
// Approach: Remember earlier answers
function fib(n, memo = new Map()) {
    if (n < 2) return n;
    if (!memo.has(n)) memo.set(n, fib(n - 1, memo) + fib(n - 2, memo));
    return memo.get(n);
}

console.log(JSON.stringify([0, 1, 2, 3, 4, 5, 6].map((i) => fib(i))));  // [0,1,1,2,3,5,8]
console.log(fib(50));  // 12586269025

// Time Complexity: O(N) - each input is computed once
// Space Complexity: O(N) - stored answers and the stack
```

> **Interactive animation:** `all-t16-fib` with `code 16-q2`

3. Tower of Hanoi

Move `n` disks from peg A to peg C using peg B. Move one disk at a time and never put a larger disk on a smaller one. Return the moves.

```text
n = 2:  A->B, A->C, B->C      (2^n - 1 = 3 moves)
```

<a id="16-recursion-basics-q3-trust-the-smaller-tower"></a>

#### Trust the smaller tower **T(2^N), S(N)**

The largest disk can move only when everything above it is on the spare peg. So: move `n - 1` disks out of the way, move the big one, then move the `n - 1` disks on top. Do not try to follow every step in your head; trust the smaller call.

```python
# Approach: Trust the smaller tower
def hanoi(n, source="A", spare="B", target="C"):
    if n == 0:
        return []
    return (hanoi(n - 1, source, target, spare)     # clear the way
            + [source + "->" + target]              # move the largest disk
            + hanoi(n - 1, spare, source, target))  # put the rest on top

print(hanoi(2))  # ['A->B', 'A->C', 'B->C']
print(len(hanoi(3)), " ".join(hanoi(3)))  # 7 A->C A->B C->B A->C B->A B->C A->C

# Time Complexity: O(2^N) - the number of moves is 2^n - 1
# Space Complexity: O(N) - depth of the calls, not counting the output
```

```javascript
// Approach: Trust the smaller tower
function hanoi(n, source = "A", spare = "B", target = "C") {
    if (n === 0) return [];
    return [
        ...hanoi(n - 1, source, target, spare),     // clear the way
        `${source}->${target}`,                     // move the largest disk
        ...hanoi(n - 1, spare, source, target),     // put the rest on top
    ];
}

console.log(hanoi(2));  // [ 'A->B', 'A->C', 'B->C' ]
console.log(hanoi(3).length, hanoi(3).join(" "));  // 7 A->C A->B C->B A->C B->A B->C A->C

// Time Complexity: O(2^N) - the number of moves is 2^n - 1
// Space Complexity: O(N) - depth of the calls, not counting the output
```

> **Interactive animation:** `all-t16-hanoi` with `code 16-q3`

<a id="17-tree-graph-traversals"></a>

## 17. Tree & Graph Traversals

### Theory

- **DFS on a tree** `O(N)` <!-- good -->
- **BFS on a tree** `O(N)` <!-- good -->
- **DFS and BFS on a graph** `O(V + E)` <!-- good -->
- **BFS memory** `O(width)` <!-- ok -->

Traversal means visiting every node exactly once. There are two basic orders. **Depth-first search (DFS)** follows one path to its end before trying the next. **Breadth-first search (BFS)** visits everything near the start before anything further away.

1. **DFS uses a stack**, either the call stack or your own.
2. **BFS uses a queue**, so it visits in order of distance.
3. **Trees need no visited set**, because there is only one way to reach each node. **Graphs do**, because cycles would loop forever.

> **Interactive animation:** `all-t17-orders`

<a id="17-tree-graph-traversals-three-depth-first-orders-on-a-binary-tree"></a>

#### Three depth-first orders on a binary tree

1. **Preorder**: node, left, right. Use it to copy or save a tree, because parents come first.
2. **Inorder**: left, node, right. On a binary search tree it gives sorted order.
3. **Postorder**: left, right, node. Use it when a node needs the answers of its children, such as heights or folder sizes.
4. The name says when the **node itself** is visited: before, between or after its children.

```text
      1            Preorder    1 2 4 5 3
     / \           Inorder     4 2 5 1 3
    2   3          Postorder   4 5 2 3 1
   / \             Level       1 | 2 3 | 4 5
  4   5
```

> **Analogy** 🌊
>
> **Picture it — exploring a cave or dropping a stone**
>
> DFS is a person in a cave with a thread: go as deep as possible, then follow the thread back to the last junction. BFS is a stone dropped into water: the circle grows by the same distance in every direction.

> **Interactive animation:** `all-t17-three`

<a id="17-tree-graph-traversals-which-one-to-choose"></a>

#### Which one to choose

1. **Fewest steps in an unweighted graph**: BFS. The first time it reaches a node is along a shortest path.
2. **Level by level**: BFS.
3. **Paths, backtracking, cycle checks, subtree answers**: DFS.
4. **Memory**: DFS stores the depth, BFS stores the width. A wide shallow tree suits DFS; a deep narrow one suits BFS.

- **Strength — Linear and simple.** Both visit each node and edge once.
- **Weakness — Deep recursion.** DFS on a chain of 100,000 nodes overflows the call stack. Use your own stack.

> **Warning**
>
> In BFS mark a vertex as visited when you **add** it to the queue, not when you remove it. Otherwise it can be added many times.

> **Interview**
>
> Most tree and graph questions are one of these two plus a small amount of work at each node. Say which one you chose and why.

### Questions

1. Preorder, inorder and postorder

Return the three depth-first orders of a binary tree.

<a id="17-tree-graph-traversals-q1-recursive"></a>

#### 1. Recursive **T(N), S(H)**

The three versions differ only in where the value is added. Trace one node: you pass it on the way down, between its children, and on the way up.

```python
# Approach: Recursive
# Helpers from topic 9: build_tree
def orders(root):
    pre, inside, post = [], [], []

    def visit(node):
        if node is None:
            return
        pre.append(node.val)         # on the way down
        visit(node.left)
        inside.append(node.val)      # between the children
        visit(node.right)
        post.append(node.val)        # on the way up

    visit(root)
    return pre, inside, post

print(orders(build_tree([1, 2, 3, 4, 5])))  # ([1, 2, 4, 5, 3], [4, 2, 5, 1, 3], [4, 5, 2, 3, 1])

# Time Complexity: O(N) - each node once
# Space Complexity: O(H) - the call stack
```

```javascript
// Approach: Recursive
// Helpers from topic 9: buildTree
function orders(root) {
    const pre = [], inside = [], post = [];
    const visit = (node) => {
        if (!node) return;
        pre.push(node.val);          // on the way down
        visit(node.left);
        inside.push(node.val);       // between the children
        visit(node.right);
        post.push(node.val);         // on the way up
    };
    visit(root);
    return [pre, inside, post];
}

console.log(orders(buildTree([1, 2, 3, 4, 5])));  // [ [ 1, 2, 4, 5, 3 ], [ 4, 2, 5, 1, 3 ], [ 4, 5, 2, 3, 1 ] ]

// Time Complexity: O(N) - each node once
// Space Complexity: O(H) - the call stack
```

<a id="17-tree-graph-traversals-q1-iterative-inorder-with-a-stack"></a>

#### 2. Iterative inorder with a stack **T(N), S(H)**

Do by hand what the call stack does: go left as far as possible while pushing nodes, then pop one, visit it, and turn right. The stack holds the nodes whose left side is finished or in progress.

```python
# Approach: Iterative inorder with a stack
# Helpers from topic 9: build_tree
def inorder(root):
    out, stack, node = [], [], root
    while node or stack:
        while node:                  # slide down the left side
            stack.append(node)
            node = node.left
        node = stack.pop()
        out.append(node.val)
        node = node.right
    return out

print(inorder(build_tree([1, 2, 3, 4, 5])))  # [4, 2, 5, 1, 3]

# Time Complexity: O(N) - each node is pushed and popped once
# Space Complexity: O(H) - the explicit stack
```

```javascript
// Approach: Iterative inorder with a stack
// Helpers from topic 9: buildTree
function inorder(root) {
    const out = [], stack = [];
    let node = root;
    while (node || stack.length) {
        while (node) {               // slide down the left side
            stack.push(node);
            node = node.left;
        }
        node = stack.pop();
        out.push(node.val);
        node = node.right;
    }
    return out;
}

console.log(inorder(buildTree([1, 2, 3, 4, 5])));  // [ 4, 2, 5, 1, 3 ]

// Time Complexity: O(N) - each node is pushed and popped once
// Space Complexity: O(H) - the explicit stack
```

> **Interactive animation:** `all-t17-inorder` with `code 17-q1`

2. Level order, right side view and zigzag

Return the values level by level. Then derive two popular variants: the last value of each level, and levels that alternate direction.

```text
[3, 9, 20, null, null, 15, 7]
levels  [[3], [9, 20], [15, 7]]    right side  [3, 20, 7]    zigzag  [[3], [20, 9], [15, 7]]
```

<a id="17-tree-graph-traversals-q2-queue-one-level-at-a-time"></a>

#### Queue, one level at a time **T(N), S(W)**

At the start of each round the queue holds exactly one level. Remember its size, take out that many nodes, and add their children. The variants need no new traversal, only a different reading of the levels.

```python
# Approach: Queue, one level at a time
# Helpers from topic 9: build_tree
def levels(root):
    out, queue = [], deque([root] if root else [])
    while queue:
        level = []
        for _ in range(len(queue)):      # exactly the nodes of this level
            node = queue.popleft()
            level.append(node.val)
            queue.extend(child for child in (node.left, node.right) if child)
        out.append(level)
    return out

result = levels(build_tree([3, 9, 20, None, None, 15, 7]))
print(result)  # [[3], [9, 20], [15, 7]]
print([level[-1] for level in result])                                        # right side  # [3, 20, 7]
print([level[::-1] if i % 2 else level for i, level in enumerate(result)])    # zigzag  # [[3], [20, 9], [15, 7]]

# Time Complexity: O(N) - each node enters and leaves the queue once
# Space Complexity: O(W) - the widest level
```

```javascript
// Approach: Queue, one level at a time
// Helpers from topic 9: buildTree
function levels(root) {
    const out = [];
    let level = root ? [root] : [];
    while (level.length) {               // the array holds exactly one level
        out.push(level.map((node) => node.val));
        level = level.flatMap((node) => [node.left, node.right]).filter(Boolean);
    }
    return out;
}

const result = levels(buildTree([3, 9, 20, null, null, 15, 7]));
console.log(result);  // [ [ 3 ], [ 9, 20 ], [ 15, 7 ] ]
console.log(result.map((level) => level.at(-1)));                                   // right side  // [ 3, 20, 7 ]
console.log(result.map((level, i) => (i % 2 ? [...level].reverse() : level)));      // zigzag  // [ [ 3 ], [ 20, 9 ], [ 15, 7 ] ]

// Time Complexity: O(N) - each node enters and leaves the queue once
// Space Complexity: O(W) - the widest level
```

> **Interactive animation:** `all-t17-levels` with `code 17-q2`

3. DFS and BFS on a graph

Return the order in which DFS and BFS visit the vertices from a start vertex. The graph may contain cycles.

```text
A-B, A-C, B-D, C-D, D-E      from A
DFS  A B D C E        BFS  A B C D E
```

<a id="17-tree-graph-traversals-q3-same-visited-set-different-container"></a>

#### Same visited set, different container **T(V + E), S(V)**

Both keep a visited set. DFS goes straight to the first unvisited neighbour, while BFS queues all neighbours and takes the oldest. Swap the queue for a stack and one becomes the other.

```python
# Approach: Same visited set, different container
# Helpers from topic 10: make_graph
def dfs(graph, start):
    order, seen = [], set()

    def visit(u):
        seen.add(u)
        order.append(u)
        for v in graph[u]:
            if v not in seen:
                visit(v)

    visit(start)
    return order

def bfs(graph, start):
    order, seen, queue = [], {start}, deque([start])
    while queue:
        u = queue.popleft()
        order.append(u)
        for v in graph[u]:
            if v not in seen:
                seen.add(v)              # mark when adding, not when removing
                queue.append(v)
    return order

graph = make_graph([("A", "B"), ("A", "C"), ("B", "D"), ("C", "D"), ("D", "E")])
print(dfs(graph, "A"))  # ['A', 'B', 'D', 'C', 'E']
print(bfs(graph, "A"))  # ['A', 'B', 'C', 'D', 'E']

# Time Complexity: O(V + E) - each vertex and edge once
# Space Complexity: O(V) - the visited set
```

```javascript
// Approach: Same visited set, different container
// Helpers from topic 10: makeGraph
function dfs(graph, start) {
    const seen = new Set();
    const visit = (u) => {
        seen.add(u);                     // a Set remembers insertion order
        for (const v of graph[u]) if (!seen.has(v)) visit(v);
    };
    visit(start);
    return [...seen];
}

function bfs(graph, start) {
    const seen = new Set([start]);
    const queue = [start];
    for (const u of queue) {             // the array grows while we loop over it
        for (const v of graph[u]) {
            if (!seen.has(v)) {
                seen.add(v);             // mark when adding, not when removing
                queue.push(v);
            }
        }
    }
    return queue;
}

const graph = makeGraph([["A", "B"], ["A", "C"], ["B", "D"], ["C", "D"], ["D", "E"]]);
console.log(dfs(graph, "A"));  // [ 'A', 'B', 'D', 'C', 'E' ]
console.log(bfs(graph, "A"));  // [ 'A', 'B', 'C', 'D', 'E' ]

// Time Complexity: O(V + E) - each vertex and edge once
// Space Complexity: O(V) - the visited set
```

> **Interactive animation:** `all-t17-graph` with `code 17-q3`

<a id="18-basic-recap"></a>

## 18. Basic Recap

### Theory

You have finished Basic. This page condenses it into the facts worth remembering, a way to choose a structure, and three short questions that mix the topics.

<a id="18-basic-recap-structures-in-one-line-each"></a>

#### Structures in one line each

1. **Array**: instant access by index, `O(N)` to insert in the middle.
2. **String**: an array of characters that you cannot change in place. Build with a list and join.
3. **Matrix**: rows of arrays. Flat index is `r * C + c`.
4. **Linked list**: `O(1)` to insert or delete at a known node, `O(N)` to reach one.
5. **Stack**: last in, first out. Nesting, undo, "most recent".
6. **Queue**: first in, first out. Fair order and breadth-first search.
7. **Hash map and set**: `O(1)` average look-up by key, with no order.
8. **Tree**: one root and one path to each node. Height decides the cost.
9. **Graph**: any connections. Store it as an adjacency list and keep a visited set.

<a id="18-basic-recap-algorithms-in-one-line-each"></a>

#### Algorithms in one line each

1. **Prefix sum**: `sum(l..r) = P[r + 1] - P[l]`.
2. **Two pointers**: discard one end per step. Needs sorted or symmetric data.
3. **Sliding window**: contiguous answer with a rule that breaks as the window grows.
4. **Binary search**: find the switch from false to true in `O(log N)`.
5. **Insertion sort**: good for small or nearly sorted data. Otherwise use the built-in sort.
6. **Recursion**: base case, smaller problem, combine.
7. **DFS and BFS**: go deep with a stack, or go by distance with a queue.

> **Interactive animation:** `all-t18-choose`

<a id="18-basic-recap-choosing-a-tool"></a>

#### Choosing a tool

```text
Look up by key .................. hash map
Need the latest item ............ stack
Need the oldest item ............ queue
Sorted array + pair or target ... two pointers / binary search
Contiguous part, size or rule ... sliding window
Contiguous part, exact sum ...... prefix sum + hash map
Fewest steps .................... BFS
Every path or nested data ....... DFS / recursion
```

<a id="18-basic-recap-you-can-now"></a>

#### You can now

1. State the time and space cost of code you read or write.
2. Pick a structure by the operation that must be fast.
3. Replace a nested loop with a map, a window or two pointers.
4. Walk any tree or graph and say what the order means.

> **Analogy** 🧰
>
> **Picture it — a toolbox**
>
> A beginner reaches for the same hammer every time. After Basic you have eight tools and know what each is for. Advanced shows how the tools are made and adds the special ones.

> **Tip**
>
> Before you continue, solve one problem from each Basic topic without looking at the solution. If you are stuck for 20 minutes, read only the first sentence of the approach and try again.

> **Interview**
>
> A good opening line for any problem: "The brute force is ..., it repeats ..., and I can avoid that with ...".

### Questions

1. Is this string a rearranged palindrome?

Return true if the letters of a string can be reordered into a palindrome.

```text
"carerac" -> true      "abc" -> false
```

<a id="18-basic-recap-q1-set-of-unpaired-letters"></a>

#### Set of unpaired letters **T(N), S(K)**

In a palindrome, letters come in pairs, except possibly one in the middle. Keep a set of letters seen an odd number of times: add a letter when it is missing and remove it when it is present. This combines strings (topic 4) with hashing (topic 8).

```python
# Approach: Set of unpaired letters
def can_form_palindrome(s):
    odd = set()
    for ch in s:
        odd ^= {ch}              # add if missing, remove if present
    return len(odd) <= 1

print(can_form_palindrome("carerac"), can_form_palindrome("abc"))  # True False

# Time Complexity: O(N) - one set operation per letter
# Space Complexity: O(K) - K distinct letters
```

```javascript
// Approach: Set of unpaired letters
function canFormPalindrome(s) {
    const odd = new Set();
    for (const ch of s) {
        if (!odd.delete(ch)) odd.add(ch);    // delete returns false if it was missing
    }
    return odd.size <= 1;
}

console.log(canFormPalindrome("carerac"), canFormPalindrome("abc"));  // true false

// Time Complexity: O(N) - one set operation per letter
// Space Complexity: O(K) - K distinct letters
```

> **Interactive animation:** `all-t18-odd` with `code 18-q1`

2. Three numbers that sum to zero

Return all unique triplets that add up to zero.

```text
[-1, 0, 1, 2, -1, -4]  ->  [[-1, -1, 2], [-1, 0, 1]]
```

<a id="18-basic-recap-q2-sort-fix-one-converge-on-the-rest"></a>

#### Sort, fix one, converge on the rest **T(N^2), S(1)**

Checking all triplets costs `O(N^3)`. After sorting (topic 15), fix the first number; the other two form a pair-sum problem on sorted data (topic 12). **Watch out:** skip equal neighbours at both levels, or the same triplet appears twice.

```python
# Approach: Sort, fix one, converge on the rest
def three_sum(nums):
    nums, out = sorted(nums), []
    for i, first in enumerate(nums):
        if i and first == nums[i - 1]:
            continue                            # same first number again
        left, right = i + 1, len(nums) - 1
        while left < right:
            total = first + nums[left] + nums[right]
            if total == 0:
                out.append([first, nums[left], nums[right]])
                while left < right and nums[left] == nums[left + 1]:
                    left += 1                   # skip equal second numbers
            if total <= 0:
                left += 1
            else:
                right -= 1
    return out

print(three_sum([-1, 0, 1, 2, -1, -4]))  # [[-1, -1, 2], [-1, 0, 1]]
print(three_sum([0, 0, 0, 0]))  # [[0, 0, 0]]

# Time Complexity: O(N^2) - a linear scan for each first number
# Space Complexity: O(1) - not counting the sort and the output
```

```javascript
// Approach: Sort, fix one, converge on the rest
function threeSum(input) {
    const nums = [...input].sort((a, b) => a - b), out = [];
    for (let i = 0; i < nums.length; i++) {
        if (i && nums[i] === nums[i - 1]) continue;     // same first number again
        let left = i + 1, right = nums.length - 1;
        while (left < right) {
            const total = nums[i] + nums[left] + nums[right];
            if (total === 0) {
                out.push([nums[i], nums[left], nums[right]]);
                while (left < right && nums[left] === nums[left + 1]) left++;   // skip equals
            }
            if (total <= 0) left++;
            else right--;
        }
    }
    return out;
}

console.log(threeSum([-1, 0, 1, 2, -1, -4]));  // [ [ -1, -1, 2 ], [ -1, 0, 1 ] ]
console.log(threeSum([0, 0, 0, 0]));  // [ [ 0, 0, 0 ] ]

// Time Complexity: O(N^2) - a linear scan for each first number
// Space Complexity: O(1) - not counting the sort and the output
```

> **Interactive animation:** `all-t18-three-sum` with `code 18-q2`

3. Fewest steps through a maze

`0` is open and `1` is a wall. Return the fewest steps from the top-left to the bottom-right cell, moving in four directions, or `-1`.

```text
0 0 1
1 0 0        ->  4
1 1 0
```

<a id="18-basic-recap-q3-bfs-over-the-grid"></a>

#### BFS over the grid **T(R * C), S(R * C)**

The grid is an implicit graph (topics 3 and 10), and "fewest steps" means BFS (topic 17). Mark a cell as visited by turning it into a wall when it enters the queue.

```python
# Approach: BFS over the grid
from collections import deque

def fewest_steps(maze):
    grid = [row[:] for row in maze]
    rows, cols = len(grid), len(grid[0])
    if grid[0][0]:
        return -1
    grid[0][0] = 1
    queue = deque([(0, 0, 0)])
    while queue:
        r, c, steps = queue.popleft()
        if (r, c) == (rows - 1, cols - 1):
            return steps
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 0:
                grid[nr][nc] = 1                # visited
                queue.append((nr, nc, steps + 1))
    return -1

print(fewest_steps([[0, 0, 1], [1, 0, 0], [1, 1, 0]]))  # 4
print(fewest_steps([[0, 1], [1, 0]]))  # -1

# Time Complexity: O(R * C) - each cell enters the queue once
# Space Complexity: O(R * C) - the queue and the copied grid
```

```javascript
// Approach: BFS over the grid
function fewestSteps(maze) {
    const grid = maze.map((row) => [...row]);
    const rows = grid.length, cols = grid[0].length;
    if (grid[0][0]) return -1;
    grid[0][0] = 1;
    const queue = [[0, 0, 0]];
    for (const [r, c, steps] of queue) {
        if (r === rows - 1 && c === cols - 1) return steps;
        for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
            if (grid[nr]?.[nc] === 0) {
                grid[nr][nc] = 1;               // visited
                queue.push([nr, nc, steps + 1]);
            }
        }
    }
    return -1;
}

console.log(fewestSteps([[0, 0, 1], [1, 0, 0], [1, 1, 0]]));  // 4
console.log(fewestSteps([[0, 1], [1, 0]]));  // -1

// Time Complexity: O(R * C) - each cell enters the queue once
// Space Complexity: O(R * C) - the queue and the copied grid
```

> **Interactive animation:** `all-t18-maze` with `code 18-q3`

---

<a id="advanced"></a>

## Advanced

Internals, specialised structures and the full algorithm toolkit: balanced trees, range queries, design problems, number theory, advanced sorting, backtracking, greedy, graph algorithms and dynamic programming.

<a id="unit-9"></a>

## Unit 9 — Data Structures · Linear Structures in Depth

Two-way links, monotonic order and expression stacks.

<a id="19-doubly-circular-random-pointer-lists"></a>

## 19. Doubly, Circular & Random-Pointer Lists

### Theory

- **Delete a known node (doubly)** `O(1)` <!-- great -->
- **Traverse backward** `yes` <!-- great -->
- **Extra link per node** `1` <!-- ok -->
- **Search** `O(N)` <!-- bad -->

A singly linked list only knows what comes next. This topic adds links: a **doubly linked list** also points back, a **circular list** joins the end to the start, and some lists carry a **random** or **child** pointer as well.

1. **Doubly linked list (DLL).** Each node has `prev` and `next`. You can delete a node when you hold only that node, because its neighbours are one step away.
2. **Every change touches both directions.** Inserting a node sets four links; removing one sets two.
3. **Sentinel nodes.** Put a dummy node at both ends. Then every real node has two neighbours and there are no special cases.
4. **Circular list.** The last node points to the first. There is no natural end, so stop when you return to the start node.

```text
head <-> [A] <-> [B] <-> [C] <-> tail        (head and tail are dummies)
remove B:   A.next = C     C.prev = A        two links, no search
```

> **Interactive animation:** `all-t19-dll`

<a id="19-doubly-circular-random-pointer-lists-where-these-lists-are-used"></a>

#### Where these lists are used

1. **LRU caches** move a node to the front in `O(1)` (topic 31).
2. **Browser history** walks back and forward.
3. **Round-robin scheduling** goes around a circular list forever.
4. **Editors** keep lines or text blocks in a DLL, so inserting is cheap.

> **Interactive animation:** `all-t19-history`

```python
class Node:
    def __init__(self, val):
        self.val, self.prev, self.next = val, None, None

class DoublyLinkedList:
    def __init__(self):
        self.head, self.tail = Node("H"), Node("T")     # sentinels
        self.head.next, self.tail.prev = self.tail, self.head

    def push_front(self, val):
        node, after = Node(val), self.head.next
        node.prev, node.next = self.head, after
        self.head.next = after.prev = node
        return node

    def remove(self, node):
        node.prev.next, node.next.prev = node.next, node.prev

    def values(self):
        out, node = [], self.head.next
        while node is not self.tail:
            out.append(node.val)
            node = node.next
        return out

items = DoublyLinkedList()
c, b, a = [items.push_front(x) for x in "CBA"]
print(items.values())  # ['A', 'B', 'C']
items.remove(b)
print(items.values())  # ['A', 'C']
```

```javascript
class Node {
    constructor(val) {
        Object.assign(this, { val, prev: null, next: null });
    }
}

class DoublyLinkedList {
    constructor() {
        this.head = new Node("H");                      // sentinels
        this.tail = new Node("T");
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }

    pushFront(val) {
        const node = new Node(val), after = this.head.next;
        node.prev = this.head;
        node.next = after;
        this.head.next = after.prev = node;
        return node;
    }

    remove(node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    values() {
        const out = [];
        for (let n = this.head.next; n !== this.tail; n = n.next) out.push(n.val);
        return out;
    }
}

const items = new DoublyLinkedList();
const [c, b, a] = [..."CBA"].map((x) => items.pushFront(x));
console.log(items.values());  // [ 'A', 'B', 'C' ]
items.remove(b);
console.log(items.values());  // [ 'A', 'C' ]
```

> **Interactive animation:** `code 19-c1`

> **Analogy** 🤝
>
> **Picture it — people holding hands**
>
> In a doubly linked list each person holds hands on both sides. Someone who leaves joins their two neighbours' hands and walks away; nobody else needs to know. In a singly linked list the person can only reach forward, so you must first find whoever holds their other hand.

<a id="19-doubly-circular-random-pointer-lists-how-to-approach-these-problems"></a>

#### How to approach these problems

1. Draw **both** arrows for each connection, and update them in pairs.
2. For lists with an extra pointer, ask how to get from an original node to its copy in `O(1)`: a hash map, or weaving the copies between the originals.
3. For nested lists, treat the child pointer like the left branch of a tree and use a stack or recursion.

- **Strength — Delete and move in constant time.** No need to search for the previous node.
- **Weakness — More to maintain.** Each change updates more links, and one forgotten `prev` breaks the backward walk.

> **Warning**
>
> After an operation, walk the list backward as well as forward in your tests. Forward-only tests hide broken `prev` links.

> **Interview**
>
> Use sentinels and say why. They remove four null checks from every insert and remove.

### Questions

1. Flatten a multilevel doubly linked list

Some nodes have a `child` that points to another list. Put every child list directly after its parent, so that one flat list remains.

```text
1 - 2 - 3 - 4
    |
    7 - 8          ->   1 2 7 8 9 3 4
        |
        9
```

<a id="19-doubly-circular-random-pointer-lists-q1-stack-for-the-postponed-part"></a>

#### Stack for the postponed part **T(N), S(D)**

Follow `child` when it exists, and save the old `next` on a stack for later. When a list ends, continue with the saved node. This is a preorder walk where `child` is "left" and `next` is "right".

```python
# Approach: Stack for the postponed part
class Node:
    def __init__(self, val, next=None, child=None):
        self.val, self.next, self.child, self.prev = val, next, child, None
        if next:
            next.prev = self

def flatten(head):
    stack, node = [], head
    while node:
        if node.child:
            if node.next:
                stack.append(node.next)      # come back to it later
            node.next, node.child = node.child, None
        elif node.next is None and stack:
            node.next = stack.pop()
        if node.next:
            node.next.prev = node            # keep the backward link right
        node = node.next
    return head

node = flatten(Node(1, Node(2, Node(3, Node(4)), Node(7, Node(8, None, Node(9))))))
forward = []
while node:
    forward.append(node.val)
    last, node = node, node.next
backward = []
while last:
    backward.append(last.val)
    last = last.prev
print(forward)  # [1, 2, 7, 8, 9, 3, 4]
print(backward)  # [4, 3, 9, 8, 7, 2, 1]

# Time Complexity: O(N) - each node once
# Space Complexity: O(D) - D is the nesting depth
```

```javascript
// Approach: Stack for the postponed part
class Node {
    constructor(val, next = null, child = null) {
        Object.assign(this, { val, next, child, prev: null });
        if (next) next.prev = this;
    }
}

function flatten(head) {
    const stack = [];
    for (let node = head; node; node = node.next) {
        if (node.child) {
            if (node.next) stack.push(node.next);    // come back to it later
            node.next = node.child;
            node.child = null;
        } else if (!node.next && stack.length) {
            node.next = stack.pop();
        }
        if (node.next) node.next.prev = node;        // keep the backward link right
    }
    return head;
}

let node = flatten(new Node(1, new Node(2, new Node(3, new Node(4)), new Node(7, new Node(8, null, new Node(9))))));
const forward = [], backward = [];
let last = null;
for (; node; last = node, node = node.next) forward.push(node.val);
for (; last; last = last.prev) backward.push(last.val);
console.log(JSON.stringify(forward));  // [1,2,7,8,9,3,4]
console.log(JSON.stringify(backward));  // [4,3,9,8,7,2,1]

// Time Complexity: O(N) - each node once
// Space Complexity: O(D) - D is the nesting depth
```

> **Interactive animation:** `all-t19-flatten` with `code 19-q1`

2. Copy a list with random pointers

Every node has a `next` and a `random` pointer to any node or to nothing. Return a deep copy that shares no node with the original.

```text
[7, random->none], [13, random->0], [11, random->2]     (random given as an index)
```

<a id="19-doubly-circular-random-pointer-lists-q2-hash-map-from-original-to-copy"></a>

#### 1. Hash map from original to copy **T(N), S(N)**

First create every copy and remember `original -> copy`. Then set the links: the copy of `node.random` is one look-up away. Two passes are simple, because all copies exist before any link is needed.

```python
# Approach: Hash map from original to copy
class Node:
    def __init__(self, val):
        self.val, self.next, self.random = val, None, None

def make(values):                       # [(value, random index)]
    nodes = [Node(v) for v, _ in values]
    for i, (_, r) in enumerate(values):
        nodes[i].next = nodes[i + 1] if i + 1 < len(nodes) else None
        nodes[i].random = None if r is None else nodes[r]
    return nodes[0]

def show(node):
    out = []
    while node:
        out.append([node.val, node.random.val if node.random else None])
        node = node.next
    return out

def copy_list(head):
    copy = {None: None}
    node = head
    while node:
        copy[node] = Node(node.val)
        node = node.next
    node = head
    while node:
        copy[node].next = copy[node.next]
        copy[node].random = copy[node.random]
        node = node.next
    return copy[head]

head = make([(7, None), (13, 0), (11, 2)])
clone = copy_list(head)
print(show(clone), clone is head)  # [[7, None], [13, 7], [11, 11]] False

# Time Complexity: O(N) - two passes
# Space Complexity: O(N) - the map
```

```javascript
// Approach: Hash map from original to copy
class Node {
    constructor(val) {
        Object.assign(this, { val, next: null, random: null });
    }
}

function make(values) {                 // [[value, random index]]
    const nodes = values.map(([v]) => new Node(v));
    nodes.forEach((node, i) => {
        node.next = nodes[i + 1] ?? null;
        node.random = nodes[values[i][1]] ?? null;
    });
    return nodes[0];
}

function show(node) {
    const out = [];
    for (; node; node = node.next) out.push([node.val, node.random ? node.random.val : null]);
    return out;
}

function copyList(head) {
    const copy = new Map([[null, null]]);
    for (let node = head; node; node = node.next) copy.set(node, new Node(node.val));
    for (let node = head; node; node = node.next) {
        copy.get(node).next = copy.get(node.next);
        copy.get(node).random = copy.get(node.random);
    }
    return copy.get(head);
}

const head = make([[7, null], [13, 0], [11, 2]]);
const clone = copyList(head);
console.log(show(clone), clone === head);  // [ [ 7, null ], [ 13, 7 ], [ 11, 11 ] ] false

// Time Complexity: O(N) - two passes
// Space Complexity: O(N) - the map
```

<a id="19-doubly-circular-random-pointer-lists-q2-weave-the-copies-into-the-list"></a>

#### 2. Weave the copies into the list **T(N), S(1)**

Put each copy right after its original: `A A' B B'`. Now the copy of any node is simply `node.next`, so no map is needed. Set the random links, then pull the two lists apart. **Watch out:** set all random links before you separate anything.

```python
# Approach: Weave the copies into the list
class Node:
    def __init__(self, val):
        self.val, self.next, self.random = val, None, None

def make(values):
    nodes = [Node(v) for v, _ in values]
    for i, (_, r) in enumerate(values):
        nodes[i].next = nodes[i + 1] if i + 1 < len(nodes) else None
        nodes[i].random = None if r is None else nodes[r]
    return nodes[0]

def show(node):
    out = []
    while node:
        out.append([node.val, node.random.val if node.random else None])
        node = node.next
    return out

def copy_list(head):
    node = head
    while node:                                  # 1. weave the copies in
        twin = Node(node.val)
        twin.next, node.next = node.next, twin
        node = twin.next
    node = head
    while node:                                  # 2. set the random links
        if node.random:
            node.next.random = node.random.next
        node = node.next.next
    clone, node = head.next, head
    while node:                                  # 3. pull the lists apart
        twin = node.next
        node.next = twin.next
        twin.next = twin.next.next if twin.next else None
        node = node.next
    return clone

head = make([(7, None), (13, 0), (11, 2)])
clone = copy_list(head)
print(show(clone), clone is head)  # [[7, None], [13, 7], [11, 11]] False
print(show(head))                                # the original is restored  # [[7, None], [13, 7], [11, 11]]

# Time Complexity: O(N) - three passes
# Space Complexity: O(1) - not counting the copy itself
```

```javascript
// Approach: Weave the copies into the list
class Node {
    constructor(val) {
        Object.assign(this, { val, next: null, random: null });
    }
}

function make(values) {
    const nodes = values.map(([v]) => new Node(v));
    nodes.forEach((node, i) => {
        node.next = nodes[i + 1] ?? null;
        node.random = nodes[values[i][1]] ?? null;
    });
    return nodes[0];
}

function show(node) {
    const out = [];
    for (; node; node = node.next) out.push([node.val, node.random ? node.random.val : null]);
    return out;
}

function copyList(head) {
    for (let node = head; node; node = node.next.next) {     // 1. weave the copies in
        const twin = new Node(node.val);
        twin.next = node.next;
        node.next = twin;
    }
    for (let node = head; node; node = node.next.next) {     // 2. set the random links
        if (node.random) node.next.random = node.random.next;
    }
    const clone = head.next;
    for (let node = head; node; node = node.next) {          // 3. pull the lists apart
        const twin = node.next;
        node.next = twin.next;
        twin.next = twin.next ? twin.next.next : null;
    }
    return clone;
}

const head = make([[7, null], [13, 0], [11, 2]]);
const clone = copyList(head);
console.log(show(clone), clone === head);  // [ [ 7, null ], [ 13, 7 ], [ 11, 11 ] ] false
console.log(show(head));                                     // the original is restored  // [ [ 7, null ], [ 13, 7 ], [ 11, 11 ] ]

// Time Complexity: O(N) - three passes
// Space Complexity: O(1) - not counting the copy itself
```

> **Interactive animation:** `all-t19-random` with `code 19-q2`

3. Last person in the circle

`n` people stand in a circle. Count `k` people, remove the k-th, and continue from the next person. Return who remains. This is the Josephus problem.

```text
n = 5, k = 2   ->   removed 2, 4, 1, 5   ->   3 remains
```

<a id="19-doubly-circular-random-pointer-lists-q3-simulate-with-a-circular-list"></a>

#### 1. Simulate with a circular list **T(N * K), S(N)**

Build a ring and walk it. Stop on the node **before** the one to remove, because in a singly linked ring that is the node whose link changes.

```python
# Approach: Simulate with a circular list
# Helpers from topic 5: build
def last_person(n, k):
    head = build(range(1, n + 1))
    before = head
    while before.next:
        before = before.next
    before.next = head                   # close the ring
    while before.next is not before:
        for _ in range(k - 1):
            before = before.next
        before.next = before.next.next   # remove the k-th person
    return before.val

print(last_person(5, 2), last_person(7, 3))  # 3 4

# Time Complexity: O(N * K) - K steps for each removal
# Space Complexity: O(N) - the ring
```

```javascript
// Approach: Simulate with a circular list
// Helpers from topic 5: build
function lastPerson(n, k) {
    const head = build(Array.from({ length: n }, (_, i) => i + 1));
    let before = head;
    while (before.next) before = before.next;
    before.next = head;                  // close the ring
    while (before.next !== before) {
        for (let i = 1; i < k; i++) before = before.next;
        before.next = before.next.next;  // remove the k-th person
    }
    return before.val;
}

console.log(lastPerson(5, 2), lastPerson(7, 3));  // 3 4

// Time Complexity: O(N * K) - K steps for each removal
// Space Complexity: O(N) - the ring
```

<a id="19-doubly-circular-random-pointer-lists-q3-recurrence"></a>

#### 2. Recurrence **T(N), S(1)**

After the first removal the problem is the same with `n - 1` people, only the numbering is shifted by `k`. With positions counted from 0: `f(1) = 0` and `f(n) = (f(n - 1) + k) % n`. Build it up from one person.

```python
# Approach: Recurrence
def last_person(n, k):
    position = 0                         # with one person, position 0 survives
    for size in range(2, n + 1):
        position = (position + k) % size
    return position + 1

print(last_person(5, 2), last_person(7, 3))  # 3 4

# Time Complexity: O(N) - one step per circle size
# Space Complexity: O(1) - one number
```

```javascript
// Approach: Recurrence
function lastPerson(n, k) {
    let position = 0;                    // with one person, position 0 survives
    for (let size = 2; size <= n; size++) position = (position + k) % size;
    return position + 1;
}

console.log(lastPerson(5, 2), lastPerson(7, 3));  // 3 4

// Time Complexity: O(N) - one step per circle size
// Space Complexity: O(1) - one number
```

> **Interactive animation:** `all-t19-josephus` with `code 19-q3`

<a id="20-monotonic-stacks"></a>

## 20. Monotonic Stacks

### Theory

- **Time** `O(N)` <!-- great -->
- **Brute force** `O(N^2)` <!-- bad -->
- **Space** `O(N)` <!-- ok -->

A **monotonic stack** keeps its elements in sorted order by removing everything that breaks the order before each push. It answers "what is the nearest larger (or smaller) element?" for every position in one pass.

1. **What is on the stack.** Indexes that are still waiting for their answer.
2. **What a pop means.** The element that causes the pop is the answer for the popped one.
3. **Why it is linear.** Every index is pushed once and popped at most once, so the inner loop runs `N` times in total, not `N` times per element.
4. **Store indexes, not values.** An index gives you the value and the distance.

> **Interactive animation:** `all-t20-next`

<a id="20-monotonic-stacks-which-order-do-i-need"></a>

#### Which order do I need?

1. **Next greater**: keep a **decreasing** stack. Pop while the new value is larger than the top.
2. **Next smaller**: keep an **increasing** stack. Pop while the new value is smaller than the top.
3. **Previous greater or smaller**: after popping, the element that is **still on top** is the answer for the new one.
4. So a single pass gives both sides: the pop gives "next" and the remaining top gives "previous".

```text
Value     2  1  5         stack before 5: [2, 1]   (decreasing)
5 arrives: pop 1 -> next greater of 1 is 5
           pop 2 -> next greater of 2 is 5
           push 5
```

> **Analogy** 🌇
>
> **Picture it — people looking right in a queue**
>
> Everyone waits to see someone taller. When a tall person arrives, all shorter people at the end of the waiting group have their answer and stop waiting. Whoever is taller than the newcomer keeps waiting.

> **Interactive animation:** `all-t20-orders`

<a id="20-monotonic-stacks-how-to-recognise-it"></a>

#### How to recognise it

1. "Next / previous greater / smaller", "days until", "how far can I see".
2. "Largest rectangle" or "how far does this minimum reach": find the nearest smaller value on both sides.
3. The brute force scans left or right from each element until some value is larger or smaller.

<a id="20-monotonic-stacks-equal-values"></a>

#### Equal values

1. Decide whether equal elements should pop each other. For "strictly greater", do not pop on equal.
2. When you count subarrays, use `<` on one side and `<=` on the other. Otherwise ties are counted twice or not at all.

- **Strength — Turns nested scans into one pass.** The savings come from never looking at a finished element again.
- **Weakness — One question only.** It finds the nearest larger or smaller element, not the k-th largest.

> **Warning**
>
> Elements left on the stack at the end have no answer. Fill in the default (`-1`, `0` or `N`) for them.

> **Interview**
>
> The words to say: "each index is pushed and popped at most once, so despite the nested loop it is `O(N)`".

> **Interactive animation:** `all-t20-ties`

### Questions

1. Next greater element

For each value return the first larger value to its right, or `-1`.

```text
[4, 5, 2, 10, 8]  ->  [5, 10, 10, -1, -1]
```

<a id="20-monotonic-stacks-q1-scan-right-from-each-element"></a>

#### 1. Scan right from each element **T(N^2), S(1)**

Look right until something larger appears. A decreasing array forces a full scan every time.

```python
# Approach: Scan right from each element
def next_greater(nums):
    out = []
    for i, value in enumerate(nums):
        out.append(next((x for x in nums[i + 1:] if x > value), -1))
    return out

print(next_greater([4, 5, 2, 10, 8]))  # [5, 10, 10, -1, -1]

# Time Complexity: O(N^2) - a scan per element
# Space Complexity: O(1) - not counting the output
```

```javascript
// Approach: Scan right from each element
function nextGreater(nums) {
    return nums.map((value, i) => nums.slice(i + 1).find((x) => x > value) ?? -1);
}

console.log(nextGreater([4, 5, 2, 10, 8]));  // [ 5, 10, 10, -1, -1 ]

// Time Complexity: O(N^2) - a scan per element
// Space Complexity: O(1) - not counting the output
```

<a id="20-monotonic-stacks-q1-decreasing-stack-of-indexes"></a>

#### 2. Decreasing stack of indexes **T(N), S(N)**

Keep the indexes that still wait. When a value arrives, it is the answer for every smaller value at the top. After the pops, the new index starts waiting too.

```python
# Approach: Decreasing stack of indexes
def next_greater(nums):
    out, stack = [-1] * len(nums), []
    for i, value in enumerate(nums):
        while stack and nums[stack[-1]] < value:
            out[stack.pop()] = value       # value answers the waiting index
        stack.append(i)
    return out

print(next_greater([4, 5, 2, 10, 8]))  # [5, 10, 10, -1, -1]

# Time Complexity: O(N) - one push and at most one pop per index
# Space Complexity: O(N) - the stack
```

```javascript
// Approach: Decreasing stack of indexes
function nextGreater(nums) {
    const out = Array(nums.length).fill(-1), stack = [];
    nums.forEach((value, i) => {
        while (stack.length && nums[stack.at(-1)] < value) {
            out[stack.pop()] = value;      // value answers the waiting index
        }
        stack.push(i);
    });
    return out;
}

console.log(nextGreater([4, 5, 2, 10, 8]));  // [ 5, 10, 10, -1, -1 ]

// Time Complexity: O(N) - one push and at most one pop per index
// Space Complexity: O(N) - the stack
```

> **Interactive animation:** `all-t20-greater` with `code 20-q1`

2. Largest rectangle in a histogram

Bars have width 1. Return the area of the largest rectangle that fits under the bars.

```text
[2, 1, 5, 6, 2, 3]  ->  10      (bars 5 and 6, height 5, width 2)
```

<a id="20-monotonic-stacks-q2-increasing-stack"></a>

#### Increasing stack **T(N), S(N)**

Fix one bar as the lowest. Its rectangle stretches until the nearest smaller bar on each side. In an increasing stack, the bar that causes a pop is the smaller one on the right, and the bar left below is the smaller one on the left. **Tip:** add a bar of height 0 at the end so that everything is popped.

```python
# Approach: Increasing stack
def largest_rectangle(heights):
    best, stack = 0, []
    for i, h in enumerate(heights + [0]):        # the final 0 empties the stack
        while stack and heights[stack[-1]] >= h:
            height = heights[stack.pop()]
            left = stack[-1] if stack else -1    # nearest smaller on the left
            best = max(best, height * (i - left - 1))
        stack.append(i)
    return best

print(largest_rectangle([2, 1, 5, 6, 2, 3]))  # 10
print(largest_rectangle([2, 2]))  # 4

# Time Complexity: O(N) - each bar is pushed and popped once
# Space Complexity: O(N) - the stack
```

```javascript
// Approach: Increasing stack
function largestRectangle(heights) {
    let best = 0;
    const stack = [];
    [...heights, 0].forEach((h, i) => {          // the final 0 empties the stack
        while (stack.length && heights[stack.at(-1)] >= h) {
            const height = heights[stack.pop()];
            const left = stack.length ? stack.at(-1) : -1;   // nearest smaller on the left
            best = Math.max(best, height * (i - left - 1));
        }
        stack.push(i);
    });
    return best;
}

console.log(largestRectangle([2, 1, 5, 6, 2, 3]));  // 10
console.log(largestRectangle([2, 2]));  // 4

// Time Complexity: O(N) - each bar is pushed and popped once
// Space Complexity: O(N) - the stack
```

> **Interactive animation:** `all-t20-histogram` with `code 20-q2`

3. Trapping rain water

Return how much water stays between the bars after rain.

```text
[4, 2, 0, 3, 2, 5]  ->  9
```

<a id="20-monotonic-stacks-q3-decreasing-stack-layer-by-layer"></a>

#### 1. Decreasing stack, layer by layer **T(N), S(N)**

A pit needs a left wall, a bottom and a right wall. When a higher bar arrives, the popped bar is the bottom, the bar under it is the left wall and the new bar is the right wall. Water is added in horizontal layers.

```python
# Approach: Decreasing stack, layer by layer
def trap(heights):
    water, stack = 0, []
    for right, h in enumerate(heights):
        while stack and heights[stack[-1]] < h:
            bottom = heights[stack.pop()]
            if not stack:
                break                       # no left wall
            left = stack[-1]
            level = min(heights[left], h) - bottom
            water += level * (right - left - 1)
        stack.append(right)
    return water

print(trap([4, 2, 0, 3, 2, 5]), trap([1, 2, 3]))  # 9 0

# Time Complexity: O(N) - each bar is pushed and popped once
# Space Complexity: O(N) - the stack
```

```javascript
// Approach: Decreasing stack, layer by layer
function trap(heights) {
    let water = 0;
    const stack = [];
    heights.forEach((h, right) => {
        while (stack.length && heights[stack.at(-1)] < h) {
            const bottom = heights[stack.pop()];
            if (!stack.length) break;       // no left wall
            const left = stack.at(-1);
            const level = Math.min(heights[left], h) - bottom;
            water += level * (right - left - 1);
        }
        stack.push(right);
    });
    return water;
}

console.log(trap([4, 2, 0, 3, 2, 5]), trap([1, 2, 3]));  // 9 0

// Time Complexity: O(N) - each bar is pushed and popped once
// Space Complexity: O(N) - the stack
```

<a id="20-monotonic-stacks-q3-two-pointers"></a>

#### 2. Two pointers **T(N), S(1)**

Water above a bar is `min(highest left, highest right) - height`. Move the side with the lower maximum: its limit is already known, whatever lies in between. No stack is needed.

```python
# Approach: Two pointers
def trap(heights):
    left, right = 0, len(heights) - 1
    left_max = right_max = water = 0
    while left < right:
        left_max = max(left_max, heights[left])
        right_max = max(right_max, heights[right])
        if left_max < right_max:
            water += left_max - heights[left]
            left += 1
        else:
            water += right_max - heights[right]
            right -= 1
    return water

print(trap([4, 2, 0, 3, 2, 5]), trap([1, 2, 3]))  # 9 0

# Time Complexity: O(N) - each step finishes one bar
# Space Complexity: O(1) - four numbers
```

```javascript
// Approach: Two pointers
function trap(heights) {
    let left = 0, right = heights.length - 1;
    let leftMax = 0, rightMax = 0, water = 0;
    while (left < right) {
        leftMax = Math.max(leftMax, heights[left]);
        rightMax = Math.max(rightMax, heights[right]);
        if (leftMax < rightMax) water += leftMax - heights[left++];
        else water += rightMax - heights[right--];
    }
    return water;
}

console.log(trap([4, 2, 0, 3, 2, 5]), trap([1, 2, 3]));  // 9 0

// Time Complexity: O(N) - each step finishes one bar
// Space Complexity: O(1) - four numbers
```

> **Interactive animation:** `all-t20-rain` with `code 20-q3`

<a id="21-expression-evaluation-stacks"></a>

## 21. Expression Evaluation Stacks

### Theory

- **Evaluate postfix** `O(N)` <!-- great -->
- **Infix to postfix** `O(N)` <!-- great -->
- **Space** `O(N)` <!-- ok -->

People write **infix** expressions such as `3 + 4 * 2`, where the operator sits between its operands. To compute them, a program must know precedence and brackets. A stack handles both.

1. **Infix**: `3 + 4 * 2`. Easy to read, but it needs rules about what goes first.
2. **Postfix**, also called Reverse Polish Notation: `3 4 2 * +`. The operator follows its operands. It needs no brackets and no precedence.
3. **Prefix**: `+ 3 * 4 2`. The operator comes first.
4. **Evaluating postfix**: push numbers. On an operator, pop two values, compute, and push the result.

> **Interactive animation:** `all-t21-postfix`

<a id="21-expression-evaluation-stacks-turning-infix-into-postfix"></a>

#### Turning infix into postfix

1. Send numbers straight to the output.
2. Before pushing an operator, pop every operator on the stack with **the same or higher** precedence. They must be done first.
3. Push `(`. On `)`, pop until the matching `(`.
4. At the end, pop everything that remains. This method is called the **shunting-yard algorithm**.

```text
Infix     3 + 4 * 2          Postfix   3 4 2 * +
Infix     (3 + 4) * 2        Postfix   3 4 + 2 *
Infix     8 - 3 - 2          Postfix   8 3 - 2 -     same precedence: left to right
```

> **Analogy** 🧾
>
> **Picture it — waiting for a more urgent job**
>
> Your desk has a pile of started jobs. A more urgent one lands on top and is finished first. When a less urgent job arrives, you clear the urgent ones above it before you start. Operators wait on the stack in exactly this way.

> **Interactive animation:** `all-t21-shunt`

<a id="21-expression-evaluation-stacks-how-to-approach-expression-problems"></a>

#### How to approach expression problems

1. Split the text into tokens first: multi-digit numbers, operators and brackets.
2. Decide what the stack stores: finished **values**, waiting **operators**, or a saved **state** for each bracket.
3. For `+` and `-` only, one running total and a sign are enough.
4. For `*` and `/`, combine with the previous number at once and postpone only the additions.

- **Strength — One pass.** Each token is pushed and popped at most once.
- **Weakness — Many small rules.** Unary minus, spaces and integer division each need attention.

> **Warning**
>
> Order matters when you pop: the first pop is the **right** operand. `8 - 3` needs `left - right`, with `right` popped first.

> **Interview**
>
> Ask how division rounds. Python `//` rounds down while most problems want rounding toward zero, so use `int(a / b)` or `Math.trunc`.

### Questions

1. Evaluate a postfix expression

Tokens are numbers or `+ - * /`. Division rounds toward zero.

```text
["2", "1", "+", "3", "*"]        -> (2 + 1) * 3 = 9
["4", "13", "5", "/", "+"]       -> 4 + 13 / 5 = 6
```

<a id="21-expression-evaluation-stacks-q1-one-stack-of-values"></a>

#### One stack of values **T(N), S(N)**

The stack holds results that no operator has used yet. An operator always takes the two most recent ones.

```python
# Approach: One stack of values
def eval_postfix(tokens):
    ops = {"+": lambda a, b: a + b, "-": lambda a, b: a - b,
           "*": lambda a, b: a * b, "/": lambda a, b: int(a / b)}
    stack = []
    for token in tokens:
        if token in ops:
            right, left = stack.pop(), stack.pop()     # right comes off first
            stack.append(ops[token](left, right))
        else:
            stack.append(int(token))
    return stack[0]

print(eval_postfix(["2", "1", "+", "3", "*"]))  # 9
print(eval_postfix(["4", "13", "5", "/", "+"]))  # 6

# Time Complexity: O(N) - one step per token
# Space Complexity: O(N) - waiting values
```

```javascript
// Approach: One stack of values
function evalPostfix(tokens) {
    const ops = {
        "+": (a, b) => a + b,
        "-": (a, b) => a - b,
        "*": (a, b) => a * b,
        "/": (a, b) => Math.trunc(a / b),
    };
    const stack = [];
    for (const token of tokens) {
        if (token in ops) {
            const right = stack.pop(), left = stack.pop();   // right comes off first
            stack.push(ops[token](left, right));
        } else {
            stack.push(Number(token));
        }
    }
    return stack[0];
}

console.log(evalPostfix(["2", "1", "+", "3", "*"]));  // 9
console.log(evalPostfix(["4", "13", "5", "/", "+"]));  // 6

// Time Complexity: O(N) - one step per token
// Space Complexity: O(N) - waiting values
```

> **Interactive animation:** `all-t21-eval` with `code 21-q1`

2. Convert infix to postfix

Letters are operands. Operators are `+ - * /` with the usual precedence and brackets.

```text
"a+b*(c-d)"  ->  "abcd-*+"
```

<a id="21-expression-evaluation-stacks-q2-shunting-yard"></a>

#### Shunting-yard **T(N), S(N)**

Operators wait on a stack until something of equal or lower precedence arrives. An open bracket is a wall: operators below it cannot be popped until the bracket closes.

```python
# Approach: Shunting-yard
def to_postfix(expression):
    rank = {"+": 1, "-": 1, "*": 2, "/": 2}
    out, stack = [], []
    for ch in expression:
        if ch == "(":
            stack.append(ch)
        elif ch == ")":
            while stack[-1] != "(":
                out.append(stack.pop())
            stack.pop()                                  # drop the "("
        elif ch in rank:
            while stack and rank.get(stack[-1], 0) >= rank[ch]:
                out.append(stack.pop())                  # must happen earlier
            stack.append(ch)
        else:
            out.append(ch)
    return "".join(out + stack[::-1])

print(to_postfix("a+b*(c-d)"), to_postfix("a-b-c"))  # abcd-*+ ab-c-

# Time Complexity: O(N) - each token is pushed and popped once
# Space Complexity: O(N) - waiting operators
```

```javascript
// Approach: Shunting-yard
function toPostfix(expression) {
    const rank = { "+": 1, "-": 1, "*": 2, "/": 2 };
    const out = [], stack = [];
    for (const ch of expression) {
        if (ch === "(") {
            stack.push(ch);
        } else if (ch === ")") {
            while (stack.at(-1) !== "(") out.push(stack.pop());
            stack.pop();                                 // drop the "("
        } else if (ch in rank) {
            while (stack.length && (rank[stack.at(-1)] ?? 0) >= rank[ch]) {
                out.push(stack.pop());                   // must happen earlier
            }
            stack.push(ch);
        } else {
            out.push(ch);
        }
    }
    return [...out, ...stack.reverse()].join("");
}

console.log(toPostfix("a+b*(c-d)"), toPostfix("a-b-c"));  // abcd-*+ ab-c-

// Time Complexity: O(N) - each token is pushed and popped once
// Space Complexity: O(N) - waiting operators
```

> **Interactive animation:** `all-t21-shunting` with `code 21-q2`

3. Basic calculator with + and - and brackets

Evaluate a string with digits, spaces, `+`, `-` and brackets.

```text
"(1+(4+5+2)-3)+(6+8)"  ->  23
```

<a id="21-expression-evaluation-stacks-q3-save-the-state-at-each-bracket"></a>

#### Save the state at each bracket **T(N), S(D)**

Keep a running `total` and the current `sign`. At `(`, put both on the stack and start fresh. At `)`, the inner total is finished: multiply it by the saved sign and add the saved total. Each stack entry is a paused calculation.

```python
# Approach: Save the state at each bracket
def calculate(s):
    total, sign, number, stack = 0, 1, 0, []
    for ch in s + "+":                   # the extra "+" flushes the last number
        if ch.isdigit():
            number = number * 10 + int(ch)
        elif ch in "+-":
            total += sign * number
            number, sign = 0, 1 if ch == "+" else -1
        elif ch == "(":
            stack.append((total, sign))  # pause the outer calculation
            total, sign = 0, 1
        elif ch == ")":
            inner = total + sign * number
            outer, outer_sign = stack.pop()
            total, sign, number = outer, outer_sign, inner
    return total

print(calculate("(1+(4+5+2)-3)+(6+8)"))  # 23
print(calculate("10 - (2 - 5)"))  # 13

# Time Complexity: O(N) - one pass over the characters
# Space Complexity: O(D) - D is the bracket depth
```

```javascript
// Approach: Save the state at each bracket
function calculate(s) {
    let total = 0, sign = 1, number = 0;
    const stack = [];
    for (const ch of s + "+") {          // the extra "+" flushes the last number
        if (ch >= "0" && ch <= "9") {
            number = number * 10 + Number(ch);
        } else if (ch === "+" || ch === "-") {
            total += sign * number;
            number = 0;
            sign = ch === "+" ? 1 : -1;
        } else if (ch === "(") {
            stack.push([total, sign]);   // pause the outer calculation
            total = 0;
            sign = 1;
        } else if (ch === ")") {
            const inner = total + sign * number;
            [total, sign] = stack.pop();
            number = inner;
        }
    }
    return total;
}

console.log(calculate("(1+(4+5+2)-3)+(6+8)"));  // 23
console.log(calculate("10 - (2 - 5)"));  // 13

// Time Complexity: O(N) - one pass over the characters
// Space Complexity: O(D) - D is the bracket depth
```

> **Interactive animation:** `all-t21-calculator` with `code 21-q3`

<a id="22-deques-monotonic-queues"></a>

## 22. Deques & Monotonic Queues

### Theory

- **Push or pop at either end** `O(1)` <!-- great -->
- **Read both ends** `O(1)` <!-- great -->
- **Sliding window maximum** `O(N)` <!-- great -->

A **deque** (double-ended queue, say "deck") lets you add and remove at both ends. It can act as a stack, as a queue, or as both at once.

1. **Four operations**: push front, push back, pop front, pop back. All are `O(1)`.
2. **Built with a ring buffer** (Python's `deque` uses linked blocks) or a doubly linked list.
3. **JavaScript has no deque.** `Array.shift()` can be `O(N)`. For algorithms, use an array plus a `head` index if you only remove at the front.

> **Interactive animation:** `all-t22-ends`

<a id="22-deques-monotonic-queues-monotonic-queue"></a>

#### Monotonic queue

1. A **monotonic queue** is a deque whose values stay sorted. It gives the maximum or minimum of a sliding window.
2. **At the back**: before adding a new value, remove all smaller ones. They are older **and** smaller, so they can never be the maximum again.
3. **At the front**: remove the index that has left the window.
4. The maximum is always at the front. For the minimum, remove larger values instead.

```text
Window of 3 over [1, 3, -1, -3, 5]
[1]  ->  3 arrives, 1 can never win  ->  [3]  ->  [3, -1]  ->  [3, -1, -3]
5 arrives: 3 has left the window, -1 and -3 are smaller  ->  [5]
```

> **Interactive animation:** `all-t22-monoq`

```python
from collections import deque

d = deque([2, 3])
d.appendleft(1)
d.append(4)
print(list(d), d.popleft(), d.pop(), list(d))  # [1, 2, 3, 4] 1 4 [2, 3]
last_two = deque(maxlen=2)          # drops the oldest automatically
for x in [1, 2, 3]:
    last_two.append(x)
print(list(last_two))  # [2, 3]
```

```javascript
const d = [2, 3];
d.unshift(1);
d.push(4);
console.log([...d], d.shift(), d.pop(), d);  // [ 1, 2, 3, 4 ] 1 4 [ 2, 3 ]
const lastTwo = [];                 // keep only the last two
for (const x of [1, 2, 3]) {
    lastTwo.push(x);
    if (lastTwo.length > 2) lastTwo.shift();
}
console.log(lastTwo);  // [ 2, 3 ]
```

> **Interactive animation:** `code 22-c1`

> **Analogy** 🏅
>
> **Picture it — a team selection line**
>
> A new player who is both younger and stronger makes the older, weaker players in front useless: they will retire sooner and never be the best. They go home at once. The strongest player who has not retired stands at the front.

<a id="22-deques-monotonic-queues-how-to-recognise-it"></a>

#### How to recognise it

1. "Maximum or minimum of every window of size K": monotonic queue.
2. "Longest subarray where max minus min is at most L": two monotonic queues.
3. "Shortest subarray with sum at least K, with negative numbers": prefix sums plus an increasing deque.
4. Edges with cost 0 or 1: a deque replaces the heap (topic 58).

- **Strength — Best of both structures.** Fast at both ends, and every element enters and leaves once.
- **Weakness — No fast middle.** Reaching an element in the middle of a linked deque takes `O(N)`.

> **Warning**
>
> Store **indexes** in a monotonic queue. With values only, you cannot tell when an element has left the window.

> **Interview**
>
> Explain why dropping the smaller values is safe: they expire earlier and are smaller, so they can never be an answer.

### Questions

1. Design a circular deque

Implement a fixed-size deque with `push_front`, `push_back`, `pop_front` and `pop_back`. Return whether the operation succeeded.

<a id="22-deques-monotonic-queues-q1-ring-buffer-with-head-and-size"></a>

#### 1. Ring buffer with head and size **T(1), S(K)**

This extends the circular queue from topic 7. Adding at the front moves `head` one step back, wrapping around with `%`. Everything else follows from `head` and `size`.

```python
# Approach: Ring buffer with head and size
class CircularDeque:
    def __init__(self, capacity):
        self.data, self.head, self.size = [None] * capacity, 0, 0

    def push_front(self, value):
        if self.size == len(self.data):
            return False
        self.head = (self.head - 1) % len(self.data)     # step back, wrap around
        self.data[self.head] = value
        self.size += 1
        return True

    def push_back(self, value):
        if self.size == len(self.data):
            return False
        self.data[(self.head + self.size) % len(self.data)] = value
        self.size += 1
        return True

    def pop_front(self):
        if self.size == 0:
            return False
        self.head = (self.head + 1) % len(self.data)
        self.size -= 1
        return True

    def pop_back(self):
        if self.size == 0:
            return False
        self.size -= 1
        return True

    def items(self):
        return [self.data[(self.head + i) % len(self.data)] for i in range(self.size)]

d = CircularDeque(3)
print(d.push_back(1), d.push_back(2), d.push_front(0), d.push_front(9), d.items())  # True True True False [0, 1, 2]
print(d.pop_back(), d.push_front(9), d.items())  # True True [9, 0, 1]

# Time Complexity: O(1) - index arithmetic only
# Space Complexity: O(K) - the fixed buffer
```

```javascript
// Approach: Ring buffer with head and size
class CircularDeque {
    constructor(capacity) {
        this.data = Array(capacity).fill(null);
        this.head = 0;
        this.size = 0;
    }

    pushFront(value) {
        const n = this.data.length;
        if (this.size === n) return false;
        this.head = (this.head - 1 + n) % n;     // JavaScript % can be negative, so add n
        this.data[this.head] = value;
        this.size++;
        return true;
    }

    pushBack(value) {
        const n = this.data.length;
        if (this.size === n) return false;
        this.data[(this.head + this.size) % n] = value;
        this.size++;
        return true;
    }

    popFront() {
        if (this.size === 0) return false;
        this.head = (this.head + 1) % this.data.length;
        this.size--;
        return true;
    }

    popBack() {
        if (this.size === 0) return false;
        this.size--;
        return true;
    }

    items() {
        return Array.from({ length: this.size }, (_, i) => this.data[(this.head + i) % this.data.length]);
    }
}

const d = new CircularDeque(3);
console.log(d.pushBack(1), d.pushBack(2), d.pushFront(0), d.pushFront(9), d.items());  // true true true false [ 0, 1, 2 ]
console.log(d.popBack(), d.pushFront(9), d.items());  // true true [ 9, 0, 1 ]

// Time Complexity: O(1) - index arithmetic only
// Space Complexity: O(K) - the fixed buffer
```

<a id="22-deques-monotonic-queues-q1-doubly-linked-list-with-sentinels"></a>

#### 2. Doubly linked list with sentinels **T(1), S(N)**

When there is no size limit, use a doubly linked list. Both ends are next to a sentinel, so each operation changes a few links and nothing needs `%`.

```python
# Approach: Doubly linked list with sentinels
class Node:
    def __init__(self, val=None):
        self.val, self.prev, self.next = val, None, None

class LinkedDeque:
    def __init__(self):
        self.head, self.tail = Node(), Node()
        self.head.next, self.tail.prev = self.tail, self.head

    def _insert(self, before, val):                  # insert right after `before`
        node, after = Node(val), before.next
        node.prev, node.next = before, after
        before.next = after.prev = node

    def _remove(self, node):
        if node.val is None:                         # a sentinel: the deque is empty
            return None
        node.prev.next, node.next.prev = node.next, node.prev
        return node.val

    def push_front(self, val): self._insert(self.head, val)
    def push_back(self, val): self._insert(self.tail.prev, val)
    def pop_front(self): return self._remove(self.head.next)
    def pop_back(self): return self._remove(self.tail.prev)

d = LinkedDeque()
d.push_back(1)
d.push_back(2)
d.push_front(0)
print(d.pop_back(), d.pop_front(), d.pop_front(), d.pop_front())  # 2 0 1 None

# Time Complexity: O(1) - a few link changes
# Space Complexity: O(N) - one node per item
```

```javascript
// Approach: Doubly linked list with sentinels
class Node {
    constructor(val = null) {
        Object.assign(this, { val, prev: null, next: null });
    }
}

class LinkedDeque {
    constructor() {
        this.head = new Node();
        this.tail = new Node();
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }

    #insert(before, val) {                           // insert right after `before`
        const node = new Node(val), after = before.next;
        node.prev = before;
        node.next = after;
        before.next = after.prev = node;
    }

    #remove(node) {
        if (node.val === null) return null;          // a sentinel: the deque is empty
        node.prev.next = node.next;
        node.next.prev = node.prev;
        return node.val;
    }

    pushFront(val) { this.#insert(this.head, val); }
    pushBack(val) { this.#insert(this.tail.prev, val); }
    popFront() { return this.#remove(this.head.next); }
    popBack() { return this.#remove(this.tail.prev); }
}

const d = new LinkedDeque();
d.pushBack(1);
d.pushBack(2);
d.pushFront(0);
console.log(d.popBack(), d.popFront(), d.popFront(), d.popFront());  // 2 0 1 null

// Time Complexity: O(1) - a few link changes
// Space Complexity: O(N) - one node per item
```

> **Interactive animation:** `all-t22-ring` with `code 22-q1`

2. Maximum of every window of size K

```text
[1, 3, -1, -3, 5, 3, 6, 7], k = 3  ->  [3, 3, 5, 5, 6, 7]
```

<a id="22-deques-monotonic-queues-q2-decreasing-deque-of-indexes"></a>

#### Decreasing deque of indexes **T(N), S(K)**

Remove smaller values from the back, add the new index, and remove the front if it has left the window. The front is the maximum. Each index enters and leaves once, so the cost does not depend on `k`.

```python
# Approach: Decreasing deque of indexes
from collections import deque

def window_max(nums, k):
    out, d = [], deque()
    for i, value in enumerate(nums):
        while d and nums[d[-1]] <= value:
            d.pop()                  # older and not larger: useless
        d.append(i)
        if d[0] == i - k:
            d.popleft()              # it left the window
        if i >= k - 1:
            out.append(nums[d[0]])
    return out

print(window_max([1, 3, -1, -3, 5, 3, 6, 7], 3))  # [3, 3, 5, 5, 6, 7]

# Time Complexity: O(N) - one push and at most one pop per index
# Space Complexity: O(K) - at most K indexes
```

```javascript
// Approach: Decreasing deque of indexes
function windowMax(nums, k) {
    const out = [], d = [];
    let head = 0;                    // front of the deque, so no shift() is needed
    nums.forEach((value, i) => {
        while (d.length > head && nums[d.at(-1)] <= value) d.pop();   // useless
        d.push(i);
        if (d[head] === i - k) head++;                                // left the window
        if (i >= k - 1) out.push(nums[d[head]]);
    });
    return out;
}

console.log(windowMax([1, 3, -1, -3, 5, 3, 6, 7], 3));  // [ 3, 3, 5, 5, 6, 7 ]

// Time Complexity: O(N) - one push and at most one pop per index
// Space Complexity: O(K) - at most K indexes
```

> **Interactive animation:** `all-t22-window` with `code 22-q2`

3. Longest subarray with a small range

Return the length of the longest subarray whose maximum minus minimum is at most `limit`.

```text
[8, 2, 4, 7], limit = 4            ->  2      ([2, 4] or [4, 7])
[10, 1, 2, 4, 7, 2], limit = 5     ->  4      ([2, 4, 7, 2])
```

<a id="22-deques-monotonic-queues-q3-two-monotonic-queues-in-one-window"></a>

#### Two monotonic queues in one window **T(N), S(N)**

This is a variable sliding window (topic 13) whose rule needs the window maximum and minimum. One decreasing and one increasing deque provide both in `O(1)`. When the range is too large, move the left edge and drop the fronts that fall out.

```python
# Approach: Two monotonic queues in one window
from collections import deque

def longest(nums, limit):
    high, low, left, best = deque(), deque(), 0, 0
    for right, value in enumerate(nums):
        while high and nums[high[-1]] < value:
            high.pop()
        while low and nums[low[-1]] > value:
            low.pop()
        high.append(right)
        low.append(right)
        while nums[high[0]] - nums[low[0]] > limit:
            left += 1
            if high[0] < left:
                high.popleft()
            if low[0] < left:
                low.popleft()
        best = max(best, right - left + 1)
    return best

print(longest([8, 2, 4, 7], 4), longest([10, 1, 2, 4, 7, 2], 5))  # 2 4

# Time Complexity: O(N) - each index enters and leaves each deque once
# Space Complexity: O(N) - the two deques
```

```javascript
// Approach: Two monotonic queues in one window
function longest(nums, limit) {
    const high = [], low = [];
    let h = 0, l = 0, left = 0, best = 0;      // h and l are the deque fronts
    nums.forEach((value, right) => {
        while (high.length > h && nums[high.at(-1)] < value) high.pop();
        while (low.length > l && nums[low.at(-1)] > value) low.pop();
        high.push(right);
        low.push(right);
        while (nums[high[h]] - nums[low[l]] > limit) {
            left++;
            if (high[h] < left) h++;
            if (low[l] < left) l++;
        }
        best = Math.max(best, right - left + 1);
    });
    return best;
}

console.log(longest([8, 2, 4, 7], 4), longest([10, 1, 2, 4, 7, 2], 5));  // 2 4

// Time Complexity: O(N) - each index enters and leaves each deque once
// Space Complexity: O(N) - the two deques
```

> **Interactive animation:** `all-t22-range` with `code 22-q3`

<a id="unit-10"></a>

## Unit 10 — Data Structures · Hash Table Internals

What happens inside a map when keys collide and the table fills up.

<a id="23-hash-table-internals-ordered-maps"></a>

## 23. Hash Table Internals & Ordered Maps

### Theory

- **Average operation** `O(1)` <!-- great -->
- **Worst case** `O(N)` <!-- bad -->
- **Typical load factor** `0.7` <!-- ok -->
- **Rehash** `O(N), rare` <!-- ok -->

A hash table is an array of slots plus a function that turns a key into a slot number. Two problems must be solved: different keys that want the **same slot**, and a table that becomes **too full**.

1. **Hash function.** It must give the same number for equal keys, spread different keys evenly, and be fast.
2. **Slot.** `hash(key) % capacity`.
3. **Collision.** Two keys land in the same slot. This cannot be avoided: with 23 people, two probably share a birthday although there are 365 days.
4. **Load factor.** `size / capacity`. Above a limit, usually about 0.7, the table grows and every key is placed again. This is **rehashing**.

> **Interactive animation:** `all-t23-chain`

<a id="23-hash-table-internals-ordered-maps-two-ways-to-handle-collisions"></a>

#### Two ways to handle collisions

1. **Separate chaining.** Each slot holds a small list of entries. Simple, and deleting is easy.
2. **Open addressing.** All entries live in the array itself. If the slot is taken, look at the next one (**linear probing**) until a free slot appears.
3. **Deleting in open addressing** must leave a marker, called a **tombstone**. An empty slot would stop the search too early and hide later keys.
4. Python's `dict` uses open addressing. Java's `HashMap` uses chaining and turns long chains into trees.

```text
capacity 7, keys 10, 17, 24       all give slot 3

Chaining   [ ][ ][ ][10 -> 17 -> 24][ ][ ][ ]
Probing    [ ][ ][ ][10][17][24][ ]
```

> **Interactive animation:** `all-t23-collide`

<a id="23-hash-table-internals-ordered-maps-why-the-average-is-constant"></a>

#### Why the average is constant

1. With `N` keys in `C` slots, a chain has about `N / C` entries, which is the load factor.
2. Rehashing keeps the load factor below a fixed limit, so the chain length stays constant.
3. Rehashing costs `O(N)`, but it happens only after `N` inserts. Like a growing array, that is `O(1)` amortized.
4. If all keys collide, every operation becomes `O(N)`. Attackers can cause this on purpose, so Python and others use a random seed for string hashes.

> **Analogy** 📬
>
> **Picture it — mail slots in a lobby**
>
> The first letter of your name picks your slot. If two people share a slot, you either put both letters in it and look through them (chaining), or put the second letter in the next free slot (probing). When most slots are full, the building buys a bigger wall of slots and sorts all the mail again.

- **Strength — Constant time on average.** The number of stored keys does not matter.
- **Weakness — No order and a slow worst case.** Neighbouring keys are scattered, so range queries are impossible.

> **Warning**
>
> A key must not change after it is stored. If its hash changes, the table looks in the wrong slot and the entry is lost.

> **Interview**
>
> Be ready to explain: slot, collision, load factor, rehash. Those four words cover almost every follow-up question.

> **Interactive animation:** `all-t23-load`

### Questions

1. Build a hash map with chaining

Implement `put`, `get` and `remove`, and grow when the load factor passes 0.75.

<a id="23-hash-table-internals-ordered-maps-q1-array-of-buckets"></a>

#### Array of buckets **T(1) average, S(N)**

Each bucket is a list of `[key, value]` pairs. Every operation first finds the bucket, then scans it. When growing, all keys must be placed again, because the slot depends on the capacity.

```python
# Approach: Array of buckets
class HashMap:
    def __init__(self, capacity=4):
        self.buckets = [[] for _ in range(capacity)]
        self.size = 0

    def _bucket(self, key):
        return self.buckets[key % len(self.buckets)]     # integer keys

    def put(self, key, value):
        for pair in self._bucket(key):
            if pair[0] == key:
                pair[1] = value                          # overwrite
                return
        self._bucket(key).append([key, value])
        self.size += 1
        if self.size > 0.75 * len(self.buckets):
            self._grow()

    def get(self, key):
        return next((v for k, v in self._bucket(key) if k == key), None)

    def remove(self, key):
        bucket = self._bucket(key)
        for i, (k, _) in enumerate(bucket):
            if k == key:
                bucket.pop(i)
                self.size -= 1
                return True
        return False

    def _grow(self):
        pairs = [pair for bucket in self.buckets for pair in bucket]
        self.buckets = [[] for _ in range(2 * len(self.buckets))]
        for pair in pairs:
            self._bucket(pair[0]).append(pair)           # every slot changes

m = HashMap()
for key in [1, 5, 9]:
    m.put(key, key * 10)
print([len(b) for b in m.buckets])  # [0, 3, 0, 0]
m.put(2, 20)
print([len(b) for b in m.buckets])  # [0, 2, 1, 0, 0, 1, 0, 0]
print(m.get(5), m.remove(5), m.get(5), m.size)  # 50 True None 3

# Time Complexity: O(1) average - O(N) if every key collides
# Space Complexity: O(N) - all entries plus the bucket array
```

```javascript
// Approach: Array of buckets
class HashMap {
    constructor(capacity = 4) {
        this.buckets = Array.from({ length: capacity }, () => []);
        this.size = 0;
    }

    #bucket(key) {
        return this.buckets[key % this.buckets.length];  // integer keys
    }

    put(key, value) {
        const pair = this.#bucket(key).find(([k]) => k === key);
        if (pair) {
            pair[1] = value;                             // overwrite
            return;
        }
        this.#bucket(key).push([key, value]);
        this.size++;
        if (this.size > 0.75 * this.buckets.length) this.#grow();
    }

    get(key) {
        return this.#bucket(key).find(([k]) => k === key)?.[1] ?? null;
    }

    remove(key) {
        const bucket = this.#bucket(key);
        const i = bucket.findIndex(([k]) => k === key);
        if (i < 0) return false;
        bucket.splice(i, 1);
        this.size--;
        return true;
    }

    #grow() {
        const pairs = this.buckets.flat();
        this.buckets = Array.from({ length: 2 * this.buckets.length }, () => []);
        for (const pair of pairs) this.#bucket(pair[0]).push(pair);  // every slot changes
    }
}

const m = new HashMap();
for (const key of [1, 5, 9]) m.put(key, key * 10);
console.log(JSON.stringify(m.buckets.map((b) => b.length)));  // [0,3,0,0]
m.put(2, 20);
console.log(JSON.stringify(m.buckets.map((b) => b.length)));  // [0,2,1,0,0,1,0,0]
console.log(m.get(5), m.remove(5), m.get(5), m.size);  // 50 true null 3

// Time Complexity: O(1) average - O(N) if every key collides
// Space Complexity: O(N) - all entries plus the bucket array
```

> **Interactive animation:** `all-t23-grow` with `code 23-q1`

2. Hash set with linear probing

Implement `add`, `has` and `remove` in a single array. Show why deletion needs a marker.

<a id="23-hash-table-internals-ordered-maps-q2-probing-with-tombstones"></a>

#### Probing with tombstones **T(1) average, S(C)**

Start at the home slot and step right until you find the key or a slot that was **never used**. A removed key leaves a tombstone: a search walks over it, and an insert may reuse it.

```python
# Approach: Probing with tombstones
DELETED = "x"

class ProbingSet:
    def __init__(self, capacity=7):
        self.slots = [None] * capacity

    def _find(self, key):
        i, free = key % len(self.slots), None
        for _ in range(len(self.slots)):
            if self.slots[i] is None:                    # never used: stop
                return False, i if free is None else free
            if self.slots[i] == key:
                return True, i
            if self.slots[i] == DELETED and free is None:
                free = i                                 # an insert may reuse it
            i = (i + 1) % len(self.slots)
        return False, free

    def add(self, key):
        found, i = self._find(key)
        if not found:
            self.slots[i] = key

    def has(self, key):
        return self._find(key)[0]

    def remove(self, key):
        found, i = self._find(key)
        if found:
            self.slots[i] = DELETED

s = ProbingSet()
for key in [10, 17, 24]:                                 # all want slot 3
    s.add(key)
print(s.slots)  # [None, None, None, 10, 17, 24, None]
s.remove(17)
print(s.slots, s.has(24))  # [None, None, None, 10, 'x', 24, None] True
s.add(31)
print(s.slots)  # [None, None, None, 10, 31, 24, None]

# Time Complexity: O(1) average - rises quickly as the table fills up
# Space Complexity: O(C) - the slot array
```

```javascript
// Approach: Probing with tombstones
const DELETED = "x";

class ProbingSet {
    constructor(capacity = 7) {
        this.slots = Array(capacity).fill(null);
    }

    #find(key) {
        const n = this.slots.length;
        let free = -1;
        for (let step = 0, i = key % n; step < n; step++, i = (i + 1) % n) {
            if (this.slots[i] === null) return [false, free < 0 ? i : free];  // never used: stop
            if (this.slots[i] === key) return [true, i];
            if (this.slots[i] === DELETED && free < 0) free = i;              // may be reused
        }
        return [false, free];
    }

    add(key) {
        const [found, i] = this.#find(key);
        if (!found) this.slots[i] = key;
    }

    has(key) {
        return this.#find(key)[0];
    }

    remove(key) {
        const [found, i] = this.#find(key);
        if (found) this.slots[i] = DELETED;
    }
}

const s = new ProbingSet();
for (const key of [10, 17, 24]) s.add(key);              // all want slot 3
console.log(JSON.stringify(s.slots));  // [null,null,null,10,17,24,null]
s.remove(17);
console.log(JSON.stringify(s.slots), s.has(24));  // [null,null,null,10,"x",24,null] true
s.add(31);
console.log(JSON.stringify(s.slots));  // [null,null,null,10,31,24,null]

// Time Complexity: O(1) average - rises quickly as the table fills up
// Space Complexity: O(C) - the slot array
```

> **Interactive animation:** `all-t23-probe` with `code 23-q2`

3. Ordered hash map

Build a map that remembers insertion order and can move a key to the end when it is used. Java calls it `LinkedHashMap`.

<a id="23-hash-table-internals-ordered-maps-q3-hash-map-plus-doubly-linked-list"></a>

#### Hash map plus doubly linked list **T(1) average, S(N)**

The hash map finds an entry in `O(1)`; the linked list keeps the order and lets any entry move in `O(1)`. Each structure covers the weakness of the other. With "move to the end on access", the first entry is the least recently used one, which is the core of an LRU cache.

```python
# Approach: Hash map plus doubly linked list
class Node:
    def __init__(self, key=None, value=None):
        self.key, self.value, self.prev, self.next = key, value, None, None

class LinkedHashMap:
    def __init__(self, access_order=False):
        self.nodes, self.access_order = {}, access_order
        self.head, self.tail = Node(), Node()
        self.head.next, self.tail.prev = self.tail, self.head

    def _unlink(self, node):
        node.prev.next, node.next.prev = node.next, node.prev

    def _append(self, node):
        last = self.tail.prev
        last.next, node.prev, node.next, self.tail.prev = node, last, self.tail, node

    def put(self, key, value):
        if key in self.nodes:
            self.nodes[key].value = value
        else:
            self.nodes[key] = Node(key, value)
            self._append(self.nodes[key])

    def get(self, key):
        node = self.nodes[key]
        if self.access_order:            # used now, so it becomes the newest
            self._unlink(node)
            self._append(node)
        return node.value

    def keys(self):
        out, node = [], self.head.next
        while node is not self.tail:
            out.append(node.key)
            node = node.next
        return out

def demo(access_order):
    m = LinkedHashMap(access_order)
    for key in "abc":
        m.put(key, ord(key))
    m.get("a")
    return m.keys()

print(demo(False))      # insertion order  # ['a', 'b', 'c']
print(demo(True))       # "a" was used last  # ['b', 'c', 'a']

# Time Complexity: O(1) average - a look-up and a few links
# Space Complexity: O(N) - one node per key
```

```javascript
// Approach: Hash map plus doubly linked list
class Node {
    constructor(key = null, value = null) {
        Object.assign(this, { key, value, prev: null, next: null });
    }
}

class LinkedHashMap {
    constructor(accessOrder = false) {
        this.nodes = new Map();
        this.accessOrder = accessOrder;
        this.head = new Node();
        this.tail = new Node();
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }

    #unlink(node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    #append(node) {
        const last = this.tail.prev;
        last.next = node;
        node.prev = last;
        node.next = this.tail;
        this.tail.prev = node;
    }

    put(key, value) {
        if (this.nodes.has(key)) {
            this.nodes.get(key).value = value;
            return;
        }
        this.nodes.set(key, new Node(key, value));
        this.#append(this.nodes.get(key));
    }

    get(key) {
        const node = this.nodes.get(key);
        if (this.accessOrder) {          // used now, so it becomes the newest
            this.#unlink(node);
            this.#append(node);
        }
        return node.value;
    }

    keys() {
        const out = [];
        for (let n = this.head.next; n !== this.tail; n = n.next) out.push(n.key);
        return out;
    }
}

function demo(accessOrder) {
    const m = new LinkedHashMap(accessOrder);
    for (const key of "abc") m.put(key, key.charCodeAt(0));
    m.get("a");
    return m.keys();
}

console.log(demo(false));     // insertion order  // [ 'a', 'b', 'c' ]
console.log(demo(true));      // "a" was used last  // [ 'b', 'c', 'a' ]

// Time Complexity: O(1) average - a look-up and a few links
// Space Complexity: O(N) - one node per key
```

> **Interactive animation:** `all-t23-ordered` with `code 23-q3`

<a id="unit-11"></a>

## Unit 11 — Data Structures · Search Trees

Keeping data sorted while it changes.

<a id="24-binary-search-trees"></a>

## 24. Binary Search Trees

### Theory

- **Search, insert, delete** `O(H)` <!-- good -->
- **Balanced height** `O(log N)` <!-- great -->
- **Skewed height** `O(N)` <!-- bad -->
- **Sorted output** `O(N)` <!-- great -->

A **binary search tree (BST)** is a binary tree with an order rule: everything in the left subtree is smaller than the node, and everything in the right subtree is larger. Searching is binary search on links instead of indexes.

1. **The rule covers whole subtrees**, not only the direct children.
2. **Search**: compare, then go left or right. Each step drops one subtree.
3. **Insert**: search until you fall off the tree, and attach the new node there.
4. **Inorder traversal gives sorted order.** Most BST questions use this fact.
5. **Height is everything.** Inserting sorted data builds a chain with height `N`. Topic 25 fixes that.

> **Interactive animation:** `all-t24-search`

<a id="24-binary-search-trees-deleting-a-node"></a>

#### Deleting a node

1. **No child**: remove it.
2. **One child**: replace the node by its child.
3. **Two children**: copy the smallest value of the right subtree (the **inorder successor**) into the node, then delete that value from the right subtree. The order stays correct, because the successor is the next larger value.

```text
      5                      6
     / \      delete 5      / \
    3   8     -------->    3   8
       / \                      \
      6   9                      9        6 is the smallest on the right
```

> **Interactive animation:** `all-t24-more-delete`

```python
def inorder(node):              # sorted values of a BST
    return inorder(node.left) + [node.val] + inorder(node.right) if node else []

def bst_insert(node, val):
    if node is None:
        return TreeNode(val)
    if val < node.val:
        node.left = bst_insert(node.left, val)
    elif val > node.val:
        node.right = bst_insert(node.right, val)
    return node

root = None
for value in [5, 3, 8, 6, 9]:
    root = bst_insert(root, value)
print(inorder(root))  # [3, 5, 6, 8, 9]
```

```javascript
function inorder(node) {        // sorted values of a BST
    return node ? [...inorder(node.left), node.val, ...inorder(node.right)] : [];
}

function bstInsert(node, val) {
    if (!node) return new TreeNode(val);
    if (val < node.val) node.left = bstInsert(node.left, val);
    else if (val > node.val) node.right = bstInsert(node.right, val);
    return node;
}

let root = null;
for (const value of [5, 3, 8, 6, 9]) root = bstInsert(root, value);
console.log(inorder(root));  // [ 3, 5, 6, 8, 9 ]
```

> **Interactive animation:** `code 24-c1`

> **Analogy** 🚦
>
> **Picture it — a guessing game with signs**
>
> At every junction a sign says "smaller: left, larger: right". Follow the signs and you reach the value, or a dead end that shows exactly where it would belong.

<a id="24-binary-search-trees-how-to-approach-bst-problems"></a>

#### How to approach BST problems

1. Ask whether the **order rule** lets you skip a subtree. If you visit both sides, you are treating it as an ordinary tree.
2. "K-th smallest", "sorted" or "closest" suggest an inorder walk.
3. "Is it valid" or "in a range" suggest passing limits `(low, high)` downward.

- **Strength — Sorted and dynamic.** Unlike a sorted array, it accepts inserts without shifting anything.
- **Weakness — Depends on input order.** Without balancing, sorted input gives a linked list.

> **Warning**
>
> Comparing a node only with its two children is not enough to validate a BST. A deep node can still break the rule of an ancestor.

> **Interview**
>
> Give the cost as `O(H)` and then say "which is `O(log N)` if the tree is balanced".

### Questions

1. Validate a binary search tree

```text
[2, 1, 3]                       -> true
[5, 1, 7, null, null, 4, 8]     -> false     (4 is in the right subtree of 5)
```

<a id="24-binary-search-trees-q1-pass-limits-downward"></a>

#### 1. Pass limits downward **T(N), S(H)**

Each node must lie strictly between a low and a high limit. Going left lowers the high limit; going right raises the low limit. This way every ancestor's rule travels along.

```python
# Approach: Pass limits downward
# Helpers from topic 9: build_tree
def is_bst(node, low=float("-inf"), high=float("inf")):
    if node is None:
        return True
    if not low < node.val < high:
        return False
    return is_bst(node.left, low, node.val) and is_bst(node.right, node.val, high)

print(is_bst(build_tree([2, 1, 3])))  # True
print(is_bst(build_tree([5, 1, 7, None, None, 4, 8])))  # False

# Time Complexity: O(N) - each node once
# Space Complexity: O(H) - the call stack
```

```javascript
// Approach: Pass limits downward
// Helpers from topic 9: buildTree
function isBst(node, low = -Infinity, high = Infinity) {
    if (!node) return true;
    if (node.val <= low || node.val >= high) return false;
    return isBst(node.left, low, node.val) && isBst(node.right, node.val, high);
}

console.log(isBst(buildTree([2, 1, 3])));  // true
console.log(isBst(buildTree([5, 1, 7, null, null, 4, 8])));  // false

// Time Complexity: O(N) - each node once
// Space Complexity: O(H) - the call stack
```

<a id="24-binary-search-trees-q1-inorder-must-increase"></a>

#### 2. Inorder must increase **T(N), S(H)**

Walk the tree inorder and compare each value with the previous one. It is the same check as "is this array sorted?".

```python
# Approach: Inorder must increase
# Helpers from topic 9: build_tree
def is_bst(root):
    previous = float("-inf")

    def visit(node):
        nonlocal previous
        if node is None:
            return True
        if not visit(node.left) or node.val <= previous:
            return False
        previous = node.val
        return visit(node.right)

    return visit(root)

print(is_bst(build_tree([2, 1, 3])))  # True
print(is_bst(build_tree([5, 1, 7, None, None, 4, 8])))  # False

# Time Complexity: O(N) - each node once
# Space Complexity: O(H) - the call stack
```

```javascript
// Approach: Inorder must increase
// Helpers from topic 9: buildTree
function isBst(root) {
    let previous = -Infinity;
    const visit = (node) => {
        if (!node) return true;
        if (!visit(node.left) || node.val <= previous) return false;
        previous = node.val;
        return visit(node.right);
    };
    return visit(root);
}

console.log(isBst(buildTree([2, 1, 3])));  // true
console.log(isBst(buildTree([5, 1, 7, null, null, 4, 8])));  // false

// Time Complexity: O(N) - each node once
// Space Complexity: O(H) - the call stack
```

> **Interactive animation:** `all-t24-validate` with `code 24-q1`

2. Delete a value from a BST

```text
[5, 3, 8, null, null, 6, 9], delete 5  ->  [6, 3, 8, null, null, null, 9]
```

<a id="24-binary-search-trees-q2-replace-by-the-successor"></a>

#### Replace by the successor **T(H), S(H)**

Search for the node, then handle the three cases. Returning the new subtree root from every call means the parent link is repaired without a special case.

```python
# Approach: Replace by the successor
# Helpers from topic 9: build_tree
# Helpers from Theory above: inorder
def delete(node, val):
    if node is None:
        return None
    if val < node.val:
        node.left = delete(node.left, val)
    elif val > node.val:
        node.right = delete(node.right, val)
    elif node.left is None or node.right is None:
        return node.left or node.right           # zero or one child
    else:
        successor = node.right
        while successor.left:
            successor = successor.left
        node.val = successor.val                 # copy the next larger value
        node.right = delete(node.right, successor.val)
    return node

root = delete(build_tree([5, 3, 8, None, None, 6, 9]), 5)
print(root.val, inorder(root))  # 6 [3, 6, 8, 9]
print(inorder(delete(root, 3)))  # [6, 8, 9]

# Time Complexity: O(H) - one path down
# Space Complexity: O(H) - the call stack
```

```javascript
// Approach: Replace by the successor
// Helpers from topic 9: buildTree
// Helpers from Theory above: inorder
function remove(node, val) {
    if (!node) return null;
    if (val < node.val) node.left = remove(node.left, val);
    else if (val > node.val) node.right = remove(node.right, val);
    else if (!node.left || !node.right) return node.left ?? node.right;  // zero or one child
    else {
        let successor = node.right;
        while (successor.left) successor = successor.left;
        node.val = successor.val;                // copy the next larger value
        node.right = remove(node.right, successor.val);
    }
    return node;
}

const root = remove(buildTree([5, 3, 8, null, null, 6, 9]), 5);
console.log(root.val, inorder(root));  // 6 [ 3, 6, 8, 9 ]
console.log(inorder(remove(root, 3)));  // [ 6, 8, 9 ]

// Time Complexity: O(H) - one path down
// Space Complexity: O(H) - the call stack
```

> **Interactive animation:** `all-t24-delete` with `code 24-q2`

3. K-th smallest and k-th largest

```text
[5, 3, 6, 2, 4, null, null, 1], k = 3  ->  smallest 3, largest 4
```

<a id="24-binary-search-trees-q3-inorder-with-early-stop"></a>

#### Inorder with early stop **T(H + K), S(H)**

The k-th node visited inorder is the k-th smallest. An explicit stack lets you stop at that moment. For the k-th largest, mirror the walk: right first, then the node, then left.

```python
# Approach: Inorder with early stop
# Helpers from topic 9: build_tree
def kth(root, k, first="left", second="right"):
    stack, node = [], root
    while True:
        while node:
            stack.append(node)
            node = getattr(node, first)
        node = stack.pop()
        k -= 1
        if k == 0:
            return node.val
        node = getattr(node, second)

root = build_tree([5, 3, 6, 2, 4, None, None, 1])
print(kth(root, 3), kth(root, 3, "right", "left"))  # 3 4

# Time Complexity: O(H + K) - reach the first node, then K steps
# Space Complexity: O(H) - the stack
```

```javascript
// Approach: Inorder with early stop
// Helpers from topic 9: buildTree
function kth(root, k, first = "left", second = "right") {
    const stack = [];
    let node = root;
    for (;;) {
        for (; node; node = node[first]) stack.push(node);
        node = stack.pop();
        if (--k === 0) return node.val;
        node = node[second];
    }
}

const root = buildTree([5, 3, 6, 2, 4, null, null, 1]);
console.log(kth(root, 3), kth(root, 3, "right", "left"));  // 3 4

// Time Complexity: O(H + K) - reach the first node, then K steps
// Space Complexity: O(H) - the stack
```

> **Interactive animation:** `all-t24-kth` with `code 24-q3`

4. BST to sorted doubly linked list

Turn the tree into a sorted doubly linked list in place. `left` becomes `prev` and `right` becomes `next`.

```text
[4, 2, 5, 1, 3]  ->  1 <-> 2 <-> 3 <-> 4 <-> 5
```

<a id="24-binary-search-trees-q4-link-while-walking-inorder"></a>

#### Link while walking inorder **T(N), S(H)**

Inorder visits nodes in the order of the final list. So remember the previously visited node and link it with the current one. By the time a node's links are changed, its left side is already finished.

```python
# Approach: Link while walking inorder
# Helpers from topic 9: build_tree
def to_dll(root):
    head = previous = None

    def visit(node):
        nonlocal head, previous
        if node is None:
            return
        visit(node.left)
        if previous:
            previous.right, node.left = node, previous
        else:
            head = node                  # the very first node
        previous = node
        visit(node.right)

    visit(root)
    return head

node, forward = to_dll(build_tree([4, 2, 5, 1, 3])), []
while node:
    forward.append(node.val)
    last, node = node, node.right
print(forward, last.left.val)  # [1, 2, 3, 4, 5] 4

# Time Complexity: O(N) - each node once
# Space Complexity: O(H) - the call stack
```

```javascript
// Approach: Link while walking inorder
// Helpers from topic 9: buildTree
function toDll(root) {
    let head = null, previous = null;
    const visit = (node) => {
        if (!node) return;
        visit(node.left);
        if (previous) {
            previous.right = node;
            node.left = previous;
        } else {
            head = node;                 // the very first node
        }
        previous = node;
        visit(node.right);
    };
    visit(root);
    return head;
}

const forward = [];
let last = null;
for (let node = toDll(buildTree([4, 2, 5, 1, 3])); node; node = node.right) {
    forward.push(node.val);
    last = node;
}
console.log(forward, last.left.val);  // [ 1, 2, 3, 4, 5 ] 4

// Time Complexity: O(N) - each node once
// Space Complexity: O(H) - the call stack
```

> **Interactive animation:** `all-t24-dll` with `code 24-q4`

<a id="25-balanced-trees-b-trees"></a>

## 25. Balanced Trees & B-Trees

### Theory

- **AVL and red-black** `O(log N) always` <!-- great -->
- **B-tree** `O(log N) disk reads` <!-- great -->
- **AVL height** `at most 1.44 log2 N` <!-- good -->

A plain BST becomes a chain when the data arrives in sorted order. A **balanced tree** repairs its shape after every change, so the height stays `O(log N)` whatever happens.

1. **The tool is rotation.** A rotation lifts one node and lowers another. The inorder sequence stays the same, so the search order is never broken.
2. **AVL tree.** At every node the two heights differ by at most 1. It is very flat, which suits data that is read often.
3. **Red-black tree.** Nodes are red or black, and the colour rules allow a slightly taller tree. It needs fewer rotations per change, so standard libraries use it.
4. **B-tree.** A node holds many keys and has many children. The tree is very shallow, which suits disks, where each node costs one slow read.

> **Interactive animation:** `all-t25-rotate`

<a id="25-balanced-trees-b-trees-the-four-avl-cases"></a>

#### The four AVL cases

1. The **balance** of a node is `height(left) - height(right)`. Values outside `-1..1` need a repair.
2. **Left-left**: rotate right.
3. **Right-right**: rotate left.
4. **Left-right**: rotate the left child left, then the node right.
5. **Right-left**: rotate the right child right, then the node left.

```text
Left-left           Left-right
    3                   3            3           2
   /        2          /            /           / \
  2   ->   / \        1     ->     2     ->    1   3
 /        1   3        \          /
1                       2        1
```

> **Interactive animation:** `all-t25-avl4`

<a id="25-balanced-trees-b-trees-red-black-rules"></a>

#### Red-black rules

1. Every node is red or black, and the root is black.
2. A red node has no red child.
3. Every path from a node down to an empty spot passes the same number of black nodes.
4. Together, the longest path is at most twice as long as the shortest. So the height is at most `2 log2(N + 1)`.

> **Interactive animation:** `all-t25-redblack`

<a id="25-balanced-trees-b-trees-b-trees-and-b-trees"></a>

#### B-trees and B+ trees

1. In a B-tree of order `M`, a node has up to `M` children and `M - 1` sorted keys. All leaves are on the same level.
2. A full node **splits**: the middle key moves up. The tree grows at the root, not at the leaves.
3. With 200 keys per node, three levels already hold about 8 million keys.
4. A **B+ tree** keeps all records in the leaves and links the leaves in order. A range scan finds the first leaf and then walks sideways. Most database indexes work this way.

> **Interactive animation:** `all-t25-more-btree`

<a id="25-balanced-trees-b-trees-ordered-set-and-ordered-map"></a>

#### Ordered set and ordered map

1. `TreeSet` and `TreeMap` in Java, and `std::set` and `std::map` in C++, are red-black trees with a friendly interface.
2. Besides `add` and `has`, they answer **floor** (largest key `<= x`), **ceiling** (smallest key `>= x`), first, last and range queries.
3. Python and JavaScript have none built in. For moderate sizes, a sorted array with binary search is a good replacement: `O(log N)` to find and `O(N)` to insert, with a very small constant.

> **Analogy** 🎠
>
> **Picture it — a mobile above a cradle**
>
> If one arm of the mobile is too heavy, you move the hook to the next bar. Every toy keeps its left-to-right place, but the whole thing hangs level again. That is a rotation.

- **Strength — Guaranteed logarithmic.** No input order can make it slow, unlike a hash table or a plain BST.
- **Weakness — Hard to write.** Nobody expects a full red-black tree from memory. Know the rules and the reasons.

> **Tip**
>
> Choose by need: exact look-ups only means hash map; order, ranges or nearest key means balanced tree; data on disk means B+ tree.

> **Interview**
>
> Common question: "Why do databases use B+ trees and not red-black trees?" Because the cost is the number of disk pages read, and wide nodes keep the tree three or four levels deep.

### Questions

1. Insert into an AVL tree

Insert values one by one and keep the tree balanced. Show that sorted input stays flat.

```text
insert 1..7 in order  ->  height 3, not 7
```

<a id="25-balanced-trees-b-trees-q1-insert-update-the-height-rotate"></a>

#### Insert, update the height, rotate **T(log N), S(log N)**

Insert as in a plain BST. On the way back up, update each height, check the balance, and rotate where it is off. After an insert at most one place needs a repair. **Tip:** check the child's balance to tell the straight cases from the bent ones.

```python
# Approach: Insert, update the height, rotate
class Node:
    def __init__(self, val):
        self.val, self.left, self.right, self.height = val, None, None, 1

def height(node):
    return node.height if node else 0

def update(node):
    node.height = 1 + max(height(node.left), height(node.right))

def balance(node):
    return height(node.left) - height(node.right)

def rotate_right(y):
    x = y.left
    y.left, x.right = x.right, y       # x moves up, its right part changes parent
    update(y)
    update(x)
    return x

def rotate_left(x):
    y = x.right
    x.right, y.left = y.left, x
    update(x)
    update(y)
    return y

def insert(node, val):
    if node is None:
        return Node(val)
    if val < node.val:
        node.left = insert(node.left, val)
    else:
        node.right = insert(node.right, val)
    update(node)
    if balance(node) > 1:
        if balance(node.left) < 0:                 # left-right
            node.left = rotate_left(node.left)
        return rotate_right(node)
    if balance(node) < -1:
        if balance(node.right) > 0:                # right-left
            node.right = rotate_right(node.right)
        return rotate_left(node)
    return node

def preorder(node):
    return [node.val] + preorder(node.left) + preorder(node.right) if node else []

root = None
for value in range(1, 8):
    root = insert(root, value)
print(preorder(root), root.height)  # [4, 2, 1, 3, 6, 5, 7] 3
root = None
for value in [3, 1, 2]:                            # the left-right case
    root = insert(root, value)
print(preorder(root))  # [2, 1, 3]

# Time Complexity: O(log N) - one path, with constant work per node
# Space Complexity: O(log N) - the call stack
```

```javascript
// Approach: Insert, update the height, rotate
class Node {
    constructor(val) {
        Object.assign(this, { val, left: null, right: null, height: 1 });
    }
}

const height = (node) => node?.height ?? 0;
const update = (node) => { node.height = 1 + Math.max(height(node.left), height(node.right)); };
const balance = (node) => height(node.left) - height(node.right);

function rotateRight(y) {
    const x = y.left;
    y.left = x.right;                  // x moves up, its right part changes parent
    x.right = y;
    update(y);
    update(x);
    return x;
}

function rotateLeft(x) {
    const y = x.right;
    x.right = y.left;
    y.left = x;
    update(x);
    update(y);
    return y;
}

function insert(node, val) {
    if (!node) return new Node(val);
    if (val < node.val) node.left = insert(node.left, val);
    else node.right = insert(node.right, val);
    update(node);
    if (balance(node) > 1) {
        if (balance(node.left) < 0) node.left = rotateLeft(node.left);      // left-right
        return rotateRight(node);
    }
    if (balance(node) < -1) {
        if (balance(node.right) > 0) node.right = rotateRight(node.right);  // right-left
        return rotateLeft(node);
    }
    return node;
}

const preorder = (node) => (node ? [node.val, ...preorder(node.left), ...preorder(node.right)] : []);

let root = null;
for (let value = 1; value <= 7; value++) root = insert(root, value);
console.log(JSON.stringify(preorder(root)), root.height);  // [4,2,1,3,6,5,7] 3
root = null;
for (const value of [3, 1, 2]) root = insert(root, value);                  // the left-right case
console.log(preorder(root));  // [ 2, 1, 3 ]

// Time Complexity: O(log N) - one path, with constant work per node
// Space Complexity: O(log N) - the call stack
```

> **Interactive animation:** `all-t25-avl` with `code 25-q1`

2. Insert into a B-tree and split

Insert keys into a B-tree in which a node holds at most 2 keys (order 3). Return the tree as nested lists.

```text
insert 10, 20, 5     ->  [5, 10, 20] is too full  ->  10 moves up:  [10] over [5] and [20]
```

<a id="25-balanced-trees-b-trees-q2-insert-in-a-leaf-split-upward"></a>

#### Insert in a leaf, split upward **T(log N), S(log N)**

Find the right leaf and insert there in sorted order. If a node now holds 3 keys, split it: the left key and the right key become two nodes, and the middle key goes to the parent. If the root splits, a new root appears, and that is the only way the tree gets taller.

```python
# Approach: Insert in a leaf, split upward
from bisect import bisect_left

class BNode:
    def __init__(self, keys, children=()):
        self.keys, self.children = list(keys), list(children)

def add(node, key):
    """Insert the key. Return (middle key, right node) if this node was split."""
    i = bisect_left(node.keys, key)
    if not node.children:
        node.keys.insert(i, key)
    else:
        split = add(node.children[i], key)
        if split:
            node.keys.insert(i, split[0])
            node.children.insert(i + 1, split[1])
    if len(node.keys) <= 2:
        return None
    right = BNode(node.keys[2:], node.children[2:])
    middle = node.keys[1]
    node.keys, node.children = node.keys[:1], node.children[:2]
    return middle, right

def insert(root, key):
    split = add(root, key)
    return BNode([split[0]], [root, split[1]]) if split else root   # a new root

def show(node):
    return [node.keys, *map(show, node.children)] if node.children else node.keys

root = BNode([])
for key in [10, 20, 5, 6, 12, 30, 7]:
    root = insert(root, key)
print(show(root))  # [[10], [[6], [5], [7]], [[20], [12], [30]]]

# Time Complexity: O(log N) - one path down and splits on the way up
# Space Complexity: O(log N) - the call stack
```

```javascript
// Approach: Insert in a leaf, split upward
class BNode {
    constructor(keys, children = []) {
        this.keys = keys;
        this.children = children;
    }
}

function add(node, key) {       // returns [middle key, right node] if this node was split
    let i = node.keys.findIndex((k) => k >= key);
    if (i < 0) i = node.keys.length;
    if (!node.children.length) {
        node.keys.splice(i, 0, key);
    } else {
        const split = add(node.children[i], key);
        if (split) {
            node.keys.splice(i, 0, split[0]);
            node.children.splice(i + 1, 0, split[1]);
        }
    }
    if (node.keys.length <= 2) return null;
    const right = new BNode(node.keys.slice(2), node.children.slice(2));
    const middle = node.keys[1];
    node.keys = node.keys.slice(0, 1);
    node.children = node.children.slice(0, 2);
    return [middle, right];
}

function insert(root, key) {
    const split = add(root, key);
    return split ? new BNode([split[0]], [root, split[1]]) : root;       // a new root
}

const show = (node) => (node.children.length ? [node.keys, ...node.children.map(show)] : node.keys);

let root = new BNode([]);
for (const key of [10, 20, 5, 6, 12, 30, 7]) root = insert(root, key);
console.log(JSON.stringify(show(root)));  // [[10],[[6],[5],[7]],[[20],[12],[30]]]

// Time Complexity: O(log N) - one path down and splits on the way up
// Space Complexity: O(log N) - the call stack
```

> **Interactive animation:** `all-t25-btree` with `code 25-q2`

3. Build a small ordered set

Provide `add`, `floor(x)`, `ceiling(x)` and `count(lo, hi)` without a library tree.

```text
set {10, 20, 30}:  floor(25) = 20   ceiling(25) = 30   count(10, 20) = 2
```

<a id="25-balanced-trees-b-trees-q3-sorted-array-with-binary-search"></a>

#### Sorted array with binary search **T(log N), S(N)**

Every question becomes a lower-bound search (topic 14). Inserting shifts elements, but moving a block of memory is so fast that this beats a hand-written tree up to roughly 100,000 elements. **Tip:** for larger sets in Python, use the `sortedcontainers` package if it is allowed.

```python
# Approach: Sorted array with binary search
from bisect import bisect_left, bisect_right

class OrderedSet:
    def __init__(self):
        self.items = []

    def add(self, x):
        i = bisect_left(self.items, x)
        if i == len(self.items) or self.items[i] != x:
            self.items.insert(i, x)

    def floor(self, x):                 # largest item <= x
        i = bisect_right(self.items, x)
        return self.items[i - 1] if i else None

    def ceiling(self, x):               # smallest item >= x
        i = bisect_left(self.items, x)
        return self.items[i] if i < len(self.items) else None

    def count(self, lo, hi):            # items in [lo, hi]
        return bisect_right(self.items, hi) - bisect_left(self.items, lo)

s = OrderedSet()
for x in [30, 10, 20, 10]:
    s.add(x)
print(s.items, s.floor(25), s.ceiling(25), s.count(10, 20), s.floor(5))  # [10, 20, 30] 20 30 2 None

# Time Complexity: O(log N) - queries; add is O(N) because of shifting
# Space Complexity: O(N) - the array
```

```javascript
// Approach: Sorted array with binary search
class OrderedSet {
    items = [];

    #bound(test) {                      // first index whose item passes the test
        let lo = 0, hi = this.items.length;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (test(this.items[mid])) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    add(x) {
        const i = this.#bound((v) => v >= x);
        if (this.items[i] !== x) this.items.splice(i, 0, x);
    }

    floor(x) {                          // largest item <= x
        return this.items[this.#bound((v) => v > x) - 1] ?? null;
    }

    ceiling(x) {                        // smallest item >= x
        return this.items[this.#bound((v) => v >= x)] ?? null;
    }

    count(lo, hi) {                     // items in [lo, hi]
        return this.#bound((v) => v > hi) - this.#bound((v) => v >= lo);
    }
}

const s = new OrderedSet();
for (const x of [30, 10, 20, 10]) s.add(x);
console.log(s.items, s.floor(25), s.ceiling(25), s.count(10, 20), s.floor(5));  // [ 10, 20, 30 ] 20 30 2 null

// Time Complexity: O(log N) - queries; add is O(N) because of shifting
// Space Complexity: O(N) - the array
```

> **Interactive animation:** `all-t25-ordered` with `code 25-q3`

<a id="unit-12"></a>

## Unit 12 — Data Structures · Heaps

Fast access to the smallest or largest element and nothing more.

<a id="26-heaps-priority-queues"></a>

## 26. Heaps & Priority Queues

### Theory

- **Read min or max** `O(1)` <!-- great -->
- **Insert** `O(log N)` <!-- great -->
- **Remove min or max** `O(log N)` <!-- great -->
- **Build from N items** `O(N)` <!-- great -->

A **heap** is a complete binary tree in which every parent is smaller than or equal to its children (min-heap), or larger or equal (max-heap). It keeps the best element ready at the top and does not care about the rest of the order.

1. **Only the top is guaranteed.** The second smallest is one of the two children, and siblings are in no particular order.
2. **It is stored in an array**, level by level, without links. For index `i`: left child `2i + 1`, right child `2i + 2`, parent `(i - 1) // 2`.
3. **Push**: add at the end, then **sift up** while the parent is larger.
4. **Pop**: take the top, move the last element to the top, then **sift down** by swapping with the smaller child.
5. **Priority queue** is the job description; a heap is the usual way to do it.

> **Interactive animation:** `all-t26-ops`

<a id="26-heaps-priority-queues-why-building-is-o-n"></a>

#### Why building is O(N)

1. Pushing `N` items one by one costs `O(N log N)`.
2. **Bottom-up build** starts at the last parent and sifts each one down.
3. Half of the nodes are leaves and move 0 levels, a quarter move at most 1, an eighth at most 2. The sum stays below `N`.

```text
index    0  1  2  3  4  5
array    1  3  2  7  5  4             1
                                     / \
parent of 4 = (4 - 1) // 2 = 1      3   2
children of 1 = 3 and 4            / \  /
                                  7  5 4
```

JavaScript has no built-in heap. The class below takes a comparator, so it can be a min-heap, a max-heap or a heap of tuples. Python ships `heapq`, which is always a min-heap; store negative values to get a max-heap.

> **Interactive animation:** `all-t26-heapify`

```python
import heapq

h = [5, 1, 4]
heapq.heapify(h)                 # O(N)
heapq.heappush(h, 0)
print(heapq.heappop(h), heapq.heappop(h), h[0])  # 0 1 4
```

```javascript
class Heap {
    constructor(items = [], less = (a, b) => a < b) {
        this.a = [...items];
        this.less = less;
        for (let i = (this.a.length >> 1) - 1; i >= 0; i--) this.#down(i);   // O(N)
    }

    get size() { return this.a.length; }

    peek() { return this.a[0]; }

    push(x) {
        const a = this.a;
        let i = a.push(x) - 1;
        while (i > 0 && this.less(a[i], a[(i - 1) >> 1])) {
            const p = (i - 1) >> 1;
            [a[i], a[p]] = [a[p], a[i]];
            i = p;
        }
    }

    pop() {
        const a = this.a, top = a[0], last = a.pop();
        if (a.length) {
            a[0] = last;
            this.#down(0);
        }
        return top;
    }

    #down(i) {
        const a = this.a;
        for (;;) {
            let best = i;
            for (const c of [2 * i + 1, 2 * i + 2]) {
                if (c < a.length && this.less(a[c], a[best])) best = c;
            }
            if (best === i) return;
            [a[i], a[best]] = [a[best], a[i]];
            i = best;
        }
    }
}

const h = new Heap([5, 1, 4]);
h.push(0);
console.log(h.pop(), h.pop(), h.peek());  // 0 1 4
```

> **Analogy** 🏥
>
> **Picture it — a hospital waiting room**
>
> The most urgent patient is always next, no matter who came first. Nobody sorts the whole room; staff only make sure they know who is most urgent. When that patient leaves, a few comparisons find the next one.

<a id="26-heaps-priority-queues-how-to-recognise-a-heap-problem"></a>

#### How to recognise a heap problem

1. "K largest", "K closest", "K most frequent": a heap of size `K`.
2. "Always take the smallest or largest, then add something new": repeated push and pop.
3. "Merge K sorted things": a heap with one candidate from each.
4. "Median of a stream": two heaps (topic 55).

- **Strength — The best item is always ready.** Constant to read and logarithmic to change.
- **Weakness — No search.** Finding or removing any other element takes `O(N)`.

> **Warning**
>
> In Python, tuples are compared field by field. If two priorities are equal, the next field is compared, so add a counter when that field cannot be compared.

> **Interview**
>
> For the K largest, use a **min**-heap of size K. Its top is the weakest of your best, which is exactly the one to throw out.

### Questions

1. Build a min-heap from scratch

Implement `push`, `pop` and the bottom-up build without a library.

<a id="26-heaps-priority-queues-q1-array-with-sift-up-and-sift-down"></a>

#### Array with sift up and sift down **T(log N), S(1)**

Two small helper movements do everything. The invariant is "every parent is `<=` its children"; each operation breaks it in one place and repairs it along a single path.

```python
# Approach: Array with sift up and sift down
class MinHeap:
    def __init__(self, items=()):
        self.a = list(items)
        for i in range(len(self.a) // 2 - 1, -1, -1):    # last parent first
            self._down(i)

    def push(self, x):
        self.a.append(x)
        i = len(self.a) - 1
        while i > 0 and self.a[i] < self.a[(i - 1) // 2]:
            parent = (i - 1) // 2
            self.a[i], self.a[parent] = self.a[parent], self.a[i]
            i = parent

    def pop(self):
        top, last = self.a[0], self.a.pop()
        if self.a:
            self.a[0] = last
            self._down(0)
        return top

    def _down(self, i):
        while True:
            best = i
            for c in (2 * i + 1, 2 * i + 2):
                if c < len(self.a) and self.a[c] < self.a[best]:
                    best = c
            if best == i:
                return
            self.a[i], self.a[best] = self.a[best], self.a[i]
            i = best

h = MinHeap([5, 3, 8, 1, 4])
print(h.a)  # [1, 3, 8, 5, 4]
h.push(2)
print(h.a[:], h.pop(), h.a)  # [1, 3, 2, 5, 4, 8] 1 [2, 3, 8, 5, 4]

# Time Complexity: O(log N) - push and pop; the build is O(N)
# Space Complexity: O(1) - inside the array
```

```javascript
// Approach: Array with sift up and sift down
class MinHeap {
    constructor(items = []) {
        this.a = [...items];
        for (let i = (this.a.length >> 1) - 1; i >= 0; i--) this.down(i);    // last parent first
    }

    push(x) {
        let i = this.a.push(x) - 1;
        while (i > 0 && this.a[i] < this.a[(i - 1) >> 1]) {
            const parent = (i - 1) >> 1;
            [this.a[i], this.a[parent]] = [this.a[parent], this.a[i]];
            i = parent;
        }
    }

    pop() {
        const top = this.a[0], last = this.a.pop();
        if (this.a.length) {
            this.a[0] = last;
            this.down(0);
        }
        return top;
    }

    down(i) {
        for (;;) {
            let best = i;
            for (const c of [2 * i + 1, 2 * i + 2]) {
                if (c < this.a.length && this.a[c] < this.a[best]) best = c;
            }
            if (best === i) return;
            [this.a[i], this.a[best]] = [this.a[best], this.a[i]];
            i = best;
        }
    }
}

const h = new MinHeap([5, 3, 8, 1, 4]);
console.log(h.a);  // [ 1, 3, 8, 5, 4 ]
h.push(2);
console.log([...h.a], h.pop(), h.a);  // [ 1, 3, 2, 5, 4, 8 ] 1 [ 2, 3, 8, 5, 4 ]

// Time Complexity: O(log N) - push and pop; the build is O(N)
// Space Complexity: O(1) - inside the array
```

> **Interactive animation:** `all-t26-build` with `code 26-q1`

2. Cost of joining ropes

Joining two ropes costs the sum of their lengths. Return the lowest total cost to join all ropes into one.

```text
[4, 3, 2, 6]  ->  29       2+3 = 5,  4+5 = 9,  6+9 = 15
```

<a id="26-heaps-priority-queues-q2-always-join-the-two-shortest"></a>

#### Always join the two shortest **T(N log N), S(N)**

A rope joined early is paid for again in every later join, so short ropes should go first. After each join a new length appears, so sorting once is not enough. A min-heap gives the two smallest at any time.

```python
# Approach: Always join the two shortest
def join_cost(ropes):
    heap = ropes[:]
    heapq.heapify(heap)
    cost = 0
    while len(heap) > 1:
        joined = heapq.heappop(heap) + heapq.heappop(heap)
        cost += joined
        heapq.heappush(heap, joined)
    return cost

print(join_cost([4, 3, 2, 6]), join_cost([5]))  # 29 0

# Time Complexity: O(N log N) - N joins with a few heap operations each
# Space Complexity: O(N) - the heap
```

```javascript
// Approach: Always join the two shortest
// Helpers from Theory above: Heap
function joinCost(ropes) {
    const heap = new Heap(ropes);
    let cost = 0;
    while (heap.size > 1) {
        const joined = heap.pop() + heap.pop();
        cost += joined;
        heap.push(joined);
    }
    return cost;
}

console.log(joinCost([4, 3, 2, 6]), joinCost([5]));  // 29 0

// Time Complexity: O(N log N) - N joins with a few heap operations each
// Space Complexity: O(N) - the heap
```

> **Interactive animation:** `all-t26-ropes` with `code 26-q2`

3. Merge K sorted lists

```text
[[1, 4, 5], [1, 3, 4], [2, 6]]  ->  [1, 1, 2, 3, 4, 4, 5, 6]
```

<a id="26-heaps-priority-queues-q3-one-candidate-per-list"></a>

#### One candidate per list **T(N log K), S(K)**

The next output is the smallest of the `K` front elements. Keep those in a heap. When one is taken, its follower from the same list replaces it. The heap never holds more than `K` entries.

```python
# Approach: One candidate per list
def merge_k(lists):
    heap = [(items[0], i, 0) for i, items in enumerate(lists) if items]
    heapq.heapify(heap)
    out = []
    while heap:
        value, i, j = heapq.heappop(heap)
        out.append(value)
        if j + 1 < len(lists[i]):
            heapq.heappush(heap, (lists[i][j + 1], i, j + 1))   # follower
    return out

print(merge_k([[1, 4, 5], [1, 3, 4], [2, 6]]))  # [1, 1, 2, 3, 4, 4, 5, 6]
print(merge_k([[], [3]]))  # [3]

# Time Complexity: O(N log K) - N elements in total, each pushed once
# Space Complexity: O(K) - not counting the output
```

```javascript
// Approach: One candidate per list
// Helpers from Theory above: Heap
function mergeK(lists) {
    const fronts = lists.flatMap((items, i) => (items.length ? [[items[0], i, 0]] : []));
    const heap = new Heap(fronts, (a, b) => a[0] < b[0]);
    const out = [];
    while (heap.size) {
        const [value, i, j] = heap.pop();
        out.push(value);
        if (j + 1 < lists[i].length) heap.push([lists[i][j + 1], i, j + 1]);    // follower
    }
    return out;
}

console.log(JSON.stringify(mergeK([[1, 4, 5], [1, 3, 4], [2, 6]])));  // [1,1,2,3,4,4,5,6]
console.log(JSON.stringify(mergeK([[], [3]])));  // [3]

// Time Complexity: O(N log K) - N elements in total, each pushed once
// Space Complexity: O(K) - not counting the output
```

> **Interactive animation:** `all-t26-merge` with `code 26-q3`

<a id="unit-13"></a>

## Unit 13 — Data Structures · Tries & Range Queries

Trees specialised for prefixes and for questions about ranges.

<a id="27-tries"></a>

## 27. Tries

### Theory

- **Insert a word** `O(L)` <!-- great -->
- **Search a word** `O(L)` <!-- great -->
- **Prefix check** `O(L)` <!-- great -->
- **Space** `O(total letters)` <!-- ok -->

A **trie** (say "try"), or prefix tree, stores words letter by letter along the paths of a tree. Words with the same beginning share the same path. `L` is the length of the word; the number of stored words does not matter.

1. **Edges are letters.** A node stands for the prefix spelled on the way to it.
2. **An end mark** on a node says that a complete word stops there. Without it, `"car"` would be found although only `"card"` was stored.
3. **Children** are kept in a map, or in an array of 26 for lowercase letters.
4. **Compared with a hash set**, exact look-up is equally fast. The advantage is **prefixes**: a hash set cannot list all words that start with "ca".

> **Interactive animation:** `all-t27-words`

<a id="27-tries-set-map-and-counters"></a>

#### Set, map and counters

1. **TrieSet** stores an end flag. **TrieMap** stores a value at the end node.
2. A **pass counter** on each node tells how many words use that prefix. It answers "how many words start with ...?" directly and makes deletion safe.
3. **Deleting**: remove the end mark, then remove nodes that no other word uses.

> **Interactive animation:** `all-t27-pass`

<a id="27-tries-bitwise-trie"></a>

#### Bitwise trie

1. Store numbers as paths of bits, from the highest bit to the lowest. Every node has at most two children, 0 and 1.
2. To maximise `x XOR y`, walk down and choose the **opposite** bit whenever it exists. A 1 in a high position is worth more than all lower bits together.

```text
words: car, card, cat               numbers (3 bits): 3 = 011, 5 = 101
root - c - a - r* - d*              root - 0 - 1 - 1
             \ t*                        \ 1 - 0 - 1
```

> **Analogy** 📞
>
> **Picture it — an automatic phone menu**
>
> Each key press takes you to a smaller menu. Everybody who wants the billing department presses the same first keys, and the menus are shared. A bell at a menu means "you have arrived"; the menu may still continue.

> **Interactive animation:** `all-t27-bits`

<a id="27-tries-how-to-recognise-it"></a>

#### How to recognise it

1. "Starts with", "autocomplete", "suggestions", "word search in a grid with a dictionary".
2. Many words checked against the same text or board.
3. "Maximum XOR": the bitwise version.

- **Strength — Prefix questions are natural.** Every prefix is a node, so everything below it is the answer.
- **Weakness — Memory heavy.** One node per letter with its own map costs far more than the text itself.

> **Warning**
>
> Do not confuse `search` with `starts_with`. Both walk the same path; only `search` checks the end mark.

> **Interview**
>
> Be ready to compare it with sorting plus binary search, which also finds a prefix range and uses less memory.

### Questions

1. Implement a trie

Support `insert`, `search`, `starts_with` and `count_prefix`.

<a id="27-tries-q1-nodes-with-a-map-of-children"></a>

#### Nodes with a map of children **T(L), S(L)**

All operations share one helper that walks a string and returns the last node, or nothing. The rest is a single line each.

```python
# Approach: Nodes with a map of children
class TrieNode:
    def __init__(self):
        self.children, self.end, self.passing = {}, False, 0

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            node = node.children.setdefault(ch, TrieNode())
            node.passing += 1            # one more word uses this prefix
        node.end = True

    def _walk(self, text):
        node = self.root
        for ch in text:
            node = node.children.get(ch)
            if node is None:
                return None
        return node

    def search(self, word):
        node = self._walk(word)
        return node is not None and node.end

    def starts_with(self, prefix):
        return self._walk(prefix) is not None

    def count_prefix(self, prefix):
        node = self._walk(prefix)
        return node.passing if node else 0

t = Trie()
for word in ["car", "card", "cat"]:
    t.insert(word)
print(t.search("car"), t.search("ca"), t.starts_with("ca"), t.count_prefix("car"))  # True False True 2

# Time Complexity: O(L) - one step per letter
# Space Complexity: O(L) - at most one new node per letter
```

```javascript
// Approach: Nodes with a map of children
class TrieNode {
    children = new Map();
    end = false;
    passing = 0;
}

class Trie {
    root = new TrieNode();

    insert(word) {
        let node = this.root;
        for (const ch of word) {
            if (!node.children.has(ch)) node.children.set(ch, new TrieNode());
            node = node.children.get(ch);
            node.passing++;              // one more word uses this prefix
        }
        node.end = true;
    }

    #walk(text) {
        let node = this.root;
        for (const ch of text) node = node?.children.get(ch);
        return node;
    }

    search(word) {
        return this.#walk(word)?.end ?? false;
    }

    startsWith(prefix) {
        return this.#walk(prefix) !== undefined;
    }

    countPrefix(prefix) {
        return this.#walk(prefix)?.passing ?? 0;
    }
}

const t = new Trie();
for (const word of ["car", "card", "cat"]) t.insert(word);
console.log(t.search("car"), t.search("ca"), t.startsWith("ca"), t.countPrefix("car"));  // true false true 2

// Time Complexity: O(L) - one step per letter
// Space Complexity: O(L) - at most one new node per letter
```

> **Interactive animation:** `all-t27-insert` with `code 27-q1`

2. Search suggestions while typing

After each typed letter, suggest up to three products that start with the typed text, in alphabetical order.

```text
products mobile, mouse, moneypot, monitor, mousepad     typing "mou"
"m"   -> mobile, moneypot, monitor
"mo"  -> mobile, moneypot, monitor
"mou" -> mouse, mousepad
```

<a id="27-tries-q2-store-three-suggestions-in-every-node"></a>

#### Store three suggestions in every node **T(M log M + S), S(S)**

Sort the products once and insert them in order. The first three words that pass a node are the best three for that prefix, so save them there. Typing is then a walk with ready answers.

```python
# Approach: Store three suggestions in every node
def suggest(products, typed):
    root = {"top": []}
    for word in sorted(products):
        node = root
        for ch in word:
            node = node.setdefault(ch, {"top": []})
            if len(node["top"]) < 3:
                node["top"].append(word)     # words arrive in sorted order
    out, node = [], root
    for ch in typed:
        node = node.get(ch, {"top": []})
        out.append(node["top"])
    return out

for_mou = suggest(["mobile", "mouse", "moneypot", "monitor", "mousepad"], "mou")
print(for_mou[0])  # ['mobile', 'moneypot', 'monitor']
print(for_mou[2])  # ['mouse', 'mousepad']

# Time Complexity: O(M log M + S) - sorting M words of S letters in total, then O(1) per typed letter
# Space Complexity: O(S) - the nodes, with three references each
```

```javascript
// Approach: Store three suggestions in every node
function suggest(products, typed) {
    const make = () => ({ next: new Map(), top: [] });
    const root = make();
    for (const word of [...products].sort()) {
        let node = root;
        for (const ch of word) {
            if (!node.next.has(ch)) node.next.set(ch, make());
            node = node.next.get(ch);
            if (node.top.length < 3) node.top.push(word);    // words arrive in sorted order
        }
    }
    let node = root;
    return [...typed].map((ch) => {
        node = node.next.get(ch) ?? make();
        return node.top;
    });
}

const forMou = suggest(["mobile", "mouse", "moneypot", "monitor", "mousepad"], "mou");
console.log(forMou[0]);  // [ 'mobile', 'moneypot', 'monitor' ]
console.log(forMou[2]);  // [ 'mouse', 'mousepad' ]

// Time Complexity: O(M log M + S) - sorting M words of S letters in total, then O(1) per typed letter
// Space Complexity: O(S) - the nodes, with three references each
```

> **Interactive animation:** `all-t27-suggest` with `code 27-q2`

3. Maximum XOR of two numbers

```text
[3, 10, 5, 25, 2, 8]  ->  28      (5 XOR 25)
```

<a id="27-tries-q3-try-every-pair"></a>

#### 1. Try every pair **T(N^2), S(1)**

XOR each pair and keep the maximum. It is short, and fine for small inputs.

```python
# Approach: Try every pair
from itertools import combinations

def max_xor(nums):
    return max((a ^ b for a, b in combinations(nums, 2)), default=0)

print(max_xor([3, 10, 5, 25, 2, 8]), max_xor([7]))  # 28 0

# Time Complexity: O(N^2) - all pairs
# Space Complexity: O(1) - one number
```

```javascript
// Approach: Try every pair
function maxXor(nums) {
    let best = 0;
    nums.forEach((a, i) => nums.slice(i + 1).forEach((b) => {
        best = Math.max(best, a ^ b);
    }));
    return best;
}

console.log(maxXor([3, 10, 5, 25, 2, 8]), maxXor([7]));  // 28 0

// Time Complexity: O(N^2) - all pairs
// Space Complexity: O(1) - one number
```

<a id="27-tries-q3-bitwise-trie"></a>

#### 2. Bitwise trie **T(N * B), S(N * B)**

Insert every number as a path of bits. For each number walk again, choosing the opposite bit whenever possible. Being greedy is safe, because a higher bit outweighs all lower bits together.

```python
# Approach: Bitwise trie
def max_xor(nums):
    bits = max(nums).bit_length()
    root = {}
    for x in nums:
        node = root
        for shift in range(bits - 1, -1, -1):
            node = node.setdefault(x >> shift & 1, {})
    best = 0
    for x in nums:
        node, value = root, 0
        for shift in range(bits - 1, -1, -1):
            want = 1 - (x >> shift & 1)          # the opposite bit gives a 1
            if want in node:
                value |= 1 << shift
            else:
                want = 1 - want
            node = node[want]
        best = max(best, value)
    return best

print(max_xor([3, 10, 5, 25, 2, 8]), max_xor([7]))  # 28 0

# Time Complexity: O(N * B) - B bits per number
# Space Complexity: O(N * B) - the nodes
```

```javascript
// Approach: Bitwise trie
function maxXor(nums) {
    const bits = Math.max(...nums).toString(2).length;
    const root = [];
    for (const x of nums) {
        let node = root;
        for (let shift = bits - 1; shift >= 0; shift--) node = node[(x >> shift) & 1] ??= [];
    }
    let best = 0;
    for (const x of nums) {
        let node = root, value = 0;
        for (let shift = bits - 1; shift >= 0; shift--) {
            let want = 1 - ((x >> shift) & 1);   // the opposite bit gives a 1
            if (node[want]) value |= 1 << shift;
            else want = 1 - want;
            node = node[want];
        }
        best = Math.max(best, value);
    }
    return best;
}

console.log(maxXor([3, 10, 5, 25, 2, 8]), maxXor([7]));  // 28 0

// Time Complexity: O(N * B) - B bits per number
// Space Complexity: O(N * B) - the nodes
```

> **Interactive animation:** `all-t27-xor` with `code 27-q3`

<a id="28-fenwick-trees"></a>

## 28. Fenwick Trees

### Theory

- **Prefix sum** `O(log N)` <!-- great -->
- **Point update** `O(log N)` <!-- great -->
- **Build** `O(N)` <!-- great -->
- **Space** `O(N)` <!-- good -->

Prefix sums (topic 11) answer range sums in `O(1)`, but one change costs `O(N)`. A **Fenwick tree**, also called a binary indexed tree or BIT, does both in `O(log N)` with a single array and a few lines of code.

1. **Positions start at 1.** Entry `tree[i]` stores the sum of a block that **ends** at `i`.
2. **Block length** is the lowest set bit of `i`, written `i & -i`. For `i = 6` (binary `110`) it is 2, so `tree[6] = a5 + a6`.
3. **Query**: to get the sum of `1..i`, add `tree[i]`, then jump to `i - (i & -i)`, until 0. This removes one binary digit at a time.
4. **Update**: to change position `i`, update `tree[i]`, then jump to `i + (i & -i)`. This visits every block that contains `i`.

> **Interactive animation:** `all-t28-blocks`

```text
i          1    2     3    4       5    6     7    8
i & -i     1    2     1    4       1    2     1    8
covers     1    1-2   3    1-4     5    5-6   7    1-8

sum(1..7) = tree[7] + tree[6] + tree[4]          7 = 111, 6 = 110, 4 = 100
```

```python
class Fenwick:
    def __init__(self, size):
        self.tree = [0] * (size + 1)

    def add(self, i, delta):            # position i starts at 1
        while i < len(self.tree):
            self.tree[i] += delta
            i += i & -i                 # next block that contains i

    def total(self, i):                 # sum of positions 1..i
        out = 0
        while i > 0:
            out += self.tree[i]
            i -= i & -i                 # the block before this one
        return out

f = Fenwick(4)
for i, value in enumerate([3, 2, 5, 1], 1):
    f.add(i, value)
print(f.tree, f.total(3), f.total(3) - f.total(1))  # [0, 3, 5, 5, 11] 10 7
```

```javascript
class Fenwick {
    constructor(size) {
        this.tree = Array(size + 1).fill(0);
    }

    add(i, delta) {                     // position i starts at 1
        for (; i < this.tree.length; i += i & -i) this.tree[i] += delta;
    }

    total(i) {                          // sum of positions 1..i
        let out = 0;
        for (; i > 0; i -= i & -i) out += this.tree[i];
        return out;
    }
}

const f = new Fenwick(4);
[3, 2, 5, 1].forEach((value, i) => f.add(i + 1, value));
console.log(f.tree, f.total(3), f.total(3) - f.total(1));  // [ 0, 3, 5, 5, 11 ] 10 7
```

> **Interactive animation:** `code 28-c1`

> **Analogy** 💰
>
> **Picture it — paying with powers of two**
>
> To pay 7 you use a 4, a 2 and a 1, not seven single coins. A Fenwick tree stores sums for blocks of size 1, 2, 4 and 8, so any prefix is covered by a few blocks.

<a id="28-fenwick-trees-when-to-use-it"></a>

#### When to use it

1. Values change **and** you need prefix or range sums.
2. **Counting smaller or larger elements** so far: use values as positions and add 1 for each number seen.
3. The operation can be undone (sum, count, XOR). For minimum or maximum over any range use a segment tree.

- **Strength — Very short and fast.** About ten lines, one array, and small constants.
- **Weakness — Needs an inverse.** A range is computed as `total(r) - total(l - 1)`, which is impossible for a maximum.

> **Warning**
>
> Position 0 loops forever in `add`, because `0 & -0` is 0. Shift your indexes by one.

> **Interview**
>
> If you forget the details, say "each index is responsible for a block of length lowest-set-bit". The two loops follow from that.

### Questions

1. Range sum with updates

Support `update(i, value)` and `range_sum(l, r)` on an array.

```text
[1, 3, 5]: range_sum(0, 2) = 9, update(1, 2), range_sum(0, 2) = 8
```

<a id="28-fenwick-trees-q1-fenwick-tree-with-differences"></a>

#### Fenwick tree with differences **T(log N), S(N)**

The tree stores sums, so an assignment must be turned into a change: `delta = new - old`. Keep the current values next to the tree to know the old one.

```python
# Approach: Fenwick tree with differences
# Helpers from Theory above: Fenwick
class NumArray:
    def __init__(self, nums):
        self.nums, self.fenwick = nums[:], Fenwick(len(nums))
        for i, value in enumerate(nums):
            self.fenwick.add(i + 1, value)

    def update(self, i, value):
        self.fenwick.add(i + 1, value - self.nums[i])
        self.nums[i] = value

    def range_sum(self, l, r):
        return self.fenwick.total(r + 1) - self.fenwick.total(l)

a = NumArray([1, 3, 5])
before = a.range_sum(0, 2)
a.update(1, 2)
print(before, a.range_sum(0, 2), a.range_sum(1, 1))  # 9 8 2

# Time Complexity: O(log N) - per update and per query
# Space Complexity: O(N) - the tree and the values
```

```javascript
// Approach: Fenwick tree with differences
// Helpers from Theory above: Fenwick
class NumArray {
    constructor(nums) {
        this.nums = [...nums];
        this.fenwick = new Fenwick(nums.length);
        nums.forEach((value, i) => this.fenwick.add(i + 1, value));
    }

    update(i, value) {
        this.fenwick.add(i + 1, value - this.nums[i]);
        this.nums[i] = value;
    }

    rangeSum(l, r) {
        return this.fenwick.total(r + 1) - this.fenwick.total(l);
    }
}

const a = new NumArray([1, 3, 5]);
const before = a.rangeSum(0, 2);
a.update(1, 2);
console.log(before, a.rangeSum(0, 2), a.rangeSum(1, 1));  // 9 8 2

// Time Complexity: O(log N) - per update and per query
// Space Complexity: O(N) - the tree and the values
```

> **Interactive animation:** `all-t28-update` with `code 28-q1`

2. Count smaller numbers to the right

For each element, count how many later elements are smaller.

```text
[5, 2, 6, 1]  ->  [2, 1, 1, 0]
```

<a id="28-fenwick-trees-q2-scan-from-the-right-with-a-counting-tree"></a>

#### Scan from the right with a counting tree **T(N log N), S(N)**

Walk backward, so the tree always contains exactly the later elements. Position = rank of the value; adding 1 records that it was seen. The answer is the count of ranks below the current one. **Tip:** replace the values by their ranks first (coordinate compression), so that large or negative values fit.

```python
# Approach: Scan from the right with a counting tree
# Helpers from Theory above: Fenwick
def count_smaller(nums):
    rank = {value: i for i, value in enumerate(sorted(set(nums)), 1)}
    seen, out = Fenwick(len(rank)), []
    for value in reversed(nums):
        out.append(seen.total(rank[value] - 1))     # strictly smaller
        seen.add(rank[value], 1)
    return out[::-1]

print(count_smaller([5, 2, 6, 1]))  # [2, 1, 1, 0]
print(count_smaller([-1, -1]))  # [0, 0]

# Time Complexity: O(N log N) - sorting plus one query and one update per element
# Space Complexity: O(N) - ranks and the tree
```

```javascript
// Approach: Scan from the right with a counting tree
// Helpers from Theory above: Fenwick
function countSmaller(nums) {
    const sorted = [...new Set(nums)].sort((a, b) => a - b);
    const rank = new Map(sorted.map((value, i) => [value, i + 1]));
    const seen = new Fenwick(sorted.length);
    return nums.reduceRight((out, value) => {
        out.unshift(seen.total(rank.get(value) - 1));       // strictly smaller
        seen.add(rank.get(value), 1);
        return out;
    }, []);
}

console.log(countSmaller([5, 2, 6, 1]));  // [ 2, 1, 1, 0 ]
console.log(countSmaller([-1, -1]));  // [ 0, 0 ]

// Time Complexity: O(N log N) - sorting plus one query and one update per element
// Space Complexity: O(N) - ranks and the tree
```

> **Interactive animation:** `all-t28-smaller` with `code 28-q2`

3. Range update and point query

Add a value to every element of a range many times, and read single elements in between.

```text
size 5: add 4 to 2..4, add 1 to 1..3   ->   values 1 5 5 4 0
```

<a id="28-fenwick-trees-q3-fenwick-tree-over-differences"></a>

#### Fenwick tree over differences **T(log N), S(N)**

Store the differences between neighbours instead of the values. Adding to a whole range changes only two differences: `+v` at the start and `-v` just after the end. The value at a position is then the prefix sum of the differences.

```python
# Approach: Fenwick tree over differences
# Helpers from Theory above: Fenwick
class RangeAdd:
    def __init__(self, size):
        self.diff = Fenwick(size + 1)

    def add(self, l, r, value):
        self.diff.add(l, value)          # everything from l on goes up
        self.diff.add(r + 1, -value)     # and comes back down after r

    def get(self, i):
        return self.diff.total(i)

a = RangeAdd(5)
a.add(2, 4, 4)
a.add(1, 3, 1)
print([a.get(i) for i in range(1, 6)])  # [1, 5, 5, 4, 0]

# Time Complexity: O(log N) - per range update and per point query
# Space Complexity: O(N) - the tree
```

```javascript
// Approach: Fenwick tree over differences
// Helpers from Theory above: Fenwick
class RangeAdd {
    constructor(size) {
        this.diff = new Fenwick(size + 1);
    }

    add(l, r, value) {
        this.diff.add(l, value);         // everything from l on goes up
        this.diff.add(r + 1, -value);    // and comes back down after r
    }

    get(i) {
        return this.diff.total(i);
    }
}

const a = new RangeAdd(5);
a.add(2, 4, 4);
a.add(1, 3, 1);
console.log([1, 2, 3, 4, 5].map((i) => a.get(i)));  // [ 1, 5, 5, 4, 0 ]

// Time Complexity: O(log N) - per range update and per point query
// Space Complexity: O(N) - the tree
```

> **Interactive animation:** `all-t28-range-add` with `code 28-q3`

<a id="29-segment-trees"></a>

## 29. Segment Trees

### Theory

- **Range query** `O(log N)` <!-- great -->
- **Point update** `O(log N)` <!-- great -->
- **Range update with lazy** `O(log N)` <!-- great -->
- **Build** `O(N)` <!-- great -->
- **Space** `O(N)` <!-- ok -->

A **segment tree** answers questions about ranges, such as sum, minimum, maximum or GCD, while the data keeps changing. Each node stores the answer for one segment of the array; its two children split that segment in half.

1. **Leaves** hold single elements. **The root** holds the answer for the whole array.
2. **Combine.** A parent is `combine(left, right)`. Any operation works if it is **associative**, meaning that grouping does not matter.
3. **Query.** Split the wanted range into a few complete segments and combine their answers.
4. **Update.** Change one leaf and recompute its ancestors, about `log N` nodes.

> **Interactive animation:** `all-t29-structure`

<a id="29-segment-trees-three-cases-in-a-query"></a>

#### Three cases in a query

1. The node's segment is completely **outside** the range: return the neutral value (0 for sum, infinity for minimum).
2. It is completely **inside**: return the stored value at once.
3. It **overlaps partly**: ask both children and combine.
4. At most two partly overlapping nodes exist on each level, so a query visits about `4 log N` nodes.

> **Interactive animation:** `all-t29-cases`

<a id="29-segment-trees-lazy-propagation"></a>

#### Lazy propagation

1. Adding a value to a whole range would touch many leaves. Instead, update the largest complete segments and leave a **note** on them: "my children still need +5".
2. Push the note down only when somebody needs to enter those children.
3. This makes range updates `O(log N)`.

```text
sum tree of [2, 4, 1, 3]
              10
            /    \
           6      4         query 1..3 = 4 (leaf) + 4 (right half) = 8
          / \    / \
         2   4  1   3
```

> **Analogy** 🏢
>
> **Picture it — reports in a company**
>
> Each manager keeps the total of their team. A question about departments 2 to 5 needs only a few managers, not every employee. If one employee changes, only the chain of managers above updates. With lazy propagation, a manager writes "everybody gets +5" on a note and tells the teams only when somebody asks.

> **Interactive animation:** `all-t29-more-lazy`

<a id="29-segment-trees-fenwick-or-segment-tree"></a>

#### Fenwick or segment tree?

1. Sum or count with point updates: Fenwick. It is shorter and faster.
2. Minimum, maximum, GCD, or a custom merge: segment tree.
3. Range updates **and** range queries: segment tree with lazy propagation.
4. No updates at all: prefix sums, or a sparse table for the minimum.

- **Strength — Very flexible.** One structure for any associative operation.
- **Weakness — More code and memory.** The recursive form uses up to `4N` slots.

> **Warning**
>
> Use the correct neutral value. Returning 0 outside the range breaks a minimum query without any error.

> **Interview**
>
> First define what a node stores and how two children combine. Many hard range problems are only a cleverly chosen node content.

### Questions

1. Range sum with updates, recursive

```text
[2, 4, 1, 3]: sum(1, 3) = 8, set index 2 to 6, sum(1, 3) = 13
```

<a id="29-segment-trees-q1-recursive-tree-in-an-array"></a>

#### Recursive tree in an array **T(log N), S(N)**

Node `i` has children `2i` and `2i + 1`, and each call carries the segment `[lo, hi]` it is responsible for. Follow the three cases for the query.

```python
# Approach: Recursive tree in an array
class SegmentTree:
    def __init__(self, nums):
        self.n = len(nums)
        self.tree = [0] * (4 * self.n)
        self._build(1, 0, self.n - 1, nums)

    def _build(self, i, lo, hi, nums):
        if lo == hi:
            self.tree[i] = nums[lo]
            return
        mid = (lo + hi) // 2
        self._build(2 * i, lo, mid, nums)
        self._build(2 * i + 1, mid + 1, hi, nums)
        self.tree[i] = self.tree[2 * i] + self.tree[2 * i + 1]

    def update(self, pos, value, i=1, lo=0, hi=None):
        hi = self.n - 1 if hi is None else hi
        if lo == hi:
            self.tree[i] = value
            return
        mid = (lo + hi) // 2
        if pos <= mid:
            self.update(pos, value, 2 * i, lo, mid)
        else:
            self.update(pos, value, 2 * i + 1, mid + 1, hi)
        self.tree[i] = self.tree[2 * i] + self.tree[2 * i + 1]

    def query(self, l, r, i=1, lo=0, hi=None):
        hi = self.n - 1 if hi is None else hi
        if r < lo or hi < l:
            return 0                     # outside: neutral value
        if l <= lo and hi <= r:
            return self.tree[i]          # completely inside
        mid = (lo + hi) // 2
        return self.query(l, r, 2 * i, lo, mid) + self.query(l, r, 2 * i + 1, mid + 1, hi)

t = SegmentTree([2, 4, 1, 3])
before = t.query(1, 3)
t.update(2, 6)
print(before, t.query(1, 3), t.query(0, 0))  # 8 13 2

# Time Complexity: O(log N) - per query and per update
# Space Complexity: O(N) - about 4N slots
```

```javascript
// Approach: Recursive tree in an array
class SegmentTree {
    constructor(nums) {
        this.n = nums.length;
        this.tree = Array(4 * this.n).fill(0);
        this.#build(1, 0, this.n - 1, nums);
    }

    #build(i, lo, hi, nums) {
        if (lo === hi) {
            this.tree[i] = nums[lo];
            return;
        }
        const mid = (lo + hi) >> 1;
        this.#build(2 * i, lo, mid, nums);
        this.#build(2 * i + 1, mid + 1, hi, nums);
        this.tree[i] = this.tree[2 * i] + this.tree[2 * i + 1];
    }

    update(pos, value, i = 1, lo = 0, hi = this.n - 1) {
        if (lo === hi) {
            this.tree[i] = value;
            return;
        }
        const mid = (lo + hi) >> 1;
        if (pos <= mid) this.update(pos, value, 2 * i, lo, mid);
        else this.update(pos, value, 2 * i + 1, mid + 1, hi);
        this.tree[i] = this.tree[2 * i] + this.tree[2 * i + 1];
    }

    query(l, r, i = 1, lo = 0, hi = this.n - 1) {
        if (r < lo || hi < l) return 0;                  // outside: neutral value
        if (l <= lo && hi <= r) return this.tree[i];     // completely inside
        const mid = (lo + hi) >> 1;
        return this.query(l, r, 2 * i, lo, mid) + this.query(l, r, 2 * i + 1, mid + 1, hi);
    }
}

const t = new SegmentTree([2, 4, 1, 3]);
const before = t.query(1, 3);
t.update(2, 6);
console.log(before, t.query(1, 3), t.query(0, 0));  // 8 13 2

// Time Complexity: O(log N) - per query and per update
// Space Complexity: O(N) - about 4N slots
```

> **Interactive animation:** `all-t29-query` with `code 29-q1`

2. Range minimum, iterative

```text
[5, 2, 6, 3, 1, 7]: min(0, 2) = 2, min(2, 4) = 1, set index 4 to 9, min(2, 5) = 3
```

<a id="29-segment-trees-q2-bottom-up-tree-of-size-2n"></a>

#### Bottom-up tree of size 2N **T(log N), S(N)**

Put the leaves at positions `N..2N - 1`; the parent of `i` is `i // 2`. For a query, start with both ends at the leaves and move up. If the left end is a right child, take it and step past it; the same applies in mirror form on the right. It is short, has no recursion, and uses exactly `2N` slots.

```python
# Approach: Bottom-up tree of size 2N
class MinTree:
    def __init__(self, nums):
        self.n = len(nums)
        self.tree = [0] * self.n + nums
        for i in range(self.n - 1, 0, -1):
            self.tree[i] = min(self.tree[2 * i], self.tree[2 * i + 1])

    def update(self, pos, value):
        i = pos + self.n
        self.tree[i] = value
        while i > 1:
            i //= 2
            self.tree[i] = min(self.tree[2 * i], self.tree[2 * i + 1])

    def query(self, l, r):                  # inclusive range
        best = float("inf")
        l, r = l + self.n, r + self.n + 1
        while l < r:
            if l % 2:                       # right child: its parent reaches too far left
                best = min(best, self.tree[l])
                l += 1
            if r % 2:
                r -= 1
                best = min(best, self.tree[r])
            l //= 2
            r //= 2
        return best

t = MinTree([5, 2, 6, 3, 1, 7])
first = [t.query(0, 2), t.query(2, 4)]
t.update(4, 9)
print(first, t.query(2, 5))  # [2, 1] 3

# Time Complexity: O(log N) - per query and per update
# Space Complexity: O(N) - 2N slots
```

```javascript
// Approach: Bottom-up tree of size 2N
class MinTree {
    constructor(nums) {
        this.n = nums.length;
        this.tree = [...Array(this.n).fill(0), ...nums];
        for (let i = this.n - 1; i > 0; i--) {
            this.tree[i] = Math.min(this.tree[2 * i], this.tree[2 * i + 1]);
        }
    }

    update(pos, value) {
        let i = pos + this.n;
        this.tree[i] = value;
        while (i > 1) {
            i >>= 1;
            this.tree[i] = Math.min(this.tree[2 * i], this.tree[2 * i + 1]);
        }
    }

    query(l, r) {                           // inclusive range
        let best = Infinity;
        l += this.n;
        r += this.n + 1;
        while (l < r) {
            if (l % 2) best = Math.min(best, this.tree[l++]);   // parent reaches too far left
            if (r % 2) best = Math.min(best, this.tree[--r]);
            l >>= 1;
            r >>= 1;
        }
        return best;
    }
}

const t = new MinTree([5, 2, 6, 3, 1, 7]);
const first = [t.query(0, 2), t.query(2, 4)];
t.update(4, 9);
console.log(first, t.query(2, 5));  // [ 2, 1 ] 3

// Time Complexity: O(log N) - per query and per update
// Space Complexity: O(N) - 2N slots
```

> **Interactive animation:** `all-t29-min` with `code 29-q2`

3. Range add and range sum with lazy propagation

```text
[1, 2, 3, 4]: add 10 to 0..2, sum(1, 3) = 12 + 13 + 4 = 29
```

<a id="29-segment-trees-q3-postponed-notes"></a>

#### Postponed notes **T(log N), S(N)**

When an update covers a node completely, change its sum by `value * length` and write the value on its note. Before entering the children of any node, hand its note to both of them. **Watch out:** forgetting to push before going down is the standard bug.

```python
# Approach: Postponed notes
class LazyTree:
    def __init__(self, nums):
        self.n = len(nums)
        self.sum, self.note = [0] * (4 * self.n), [0] * (4 * self.n)
        for i, value in enumerate(nums):
            self.add(i, i, value)

    def _apply(self, i, lo, hi, value):
        self.sum[i] += value * (hi - lo + 1)
        self.note[i] += value                      # the children do not know yet

    def _push(self, i, lo, mid, hi):
        self._apply(2 * i, lo, mid, self.note[i])
        self._apply(2 * i + 1, mid + 1, hi, self.note[i])
        self.note[i] = 0

    def add(self, l, r, value, i=1, lo=0, hi=None):
        hi = self.n - 1 if hi is None else hi
        if r < lo or hi < l:
            return
        if l <= lo and hi <= r:
            self._apply(i, lo, hi, value)
            return
        mid = (lo + hi) // 2
        self._push(i, lo, mid, hi)
        self.add(l, r, value, 2 * i, lo, mid)
        self.add(l, r, value, 2 * i + 1, mid + 1, hi)
        self.sum[i] = self.sum[2 * i] + self.sum[2 * i + 1]

    def query(self, l, r, i=1, lo=0, hi=None):
        hi = self.n - 1 if hi is None else hi
        if r < lo or hi < l:
            return 0
        if l <= lo and hi <= r:
            return self.sum[i]
        mid = (lo + hi) // 2
        self._push(i, lo, mid, hi)
        return self.query(l, r, 2 * i, lo, mid) + self.query(l, r, 2 * i + 1, mid + 1, hi)

t = LazyTree([1, 2, 3, 4])
t.add(0, 2, 10)
print(t.query(1, 3), t.query(0, 3))  # 29 40

# Time Complexity: O(log N) - per range update and per range query
# Space Complexity: O(N) - sums and notes
```

```javascript
// Approach: Postponed notes
class LazyTree {
    constructor(nums) {
        this.n = nums.length;
        this.sum = Array(4 * this.n).fill(0);
        this.note = Array(4 * this.n).fill(0);
        nums.forEach((value, i) => this.add(i, i, value));
    }

    #apply(i, lo, hi, value) {
        this.sum[i] += value * (hi - lo + 1);
        this.note[i] += value;                     // the children do not know yet
    }

    #push(i, lo, mid, hi) {
        this.#apply(2 * i, lo, mid, this.note[i]);
        this.#apply(2 * i + 1, mid + 1, hi, this.note[i]);
        this.note[i] = 0;
    }

    add(l, r, value, i = 1, lo = 0, hi = this.n - 1) {
        if (r < lo || hi < l) return;
        if (l <= lo && hi <= r) {
            this.#apply(i, lo, hi, value);
            return;
        }
        const mid = (lo + hi) >> 1;
        this.#push(i, lo, mid, hi);
        this.add(l, r, value, 2 * i, lo, mid);
        this.add(l, r, value, 2 * i + 1, mid + 1, hi);
        this.sum[i] = this.sum[2 * i] + this.sum[2 * i + 1];
    }

    query(l, r, i = 1, lo = 0, hi = this.n - 1) {
        if (r < lo || hi < l) return 0;
        if (l <= lo && hi <= r) return this.sum[i];
        const mid = (lo + hi) >> 1;
        this.#push(i, lo, mid, hi);
        return this.query(l, r, 2 * i, lo, mid) + this.query(l, r, 2 * i + 1, mid + 1, hi);
    }
}

const t = new LazyTree([1, 2, 3, 4]);
t.add(0, 2, 10);
console.log(t.query(1, 3), t.query(0, 3));  // 29 40

// Time Complexity: O(log N) - per range update and per range query
// Space Complexity: O(N) - sums and notes
```

> **Interactive animation:** `all-t29-lazy` with `code 29-q3`

<a id="unit-14"></a>

## Unit 14 — Data Structures · Set Partition & Design

Tracking groups, and combining simple structures into caches, versioned arrays and feeds.

<a id="30-union-find"></a>

## 30. Union-Find

### Theory

- **Find** `almost O(1)` <!-- great -->
- **Union** `almost O(1)` <!-- great -->
- **Undo a union** `not supported` <!-- bad -->
- **Space** `O(N)` <!-- good -->

**Union-Find**, also called disjoint set union (DSU), tracks a collection of separate groups. It answers "are these two in the same group?" and "merge these two groups", both in almost constant time.

1. **Every group is a tree.** Each element points to a parent, and the root is the name of the group.
2. **`find(x)`** follows parents to the root. Two elements are together exactly when their roots are equal.
3. **`union(a, b)`** makes one root point to the other.
4. **Without care the trees become long.** Two improvements keep them flat:
5. **Union by size (or rank)**: attach the smaller tree under the larger one.
6. **Path compression**: during `find`, let every visited node point closer to the root.

> **Interactive animation:** `all-t30-union`

<a id="30-union-find-how-fast-is-almost-constant"></a>

#### How fast is "almost constant"?

1. With both improvements, `M` operations cost `O(M * α(N))`. The function `α` is the inverse Ackermann function.
2. `α(N)` is at most 4 for any number that fits in the universe. Treat it as a constant.
3. With only one of the two improvements, the cost is `O(log N)` amortized, which is still fine in practice.

> **Interactive animation:** `all-t30-compress`

```python
class DSU:
    def __init__(self, n):
        self.parent, self.size, self.groups = list(range(n)), [1] * n, n

    def find(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]    # skip one level
            x = self.parent[x]
        return x

    def union(self, a, b):
        a, b = self.find(a), self.find(b)
        if a == b:
            return False                    # already together
        if self.size[a] < self.size[b]:
            a, b = b, a
        self.parent[b] = a                  # smaller under larger
        self.size[a] += self.size[b]
        self.groups -= 1
        return True

d = DSU(5)
print(d.union(0, 1), d.union(1, 2), d.union(0, 2))  # True True False
print(d.find(0) == d.find(2), d.find(0) == d.find(4), d.groups)  # True False 3
```

```javascript
class DSU {
    constructor(n) {
        this.parent = Array.from({ length: n }, (_, i) => i);
        this.size = Array(n).fill(1);
        this.groups = n;
    }

    find(x) {
        while (this.parent[x] !== x) {
            this.parent[x] = this.parent[this.parent[x]];   // skip one level
            x = this.parent[x];
        }
        return x;
    }

    union(a, b) {
        a = this.find(a);
        b = this.find(b);
        if (a === b) return false;          // already together
        if (this.size[a] < this.size[b]) [a, b] = [b, a];
        this.parent[b] = a;                 // smaller under larger
        this.size[a] += this.size[b];
        this.groups--;
        return true;
    }
}

const d = new DSU(5);
console.log(d.union(0, 1), d.union(1, 2), d.union(0, 2));  // true true false
console.log(d.find(0) === d.find(2), d.find(0) === d.find(4), d.groups);  // true false 3
```

> **Interactive animation:** `code 30-c1`

> **Analogy** 🏛️
>
> **Picture it — clubs that merge**
>
> Every member knows someone closer to the president. To check whether two people are in the same club, ask both for their president. When clubs merge, one president reports to the other. After asking once, you write down the president's name directly, so the next question is quick.

<a id="30-union-find-union-find-or-graph-traversal"></a>

#### Union-Find or graph traversal?

1. **Connections arrive one at a time** and you ask in between: Union-Find.
2. **The graph is complete and fixed**: DFS or BFS is just as good.
3. **You need the path**, not only yes or no: traversal, because Union-Find does not store it.
4. **Edges are removed**: process the events backward, so removals become unions.

- **Strength — Tiny code and near-constant time.** Two arrays and two short functions.
- **Weakness — Merges only.** It cannot split a group or list its members without extra work.

> **Warning**
>
> Compare roots, not parents. `parent[a] == parent[b]` may be false although both are in the same group.

> **Interview**
>
> Name both improvements and explain each in one sentence. It is the most common follow-up question.

### Questions

1. Number of connected groups

Given `n` cities and roads between them, return the number of connected provinces.

```text
n = 5, roads [0,1], [1,2], [3,4]   ->  2
```

<a id="30-union-find-q1-union-every-road"></a>

#### Union every road **T(E * α(N)), S(N)**

Start with `n` groups. Each road that joins two different groups lowers the count by one; a road inside a group changes nothing.

```python
# Approach: Union every road
# Helpers from Theory above: DSU
def count_groups(n, roads):
    d = DSU(n)
    for a, b in roads:
        d.union(a, b)
    return d.groups

print(count_groups(5, [[0, 1], [1, 2], [3, 4]]), count_groups(3, []))  # 2 3

# Time Complexity: O(E * α(N)) - one union per road
# Space Complexity: O(N) - parents and sizes
```

```javascript
// Approach: Union every road
// Helpers from Theory above: DSU
function countGroups(n, roads) {
    const d = new DSU(n);
    for (const [a, b] of roads) d.union(a, b);
    return d.groups;
}

console.log(countGroups(5, [[0, 1], [1, 2], [3, 4]]), countGroups(3, []));  // 2 3

// Time Complexity: O(E * α(N)) - one union per road
// Space Complexity: O(N) - parents and sizes
```

> **Interactive animation:** `all-t30-groups` with `code 30-q1`

2. Find the redundant connection

A tree with `n` vertices got one extra edge. Return the edge that can be removed. If several qualify, return the last one in the input.

```text
[1,2], [1,3], [2,3]  ->  [2,3]
```

<a id="30-union-find-q2-first-edge-that-closes-a-cycle"></a>

#### First edge that closes a cycle **T(E * α(N)), S(N)**

Add the edges one by one. An edge whose two ends are already in the same group creates a cycle, and in a tree plus one edge that happens exactly once.

```python
# Approach: First edge that closes a cycle
# Helpers from Theory above: DSU
def redundant(edges):
    d = DSU(len(edges) + 1)
    for a, b in edges:
        if not d.union(a, b):
            return [a, b]               # both ends were already connected

print(redundant([[1, 2], [1, 3], [2, 3]]))  # [2, 3]
print(redundant([[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]]))  # [1, 4]

# Time Complexity: O(E * α(N)) - one union per edge
# Space Complexity: O(N) - parents and sizes
```

```javascript
// Approach: First edge that closes a cycle
// Helpers from Theory above: DSU
function redundant(edges) {
    const d = new DSU(edges.length + 1);
    return edges.find(([a, b]) => !d.union(a, b));      // both ends were already connected
}

console.log(redundant([[1, 2], [1, 3], [2, 3]]));  // [ 2, 3 ]
console.log(redundant([[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]]));  // [ 1, 4 ]

// Time Complexity: O(E * α(N)) - one union per edge
// Space Complexity: O(N) - parents and sizes
```

> **Interactive animation:** `all-t30-redundant` with `code 30-q2`

3. Merge accounts of the same person

Each account is a name followed by e-mail addresses. Two accounts belong to the same person if they share an address. Merge them and sort the addresses.

```text
[Ann, a@x, b@x], [Ann, b@x, c@x], [Bob, d@x]
-> [Ann, a@x, b@x, c@x], [Bob, d@x]
```

<a id="30-union-find-q3-union-accounts-through-shared-addresses"></a>

#### Union accounts through shared addresses **T(K log K), S(K)**

Do not compare accounts with each other. Remember the first owner of each address in a map; when an address appears again, union the two accounts. Afterwards collect all addresses under the root of their owner. **Tip:** names prove nothing, because different people can share a name.

```python
# Approach: Union accounts through shared addresses
# Helpers from Theory above: DSU
from collections import defaultdict

def merge_accounts(accounts):
    d, owner = DSU(len(accounts)), {}
    for i, (_, *emails) in enumerate(accounts):
        for email in emails:
            d.union(i, owner.setdefault(email, i))
    groups = defaultdict(list)
    for email, i in owner.items():
        groups[d.find(i)].append(email)
    return [[accounts[i][0], *sorted(emails)] for i, emails in groups.items()]

print(merge_accounts([["Ann", "a@x", "b@x"], ["Ann", "b@x", "c@x"], ["Bob", "d@x"]]))  # [['Ann', 'a@x', 'b@x', 'c@x'], ['Bob', 'd@x']]

# Time Complexity: O(K log K) - K addresses in total, sorted at the end
# Space Complexity: O(K) - the map and the groups
```

```javascript
// Approach: Union accounts through shared addresses
// Helpers from Theory above: DSU
function mergeAccounts(accounts) {
    const d = new DSU(accounts.length), owner = new Map();
    accounts.forEach(([, ...emails], i) => {
        for (const email of emails) {
            if (!owner.has(email)) owner.set(email, i);
            d.union(i, owner.get(email));
        }
    });
    const groups = new Map();
    for (const [email, i] of owner) {
        const root = d.find(i);
        groups.set(root, [...(groups.get(root) ?? []), email]);
    }
    return [...groups].map(([i, emails]) => [accounts[i][0], ...emails.sort()]);
}

console.log(mergeAccounts([["Ann", "a@x", "b@x"], ["Ann", "b@x", "c@x"], ["Bob", "d@x"]]));  // [ [ 'Ann', 'a@x', 'b@x', 'c@x' ], [ 'Bob', 'd@x' ] ]

// Time Complexity: O(K log K) - K addresses in total, sorted at the end
// Space Complexity: O(K) - the map and the groups
```

> **Interactive animation:** `all-t30-accounts` with `code 30-q3`

<a id="31-lru-lfu-caches"></a>

## 31. LRU & LFU Caches

### Theory

- **Get** `O(1)` <!-- great -->
- **Put** `O(1)` <!-- great -->
- **Evict** `O(1)` <!-- great -->
- **Space** `O(capacity)` <!-- good -->

A cache keeps a limited number of items close at hand. When it is full, something must leave. The **eviction policy** decides what.

1. **LRU, least recently used**: remove the item that has not been touched for the longest time. It assumes that recent items are needed again soon.
2. **LFU, least frequently used**: remove the item with the fewest uses. When there is a tie, remove the least recently used of those.
3. **Both can work in `O(1)`** by combining two simple structures: a hash map to find an item and linked lists to keep the order.

> **Interactive animation:** `all-t31-lru`

<a id="31-lru-lfu-caches-why-one-structure-is-not-enough"></a>

#### Why one structure is not enough

1. A **hash map** finds a key instantly but knows no order.
2. A **linked list** keeps the order and moves a node in `O(1)`, but finding a node takes `O(N)`.
3. Together, the map stores `key -> node`, so you jump straight to the node and then move it.

```text
map   { A: node, B: node, C: node }
                |
list  head <-> [C] <-> [A] <-> [B] <-> tail
      most recent               least recent, evicted next
```

> **Analogy** 👕
>
> **Picture it — a small wardrobe**
>
> With LRU you always hang what you wore on the left and throw out the item at the far right. With LFU you count how often each item was worn and throw out the one with the lowest count, even if you wore it yesterday.

<a id="31-lru-lfu-caches-which-policy-fits"></a>

#### Which policy fits?

1. **LRU** suits most workloads: browser tabs, database pages, session data.
2. **LFU** suits stable favourites, such as popular videos. Its weakness is old fame: an item used a lot last month stays for a long time.
3. A **full scan** of the data ruins LRU, because every item is touched once and pushes out the useful ones.

- **Strength — Constant time for everything.** Every operation is a look-up plus a few link changes.
- **Weakness — Extra memory.** Each item needs a map entry and two links.

> **Warning**
>
> Updating an existing key also counts as a use. And do not evict when `put` only overwrites a value.

> **Tip**
>
> Python's `OrderedDict` with `move_to_end`, and a JavaScript `Map` with delete and set again, give a short LRU. Know the version with a linked list as well, because it is usually what you are asked to write.

> **Interview**
>
> Start by saying which operations must be `O(1)`. Then show that the map gives the find and the list gives the order.

> **Interactive animation:** `all-t31-policies`

### Questions

1. LRU cache

Implement `get(key)` and `put(key, value)` with a fixed capacity.

```text
capacity 2: put 1, put 2, get 1, put 3   ->  2 is evicted, 1 and 3 remain
```

<a id="31-lru-lfu-caches-q1-hash-map-and-doubly-linked-list"></a>

#### 1. Hash map and doubly linked list **T(1), S(C)**

Newest at the front, oldest at the back. Every use unlinks the node and inserts it at the front. When the size is too large, the node before the tail sentinel is the victim. **Tip:** the node must store its key, otherwise you cannot delete it from the map.

```python
# Approach: Hash map and doubly linked list
class Node:
    def __init__(self, key=None, value=None):
        self.key, self.value, self.prev, self.next = key, value, None, None

class LRUCache:
    def __init__(self, capacity):
        self.capacity, self.nodes = capacity, {}
        self.head, self.tail = Node(), Node()
        self.head.next, self.tail.prev = self.tail, self.head

    def _unlink(self, node):
        node.prev.next, node.next.prev = node.next, node.prev

    def _to_front(self, node):
        after = self.head.next
        node.prev, node.next = self.head, after
        self.head.next = after.prev = node

    def get(self, key):
        if key not in self.nodes:
            return -1
        node = self.nodes[key]
        self._unlink(node)
        self._to_front(node)             # used just now
        return node.value

    def put(self, key, value):
        if key in self.nodes:
            self._unlink(self.nodes[key])
        self.nodes[key] = Node(key, value)
        self._to_front(self.nodes[key])
        if len(self.nodes) > self.capacity:
            oldest = self.tail.prev
            self._unlink(oldest)
            del self.nodes[oldest.key]

c = LRUCache(2)
c.put(1, 10)
c.put(2, 20)
first = c.get(1)
c.put(3, 30)                             # evicts 2
print(first, c.get(2), c.get(1), c.get(3))  # 10 -1 10 30

# Time Complexity: O(1) - per operation
# Space Complexity: O(C) - C is the capacity
```

```javascript
// Approach: Hash map and doubly linked list
class Node {
    constructor(key = null, value = null) {
        Object.assign(this, { key, value, prev: null, next: null });
    }
}

class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.nodes = new Map();
        this.head = new Node();
        this.tail = new Node();
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }

    #unlink(node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    #toFront(node) {
        const after = this.head.next;
        node.prev = this.head;
        node.next = after;
        this.head.next = after.prev = node;
    }

    get(key) {
        const node = this.nodes.get(key);
        if (!node) return -1;
        this.#unlink(node);
        this.#toFront(node);             // used just now
        return node.value;
    }

    put(key, value) {
        if (this.nodes.has(key)) this.#unlink(this.nodes.get(key));
        const node = new Node(key, value);
        this.nodes.set(key, node);
        this.#toFront(node);
        if (this.nodes.size > this.capacity) {
            const oldest = this.tail.prev;
            this.#unlink(oldest);
            this.nodes.delete(oldest.key);
        }
    }
}

const c = new LRUCache(2);
c.put(1, 10);
c.put(2, 20);
const first = c.get(1);
c.put(3, 30);                            // evicts 2
console.log(first, c.get(2), c.get(1), c.get(3));  // 10 -1 10 30

// Time Complexity: O(1) - per operation
// Space Complexity: O(C) - C is the capacity
```

<a id="31-lru-lfu-caches-q1-ordered-map-from-the-language"></a>

#### 2. Ordered map from the language **T(1), S(C)**

Both languages have a map that remembers order. Removing a key and adding it again moves it to the end, so the first key is always the oldest.

```python
# Approach: Ordered map from the language
from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity):
        self.capacity, self.items = capacity, OrderedDict()

    def get(self, key):
        if key not in self.items:
            return -1
        self.items.move_to_end(key)
        return self.items[key]

    def put(self, key, value):
        self.items[key] = value
        self.items.move_to_end(key)
        if len(self.items) > self.capacity:
            self.items.popitem(last=False)       # the oldest entry

c = LRUCache(2)
c.put(1, 10)
c.put(2, 20)
first = c.get(1)
c.put(3, 30)
print(first, c.get(2), c.get(1), c.get(3))  # 10 -1 10 30

# Time Complexity: O(1) - per operation
# Space Complexity: O(C) - C is the capacity
```

```javascript
// Approach: Ordered map from the language
class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.items = new Map();
    }

    get(key) {
        if (!this.items.has(key)) return -1;
        const value = this.items.get(key);
        this.items.delete(key);
        this.items.set(key, value);              // now the newest entry
        return value;
    }

    put(key, value) {
        this.items.delete(key);
        this.items.set(key, value);
        if (this.items.size > this.capacity) {
            this.items.delete(this.items.keys().next().value);   // the oldest entry
        }
    }
}

const c = new LRUCache(2);
c.put(1, 10);
c.put(2, 20);
const first = c.get(1);
c.put(3, 30);
console.log(first, c.get(2), c.get(1), c.get(3));  // 10 -1 10 30

// Time Complexity: O(1) - per operation
// Space Complexity: O(C) - C is the capacity
```

> **Interactive animation:** `all-t31-lru-ops` with `code 31-q1`

2. LFU cache

Evict the key with the fewest uses. Break ties by evicting the least recently used of them. All operations must be `O(1)`.

```text
capacity 2: put 1, put 2, get 1, put 3   ->  2 is evicted (used once, 1 was used twice)
```

<a id="31-lru-lfu-caches-q2-one-ordered-bucket-per-frequency"></a>

#### One ordered bucket per frequency **T(1), S(C)**

Keep `key -> (value, count)` and, for each count, an ordered set of keys. Using a key moves it from bucket `f` to the end of bucket `f + 1`. The victim is the first key in the lowest bucket. **Why the minimum is easy:** it rises by one only when its bucket becomes empty through a use, and a new key resets it to 1.

```python
# Approach: One ordered bucket per frequency
from collections import OrderedDict, defaultdict

class LFUCache:
    def __init__(self, capacity):
        self.capacity, self.low = capacity, 0
        self.data = {}                                # key -> [value, count]
        self.buckets = defaultdict(OrderedDict)       # count -> keys, oldest first

    def _use(self, key):
        count = self.data[key][1]
        del self.buckets[count][key]
        if count == self.low and not self.buckets[count]:
            self.low += 1                             # the key itself moved up by one
        self.data[key][1] += 1
        self.buckets[count + 1][key] = True

    def get(self, key):
        if key not in self.data:
            return -1
        self._use(key)
        return self.data[key][0]

    def put(self, key, value):
        if key in self.data:
            self.data[key][0] = value
            self._use(key)
            return
        if len(self.data) == self.capacity:
            victim, _ = self.buckets[self.low].popitem(last=False)
            del self.data[victim]
        self.data[key] = [value, 1]
        self.buckets[1][key] = True
        self.low = 1

c = LFUCache(2)
c.put(1, 10)
c.put(2, 20)
first = c.get(1)
c.put(3, 30)                                          # evicts 2
print(first, c.get(2), c.get(3))  # 10 -1 30
c.put(4, 40)                                          # 1 and 3 tie, 1 is older
print(c.get(1), c.get(3), c.get(4))  # -1 30 40

# Time Complexity: O(1) - per operation
# Space Complexity: O(C) - C is the capacity
```

```javascript
// Approach: One ordered bucket per frequency
class LFUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.low = 0;
        this.data = new Map();                        // key -> [value, count]
        this.buckets = new Map();                     // count -> Set of keys, oldest first
    }

    #addTo(count, key) {
        if (!this.buckets.has(count)) this.buckets.set(count, new Set());
        this.buckets.get(count).add(key);
    }

    #use(key) {
        const entry = this.data.get(key);
        const bucket = this.buckets.get(entry[1]);
        bucket.delete(key);
        if (entry[1] === this.low && !bucket.size) this.low++;   // the key itself moved up
        entry[1]++;
        this.#addTo(entry[1], key);
    }

    get(key) {
        if (!this.data.has(key)) return -1;
        this.#use(key);
        return this.data.get(key)[0];
    }

    put(key, value) {
        if (this.data.has(key)) {
            this.data.get(key)[0] = value;
            this.#use(key);
            return;
        }
        if (this.data.size === this.capacity) {
            const bucket = this.buckets.get(this.low);
            const victim = bucket.values().next().value;
            bucket.delete(victim);
            this.data.delete(victim);
        }
        this.data.set(key, [value, 1]);
        this.#addTo(1, key);
        this.low = 1;
    }
}

const c = new LFUCache(2);
c.put(1, 10);
c.put(2, 20);
const first = c.get(1);
c.put(3, 30);                                         // evicts 2
console.log(first, c.get(2), c.get(3));  // 10 -1 30
c.put(4, 40);                                         // 1 and 3 tie, 1 is older
console.log(c.get(1), c.get(3), c.get(4));  // -1 30 40

// Time Complexity: O(1) - per operation
// Space Complexity: O(C) - C is the capacity
```

> **Interactive animation:** `all-t31-lfu` with `code 31-q2`

3. Compare hit rates of LRU and LFU

Replay a sequence of requests and count the hits. Which policy wins depends on the pattern.

```text
A stable favourite with noise:  A A A B C A D E A F G A    capacity 2
```

<a id="31-lru-lfu-caches-q3-simulate-both"></a>

#### Simulate both **T(N * C), S(C)**

Simulation settles arguments about caches faster than theory. LFU holds on to the favourite `A`, while LRU loses it whenever two other keys arrive in between.

```python
# Approach: Simulate both
def hits(requests, capacity, policy):
    cache, count = {}, 0                      # key -> (uses, last time)
    for time, key in enumerate(requests):
        if key in cache:
            count += 1
        elif len(cache) == capacity:
            rank = (lambda k: cache[k][1]) if policy == "LRU" else (lambda k: cache[k])
            del cache[min(cache, key=rank)]
        cache[key] = (cache.get(key, (0, 0))[0] + 1, time)
    return count

favourite = "AAABCADEAFGA"
print(hits(favourite, 2, "LRU"), hits(favourite, 2, "LFU"))  # 2 5
changing = "AAABBCBCBC"                       # the old favourite A blocks a place
print(hits(changing, 2, "LRU"), hits(changing, 2, "LFU"))  # 7 3

# Time Complexity: O(N * C) - a simple scan of at most C entries per request
# Space Complexity: O(C) - the cached keys
```

```javascript
// Approach: Simulate both
function hits(requests, capacity, policy) {
    const cache = new Map();                  // key -> [uses, last time]
    let count = 0;
    [...requests].forEach((key, time) => {
        if (cache.has(key)) {
            count++;
        } else if (cache.size === capacity) {
            const victim = [...cache].reduce((worst, entry) => {
                const [a, b] = [entry[1], worst[1]];
                const byTime = a[1] - b[1];
                return (policy === "LRU" ? byTime : a[0] - b[0] || byTime) < 0 ? entry : worst;
            });
            cache.delete(victim[0]);
        }
        cache.set(key, [(cache.get(key)?.[0] ?? 0) + 1, time]);
    });
    return count;
}

const favourite = "AAABCADEAFGA";
console.log(hits(favourite, 2, "LRU"), hits(favourite, 2, "LFU"));  // 2 5
const changing = "AAABBCBCBC";                // the old favourite A blocks a place
console.log(hits(changing, 2, "LRU"), hits(changing, 2, "LFU"));  // 7 3

// Time Complexity: O(N * C) - a simple scan of at most C entries per request
// Space Complexity: O(C) - the cached keys
```

> **Interactive animation:** `all-t31-compare` with `code 31-q3`

<a id="32-snapshot-array-iterators-feed-design"></a>

## 32. Snapshot Array, Iterators & Feed Design

### Theory

- **Snapshot read** `O(log S)` <!-- great -->
- **Iterator next** `O(1) amortized` <!-- great -->
- **Feed of 10** `O(F + 10 log F)` <!-- good -->

Design questions rarely need a new structure. They ask you to **combine** simple ones so that every required operation is fast. This topic shows three typical combinations: versioned data, lazy iteration and merging feeds.

1. **List the operations and their required cost.** This list decides the design.
2. **Give each operation the structure that makes it cheap**: hash map for look-up, linked list or array for order, heap for "best first", binary search for "latest before time t".
3. **Keep the structures in sync.** Every write must update all of them.
4. **Store changes, not copies.** History becomes cheap when you only record what is new.

> **Interactive animation:** `all-t32-combine`

<a id="32-snapshot-array-iterators-feed-design-iterators"></a>

#### Iterators

1. An iterator hands out one element at a time and remembers where it stopped.
2. It turns a recursive traversal into something you can **pause**: the call stack becomes a field of the object.
3. The caller can stop early, and nothing is computed for the rest.

> **Interactive animation:** `all-t32-more-iterator`

```python
def countdown(n):           # a generator pauses at every yield
    while n > 0:
        yield n
        n -= 1

it = countdown(3)
print(next(it), next(it), list(it))  # 3 2 [1]
```

```javascript
function* countdown(n) {    // a generator pauses at every yield
    while (n > 0) yield n--;
}

const it = countdown(3);
console.log(it.next().value, it.next().value, [...it]);  // 3 2 [ 1 ]
```

> **Analogy** 🍳
>
> **Picture it — a kitchen with stations**
>
> No single station makes the whole dish. The shelf with labels finds ingredients (hash map), the ticket rail keeps the order (list), and the chef's board shows the most urgent dish (heap). A good design gives each job to the right station.

<a id="32-snapshot-array-iterators-feed-design-a-recipe-for-design-questions"></a>

#### A recipe for design questions

1. Write the method names with their target costs.
2. Start with the simplest design that is correct, and find the slow method.
3. Add **one** structure that fixes it, then check that the other methods still keep it up to date.
4. Walk through one example by hand, including an overwrite and a delete.

- **Strength — Reusable building blocks.** Map plus list, map plus heap, and array plus binary search cover most questions.
- **Weakness — Two copies of the truth.** If one structure is updated and the other is not, the errors show up much later.

> **Warning**
>
> Do not store full copies for versions. A snapshot of a million cells taken a thousand times is a billion cells.

> **Interview**
>
> State the trade-off you chose, for example "writing is instant and reading a feed does the merge". Interviewers care more about the reason than about the choice.

### Questions

1. Snapshot array

Support `set(index, value)`, `snap()`, which returns a snapshot number, and `get(index, snap_id)`, which returns the value at that snapshot.

```text
set(0, 5), snap() -> 0, set(0, 6), get(0, 0) -> 5
```

<a id="32-snapshot-array-iterators-feed-design-q1-history-per-index-and-binary-search"></a>

#### History per index and binary search **T(log S), S(N + W)**

Do not copy the array. Every index keeps a list of `(snapshot, value)` changes, which is sorted because time only moves forward. A read looks for the last change at or before the wanted snapshot: an upper bound search.

```python
# Approach: History per index and binary search
from bisect import bisect_right

class SnapshotArray:
    def __init__(self, length):
        self.history = [[(0, 0)] for _ in range(length)]     # (snapshot, value)
        self.current = 0

    def set(self, index, value):
        changes = self.history[index]
        if changes[-1][0] == self.current:
            changes[-1] = (self.current, value)              # same snapshot: overwrite
        else:
            changes.append((self.current, value))

    def snap(self):
        self.current += 1
        return self.current - 1

    def get(self, index, snap_id):
        changes = self.history[index]
        i = bisect_right(changes, snap_id, key=lambda change: change[0])
        return changes[i - 1][1]

a = SnapshotArray(3)
a.set(0, 5)
first = a.snap()
a.set(0, 6)
a.snap()
a.snap()
print(first, a.get(0, 0), a.get(0, 2), a.get(1, 0))  # 0 5 6 0

# Time Complexity: O(log S) - for get; set and snap are O(1)
# Space Complexity: O(N + W) - W is the number of writes
```

```javascript
// Approach: History per index and binary search
class SnapshotArray {
    constructor(length) {
        this.history = Array.from({ length }, () => [[0, 0]]);   // [snapshot, value]
        this.current = 0;
    }

    set(index, value) {
        const changes = this.history[index];
        if (changes.at(-1)[0] === this.current) changes.at(-1)[1] = value;   // overwrite
        else changes.push([this.current, value]);
    }

    snap() {
        return this.current++;
    }

    get(index, snapId) {
        const changes = this.history[index];
        let lo = 0, hi = changes.length;                     // first change after snapId
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (changes[mid][0] <= snapId) lo = mid + 1;
            else hi = mid;
        }
        return changes[lo - 1][1];
    }
}

const a = new SnapshotArray(3);
a.set(0, 5);
const first = a.snap();
a.set(0, 6);
a.snap();
a.snap();
console.log(first, a.get(0, 0), a.get(0, 2), a.get(1, 0));  // 0 5 6 0

// Time Complexity: O(log S) - for get; set and snap are O(1)
// Space Complexity: O(N + W) - W is the number of writes
```

> **Interactive animation:** `all-t32-snapshot` with `code 32-q1`

2. Iterator over a binary search tree

`next()` returns the values in ascending order, and `has_next()` tells whether any are left. Use only `O(H)` memory.

```text
[7, 3, 15, null, null, 9, 20]  ->  3, 7, 9, 15, 20
```

<a id="32-snapshot-array-iterators-feed-design-q2-controlled-inorder-stack"></a>

#### Controlled inorder stack **T(1) amortized, S(H)**

Copying all values first would take `O(N)` memory. Instead keep the stack of an inorder walk: the path of nodes whose turn is still to come. `next()` pops one node and then slides down the left side of its right child.

```python
# Approach: Controlled inorder stack
# Helpers from topic 9: build_tree
class BSTIterator:
    def __init__(self, root):
        self.stack = []
        self._slide(root)

    def _slide(self, node):              # push the whole left side
        while node:
            self.stack.append(node)
            node = node.left

    def next(self):
        node = self.stack.pop()
        self._slide(node.right)
        return node.val

    def has_next(self):
        return bool(self.stack)

it = BSTIterator(build_tree([7, 3, 15, None, None, 9, 20]))
print(it.next(), it.next(), it.has_next())  # 3 7 True
print(it.next(), it.next(), it.next(), it.has_next())  # 9 15 20 False

# Time Complexity: O(1) amortized - each node is pushed and popped once over all calls
# Space Complexity: O(H) - one path
```

```javascript
// Approach: Controlled inorder stack
// Helpers from topic 9: buildTree
class BSTIterator {
    constructor(root) {
        this.stack = [];
        this.#slide(root);
    }

    #slide(node) {                       // push the whole left side
        for (; node; node = node.left) this.stack.push(node);
    }

    next() {
        const node = this.stack.pop();
        this.#slide(node.right);
        return node.val;
    }

    hasNext() {
        return this.stack.length > 0;
    }
}

const it = new BSTIterator(buildTree([7, 3, 15, null, null, 9, 20]));
console.log(it.next(), it.next(), it.hasNext());  // 3 7 true
console.log(it.next(), it.next(), it.next(), it.hasNext());  // 9 15 20 false

// Time Complexity: O(1) amortized - each node is pushed and popped once over all calls
// Space Complexity: O(H) - one path
```

> **Interactive animation:** `all-t32-iterator` with `code 32-q2`

3. Design a small Twitter

Support `post(user, tweet)`, `follow(a, b)`, `unfollow(a, b)` and `feed(user)`, which returns the 10 newest tweets by the user and the people they follow.

<a id="32-snapshot-array-iterators-feed-design-q3-merge-the-newest-tweets-with-a-heap"></a>

#### Merge the newest tweets with a heap **T(F + 10 log F), S(U + T)**

Each user's tweets are already sorted by time, so the feed is "merge K sorted lists, take the first 10" (topic 26). Put the newest tweet of every followed user in a heap. Take the newest, then add the next older tweet of the same user. **Trade-off:** posting is instant and reading does the work. Systems with many more reads do the opposite and write into every follower's feed.

```python
# Approach: Merge the newest tweets with a heap
from collections import defaultdict

class Twitter:
    def __init__(self):
        self.time = 0
        self.tweets = defaultdict(list)        # user -> [(time, tweet)], oldest first
        self.following = defaultdict(set)

    def post(self, user, tweet):
        self.time += 1
        self.tweets[user].append((self.time, tweet))

    def follow(self, a, b):
        self.following[a].add(b)

    def unfollow(self, a, b):
        self.following[a].discard(b)

    def feed(self, user):
        heap = []
        for u in self.following[user] | {user}:
            if self.tweets[u]:
                i = len(self.tweets[u]) - 1
                time, tweet = self.tweets[u][i]
                heap.append((-time, tweet, u, i))        # negative: newest first
        heapq.heapify(heap)
        out = []
        while heap and len(out) < 10:
            _, tweet, u, i = heapq.heappop(heap)
            out.append(tweet)
            if i > 0:
                time, older = self.tweets[u][i - 1]
                heapq.heappush(heap, (-time, older, u, i - 1))
        return out

t = Twitter()
t.post("ann", "a1")
t.post("bob", "b1")
t.post("ann", "a2")
t.follow("ann", "bob")
print(t.feed("ann"), t.feed("bob"))  # ['a2', 'b1', 'a1'] ['b1']
t.unfollow("ann", "bob")
print(t.feed("ann"))  # ['a2', 'a1']

# Time Complexity: O(F + 10 log F) - F followed users; the other operations are O(1)
# Space Complexity: O(U + T) - users, follow links and tweets
```

```javascript
// Approach: Merge the newest tweets with a heap
// Helpers from topic 26: Heap
class Twitter {
    constructor() {
        this.time = 0;
        this.tweets = new Map();               // user -> [[time, tweet]], oldest first
        this.following = new Map();
    }

    #entry(map, key, make) {
        if (!map.has(key)) map.set(key, make());
        return map.get(key);
    }

    post(user, tweet) {
        this.#entry(this.tweets, user, () => []).push([++this.time, tweet]);
    }

    follow(a, b) {
        this.#entry(this.following, a, () => new Set()).add(b);
    }

    unfollow(a, b) {
        this.following.get(a)?.delete(b);
    }

    feed(user) {
        const users = new Set([user, ...(this.following.get(user) ?? [])]);
        const lists = [...users].map((u) => this.tweets.get(u) ?? []).filter((l) => l.length);
        const heap = new Heap(lists.map((l) => [l, l.length - 1]), ([l, i], [m, j]) => l[i][0] > m[j][0]);
        const out = [];
        while (heap.size && out.length < 10) {
            const [tweets, i] = heap.pop();
            out.push(tweets[i][1]);
            if (i > 0) heap.push([tweets, i - 1]);
        }
        return out;
    }
}

const t = new Twitter();
t.post("ann", "a1");
t.post("bob", "b1");
t.post("ann", "a2");
t.follow("ann", "bob");
console.log(t.feed("ann"), t.feed("bob"));  // [ 'a2', 'b1', 'a1' ] [ 'b1' ]
t.unfollow("ann", "bob");
console.log(t.feed("ann"));  // [ 'a2', 'a1' ]

// Time Complexity: O(F + 10 log F) - F followed users; the other operations are O(1)
// Space Complexity: O(U + T) - users, follow links and tweets
```

> **Interactive animation:** `all-t32-feed` with `code 32-q3`

<a id="unit-15"></a>

## Unit 15 — Algorithms · Maths & Bits

The number tools behind hashing, counting problems and compact state.

<a id="33-recurrences-master-theorem-memory"></a>

## 33. Recurrences, Master Theorem & Memory

### Theory

- **Merge sort** `O(N log N)` <!-- good -->
- **Binary search** `O(log N)` <!-- great -->
- **Balanced depth** `O(log N)` <!-- great -->
- **Linear depth** `O(N)` <!-- bad -->

A **recurrence** describes the cost of a recursive function by the cost of its smaller calls. Merge sort makes two calls on half of the input and merges in linear time, so `T(N) = 2T(N / 2) + O(N)`. This topic shows how to turn such a line into a Big-O, and what the calls cost in memory.

1. **Read the code**: how many calls, how much smaller, and how much work besides the calls.
2. **Draw the recursion tree.** The total cost is the sum over all levels.
3. **Three outcomes**: the work is equal on every level, is largest at the leaves, or is largest at the root.

> **Interactive animation:** `all-t33-tree`

<a id="33-recurrences-master-theorem-memory-the-master-theorem"></a>

#### The Master Theorem

1. It applies to `T(N) = a * T(N / b) + O(N^d)`: `a` calls, each `b` times smaller, plus `N^d` extra work.
2. Compare `d` with `log_b(a)`, the exponent of the number of leaves.
3. **`d < log_b(a)`**: the leaves win. `O(N^(log_b a))`.
4. **`d = log_b(a)`**: every level costs the same. `O(N^d * log N)`.
5. **`d > log_b(a)`**: the root wins. `O(N^d)`.

```text
Binary search    T(N) = 1T(N/2) + O(1)     log2 1 = 0 = d       O(log N)
Merge sort       T(N) = 2T(N/2) + O(N)     log2 2 = 1 = d       O(N log N)
Tree traversal   T(N) = 2T(N/2) + O(1)     log2 2 = 1 > 0       O(N)
Karatsuba        T(N) = 3T(N/2) + O(N)     log2 3 = 1.58 > 1    O(N^1.58)
Quickselect      T(N) = 1T(N/2) + O(N)     log2 1 = 0 < 1       O(N)
```

> **Interactive animation:** `all-t33-more-master`

<a id="33-recurrences-master-theorem-memory-when-the-size-shrinks-by-subtraction"></a>

#### When the size shrinks by subtraction

1. `T(N) = T(N - 1) + O(1)` is `O(N)`: factorial.
2. `T(N) = T(N - 1) + O(N)` is `O(N^2)`: quick sort in its worst case.
3. `T(N) = 2T(N - 1) + O(1)` is `O(2^N)`: subsets, Hanoi.
4. `T(N) = N * T(N - 1)` is `O(N!)`: permutations.

> **Interactive animation:** `all-t33-subtract`

<a id="33-recurrences-master-theorem-memory-memory-stack-and-heap"></a>

#### Memory: stack and heap

1. Each call gets a **stack frame** with its arguments, local variables and return address. Frames disappear when the call returns.
2. **Objects** such as lists and nodes live on the **heap**. A frame holds only a reference to them.
3. Stack space is the **maximum depth**, not the number of calls. Naive Fibonacci makes `O(2^N)` calls but is only `N` deep.
4. The stack is small: Python stops at about 1,000 frames by default, and Node.js at roughly 10,000. The heap is far larger.

> **Analogy** 🌲
>
> **Picture it — cutting wood**
>
> Splitting a log in half again and again: on each round you touch the whole pile once, and after `log N` rounds the pieces are done. That is merge sort. If you throw one half away each time, you handle `N + N/2 + N/4 + ...`, which is less than `2N`. That is quickselect.

> **Tip**
>
> The sum `N + N/2 + N/4 + ... < 2N` explains many surprising `O(N)` results: heap building, quickselect and dynamic arrays.

> **Warning**
>
> The Master Theorem needs equal parts. `T(N) = T(N/3) + T(2N/3) + O(N)` has unequal parts; draw the tree instead (it gives `O(N log N)`).

> **Interview**
>
> If you forget the theorem, draw three levels of the tree and write the work next to each. The pattern is visible immediately.

> **Interactive animation:** `all-t33-memory`

### Questions

1. Solve recurrences with the Master Theorem

Write a function that takes `a`, `b` and `d` and returns the complexity class.

<a id="33-recurrences-master-theorem-memory-q1-compare-the-exponents"></a>

#### Compare the exponents **T(1), S(1)**

Compare `log_b(a)` with `d`. **Tip:** compare the integers `a` and `b^d` instead of logarithms, so rounding errors cannot confuse the equal case.

```python
# Approach: Compare the exponents
from math import log

def master(a, b, d):
    if a == b ** d:
        return f"N^{d} log N"            # every level costs the same
    if a > b ** d:
        return f"N^{log(a, b):.2f}"      # the leaves win
    return f"N^{d}"                      # the root wins

print("|".join([master(1, 2, 0), master(2, 2, 1), master(3, 2, 1), master(1, 2, 1)]))  # N^0 log N|N^1 log N|N^1.58|N^1

# Time Complexity: O(1) - one comparison
# Space Complexity: O(1) - a few numbers
```

```javascript
// Approach: Compare the exponents
function master(a, b, d) {
    if (a === b ** d) return `N^${d} log N`;                                // every level equal
    if (a > b ** d) return `N^${(Math.log(a) / Math.log(b)).toFixed(2)}`;   // the leaves win
    return `N^${d}`;                                                        // the root wins
}

console.log([master(1, 2, 0), master(2, 2, 1), master(3, 2, 1), master(1, 2, 1)].join("|"));  // N^0 log N|N^1 log N|N^1.58|N^1

// Time Complexity: O(1) - one comparison
// Space Complexity: O(1) - a few numbers
```

> **Interactive animation:** `all-t33-master` with `code 33-q1`

2. Measure a recurrence

Count the work of `T(N) = 2T(N / 2) + N` and compare it with `N log2 N`. Do the same for one call instead of two.

<a id="33-recurrences-master-theorem-memory-q2-count-instead-of-guess"></a>

#### Count instead of guess **T(log N), S(log N)**

Let the function return its own cost. Doubling `N` and looking at the ratio tells you the growth: about 2 means linear, slightly more than 2 means `N log N`, and 4 means quadratic.

```python
# Approach: Count instead of guess
def cost(n, calls):
    return n + calls * cost(n // 2, calls) if n > 1 else 1

for_two = [cost(n, 2) for n in (8, 1024, 2048)]
print(for_two, 1024 * 10 + 1024)              # N log2 N plus N for the leaves  # [32, 11264, 24576] 11264
print([cost(n, 1) for n in (8, 1024, 2048)])  # always below 2N  # [15, 2047, 4095]

# Time Complexity: O(log N) - only one branch is evaluated, because both calls cost the same
# Space Complexity: O(log N) - the depth
```

```javascript
// Approach: Count instead of guess
const cost = (n, calls) => (n > 1 ? n + calls * cost(Math.floor(n / 2), calls) : 1);

const forTwo = [8, 1024, 2048].map((n) => cost(n, 2));
console.log(forTwo, 1024 * 10 + 1024);                   // N log2 N plus N for the leaves  // [ 32, 11264, 24576 ] 11264
console.log([8, 1024, 2048].map((n) => cost(n, 1)));     // always below 2N  // [ 15, 2047, 4095 ]

// Time Complexity: O(log N) - only one branch is evaluated, because both calls cost the same
// Space Complexity: O(log N) - the depth
```

> **Interactive animation:** `all-t33-measure` with `code 33-q2`

3. Reduce the depth of a recursion

Sum an array recursively so that a million elements do not overflow the stack.

```text
sum(first) + sum(rest)        depth N         fails at a few thousand elements
sum(left half) + sum(right)   depth log2 N    21 frames for a million elements
```

<a id="33-recurrences-master-theorem-memory-q3-balanced-halving"></a>

#### Balanced halving **T(N), S(log N)**

Both versions do `O(N)` additions. The shape of the calls differs: a chain is `N` deep, while splitting in the middle gives a balanced tree. Return the depth together with the sum to see it.

```python
# Approach: Balanced halving
def total(nums, lo=0, hi=None):
    """Return (sum, depth of the recursion)."""
    hi = len(nums) if hi is None else hi
    if hi - lo == 1:
        return nums[lo], 1
    mid = (lo + hi) // 2
    (a, da), (b, db) = total(nums, lo, mid), total(nums, mid, hi)
    return a + b, 1 + max(da, db)

print(total([3, 1, 4, 1, 5]))  # (14, 4)
print(total(list(range(100_000))))  # (4999950000, 18)

# Time Complexity: O(N) - one call per element, plus the joins
# Space Complexity: O(log N) - balanced depth
```

```javascript
// Approach: Balanced halving
function total(nums, lo = 0, hi = nums.length) {     // returns [sum, depth of the recursion]
    if (hi - lo === 1) return [nums[lo], 1];
    const mid = (lo + hi) >> 1;
    const [a, da] = total(nums, lo, mid), [b, db] = total(nums, mid, hi);
    return [a + b, 1 + Math.max(da, db)];
}

console.log(total([3, 1, 4, 1, 5]));  // [ 14, 4 ]
console.log(total(Array.from({ length: 100_000 }, (_, i) => i)));  // [ 4999950000, 18 ]

// Time Complexity: O(N) - one call per element, plus the joins
// Space Complexity: O(log N) - balanced depth
```

> **Interactive animation:** `all-t33-depth` with `code 33-q3`

<a id="34-modular-arithmetic-gcd-exponentiation"></a>

## 34. Modular Arithmetic, GCD & Exponentiation

### Theory

- **GCD** `O(log min(a, b))` <!-- great -->
- **Power** `O(log N)` <!-- great -->
- **Modular inverse** `O(log M)` <!-- great -->

These three tools appear in hashing, counting problems and cryptography. **Modular arithmetic** keeps numbers small, the **Euclidean algorithm** finds common divisors, and **binary exponentiation** computes huge powers in a few steps.

1. **`a % m`** is the remainder after dividing by `m`. Two numbers with the same remainder behave the same modulo `m`.
2. **Reduce early.** For `+`, `-` and `*` you may apply `% m` at any time without changing the final result.
3. **GCD**: the largest number that divides both. `gcd(a, b) = gcd(b, a % b)`, until `b = 0`.
4. **LCM**: the smallest common multiple. `lcm(a, b) = a / gcd(a, b) * b`. Divide first to keep the numbers small.

> **Interactive animation:** `all-t34-gcd`

<a id="34-modular-arithmetic-gcd-exponentiation-rules-for-modular-arithmetic"></a>

#### Rules for modular arithmetic

```text
(a + b) % m = ((a % m) + (b % m)) % m
(a * b) % m = ((a % m) * (b % m)) % m
(a - b) % m = ((a % m) - (b % m) + m) % m      + m avoids a negative result
(a / b) % m = a * inverse(b) % m                division needs an inverse
```

1. **Division does not follow the pattern.** Multiply by the **modular inverse** of `b` instead: the number `x` with `b * x % m = 1`.
2. If `m` is prime, `inverse(b) = b^(m - 2) % m`. This is Fermat's little theorem.
3. The famous modulus `10^9 + 7` is prime and fits in 32 bits.

> **Interactive animation:** `all-t34-clock`

<a id="34-modular-arithmetic-gcd-exponentiation-fast-powers"></a>

#### Fast powers

1. `x^13 = x^8 * x^4 * x^1`, because 13 is `1101` in binary.
2. Square `x` repeatedly to get `x^1, x^2, x^4, x^8`, and multiply the ones whose bit is set.
3. The number of steps is the number of bits of the exponent.

> **Interactive animation:** `all-t34-more-power`

```python
from math import gcd, lcm

print(gcd(48, 18), lcm(4, 6), pow(3, 200, 13))  # 6 12 9
print(-7 % 5)                  # Python: the result is never negative  # 3
```

```javascript
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const lcm = (a, b) => (a / gcd(a, b)) * b;

console.log(gcd(48, 18), lcm(4, 6), Number(3n ** 200n % 13n));  // 6 12 9
console.log(((-7 % 5) + 5) % 5);       // JavaScript: -7 % 5 is -2, so add 5  // 3
```

> **Analogy** 🕐
>
> **Picture it — a clock**
>
> Nine hours after 8 o'clock it is 5 o'clock, not 17: the clock works modulo 12. You may drop full turns whenever you like, and the hand still ends in the same place.

<a id="34-modular-arithmetic-gcd-exponentiation-how-to-recognise-it"></a>

#### How to recognise it

1. "Return the answer modulo `10^9 + 7`": reduce after every multiplication.
2. "Divisible by K" for subarrays: compare the remainders of prefix sums.
3. "Repeat every A and every B days": LCM.
4. A huge exponent, or a recurrence for a huge `N`: binary exponentiation, also with matrices.

- **Strength — Exact and tiny.** No rounding, and even gigantic powers take about 60 steps.
- **Weakness — Division is special.** A plain `/` inside a modulus gives wrong results.

> **Warning**
>
> In JavaScript the product of two numbers near `10^9` exceeds `2^53` and loses digits. Use `BigInt` for modular multiplication.

> **Interview**
>
> Explain why `gcd(a, b) = gcd(b, a % b)`: any number that divides `a` and `b` also divides `a - k * b`, so the common divisors do not change.

### Questions

1. Greatest common divisor

Return the GCD and the LCM of two positive integers.

```text
48, 18  ->  gcd 6, lcm 144
```

<a id="34-modular-arithmetic-gcd-exponentiation-q1-euclids-algorithm"></a>

#### Euclid's algorithm **T(log min(a, b)), S(1)**

Replace the pair by the smaller number and the remainder. The remainder at least halves every two steps, so even huge numbers finish quickly. Picture a rectangle tiled with the largest possible squares: what is left over is tiled again.

```python
# Approach: Euclid's algorithm
def gcd(a, b):
    while b:
        a, b = b, a % b
    return a

def lcm(a, b):
    return a // gcd(a, b) * b

print(gcd(48, 18), lcm(48, 18), gcd(17, 5))  # 6 144 1

# Time Complexity: O(log min(a, b)) - the numbers shrink quickly
# Space Complexity: O(1) - two numbers
```

```javascript
// Approach: Euclid's algorithm
function gcd(a, b) {
    while (b) [a, b] = [b, a % b];
    return a;
}

const lcm = (a, b) => (a / gcd(a, b)) * b;

console.log(gcd(48, 18), lcm(48, 18), gcd(17, 5));  // 6 144 1

// Time Complexity: O(log min(a, b)) - the numbers shrink quickly
// Space Complexity: O(1) - two numbers
```

> **Interactive animation:** `all-t34-tiles` with `code 34-q1`

2. Power modulo M

Return `x^n % m` for very large `n`.

```text
3^13 % 7 = 3
```

<a id="34-modular-arithmetic-gcd-exponentiation-q2-repeated-squaring"></a>

#### Repeated squaring **T(log N), S(1)**

Read the exponent bit by bit from the right. The base is squared at each step, and it joins the result when the bit is 1. Reduce after every multiplication so the numbers never grow.

```python
# Approach: Repeated squaring
def power(x, n, m):
    result, x = 1, x % m
    while n:
        if n & 1:                     # this bit belongs to the exponent
            result = result * x % m
        x = x * x % m                 # x, x^2, x^4, x^8, ...
        n >>= 1
    return result

print(power(3, 13, 7), power(2, 10**18, 10**9 + 7))  # 3 719476260

# Time Complexity: O(log N) - one step per bit of the exponent
# Space Complexity: O(1) - two numbers
```

```javascript
// Approach: Repeated squaring
function power(x, n, m) {             // BigInt keeps every digit
    let result = 1n;
    x %= m;
    while (n) {
        if (n & 1n) result = (result * x) % m;    // this bit belongs to the exponent
        x = (x * x) % m;                          // x, x^2, x^4, x^8, ...
        n >>= 1n;
    }
    return result;
}

console.log(String(power(3n, 13n, 7n)), String(power(2n, 10n ** 18n, 10n ** 9n + 7n)));  // 3 719476260

// Time Complexity: O(log N) - one step per bit of the exponent
// Space Complexity: O(1) - two numbers
```

> **Interactive animation:** `all-t34-power` with `code 34-q2`

3. Count subarrays divisible by K

```text
[4, 5, 0, -2, -3, 1], k = 5  ->  7
```

<a id="34-modular-arithmetic-gcd-exponentiation-q3-remainders-of-prefix-sums"></a>

#### Remainders of prefix sums **T(N), S(K)**

A subarray sum is `P[j] - P[i]`. It is divisible by `k` exactly when both prefixes have the **same remainder**. So count how often each remainder has appeared, just like "subarray sum equals K" in topic 11. **Watch out:** negative sums need a remainder that is not negative.

```python
# Approach: Remainders of prefix sums
def divisible_subarrays(nums, k):
    seen = [0] * k
    seen[0] = 1                       # the empty prefix
    prefix = count = 0
    for value in nums:
        prefix = (prefix + value) % k
        count += seen[prefix]         # earlier prefixes with the same remainder
        seen[prefix] += 1
    return count

print(divisible_subarrays([4, 5, 0, -2, -3, 1], 5))  # 7

# Time Complexity: O(N) - one pass
# Space Complexity: O(K) - one counter per remainder
```

```javascript
// Approach: Remainders of prefix sums
function divisibleSubarrays(nums, k) {
    const seen = Array(k).fill(0);
    seen[0] = 1;                      // the empty prefix
    let prefix = 0, count = 0;
    for (const value of nums) {
        prefix = (((prefix + value) % k) + k) % k;    // never negative
        count += seen[prefix]++;      // earlier prefixes with the same remainder
    }
    return count;
}

console.log(divisibleSubarrays([4, 5, 0, -2, -3, 1], 5));  // 7

// Time Complexity: O(N) - one pass
// Space Complexity: O(K) - one counter per remainder
```

> **Interactive animation:** `all-t34-remainders` with `code 34-q3`

<a id="35-primes-sieves-combinatorics"></a>

## 35. Primes, Sieves & Combinatorics

### Theory

- **Prime test** `O(sqrt N)` <!-- good -->
- **Sieve up to N** `O(N log log N)` <!-- great -->
- **Factorise with a sieve** `O(log N)` <!-- great -->
- **nCr after setup** `O(1)` <!-- great -->

A **prime** has exactly two divisors, 1 and itself. Every larger whole number is a product of primes in exactly one way. **Combinatorics** counts arrangements without listing them.

1. **Divisors come in pairs.** If `d` divides `N`, so does `N / d`, and one of them is at most `sqrt(N)`. So trial division can stop at `sqrt(N)`.
2. **Sieve of Eratosthenes**: write down all numbers and cross out the multiples of each prime. What remains is prime.
3. **Smallest prime factor (SPF)**: store the first prime that crosses out each number. Then any number can be factorised by looking up and dividing.
4. **Start at `p * p`.** Smaller multiples of `p` were already crossed out by smaller primes.
5. **Sieve of divisors**: for every `d` from 1 to `N`, add 1 to all multiples of `d`. Afterwards each number holds its count of divisors, in `O(N log N)`.

> **Interactive animation:** `all-t35-sieve`

<a id="35-primes-sieves-combinatorics-counting"></a>

#### Counting

1. **Product rule**: 3 shirts and 4 trousers give `3 * 4 = 12` outfits.
2. **Permutations**: ordered choices. `nPr = n! / (n - r)!`.
3. **Combinations**: unordered choices. `nCr = n! / (r! * (n - r)!)`.
4. **Pascal's rule**: `nCr = (n-1)C(r-1) + (n-1)Cr`. Either the last item is chosen or it is not.
5. **Repeated letters**: divide by the factorial of each count. "AAB" has `3! / 2! = 3` arrangements.

```text
Number of divisors       60 = 2^2 * 3 * 5   ->  (2+1)(1+1)(1+1) = 12
Grid paths, 3 x 7        6 rights and 2 downs: 8C2 = 28
```

> **Analogy** 🧱
>
> **Picture it — atoms and molecules**
>
> Primes are atoms and all other numbers are molecules made of them. Knowing the atoms of a number tells you its divisors, its GCD with another number and much more.

> **Interactive animation:** `all-t35-more-pascal`

<a id="35-primes-sieves-combinatorics-which-method-to-choose"></a>

#### Which method to choose

1. **One number**: trial division up to the square root.
2. **Many numbers up to about `10^7`**: a sieve.
3. **Many factorisations**: a sieve with smallest prime factors.
4. **Many `nCr` values modulo a prime**: precompute factorials and inverse factorials.
5. **Small `n` without a prime modulus**: Pascal's triangle.

- **Strength — Prepare once, answer instantly.** A sieve or a factorial table turns each query into a look-up.
- **Weakness — Memory bound.** A sieve needs an array up to the maximum value, so `10^12` is out of reach.

> **Warning**
>
> 1 is not a prime. Also stop the trial division with `d * d <= n`; computing `sqrt` in floating point can be off by one.

> **Interview**
>
> For counting problems, first ask "does order matter?" and "may items repeat?". The two answers select the formula.

### Questions

1. All primes below N

```text
30  ->  2, 3, 5, 7, 11, 13, 17, 19, 23, 29
```

<a id="35-primes-sieves-combinatorics-q1-test-each-number"></a>

#### 1. Test each number **T(N * sqrt N), S(1)**

Try divisors up to the square root of every number. Fine for one number, wasteful for a whole range.

```python
# Approach: Test each number
def primes_below(n):
    def is_prime(x):
        d = 2
        while d * d <= x:
            if x % d == 0:
                return False
            d += 1
        return x > 1
    return [x for x in range(n) if is_prime(x)]

print(primes_below(30))  # [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
print(len(primes_below(1000)))  # 168

# Time Complexity: O(N * sqrt N) - a trial division per number
# Space Complexity: O(1) - not counting the output
```

```javascript
// Approach: Test each number
function primesBelow(n) {
    const isPrime = (x) => {
        for (let d = 2; d * d <= x; d++) if (x % d === 0) return false;
        return x > 1;
    };
    return Array.from({ length: n }, (_, x) => x).filter(isPrime);
}

console.log(JSON.stringify(primesBelow(30)));  // [2,3,5,7,11,13,17,19,23,29]
console.log(primesBelow(1000).length);  // 168

// Time Complexity: O(N * sqrt N) - a trial division per number
// Space Complexity: O(1) - not counting the output
```

<a id="35-primes-sieves-combinatorics-q1-sieve-of-eratosthenes"></a>

#### 2. Sieve of Eratosthenes **T(N log log N), S(N)**

Instead of asking each number for its divisors, let each prime cross out its multiples. A number is crossed out once per distinct prime factor, which explains the tiny `log log N`.

```python
# Approach: Sieve of Eratosthenes
def primes_below(n):
    prime = [False, False] + [True] * (n - 2)
    p = 2
    while p * p < n:
        if prime[p]:
            for multiple in range(p * p, n, p):    # smaller ones are done already
                prime[multiple] = False
        p += 1
    return [x for x in range(n) if prime[x]]

print(primes_below(30))  # [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
print(len(primes_below(1000)))  # 168

# Time Complexity: O(N log log N) - almost linear
# Space Complexity: O(N) - one flag per number
```

```javascript
// Approach: Sieve of Eratosthenes
function primesBelow(n) {
    const prime = Array(n).fill(true);
    prime[0] = prime[1] = false;
    for (let p = 2; p * p < n; p++) {
        if (!prime[p]) continue;
        for (let m = p * p; m < n; m += p) prime[m] = false;   // smaller ones are done already
    }
    return prime.flatMap((ok, x) => (ok ? [x] : []));
}

console.log(JSON.stringify(primesBelow(30)));  // [2,3,5,7,11,13,17,19,23,29]
console.log(primesBelow(1000).length);  // 168

// Time Complexity: O(N log log N) - almost linear
// Space Complexity: O(N) - one flag per number
```

> **Interactive animation:** `all-t35-sieve-marks` with `code 35-q1`

2. Factorise many numbers and count divisors

Answer many queries with the prime factorisation and the number of divisors.

```text
60  ->  2^2 * 3 * 5, 12 divisors
```

<a id="35-primes-sieves-combinatorics-q2-smallest-prime-factor-table"></a>

#### Smallest prime factor table **T(N log log N), S(N)**

Build a sieve that stores the smallest prime factor. To factorise, look up the factor, divide and repeat. Every division at least halves the number. A divisor chooses an exponent from 0 to `e` for each prime, so the count is the product of `e + 1`.

```python
# Approach: Smallest prime factor table
def spf_table(n):
    spf = list(range(n + 1))
    for p in range(2, int(n ** 0.5) + 1):
        if spf[p] == p:                          # p is prime
            for m in range(p * p, n + 1, p):
                if spf[m] == m:
                    spf[m] = p                   # first prime to reach m
    return spf

def factorise(x, spf):
    factors = {}
    while x > 1:
        factors[spf[x]] = factors.get(spf[x], 0) + 1
        x //= spf[x]
    return factors

def divisor_count(factors):
    count = 1
    for exponent in factors.values():
        count *= exponent + 1
    return count

spf = spf_table(100)
for_60 = factorise(60, spf)
print(list(for_60.items()), divisor_count(for_60))  # [(2, 2), (3, 1), (5, 1)] 12
print(list(factorise(97, spf).items()))  # [(97, 1)]

# Time Complexity: O(N log log N) - the table, then O(log N) per query
# Space Complexity: O(N) - the table
```

```javascript
// Approach: Smallest prime factor table
function spfTable(n) {
    const spf = Array.from({ length: n + 1 }, (_, i) => i);
    for (let p = 2; p * p <= n; p++) {
        if (spf[p] !== p) continue;              // not a prime
        for (let m = p * p; m <= n; m += p) {
            if (spf[m] === m) spf[m] = p;        // first prime to reach m
        }
    }
    return spf;
}

function factorise(x, spf) {
    const factors = new Map();
    while (x > 1) {
        factors.set(spf[x], (factors.get(spf[x]) ?? 0) + 1);
        x /= spf[x];
    }
    return factors;
}

const divisorCount = (factors) => [...factors.values()].reduce((count, e) => count * (e + 1), 1);

const spf = spfTable(100);
const for60 = factorise(60, spf);
console.log([...for60], divisorCount(for60));  // [ [ 2, 2 ], [ 3, 1 ], [ 5, 1 ] ] 12
console.log([...factorise(97, spf)]);  // [ [ 97, 1 ] ]

// Time Complexity: O(N log log N) - the table, then O(log N) per query
// Space Complexity: O(N) - the table
```

> **Interactive animation:** `all-t35-spf` with `code 35-q2`

3. Many combinations modulo a prime

Answer many queries `nCr % (10^9 + 7)`.

```text
5C2 = 10      100C50 % (10^9 + 7) = 538992043
```

<a id="35-primes-sieves-combinatorics-q3-factorials-and-inverse-factorials"></a>

#### 1. Factorials and inverse factorials **T(N), S(N)**

The formula divides, so use modular inverses (topic 34). Compute all factorials once, invert only the largest one with Fermat, and get the others by walking down: `1/(i-1)! = 1/i! * i`. Every query is then two multiplications.

```python
# Approach: Factorials and inverse factorials
MOD = 10**9 + 7

class Combinations:
    def __init__(self, n):
        self.fact = [1] * (n + 1)
        for i in range(1, n + 1):
            self.fact[i] = self.fact[i - 1] * i % MOD
        self.inv = [1] * (n + 1)
        self.inv[n] = pow(self.fact[n], MOD - 2, MOD)     # Fermat
        for i in range(n, 0, -1):
            self.inv[i - 1] = self.inv[i] * i % MOD

    def choose(self, n, r):
        if r < 0 or r > n:
            return 0
        return self.fact[n] * self.inv[r] % MOD * self.inv[n - r] % MOD

c = Combinations(100)
print(c.choose(5, 2), c.choose(100, 50), c.choose(3, 5))  # 10 538992043 0

# Time Complexity: O(N) - setup, then O(1) per query
# Space Complexity: O(N) - two tables
```

```javascript
// Approach: Factorials and inverse factorials
const MOD = 10n ** 9n + 7n;

function power(x, n) {
    let result = 1n;
    for (; n; n >>= 1n, x = (x * x) % MOD) if (n & 1n) result = (result * x) % MOD;
    return result;
}

class Combinations {
    constructor(n) {
        this.fact = [1n];
        for (let i = 1; i <= n; i++) this.fact.push((this.fact[i - 1] * BigInt(i)) % MOD);
        this.inv = Array(n + 1).fill(1n);
        this.inv[n] = power(this.fact[n], MOD - 2n);      // Fermat
        for (let i = n; i > 0; i--) this.inv[i - 1] = (this.inv[i] * BigInt(i)) % MOD;
    }

    choose(n, r) {
        if (r < 0 || r > n) return 0;
        return Number((((this.fact[n] * this.inv[r]) % MOD) * this.inv[n - r]) % MOD);
    }
}

const c = new Combinations(100);
console.log(c.choose(5, 2), c.choose(100, 50), c.choose(3, 5));  // 10 538992043 0

// Time Complexity: O(N) - setup, then O(1) per query
// Space Complexity: O(N) - two tables
```

<a id="35-primes-sieves-combinatorics-q3-pascals-triangle"></a>

#### 2. Pascal's triangle **T(N^2), S(N^2)**

Each entry is the sum of the two above it. No division is needed, so it works for any modulus, but only for small `n`.

```python
# Approach: Pascal's triangle
MOD = 10**9 + 7

def pascal(n):
    rows = [[1]]
    for i in range(1, n + 1):
        above = [0] + rows[-1] + [0]
        rows.append([(above[j] + above[j + 1]) % MOD for j in range(i + 1)])
    return rows

rows = pascal(100)
print(rows[5][2], rows[100][50])  # 10 538992043
print(rows[4])  # [1, 4, 6, 4, 1]

# Time Complexity: O(N^2) - the whole triangle
# Space Complexity: O(N^2) - the whole triangle
```

```javascript
// Approach: Pascal's triangle
const MOD = 1e9 + 7;

function pascal(n) {
    const rows = [[1]];
    for (let i = 1; i <= n; i++) {
        const above = [0, ...rows.at(-1), 0];
        rows.push(Array.from({ length: i + 1 }, (_, j) => (above[j] + above[j + 1]) % MOD));
    }
    return rows;
}

const rows = pascal(100);
console.log(rows[5][2], rows[100][50]);  // 10 538992043
console.log(rows[4]);  // [ 1, 4, 6, 4, 1 ]

// Time Complexity: O(N^2) - the whole triangle
// Space Complexity: O(N^2) - the whole triangle
```

> **Interactive animation:** `all-t35-pascal` with `code 35-q3`

<a id="36-bit-manipulation"></a>

## 36. Bit Manipulation

### Theory

- **Any bit operation** `O(1)` <!-- great -->
- **Count set bits** `O(set bits)` <!-- great -->
- **All subsets of N** `O(2^N)` <!-- bad -->

Computers store integers as bits. Bit operations work on all bits at once, so a single integer can act as a compact set of yes/no flags.

1. **AND `&`**: 1 if both bits are 1. Use it to test or clear.
2. **OR `|`**: 1 if at least one bit is 1. Use it to set.
3. **XOR `^`**: 1 if the bits differ. Use it to toggle or cancel.
4. **NOT `~`**: flips every bit. `~x = -x - 1`.
5. **Shifts**: `x << k` multiplies by `2^k`, and `x >> k` divides by `2^k`, rounding down.

> **Interactive animation:** `all-t36-ops`

<a id="36-bit-manipulation-idioms-worth-memorising"></a>

#### Idioms worth memorising

```text
Test bit k        x >> k & 1
Set bit k         x | (1 << k)
Clear bit k       x & ~(1 << k)
Toggle bit k      x ^ (1 << k)
Lowest set bit    x & -x             12 = 1100  ->  4 = 0100
Drop lowest bit   x & (x - 1)        12 = 1100  ->  8 = 1000
Power of two      x > 0 and x & (x - 1) == 0
```

> **Interactive animation:** `all-t36-lowbit`

<a id="36-bit-manipulation-xor-rules"></a>

#### XOR rules

1. `x ^ x = 0` and `x ^ 0 = x`.
2. The order does not matter, so pairs cancel wherever they are.
3. XOR of all elements therefore keeps only what appears an odd number of times.

> **Interactive animation:** `all-t36-more-xor`

<a id="36-bit-manipulation-a-bitmask-as-a-set"></a>

#### A bitmask as a set

1. Bit `i` is 1 when element `i` is in the set. `N` elements need `N` bits.
2. Union is `|`, intersection is `&`, and difference is `a & ~b`.
3. Counting from `0` to `2^N - 1` lists every subset.

> **Interactive animation:** `all-t36-maskset`

```python
x = 0b1010
print(x >> 1 & 1, bin(x | 0b1), bin(x & ~0b10), bin(x ^ 0b11))  # 1 0b1011 0b1000 0b1001
print(x & -x, x & (x - 1), x.bit_count())  # 2 8 2
```

```javascript
const x = 0b1010;
const bin = (n) => "0b" + n.toString(2);
console.log((x >> 1) & 1, bin(x | 0b1), bin(x & ~0b10), bin(x ^ 0b11));  // 1 0b1011 0b1000 0b1001
console.log(x & -x, x & (x - 1), bin(x).replace(/[^1]/g, "").length);  // 2 8 2
```

> **Analogy** 🎛️
>
> **Picture it — a row of light switches**
>
> OR switches a light on, AND with a mask covers the switches you do not want to see, and XOR flips a switch. Flipping the same switch twice changes nothing, which is why equal numbers cancel under XOR.

<a id="36-bit-manipulation-how-to-recognise-it"></a>

#### How to recognise it

1. "Every element appears twice except one": XOR.
2. "Without extra memory" on a small set of flags: a bitmask.
3. "All subsets" with `N <= 20`: enumerate masks.
4. "Power of two", "number of 1 bits", "Hamming distance": the idioms above.

- **Strength — Fast and compact.** 32 flags in one integer, processed by one machine instruction.
- **Weakness — Hard to read.** Name your masks, and write a comment for every trick.

> **Warning**
>
> JavaScript bit operators work on signed 32-bit integers. `1 << 31` is negative, and larger values lose bits. Use `BigInt`, or `>>> 0` for an unsigned result.

> **Tip**
>
> Bit operators have low precedence. Write `(x & 1) == 0` in JavaScript, because `x & 1 == 0` means `x & (1 == 0)`.

> **Interview**
>
> Say the invariant of the trick. For XOR: "after each step the variable holds the XOR of all unpaired elements".

### Questions

1. Find the single and the missing number

**a)** Every element appears twice except one. **b)** An array holds `N` different numbers from `0..N`; find the missing one.

```text
[4, 1, 2, 1, 2] -> 4          [3, 0, 1] -> 2
```

<a id="36-bit-manipulation-q1-cancel-pairs-with-xor"></a>

#### Cancel pairs with XOR **T(N), S(1)**

In **a)** all pairs cancel and the single number remains. In **b)** create the pairs yourself: XOR all indexes and all values together. Every number that is present meets its index and disappears.

```python
# Approach: Cancel pairs with XOR
def single(nums):
    left = 0
    for value in nums:
        left ^= value
    return left

def missing(nums):
    left = len(nums)                 # the index N has no array slot
    for i, value in enumerate(nums):
        left ^= i ^ value
    return left

print(single([4, 1, 2, 1, 2]), missing([3, 0, 1]))  # 4 2

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - one number
```

```javascript
// Approach: Cancel pairs with XOR
const single = (nums) => nums.reduce((left, value) => left ^ value, 0);

const missing = (nums) => nums.reduce((left, value, i) => left ^ i ^ value, nums.length);

console.log(single([4, 1, 2, 1, 2]), missing([3, 0, 1]));  // 4 2

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - one number
```

> **Interactive animation:** `all-t36-xor` with `code 36-q1`

2. Two single numbers

Every element appears twice except two different ones. Return both.

```text
[1, 2, 1, 3, 2, 5]  ->  3 and 5
```

<a id="36-bit-manipulation-q2-split-by-one-differing-bit"></a>

#### Split by one differing bit **T(N), S(1)**

XOR of everything gives `a ^ b`, which is not zero. Any 1 bit in it marks a position where `a` and `b` differ. Use the lowest one to split the array into two groups: `a` and `b` land in different groups, and pairs stay together. Then XOR each group.

```python
# Approach: Split by one differing bit
def two_singles(nums):
    both = 0
    for value in nums:
        both ^= value
    bit = both & -both               # a position where the two differ
    a = 0
    for value in nums:
        if value & bit:
            a ^= value               # only this half
    return sorted([a, a ^ both])

print(two_singles([1, 2, 1, 3, 2, 5]))  # [3, 5]

# Time Complexity: O(N) - two passes
# Space Complexity: O(1) - a few numbers
```

```javascript
// Approach: Split by one differing bit
function twoSingles(nums) {
    const both = nums.reduce((x, value) => x ^ value, 0);
    const bit = both & -both;        // a position where the two differ
    const a = nums.reduce((x, value) => (value & bit ? x ^ value : x), 0);   // only this half
    return [a, a ^ both].sort((x, y) => x - y);
}

console.log(twoSingles([1, 2, 1, 3, 2, 5]));  // [ 3, 5 ]

// Time Complexity: O(N) - two passes
// Space Complexity: O(1) - a few numbers
```

> **Interactive animation:** `all-t36-two` with `code 36-q2`

3. Count set bits for one number and for 0..N

**a)** Return the number of 1 bits in `x`. **b)** Return the counts for every number from 0 to `n`.

```text
13 = 1101 -> 3          n = 5 -> [0, 1, 1, 2, 1, 2]
```

<a id="36-bit-manipulation-q3-brian-kernighan-and-a-small-table"></a>

#### Brian Kernighan and a small table **T(N), S(N)**

For **a)**, `x & (x - 1)` removes the lowest 1, so the loop runs once per set bit instead of once per position. For **b)**, reuse earlier answers: `x >> 1` is `x` without its last bit, so `bits[x] = bits[x >> 1] + (x & 1)`.

```python
# Approach: Brian Kernighan and a small table
def count_bits(x):
    count = 0
    while x:
        x &= x - 1                   # drop the lowest 1
        count += 1
    return count

def count_all(n):
    bits = [0] * (n + 1)
    for x in range(1, n + 1):
        bits[x] = bits[x >> 1] + (x & 1)
    return bits

print(count_bits(13), count_all(5))  # 3 [0, 1, 1, 2, 1, 2]

# Time Complexity: O(N) - for the table; one number costs O(set bits)
# Space Complexity: O(N) - the table
```

```javascript
// Approach: Brian Kernighan and a small table
function countBits(x) {
    let count = 0;
    for (; x; x &= x - 1) count++;   // drop the lowest 1
    return count;
}

function countAll(n) {
    const bits = [0];
    for (let x = 1; x <= n; x++) bits.push(bits[x >> 1] + (x & 1));
    return bits;
}

console.log(countBits(13), countAll(5));  // 3 [ 0, 1, 1, 2, 1, 2 ]

// Time Complexity: O(N) - for the table; one number costs O(set bits)
// Space Complexity: O(N) - the table
```

> **Interactive animation:** `all-t36-kernighan` with `code 36-q3`

4. All subsets with bitmasks

```text
[a, b, c]  ->  [] [a] [b] [a,b] [c] [a,c] [b,c] [a,b,c]
```

<a id="36-bit-manipulation-q4-count-from-0-to-2-n-1"></a>

#### Count from 0 to 2^N - 1 **T(N * 2^N), S(N)**

Every number is one subset: bit `i` says whether element `i` is included. It is simple, has no recursion, and the mask itself can serve as an array index, which bitmask DP uses (topic 70).

```python
# Approach: Count from 0 to 2^N - 1
def subsets(items):
    n = len(items)
    return [[items[i] for i in range(n) if mask >> i & 1]
            for mask in range(1 << n)]

print(["".join(s) for s in subsets("abc")])  # ['', 'a', 'b', 'ab', 'c', 'ac', 'bc', 'abc']

# Time Complexity: O(N * 2^N) - N bits for each of 2^N masks
# Space Complexity: O(N) - one subset at a time, not counting the output
```

```javascript
// Approach: Count from 0 to 2^N - 1
function subsets(items) {
    return Array.from({ length: 1 << items.length }, (_, mask) =>
        items.filter((_, i) => (mask >> i) & 1));
}

console.log(JSON.stringify(subsets([..."abc"]).map((s) => s.join(""))));  // ["","a","b","ab","c","ac","bc","abc"]

// Time Complexity: O(N * 2^N) - N bits for each of 2^N masks
// Space Complexity: O(N) - one subset at a time, not counting the output
```

> **Interactive animation:** `all-t36-masks` with `code 36-q4`

<a id="unit-16"></a>

## Unit 16 — Algorithms · Advanced Array Patterns

Running state, contribution counting, in-place tricks and interval sweeps.

<a id="37-kadanes-algorithm-variants"></a>

## 37. Kadane's Algorithm & Variants

### Theory

- **Time** `O(N)` <!-- great -->
- **Space** `O(1)` <!-- great -->
- **Brute force** `O(N^2)` <!-- bad -->

**Kadane's algorithm** finds the best contiguous subarray in one pass. At each element there are only two choices: **extend** the best subarray that ends just before it, or **restart** at this element.

1. **State.** `current` is the best sum of a subarray that **ends exactly here**.
2. **Step.** `current = max(value, current + value)`.
3. **Answer.** `best` is the largest `current` seen anywhere.
4. **Why restarting is safe.** If the sum so far is negative, it can only pull down whatever follows. Dropping it is always better.

> **Interactive animation:** `all-t37-classic`

<a id="37-kadanes-algorithm-variants-the-family-of-variants"></a>

#### The family of variants

1. **Transform the values**: turn a counting question into a sum. "Flip a segment to get the most ones" becomes: a 0 is worth `+1` and a 1 is worth `-1`.
2. **Restart on a condition**: longest run that satisfies a rule, such as strictly increasing. Extend while the rule holds, otherwise restart with length 1.
3. **Track minimum and maximum**: for products, because a negative number turns the smallest product into the largest.
4. **Circular array**: the best wrapped subarray is the total minus the **worst** middle part.

```text
values    -2  1 -3  4 -1  2  1 -5  4
current   -2  1 -2  4  3  5  6  1  5
best      -2  1  1  4  4  5  6  6  6       answer 6 = [4, -1, 2, 1]
```

> **Analogy** 🎒
>
> **Picture it — a hiker with a backpack**
>
> You collect stones, some gold and some lead. Whenever the backpack is worth less than nothing, empty it before you pick up the next stone. You also remember the best value the backpack ever had.

> **Interactive animation:** `all-t37-ring`

<a id="37-kadanes-algorithm-variants-how-to-recognise-it"></a>

#### How to recognise it

1. "Maximum or minimum **contiguous** subarray" with **negative** numbers and no fixed size.
2. "Longest run where ...": the restart variant.
3. "Best single buy and sell": Kadane on the daily price changes.
4. If the sum has an exact target, use prefix sums and a map instead.

- **Strength — Minimal.** One loop and two variables.
- **Weakness — Only contiguous, only extend or restart.** An extra limit such as "at most K elements" needs another tool.

> **Warning**
>
> Start `best` with the first element, not with 0. For `[-3, -1, -2]` the answer is `-1`.

> **Interview**
>
> Kadane is dynamic programming with one saved state. Saying "best subarray ending here" shows that you understand it and did not only memorise it.

### Questions

1. Maximum subarray sum and its position

```text
[-2, 1, -3, 4, -1, 2, 1, -5, 4]  ->  6, indexes 3 to 6
```

<a id="37-kadanes-algorithm-variants-q1-extend-or-restart"></a>

#### Extend or restart **T(N), S(1)**

When restarting, remember the new start index. When a new best appears, save both ends.

```python
# Approach: Extend or restart
def max_subarray(nums):
    current = best = nums[0]
    start = left = right = 0
    for i in range(1, len(nums)):
        if current < 0:
            current, start = nums[i], i          # restart
        else:
            current += nums[i]                   # extend
        if current > best:
            best, left, right = current, start, i
    return best, left, right

print(max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]))  # (6, 3, 6)
print(max_subarray([-3, -1, -2]))  # (-1, 1, 1)

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - a few numbers
```

```javascript
// Approach: Extend or restart
function maxSubarray(nums) {
    let current = nums[0], best = nums[0];
    let start = 0, left = 0, right = 0;
    for (let i = 1; i < nums.length; i++) {
        if (current < 0) {
            current = nums[i];                   // restart
            start = i;
        } else {
            current += nums[i];                  // extend
        }
        if (current > best) [best, left, right] = [current, start, i];
    }
    return [best, left, right];
}

console.log(maxSubarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]));  // [ 6, 3, 6 ]
console.log(maxSubarray([-3, -1, -2]));  // [ -1, 1, 1 ]

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - a few numbers
```

> **Interactive animation:** `all-t37-max` with `code 37-q1`

2. Most ones after flipping one segment

Flip one contiguous segment of a binary string once (0 becomes 1 and 1 becomes 0). Return the largest possible number of ones.

```text
"1001011"  ->  6      flip the zeros at index 1 to 2
```

<a id="37-kadanes-algorithm-variants-q2-transform-the-values"></a>

#### Transform the values **T(N), S(1)**

Flipping a 0 gains one and flipping a 1 loses one. So give zeros the value `+1` and ones the value `-1`: the best segment is a maximum subarray. Add its gain to the ones that already exist. The gain is at least 0, because you may flip nothing.

```python
# Approach: Transform the values
def most_ones(bits):
    current = gain = 0
    for bit in bits:
        current = max(0, current + (1 if bit == "0" else -1))
        gain = max(gain, current)
    return bits.count("1") + gain

print(most_ones("1001011"), most_ones("111"))  # 6 3

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - three numbers
```

```javascript
// Approach: Transform the values
function mostOnes(bits) {
    let ones = 0, current = 0, gain = 0;
    for (const bit of bits) {
        ones += Number(bit);
        current = Math.max(0, current + (bit === "0" ? 1 : -1));
        gain = Math.max(gain, current);
    }
    return ones + gain;
}

console.log(mostOnes("1001011"), mostOnes("111"));  // 6 3

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - three numbers
```

> **Interactive animation:** `all-t37-flip` with `code 37-q2`

3. Longest strictly increasing subarray

```text
[5, 3, 4, 7, 6, 8]  ->  3      [3, 4, 7]
```

<a id="37-kadanes-algorithm-variants-q3-restart-when-the-rule-breaks"></a>

#### Restart when the rule breaks **T(N), S(1)**

The state is the length of the increasing run that ends here. If the value is larger than its left neighbour, extend; otherwise restart with length 1. The same loop solves "longest run of negatives" or "longest decreasing run" by changing the condition.

```python
# Approach: Restart when the rule breaks
def longest_run(nums, keeps_going):
    current = best = 1
    for i in range(1, len(nums)):
        current = current + 1 if keeps_going(nums[i - 1], nums[i]) else 1
        best = max(best, current)
    return best

nums = [5, 3, 4, 7, 6, 8]
print(longest_run(nums, lambda a, b: a < b), longest_run(nums, lambda a, b: a > b))  # 3 2

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - two numbers
```

```javascript
// Approach: Restart when the rule breaks
function longestRun(nums, keepsGoing) {
    let current = 1, best = 1;
    for (let i = 1; i < nums.length; i++) {
        current = keepsGoing(nums[i - 1], nums[i]) ? current + 1 : 1;
        best = Math.max(best, current);
    }
    return best;
}

const nums = [5, 3, 4, 7, 6, 8];
console.log(longestRun(nums, (a, b) => a < b), longestRun(nums, (a, b) => a > b));  // 3 2

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - two numbers
```

> **Interactive animation:** `all-t37-run` with `code 37-q3`

4. Maximum product subarray

```text
[2, 3, -2, 4, -1]  ->  48      (all five numbers)
```

<a id="37-kadanes-algorithm-variants-q4-track-the-largest-and-the-smallest"></a>

#### Track the largest and the smallest **T(N), S(1)**

A negative number swaps the roles: the smallest product becomes the largest. So keep both extremes that end here. Each new value can start alone, extend the largest or extend the smallest. A zero resets both.

```python
# Approach: Track the largest and the smallest
def max_product(nums):
    high = low = best = nums[0]
    for value in nums[1:]:
        options = (value, high * value, low * value)
        high, low = max(options), min(options)
        best = max(best, high)
    return best

print(max_product([2, 3, -2, 4, -1]), max_product([-2, 0, -1]))  # 48 0

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - three numbers
```

```javascript
// Approach: Track the largest and the smallest
function maxProduct(nums) {
    let high = nums[0], low = nums[0], best = nums[0];
    for (const value of nums.slice(1)) {
        const options = [value, high * value, low * value];
        high = Math.max(...options);
        low = Math.min(...options);
        best = Math.max(best, high);
    }
    return best;
}

console.log(maxProduct([2, 3, -2, 4, -1]), maxProduct([-2, 0, -1]));  // 48 0

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - three numbers
```

> **Interactive animation:** `all-t37-product` with `code 37-q4`

<a id="38-contribution-difference-arrays-2d-prefix-sums"></a>

## 38. Contribution, Difference Arrays & 2D Prefix Sums

### Theory

- **Contribution** `O(N)` <!-- great -->
- **K range updates** `O(N + K)` <!-- great -->
- **Submatrix sum** `O(1)` <!-- great -->
- **Build 2D prefix** `O(R * C)` <!-- good -->

Three ideas that all avoid repeated adding. **Contribution** asks how often each element is counted. A **difference array** records only where changes begin and end. A **2D prefix sum** extends range sums to rectangles.

<a id="38-contribution-difference-arrays-2d-prefix-sums-contribution-technique"></a>

#### Contribution technique

1. Do not list the subarrays. Ask instead: **in how many subarrays does element `i` appear?**
2. The start can be any of `i + 1` positions and the end any of `N - i` positions. So it appears `(i + 1) * (N - i)` times.
3. The sum over all subarrays is the sum of `value * appearances`.

```text
A = [1, 2, 3]        appearances 1*3 = 3, 2*2 = 4, 3*1 = 3
sum of all subarray sums = 1*3 + 2*4 + 3*3 = 20
```

> **Interactive animation:** `all-t38-contribution`

<a id="38-contribution-difference-arrays-2d-prefix-sums-difference-array"></a>

#### Difference array

1. `D[i] = A[i] - A[i - 1]`. The prefix sums of `D` give back `A`.
2. Adding `v` to the range `l..r` changes only two entries: `D[l] += v` and `D[r + 1] -= v`.
3. Apply all updates first and take **one** prefix sum at the end. This suits offline problems; if you must read in between, use a Fenwick tree (topic 28).

> **Interactive animation:** `all-t38-more-diff`

<a id="38-contribution-difference-arrays-2d-prefix-sums-2d-prefix-sums"></a>

#### 2D prefix sums

1. `P[r][c]` is the sum of the rectangle from the top-left corner to just before row `r` and column `c`.
2. **Build**: `P[r+1][c+1] = cell + P[r][c+1] + P[r+1][c] - P[r][c]`. The overlap was added twice, so subtract it once.
3. **Query**: take the large rectangle, remove the part above and the part on the left, and add the corner back, because it was removed twice.

```text
+-----------+-------+
|  corner   | above |        wanted = whole - above part - left part + corner
+-----------+-------+
|   left    | WANTED|
+-----------+-------+
```

> **Analogy** 🧾
>
> **Picture it — counting votes**
>
> To add up what all possible committees cost, do not add each committee. Ask each member how many committees they are in and multiply by their fee. That is contribution: change **who** does the counting.

> **Interactive animation:** `all-t38-rect`

<a id="38-contribution-difference-arrays-2d-prefix-sums-how-to-recognise-it"></a>

#### How to recognise it

1. "Sum over **all** subarrays (or pairs, or substrings)": contribution.
2. "Apply many range updates, then print the array": difference array.
3. "Many sums of rectangles in a fixed grid": 2D prefix sums.
4. "Sum of minimums over all subarrays": contribution, with the reach found by a monotonic stack (topic 20).

- **Strength — Loops disappear.** Work per element replaces work per subarray.
- **Weakness — Fixed data.** A changing grid needs a 2D Fenwick tree instead.

> **Warning**
>
> Allocate one extra slot in a difference array, because `r + 1` can equal `N`.

> **Interview**
>
> Say the switch out loud: "instead of iterating over subarrays, I iterate over elements and count the subarrays that contain them".

### Questions

1. Sum of all subarray sums

```text
[1, 2, 3]  ->  20
```

<a id="38-contribution-difference-arrays-2d-prefix-sums-q1-carry-the-running-sum"></a>

#### 1. Carry the running sum **T(N^2), S(1)**

Fix the start and extend the end while carrying the sum. This is already better than three loops.

```python
# Approach: Carry the running sum
def total_of_subarrays(nums):
    total = 0
    for start in range(len(nums)):
        running = 0
        for end in range(start, len(nums)):
            running += nums[end]
            total += running
    return total

print(total_of_subarrays([1, 2, 3]), total_of_subarrays([5, -2, 4, 1]))  # 20 36

# Time Complexity: O(N^2) - all start and end pairs
# Space Complexity: O(1) - two sums
```

```javascript
// Approach: Carry the running sum
function totalOfSubarrays(nums) {
    let total = 0;
    for (let start = 0; start < nums.length; start++) {
        let running = 0;
        for (let end = start; end < nums.length; end++) {
            running += nums[end];
            total += running;
        }
    }
    return total;
}

console.log(totalOfSubarrays([1, 2, 3]), totalOfSubarrays([5, -2, 4, 1]));  // 20 36

// Time Complexity: O(N^2) - all start and end pairs
// Space Complexity: O(1) - two sums
```

<a id="38-contribution-difference-arrays-2d-prefix-sums-q1-contribution-of-each-element"></a>

#### 2. Contribution of each element **T(N), S(1)**

Multiply each element by the number of subarrays that contain it: choices for the start times choices for the end.

```python
# Approach: Contribution of each element
def total_of_subarrays(nums):
    n = len(nums)
    return sum(value * (i + 1) * (n - i) for i, value in enumerate(nums))

print(total_of_subarrays([1, 2, 3]), total_of_subarrays([5, -2, 4, 1]))  # 20 36

# Time Complexity: O(N) - one multiplication per element
# Space Complexity: O(1) - one sum
```

```javascript
// Approach: Contribution of each element
function totalOfSubarrays(nums) {
    const n = nums.length;
    return nums.reduce((total, value, i) => total + value * (i + 1) * (n - i), 0);
}

console.log(totalOfSubarrays([1, 2, 3]), totalOfSubarrays([5, -2, 4, 1]));  // 20 36

// Time Complexity: O(N) - one multiplication per element
// Space Complexity: O(1) - one sum
```

> **Interactive animation:** `all-t38-total` with `code 38-q1`

2. Apply many range updates

Start with `n` zeros. Each update `(l, r, v)` adds `v` to every element from `l` to `r`. Return the final array.

```text
n = 5, (1,3,2), (2,4,3), (0,2,-2)  ->  [-2, 0, 3, 5, 3]
```

<a id="38-contribution-difference-arrays-2d-prefix-sums-q2-difference-array"></a>

#### Difference array **T(N + K), S(N)**

Each update leaves two marks: "from here on `+v`" and "from here on `-v`". One pass at the end adds the marks up. Picture a tap that is opened at `l` and closed after `r`.

```python
# Approach: Difference array
from itertools import accumulate

def apply_updates(n, updates):
    diff = [0] * (n + 1)              # one extra slot for r + 1
    for l, r, v in updates:
        diff[l] += v
        diff[r + 1] -= v
    return list(accumulate(diff[:n]))

print(apply_updates(5, [(1, 3, 2), (2, 4, 3), (0, 2, -2)]))  # [-2, 0, 3, 5, 3]

# Time Complexity: O(N + K) - two marks per update and one pass
# Space Complexity: O(N) - the difference array
```

```javascript
// Approach: Difference array
function applyUpdates(n, updates) {
    const diff = Array(n + 1).fill(0);   // one extra slot for r + 1
    for (const [l, r, v] of updates) {
        diff[l] += v;
        diff[r + 1] -= v;
    }
    let running = 0;
    return diff.slice(0, n).map((d) => (running += d));
}

console.log(applyUpdates(5, [[1, 3, 2], [2, 4, 3], [0, 2, -2]]));  // [ -2, 0, 3, 5, 3 ]

// Time Complexity: O(N + K) - two marks per update and one pass
// Space Complexity: O(N) - the difference array
```

> **Interactive animation:** `all-t38-diff` with `code 38-q2`

3. Sum of any rectangle

Answer many queries for the sum of the rectangle from `(r1, c1)` to `(r2, c2)`.

```text
1 2 3
4 5 6      (1,1) to (2,2)  ->  5 + 6 + 8 + 9 = 28
7 8 9
```

<a id="38-contribution-difference-arrays-2d-prefix-sums-q3-2d-prefix-sums"></a>

#### 2D prefix sums **T(R * C + Q), S(R * C)**

Prepare once, then combine four corner values per query. The additional row and column of zeros removes all border cases.

```python
# Approach: 2D prefix sums
class RectangleSum:
    def __init__(self, grid):
        rows, cols = len(grid), len(grid[0])
        self.p = p = [[0] * (cols + 1) for _ in range(rows + 1)]
        for r in range(rows):
            for c in range(cols):
                p[r + 1][c + 1] = grid[r][c] + p[r][c + 1] + p[r + 1][c] - p[r][c]

    def query(self, r1, c1, r2, c2):
        p = self.p
        return p[r2 + 1][c2 + 1] - p[r1][c2 + 1] - p[r2 + 1][c1] + p[r1][c1]

s = RectangleSum([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
print(s.query(1, 1, 2, 2), s.query(0, 0, 2, 2), s.query(0, 2, 0, 2))  # 28 45 3

# Time Complexity: O(R * C + Q) - one build, then constant time per query
# Space Complexity: O(R * C) - the prefix table
```

```javascript
// Approach: 2D prefix sums
class RectangleSum {
    constructor(grid) {
        const p = this.p = Array.from({ length: grid.length + 1 }, () => Array(grid[0].length + 1).fill(0));
        grid.forEach((row, r) => row.forEach((value, c) => {
            p[r + 1][c + 1] = value + p[r][c + 1] + p[r + 1][c] - p[r][c];
        }));
    }

    query(r1, c1, r2, c2) {
        const { p } = this;
        return p[r2 + 1][c2 + 1] - p[r1][c2 + 1] - p[r2 + 1][c1] + p[r1][c1];
    }
}

const s = new RectangleSum([[1, 2, 3], [4, 5, 6], [7, 8, 9]]);
console.log(s.query(1, 1, 2, 2), s.query(0, 0, 2, 2), s.query(0, 2, 0, 2));  // 28 45 3

// Time Complexity: O(R * C + Q) - one build, then constant time per query
// Space Complexity: O(R * C) - the prefix table
```

> **Interactive animation:** `all-t38-rectangle` with `code 38-q3`

4. Sum of subarray minimums

Return the sum of the minimum of every subarray.

```text
[3, 1, 2, 4]  ->  17      3+1+2+4 + 1+1+2 + 1+1 + 1
```

<a id="38-contribution-difference-arrays-2d-prefix-sums-q4-contribution-with-a-monotonic-stack"></a>

#### Contribution with a monotonic stack **T(N), S(N)**

Ask each element in how many subarrays it is the minimum. It reaches left and right until a smaller element: `left choices * right choices`. A monotonic stack finds both borders. **Tip:** treat equal values as smaller on one side only, so that ties are counted once.

```python
# Approach: Contribution with a monotonic stack
def sum_of_minimums(nums):
    total, stack = 0, []
    for i in range(len(nums) + 1):
        while stack and (i == len(nums) or nums[stack[-1]] >= nums[i]):
            mid = stack.pop()                     # nums[i] ends its reach
            left = stack[-1] if stack else -1
            total += nums[mid] * (mid - left) * (i - mid)
        stack.append(i)
    return total

print(sum_of_minimums([3, 1, 2, 4]), sum_of_minimums([2, 2]))  # 17 6

# Time Complexity: O(N) - each index is pushed and popped once
# Space Complexity: O(N) - the stack
```

```javascript
// Approach: Contribution with a monotonic stack
function sumOfMinimums(nums) {
    let total = 0;
    const stack = [];
    for (let i = 0; i <= nums.length; i++) {
        while (stack.length && (i === nums.length || nums[stack.at(-1)] >= nums[i])) {
            const mid = stack.pop();              // nums[i] ends its reach
            const left = stack.at(-1) ?? -1;
            total += nums[mid] * (mid - left) * (i - mid);
        }
        stack.push(i);
    }
    return total;
}

console.log(sumOfMinimums([3, 1, 2, 4]), sumOfMinimums([2, 2]));  // 17 6

// Time Complexity: O(N) - each index is pushed and popped once
// Space Complexity: O(N) - the stack
```

> **Interactive animation:** `all-t38-minimums` with `code 38-q4`

<a id="39-voting-index-marking-shuffling"></a>

## 39. Voting, Index Marking & Shuffling

### Theory

- **Majority vote** `O(N) time, O(1) space` <!-- great -->
- **Index marking** `O(N) time, O(1) space` <!-- great -->
- **Shuffle** `O(N)` <!-- great -->

Three in-place tricks that save the memory of a hash map. Each uses something that is already there: a counter that cancels, the sign of a number, or the positions of the array itself.

<a id="39-voting-index-marking-shuffling-boyer-moore-voting"></a>

#### Boyer-Moore voting

1. The **majority element** appears more than `N / 2` times.
2. Let two different elements cancel each other out. The majority has more votes than all the others together, so it must survive.
3. Keep one **candidate** and a **count**. An equal element adds one; a different one subtracts one. At zero, the next element becomes the candidate.
4. If a majority is not guaranteed, verify the candidate in a second pass.

```text
[2, 2, 1, 1, 1, 2, 2]
 2: 1  2: 2  1: 1  1: 0  1: new candidate 1, count 1  2: 0  2: new candidate 2      -> 2
```

> **Interactive animation:** `all-t39-vote`

<a id="39-voting-index-marking-shuffling-index-marking"></a>

#### Index marking

1. If the values lie in `1..N`, each value can point to an index: value `v` belongs to index `v - 1`.
2. Mark "value `v` was seen" by making the number at that index **negative**. The size of the number stays readable with `abs`.
3. Afterwards, a positive number at index `i` means that `i + 1` never appeared.

> **Interactive animation:** `all-t39-more-marking`

<a id="39-voting-index-marking-shuffling-fisher-yates-shuffle"></a>

#### Fisher-Yates shuffle

1. Walk from the last index down. Swap each position `i` with a random index from `0..i`.
2. Each of the `N!` orders is equally likely, because there are `N * (N - 1) * ... * 1` equally likely choices.
3. Swapping every position with a random index from the **whole** array is a common mistake: `N^N` outcomes cannot be divided evenly among `N!` orders.

> **Analogy** 🗳️
>
> **Picture it — a duel between voters**
>
> Voters of different parties meet in pairs, and both leave the room. If one party has more than half of the voters, somebody from it is still in the room at the end.

> **Interactive animation:** `all-t39-more-shuffle`

<a id="39-voting-index-marking-shuffling-how-to-recognise-it"></a>

#### How to recognise it

1. "Appears more than N/2 (or N/3) times" with `O(1)` memory: voting.
2. "Numbers from 1 to N", "find duplicates or missing", "no extra space": index marking or cyclic sort (topic 47).
3. "Random order" or "random sample": Fisher-Yates.

- **Strength — Constant memory.** The input itself stores the state.
- **Weakness — Destroys or needs special input.** Marking changes the signs, and voting needs a real majority.

> **Warning**
>
> `array.sort(() => Math.random() - 0.5)` is not a fair shuffle. Some orders come up far more often than others.

> **Tip**
>
> For "more than N/3", at most two elements can qualify. Keep two candidates and always verify at the end.

> **Interview**
>
> Say whether you are allowed to modify the input. If not, restore the signs in a last pass.

### Questions

1. Majority element

Return the element that appears more than `N / 2` times. It is guaranteed to exist.

```text
[2, 2, 1, 1, 1, 2, 2]  ->  2
```

<a id="39-voting-index-marking-shuffling-q1-count-with-a-map"></a>

#### 1. Count with a map **T(N), S(N)**

The direct solution. It works for any frequency question, but it needs memory for the counts.

```python
# Approach: Count with a map
from collections import Counter

def majority(nums):
    return Counter(nums).most_common(1)[0][0]

print(majority([2, 2, 1, 1, 1, 2, 2]), majority([3]))  # 2 3

# Time Complexity: O(N) - one pass
# Space Complexity: O(N) - the counts
```

```javascript
// Approach: Count with a map
function majority(nums) {
    const counts = new Map();
    for (const value of nums) {
        counts.set(value, (counts.get(value) ?? 0) + 1);
        if (counts.get(value) > nums.length / 2) return value;
    }
}

console.log(majority([2, 2, 1, 1, 1, 2, 2]), majority([3]));  // 2 3

// Time Complexity: O(N) - one pass
// Space Complexity: O(N) - the counts
```

<a id="39-voting-index-marking-shuffling-q1-boyer-moore-voting"></a>

#### 2. Boyer-Moore voting **T(N), S(1)**

Different elements cancel in pairs. The count is the current lead of the candidate among the elements not yet cancelled.

```python
# Approach: Boyer-Moore voting
def majority(nums):
    candidate, count = None, 0
    for value in nums:
        if count == 0:
            candidate = value
        count += 1 if value == candidate else -1
    return candidate

print(majority([2, 2, 1, 1, 1, 2, 2]), majority([3]))  # 2 3

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - a candidate and a count
```

```javascript
// Approach: Boyer-Moore voting
function majority(nums) {
    let candidate = null, count = 0;
    for (const value of nums) {
        if (count === 0) candidate = value;
        count += value === candidate ? 1 : -1;
    }
    return candidate;
}

console.log(majority([2, 2, 1, 1, 1, 2, 2]), majority([3]));  // 2 3

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - a candidate and a count
```

> **Interactive animation:** `all-t39-majority` with `code 39-q1`

2. Duplicates and missing numbers in 1..N

An array of length `N` contains values from `1..N`; some appear twice and others are missing. Return the duplicates and the missing values without extra memory.

```text
[4, 3, 2, 7, 8, 2, 3, 1]  ->  duplicates [2, 3], missing [5, 6]
```

<a id="39-voting-index-marking-shuffling-q2-sign-flipping"></a>

#### Sign flipping **T(N), S(1)**

For each value go to its index. If the number there is already negative, the value was seen before. Otherwise make it negative. A second pass collects the positive positions and restores the signs.

```python
# Approach: Sign flipping
def duplicates_and_missing(nums):
    duplicates, missing = [], []
    for value in nums:
        i = abs(value) - 1
        if nums[i] < 0:
            duplicates.append(i + 1)     # this index was marked before
        else:
            nums[i] = -nums[i]
    for i, value in enumerate(nums):
        if value > 0:
            missing.append(i + 1)        # nobody pointed here
        nums[i] = abs(value)             # restore the input
    return duplicates, missing

print(duplicates_and_missing([4, 3, 2, 7, 8, 2, 3, 1]))  # ([2, 3], [5, 6])

# Time Complexity: O(N) - two passes
# Space Complexity: O(1) - not counting the output
```

```javascript
// Approach: Sign flipping
function duplicatesAndMissing(nums) {
    const duplicates = [], missing = [];
    for (const value of nums) {
        const i = Math.abs(value) - 1;
        if (nums[i] < 0) duplicates.push(i + 1);    // this index was marked before
        else nums[i] = -nums[i];
    }
    nums.forEach((value, i) => {
        if (value > 0) missing.push(i + 1);         // nobody pointed here
        nums[i] = Math.abs(value);                  // restore the input
    });
    return [duplicates, missing];
}

console.log(duplicatesAndMissing([4, 3, 2, 7, 8, 2, 3, 1]));  // [ [ 2, 3 ], [ 5, 6 ] ]

// Time Complexity: O(N) - two passes
// Space Complexity: O(1) - not counting the output
```

> **Interactive animation:** `all-t39-marking` with `code 39-q2`

3. Fair shuffle

Shuffle an array in place so that every order is equally likely. Then check the fairness by listing all outcomes.

<a id="39-voting-index-marking-shuffling-q3-fisher-yates"></a>

#### Fisher-Yates **T(N), S(1)**

Treat the array as a hat: draw one of the remaining elements and place it at the end. To test fairness without randomness, try **every** sequence of choices for three elements and count the results. The correct version reaches each of the 6 orders exactly once; the naive version cannot, because 27 is not divisible by 6.

```python
# Approach: Fisher-Yates
from collections import Counter
from itertools import product

def shuffle(items, pick):               # pick(i) returns an index from 0..i
    for i in range(len(items) - 1, 0, -1):
        j = pick(i)
        items[i], items[j] = items[j], items[i]
    return items

def naive(items, choices):              # wrong: always picks from the whole array
    for i, j in enumerate(choices):
        items[i], items[j] = items[j], items[i]
    return items

fair = Counter("".join(shuffle(list("abc"), {2: x, 1: y}.get))
               for x, y in product(range(3), range(2)))
unfair = Counter("".join(naive(list("abc"), c)) for c in product(range(3), repeat=3))
print(sorted(fair.values()), sorted(unfair.values()))  # [1, 1, 1, 1, 1, 1] [4, 4, 4, 5, 5, 5]
# in real code: shuffle(items, lambda i: random.randrange(i + 1))

# Time Complexity: O(N) - one swap per position (for the shuffle itself)
# Space Complexity: O(1) - in place
```

```javascript
// Approach: Fisher-Yates
function shuffle(items, pick) {         // pick(i) returns an index from 0..i
    for (let i = items.length - 1; i > 0; i--) {
        const j = pick(i);
        [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
}

function naive(items, choices) {        // wrong: always picks from the whole array
    choices.forEach((j, i) => {
        [items[i], items[j]] = [items[j], items[i]];
    });
    return items;
}

function tally(results) {               // how often did each order appear?
    const counts = {};
    for (const r of results) counts[r.join("")] = (counts[r.join("")] ?? 0) + 1;
    return Object.values(counts).sort();
}

const three = [0, 1, 2];
const fair = three.flatMap((x) => [0, 1].map((y) => shuffle([..."abc"], (i) => (i === 2 ? x : y))));
const unfair = three.flatMap((x) => three.flatMap((y) => three.map((z) => naive([..."abc"], [x, y, z]))));
console.log(tally(fair), tally(unfair));  // [ 1, 1, 1, 1, 1, 1 ] [ 4, 4, 4, 5, 5, 5 ]
// in real code: shuffle(items, (i) => Math.floor(Math.random() * (i + 1)))

// Time Complexity: O(N) - one swap per position (for the shuffle itself)
// Space Complexity: O(1) - in place
```

> **Interactive animation:** `all-t39-shuffle` with `code 39-q3`

<a id="40-matrix-transformations"></a>

## 40. Matrix Transformations

### Theory

- **Transpose** `O(R * C)` <!-- good -->
- **Rotate in place** `O(N^2) time, O(1) space` <!-- great -->
- **Spiral** `O(R * C)` <!-- good -->

Matrix transformations move cells according to an index rule. Once you know where cell `(r, c)` goes, the code follows directly.

1. **Transpose**: `(r, c) -> (c, r)`. Rows become columns.
2. **Rotate 90° clockwise**: `(r, c) -> (c, N - 1 - r)`. This equals transpose, then reverse each row.
3. **Rotate 90° counterclockwise**: transpose, then reverse the order of the rows.
4. **Rotate 180°**: reverse the rows, then reverse each row.
5. **Spiral**: four shrinking borders, walked in turn.

> **Interactive animation:** `all-t40-transpose`

```text
1 2 3    transpose    1 4 7    reverse rows    7 4 1
4 5 6   ---------->   2 5 8   ------------->   8 5 2     90 degrees clockwise
7 8 9                 3 6 9                    9 6 3
```

<a id="40-matrix-transformations-working-in-place"></a>

#### Working in place

1. In a **square** matrix, transpose by swapping `(r, c)` with `(c, r)`, but only for `c > r`. Swapping every cell would undo the work.
2. A matrix that is not square needs a new one, because its shape changes.
3. To mark rows and columns without extra memory, store the marks in the first row and the first column.

> **Interactive animation:** `all-t40-inplace`

```python
m = [[1, 2, 3], [4, 5, 6]]
print([list(col) for col in zip(*m)])           # transpose  # [[1, 4], [2, 5], [3, 6]]
print([list(col)[::-1] for col in zip(*m)])     # clockwise  # [[4, 1], [5, 2], [6, 3]]
```

```javascript
const m = [[1, 2, 3], [4, 5, 6]];
const transpose = (g) => g[0].map((_, c) => g.map((row) => row[c]));
console.log(JSON.stringify(transpose(m)));  // [[1,4],[2,5],[3,6]]
console.log(JSON.stringify(transpose(m).map((row) => row.reverse())));   // clockwise  // [[4,1],[5,2],[6,3]]
```

> **Interactive animation:** `code 40-c1`

> **Analogy** 🖼️
>
> **Picture it — turning a photo**
>
> Flip a square photo over its diagonal, so that top becomes left, and then mirror it left to right. Two simple flips give a quarter turn. Two flips always make a rotation.

<a id="40-matrix-transformations-how-to-approach-matrix-problems"></a>

#### How to approach matrix problems

1. Write down where `(0, 0)`, `(0, N - 1)` and one middle cell go. Then find the formula.
2. Look for a **composition** of easy steps instead of one complicated index rule.
3. For walks such as the spiral, name the four borders and shrink one after each side.
4. Test with 1 x 1, 1 x N, N x 1 and an even and an odd size.

- **Strength — Mechanical once the rule is known.** No clever data structure is needed.
- **Weakness — Off-by-one territory.** Borders and centres of odd sizes need care.

> **Warning**
>
> In the spiral, check again that rows and columns are left before you walk back. Otherwise a single row or column is read twice.

> **Interview**
>
> Offer the two-step rotation first. It is short and easy to verify; mention the four-way cycle as an alternative.

### Questions

1. Rotate an image by 90 degrees

Rotate an `N x N` matrix clockwise, in place.

<a id="40-matrix-transformations-q1-transpose-and-reverse"></a>

#### 1. Transpose and reverse **T(N^2), S(1)**

Two passes with simple swaps. After the transpose, columns read in the original order from left to right; reversing each row puts the last original row first.

```python
# Approach: Transpose and reverse
def rotate(m):
    n = len(m)
    for r in range(n):
        for c in range(r + 1, n):        # only above the diagonal
            m[r][c], m[c][r] = m[c][r], m[r][c]
    for row in m:
        row.reverse()
    return m

print(rotate([[1, 2, 3], [4, 5, 6], [7, 8, 9]]))  # [[7, 4, 1], [8, 5, 2], [9, 6, 3]]

# Time Complexity: O(N^2) - each cell is moved at most twice
# Space Complexity: O(1) - in place
```

```javascript
// Approach: Transpose and reverse
function rotate(m) {
    const n = m.length;
    for (let r = 0; r < n; r++) {
        for (let c = r + 1; c < n; c++) {            // only above the diagonal
            [m[r][c], m[c][r]] = [m[c][r], m[r][c]];
        }
    }
    m.forEach((row) => row.reverse());
    return m;
}

console.log(JSON.stringify(rotate([[1, 2, 3], [4, 5, 6], [7, 8, 9]])));  // [[7,4,1],[8,5,2],[9,6,3]]

// Time Complexity: O(N^2) - each cell is moved at most twice
// Space Complexity: O(1) - in place
```

<a id="40-matrix-transformations-q1-move-four-cells-at-a-time"></a>

#### 2. Move four cells at a time **T(N^2), S(1)**

Each cell belongs to a cycle of four positions. Rotate each cycle directly, ring by ring from the outside. Every cell is written once.

```python
# Approach: Move four cells at a time
def rotate(m):
    n = len(m)
    for r in range(n // 2):
        for c in range(r, n - 1 - r):
            saved = m[r][c]
            m[r][c] = m[n - 1 - c][r]                # left -> top
            m[n - 1 - c][r] = m[n - 1 - r][n - 1 - c]    # bottom -> left
            m[n - 1 - r][n - 1 - c] = m[c][n - 1 - r]    # right -> bottom
            m[c][n - 1 - r] = saved                  # top -> right
    return m

print(rotate([[1, 2, 3], [4, 5, 6], [7, 8, 9]]))  # [[7, 4, 1], [8, 5, 2], [9, 6, 3]]

# Time Complexity: O(N^2) - each cell is moved once
# Space Complexity: O(1) - one saved value
```

```javascript
// Approach: Move four cells at a time
function rotate(m) {
    const last = m.length - 1;
    for (let r = 0; r < m.length >> 1; r++) {
        for (let c = r; c < last - r; c++) {
            const saved = m[r][c];
            m[r][c] = m[last - c][r];                // left -> top
            m[last - c][r] = m[last - r][last - c];  // bottom -> left
            m[last - r][last - c] = m[c][last - r];  // right -> bottom
            m[c][last - r] = saved;                  // top -> right
        }
    }
    return m;
}

console.log(JSON.stringify(rotate([[1, 2, 3], [4, 5, 6], [7, 8, 9]])));  // [[7,4,1],[8,5,2],[9,6,3]]

// Time Complexity: O(N^2) - each cell is moved once
// Space Complexity: O(1) - one saved value
```

> **Interactive animation:** `all-t40-rotate` with `code 40-q1`

2. Read a matrix in spiral order

```text
1  2  3  4
5  6  7  8      ->  1 2 3 4 8 12 11 10 9 5 6 7
9 10 11 12
```

<a id="40-matrix-transformations-q2-four-shrinking-borders"></a>

#### Four shrinking borders **T(R * C), S(1)**

Walk the top row, the right column, the bottom row and the left column, and move the border inward after each. Everything outside the borders has been read.

```python
# Approach: Four shrinking borders
def spiral(m):
    out, top, bottom, left, right = [], 0, len(m) - 1, 0, len(m[0]) - 1
    while top <= bottom and left <= right:
        out += m[top][left:right + 1]
        top += 1
        out += [m[r][right] for r in range(top, bottom + 1)]
        right -= 1
        if top <= bottom:                 # a row is still left
            out += [m[bottom][c] for c in range(right, left - 1, -1)]
            bottom -= 1
        if left <= right:                 # a column is still left
            out += [m[r][left] for r in range(bottom, top - 1, -1)]
            left += 1
    return out

print(*spiral([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]))  # 1 2 3 4 8 12 11 10 9 5 6 7
print(*spiral([[1], [2], [3]]))  # 1 2 3

# Time Complexity: O(R * C) - each cell once
# Space Complexity: O(1) - four borders, not counting the output
```

```javascript
// Approach: Four shrinking borders
function spiral(m) {
    const out = [];
    let top = 0, bottom = m.length - 1, left = 0, right = m[0].length - 1;
    while (top <= bottom && left <= right) {
        for (let c = left; c <= right; c++) out.push(m[top][c]);
        top++;
        for (let r = top; r <= bottom; r++) out.push(m[r][right]);
        right--;
        if (top <= bottom) {              // a row is still left
            for (let c = right; c >= left; c--) out.push(m[bottom][c]);
            bottom--;
        }
        if (left <= right) {              // a column is still left
            for (let r = bottom; r >= top; r--) out.push(m[r][left]);
            left++;
        }
    }
    return out;
}

console.log(...spiral([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]));  // 1 2 3 4 8 12 11 10 9 5 6 7
console.log(...spiral([[1], [2], [3]]));  // 1 2 3

// Time Complexity: O(R * C) - each cell once
// Space Complexity: O(1) - four borders, not counting the output
```

> **Interactive animation:** `all-t40-spiral` with `code 40-q2`

3. Set matrix zeroes

If a cell is 0, set its whole row and column to 0. Work in place.

```text
1 1 1        1 0 1
1 0 1   ->   0 0 0
1 1 1        1 0 1
```

<a id="40-matrix-transformations-q3-first-row-and-column-as-notes"></a>

#### First row and column as notes **T(R * C), S(1)**

Writing zeros immediately would create new zeros that spread. So first take notes, and let the first row and first column hold them. **Watch out:** the first column needs a separate flag, because cell `(0, 0)` cannot serve both as a row note and as a column note. In the second pass go backward, so the notes are read before they are overwritten.

```python
# Approach: First row and column as notes
def set_zeroes(m):
    rows, cols, first_col = len(m), len(m[0]), False
    for r in range(rows):
        first_col = first_col or m[r][0] == 0
        for c in range(1, cols):
            if m[r][c] == 0:
                m[r][0] = m[0][c] = 0            # note for the row and the column
    for r in range(rows - 1, -1, -1):
        for c in range(cols - 1, 0, -1):
            if m[r][0] == 0 or m[0][c] == 0:
                m[r][c] = 0
        if first_col:
            m[r][0] = 0
    return m

print(set_zeroes([[1, 1, 1], [1, 0, 1], [1, 1, 1]]))  # [[1, 0, 1], [0, 0, 0], [1, 0, 1]]
print(set_zeroes([[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]]))  # [[0, 0, 0, 0], [0, 4, 5, 0], [0, 3, 1, 0]]

# Time Complexity: O(R * C) - two passes
# Space Complexity: O(1) - one flag
```

```javascript
// Approach: First row and column as notes
function setZeroes(m) {
    const rows = m.length, cols = m[0].length;
    let firstCol = false;
    for (let r = 0; r < rows; r++) {
        if (m[r][0] === 0) firstCol = true;
        for (let c = 1; c < cols; c++) {
            if (m[r][c] === 0) m[r][0] = m[0][c] = 0;     // note for the row and the column
        }
    }
    for (let r = rows - 1; r >= 0; r--) {
        for (let c = cols - 1; c > 0; c--) {
            if (m[r][0] === 0 || m[0][c] === 0) m[r][c] = 0;
        }
        if (firstCol) m[r][0] = 0;
    }
    return m;
}

console.log(JSON.stringify(setZeroes([[1, 1, 1], [1, 0, 1], [1, 1, 1]])));  // [[1,0,1],[0,0,0],[1,0,1]]
console.log(JSON.stringify(setZeroes([[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]])));  // [[0,0,0,0],[0,4,5,0],[0,3,1,0]]

// Time Complexity: O(R * C) - two passes
// Space Complexity: O(1) - one flag
```

> **Interactive animation:** `all-t40-zeroes` with `code 40-q3`

<a id="41-intervals-sweep-line"></a>

## 41. Intervals & Sweep Line

### Theory

- **Sort first** `O(N log N)` <!-- good -->
- **Merge or scan** `O(N)` <!-- great -->
- **Insert into a sorted list** `O(N)` <!-- good -->

An interval has a start and an end, such as a meeting from 9 to 11. Once the intervals are **sorted**, one pass from left to right usually solves the problem, because everything that can still overlap is close by.

1. **Overlap test.** `[a, b]` and `[c, d]` overlap when `a <= d` and `c <= b`. The easier way to remember it: they do **not** overlap when one ends before the other starts.
2. **Intersection** of two overlapping intervals is `[max(starts), min(ends)]`. Their union is `[min(starts), max(ends)]`.
3. **Sort by start** to merge or to insert. **Sort by end** to pick as many as possible (topic 54).
4. **Sweep line.** Turn every interval into two events, `+1` at the start and `-1` at the end. Sort the events and keep a running count.

> **Interactive animation:** `all-t41-overlap`

<a id="41-intervals-sweep-line-touching-ends"></a>

#### Touching ends

1. Does `[1, 3]` overlap `[3, 5]`? The problem decides. Merging problems usually say yes; meeting rooms usually say no.
2. In a sweep line, this is only a question of order. If touching does not count, process ends before starts at the same time.

```text
Events for [1,4] [2,5] [7,9]
time    1   2   4   5   7   9
change +1  +1  -1  -1  +1  -1
count   1   2   1   0   1   0        peak = 2
```

> **Analogy** 🚪
>
> **Picture it — a doorkeeper with a counter**
>
> The doorkeeper does not need to know who is inside. They press plus when somebody enters and minus when somebody leaves. The highest number on the counter is the number of chairs you need.

> **Interactive animation:** `all-t41-touch`

<a id="41-intervals-sweep-line-how-to-recognise-it"></a>

#### How to recognise it

1. "Merge", "insert" or "find gaps": sort by start and keep the last merged interval.
2. "Maximum at the same time", "how many rooms": sweep line, or a heap of end times.
3. "Remove as few as possible" or "attend as many as possible": greedy by end.
4. Two sorted lists of intervals: two pointers.

- **Strength — Sorting does the hard part.** After it, each interval only needs to be compared with the last one kept.
- **Weakness — Order is essential.** On unsorted input, every pair would have to be compared.

> **Warning**
>
> When merging, use `max` for the new end. `[1, 10]` followed by `[2, 3]` must stay `[1, 10]`.

> **Interview**
>
> Ask right away whether touching intervals overlap and whether the input is sorted.

### Questions

1. Merge overlapping intervals

```text
[1,3] [2,6] [8,10] [15,18]  ->  [1,6] [8,10] [15,18]
```

<a id="41-intervals-sweep-line-q1-sort-by-start-and-extend"></a>

#### Sort by start and extend **T(N log N), S(N)**

After sorting, a new interval can only overlap the **last** merged one. Either extend its end or start a new group.

```python
# Approach: Sort by start and extend
def merge(intervals):
    out = []
    for start, end in sorted(intervals):
        if out and start <= out[-1][1]:
            out[-1][1] = max(out[-1][1], end)     # overlap: extend
        else:
            out.append([start, end])
    return out

print(merge([[8, 10], [1, 3], [2, 6], [15, 18]]))  # [[1, 6], [8, 10], [15, 18]]
print(merge([[1, 10], [2, 3], [10, 11]]))  # [[1, 11]]

# Time Complexity: O(N log N) - sorting dominates
# Space Complexity: O(N) - the result
```

```javascript
// Approach: Sort by start and extend
function merge(intervals) {
    const out = [];
    for (const [start, end] of [...intervals].sort((a, b) => a[0] - b[0])) {
        const last = out.at(-1);
        if (last && start <= last[1]) last[1] = Math.max(last[1], end);   // overlap: extend
        else out.push([start, end]);
    }
    return out;
}

console.log(merge([[8, 10], [1, 3], [2, 6], [15, 18]]));  // [ [ 1, 6 ], [ 8, 10 ], [ 15, 18 ] ]
console.log(merge([[1, 10], [2, 3], [10, 11]]));  // [ [ 1, 11 ] ]

// Time Complexity: O(N log N) - sorting dominates
// Space Complexity: O(N) - the result
```

> **Interactive animation:** `all-t41-merge` with `code 41-q1`

2. Insert an interval into a sorted list

The list is sorted and has no overlaps. Insert a new interval and merge where needed.

```text
[1,2] [3,5] [6,7] [8,10] [12,16], new [4,8]  ->  [1,2] [3,10] [12,16]
```

<a id="41-intervals-sweep-line-q2-three-phases"></a>

#### Three phases **T(N), S(N)**

Copy everything that ends before the new interval starts. Absorb everything that overlaps by growing the new interval. Copy the rest. No sorting is needed.

```python
# Approach: Three phases
def insert(intervals, new):
    out, i, n = [], 0, len(intervals)
    start, end = new
    while i < n and intervals[i][1] < start:          # completely before
        out.append(intervals[i])
        i += 1
    while i < n and intervals[i][0] <= end:           # overlapping: absorb
        start = min(start, intervals[i][0])
        end = max(end, intervals[i][1])
        i += 1
    return out + [[start, end]] + intervals[i:]       # completely after

print(insert([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]))  # [[1, 2], [3, 10], [12, 16]]
print(insert([], [5, 7]))  # [[5, 7]]

# Time Complexity: O(N) - one pass
# Space Complexity: O(N) - the result
```

```javascript
// Approach: Three phases
function insert(intervals, [start, end]) {
    const out = [];
    let i = 0;
    while (i < intervals.length && intervals[i][1] < start) out.push(intervals[i++]);   // before
    while (i < intervals.length && intervals[i][0] <= end) {      // overlapping: absorb
        start = Math.min(start, intervals[i][0]);
        end = Math.max(end, intervals[i][1]);
        i++;
    }
    return [...out, [start, end], ...intervals.slice(i)];         // completely after
}

console.log(insert([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]));  // [ [ 1, 2 ], [ 3, 10 ], [ 12, 16 ] ]
console.log(insert([], [5, 7]));  // [ [ 5, 7 ] ]

// Time Complexity: O(N) - one pass
// Space Complexity: O(N) - the result
```

> **Interactive animation:** `all-t41-insert` with `code 41-q2`

3. Minimum number of meeting rooms

A room is free again at the moment a meeting ends. Return how many rooms are needed. The same problem is also known as "minimum platforms", with trains and a railway station.

```text
[0,30] [5,10] [15,20]  ->  2
```

<a id="41-intervals-sweep-line-q3-sweep-line"></a>

#### 1. Sweep line **T(N log N), S(N)**

The answer is the largest number of meetings running at once. Sort all events and count. At equal times `-1` sorts before `+1`, so a room is released before the next meeting needs it.

```python
# Approach: Sweep line
def rooms(meetings):
    events = sorted([(s, 1) for s, _ in meetings] + [(e, -1) for _, e in meetings])
    running = peak = 0
    for _, change in events:
        running += change
        peak = max(peak, running)
    return peak

print(rooms([[0, 30], [5, 10], [15, 20]]), rooms([[7, 10], [2, 4], [4, 7]]))  # 2 1

# Time Complexity: O(N log N) - sorting 2N events
# Space Complexity: O(N) - the events
```

```javascript
// Approach: Sweep line
function rooms(meetings) {
    const events = meetings.flatMap(([s, e]) => [[s, 1], [e, -1]]);
    events.sort((a, b) => a[0] - b[0] || a[1] - b[1]);      // ends first at equal times
    let running = 0, peak = 0;
    for (const [, change] of events) {
        running += change;
        peak = Math.max(peak, running);
    }
    return peak;
}

console.log(rooms([[0, 30], [5, 10], [15, 20]]), rooms([[7, 10], [2, 4], [4, 7]]));  // 2 1

// Time Complexity: O(N log N) - sorting 2N events
// Space Complexity: O(N) - the events
```

<a id="41-intervals-sweep-line-q3-min-heap-of-end-times"></a>

#### 2. Min-heap of end times **T(N log N), S(N)**

Give each meeting a room in order of start. The heap holds the end times of the occupied rooms, so its top is the room that becomes free first. If it is free, reuse it; otherwise open a new one. This version can also tell you **which** room each meeting gets.

```python
# Approach: Min-heap of end times
def rooms(meetings):
    ends = []
    for start, end in sorted(meetings):
        if ends and ends[0] <= start:
            heapq.heapreplace(ends, end)      # reuse the room that is free first
        else:
            heapq.heappush(ends, end)         # open a new room
    return len(ends)

print(rooms([[0, 30], [5, 10], [15, 20]]), rooms([[7, 10], [2, 4], [4, 7]]))  # 2 1

# Time Complexity: O(N log N) - sorting and one heap operation per meeting
# Space Complexity: O(N) - the heap
```

```javascript
// Approach: Min-heap of end times
// Helpers from topic 26: Heap
function rooms(meetings) {
    const ends = new Heap();
    for (const [start, end] of [...meetings].sort((a, b) => a[0] - b[0])) {
        if (ends.size && ends.peek() <= start) ends.pop();   // reuse the room that is free first
        ends.push(end);
    }
    return ends.size;
}

console.log(rooms([[0, 30], [5, 10], [15, 20]]), rooms([[7, 10], [2, 4], [4, 7]]));  // 2 1

// Time Complexity: O(N log N) - sorting and one heap operation per meeting
// Space Complexity: O(N) - the heap
```

> **Interactive animation:** `all-t41-rooms` with `code 41-q3`

4. Intersection of two schedules

Two people each have a sorted list of free times. Return when both are free.

```text
A: [0,2] [5,10] [13,23]     B: [1,5] [8,12] [15,24]
-> [1,2] [5,5] [8,10] [15,23]
```

<a id="41-intervals-sweep-line-q4-two-pointers"></a>

#### Two pointers **T(N + M), S(1)**

Intersect the two front intervals. Then move past the one that ends first, because nothing later can overlap it.

```python
# Approach: Two pointers
def intersect(a, b):
    out, i, j = [], 0, 0
    while i < len(a) and j < len(b):
        start = max(a[i][0], b[j][0])
        end = min(a[i][1], b[j][1])
        if start <= end:
            out.append([start, end])
        if a[i][1] < b[j][1]:
            i += 1                  # a's interval ends first
        else:
            j += 1
    return out

print(intersect([[0, 2], [5, 10], [13, 23]], [[1, 5], [8, 12], [15, 24]]))  # [[1, 2], [5, 5], [8, 10], [15, 23]]

# Time Complexity: O(N + M) - each step finishes one interval
# Space Complexity: O(1) - not counting the output
```

```javascript
// Approach: Two pointers
function intersect(a, b) {
    const out = [];
    let i = 0, j = 0;
    while (i < a.length && j < b.length) {
        const start = Math.max(a[i][0], b[j][0]);
        const end = Math.min(a[i][1], b[j][1]);
        if (start <= end) out.push([start, end]);
        if (a[i][1] < b[j][1]) i++;     // a's interval ends first
        else j++;
    }
    return out;
}

console.log(intersect([[0, 2], [5, 10], [13, 23]], [[1, 5], [8, 12], [15, 24]]));  // [ [ 1, 2 ], [ 5, 5 ], [ 8, 10 ], [ 15, 23 ] ]

// Time Complexity: O(N + M) - each step finishes one interval
// Space Complexity: O(1) - not counting the output
```

> **Interactive animation:** `all-t41-intersect` with `code 41-q4`

<a id="unit-17"></a>

## Unit 17 — Algorithms · Advanced Searching

Binary search beyond a plain sorted array.

<a id="42-rotated-jump-interpolation-search"></a>

## 42. Rotated, Jump & Interpolation Search

### Theory

- **Rotated array** `O(log N)` <!-- great -->
- **Peak** `O(log N)` <!-- great -->
- **Jump search** `O(sqrt N)` <!-- good -->
- **Interpolation, even data** `O(log log N)` <!-- great -->

Binary search needs less than a fully sorted array. It only needs a test that tells you **which half can be thrown away**. This topic covers arrays that are sorted in parts, and two other ways to skip through sorted data.

1. **Rotated sorted array**: `[4, 5, 6, 7, 0, 1, 2]`. Cut it anywhere and at least **one half is sorted**. Check whether the target lies in that half.
2. **Peak**: compare the middle with its right neighbour. The higher side must contain a peak.
3. **Jump search**: jump ahead in blocks of `sqrt(N)`, then scan one block backward.
4. **Interpolation search**: guess the position from the value, as you do in a dictionary.

> **Interactive animation:** `all-t42-halves`

<a id="42-rotated-jump-interpolation-search-jump-search"></a>

#### Jump search

1. Jumping costs `N / step` and scanning costs `step`. The sum is smallest at `step = sqrt(N)`.
2. It moves backward only once. That helps when moving back is expensive, for example on tape or in a linked list with skip pointers.

> **Interactive animation:** `all-t42-more-jump`

<a id="42-rotated-jump-interpolation-search-interpolation-search"></a>

#### Interpolation search

1. Estimate: `pos = lo + (target - A[lo]) * (hi - lo) / (A[hi] - A[lo])`.
2. On evenly spread values it needs about `log log N` steps, which is 5 for a billion elements.
3. On uneven data, such as `1, 2, 4, 8, 16, ...`, it can degrade to `O(N)`.

```text
Looking for 90 in [10, 20, ..., 100]
Binary search checks the middle, 50
Interpolation checks 0 + (90 - 10) * 9 / (100 - 10) = index 8, a direct hit
```

> **Analogy** 📚
>
> **Picture it — opening a dictionary**
>
> For "zebra" you do not open the middle; you open near the end. That is interpolation. If somebody tore the book in two and swapped the parts, you would first check which part is still in normal order. That is the rotated array.

> **Interactive animation:** `all-t42-guess`

<a id="42-rotated-jump-interpolation-search-how-to-recognise-it"></a>

#### How to recognise it

1. "Sorted, then rotated": find the sorted half.
2. "Find any peak" or "bitonic array": follow the slope upward.
3. "`O(log N)` required" while the array is not fully sorted: look for a property that differs between the two halves.

- **Strength — Logarithmic without full order.** A clear yes/no test on the middle is enough.
- **Weakness — Duplicates hurt.** In `[1, 1, 1, 0, 1]` both halves look the same, and the worst case becomes `O(N)`.

> **Warning**
>
> In the rotated search use `nums[lo] <= nums[mid]` with the equal sign. With two elements left, `lo` equals `mid`.

> **Interview**
>
> Say which half you can prove to be sorted. The rest is a simple range check.

### Questions

1. Search in a rotated sorted array

All values are different. Return the index of the target, or `-1`.

```text
[4, 5, 6, 7, 0, 1, 2], target 0  ->  4
```

<a id="42-rotated-jump-interpolation-search-q1-find-the-sorted-half"></a>

#### Find the sorted half **T(log N), S(1)**

At each step one of the halves is sorted. If the target lies between its ends, search there; otherwise search the other half.

```python
# Approach: Find the sorted half
def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:                    # left half is sorted
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        elif nums[mid] < target <= nums[hi]:         # right half is sorted
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

nums = [4, 5, 6, 7, 0, 1, 2]
print(search(nums, 0), search(nums, 3), search([3, 1], 1))  # 4 -1 1

# Time Complexity: O(log N) - half of the range is removed each time
# Space Complexity: O(1) - two bounds
```

```javascript
// Approach: Find the sorted half
function search(nums, target) {
    let lo = 0, hi = nums.length - 1;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (nums[mid] === target) return mid;
        if (nums[lo] <= nums[mid]) {                 // left half is sorted
            if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else if (nums[mid] < target && target <= nums[hi]) {   // right half is sorted
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    return -1;
}

const nums = [4, 5, 6, 7, 0, 1, 2];
console.log(search(nums, 0), search(nums, 3), search([3, 1], 1));  // 4 -1 1

// Time Complexity: O(log N) - half of the range is removed each time
// Space Complexity: O(1) - two bounds
```

> **Interactive animation:** `all-t42-rotated` with `code 42-q1`

2. Smallest element and number of rotations

Return the index of the smallest element. It equals the number of places the array was rotated.

```text
[4, 5, 6, 7, 0, 1, 2]  ->  4      [1, 2, 3]  ->  0
```

<a id="42-rotated-jump-interpolation-search-q2-compare-with-the-last-element"></a>

#### Compare with the last element **T(log N), S(1)**

Values larger than the last element belong to the front part, all others to the back part. The pattern is `true, true, true, false, false`, so this is a "first false" search. Comparing with the **last** element also handles an array that is not rotated.

```python
# Approach: Compare with the last element
def rotation_index(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1             # mid is in the larger front part
        else:
            hi = mid                 # mid may be the smallest itself
    return lo

print(rotation_index([4, 5, 6, 7, 0, 1, 2]), rotation_index([1, 2, 3]))  # 4 0

# Time Complexity: O(log N) - one binary search
# Space Complexity: O(1) - two bounds
```

```javascript
// Approach: Compare with the last element
function rotationIndex(nums) {
    let lo = 0, hi = nums.length - 1;
    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (nums[mid] > nums[hi]) lo = mid + 1;   // mid is in the larger front part
        else hi = mid;                            // mid may be the smallest itself
    }
    return lo;
}

console.log(rotationIndex([4, 5, 6, 7, 0, 1, 2]), rotationIndex([1, 2, 3]));  // 4 0

// Time Complexity: O(log N) - one binary search
// Space Complexity: O(1) - two bounds
```

> **Interactive animation:** `all-t42-minimum` with `code 42-q2`

3. Find a peak

Return the index of any element that is larger than its neighbours. Outside the array everything counts as minus infinity.

```text
[1, 2, 1, 3, 5, 6, 4]  ->  5      (index 1 would also be correct)
```

<a id="42-rotated-jump-interpolation-search-q3-walk-uphill"></a>

#### Walk uphill **T(log N), S(1)**

Compare the middle with its right neighbour. If the right one is larger, the slope goes up to the right; it must stop rising somewhere, at the latest at the end. So a peak exists on that side, although the array is not sorted at all.

```python
# Approach: Walk uphill
def find_peak(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < nums[mid + 1]:
            lo = mid + 1             # uphill to the right
        else:
            hi = mid                 # mid itself may be the peak
    return lo

print(find_peak([1, 2, 1, 3, 5, 6, 4]), find_peak([3, 2, 1]))  # 5 0

# Time Complexity: O(log N) - half of the range is removed each time
# Space Complexity: O(1) - two bounds
```

```javascript
// Approach: Walk uphill
function findPeak(nums) {
    let lo = 0, hi = nums.length - 1;
    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (nums[mid] < nums[mid + 1]) lo = mid + 1;   // uphill to the right
        else hi = mid;                                 // mid itself may be the peak
    }
    return lo;
}

console.log(findPeak([1, 2, 1, 3, 5, 6, 4]), findPeak([3, 2, 1]));  // 5 0

// Time Complexity: O(log N) - half of the range is removed each time
// Space Complexity: O(1) - two bounds
```

> **Interactive animation:** `all-t42-peak` with `code 42-q3`

4. Jump and interpolation search

Implement both and count the checks on evenly spread data.

<a id="42-rotated-jump-interpolation-search-q4-jump-search"></a>

#### 1. Jump search **T(sqrt N), S(1)**

Jump in blocks until the block's last value is large enough, then scan inside the block.

```python
# Approach: Jump search
from math import isqrt

def jump_search(nums, target):
    step, lo, checks = isqrt(len(nums)), 0, 1
    while nums[min(lo + step, len(nums)) - 1] < target:
        lo += step
        checks += 1
        if lo >= len(nums):
            return -1, checks
    for i in range(lo, min(lo + step, len(nums))):
        checks += 1
        if nums[i] == target:
            return i, checks
    return -1, checks

nums = list(range(0, 10_000, 10))        # 1000 evenly spread values
print(jump_search(nums, 7770), jump_search(nums, 5))  # (777, 29) (-1, 32)

# Time Complexity: O(sqrt N) - at most sqrt(N) jumps and sqrt(N) steps
# Space Complexity: O(1) - two indexes
```

```javascript
// Approach: Jump search
function jumpSearch(nums, target) {
    const step = Math.floor(Math.sqrt(nums.length));
    let lo = 0, checks = 1;
    while (nums[Math.min(lo + step, nums.length) - 1] < target) {
        lo += step;
        checks++;
        if (lo >= nums.length) return [-1, checks];
    }
    for (let i = lo; i < Math.min(lo + step, nums.length); i++) {
        checks++;
        if (nums[i] === target) return [i, checks];
    }
    return [-1, checks];
}

const nums = Array.from({ length: 1000 }, (_, i) => i * 10);   // evenly spread values
console.log(jumpSearch(nums, 7770), jumpSearch(nums, 5));  // [ 777, 29 ] [ -1, 32 ]

// Time Complexity: O(sqrt N) - at most sqrt(N) jumps and sqrt(N) steps
// Space Complexity: O(1) - two indexes
```

<a id="42-rotated-jump-interpolation-search-q4-interpolation-search"></a>

#### 2. Interpolation search **T(log log N) average, S(1)**

Assume the values rise in a straight line and compute where the target should be. **Watch out:** stop when the target is outside `[A[lo], A[hi]]`, and avoid a division by zero when both ends are equal.

```python
# Approach: Interpolation search
def interpolation_search(nums, target):
    lo, hi, checks = 0, len(nums) - 1, 0
    while lo <= hi and nums[lo] <= target <= nums[hi]:
        width = nums[hi] - nums[lo]
        pos = lo + (target - nums[lo]) * (hi - lo) // width if width else lo
        checks += 1
        if nums[pos] == target:
            return pos, checks
        if nums[pos] < target:
            lo = pos + 1
        else:
            hi = pos - 1
    return -1, checks

nums = list(range(0, 10_000, 10))
print(interpolation_search(nums, 7770), interpolation_search(nums, 5))  # (777, 1) (-1, 1)
powers = [2 ** i for i in range(20)]
print(interpolation_search(powers, 2 ** 17))        # uneven data: many checks  # (17, 7)

# Time Complexity: O(log log N) average - for evenly spread values; O(N) in the worst case
# Space Complexity: O(1) - two bounds
```

```javascript
// Approach: Interpolation search
function interpolationSearch(nums, target) {
    let lo = 0, hi = nums.length - 1, checks = 0;
    while (lo <= hi && nums[lo] <= target && target <= nums[hi]) {
        const width = nums[hi] - nums[lo];
        const pos = width ? lo + Math.floor(((target - nums[lo]) * (hi - lo)) / width) : lo;
        checks++;
        if (nums[pos] === target) return [pos, checks];
        if (nums[pos] < target) lo = pos + 1;
        else hi = pos - 1;
    }
    return [-1, checks];
}

const nums = Array.from({ length: 1000 }, (_, i) => i * 10);
console.log(interpolationSearch(nums, 7770), interpolationSearch(nums, 5));  // [ 777, 1 ] [ -1, 1 ]
const powers = Array.from({ length: 20 }, (_, i) => 2 ** i);
console.log(interpolationSearch(powers, 2 ** 17));   // uneven data: many checks  // [ 17, 7 ]

// Time Complexity: O(log log N) average - for evenly spread values; O(N) in the worst case
// Space Complexity: O(1) - two bounds
```

> **Interactive animation:** `all-t42-jump` with `code 42-q4`

<a id="43-binary-search-on-answer"></a>

## 43. Binary Search on Answer

### Theory

- **Time** `O(N log R)` <!-- great -->
- **Space** `O(1)` <!-- great -->
- **Needs** `a monotonic yes/no test` <!-- ok -->

Sometimes you do not search in an array but among all possible **answers**. If you can check a proposed answer quickly, and if the checks go `no, no, no, yes, yes, yes`, binary search finds the border. `R` is the size of the range of answers.

1. **Range.** Find a value that is surely too small and one that is surely enough.
2. **Check.** Write `works(x)`: is it possible with limit `x`? This is usually a simple greedy loop.
3. **Monotonic.** If `x` works, every larger value must work too (or every smaller one).
4. **Search.** Find the first `yes` for a minimum, or the last `yes` for a maximum.

> **Interactive animation:** `all-t43-border`

<a id="43-binary-search-on-answer-two-shapes"></a>

#### Two shapes

1. **Smallest value that works** ("minimise the maximum"): on yes `hi = mid`, on no `lo = mid + 1`.
2. **Largest value that works** ("maximise the minimum"): on yes `lo = mid`, on no `hi = mid - 1`, with `mid = (lo + hi + 1) // 2`.
3. The `+ 1` in the second shape is essential. Without it, `lo = mid` never ends when two values are left.

```text
Ship capacity   9   10   11 ... 14   15   16   17
works?          no  no   no     no   yes  yes  yes
                                     ^ smallest capacity that works
```

> **Interactive animation:** `all-t43-minmax`

```python
def smallest_that_works(lo, hi, works):
    while lo < hi:
        mid = (lo + hi) // 2
        if works(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo

def largest_that_works(lo, hi, works):
    while lo < hi:
        mid = (lo + hi + 1) // 2        # round up, or lo = mid never ends
        if works(mid):
            lo = mid
        else:
            hi = mid - 1
    return lo

print(smallest_that_works(0, 100, lambda x: x * x >= 50))  # 8
print(largest_that_works(0, 100, lambda x: x * x <= 50))  # 7
```

```javascript
function smallestThatWorks(lo, hi, works) {
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (works(mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

function largestThatWorks(lo, hi, works) {
    while (lo < hi) {
        const mid = Math.floor((lo + hi + 1) / 2);   // round up, or lo = mid never ends
        if (works(mid)) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}

console.log(smallestThatWorks(0, 100, (x) => x * x >= 50));  // 8
console.log(largestThatWorks(0, 100, (x) => x * x <= 50));  // 7
```

> **Interactive animation:** `code 43-c1`

> **Analogy** 🌡️
>
> **Picture it — testing how strong a rope is**
>
> Hang 50 kg on it. If it holds, no lighter weight needs a test; if it breaks, no heavier one does. Each test halves the unknown range, although nobody ever wrote a list of all weights.

<a id="43-binary-search-on-answer-how-to-recognise-it"></a>

#### How to recognise it

1. "Minimise the largest ..." or "maximise the smallest ..." is almost always this technique.
2. "Smallest speed, capacity or time such that ...".
3. Finding the best answer directly is hard, but **checking** one answer is easy.
4. The answer lies in a large numeric range, up to `10^9` or even `10^18`.

- **Strength — Turns optimising into checking.** A yes/no question is much easier than finding the best plan.
- **Weakness — Useless without monotonicity.** If the answers alternate between yes and no, the result is random.

> **Warning**
>
> Choose the lower limit with care. A ship must carry the heaviest single parcel, so start at `max(weights)` and not at 1.

> **Interview**
>
> Prove the monotonic property in one sentence: "a larger capacity can always use the same plan".

### Questions

1. Ship parcels within D days

Parcels must be shipped in order. Return the smallest ship capacity that finishes in `days` days.

```text
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], days = 5  ->  15
```

<a id="43-binary-search-on-answer-q1-binary-search-on-the-capacity"></a>

#### Binary search on the capacity **T(N log R), S(1)**

Check: load greedily and start a new day when the next parcel does not fit. The capacity lies between the heaviest parcel (one parcel per day) and the total weight (everything in one day).

```python
# Approach: Binary search on the capacity
def ship_capacity(weights, days):
    def works(capacity):
        needed, load = 1, 0
        for w in weights:
            if load + w > capacity:
                needed, load = needed + 1, 0     # start a new day
            load += w
        return needed <= days

    lo, hi = max(weights), sum(weights)
    while lo < hi:
        mid = (lo + hi) // 2
        if works(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo

print(ship_capacity([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5), ship_capacity([3, 2, 2, 4, 1, 4], 3))  # 15 6

# Time Complexity: O(N log R) - a linear check for each of log R capacities
# Space Complexity: O(1) - a few numbers
```

```javascript
// Approach: Binary search on the capacity
function shipCapacity(weights, days) {
    const works = (capacity) => {
        let needed = 1, load = 0;
        for (const w of weights) {
            if (load + w > capacity) {
                needed++;                        // start a new day
                load = 0;
            }
            load += w;
        }
        return needed <= days;
    };
    let lo = Math.max(...weights), hi = weights.reduce((a, b) => a + b, 0);
    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (works(mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

console.log(shipCapacity([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5), shipCapacity([3, 2, 2, 4, 1, 4], 3));  // 15 6

// Time Complexity: O(N log R) - a linear check for each of log R capacities
// Space Complexity: O(1) - a few numbers
```

> **Interactive animation:** `all-t43-ship` with `code 43-q1`

2. Aggressive cows

Place `k` cows in stalls at the given positions so that the smallest distance between two cows is as large as possible. Return that distance.

```text
stalls [1, 2, 4, 8, 9], k = 3  ->  3      cows at 1, 4 and 8
```

<a id="43-binary-search-on-answer-q2-binary-search-on-the-distance"></a>

#### Binary search on the distance **T(N log N + N log R), S(1)**

Here a **smaller** distance is easier, so the pattern is `yes, yes, no, no` and we want the last yes. Check: put the first cow in the first stall and each following cow in the first stall that is far enough away.

```python
# Approach: Binary search on the distance
def largest_distance(stalls, k):
    stalls = sorted(stalls)

    def works(gap):
        placed, last = 1, stalls[0]
        for s in stalls[1:]:
            if s - last >= gap:
                placed, last = placed + 1, s
        return placed >= k

    lo, hi = 1, stalls[-1] - stalls[0]
    while lo < hi:
        mid = (lo + hi + 1) // 2         # round up for "last yes"
        if works(mid):
            lo = mid
        else:
            hi = mid - 1
    return lo

print(largest_distance([1, 2, 4, 8, 9], 3), largest_distance([5, 1], 2))  # 3 4

# Time Complexity: O(N log N + N log R) - sorting plus the checks
# Space Complexity: O(1) - a few numbers
```

```javascript
// Approach: Binary search on the distance
function largestDistance(input, k) {
    const stalls = [...input].sort((a, b) => a - b);
    const works = (gap) => {
        let placed = 1, last = stalls[0];
        for (const s of stalls) {
            if (s - last >= gap) {
                placed++;
                last = s;
            }
        }
        return placed >= k;
    };
    let lo = 1, hi = stalls.at(-1) - stalls[0];
    while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;  // round up for "last yes"
        if (works(mid)) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}

console.log(largestDistance([1, 2, 4, 8, 9], 3), largestDistance([5, 1], 2));  // 3 4

// Time Complexity: O(N log N + N log R) - sorting plus the checks
// Space Complexity: O(1) - a few numbers
```

> **Interactive animation:** `all-t43-cows` with `code 43-q2`

3. Eating bananas

Koko eats `k` bananas per hour from one pile; if a pile has fewer left, she still needs the full hour. Return the smallest `k` that finishes all piles in `h` hours.

```text
piles [3, 6, 7, 11], h = 8  ->  4      hours 1 + 2 + 2 + 3 = 8
```

<a id="43-binary-search-on-answer-q3-binary-search-on-the-speed"></a>

#### Binary search on the speed **T(N log M), S(1)**

The hours for one pile are `pile / k`, rounded up. Faster eating never takes longer, so the test is monotonic. **Tip:** round up with integers: `(pile + k - 1) // k`.

```python
# Approach: Binary search on the speed
def eating_speed(piles, h):
    lo, hi = 1, max(piles)
    while lo < hi:
        k = (lo + hi) // 2
        if sum((pile + k - 1) // k for pile in piles) <= h:
            hi = k
        else:
            lo = k + 1
    return lo

print(eating_speed([3, 6, 7, 11], 8), eating_speed([30, 11, 23, 4, 20], 5))  # 4 30

# Time Complexity: O(N log M) - M is the largest pile
# Space Complexity: O(1) - a few numbers
```

```javascript
// Approach: Binary search on the speed
function eatingSpeed(piles, h) {
    let lo = 1, hi = Math.max(...piles);
    while (lo < hi) {
        const k = (lo + hi) >> 1;
        const hours = piles.reduce((sum, pile) => sum + Math.ceil(pile / k), 0);
        if (hours <= h) hi = k;
        else lo = k + 1;
    }
    return lo;
}

console.log(eatingSpeed([3, 6, 7, 11], 8), eatingSpeed([30, 11, 23, 4, 20], 5));  // 4 30

// Time Complexity: O(N log M) - M is the largest pile
// Space Complexity: O(1) - a few numbers
```

> **Interactive animation:** `all-t43-bananas` with `code 43-q3`

4. K-th smallest value in a sorted matrix

Every row and every column is sorted. Return the k-th smallest value.

```text
1  5  9
10 11 13      k = 8  ->  13
12 13 15
```

<a id="43-binary-search-on-answer-q4-count-the-values-up-to-a-limit"></a>

#### Count the values up to a limit **T(N log R), S(1)**

Search among the values, not the positions. For a proposed value, count how many cells are smaller or equal; the count grows with the value. Counting is a staircase walk (topic 3) from the bottom-left corner. **Why the answer is in the matrix:** the count can only rise at a value that really exists.

```python
# Approach: Count the values up to a limit
def kth_smallest(m, k):
    n = len(m)

    def count(limit):
        r, c, total = n - 1, 0, 0
        while r >= 0 and c < n:
            if m[r][c] <= limit:
                total += r + 1       # everything above is smaller too
                c += 1
            else:
                r -= 1
        return total

    lo, hi = m[0][0], m[-1][-1]
    while lo < hi:
        mid = (lo + hi) // 2
        if count(mid) >= k:
            hi = mid
        else:
            lo = mid + 1
    return lo

m = [[1, 5, 9], [10, 11, 13], [12, 13, 15]]
print(kth_smallest(m, 8), kth_smallest(m, 1), kth_smallest(m, 5))  # 13 1 11

# Time Complexity: O(N log R) - a staircase of 2N steps per check
# Space Complexity: O(1) - a few numbers
```

```javascript
// Approach: Count the values up to a limit
function kthSmallest(m, k) {
    const n = m.length;
    const count = (limit) => {
        let r = n - 1, c = 0, total = 0;
        while (r >= 0 && c < n) {
            if (m[r][c] <= limit) {
                total += r + 1;      // everything above is smaller too
                c++;
            } else {
                r--;
            }
        }
        return total;
    };
    let lo = m[0][0], hi = m[n - 1][n - 1];
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (count(mid) >= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

const m = [[1, 5, 9], [10, 11, 13], [12, 13, 15]];
console.log(kthSmallest(m, 8), kthSmallest(m, 1), kthSmallest(m, 5));  // 13 1 11

// Time Complexity: O(N log R) - a staircase of 2N steps per check
// Space Complexity: O(1) - a few numbers
```

> **Interactive animation:** `all-t43-kth` with `code 43-q4`

<a id="unit-18"></a>

## Unit 18 — Algorithms · Advanced Sorting

Divide-and-conquer sorts, production hybrids and sorts that never compare.

<a id="44-merge-sort-inversions"></a>

## 44. Merge Sort & Inversions

### Theory

- **Every case** `O(N log N)` <!-- good -->
- **Extra space, arrays** `O(N)` <!-- ok -->
- **Extra space, lists** `O(log N)` <!-- great -->
- **Stable** `yes` <!-- great -->

**Merge sort** splits the data in half, sorts each half recursively, and merges the two sorted halves. The hard work happens while merging, where the two front elements are compared again and again.

1. **Divide**: cut in the middle until single elements are left. One element is always sorted.
2. **Merge**: take the smaller of the two front elements, repeatedly. This costs one step per element.
3. **Cost**: `log N` levels with `N` work on each level.
4. **Stable** when equal elements are taken from the **left** half first (`<=`).

> **Interactive animation:** `all-t44-sort`

<a id="44-merge-sort-inversions-why-it-is-useful"></a>

#### Why it is useful

1. The running time is guaranteed. There is no bad input.
2. Merging reads both halves from front to back. That suits **linked lists** and **external sorting**, where the data is on disk and does not fit in memory.
3. During the merge we know a lot about pairs between the left and right half. This makes merge sort a tool for **counting pairs**, such as inversions.

```text
[5, 2, 4, 1]
split   [5, 2]  [4, 1]
split   [5] [2]  [4] [1]
merge   [2, 5]  [1, 4]
merge   [1, 2, 4, 5]
```

> **Analogy** 📑
>
> **Picture it — two sorted piles of exam papers**
>
> To combine them, compare only the two papers on top and take the smaller number. You never need to look deeper. Sorting a big pile means giving each half to a helper and merging what they bring back.

> **Interactive animation:** `all-t44-external`

<a id="44-merge-sort-inversions-counting-inversions"></a>

#### Counting inversions

1. An **inversion** is a pair `i < j` with `A[i] > A[j]`. The number of inversions measures how unsorted an array is.
2. In the merge, when an element from the right is smaller than the front of the left half, it is smaller than **all remaining** left elements. Count them all at once.
3. This gives `O(N log N)` instead of checking `N^2` pairs.

- **Strength — Predictable and stable.** Always `O(N log N)`, and equal elements keep their order.
- **Weakness — Extra memory.** Arrays need a second buffer of size `N`.

> **Warning**
>
> Do not create new slices in performance-critical code. Pass indexes and reuse one buffer.

> **Interview**
>
> Be ready for "how would you sort 100 GB with 1 GB of memory?": sort chunks of 1 GB, write them to disk, and merge them with a heap.

> **Interactive animation:** `all-t44-more-inversions`

### Questions

1. Merge sort

```text
[5, 2, 4, 7, 1, 3]  ->  [1, 2, 3, 4, 5, 7]
```

<a id="44-merge-sort-inversions-q1-split-sort-merge"></a>

#### Split, sort, merge **T(N log N), S(N)**

Trust that both recursive calls return sorted halves. What remains is the merge from topic 5, here on arrays.

```python
# Approach: Split, sort, merge
def merge_sort(nums):
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    left, right = merge_sort(nums[:mid]), merge_sort(nums[mid:])
    out, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:              # <= keeps the sort stable
            out.append(left[i])
            i += 1
        else:
            out.append(right[j])
            j += 1
    return out + left[i:] + right[j:]

print(merge_sort([5, 2, 4, 7, 1, 3]))  # [1, 2, 3, 4, 5, 7]

# Time Complexity: O(N log N) - log N levels of N steps
# Space Complexity: O(N) - the merged copies
```

```javascript
// Approach: Split, sort, merge
function mergeSort(nums) {
    if (nums.length <= 1) return nums;
    const mid = nums.length >> 1;
    const left = mergeSort(nums.slice(0, mid)), right = mergeSort(nums.slice(mid));
    const out = [];
    let i = 0, j = 0;
    while (i < left.length && j < right.length) {
        out.push(left[i] <= right[j] ? left[i++] : right[j++]);    // <= keeps the sort stable
    }
    return [...out, ...left.slice(i), ...right.slice(j)];
}

console.log(mergeSort([5, 2, 4, 7, 1, 3]));  // [ 1, 2, 3, 4, 5, 7 ]

// Time Complexity: O(N log N) - log N levels of N steps
// Space Complexity: O(N) - the merged copies
```

> **Interactive animation:** `all-t44-merge` with `code 44-q1`

2. Count inversions

```text
[2, 4, 1, 3, 5]  ->  3      (2,1) (4,1) (4,3)
```

<a id="44-merge-sort-inversions-q2-count-while-merging"></a>

#### Count while merging **T(N log N), S(N)**

Return the sorted array and the count together. Inversions inside each half are counted by the recursion; those between the halves are counted in the merge. When a right element is taken first, all remaining left elements form an inversion with it.

```python
# Approach: Count while merging
def count_inversions(nums):
    if len(nums) <= 1:
        return nums, 0
    mid = len(nums) // 2
    left, a = count_inversions(nums[:mid])
    right, b = count_inversions(nums[mid:])
    out, i, j, count = [], 0, 0, a + b
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            out.append(left[i])
            i += 1
        else:
            out.append(right[j])
            j += 1
            count += len(left) - i           # all remaining left elements are larger
    return out + left[i:] + right[j:], count

print(count_inversions([2, 4, 1, 3, 5])[1], count_inversions([3, 2, 1])[1])  # 3 3

# Time Complexity: O(N log N) - merge sort with one additional sum
# Space Complexity: O(N) - the merged copies
```

```javascript
// Approach: Count while merging
function countInversions(nums) {
    if (nums.length <= 1) return [nums, 0];
    const mid = nums.length >> 1;
    const [left, a] = countInversions(nums.slice(0, mid));
    const [right, b] = countInversions(nums.slice(mid));
    const out = [];
    let i = 0, j = 0, count = a + b;
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            out.push(left[i++]);
        } else {
            out.push(right[j++]);
            count += left.length - i;        // all remaining left elements are larger
        }
    }
    return [[...out, ...left.slice(i), ...right.slice(j)], count];
}

console.log(countInversions([2, 4, 1, 3, 5])[1], countInversions([3, 2, 1])[1]);  // 3 3

// Time Complexity: O(N log N) - merge sort with one additional sum
// Space Complexity: O(N) - the merged copies
```

> **Interactive animation:** `all-t44-inversions` with `code 44-q2`

3. Sort a linked list

```text
4 -> 2 -> 1 -> 3   ->   1 -> 2 -> 3 -> 4
```

<a id="44-merge-sort-inversions-q3-merge-sort-with-slow-and-fast-pointers"></a>

#### Merge sort with slow and fast pointers **T(N log N), S(log N)**

Merge sort never jumps to an index, so it is ideal for lists. Find the middle with two pointers (topic 12), **cut** the list there, sort both parts, and merge by relinking. No buffer is needed. **Watch out:** start `fast` one node ahead, or a list of two nodes is never split.

```python
# Approach: Merge sort with slow and fast pointers
# Helpers from topic 5: ListNode, build, to_list
def sort_list(head):
    if head is None or head.next is None:
        return head
    slow, fast = head, head.next
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    right, slow.next = slow.next, None           # cut in the middle
    a, b = sort_list(head), sort_list(right)
    dummy = tail = ListNode()
    while a and b:
        if a.val <= b.val:
            tail.next, a = a, a.next
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next

print(to_list(sort_list(build([4, 2, 1, 3]))))  # [1, 2, 3, 4]
print(to_list(sort_list(build([2, 1]))))  # [1, 2]

# Time Complexity: O(N log N) - log N levels of N steps
# Space Complexity: O(log N) - the call stack
```

```javascript
// Approach: Merge sort with slow and fast pointers
// Helpers from topic 5: ListNode, build, toList
function sortList(head) {
    if (!head || !head.next) return head;
    let slow = head, fast = head.next;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    const right = slow.next;
    slow.next = null;                            // cut in the middle
    let a = sortList(head), b = sortList(right);
    const dummy = new ListNode();
    let tail = dummy;
    while (a && b) {
        if (a.val <= b.val) {
            tail = tail.next = a;
            a = a.next;
        } else {
            tail = tail.next = b;
            b = b.next;
        }
    }
    tail.next = a ?? b;
    return dummy.next;
}

console.log(toList(sortList(build([4, 2, 1, 3]))));  // [ 1, 2, 3, 4 ]
console.log(toList(sortList(build([2, 1]))));  // [ 1, 2 ]

// Time Complexity: O(N log N) - log N levels of N steps
// Space Complexity: O(log N) - the call stack
```

> **Interactive animation:** `all-t44-list` with `code 44-q3`

<a id="45-quick-sort-3-way-partition-quickselect"></a>

## 45. Quick Sort, 3-Way Partition & Quickselect

### Theory

- **Average** `O(N log N)` <!-- good -->
- **Worst case** `O(N^2)` <!-- bad -->
- **Extra space** `O(log N)` <!-- great -->
- **Quickselect average** `O(N)` <!-- great -->
- **Stable** `no` <!-- bad -->

**Quick sort** picks one element, the **pivot**, and moves everything smaller to its left and everything larger to its right. The pivot is then in its final place, and both sides are sorted in the same way. The work happens **before** the recursive calls, and no merge is needed.

1. **Partition** is one linear pass that works in place.
2. **Good pivots** split the data roughly in half: `log N` levels, `O(N log N)`.
3. **Bad pivots** cut off only one element per level: `O(N^2)`. With the last element as pivot, this happens on sorted input.
4. **A random pivot** makes the bad case extremely unlikely for every input.

> **Interactive animation:** `all-t45-partition`

<a id="45-quick-sort-3-way-partition-quickselect-partition-schemes"></a>

#### Partition schemes

1. **Lomuto**: one pointer scans, another marks the end of the small part. Simple, but it makes more swaps, and it is slow with many equal values.
2. **Hoare**: two pointers move inward from both ends and swap wrong pairs. About three times fewer swaps. The returned index is only a border, not the pivot's final position.
3. **Three-way (Dutch national flag)**: smaller, equal, larger. Equal elements are finished at once, so many duplicates become an advantage.

```text
Three-way:   [ < pivot | = pivot | unknown | > pivot ]
              0      low       mid       high      N
```

> **Interactive animation:** `all-t45-hoare`

<a id="45-quick-sort-3-way-partition-quickselect-quickselect"></a>

#### Quickselect

1. To find the k-th smallest element you need only **one** side after each partition.
2. The expected work is `N + N/2 + N/4 + ... < 2N`, so it is `O(N)` on average.

> **Analogy** 🏫
>
> **Picture it — lining up a class by height**
>
> Pick one child. Everybody shorter goes to the left, everybody taller to the right. That child now stands in the correct place. Repeat in each group. If you always pick the tallest, only one child finds a place per round.

> **Interactive animation:** `all-t45-more-select`

<a id="45-quick-sort-3-way-partition-quickselect-quick-sort-or-merge-sort"></a>

#### Quick sort or merge sort?

1. **Arrays in memory**: quick sort is usually faster, because it works in place and uses the cache well.
2. **Stability or a guaranteed time needed, or linked lists**: merge sort.
3. Real libraries combine them: see topic 46.

- **Strength — Fast in practice.** In place, with very little work per element.
- **Weakness — No guarantee.** The worst case is quadratic, and equal elements may change their order.

> **Warning**
>
> Sort the smaller side first and loop over the larger one. Then the stack never gets deeper than `log N`, even with bad pivots.

> **Interview**
>
> When asked for the k-th largest, mention both options: a heap of size K for a stream, and quickselect for an array that is already in memory.

### Questions

1. Quick sort with Lomuto and Hoare partition

```text
[7, 2, 9, 4, 3]  ->  [2, 3, 4, 7, 9]
```

<a id="45-quick-sort-3-way-partition-quickselect-q1-lomuto-partition"></a>

#### 1. Lomuto partition **T(N log N) average, S(log N) average**

Use the last element as pivot (after swapping a random one there). `border` marks the end of the small part. At the end put the pivot on the border; it never moves again.

```python
# Approach: Lomuto partition
import random

def quick_sort(nums, lo=0, hi=None):
    hi = len(nums) - 1 if hi is None else hi
    if lo >= hi:
        return nums
    r = random.randint(lo, hi)
    nums[r], nums[hi] = nums[hi], nums[r]        # random pivot to the end
    border = lo
    for i in range(lo, hi):
        if nums[i] < nums[hi]:
            nums[i], nums[border] = nums[border], nums[i]
            border += 1
    nums[border], nums[hi] = nums[hi], nums[border]
    quick_sort(nums, lo, border - 1)
    quick_sort(nums, border + 1, hi)
    return nums

print(quick_sort([7, 2, 9, 4, 3]), quick_sort([1, 1, 1]))  # [2, 3, 4, 7, 9] [1, 1, 1]

# Time Complexity: O(N log N) average - O(N^2) in the unlikely worst case
# Space Complexity: O(log N) average - the call stack
```

```javascript
// Approach: Lomuto partition
function quickSort(nums, lo = 0, hi = nums.length - 1) {
    if (lo >= hi) return nums;
    const r = lo + Math.floor(Math.random() * (hi - lo + 1));
    [nums[r], nums[hi]] = [nums[hi], nums[r]];   // random pivot to the end
    let border = lo;
    for (let i = lo; i < hi; i++) {
        if (nums[i] < nums[hi]) {
            [nums[i], nums[border]] = [nums[border], nums[i]];
            border++;
        }
    }
    [nums[border], nums[hi]] = [nums[hi], nums[border]];
    quickSort(nums, lo, border - 1);
    quickSort(nums, border + 1, hi);
    return nums;
}

console.log(quickSort([7, 2, 9, 4, 3]), quickSort([1, 1, 1]));  // [ 2, 3, 4, 7, 9 ] [ 1, 1, 1 ]

// Time Complexity: O(N log N) average - O(N^2) in the unlikely worst case
// Space Complexity: O(log N) average - the call stack
```

<a id="45-quick-sort-3-way-partition-quickselect-q1-hoare-partition"></a>

#### 2. Hoare partition **T(N log N) average, S(log N) average**

Two pointers search inward for a pair that stands on the wrong sides, and swap it. They stop on equal elements too, which keeps the split balanced when there are many duplicates. **Watch out:** recurse on `lo..j` and `j + 1..hi`, because the pivot may be anywhere.

```python
# Approach: Hoare partition
def quick_sort(nums, lo=0, hi=None):
    hi = len(nums) - 1 if hi is None else hi
    if lo >= hi:
        return nums
    pivot, i, j = nums[(lo + hi) // 2], lo - 1, hi + 1
    while True:
        i += 1
        while nums[i] < pivot:
            i += 1
        j -= 1
        while nums[j] > pivot:
            j -= 1
        if i >= j:
            break
        nums[i], nums[j] = nums[j], nums[i]
    quick_sort(nums, lo, j)
    quick_sort(nums, j + 1, hi)
    return nums

print(quick_sort([7, 2, 9, 4, 3]), quick_sort([1, 1, 1]))  # [2, 3, 4, 7, 9] [1, 1, 1]

# Time Complexity: O(N log N) average - with fewer swaps than Lomuto
# Space Complexity: O(log N) average - the call stack
```

```javascript
// Approach: Hoare partition
function quickSort(nums, lo = 0, hi = nums.length - 1) {
    if (lo >= hi) return nums;
    const pivot = nums[(lo + hi) >> 1];
    let i = lo - 1, j = hi + 1;
    for (;;) {
        do i++; while (nums[i] < pivot);
        do j--; while (nums[j] > pivot);
        if (i >= j) break;
        [nums[i], nums[j]] = [nums[j], nums[i]];
    }
    quickSort(nums, lo, j);
    quickSort(nums, j + 1, hi);
    return nums;
}

console.log(quickSort([7, 2, 9, 4, 3]), quickSort([1, 1, 1]));  // [ 2, 3, 4, 7, 9 ] [ 1, 1, 1 ]

// Time Complexity: O(N log N) average - with fewer swaps than Lomuto
// Space Complexity: O(log N) average - the call stack
```

> **Interactive animation:** `all-t45-schemes` with `code 45-q1`

2. Sort colours: three-way partition

An array contains only 0, 1 and 2. Sort it in one pass and in place.

```text
[2, 0, 2, 1, 1, 0]  ->  [0, 0, 1, 1, 2, 2]
```

<a id="45-quick-sort-3-way-partition-quickselect-q2-three-pointers"></a>

#### Three pointers **T(N), S(1)**

Keep four zones: zeros, ones, unknown and twos. Look at `mid`: a 0 goes to the front zone, a 2 to the back zone, and a 1 stays. **Watch out:** after a swap with the back, do not move `mid`, because the element that arrived is still unknown.

```python
# Approach: Three pointers
def sort_colours(nums):
    low, mid, high = 0, 0, len(nums) - 1
    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1
            mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1                # the new nums[mid] is still unknown
    return nums

print(sort_colours([2, 0, 2, 1, 1, 0]))  # [0, 0, 1, 1, 2, 2]

# Time Complexity: O(N) - every step shrinks the unknown zone
# Space Complexity: O(1) - three indexes
```

```javascript
// Approach: Three pointers
function sortColours(nums) {
    let low = 0, mid = 0, high = nums.length - 1;
    while (mid <= high) {
        if (nums[mid] === 0) {
            [nums[low], nums[mid]] = [nums[mid], nums[low]];
            low++;
            mid++;
        } else if (nums[mid] === 1) {
            mid++;
        } else {
            [nums[mid], nums[high]] = [nums[high], nums[mid]];
            high--;                  // the new nums[mid] is still unknown
        }
    }
    return nums;
}

console.log(sortColours([2, 0, 2, 1, 1, 0]));  // [ 0, 0, 1, 1, 2, 2 ]

// Time Complexity: O(N) - every step shrinks the unknown zone
// Space Complexity: O(1) - three indexes
```

> **Interactive animation:** `all-t45-colours` with `code 45-q2`

3. K-th largest element

```text
[3, 2, 1, 5, 6, 4], k = 2  ->  5
```

<a id="45-quick-sort-3-way-partition-quickselect-q3-quickselect"></a>

#### Quickselect **T(N) average, S(1)**

The k-th largest is at index `N - k` in sorted order. Partition, then compare the pivot's position with that index and continue on one side only. The three-way partition also handles many duplicates without slowing down.

```python
# Approach: Quickselect
import random

def kth_largest(nums, k):
    want, lo, hi = len(nums) - k, 0, len(nums) - 1
    while True:
        pivot = nums[random.randint(lo, hi)]
        low, mid, high = lo, lo, hi
        while mid <= high:                       # three-way partition
            if nums[mid] < pivot:
                nums[low], nums[mid] = nums[mid], nums[low]
                low += 1
                mid += 1
            elif nums[mid] == pivot:
                mid += 1
            else:
                nums[mid], nums[high] = nums[high], nums[mid]
                high -= 1
        if want < low:
            hi = low - 1
        elif want > high:
            lo = high + 1
        else:
            return pivot                         # inside the "equal" zone

print(kth_largest([3, 2, 1, 5, 6, 4], 2), kth_largest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4))  # 5 4

# Time Complexity: O(N) average - the range shrinks by a constant factor each round
# Space Complexity: O(1) - in place, with a loop
```

```javascript
// Approach: Quickselect
function kthLargest(nums, k) {
    const want = nums.length - k;
    let lo = 0, hi = nums.length - 1;
    for (;;) {
        const pivot = nums[lo + Math.floor(Math.random() * (hi - lo + 1))];
        let low = lo, mid = lo, high = hi;
        while (mid <= high) {                    // three-way partition
            if (nums[mid] < pivot) {
                [nums[low], nums[mid]] = [nums[mid], nums[low]];
                low++;
                mid++;
            } else if (nums[mid] === pivot) {
                mid++;
            } else {
                [nums[mid], nums[high]] = [nums[high], nums[mid]];
                high--;
            }
        }
        if (want < low) hi = low - 1;
        else if (want > high) lo = high + 1;
        else return pivot;                       // inside the "equal" zone
    }
}

console.log(kthLargest([3, 2, 1, 5, 6, 4], 2), kthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4));  // 5 4

// Time Complexity: O(N) average - the range shrinks by a constant factor each round
// Space Complexity: O(1) - in place, with a loop
```

> **Interactive animation:** `all-t45-select` with `code 45-q3`

<a id="46-shell-heap-hybrid-custom-sorts"></a>

## 46. Shell, Heap, Hybrid & Custom Sorts

### Theory

- **Heap sort** `O(N log N) time, O(1) space` <!-- great -->
- **Shell sort** `about O(N^1.3)` <!-- ok -->
- **Timsort, sorted input** `O(N)` <!-- great -->
- **Built-in sorts** `O(N log N)` <!-- good -->

This topic covers the sorts that you rarely write but use every day, and how to tell a built-in sort **what order you want**.

1. **Heap sort**: build a max-heap, then swap the top to the end again and again. In place, with a guaranteed `O(N log N)`, but not stable and slower in practice than quick sort.
2. **Shell sort**: insertion sort with gaps. Far-apart elements are compared first, so a value travels long distances in few steps. The last round has gap 1.
3. **Timsort** (Python, Java objects, JavaScript engines): finds runs that are already sorted and merges them. Stable, and `O(N)` on sorted data.
4. **Introsort** (C++): quick sort that switches to heap sort when the recursion gets too deep, and to insertion sort for small parts.

> **Interactive animation:** `all-t46-shell`

```text
              worst         space      stable
Heap sort     O(N log N)    O(1)       no
Quick sort    O(N^2)        O(log N)   no
Merge sort    O(N log N)    O(N)       yes
Timsort       O(N log N)    O(N)       yes
Introsort     O(N log N)    O(log N)   no
```

<a id="46-shell-heap-hybrid-custom-sorts-custom-order"></a>

#### Custom order

1. A **key function** maps each element to a sortable value: `key=len`. Several criteria become a tuple: `key=lambda p: (-p.score, p.name)`.
2. A **comparator** compares two elements and returns a negative number, zero or a positive number: `(a, b) => a - b`.
3. A comparator must be **consistent**: if `a < b` and `b < c`, then `a < c`. Otherwise the result is undefined.
4. **Stability helps**: sort by the less important criterion first, then by the more important one.

> **Interactive animation:** `all-t46-more-largest`

```python
from functools import cmp_to_key

people = [("Bob", 85), ("Ann", 90), ("Cid", 85)]
print(sorted(people, key=lambda p: (-p[1], p[0])))              # score down, name up  # [('Ann', 90), ('Bob', 85), ('Cid', 85)]
print(sorted([3, 1, 2], key=cmp_to_key(lambda a, b: b - a)))    # with a comparator  # [3, 2, 1]
```

```javascript
const people = [["Bob", 85], ["Ann", 90], ["Cid", 85]];
console.log([...people].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])));   // score down, name up  // [ [ 'Ann', 90 ], [ 'Bob', 85 ], [ 'Cid', 85 ] ]
console.log([3, 1, 2].sort((a, b) => b - a));                                       // with a comparator  // [ 3, 2, 1 ]
```

> **Analogy** 🧹
>
> **Picture it — cleaning a very messy room**
>
> First carry large things to the right corner of the house (big gap), then to the right side of the room, and finally straighten each shelf (gap 1). The last step is quick, because everything is already close to its place. That is Shell sort.

<a id="46-shell-heap-hybrid-custom-sorts-which-one-should-i-use"></a>

#### Which one should I use?

1. **Almost always the built-in sort.** It is tested, fast and adaptive.
2. **Little memory and a strict time limit**, for example in an embedded system: heap sort.
3. **Only the first K elements**: a heap or quickselect, not a full sort.
4. **Small integers or fixed-length keys**: counting or radix sort (topic 47).

- **Strength — Combining beats purity.** Hybrids use each algorithm where it is strongest.
- **Weakness — Comparison sorts have a floor.** No sort that only compares can beat `O(N log N)` in general, because `N!` orders must be told apart.

> **Warning**
>
> In JavaScript a comparator that returns true or false, such as `(a, b) => a > b`, is wrong. It never returns a negative number.

> **Interview**
>
> Knowing what your language uses, and that it is stable, is a cheap point. Python and modern JavaScript: Timsort, stable.

### Questions

1. Heap sort

```text
[4, 10, 3, 5, 1]  ->  [1, 3, 4, 5, 10]
```

<a id="46-shell-heap-hybrid-custom-sorts-q1-max-heap-in-place"></a>

#### Max-heap in place **T(N log N), S(1)**

The array holds two zones: a heap in front and the sorted part at the end. Swap the largest element (index 0) with the last heap element, shrink the heap by one, and repair it by sifting down. **Tip:** use a **max**-heap for ascending order, because the largest element must go to the end first.

```python
# Approach: Max-heap in place
def heap_sort(a):
    def sift_down(i, size):
        while True:
            best = i
            for c in (2 * i + 1, 2 * i + 2):
                if c < size and a[c] > a[best]:
                    best = c
            if best == i:
                return
            a[i], a[best] = a[best], a[i]
            i = best

    for i in range(len(a) // 2 - 1, -1, -1):     # build a max-heap
        sift_down(i, len(a))
    for end in range(len(a) - 1, 0, -1):
        a[0], a[end] = a[end], a[0]              # the largest goes to the end
        sift_down(0, end)
    return a

print(heap_sort([4, 10, 3, 5, 1]))  # [1, 3, 4, 5, 10]

# Time Complexity: O(N log N) - N removals with log N steps each
# Space Complexity: O(1) - in place
```

```javascript
// Approach: Max-heap in place
function heapSort(a) {
    const siftDown = (i, size) => {
        for (;;) {
            let best = i;
            for (const c of [2 * i + 1, 2 * i + 2]) if (c < size && a[c] > a[best]) best = c;
            if (best === i) return;
            [a[i], a[best]] = [a[best], a[i]];
            i = best;
        }
    };
    for (let i = (a.length >> 1) - 1; i >= 0; i--) siftDown(i, a.length);   // build a max-heap
    for (let end = a.length - 1; end > 0; end--) {
        [a[0], a[end]] = [a[end], a[0]];         // the largest goes to the end
        siftDown(0, end);
    }
    return a;
}

console.log(heapSort([4, 10, 3, 5, 1]));  // [ 1, 3, 4, 5, 10 ]

// Time Complexity: O(N log N) - N removals with log N steps each
// Space Complexity: O(1) - in place
```

> **Interactive animation:** `all-t46-heap` with `code 46-q1`

2. Shell sort

```text
[9, 8, 3, 7, 5, 6, 4, 1]  ->  gaps 4, 2, 1  ->  [1, 3, 4, 5, 6, 7, 8, 9]
```

<a id="46-shell-heap-hybrid-custom-sorts-q2-insertion-sort-with-shrinking-gaps"></a>

#### Insertion sort with shrinking gaps **T(N^2) worst case, S(1)**

For gap `g`, elements `g` places apart form their own small list, and each is insertion sorted. Every round leaves the array closer to sorted, and insertion sort is fast on nearly sorted data. The code is insertion sort with `1` replaced by `gap`.

```python
# Approach: Insertion sort with shrinking gaps
def shell_sort(nums):
    gap = len(nums) // 2
    while gap:
        for i in range(gap, len(nums)):
            value, j = nums[i], i
            while j >= gap and nums[j - gap] > value:
                nums[j] = nums[j - gap]          # shift by a whole gap
                j -= gap
            nums[j] = value
        gap //= 2
    return nums

print(shell_sort([9, 8, 3, 7, 5, 6, 4, 1]))  # [1, 3, 4, 5, 6, 7, 8, 9]

# Time Complexity: O(N^2) worst case - with halving gaps; better gap sequences reach about O(N^1.3)
# Space Complexity: O(1) - in place
```

```javascript
// Approach: Insertion sort with shrinking gaps
function shellSort(nums) {
    for (let gap = nums.length >> 1; gap; gap >>= 1) {
        for (let i = gap; i < nums.length; i++) {
            const value = nums[i];
            let j = i;
            for (; j >= gap && nums[j - gap] > value; j -= gap) nums[j] = nums[j - gap];
            nums[j] = value;
        }
    }
    return nums;
}

console.log(JSON.stringify(shellSort([9, 8, 3, 7, 5, 6, 4, 1])));  // [1,3,4,5,6,7,8,9]

// Time Complexity: O(N^2) worst case - with halving gaps; better gap sequences reach about O(N^1.3)
// Space Complexity: O(1) - in place
```

> **Interactive animation:** `all-t46-shell-gaps` with `code 46-q2`

3. Largest number from concatenation

Arrange the numbers so that joining them gives the largest possible number.

```text
[3, 30, 34, 5, 9]  ->  "9534330"
```

<a id="46-shell-heap-hybrid-custom-sorts-q3-comparator-on-joined-strings"></a>

#### Comparator on joined strings **T(N log N * L), S(N * L)**

Neither numeric nor alphabetical order works: 3 must come before 30. Ask the direct question instead: is `a + b` or `b + a` larger? That comparator is consistent, so any sort can use it. **Watch out:** `[0, 0]` must give `"0"`, not `"00"`.

```python
# Approach: Comparator on joined strings
from functools import cmp_to_key

def largest_number(nums):
    words = sorted(map(str, nums), key=cmp_to_key(lambda a, b: int(b + a) - int(a + b)))
    return "0" if words[0] == "0" else "".join(words)

print(largest_number([3, 30, 34, 5, 9]), largest_number([0, 0]))  # 9534330 0

# Time Complexity: O(N log N * L) - each comparison joins strings of length L
# Space Complexity: O(N * L) - the strings
```

```javascript
// Approach: Comparator on joined strings
function largestNumber(nums) {
    const words = nums.map(String).sort((a, b) => Number(b + a) - Number(a + b));
    return words[0] === "0" ? "0" : words.join("");
}

console.log(largestNumber([3, 30, 34, 5, 9]), largestNumber([0, 0]));  // 9534330 0

// Time Complexity: O(N log N * L) - each comparison joins strings of length L
// Space Complexity: O(N * L) - the strings
```

> **Interactive animation:** `all-t46-largest` with `code 46-q3`

4. A tiny Timsort

Sort by finding ascending runs and merging them. Show how few merges nearly sorted data needs.

<a id="46-shell-heap-hybrid-custom-sorts-q4-natural-runs-and-merging"></a>

#### Natural runs and merging **T(N log R), S(N)**

Real data often contains sorted pieces, such as new entries added at the end of a sorted file. Find the runs in one pass, then merge neighbours until one is left. Real Timsort also reverses descending runs, extends short runs with insertion sort and copies long stretches at once.

```python
# Approach: Natural runs and merging
from heapq import merge

def tiny_timsort(nums):
    runs = []
    for value in nums:
        if runs and runs[-1][-1] <= value:
            runs[-1].append(value)               # the run continues
        else:
            runs.append([value])
    found = len(runs)
    while len(runs) > 1:
        runs = [list(merge(*runs[i:i + 2])) for i in range(0, len(runs), 2)]
    return runs[0] if runs else [], found

print(tiny_timsort([1, 2, 5, 9, 3, 4, 8, 7]))  # ([1, 2, 3, 4, 5, 7, 8, 9], 3)
print(tiny_timsort([1, 2, 3, 4]))  # ([1, 2, 3, 4], 1)

# Time Complexity: O(N log R) - R is the number of runs; O(N) when already sorted
# Space Complexity: O(N) - the merged copies
```

```javascript
// Approach: Natural runs and merging
function mergeTwo(a, b = []) {
    const out = [];
    let i = 0, j = 0;
    while (i < a.length && j < b.length) out.push(a[i] <= b[j] ? a[i++] : b[j++]);
    return [...out, ...a.slice(i), ...b.slice(j)];
}

function tinyTimsort(nums) {
    let runs = [];
    for (const value of nums) {
        if (runs.length && runs.at(-1).at(-1) <= value) runs.at(-1).push(value);   // the run continues
        else runs.push([value]);
    }
    const found = runs.length;
    while (runs.length > 1) {
        runs = runs.flatMap((run, i) => (i % 2 ? [] : [mergeTwo(run, runs[i + 1])]));
    }
    return [runs[0] ?? [], found];
}

console.log(JSON.stringify(tinyTimsort([1, 2, 5, 9, 3, 4, 8, 7])));  // [[1,2,3,4,5,7,8,9],3]
console.log(JSON.stringify(tinyTimsort([1, 2, 3, 4])));  // [[1,2,3,4],1]

// Time Complexity: O(N log R) - R is the number of runs; O(N) when already sorted
// Space Complexity: O(N) - the merged copies
```

> **Interactive animation:** `all-t46-timsort` with `code 46-q4`

<a id="47-counting-radix-bucket-cyclic-sort"></a>

## 47. Counting, Radix, Bucket & Cyclic Sort

### Theory

- **Counting sort** `O(N + K)` <!-- great -->
- **Radix sort** `O(D * (N + B))` <!-- great -->
- **Bucket sort** `O(N) average` <!-- great -->
- **Cyclic sort** `O(N) time, O(1) space` <!-- great -->

Sorts that compare elements cannot be faster than `O(N log N)` in general. These four do not compare at all: they use the **value itself** as an address. They need special input, and in return they are linear.

1. **Counting sort**: count how often each value occurs, then write the values back in order. `K` is the range of the values.
2. **Radix sort**: sort by the last digit, then by the next, up to the first. `D` is the number of digits and `B` the base.
3. **Bucket sort**: spread the values over buckets by range, sort each small bucket, and join them.
4. **Cyclic sort**: for values `1..N`, put each value `v` directly at index `v - 1`.

> **Interactive animation:** `all-t47-counting`

<a id="47-counting-radix-bucket-cyclic-sort-counting-sort-the-stable-version"></a>

#### Counting sort, the stable version

1. Prefix sums of the counts tell where each value's block **ends** in the output.
2. Going through the input from right to left and placing each element at the end of its block keeps equal elements in order.
3. Radix sort depends on this stability: sorting by the next digit must not destroy the order from the previous one.

```text
values [4, 2, 2, 8]     counts: 2 -> 2, 4 -> 1, 8 -> 1
Radix: 170 45 75 90 802 24 2 66
by ones      170 90 802 2 24 45 75 66
by tens      802 2 24 45 66 170 75 90
by hundreds  2 24 45 66 75 90 170 802
```

> **Analogy** 📮
>
> **Picture it — sorting letters by post code**
>
> Nobody compares two letters. Each letter goes straight into the slot for its last digit. Collect the slots, sort again by the digit before, and so on. After the first digit, the whole pile is in order.

> **Interactive animation:** `all-t47-stable`

<a id="47-counting-radix-bucket-cyclic-sort-which-one-to-choose"></a>

#### Which one to choose

1. **Small range of integers** (ages, marks, letters): counting sort.
2. **Large integers or fixed-length strings**: radix sort.
3. **Decimal numbers spread evenly**: bucket sort.
4. **Values are exactly `1..N` or `0..N`**, with questions about missing or duplicate numbers: cyclic sort.

- **Strength — Linear time.** They break the `N log N` limit because they never compare.
- **Weakness — Picky about input.** A range of a billion makes counting sort useless.

> **Warning**
>
> Negative numbers need an offset in counting sort, and a separate step in radix sort.

> **Interview**
>
> If you see "values between 0 and 100", say "counting sort is possible". It shows that you read the constraints.

### Questions

1. Counting sort

Sort integers from a small range, including negative ones.

```text
[4, -2, 2, 8, 2, -1]  ->  [-2, -1, 2, 2, 4, 8]
```

<a id="47-counting-radix-bucket-cyclic-sort-q1-count-and-place"></a>

#### Count and place **T(N + K), S(N + K)**

Shift all values by the minimum so that they start at 0. Count, turn the counts into end positions, and place the elements from right to left. For plain numbers you could simply write each value `count` times, but the stable version also works for records.

```python
# Approach: Count and place
def counting_sort(nums):
    low = min(nums)
    ends = [0] * (max(nums) - low + 1)
    for value in nums:
        ends[value - low] += 1
    for i in range(1, len(ends)):
        ends[i] += ends[i - 1]           # where each block ends
    out = [0] * len(nums)
    for value in reversed(nums):         # right to left keeps it stable
        ends[value - low] -= 1
        out[ends[value - low]] = value
    return out

print(counting_sort([4, -2, 2, 8, 2, -1]))  # [-2, -1, 2, 2, 4, 8]

# Time Complexity: O(N + K) - K is max - min + 1
# Space Complexity: O(N + K) - counts and output
```

```javascript
// Approach: Count and place
function countingSort(nums) {
    const low = Math.min(...nums);
    const ends = Array(Math.max(...nums) - low + 1).fill(0);
    for (const value of nums) ends[value - low]++;
    for (let i = 1; i < ends.length; i++) ends[i] += ends[i - 1];   // where each block ends
    const out = Array(nums.length);
    for (let i = nums.length - 1; i >= 0; i--) {                    // right to left keeps it stable
        out[--ends[nums[i] - low]] = nums[i];
    }
    return out;
}

console.log(countingSort([4, -2, 2, 8, 2, -1]));  // [ -2, -1, 2, 2, 4, 8 ]

// Time Complexity: O(N + K) - K is max - min + 1
// Space Complexity: O(N + K) - counts and output
```

> **Interactive animation:** `all-t47-place` with `code 47-q1`

2. Radix sort

```text
[170, 45, 75, 90, 802, 24, 2, 66]  ->  [2, 24, 45, 66, 75, 90, 170, 802]
```

<a id="47-counting-radix-bucket-cyclic-sort-q2-last-digit-first-lsd"></a>

#### Last digit first (LSD) **T(D * (N + 10)), S(N)**

Put the numbers into ten buckets by the current digit and collect them in order. Appending to a bucket keeps the earlier order, so each round is stable. After round `d` the numbers are sorted by their last `d` digits.

```python
# Approach: Last digit first (LSD)
def radix_sort(nums):
    place = 1
    while max(nums) // place > 0:
        buckets = [[] for _ in range(10)]
        for value in nums:
            buckets[value // place % 10].append(value)
        nums = [value for bucket in buckets for value in bucket]
        place *= 10
    return nums

print(radix_sort([170, 45, 75, 90, 802, 24, 2, 66]))  # [2, 24, 45, 66, 75, 90, 170, 802]

# Time Complexity: O(D * (N + 10)) - D rounds
# Space Complexity: O(N) - the buckets
```

```javascript
// Approach: Last digit first (LSD)
function radixSort(nums) {
    const max = Math.max(...nums);
    for (let place = 1; Math.floor(max / place) > 0; place *= 10) {
        const buckets = Array.from({ length: 10 }, () => []);
        for (const value of nums) buckets[Math.floor(value / place) % 10].push(value);
        nums = buckets.flat();
    }
    return nums;
}

console.log(JSON.stringify(radixSort([170, 45, 75, 90, 802, 24, 2, 66])));  // [2,24,45,66,75,90,170,802]

// Time Complexity: O(D * (N + 10)) - D rounds
// Space Complexity: O(N) - the buckets
```

> **Interactive animation:** `all-t47-radix` with `code 47-q2`

3. Bucket sort

Sort decimal numbers from 0 up to, but not including, 1.

```text
[0.42, 0.32, 0.77, 0.52, 0.12]  ->  [0.12, 0.32, 0.42, 0.52, 0.77]
```

<a id="47-counting-radix-bucket-cyclic-sort-q3-one-bucket-per-element"></a>

#### One bucket per element **T(N) average, S(N)**

With `N` buckets, evenly spread values give about one element per bucket. Sorting such small buckets is almost free. If all values land in the same bucket, the cost is that of the inner sort.

```python
# Approach: One bucket per element
def bucket_sort(nums):
    buckets = [[] for _ in nums]
    for value in nums:
        buckets[int(value * len(nums))].append(value)
    return [value for bucket in buckets for value in sorted(bucket)]

print(bucket_sort([0.42, 0.32, 0.77, 0.52, 0.12]))  # [0.12, 0.32, 0.42, 0.52, 0.77]

# Time Complexity: O(N) average - for evenly spread values
# Space Complexity: O(N) - the buckets
```

```javascript
// Approach: One bucket per element
function bucketSort(nums) {
    const buckets = nums.map(() => []);
    for (const value of nums) buckets[Math.floor(value * nums.length)].push(value);
    return buckets.flatMap((bucket) => bucket.sort((a, b) => a - b));
}

console.log(bucketSort([0.42, 0.32, 0.77, 0.52, 0.12]));  // [ 0.12, 0.32, 0.42, 0.52, 0.77 ]

// Time Complexity: O(N) average - for evenly spread values
// Space Complexity: O(N) - the buckets
```

> **Interactive animation:** `all-t47-bucket` with `code 47-q3`

4. Cyclic sort and the first missing positive

**a)** Sort an array that contains each of `1..N` once. **b)** Return the smallest positive integer that is missing from any array.

```text
a) [3, 1, 5, 4, 2] -> [1, 2, 3, 4, 5]        b) [3, 4, -1, 1] -> 2
```

<a id="47-counting-radix-bucket-cyclic-sort-q4-send-every-value-home"></a>

#### Send every value home **T(N), S(1)**

Value `v` belongs at index `v - 1`. While the current value is not at home, swap it there. Every swap brings at least one value home, so there are at most `N` swaps in total, although there is a loop inside a loop. For **b)**, ignore values outside `1..N`; the first index with a wrong value gives the answer. **Watch out:** compare values, not indexes, or duplicates swap forever.

```python
# Approach: Send every value home
def cyclic_sort(nums):
    for i in range(len(nums)):
        while 1 <= nums[i] <= len(nums) and nums[nums[i] - 1] != nums[i]:
            home = nums[i] - 1
            nums[i], nums[home] = nums[home], nums[i]
    return nums

def first_missing_positive(nums):
    cyclic_sort(nums)
    return next((i + 1 for i, v in enumerate(nums) if v != i + 1), len(nums) + 1)

print(cyclic_sort([3, 1, 5, 4, 2]))  # [1, 2, 3, 4, 5]
print(first_missing_positive([3, 4, -1, 1]), first_missing_positive([1, 1]), first_missing_positive([1, 2]))  # 2 2 3

# Time Complexity: O(N) - at most N swaps
# Space Complexity: O(1) - in place
```

```javascript
// Approach: Send every value home
function cyclicSort(nums) {
    for (let i = 0; i < nums.length; i++) {
        while (nums[i] >= 1 && nums[i] <= nums.length && nums[nums[i] - 1] !== nums[i]) {
            const home = nums[i] - 1;
            [nums[i], nums[home]] = [nums[home], nums[i]];
        }
    }
    return nums;
}

function firstMissingPositive(nums) {
    cyclicSort(nums);
    const i = nums.findIndex((v, k) => v !== k + 1);
    return i < 0 ? nums.length + 1 : i + 1;
}

console.log(cyclicSort([3, 1, 5, 4, 2]));  // [ 1, 2, 3, 4, 5 ]
console.log(firstMissingPositive([3, 4, -1, 1]), firstMissingPositive([1, 1]), firstMissingPositive([1, 2]));  // 2 2 3

// Time Complexity: O(N) - at most N swaps
// Space Complexity: O(1) - in place
```

> **Interactive animation:** `all-t47-cyclic` with `code 47-q4`

<a id="unit-19"></a>

## Unit 19 — Algorithms · Strings

Linear-time palindromes and pattern matching.

<a id="48-palindromes-manachers-algorithm"></a>

## 48. Palindromes & Manacher's Algorithm

### Theory

- **Expand around centres** `O(N^2) time, O(1) space` <!-- ok -->
- **Manacher** `O(N)` <!-- great -->
- **Check one string** `O(N)` <!-- good -->

A palindrome is symmetric around its **centre**. So instead of testing substrings, choose a centre and grow outward as long as both sides match.

1. **`2N - 1` centres.** Odd palindromes are centred on a letter, even ones between two letters.
2. **Expanding** from one centre costs up to `N / 2` steps, so all centres together cost `O(N^2)`.
3. **Manacher's algorithm** reuses the symmetry of a palindrome that was already found, and reaches `O(N)`.

> **Interactive animation:** `all-t48-centres`

<a id="48-palindromes-manachers-algorithm-manachers-idea"></a>

#### Manacher's idea

1. Put a separator between the letters: `abba` becomes `#a#b#b#a#`. Now every palindrome has odd length and one centre.
2. `radius[i]` is how far the palindrome around position `i` reaches.
3. Remember the palindrome that reaches **furthest right**, with its centre `C` and right border `R`.
4. A position `i` inside it has a **mirror** `2C - i` on the left. The radius there is a safe starting value, limited by `R - i`.
5. Then try to expand. Only comparisons beyond `R` can succeed, and each one moves `R` to the right. That is why the total is linear.

```text
position   0 1 2 3 4 5 6 7 8
text       # a # b # b # a #
radius     0 1 0 1 4 1 0 1 0        largest radius 4 = length of "abba"
```

> **Analogy** 🪞
>
> **Picture it — a mirror in the middle**
>
> If you stand inside a large mirrored hall, what you see on the right is a copy of what is on the left. You only need to look with your own eyes beyond the edge of the mirror.

> **Interactive animation:** `all-t48-manacher`

<a id="48-palindromes-manachers-algorithm-how-to-recognise-it"></a>

#### How to recognise it

1. "Longest palindromic **substring**" or "count palindromic substrings": centres.
2. "Longest palindromic **subsequence**": dynamic programming (topic 67), because letters may be skipped.
3. "Fewest cuts into palindromes": interval DP (topic 68).
4. Very long strings, around `10^6`: Manacher.

- **Strength — Small and direct.** Expanding around centres needs a few lines and no table.
- **Weakness — Manacher is easy to get wrong.** Write it only when `N^2` is too slow.

> **Warning**
>
> Do not forget the even centres. `"abba"` has no letter in its middle.

> **Interview**
>
> Expanding around centres is almost always accepted. Mention that Manacher does it in linear time and explain the mirror idea in one sentence.

### Questions

1. Longest palindromic substring

```text
"babad" -> "bab"      "cbbd" -> "bb"
```

<a id="48-palindromes-manachers-algorithm-q1-expand-around-every-centre"></a>

#### 1. Expand around every centre **T(N^2), S(1)**

For each index start twice: at `(i, i)` for odd and at `(i, i + 1)` for even lengths. Move both ends outward while the letters match. **Tip:** when the loop ends, the ends stand one step too far out, so the palindrome is `left + 1 .. right - 1`.

```python
# Approach: Expand around every centre
def longest_palindrome(s):
    best = ""
    for i in range(len(s)):
        for left, right in ((i, i), (i, i + 1)):
            while left >= 0 and right < len(s) and s[left] == s[right]:
                left -= 1
                right += 1
            if right - left - 1 > len(best):
                best = s[left + 1:right]
    return best

print(longest_palindrome("babad"), longest_palindrome("cbbd"))  # bab bb

# Time Complexity: O(N^2) - 2N centres with up to N / 2 steps
# Space Complexity: O(1) - two indexes
```

```javascript
// Approach: Expand around every centre
function longestPalindrome(s) {
    let best = "";
    for (let i = 0; i < s.length; i++) {
        for (let [left, right] of [[i, i], [i, i + 1]]) {
            while (left >= 0 && right < s.length && s[left] === s[right]) {
                left--;
                right++;
            }
            if (right - left - 1 > best.length) best = s.slice(left + 1, right);
        }
    }
    return best;
}

console.log(longestPalindrome("babad"), longestPalindrome("cbbd"));  // bab bb

// Time Complexity: O(N^2) - 2N centres with up to N / 2 steps
// Space Complexity: O(1) - two indexes
```

<a id="48-palindromes-manachers-algorithm-q1-manachers-algorithm"></a>

#### 2. Manacher's algorithm **T(N), S(N)**

Start each radius with the value of its mirror, then expand. In the text with separators, the radius equals the length of the palindrome in the original string, and it begins at `(centre - radius) / 2`.

```python
# Approach: Manacher's algorithm
def longest_palindrome(s):
    t = "#" + "#".join(s) + "#"
    radius = [0] * len(t)
    centre = right = 0
    for i in range(len(t)):
        if i < right:
            radius[i] = min(right - i, radius[2 * centre - i])      # copy the mirror
        r = radius[i] + 1
        while i - r >= 0 and i + r < len(t) and t[i - r] == t[i + r]:
            r += 1
        radius[i] = r - 1
        if i + radius[i] > right:
            centre, right = i, i + radius[i]
    length = max(radius)
    start = (radius.index(length) - length) // 2
    return s[start:start + length]

print(longest_palindrome("babad"), longest_palindrome("cbbd"))  # bab bb

# Time Complexity: O(N) - the right border only moves forward
# Space Complexity: O(N) - the radii
```

```javascript
// Approach: Manacher's algorithm
function longestPalindrome(s) {
    const t = "#" + [...s].join("#") + "#";
    const radius = Array(t.length).fill(0);
    let centre = 0, right = 0;
    for (let i = 0; i < t.length; i++) {
        if (i < right) radius[i] = Math.min(right - i, radius[2 * centre - i]);   // copy the mirror
        let r = radius[i] + 1;
        while (i - r >= 0 && i + r < t.length && t[i - r] === t[i + r]) r++;
        radius[i] = r - 1;
        if (i + radius[i] > right) {
            centre = i;
            right = i + radius[i];
        }
    }
    const length = Math.max(...radius);
    const start = (radius.indexOf(length) - length) / 2;
    return s.slice(start, start + length);
}

console.log(longestPalindrome("babad"), longestPalindrome("cbbd"));  // bab bb

// Time Complexity: O(N) - the right border only moves forward
// Space Complexity: O(N) - the radii
```

> **Interactive animation:** `all-t48-longest` with `code 48-q1`

2. Count palindromic substrings

```text
"aaa"  ->  6      a, a, a, aa, aa, aaa
```

<a id="48-palindromes-manachers-algorithm-q2-every-successful-expansion-is-one-palindrome"></a>

#### Every successful expansion is one palindrome **T(N^2), S(1)**

From each centre, each step outward that still matches is a new palindrome. So count the steps instead of remembering the longest.

```python
# Approach: Every successful expansion is one palindrome
def count_palindromes(s):
    count = 0
    for centre in range(2 * len(s) - 1):
        left, right = centre // 2, (centre + 1) // 2      # odd and even in one formula
        while left >= 0 and right < len(s) and s[left] == s[right]:
            count += 1
            left -= 1
            right += 1
    return count

print(count_palindromes("aaa"), count_palindromes("abc"), count_palindromes("abba"))  # 6 3 6

# Time Complexity: O(N^2) - all centres
# Space Complexity: O(1) - one counter
```

```javascript
// Approach: Every successful expansion is one palindrome
function countPalindromes(s) {
    let count = 0;
    for (let centre = 0; centre < 2 * s.length - 1; centre++) {
        let left = centre >> 1, right = (centre + 1) >> 1;   // odd and even in one formula
        while (left >= 0 && right < s.length && s[left] === s[right]) {
            count++;
            left--;
            right++;
        }
    }
    return count;
}

console.log(countPalindromes("aaa"), countPalindromes("abc"), countPalindromes("abba"));  // 6 3 6

// Time Complexity: O(N^2) - all centres
// Space Complexity: O(1) - one counter
```

> **Interactive animation:** `all-t48-count` with `code 48-q2`

3. Palindrome after deleting one letter

Return true if the string is a palindrome after removing at most one letter.

```text
"abca" -> true      "abc" -> false
```

<a id="48-palindromes-manachers-algorithm-q3-two-pointers-with-one-second-chance"></a>

#### Two pointers with one second chance **T(N), S(1)**

Move inward while the letters match. At the first mismatch one of the two letters must go: test the inner part without the left letter and without the right letter. Everything outside already matches, so two simple checks are enough.

```python
# Approach: Two pointers with one second chance
def almost_palindrome(s):
    def check(left, right):
        while left < right and s[left] == s[right]:
            left += 1
            right -= 1
        return left, right

    left, right = check(0, len(s) - 1)
    if left >= right:
        return True
    a, b = check(left + 1, right)        # drop the left letter
    c, d = check(left, right - 1)        # drop the right letter
    return a >= b or c >= d

print(almost_palindrome("abca"), almost_palindrome("abc"), almost_palindrome("deeee"))  # True False True

# Time Complexity: O(N) - one scan and at most two checks
# Space Complexity: O(1) - two indexes
```

```javascript
// Approach: Two pointers with one second chance
function almostPalindrome(s) {
    const check = (left, right) => {
        while (left < right && s[left] === s[right]) {
            left++;
            right--;
        }
        return [left, right];
    };
    const [left, right] = check(0, s.length - 1);
    if (left >= right) return true;
    const [a, b] = check(left + 1, right);       // drop the left letter
    const [c, d] = check(left, right - 1);       // drop the right letter
    return a >= b || c >= d;
}

console.log(almostPalindrome("abca"), almostPalindrome("abc"), almostPalindrome("deeee"));  // true false true

// Time Complexity: O(N) - one scan and at most two checks
// Space Complexity: O(1) - two indexes
```

> **Interactive animation:** `all-t48-almost` with `code 48-q3`

<a id="49-rabin-karp-kmp"></a>

## 49. Rabin-Karp & KMP

### Theory

- **Naive search** `O(N * M)` <!-- bad -->
- **Rabin-Karp** `O(N + M) average` <!-- great -->
- **KMP** `O(N + M) always` <!-- great -->
- **KMP space** `O(M)` <!-- good -->

Pattern matching finds a pattern of length `M` inside a text of length `N`. The simple way compares the pattern at every position. Both algorithms here avoid comparing the same letters again, in two different ways.

1. **Rabin-Karp** turns each window of the text into a number, a **rolling hash**. It compares letters only when the numbers are equal.
2. **KMP** (Knuth-Morris-Pratt) never moves backward in the text. After a mismatch, a table says how much of the pattern still fits.

> **Interactive animation:** `all-t49-naive`

<a id="49-rabin-karp-kmp-rolling-hash"></a>

#### Rolling hash

1. Read a string as a number in base `B`: `"abc" -> a * B^2 + b * B + c`, modulo a large prime.
2. **Slide** by one: subtract the letter that leaves, multiply by `B`, and add the new one. This is constant work.
3. Different strings can have the same hash, a **collision**. So check the letters when the hashes match.

> **Interactive animation:** `all-t49-more-rolling`

<a id="49-rabin-karp-kmp-the-lps-table"></a>

#### The LPS table

1. `lps[i]` is the length of the **longest proper prefix** of the pattern that is also a **suffix** of `pattern[0..i]`.
2. After `j` matched letters and a mismatch, the last `lps[j - 1]` letters of the text are already known to match the beginning of the pattern. Continue from there.
3. The table is built by matching the pattern against itself.

```text
pattern   a b a b c
lps       0 0 1 2 0

text      a b a b a b c
pattern   a b a b c              mismatch after 4 letters, lps = 2
              a b a b c          shift by 2 and keep "ab"
```

> **Analogy** 🧩
>
> **Picture it — sliding a stencil**
>
> With the simple method you move the stencil one step and check every hole again. KMP looks at the stencil itself: "my last two holes look like my first two, so I can slide further and skip those." Rabin-Karp weighs the window on a scale and looks closely only when the weight is right.

> **Interactive animation:** `all-t49-lps`

<a id="49-rabin-karp-kmp-how-to-choose"></a>

#### How to choose

1. **One pattern, guaranteed time**: KMP.
2. **Many patterns of the same length, or finding repeated substrings**: Rabin-Karp with a set of hashes.
3. **Periods, rotations, "shortest string to add"**: the LPS table.
4. **Everyday code**: the built-in `in`, `find` or `indexOf`.

- **Strength — Linear time.** Each letter of the text is handled a constant number of times.
- **Weakness — Hidden traps.** Hash collisions in one case, and off-by-one errors in the table in the other.

> **Warning**
>
> In JavaScript the product inside a hash can exceed `2^53`. Keep `modulus * base` below that limit, as in the code below, or use `BigInt`.

> **Interview**
>
> Explain KMP with the sentence "the text pointer never moves back". Then derive the table; do not recite it.

### Questions

1. Find a pattern with Rabin-Karp

Return the start indexes of all matches.

```text
text "abcabcab", pattern "cab"  ->  [2, 5]
```

<a id="49-rabin-karp-kmp-q1-rolling-hash"></a>

#### Rolling hash **T(N + M) average, S(1)**

Compute the hash of the pattern and of the first window. Slide the window with constant work. When the hashes are equal, compare the letters to rule out a collision.

```python
# Approach: Rolling hash
BASE, MOD = 257, 1_000_003

def find_all(text, pattern):
    m, high = len(pattern), pow(BASE, len(pattern) - 1, MOD)
    want = window = 0
    for i in range(m):
        want = (want * BASE + ord(pattern[i])) % MOD
        window = (window * BASE + ord(text[i])) % MOD
    out = []
    for i in range(len(text) - m + 1):
        if window == want and text[i:i + m] == pattern:     # rule out a collision
            out.append(i)
        if i + m < len(text):
            window = (window - ord(text[i]) * high) % MOD           # drop the first letter
            window = (window * BASE + ord(text[i + m])) % MOD       # add the next one
    return out

print(find_all("abcabcab", "cab"), find_all("aaaa", "aa"))  # [2, 5] [0, 1, 2]

# Time Complexity: O(N + M) average - O(N * M) if almost every window collides
# Space Complexity: O(1) - not counting the output
```

```javascript
// Approach: Rolling hash
const BASE = 257, MOD = 1_000_003;       // products stay far below 2^53

function findAll(text, pattern) {
    const m = pattern.length, out = [];
    let high = 1, want = 0, window = 0;
    for (let i = 1; i < m; i++) high = (high * BASE) % MOD;
    for (let i = 0; i < m; i++) {
        want = (want * BASE + pattern.charCodeAt(i)) % MOD;
        window = (window * BASE + text.charCodeAt(i)) % MOD;
    }
    for (let i = 0; i + m <= text.length; i++) {
        if (window === want && text.slice(i, i + m) === pattern) out.push(i);  // rule out a collision
        if (i + m < text.length) {
            const dropped = (text.charCodeAt(i) * high) % MOD;                 // drop the first letter
            window = ((window - dropped + MOD) * BASE + text.charCodeAt(i + m)) % MOD;
        }
    }
    return out;
}

console.log(findAll("abcabcab", "cab"), findAll("aaaa", "aa"));  // [ 2, 5 ] [ 0, 1, 2 ]

// Time Complexity: O(N + M) average - O(N * M) if almost every window collides
// Space Complexity: O(1) - not counting the output
```

> **Interactive animation:** `all-t49-rolling` with `code 49-q1`

2. Find a pattern with KMP

Return the start indexes of all matches, with a guaranteed linear time.

```text
text "ababcabababcab", pattern "ababc"  ->  [0, 7]
```

<a id="49-rabin-karp-kmp-q2-lps-table"></a>

#### LPS table **T(N + M), S(M)**

`j` is the number of pattern letters that currently match. On a mismatch fall back to `lps[j - 1]` instead of moving back in the text. After a full match, also fall back, so that overlapping matches are found.

```python
# Approach: LPS table
def build_lps(pattern):
    lps, j = [0] * len(pattern), 0
    for i in range(1, len(pattern)):
        while j and pattern[i] != pattern[j]:
            j = lps[j - 1]               # try the next shorter prefix
        if pattern[i] == pattern[j]:
            j += 1
        lps[i] = j
    return lps

def find_all(text, pattern):
    lps, j, out = build_lps(pattern), 0, []
    for i, ch in enumerate(text):
        while j and ch != pattern[j]:
            j = lps[j - 1]
        if ch == pattern[j]:
            j += 1
        if j == len(pattern):
            out.append(i - j + 1)
            j = lps[j - 1]               # allow overlapping matches
    return out

print(build_lps("ababc"), find_all("ababcabababcab", "ababc"))  # [0, 0, 1, 2, 0] [0, 7]
print(find_all("aaaa", "aa"))  # [0, 1, 2]

# Time Complexity: O(N + M) - j rises at most N times, so it can fall at most N times
# Space Complexity: O(M) - the table
```

```javascript
// Approach: LPS table
function buildLps(pattern) {
    const lps = Array(pattern.length).fill(0);
    for (let i = 1, j = 0; i < pattern.length; i++) {
        while (j && pattern[i] !== pattern[j]) j = lps[j - 1];    // try the next shorter prefix
        if (pattern[i] === pattern[j]) j++;
        lps[i] = j;
    }
    return lps;
}

function findAll(text, pattern) {
    const lps = buildLps(pattern), out = [];
    let j = 0;
    [...text].forEach((ch, i) => {
        while (j && ch !== pattern[j]) j = lps[j - 1];
        if (ch === pattern[j]) j++;
        if (j === pattern.length) {
            out.push(i - j + 1);
            j = lps[j - 1];              // allow overlapping matches
        }
    });
    return out;
}

console.log(buildLps("ababc"), findAll("ababcabababcab", "ababc"));  // [ 0, 0, 1, 2, 0 ] [ 0, 7 ]
console.log(findAll("aaaa", "aa"));  // [ 0, 1, 2 ]

// Time Complexity: O(N + M) - j rises at most N times, so it can fall at most N times
// Space Complexity: O(M) - the table
```

> **Interactive animation:** `all-t49-kmp` with `code 49-q2`

3. Is the string a repeated pattern?

Return the smallest string whose repetition gives `s`, and `s` itself if there is none.

```text
"abcabcabc" -> "abc"      "abab" -> "ab"      "aba" -> "aba"
```

<a id="49-rabin-karp-kmp-q3-period-from-the-lps-table"></a>

#### Period from the LPS table **T(N), S(N)**

The last entry of the table is the longest border: a prefix that is also a suffix. Shifting the string by `N - border` makes it match itself, so this is the smallest period. It is a true repetition only if it divides `N`.

```python
# Approach: Period from the LPS table
def smallest_unit(s):
    lps, j = [0] * len(s), 0
    for i in range(1, len(s)):
        while j and s[i] != s[j]:
            j = lps[j - 1]
        j += s[i] == s[j]
        lps[i] = j
    period = len(s) - lps[-1]
    return s[:period] if len(s) % period == 0 else s

print(smallest_unit("abcabcabc"), smallest_unit("abab"), smallest_unit("aba"))  # abc ab aba

# Time Complexity: O(N) - one table
# Space Complexity: O(N) - the table
```

```javascript
// Approach: Period from the LPS table
function smallestUnit(s) {
    const lps = Array(s.length).fill(0);
    for (let i = 1, j = 0; i < s.length; i++) {
        while (j && s[i] !== s[j]) j = lps[j - 1];
        if (s[i] === s[j]) j++;
        lps[i] = j;
    }
    const period = s.length - lps.at(-1);
    return s.length % period === 0 ? s.slice(0, period) : s;
}

console.log(smallestUnit("abcabcabc"), smallestUnit("abab"), smallestUnit("aba"));  // abc ab aba

// Time Complexity: O(N) - one table
// Space Complexity: O(N) - the table
```

> **Interactive animation:** `all-t49-period` with `code 49-q3`

<a id="unit-20"></a>

## Unit 20 — Algorithms · Recursion & Backtracking

Recursion as a design tool, how the runtime executes it, and systematic search.

<a id="50-recursion-patterns"></a>

## 50. Recursion Patterns

### Theory

- **Time** `calls * work per call` <!-- good -->
- **Space** `O(depth)` <!-- ok -->
- **Design question** `what does the call return?` <!-- good -->

Topic 16 introduced base case and recursive case. This topic is about **choosing the shape** of a recursion: how information flows, what a call returns, and how several functions can work together.

1. **Parameterised (top-down).** Pass a partial answer down as an argument. The base case holds the finished answer.
2. **Functional (bottom-up).** Ask for the answer of the smaller part and combine it on the way back.
3. **Multiple return values.** Return a small tuple when the parent needs more than the final answer, for example height **and** diameter.
4. **Mutual recursion.** `A` calls `B` and `B` calls `A`. Grammars have exactly this shape.

> **Interactive animation:** `all-t50-flow`

```text
sum of [3, 1, 4]
Top-down    go(0, 0) -> go(1, 3) -> go(2, 4) -> go(3, 8) -> answer 8
Bottom-up   3 + sum([1, 4]) = 3 + (1 + sum([4])) = 3 + (1 + 4) = 8
```

<a id="50-recursion-patterns-tree-rerooting"></a>

#### Tree rerooting

1. Some questions need an answer **for every node as the root**, such as the sum of distances to all other nodes. Starting a new DFS for each node costs `O(N^2)`.
2. First pass, bottom-up: answers for the original root and the subtree sizes.
3. Second pass, top-down: derive a child's answer from its parent's. Moving the root from `p` to its child `c` brings `size[c]` nodes one step closer and pushes `N - size[c]` one step away.

> **Interactive animation:** `all-t50-more-reroot`

<a id="50-recursion-patterns-recursive-descent-parsing"></a>

#### Recursive descent parsing

1. Write one function per grammar rule. The nesting of the calls is the structure of the text.
2. `expression = term { + term }`, `term = factor { * factor }`, `factor = number | ( expression )`.
3. Precedence appears by itself: `term` finishes its multiplications before `expression` adds.
4. Instead of a value, each function can return a **tree** (abstract syntax tree, AST), which is evaluated later.

> **Interactive animation:** `all-t50-more-parse`

<a id="50-recursion-patterns-folds-unfolds-and-recursion-without-names"></a>

#### Folds, unfolds and recursion without names

1. A **fold** collapses a structure to one value: `sum`, `max` and `len` are folds. `reduce` is a fold over a list.
2. An **unfold** grows a structure from a seed: counting down, or the digits of a number.
3. A function without a name can still call itself if it receives itself as an argument. The **Z combinator** does this in general. It is a curiosity that shows recursion needs no special language support.

> **Interactive animation:** `all-t50-fold`

```python
from functools import reduce

def fold(tree, leaf, node):                 # one fold for every question on nested lists
    return node([fold(x, leaf, node) for x in tree]) if isinstance(tree, list) else leaf(tree)

nested = [1, [2, [3, 4]], 5]
print(fold(nested, lambda x: x, sum), fold(nested, lambda x: 0, lambda xs: 1 + max(xs)))  # 15 3
print(reduce(lambda acc, x: acc + x, [3, 1, 4], 0))  # 8
Z = lambda f: (lambda x: f(lambda v: x(x)(v)))(lambda x: f(lambda v: x(x)(v)))
print(Z(lambda self: lambda n: 1 if n == 0 else n * self(n - 1))(5))  # 120
```

```javascript
const fold = (tree, leaf, node) =>          // one fold for every question on nested arrays
    Array.isArray(tree) ? node(tree.map((x) => fold(x, leaf, node))) : leaf(tree);

const nested = [1, [2, [3, 4]], 5];
const sum = (xs) => xs.reduce((a, b) => a + b, 0);
console.log(fold(nested, (x) => x, sum), fold(nested, () => 0, (xs) => 1 + Math.max(...xs)));  // 15 3
console.log([3, 1, 4].reduce((acc, x) => acc + x, 0));  // 8
const Z = (f) => ((x) => f((v) => x(x)(v)))((x) => f((v) => x(x)(v)));
console.log(Z((self) => (n) => (n === 0 ? 1 : n * self(n - 1)))(5));  // 120
```

> **Interactive animation:** `code 50-c1`

> **Analogy** 📨
>
> **Picture it — messages in an office**
>
> Top-down: the boss writes a note, and everybody adds a line and passes it on; the last person holds the result. Bottom-up: everybody asks their assistants, waits, and reports a summary to the boss.

> **Tip**
>
> If a function needs a value from its parent, make it a **parameter**. If the parent needs a value from the child, make it a **return value**. Global variables are usually a missing return value.

> **Warning**
>
> In Python do not use a mutable default argument such as `path=[]`. The same list is shared by all calls.

> **Interview**
>
> State the contract before coding: "this function returns the height and updates the best diameter". Then every line can be checked against it.

### Questions

1. Diameter with two return values

Return the number of edges on the longest path between any two nodes of a binary tree.

```text
[1, 2, 3, 4, 5]  ->  3      (4 - 2 - 1 - 3)
```

<a id="50-recursion-patterns-q1-return-height-and-best-together"></a>

#### Return height and best together **T(N), S(H)**

The longest path through a node uses the deepest path on each side. The parent needs only the **height**, but the answer needs the **best sum** seen so far. So return both. Computing the heights separately would cost `O(N^2)`.

```python
# Approach: Return height and best together
# Helpers from topic 9: build_tree
def diameter(root):
    def visit(node):                     # returns (height, best diameter below)
        if node is None:
            return 0, 0
        lh, lb = visit(node.left)
        rh, rb = visit(node.right)
        return 1 + max(lh, rh), max(lb, rb, lh + rh)
    return visit(root)[1]

print(diameter(build_tree([1, 2, 3, 4, 5])), diameter(build_tree([1])))  # 3 0

# Time Complexity: O(N) - each node once
# Space Complexity: O(H) - the call stack
```

```javascript
// Approach: Return height and best together
// Helpers from topic 9: buildTree
function diameter(root) {
    const visit = (node) => {            // returns [height, best diameter below]
        if (!node) return [0, 0];
        const [lh, lb] = visit(node.left);
        const [rh, rb] = visit(node.right);
        return [1 + Math.max(lh, rh), Math.max(lb, rb, lh + rh)];
    };
    return visit(root)[1];
}

console.log(diameter(buildTree([1, 2, 3, 4, 5])), diameter(buildTree([1])));  // 3 0

// Time Complexity: O(N) - each node once
// Space Complexity: O(H) - the call stack
```

> **Interactive animation:** `all-t50-diameter` with `code 50-q1`

2. Sum of distances to all nodes

For every node of a tree, return the sum of the distances to all other nodes.

```text
edges 0-1, 0-2, 2-3, 2-4, 2-5   ->   [8, 12, 6, 10, 10, 10]
```

<a id="50-recursion-patterns-q2-rerooting-in-two-passes"></a>

#### Rerooting in two passes **T(N), S(N)**

Compute the answer for node 0 and all subtree sizes bottom-up. Then walk down: moving the root to a child changes the sum by `- size[child] + (N - size[child])`.

```python
# Approach: Rerooting in two passes
def distance_sums(n, edges):
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    size, answer = [1] * n, [0] * n

    def up(u, parent):
        for v in graph[u]:
            if v != parent:
                up(v, u)
                size[u] += size[v]
                answer[u] += answer[v] + size[v]     # every node below v is one step further

    def down(u, parent):
        for v in graph[u]:
            if v != parent:
                answer[v] = answer[u] - size[v] + (n - size[v])
                down(v, u)

    up(0, -1)
    down(0, -1)
    return answer

print(distance_sums(6, [[0, 1], [0, 2], [2, 3], [2, 4], [2, 5]]))  # [8, 12, 6, 10, 10, 10]

# Time Complexity: O(N) - two traversals
# Space Complexity: O(N) - sizes, answers and the stack
```

```javascript
// Approach: Rerooting in two passes
function distanceSums(n, edges) {
    const graph = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) {
        graph[a].push(b);
        graph[b].push(a);
    }
    const size = Array(n).fill(1), answer = Array(n).fill(0);
    const up = (u, parent) => {
        for (const v of graph[u]) {
            if (v === parent) continue;
            up(v, u);
            size[u] += size[v];
            answer[u] += answer[v] + size[v];        // every node below v is one step further
        }
    };
    const down = (u, parent) => {
        for (const v of graph[u]) {
            if (v === parent) continue;
            answer[v] = answer[u] - size[v] + (n - size[v]);
            down(v, u);
        }
    };
    up(0, -1);
    down(0, -1);
    return answer;
}

console.log(distanceSums(6, [[0, 1], [0, 2], [2, 3], [2, 4], [2, 5]]));  // [ 8, 12, 6, 10, 10, 10 ]

// Time Complexity: O(N) - two traversals
// Space Complexity: O(N) - sizes, answers and the stack
```

> **Interactive animation:** `all-t50-reroot` with `code 50-q2`

3. Parse and evaluate an expression

Support `+ - * /` and brackets by recursive descent. First build a tree, then evaluate it.

```text
"2+3*(4-1)"  ->  ["+", 2, ["*", 3, ["-", 4, 1]]]  ->  11
```

<a id="50-recursion-patterns-q3-one-function-per-rule"></a>

#### One function per rule **T(N), S(D)**

`expression` and `term` are the same loop with other operators, so one helper builds both. `factor` calls `expression` again for a bracket: that is mutual recursion. The evaluator is a short recursion over the tree.

```python
# Approach: One function per rule
import re

def parse(text):
    tokens = re.findall(r"\d+|[-+*/()]", text)[::-1]     # reversed, so pop() reads the next one

    def binary(part, operators):
        left = part()
        while tokens and tokens[-1] in operators:
            left = [tokens.pop(), left, part()]          # grows to the left
        return left

    def expression():
        return binary(term, "+-")

    def term():
        return binary(factor, "*/")

    def factor():
        token = tokens.pop()
        if token != "(":
            return int(token)
        inner = expression()
        tokens.pop()                                     # the closing bracket
        return inner

    return expression()

def evaluate(tree):
    if isinstance(tree, int):
        return tree
    op, a, b = tree[0], evaluate(tree[1]), evaluate(tree[2])
    return {"+": a + b, "-": a - b, "*": a * b}[op] if op != "/" else int(a / b)

tree = parse("2+3*(4-1)")
print(tree, evaluate(tree))  # ['+', 2, ['*', 3, ['-', 4, 1]]] 11
print(evaluate(parse("20/3-1-1")))  # 4

# Time Complexity: O(N) - each token is read once
# Space Complexity: O(D) - D is the nesting depth
```

```javascript
// Approach: One function per rule
function parse(text) {
    const tokens = text.match(/\d+|[-+*/()]/g).reverse();    // reversed, so pop() reads the next one
    const binary = (part, operators) => {
        let left = part();
        while (tokens.length && operators.includes(tokens.at(-1))) {
            left = [tokens.pop(), left, part()];             // grows to the left
        }
        return left;
    };
    const expression = () => binary(term, "+-");
    const term = () => binary(factor, "*/");
    const factor = () => {
        const token = tokens.pop();
        if (token !== "(") return Number(token);
        const inner = expression();
        tokens.pop();                                        // the closing bracket
        return inner;
    };
    return expression();
}

function evaluate(tree) {
    if (typeof tree === "number") return tree;
    const [op, a, b] = [tree[0], evaluate(tree[1]), evaluate(tree[2])];
    return { "+": a + b, "-": a - b, "*": a * b, "/": Math.trunc(a / b) }[op];
}

const tree = parse("2+3*(4-1)");
console.log(JSON.stringify(tree), evaluate(tree));  // ["+",2,["*",3,["-",4,1]]] 11
console.log(evaluate(parse("20/3-1-1")));  // 4

// Time Complexity: O(N) - each token is read once
// Space Complexity: O(D) - D is the nesting depth
```

> **Interactive animation:** `all-t50-parse` with `code 50-q3`

<a id="51-tail-calls-trampolines-recursion-to-iteration"></a>

## 51. Tail Calls, Trampolines & Recursion to Iteration

### Theory

- **Recursion depth** `O(N) frames` <!-- bad -->
- **Tail call with TCO** `O(1) frames` <!-- great -->
- **Trampoline** `O(1) frames` <!-- great -->
- **Explicit stack** `O(N) on the heap` <!-- good -->

Deep recursion fails because the call stack is small. This topic shows how to remove that limit: tail calls, trampolines, and a systematic way to turn any recursion into a loop with your own stack.

1. **Tail call.** The recursive call is the **last action**. Nothing is left to do afterwards, so the current frame is no longer needed.
2. `return n * fact(n - 1)` is **not** a tail call: the multiplication comes later. `return fact(n - 1, acc * n)` is one.
3. **Tail call optimisation (TCO)** reuses the frame. Scheme and some other languages guarantee it. Python never does it, and among JavaScript engines only Safari's does.
4. So in Python and JavaScript, **convert it yourself**: a tail-recursive function is a `while` loop in disguise.

> **Interactive animation:** `all-t51-tail`

<a id="51-tail-calls-trampolines-recursion-to-iteration-trampolines-and-continuations"></a>

#### Trampolines and continuations

1. A **trampoline** is a loop that keeps calling. The function does not call itself; it **returns a small function** that describes the next step. The stack never grows.
2. **Continuation-passing style (CPS)**: every function gets another argument, "what to do with the result". Every call becomes a tail call, even in a tree recursion. Together with a trampoline, this makes any recursion safe.

> **Interactive animation:** `all-t51-more-trampoline`

<a id="51-tail-calls-trampolines-recursion-to-iteration-from-recursion-to-iteration"></a>

#### From recursion to iteration

1. **Tail recursion**: a loop that updates the parameters.
2. **Work before the calls (preorder)**: a stack of arguments. Push the right child first, so the left one is processed first.
3. **Work after the calls (postorder)**: store a **state** with each frame: "just entered" or "children are done". This handles every recursion.

```text
Recursive call     push a frame with the arguments and state 0
Return address     the state: which step comes next
Local variables    fields of the frame
Return value       a variable "result", read by the frame below
```

> **Analogy** 🎯
>
> **Picture it — leaving notes instead of waiting**
>
> Recursion is a person waiting on the phone until the other side has finished. A tail call hangs up and says "just report to my boss". A trampoline is a coordinator with one phone: each helper only says who should be called next.

> **Interactive animation:** `all-t51-own-stack`

<a id="51-tail-calls-trampolines-recursion-to-iteration-when-does-it-matter"></a>

#### When does it matter?

1. Depth `O(log N)`, as in balanced trees and merge sort: plain recursion is fine.
2. Depth `O(N)` with large `N`: linked lists, chains, DFS on big graphs. Convert it.
3. For readability, keep the recursion whenever the depth is safe.

- **Strength — No depth limit.** The heap holds millions of frames, while the call stack holds thousands.
- **Weakness — Harder to read.** An explicit state machine hides an idea that recursion shows directly.

> **Warning**
>
> Raising `sys.setrecursionlimit` in Python only moves the wall. With a very high limit the interpreter itself can crash.

> **Interview**
>
> If asked "can you do it without recursion?", start from the frame: what would the call stack remember here? Those are the fields to push.

### Questions

1. Sum to N in four styles

Return `1 + 2 + ... + n` for `n = 100,000` without a stack overflow.

<a id="51-tail-calls-trampolines-recursion-to-iteration-q1-tail-form-then-a-loop"></a>

#### 1. Tail form, then a loop **T(N), S(1)**

Move the pending addition into a parameter `total`. Then nothing is left after the call, and the function becomes a loop: parameters turn into variables and the call turns into an update.

```python
# Approach: Tail form, then a loop
def total_tail(n, total=0):              # tail call, but Python still uses N frames
    return total if n == 0 else total_tail(n - 1, total + n)

def total_loop(n):
    total = 0
    while n:                             # same parameters, updated in place
        n, total = n - 1, total + n
    return total

print(total_tail(100), total_loop(100_000))  # 5050 5000050000

# Time Complexity: O(N) - one step per number
# Space Complexity: O(1) - two variables
```

```javascript
// Approach: Tail form, then a loop
function totalTail(n, total = 0) {       // tail call, but most engines still use N frames
    return n === 0 ? total : totalTail(n - 1, total + n);
}

function totalLoop(n) {
    let total = 0;
    while (n) [n, total] = [n - 1, total + n];   // same parameters, updated in place
    return total;
}

console.log(totalTail(100), totalLoop(100_000));  // 5050 5000050000

// Time Complexity: O(N) - one step per number
// Space Complexity: O(1) - two variables
```

<a id="51-tail-calls-trampolines-recursion-to-iteration-q1-trampoline"></a>

#### 2. Trampoline **T(N), S(1)**

Return a function for the next step instead of calling it. The trampoline runs steps until a real value appears. This keeps the recursive style and needs only one frame.

```python
# Approach: Trampoline
def trampoline(step):
    while callable(step):
        step = step()                    # run one step, get the next one
    return step

def total(n, acc=0):
    return acc if n == 0 else lambda: total(n - 1, acc + n)

print(trampoline(total(100)), trampoline(total(100_000)))  # 5050 5000050000

# Time Complexity: O(N) - one bounce per number
# Space Complexity: O(1) - one frame at a time
```

```javascript
// Approach: Trampoline
function trampoline(step) {
    while (typeof step === "function") step = step();   // run one step, get the next one
    return step;
}

const total = (n, acc = 0) => (n === 0 ? acc : () => total(n - 1, acc + n));

console.log(trampoline(total(100)), trampoline(total(100_000)));  // 5050 5000050000

// Time Complexity: O(N) - one bounce per number
// Space Complexity: O(1) - one frame at a time
```

> **Interactive animation:** `all-t51-trampoline` with `code 51-q1`

2. Factorial in continuation-passing style

Write a factorial in which every call is a tail call, although the multiplication comes after the recursive result.

<a id="51-tail-calls-trampolines-recursion-to-iteration-q2-pass-the-rest-of-the-work-along"></a>

#### Pass the rest of the work along **T(N), S(N)**

The argument `k` says what to do with the answer. For `n`, wrap it: "take the smaller answer, multiply by `n`, then go on with `k`". The pending work moves from the call stack into a chain of small functions on the heap. The trampoline executes them one by one.

```python
# Approach: Pass the rest of the work along
def trampoline(step):
    while callable(step):
        step = step()
    return step

def factorial(n, k=lambda result: result):
    if n == 0:
        return lambda: k(1)
    return lambda: factorial(n - 1, lambda small: lambda: k(n * small))

print(trampoline(factorial(5)), len(str(trampoline(factorial(1000)))))  # 120 2568

# Time Complexity: O(N) - two bounces per number
# Space Complexity: O(N) - the chain of continuations, on the heap
```

```javascript
// Approach: Pass the rest of the work along
function trampoline(step) {
    while (typeof step === "function") step = step();
    return step;
}

const factorial = (n, k = (result) => result) => (n === 0n
    ? () => k(1n)
    : () => factorial(n - 1n, (small) => () => k(n * small)));

console.log(String(trampoline(factorial(5n))), String(trampoline(factorial(1000n))).length);  // 120 2568

// Time Complexity: O(N) - two bounces per number
// Space Complexity: O(N) - the chain of continuations, on the heap
```

> **Interactive animation:** `all-t51-cps` with `code 51-q2`

3. Postorder without recursion

Compute the height of a very deep tree (100,000 levels) with an explicit stack.

<a id="51-tail-calls-trampolines-recursion-to-iteration-q3-frames-with-a-state"></a>

#### Frames with a state **T(N), S(H)**

Each entry is `(node, children done?)`. On the first visit push the node again with "done", then push its children. When the "done" entry appears, both child results are ready. This is exactly what the call stack does, so it works for every recursion on trees.

```python
# Approach: Frames with a state
def height(children, root):
    """children: dict from node to the list of its children"""
    result, stack = {}, [(root, False)]
    while stack:
        node, done = stack.pop()
        kids = children.get(node, [])
        if done:
            result[node] = 1 + max((result[k] for k in kids), default=0)
        else:
            stack.append((node, True))               # come back after the children
            stack.extend((k, False) for k in kids)
    return result[root]

print(height({"a": ["b", "c"], "c": ["d"]}, "a"))  # 3
print(height({i: [i + 1] for i in range(99_999)}, 0))  # 100000

# Time Complexity: O(N) - each node is pushed twice
# Space Complexity: O(H) - frames on the heap
```

```javascript
// Approach: Frames with a state
function height(children, root) {        // children: Map from node to the array of its children
    const result = new Map(), stack = [[root, false]];
    while (stack.length) {
        const [node, done] = stack.pop();
        const kids = children.get(node) ?? [];
        if (done) {
            result.set(node, 1 + Math.max(0, ...kids.map((k) => result.get(k))));
        } else {
            stack.push([node, true]);                // come back after the children
            for (const k of kids) stack.push([k, false]);
        }
    }
    return result.get(root);
}

console.log(height(new Map([["a", ["b", "c"]], ["c", ["d"]]]), "a"));  // 3
console.log(height(new Map(Array.from({ length: 99_999 }, (_, i) => [i, [i + 1]])), 0));  // 100000

// Time Complexity: O(N) - each node is pushed twice
// Space Complexity: O(H) - frames on the heap
```

> **Interactive animation:** `all-t51-frames` with `code 51-q3`

<a id="52-subsets-combinations-permutations"></a>

## 52. Subsets, Combinations & Permutations

### Theory

- **Subsets** `O(N * 2^N)` <!-- bad -->
- **Permutations** `O(N * N!)` <!-- bad -->
- **Space** `O(N)` <!-- good -->
- **Largest practical N** `about 20 and 10` <!-- ok -->

**Backtracking** builds a solution step by step. At every step it tries one choice, explores everything that follows from it, and then **undoes** the choice to try the next one. It is a depth-first search over a **decision tree**.

1. **Choose**: add an option to the current path.
2. **Explore**: recurse with the smaller problem.
3. **Unchoose**: remove the option. The state is now exactly as before.
4. **Record** the path when it is complete. Store a **copy**, because the path keeps changing.

> **Interactive animation:** `all-t52-pattern`

<a id="52-subsets-combinations-permutations-two-ways-to-draw-the-tree"></a>

#### Two ways to draw the tree

1. **Include or exclude**: one level per element with two branches. The leaves are the subsets.
2. **Pick the next element**: every node is a result, and the loop starts after the last chosen index. This makes skipping duplicates easy.

```text
Pick next, for [1, 2, 3]
                 []
        /         |       \
      [1]        [2]      [3]
     /   \        |
  [1,2] [1,3]   [2,3]
    |
 [1,2,3]                   8 nodes = 2^3 subsets
```

> **Interactive animation:** `all-t52-two-trees`

<a id="52-subsets-combinations-permutations-duplicates"></a>

#### Duplicates

1. Sort the input, so that equal values stand together.
2. On the **same level** of the tree, skip a value that equals the previous one: `if i > start and nums[i] == nums[i - 1]: continue`.
3. On a deeper level the same value is allowed, because it is another copy.

> **Interactive animation:** `all-t52-dups`

<a id="52-subsets-combinations-permutations-where-does-the-loop-start"></a>

#### Where does the loop start?

1. **Combinations, each element once**: `i + 1`.
2. **Combinations with reuse**: `i`.
3. **Permutations**: `0`, together with a "used" mark.

> **Analogy** 🌿
>
> **Picture it — a maze with a ball of thread**
>
> Go into a corridor and unroll the thread. At a dead end, roll it back to the last junction and take the next corridor. Rolling back is "unchoose"; without it you would not know where you are.

- **Strength — Complete and memory friendly.** It finds every solution and stores only one path at a time.
- **Weakness — Exponential.** Without pruning it is limited to small inputs. If you only need a count or an optimum, think of dynamic programming.

> **Warning**
>
> The most common bug is storing `path` instead of `path[:]`. All results then point to the same list, which is empty at the end.

> **Tip**
>
> Prune early: with sorted candidates, stop the loop as soon as the next candidate is larger than what remains.

> **Interview**
>
> Draw the first two levels of the decision tree before coding. Say what one node means and how many children it has.

> **Interactive animation:** `all-t52-start`

### Questions

1. Subsets with duplicates

Return all different subsets of an array that may contain equal values.

```text
[1, 2, 2]  ->  [] [1] [1,2] [1,2,2] [2] [2,2]
```

<a id="52-subsets-combinations-permutations-q1-pick-the-next-element"></a>

#### Pick the next element **T(N * 2^N), S(N)**

Every node of the tree is a subset, so record the path at once. After sorting, skip equal values on the same level: the branch that begins with the second 2 would repeat the first one.

```python
# Approach: Pick the next element
def subsets(nums):
    nums, out, path = sorted(nums), [], []

    def explore(start):
        out.append(path[:])
        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue                 # the same value on this level again
            path.append(nums[i])         # choose
            explore(i + 1)               # explore
            path.pop()                   # unchoose

    explore(0)
    return out

print(subsets([1, 2, 2]))  # [[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]
print(len(subsets([1, 2, 3])))  # 8

# Time Complexity: O(N * 2^N) - up to 2^N subsets, each copied
# Space Complexity: O(N) - the path, not counting the output
```

```javascript
// Approach: Pick the next element
function subsets(input) {
    const nums = [...input].sort((a, b) => a - b), out = [], path = [];
    const explore = (start) => {
        out.push([...path]);
        for (let i = start; i < nums.length; i++) {
            if (i > start && nums[i] === nums[i - 1]) continue;   // same value on this level
            path.push(nums[i]);          // choose
            explore(i + 1);              // explore
            path.pop();                  // unchoose
        }
    };
    explore(0);
    return out;
}

console.log(JSON.stringify(subsets([1, 2, 2])));  // [[],[1],[1,2],[1,2,2],[2],[2,2]]
console.log(subsets([1, 2, 3]).length);  // 8

// Time Complexity: O(N * 2^N) - up to 2^N subsets, each copied
// Space Complexity: O(N) - the path, not counting the output
```

> **Interactive animation:** `all-t52-subsets` with `code 52-q1`

2. Combination sum

Return all combinations of candidates that add up to the target. Each candidate may be used any number of times.

```text
[2, 3, 6, 7], target 7  ->  [2, 2, 3] [7]
```

<a id="52-subsets-combinations-permutations-q2-reuse-and-prune"></a>

#### Reuse and prune **T(2^T), S(T)**

Because reuse is allowed, the next call starts at the **same** index `i`. Never going back to smaller indexes prevents `[2, 3, 2]` as a second version of `[2, 2, 3]`. With sorted candidates, stop as soon as one is too large.

```python
# Approach: Reuse and prune
def combination_sum(candidates, target):
    candidates, out, path = sorted(candidates), [], []

    def explore(start, left):
        if left == 0:
            out.append(path[:])
            return
        for i in range(start, len(candidates)):
            if candidates[i] > left:
                break                            # all later ones are larger too
            path.append(candidates[i])
            explore(i, left - candidates[i])     # i, not i + 1: reuse is allowed
            path.pop()

    explore(0, target)
    return out

print(combination_sum([2, 3, 6, 7], 7), combination_sum([2, 3, 5], 8))  # [[2, 2, 3], [7]] [[2, 2, 2, 2], [2, 3, 3], [3, 5]]

# Time Complexity: O(2^T) - T = target / smallest candidate bounds the depth; an upper bound for the tree
# Space Complexity: O(T) - the longest path
```

```javascript
// Approach: Reuse and prune
function combinationSum(input, target) {
    const candidates = [...input].sort((a, b) => a - b), out = [], path = [];
    const explore = (start, left) => {
        if (left === 0) {
            out.push([...path]);
            return;
        }
        for (let i = start; i < candidates.length && candidates[i] <= left; i++) {
            path.push(candidates[i]);
            explore(i, left - candidates[i]);    // i, not i + 1: reuse is allowed
            path.pop();
        }
    };
    explore(0, target);
    return out;
}

console.log(JSON.stringify(combinationSum([2, 3, 6, 7], 7)), JSON.stringify(combinationSum([2, 3, 5], 8)));  // [[2,2,3],[7]] [[2,2,2,2],[2,3,3],[3,5]]

// Time Complexity: O(2^T) - T = target / smallest candidate bounds the depth; an upper bound for the tree
// Space Complexity: O(T) - the longest path
```

> **Interactive animation:** `all-t52-combination` with `code 52-q2`

3. All permutations

```text
[1, 2, 3]  ->  6 orders
```

<a id="52-subsets-combinations-permutations-q3-used-marks"></a>

#### 1. Used marks **T(N * N!), S(N)**

Each level fills one position and tries every element that is not used yet. The results come out in sorted order if the input is sorted.

```python
# Approach: Used marks
def permutations(nums):
    out, path, used = [], [], [False] * len(nums)

    def explore():
        if len(path) == len(nums):
            out.append(path[:])
            return
        for i, value in enumerate(nums):
            if used[i]:
                continue
            used[i] = True
            path.append(value)
            explore()
            path.pop()
            used[i] = False

    explore()
    return out

print(sorted(permutations([1, 2, 3])))  # [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]

# Time Complexity: O(N * N!) - N! orders, each copied
# Space Complexity: O(N) - the path and the marks
```

```javascript
// Approach: Used marks
function permutations(nums) {
    const out = [], path = [], used = Array(nums.length).fill(false);
    const explore = () => {
        if (path.length === nums.length) {
            out.push([...path]);
            return;
        }
        nums.forEach((value, i) => {
            if (used[i]) return;
            used[i] = true;
            path.push(value);
            explore();
            path.pop();
            used[i] = false;
        });
    };
    explore();
    return out;
}

console.log(JSON.stringify(permutations([1, 2, 3]).sort()));  // [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]

// Time Complexity: O(N * N!) - N! orders, each copied
// Space Complexity: O(N) - the path and the marks
```

<a id="52-subsets-combinations-permutations-q3-swap-in-place"></a>

#### 2. Swap in place **T(N * N!), S(N)**

Positions before `k` are fixed. Swap each remaining element into position `k`, recurse, and swap back. No marks and no path are needed, but the order of the results is not sorted.

```python
# Approach: Swap in place
def permutations(nums):
    out = []

    def explore(k):
        if k == len(nums):
            out.append(nums[:])
            return
        for i in range(k, len(nums)):
            nums[k], nums[i] = nums[i], nums[k]
            explore(k + 1)
            nums[k], nums[i] = nums[i], nums[k]      # swap back

    explore(0)
    return out

print(sorted(permutations([1, 2, 3])))  # [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]

# Time Complexity: O(N * N!) - N! orders, each copied
# Space Complexity: O(N) - the call stack
```

```javascript
// Approach: Swap in place
function permutations(nums) {
    const out = [];
    const explore = (k) => {
        if (k === nums.length) {
            out.push([...nums]);
            return;
        }
        for (let i = k; i < nums.length; i++) {
            [nums[k], nums[i]] = [nums[i], nums[k]];
            explore(k + 1);
            [nums[k], nums[i]] = [nums[i], nums[k]];     // swap back
        }
    };
    explore(0);
    return out;
}

console.log(JSON.stringify(permutations([1, 2, 3]).sort()));  // [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]

// Time Complexity: O(N * N!) - N! orders, each copied
// Space Complexity: O(N) - the call stack
```

> **Interactive animation:** `all-t52-permutations` with `code 52-q3`

4. Split a string into palindromes

Return every way to cut the string so that each part is a palindrome.

```text
"aab"  ->  ["a", "a", "b"]  ["aa", "b"]
```

<a id="52-subsets-combinations-permutations-q4-choose-the-next-cut"></a>

#### Choose the next cut **T(N * 2^N), S(N)**

At each position try every end for the next part. Continue only if the part is a palindrome, which prunes the tree strongly. The state is only the start index.

```python
# Approach: Choose the next cut
def partitions(s):
    out, path = [], []

    def explore(start):
        if start == len(s):
            out.append(path[:])
            return
        for end in range(start + 1, len(s) + 1):
            part = s[start:end]
            if part == part[::-1]:               # prune everything else
                path.append(part)
                explore(end)
                path.pop()

    explore(0)
    return out

print(partitions("aab"))  # [['a', 'a', 'b'], ['aa', 'b']]

# Time Complexity: O(N * 2^N) - up to 2^(N-1) ways to cut
# Space Complexity: O(N) - the path
```

```javascript
// Approach: Choose the next cut
function partitions(s) {
    const out = [], path = [];
    const explore = (start) => {
        if (start === s.length) {
            out.push([...path]);
            return;
        }
        for (let end = start + 1; end <= s.length; end++) {
            const part = s.slice(start, end);
            if (part === [...part].reverse().join("")) {     // prune everything else
                path.push(part);
                explore(end);
                path.pop();
            }
        }
    };
    explore(0);
    return out;
}

console.log(partitions("aab"));  // [ [ 'a', 'a', 'b' ], [ 'aa', 'b' ] ]

// Time Complexity: O(N * 2^N) - up to 2^(N-1) ways to cut
// Space Complexity: O(N) - the path
```

> **Interactive animation:** `all-t52-partitions` with `code 52-q4`

<a id="53-constraint-satisfaction-grid-backtracking"></a>

## 53. Constraint Satisfaction & Grid Backtracking

### Theory

- **N-Queens** `O(N!)` <!-- bad -->
- **Sudoku** `exponential, fast with pruning` <!-- ok -->
- **Word search** `O(R * C * 3^L)` <!-- ok -->

In a **constraint satisfaction** problem every choice must respect rules: no two queens attack each other, no digit repeats in a row. Backtracking solves these by placing one item at a time and leaving a branch **as soon as a rule is broken**.

1. **Choose the order of decisions**: one queen per row, one empty cell at a time, one letter at a time.
2. **Check in `O(1)`**. Keep sets or bitmasks of what is already taken.
3. **Prune early.** The higher in the tree a branch is cut, the more work is saved.
4. **Undo completely**: remove the piece and all marks that belong to it.

> **Interactive animation:** `all-t53-prune`

<a id="53-constraint-satisfaction-grid-backtracking-making-it-faster"></a>

#### Making it faster

1. **Most constrained first.** In Sudoku, fill the cell with the fewest possible digits. Dead ends show up immediately.
2. **Symmetry.** Skip choices that are mirror images of others.
3. **Stop after the first solution** if only one is needed: let the function return true and leave all loops.

> **Interactive animation:** `all-t53-more-sudoku`

<a id="53-constraint-satisfaction-grid-backtracking-backtracking-on-grids"></a>

#### Backtracking on grids

1. The path is a chain of neighbouring cells. Mark the current cell while it is in use and **restore it** afterwards.
2. Compare with flood fill (topic 58), where cells stay marked forever. Here a cell may be part of several paths, so the mark must be removed.

```text
Diagonal keys on a board
r - c   is constant on  \   diagonals
r + c   is constant on  /   diagonals
```

> **Analogy** 🧳
>
> **Picture it — packing a suitcase with rules**
>
> If the shoes do not fit after the first two items, there is no point in trying every order of the remaining shirts. Take out the last item and try something else. Early checks save hours.

- **Strength — Finds exact solutions.** It solves puzzles for which no fast formula is known.
- **Weakness — Unpredictable time.** A harder instance of the same size can take a thousand times longer.

> **Warning**
>
> After a successful recursive call in "find one solution" mode, return at once. Undoing the move after success erases the solution.

> **Tip**
>
> Bitmasks make checks and undo trivial: pass `cols | bit` as an argument, and nothing has to be restored.

> **Interview**
>
> Name the three parts explicitly: the decision at each level, the constraint check, and what you undo.

> **Interactive animation:** `all-t53-wordgrid`

### Questions

1. N-Queens

Place `n` queens on an `n x n` board so that no two attack each other. Return the number of solutions and the first one.

```text
n = 4:   . Q . .
         . . . Q        2 solutions
         Q . . .
         . . Q .
```

<a id="53-constraint-satisfaction-grid-backtracking-q1-one-queen-per-row-with-three-sets"></a>

#### One queen per row with three sets **T(N!), S(N)**

Rows cannot clash, because each level fills one row. A column and both diagonals each have a single key, so three sets make every check `O(1)`.

```python
# Approach: One queen per row with three sets
def queens(n):
    cols, down, up, path, out = set(), set(), set(), [], []

    def place(r):
        if r == n:
            out.append(path[:])
            return
        for c in range(n):
            if c in cols or r - c in down or r + c in up:
                continue                         # attacked
            cols.add(c); down.add(r - c); up.add(r + c); path.append(c)
            place(r + 1)
            cols.remove(c); down.remove(r - c); up.remove(r + c); path.pop()

    place(0)
    return out

print(len(queens(4)), queens(4)[0], [len(queens(n)) for n in range(1, 8)])  # 2 [1, 3, 0, 2] [1, 0, 0, 2, 10, 4, 40]

# Time Complexity: O(N!) - at most N, then N - 2, then ... free columns
# Space Complexity: O(N) - the sets and the path
```

```javascript
// Approach: One queen per row with three sets
function queens(n) {
    const cols = new Set(), down = new Set(), up = new Set(), path = [], out = [];
    const place = (r) => {
        if (r === n) {
            out.push([...path]);
            return;
        }
        for (let c = 0; c < n; c++) {
            if (cols.has(c) || down.has(r - c) || up.has(r + c)) continue;     // attacked
            cols.add(c);
            down.add(r - c);
            up.add(r + c);
            path.push(c);
            place(r + 1);
            cols.delete(c);
            down.delete(r - c);
            up.delete(r + c);
            path.pop();
        }
    };
    place(0);
    return out;
}

console.log(queens(4).length, queens(4)[0], JSON.stringify([1, 2, 3, 4, 5, 6, 7].map((n) => queens(n).length)));  // 2 [ 1, 3, 0, 2 ] [1,0,0,2,10,4,40]

// Time Complexity: O(N!) - at most N, then N - 2, then ... free columns
// Space Complexity: O(N) - the sets and the path
```

> **Interactive animation:** `all-t53-queens` with `code 53-q1`

2. Sudoku solver

Fill a 9 x 9 board so that every row, column and 3 x 3 box contains the digits 1 to 9.

<a id="53-constraint-satisfaction-grid-backtracking-q2-most-constrained-cell-first"></a>

#### Most constrained cell first **T(9^E), S(E)**

Look for the empty cell with the fewest candidates and try only those. If a cell has none, go back at once. Return true as soon as the board is full, so the solution stays on the board. The box of a cell is `(r // 3, c // 3)`.

```python
# Approach: Most constrained cell first
def solve(board):
    def candidates(r, c):
        taken = set(board[r]) | {board[i][c] for i in range(9)}
        br, bc = r // 3 * 3, c // 3 * 3
        taken |= {board[i][j] for i in range(br, br + 3) for j in range(bc, bc + 3)}
        return [d for d in "123456789" if d not in taken]

    empty = [(candidates(r, c), r, c) for r in range(9) for c in range(9) if board[r][c] == "."]
    if not empty:
        return True
    options, r, c = min(empty, key=lambda cell: len(cell[0]))    # fewest candidates
    for digit in options:
        board[r][c] = digit
        if solve(board):
            return True                      # keep the solution
        board[r][c] = "."
    return False

rows = ["53..7....", "6..195...", ".98....6.", "8...6...3", "4..8.3..1",
        "7...2...6", ".6....28.", "...419..5", "....8..79"]
board = [list(row) for row in rows]
print(solve(board), "".join(board[0]), "".join(board[8]))  # True 534678912 345286179

# Time Complexity: O(9^E) - E empty cells in the worst case; in practice only a few hundred steps
# Space Complexity: O(E) - the call stack
```

```javascript
// Approach: Most constrained cell first
function solve(board) {
    const candidates = (r, c) => {
        const br = r - (r % 3), bc = c - (c % 3), taken = new Set();
        for (let i = 0; i < 9; i++) {
            taken.add(board[r][i]).add(board[i][c]).add(board[br + Math.floor(i / 3)][bc + (i % 3)]);
        }
        return [..."123456789"].filter((d) => !taken.has(d));
    };
    let best = null;
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            if (board[r][c] !== ".") continue;
            const options = candidates(r, c);
            if (!best || options.length < best[0].length) best = [options, r, c];   // fewest candidates
        }
    }
    if (!best) return true;
    const [options, r, c] = best;
    for (const digit of options) {
        board[r][c] = digit;
        if (solve(board)) return true;       // keep the solution
        board[r][c] = ".";
    }
    return false;
}

const rows = ["53..7....", "6..195...", ".98....6.", "8...6...3", "4..8.3..1",
    "7...2...6", ".6....28.", "...419..5", "....8..79"];
const board = rows.map((row) => [...row]);
console.log(solve(board), board[0].join(""), board[8].join(""));  // true 534678912 345286179

// Time Complexity: O(9^E) - E empty cells in the worst case; in practice only a few hundred steps
// Space Complexity: O(E) - the call stack
```

> **Interactive animation:** `all-t53-sudoku` with `code 53-q2`

3. Word search in a grid

Return true if the word can be read along neighbouring cells. A cell may be used once per word.

```text
A B C E
S F C S       "ABCCED" -> true     "ABCB" -> false
A D E E
```

<a id="53-constraint-satisfaction-grid-backtracking-q3-dfs-with-a-temporary-mark"></a>

#### DFS with a temporary mark **T(R * C * 3^L), S(L)**

Start at every cell and follow the word letter by letter. Overwrite the current cell so that the path cannot cross itself, and restore it when returning. **Tip:** if the last letter is rarer in the grid than the first, search for the reversed word.

```python
# Approach: DFS with a temporary mark
def exists(grid, word):
    rows, cols = len(grid), len(grid[0])

    def follow(r, c, k):
        if k == len(word):
            return True
        if not (0 <= r < rows and 0 <= c < cols) or grid[r][c] != word[k]:
            return False
        grid[r][c] = "#"                         # in use
        found = any(follow(r + dr, c + dc, k + 1)
                    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)))
        grid[r][c] = word[k]                     # restore
        return found

    return any(follow(r, c, 0) for r in range(rows) for c in range(cols))

grid = [list("ABCE"), list("SFCS"), list("ADEE")]
print(exists(grid, "ABCCED"), exists(grid, "SEE"), exists(grid, "ABCB"))  # True True False

# Time Complexity: O(R * C * 3^L) - three new directions per letter, L is the length of the word
# Space Complexity: O(L) - the call stack
```

```javascript
// Approach: DFS with a temporary mark
function exists(grid, word) {
    const follow = (r, c, k) => {
        if (k === word.length) return true;
        if (grid[r]?.[c] !== word[k]) return false;
        grid[r][c] = "#";                        // in use
        const found = follow(r + 1, c, k + 1) || follow(r - 1, c, k + 1)
            || follow(r, c + 1, k + 1) || follow(r, c - 1, k + 1);
        grid[r][c] = word[k];                    // restore
        return found;
    };
    return grid.some((row, r) => row.some((_, c) => follow(r, c, 0)));
}

const grid = [[..."ABCE"], [..."SFCS"], [..."ADEE"]];
console.log(exists(grid, "ABCCED"), exists(grid, "SEE"), exists(grid, "ABCB"));  // true true false

// Time Complexity: O(R * C * 3^L) - three new directions per letter, L is the length of the word
// Space Complexity: O(L) - the call stack
```

> **Interactive animation:** `all-t53-word` with `code 53-q3`

<a id="unit-21"></a>

## Unit 21 — Algorithms · Greedy & Heap Patterns

When the best local choice is provably safe, and how a heap keeps finding it.

<a id="54-greedy-algorithms"></a>

## 54. Greedy Algorithms

### Theory

- **Usual cost** `O(N log N), sorting` <!-- good -->
- **Extra space** `O(1) or O(N)` <!-- great -->
- **Needs** `a proof` <!-- bad -->

A **greedy** algorithm takes the choice that looks best right now and never changes its mind. It is fast and short. It is also wrong for most problems, so the important part is knowing **why** the local choice is safe.

1. **Greedy choice property.** Some best solution begins with the greedy choice.
2. **Optimal substructure.** After that choice, the rest is the same kind of problem, only smaller.
3. **Exchange argument**, the usual proof: take any best solution and replace its first choice by the greedy one. If it does not get worse, greedy is safe.

> **Interactive animation:** `all-t54-activity`

<a id="54-greedy-algorithms-greedy-or-dynamic-programming"></a>

#### Greedy or dynamic programming?

1. **Coins 25, 10, 5, 1, amount 30**: greedy gives 25 + 5, which is the best.
2. **Coins 4, 3, 1, amount 6**: greedy gives 4 + 1 + 1, but 3 + 3 is better. Here you need dynamic programming.
3. If you find **one** counterexample, greedy is out. Search for one before you code.

```text
Fractional knapsack   items can be cut      greedy by value per kilo is correct
0/1 knapsack          all or nothing        greedy fails, use DP (topic 66)
```

> **Analogy** 🥾
>
> **Picture it — walking uphill in fog**
>
> You always step in the steepest direction. On a hill with one summit you arrive at the top. On a landscape with many hills you may stop on a small one. Greedy works when the landscape has only one summit.

> **Interactive animation:** `all-t54-coins`

<a id="54-greedy-algorithms-patterns-that-are-safe"></a>

#### Patterns that are safe

1. **Most intervals without overlap**: take the one that **ends first**.
2. **Best value per unit** when parts are allowed.
3. **Merge the two smallest** repeatedly: Huffman codes, joining ropes.
4. **Farthest reach so far**: jump games, covering a line.
5. **Reset when the balance goes negative**: gas station.

- **Strength — Fast and simple.** Usually one sort and one pass.
- **Weakness — Silent failure.** A wrong greedy produces plausible answers without any error.

> **Warning**
>
> Sorting by start or by duration does **not** solve activity selection. A long first activity can block everything, and a short one can sit in the middle of two others.

> **Interview**
>
> Give the exchange argument in one or two sentences. Without it a greedy answer is only a guess.

> **Interactive animation:** `all-t54-reach`

### Questions

1. Maximum number of activities

Return the largest number of activities one person can attend. An activity may begin when another ends.

```text
[1,4] [3,5] [0,6] [5,7] [8,9] [5,9]  ->  3      [1,4] [5,7] [8,9]
```

<a id="54-greedy-algorithms-q1-earliest-end-first"></a>

#### Earliest end first **T(N log N), S(1)**

The activity that ends first leaves the most time for the rest. **Why it is safe:** in any best plan, replace the first activity by this one. It ends no later, so everything after it still fits.

```python
# Approach: Earliest end first
def most_activities(activities):
    count, free_from = 0, float("-inf")
    for start, end in sorted(activities, key=lambda a: a[1]):
        if start >= free_from:
            count += 1
            free_from = end
    return count

print(most_activities([[1, 4], [3, 5], [0, 6], [5, 7], [8, 9], [5, 9]]))  # 3

# Time Complexity: O(N log N) - sorting by end
# Space Complexity: O(1) - not counting the sort
```

```javascript
// Approach: Earliest end first
function mostActivities(activities) {
    let count = 0, freeFrom = -Infinity;
    for (const [start, end] of [...activities].sort((a, b) => a[1] - b[1])) {
        if (start >= freeFrom) {
            count++;
            freeFrom = end;
        }
    }
    return count;
}

console.log(mostActivities([[1, 4], [3, 5], [0, 6], [5, 7], [8, 9], [5, 9]]));  // 3

// Time Complexity: O(N log N) - sorting by end
// Space Complexity: O(1) - not counting the sort
```

> **Interactive animation:** `all-t54-activities` with `code 54-q1`

2. Jump game

`nums[i]` is the longest jump from index `i`. **a)** Can you reach the last index? **b)** What is the smallest number of jumps?

```text
[2, 3, 1, 1, 4] -> true, 2 jumps      [3, 2, 1, 0, 4] -> false
```

<a id="54-greedy-algorithms-q2-farthest-reach"></a>

#### Farthest reach **T(N), S(1)**

You do not have to decide where to jump. Remember only the farthest index that is reachable. If you ever stand beyond it, the end cannot be reached. For **b)**, think of levels as in BFS: `edge` is the end of what the current number of jumps can reach; when you pass it, one more jump is needed.

```python
# Approach: Farthest reach
def jump_game(nums):
    """Return the smallest number of jumps, or -1 if the end cannot be reached."""
    reach = edge = jumps = 0
    for i in range(len(nums) - 1):
        reach = max(reach, i + nums[i])
        if i == edge:                    # end of the current level
            if reach == i:
                return -1                # stuck
            jumps += 1
            edge = reach
    return jumps

print(jump_game([2, 3, 1, 1, 4]), jump_game([3, 2, 1, 0, 4]), jump_game([0]))  # 2 -1 0

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - three numbers
```

```javascript
// Approach: Farthest reach
function jumpGame(nums) {                // smallest number of jumps, or -1
    let reach = 0, edge = 0, jumps = 0;
    for (let i = 0; i < nums.length - 1; i++) {
        reach = Math.max(reach, i + nums[i]);
        if (i === edge) {                // end of the current level
            if (reach === i) return -1;  // stuck
            jumps++;
            edge = reach;
        }
    }
    return jumps;
}

console.log(jumpGame([2, 3, 1, 1, 4]), jumpGame([3, 2, 1, 0, 4]), jumpGame([0]));  // 2 -1 0

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - three numbers
```

> **Interactive animation:** `all-t54-jump` with `code 54-q2`

3. Gas station

Station `i` gives `gas[i]`, and the trip to the next station costs `cost[i]`. Return the station from which a full circle is possible, or `-1`.

```text
gas [1, 2, 3, 4, 5], cost [3, 4, 5, 1, 2]  ->  3
```

<a id="54-greedy-algorithms-q3-restart-after-a-negative-balance"></a>

#### Restart after a negative balance **T(N), S(1)**

If the tank becomes negative on the way from `s` to `i`, then **no** station between them works either: each was reached with a tank of at least zero and still failed. So jump directly to `i + 1`. A solution exists exactly when the total gas covers the total cost.

```python
# Approach: Restart after a negative balance
def start_station(gas, cost):
    tank = total = start = 0
    for i in range(len(gas)):
        tank += gas[i] - cost[i]
        total += gas[i] - cost[i]
        if tank < 0:
            start, tank = i + 1, 0       # none of the stations so far can work
    return start if total >= 0 else -1

print(start_station([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]), start_station([2, 3, 4], [3, 4, 3]))  # 3 -1

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - three numbers
```

```javascript
// Approach: Restart after a negative balance
function startStation(gas, cost) {
    let tank = 0, total = 0, start = 0;
    gas.forEach((g, i) => {
        tank += g - cost[i];
        total += g - cost[i];
        if (tank < 0) {                  // none of the stations so far can work
            start = i + 1;
            tank = 0;
        }
    });
    return total >= 0 ? start : -1;
}

console.log(startStation([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]), startStation([2, 3, 4], [3, 4, 3]));  // 3 -1

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - three numbers
```

> **Interactive animation:** `all-t54-gas` with `code 54-q3`

4. Fractional knapsack

Items have a value and a weight, and you may take parts of them. Return the largest value for the given capacity.

```text
items (60, 10) (100, 20) (120, 30), capacity 50  ->  240
```

<a id="54-greedy-algorithms-q4-best-value-per-unit-first"></a>

#### Best value per unit first **T(N log N), S(1)**

Every kilo of space should hold the most valuable material available. Sort by value per weight and take as much as possible. **Exchange argument:** replacing any kilo of a cheaper material with a dearer one never lowers the value.

```python
# Approach: Best value per unit first
def fractional_knapsack(items, capacity):
    total = 0
    for value, weight in sorted(items, key=lambda x: -x[0] / x[1]):
        take = min(weight, capacity)
        total += value * take / weight
        capacity -= take
    return total

print(fractional_knapsack([(60, 10), (100, 20), (120, 30)], 50))  # 240.0

# Time Complexity: O(N log N) - sorting by ratio
# Space Complexity: O(1) - not counting the sort
```

```javascript
// Approach: Best value per unit first
function fractionalKnapsack(items, capacity) {
    let total = 0;
    for (const [value, weight] of [...items].sort((a, b) => b[0] / b[1] - a[0] / a[1])) {
        const take = Math.min(weight, capacity);
        total += (value * take) / weight;
        capacity -= take;
    }
    return total;
}

console.log(fractionalKnapsack([[60, 10], [100, 20], [120, 30]], 50));  // 240

// Time Complexity: O(N log N) - sorting by ratio
// Space Complexity: O(1) - not counting the sort
```

> **Interactive animation:** `all-t54-knapsack` with `code 54-q4`

5. Huffman coding

Give each letter a bit code so that the text becomes as short as possible and no code is the beginning of another.

```text
"aaaabbc"  ->  a: 1 bit, b: 2 bits, c: 2 bits  ->  4 + 4 + 2 = 10 bits
```

<a id="54-greedy-algorithms-q5-join-the-two-rarest"></a>

#### Join the two rarest **T(N + K log K), S(K)**

Build a tree from the bottom. The two rarest letters should have the longest codes, so make them siblings and treat them as one letter with the summed frequency. Repeat until one tree is left; left is 0 and right is 1. Letters are only at the leaves, so no code can be a prefix of another.

```python
# Approach: Join the two rarest
from collections import Counter

def huffman(text):
    heap = [(count, i, ch) for i, (ch, count) in enumerate(Counter(text).items())]
    heapq.heapify(heap)
    order = len(heap)                        # tie-breaker, so trees are never compared
    while len(heap) > 1:
        a, _, left = heapq.heappop(heap)
        b, _, right = heapq.heappop(heap)
        heapq.heappush(heap, (a + b, order, [left, right]))
        order += 1
    codes = {}

    def walk(node, code):
        if isinstance(node, str):
            codes[node] = code or "0"        # a text with a single distinct letter
        else:
            walk(node[0], code + "0")
            walk(node[1], code + "1")

    walk(heap[0][2], "")
    return codes

codes = huffman("aaaabbc")
print({ch: len(code) for ch, code in sorted(codes.items())}, sum(len(codes[ch]) for ch in "aaaabbc"))  # {'a': 1, 'b': 2, 'c': 2} 10

# Time Complexity: O(N + K log K) - counting, then K distinct letters in a heap
# Space Complexity: O(K) - the tree
```

```javascript
// Approach: Join the two rarest
// Helpers from topic 26: Heap
function huffman(text) {
    const count = new Map();
    for (const ch of text) count.set(ch, (count.get(ch) ?? 0) + 1);
    const heap = new Heap([...count].map(([ch, n]) => [n, ch]), (a, b) => a[0] < b[0]);
    while (heap.size > 1) {
        const [a, left] = heap.pop(), [b, right] = heap.pop();
        heap.push([a + b, [left, right]]);
    }
    const codes = {};
    const walk = (node, code) => {
        if (typeof node === "string") {
            codes[node] = code || "0";       // a text with a single distinct letter
        } else {
            walk(node[0], code + "0");
            walk(node[1], code + "1");
        }
    };
    walk(heap.pop()[1], "");
    return codes;
}

const codes = huffman("aaaabbc");
const lengths = Object.fromEntries(Object.entries(codes).sort().map(([ch, code]) => [ch, code.length]));
console.log(JSON.stringify(lengths), [..."aaaabbc"].reduce((sum, ch) => sum + codes[ch].length, 0));  // {"a":1,"b":2,"c":2} 10

// Time Complexity: O(N + K log K) - counting, then K distinct letters in a heap
// Space Complexity: O(K) - the tree
```

> **Interactive animation:** `all-t54-huffman` with `code 54-q5`

<a id="55-heap-patterns"></a>

## 55. Heap Patterns

### Theory

- **Top K** `O(N log K)` <!-- good -->
- **Add to a running median** `O(log N)` <!-- great -->
- **Read the median** `O(1)` <!-- great -->
- **Schedule** `O(N log N)` <!-- good -->

Topic 26 showed how a heap works. This topic is about the situations where a heap is the right **idea**: whenever you repeatedly need "the best one now", while the set keeps changing.

1. **Top K**: keep a heap of only `K` elements. For the K **largest**, use a **min**-heap: its top is the weakest member and is replaced first.
2. **Two heaps**: a max-heap for the lower half and a min-heap for the upper half. The median sits at the tops.
3. **Heap-assisted greedy**: collect all options seen so far, and take the best one when it is needed.
4. **K-way merge**: one candidate per source.

> **Interactive animation:** `all-t55-topk`

```text
Two heaps
   lower half (max-heap)      upper half (min-heap)
        ... 3  5  [7]          [9]  12  15 ...
Invariants: every lower value <= every upper value
            sizes are equal, or the lower half has one more
```

<a id="55-heap-patterns-lazy-deletion"></a>

#### Lazy deletion

1. A heap cannot delete an element from the middle efficiently.
2. Leave outdated entries inside and **ignore them when they reach the top**. Compare them with the current truth in a map or by index.
3. Dijkstra (topic 60) and the sliding window median use this trick.

> **Analogy** 🎤
>
> **Picture it — auditions with five places**
>
> Five chairs, and the weakest singer sits next to the door. A new singer only has to beat that one person. Nobody ranks the other four, and nobody remembers those who already left.

> **Interactive animation:** `all-t55-lazy`

<a id="55-heap-patterns-how-to-recognise-it"></a>

#### How to recognise it

1. "K largest, closest or most frequent".
2. "Median of a stream", or any value in the middle.
3. "At each step choose the best available": scheduling, refuelling, choosing projects.
4. If `K = 1`, a simple variable is enough. If all data is present and you ask once, quickselect is faster.

- **Strength — Works on streams.** It never needs all the data at once.
- **Weakness — Top only.** For the K-th element after deletions, use a balanced tree or two heaps with lazy deletion.

> **Warning**
>
> Python has only a min-heap. Store negative numbers, and do not forget to negate them again when reading.

> **Interview**
>
> Explain why the heap for the K largest is a **min**-heap. It is the most common trick question here.

### Questions

1. Top K frequent elements

```text
[1, 1, 1, 2, 2, 3], k = 2  ->  [1, 2]
```

<a id="55-heap-patterns-q1-heap-of-size-k"></a>

#### 1. Heap of size K **T(N log K), S(N)**

Count first. Then keep the `k` best entries in a min-heap ordered by frequency, and drop the weakest whenever there are more than `k`.

```python
# Approach: Heap of size K
from collections import Counter

def top_k(nums, k):
    heap = []
    for value, count in Counter(nums).items():
        heapq.heappush(heap, (count, value))
        if len(heap) > k:
            heapq.heappop(heap)              # drop the weakest
    return sorted(value for _, value in heap)

print(top_k([1, 1, 1, 2, 2, 3], 2), top_k([4], 1))  # [1, 2] [4]

# Time Complexity: O(N log K) - one heap operation per distinct element
# Space Complexity: O(N) - the counts
```

```javascript
// Approach: Heap of size K
// Helpers from topic 26: Heap
function topK(nums, k) {
    const counts = new Map();
    for (const value of nums) counts.set(value, (counts.get(value) ?? 0) + 1);
    const heap = new Heap([], (a, b) => a[1] < b[1]);
    for (const entry of counts) {
        heap.push(entry);
        if (heap.size > k) heap.pop();       // drop the weakest
    }
    return heap.a.map(([value]) => value).sort((a, b) => a - b);
}

console.log(topK([1, 1, 1, 2, 2, 3], 2), topK([4], 1));  // [ 1, 2 ] [ 4 ]

// Time Complexity: O(N log K) - one heap operation per distinct element
// Space Complexity: O(N) - the counts
```

<a id="55-heap-patterns-q1-buckets-by-frequency"></a>

#### 2. Buckets by frequency **T(N), S(N)**

A frequency is at most `N`, so it can be an array index, as in counting sort. Read the buckets from the back until `k` values are collected.

```python
# Approach: Buckets by frequency
from collections import Counter

def top_k(nums, k):
    buckets = [[] for _ in range(len(nums) + 1)]
    for value, count in Counter(nums).items():
        buckets[count].append(value)
    best = [value for bucket in reversed(buckets) for value in bucket]
    return sorted(best[:k])

print(top_k([1, 1, 1, 2, 2, 3], 2), top_k([4], 1))  # [1, 2] [4]

# Time Complexity: O(N) - counting and one pass over the buckets
# Space Complexity: O(N) - the buckets
```

```javascript
// Approach: Buckets by frequency
function topK(nums, k) {
    const counts = new Map();
    for (const value of nums) counts.set(value, (counts.get(value) ?? 0) + 1);
    const buckets = Array.from({ length: nums.length + 1 }, () => []);
    for (const [value, count] of counts) buckets[count].push(value);
    return buckets.reverse().flat().slice(0, k).sort((a, b) => a - b);
}

console.log(topK([1, 1, 1, 2, 2, 3], 2), topK([4], 1));  // [ 1, 2 ] [ 4 ]

// Time Complexity: O(N) - counting and one pass over the buckets
// Space Complexity: O(N) - the buckets
```

> **Interactive animation:** `all-t55-frequent` with `code 55-q1`

2. Median of a stream

Support `add(x)` and `median()` at any time.

```text
add 5 -> 5     add 2 -> 3.5     add 9 -> 5     add 4 -> 4.5
```

<a id="55-heap-patterns-q2-two-heaps"></a>

#### Two heaps **T(log N), S(N)**

Push every new number through **both** heaps: into the lower half, move its largest to the upper half, and move one back if the upper half became larger. This way each half contains only what belongs there, without any case distinction.

```python
# Approach: Two heaps
class MedianFinder:
    def __init__(self):
        self.low, self.high = [], []         # low holds negated values: a max-heap

    def add(self, x):
        heapq.heappush(self.low, -x)
        heapq.heappush(self.high, -heapq.heappop(self.low))      # largest of low moves up
        if len(self.high) > len(self.low):
            heapq.heappush(self.low, -heapq.heappop(self.high))  # low may have one more

    def median(self):
        if len(self.low) > len(self.high):
            return -self.low[0]
        return (self.high[0] - self.low[0]) / 2

m = MedianFinder()
out = []
for x in [5, 2, 9, 4]:
    m.add(x)
    out.append(m.median())
print(out)  # [5, 3.5, 5, 4.5]

# Time Complexity: O(log N) - per add; the median is O(1)
# Space Complexity: O(N) - all numbers
```

```javascript
// Approach: Two heaps
// Helpers from topic 26: Heap
class MedianFinder {
    low = new Heap([], (a, b) => a > b);     // max-heap for the lower half
    high = new Heap();                       // min-heap for the upper half

    add(x) {
        this.low.push(x);
        this.high.push(this.low.pop());                          // largest of low moves up
        if (this.high.size > this.low.size) this.low.push(this.high.pop());
    }

    median() {
        if (this.low.size > this.high.size) return this.low.peek();
        return (this.low.peek() + this.high.peek()) / 2;
    }
}

const m = new MedianFinder();
const out = [];
for (const x of [5, 2, 9, 4]) {
    m.add(x);
    out.push(m.median());
}
console.log(out);  // [ 5, 3.5, 5, 4.5 ]

// Time Complexity: O(log N) - per add; the median is O(1)
// Space Complexity: O(N) - all numbers
```

> **Interactive animation:** `all-t55-median` with `code 55-q2`

3. Fewest refuelling stops

A car starts with `fuel` litres and uses one litre per kilometre. Stations are given as `[position, litres]`. Return the smallest number of stops to reach the target, or `-1`.

```text
target 100, fuel 10, stations [10,60] [20,30] [30,30] [60,40]  ->  2
```

<a id="55-heap-patterns-q3-decide-later-with-a-max-heap"></a>

#### Decide later with a max-heap **T(N log N), S(N)**

Do not decide at a station whether to stop. Drive past it and remember its fuel. When the tank is empty, act as if you had stopped at the **largest** station passed so far. This turns a hard decision into a simple greedy one.

```python
# Approach: Decide later with a max-heap
def fewest_stops(target, fuel, stations):
    heap, i, stops, reach = [], 0, 0, fuel
    while reach < target:
        while i < len(stations) and stations[i][0] <= reach:
            heapq.heappush(heap, -stations[i][1])    # remember this station
            i += 1
        if not heap:
            return -1
        reach -= heapq.heappop(heap)                 # refuel at the best one so far
        stops += 1
    return stops

print(fewest_stops(100, 10, [[10, 60], [20, 30], [30, 30], [60, 40]]), fewest_stops(100, 1, [[10, 100]]))  # 2 -1

# Time Complexity: O(N log N) - each station enters and leaves the heap once
# Space Complexity: O(N) - the heap
```

```javascript
// Approach: Decide later with a max-heap
// Helpers from topic 26: Heap
function fewestStops(target, fuel, stations) {
    const heap = new Heap([], (a, b) => a > b);
    let i = 0, stops = 0, reach = fuel;
    while (reach < target) {
        while (i < stations.length && stations[i][0] <= reach) heap.push(stations[i++][1]);
        if (!heap.size) return -1;
        reach += heap.pop();                         // refuel at the best one so far
        stops++;
    }
    return stops;
}

console.log(fewestStops(100, 10, [[10, 60], [20, 30], [30, 30], [60, 40]]), fewestStops(100, 1, [[10, 100]]));  // 2 -1

// Time Complexity: O(N log N) - each station enters and leaves the heap once
// Space Complexity: O(N) - the heap
```

> **Interactive animation:** `all-t55-fuel` with `code 55-q3`

4. Task scheduler with cooling time

Each task takes one unit of time. Between two equal tasks at least `n` units must pass. Return the total time.

```text
tasks "AAABBB", n = 2  ->  8      A B _ A B _ A B
```

<a id="55-heap-patterns-q4-most-frequent-task-first"></a>

#### 1. Most frequent task first **T(T log K), S(K)**

The task with the most remaining copies is the bottleneck, so always run it when it is available. A max-heap holds the available tasks, and a queue holds the cooling ones with the time at which they return.

```python
# Approach: Most frequent task first
from collections import Counter, deque

def schedule(tasks, n):
    heap = [-count for count in Counter(tasks).values()]
    heapq.heapify(heap)
    cooling, time = deque(), 0               # (ready at, remaining count)
    while heap or cooling:
        time += 1
        if cooling and cooling[0][0] == time:
            heapq.heappush(heap, cooling.popleft()[1])
        if heap:
            left = heapq.heappop(heap) + 1   # run one copy (counts are negative)
            if left:
                cooling.append((time + n + 1, left))
    return time

print(schedule("AAABBB", 2), schedule("AAABBB", 0), schedule("AAAABC", 2))  # 8 6 10

# Time Complexity: O(T log K) - T units of time and K different tasks
# Space Complexity: O(K) - the heap and the queue
```

```javascript
// Approach: Most frequent task first
// Helpers from topic 26: Heap
function schedule(tasks, n) {
    const counts = {};
    for (const t of tasks) counts[t] = (counts[t] ?? 0) + 1;
    const heap = new Heap(Object.values(counts), (a, b) => a > b);
    const cooling = [];                      // [ready at, remaining count]
    let time = 0;
    while (heap.size || cooling.length) {
        time++;
        if (cooling[0]?.[0] === time) heap.push(cooling.shift()[1]);
        if (heap.size) {
            const left = heap.pop() - 1;     // run one copy
            if (left) cooling.push([time + n + 1, left]);
        }
    }
    return time;
}

console.log(schedule("AAABBB", 2), schedule("AAABBB", 0), schedule("AAAABC", 2));  // 8 6 10

// Time Complexity: O(T log K) - T units of time and K different tasks
// Space Complexity: O(K) - the heap and the queue
```

<a id="55-heap-patterns-q4-formula-from-the-frame"></a>

#### 2. Formula from the frame **T(T), S(K)**

The most frequent task, with `m` copies, forms `m - 1` gaps of length `n + 1`, plus a last row with all tasks that also have `m` copies. If there are more tasks than the frame can hold, no idle time is needed at all, and the answer is the number of tasks.

```python
# Approach: Formula from the frame
from collections import Counter

def schedule(tasks, n):
    counts = Counter(tasks).values()
    most = max(counts)
    last_row = sum(count == most for count in counts)
    return max(len(tasks), (most - 1) * (n + 1) + last_row)

print(schedule("AAABBB", 2), schedule("AAABBB", 0), schedule("AAAABC", 2))  # 8 6 10

# Time Complexity: O(T) - counting
# Space Complexity: O(K) - the counts
```

```javascript
// Approach: Formula from the frame
function schedule(tasks, n) {
    const counts = {};
    for (const t of tasks) counts[t] = (counts[t] ?? 0) + 1;
    const values = Object.values(counts), most = Math.max(...values);
    const lastRow = values.filter((count) => count === most).length;
    return Math.max(tasks.length, (most - 1) * (n + 1) + lastRow);
}

console.log(schedule("AAABBB", 2), schedule("AAABBB", 0), schedule("AAAABC", 2));  // 8 6 10

// Time Complexity: O(T) - counting
// Space Complexity: O(K) - the counts
```

> **Interactive animation:** `all-t55-schedule` with `code 55-q4`

<a id="unit-22"></a>

## Unit 22 — Algorithms · Trees

Traversal without a stack, path metrics, rebuilding trees and finding ancestors.

<a id="56-morris-traversal-tree-metrics-paths"></a>

## 56. Morris Traversal, Tree Metrics & Paths

### Theory

- **Morris traversal** `O(N) time, O(1) space` <!-- great -->
- **Width** `O(N)` <!-- good -->
- **Maximum path sum** `O(N)` <!-- good -->
- **All root-to-leaf paths** `O(N * H)` <!-- ok -->

This topic measures trees and follows paths through them. It also answers a classic question: how can you walk through a tree **without a stack and without recursion**?

1. **Metrics** such as height, diameter and width need one traversal each.
2. **Root-to-leaf paths**: carry the path down and undo on the way back, as in backtracking.
3. **Paths between any two nodes** have a highest node. At that node, combine the best downward path from the left with the best from the right.
4. **What you return is not what you record.** Return the best path that can be **extended** upward; record the best path that **bends** here.

> **Interactive animation:** `all-t56-bend`

<a id="56-morris-traversal-tree-metrics-paths-morris-traversal"></a>

#### Morris traversal

1. A stack is needed only to find the way back up. Morris stores that way in the tree itself.
2. The inorder **predecessor** of a node is the rightmost node of its left subtree. Its right link is empty, so use it as a temporary **thread** back to the node.
3. When you arrive over the thread, the left side is finished: remove the thread, visit the node and go right.
4. Every edge is walked at most three times, so the time stays `O(N)`.

```text
      4            1. at 4: predecessor is 3, thread 3 -> 4, go left
     / \           2. at 2: predecessor is 1, thread 1 -> 2, go left
    2   5          3. at 1: no left side, visit 1, follow the thread to 2
   / \             4. at 2 again: remove the thread, visit 2, go right to 3
  1   3 ~~> 4      5. visit 3, follow the thread to 4, visit 4, go to 5
```

> **Analogy** 🧵
>
> **Picture it — the thread in the labyrinth**
>
> Before you enter the left part, tie a thread from its last room back to where you are. When you reach the last room, follow the thread home, and take it with you so the labyrinth looks as before.

> **Interactive animation:** `all-t56-thread`

<a id="56-morris-traversal-tree-metrics-paths-how-to-approach-path-questions"></a>

#### How to approach path questions

1. Does the path have to start at the root? Then pass information **down**.
2. May it start anywhere? Then return the best **downward** path and combine at each node.
3. Can values be negative? Then a branch with a negative sum is worth 0: leave it out.
4. "Count paths with sum K": prefix sums along the path, with a map and undo (topic 11).

- **Strength — One pass answers most metrics.** Choosing the right return value avoids repeated work.
- **Weakness — Morris changes the tree for a moment.** It is not safe when other threads read the tree at the same time.

> **Warning**
>
> The answer for a maximum path sum can be negative. Start with minus infinity, not with 0.

> **Interview**
>
> Say the difference explicitly: "I return the best one-sided path, and I update the answer with the two-sided one".

### Questions

1. Inorder traversal with O(1) memory

<a id="56-morris-traversal-tree-metrics-paths-q1-morris-traversal"></a>

#### Morris traversal **T(N), S(1)**

Create a thread when you go left for the first time and remove it on the second visit. At the end the tree is unchanged.

```python
# Approach: Morris traversal
# Helpers from topic 9: build_tree
def morris(root):
    out, node = [], root
    while node:
        if node.left is None:
            out.append(node.val)
            node = node.right                # a real child or a thread
            continue
        before = node.left                   # find the inorder predecessor
        while before.right and before.right is not node:
            before = before.right
        if before.right is None:
            before.right = node              # first visit: tie the thread
            node = node.left
        else:
            before.right = None              # second visit: remove it
            out.append(node.val)
            node = node.right
    return out

root = build_tree([4, 2, 5, 1, 3])
print(morris(root), morris(root))            # twice: the tree is intact  # [1, 2, 3, 4, 5] [1, 2, 3, 4, 5]

# Time Complexity: O(N) - every edge at most three times
# Space Complexity: O(1) - two pointers
```

```javascript
// Approach: Morris traversal
// Helpers from topic 9: buildTree
function morris(root) {
    const out = [];
    let node = root;
    while (node) {
        if (!node.left) {
            out.push(node.val);
            node = node.right;               // a real child or a thread
            continue;
        }
        let before = node.left;              // find the inorder predecessor
        while (before.right && before.right !== node) before = before.right;
        if (!before.right) {
            before.right = node;             // first visit: tie the thread
            node = node.left;
        } else {
            before.right = null;             // second visit: remove it
            out.push(node.val);
            node = node.right;
        }
    }
    return out;
}

const root = buildTree([4, 2, 5, 1, 3]);
console.log(morris(root), morris(root));     // twice: the tree is intact  // [ 1, 2, 3, 4, 5 ] [ 1, 2, 3, 4, 5 ]

// Time Complexity: O(N) - every edge at most three times
// Space Complexity: O(1) - two pointers
```

> **Interactive animation:** `all-t56-morris` with `code 56-q1`

2. Maximum width of a tree

The width of a level is the distance between its first and its last node, counting the gaps in between. Return the largest width.

```text
      1
     / \
    3   2          last level: 5 3 . 9  ->  width 4
   / \   \
  5   3   9
```

<a id="56-morris-traversal-tree-metrics-paths-q2-number-the-positions-as-in-a-heap"></a>

#### Number the positions as in a heap **T(N), S(W)**

Give each node an index: children of `i` are `2i` and `2i + 1`. The width of a level is `last - first + 1`. **Tip:** start each level again from 0 by subtracting the first index; otherwise deep trees produce huge numbers.

```python
# Approach: Number the positions as in a heap
# Helpers from topic 9: build_tree
def max_width(root):
    best, level = 0, [(root, 0)] if root else []
    while level:
        first, last = level[0][1], level[-1][1]
        best = max(best, last - first + 1)
        level = [(child, 2 * (i - first) + side)
                 for node, i in level
                 for side, child in enumerate((node.left, node.right)) if child]
    return best

print(max_width(build_tree([1, 3, 2, 5, 3, None, 9])), max_width(build_tree([1])))  # 4 1

# Time Complexity: O(N) - one level-order pass
# Space Complexity: O(W) - the widest level
```

```javascript
// Approach: Number the positions as in a heap
// Helpers from topic 9: buildTree
function maxWidth(root) {
    let best = 0;
    let level = root ? [[root, 0]] : [];
    while (level.length) {
        const first = level[0][1], last = level.at(-1)[1];
        best = Math.max(best, last - first + 1);
        level = level.flatMap(([node, i]) => [
            ...(node.left ? [[node.left, 2 * (i - first)]] : []),
            ...(node.right ? [[node.right, 2 * (i - first) + 1]] : []),
        ]);
    }
    return best;
}

console.log(maxWidth(buildTree([1, 3, 2, 5, 3, null, 9])), maxWidth(buildTree([1])));  // 4 1

// Time Complexity: O(N) - one level-order pass
// Space Complexity: O(W) - the widest level
```

> **Interactive animation:** `all-t56-width` with `code 56-q2`

3. Root-to-leaf paths with a given sum

Return every path from the root to a leaf whose values add up to the target.

```text
[5, 4, 8, 11, null, 13, 4, 7, 2], target 22  ->  [5, 4, 11, 2]
```

<a id="56-morris-traversal-tree-metrics-paths-q3-carry-the-path-undo-on-return"></a>

#### Carry the path, undo on return **T(N * H), S(H)**

Subtract the node's value on the way down. At a **leaf** with nothing left, store a copy of the path. **Watch out:** check that the node is a leaf; a sum that is reached in the middle does not count.

```python
# Approach: Carry the path, undo on return
# Helpers from topic 9: build_tree
def path_sum(root, target):
    out, path = [], []

    def visit(node, left):
        if node is None:
            return
        path.append(node.val)
        left -= node.val
        if left == 0 and node.left is None and node.right is None:
            out.append(path[:])
        visit(node.left, left)
        visit(node.right, left)
        path.pop()                           # undo

    visit(root, target)
    return out

print(path_sum(build_tree([5, 4, 8, 11, None, 13, 4, 7, 2]), 22))  # [[5, 4, 11, 2]]
print(path_sum(build_tree([1, 2]), 1))  # []

# Time Complexity: O(N * H) - each stored path is copied
# Space Complexity: O(H) - the path and the call stack
```

```javascript
// Approach: Carry the path, undo on return
// Helpers from topic 9: buildTree
function pathSum(root, target) {
    const out = [], path = [];
    const visit = (node, left) => {
        if (!node) return;
        path.push(node.val);
        left -= node.val;
        if (left === 0 && !node.left && !node.right) out.push([...path]);
        visit(node.left, left);
        visit(node.right, left);
        path.pop();                          // undo
    };
    visit(root, target);
    return out;
}

console.log(pathSum(buildTree([5, 4, 8, 11, null, 13, 4, 7, 2]), 22));  // [ [ 5, 4, 11, 2 ] ]
console.log(pathSum(buildTree([1, 2]), 1));  // []

// Time Complexity: O(N * H) - each stored path is copied
// Space Complexity: O(H) - the path and the call stack
```

> **Interactive animation:** `all-t56-paths` with `code 56-q3`

4. Maximum path sum

A path connects any two nodes and may bend once. Return the largest sum of its values.

```text
[-10, 9, 20, null, null, 15, 7]  ->  42      15 - 20 - 7
```

<a id="56-morris-traversal-tree-metrics-paths-q4-best-one-sided-path"></a>

#### Best one-sided path **T(N), S(H)**

Each node returns the best sum of a path that starts at it and goes down one side. A negative side is replaced by 0. At each node the candidate for the answer is `left + value + right`.

```python
# Approach: Best one-sided path
# Helpers from topic 9: build_tree
def max_path_sum(root):
    best = float("-inf")

    def gain(node):                          # best path going down from this node
        nonlocal best
        if node is None:
            return 0
        left, right = max(0, gain(node.left)), max(0, gain(node.right))
        best = max(best, left + node.val + right)     # the path bends here
        return node.val + max(left, right)            # only one side can go on upward

    gain(root)
    return best

print(max_path_sum(build_tree([-10, 9, 20, None, None, 15, 7])), max_path_sum(build_tree([-3])))  # 42 -3

# Time Complexity: O(N) - each node once
# Space Complexity: O(H) - the call stack
```

```javascript
// Approach: Best one-sided path
// Helpers from topic 9: buildTree
function maxPathSum(root) {
    let best = -Infinity;
    const gain = (node) => {                 // best path going down from this node
        if (!node) return 0;
        const left = Math.max(0, gain(node.left)), right = Math.max(0, gain(node.right));
        best = Math.max(best, left + node.val + right);   // the path bends here
        return node.val + Math.max(left, right);          // only one side can go on upward
    };
    gain(root);
    return best;
}

console.log(maxPathSum(buildTree([-10, 9, 20, null, null, 15, 7])), maxPathSum(buildTree([-3])));  // 42 -3

// Time Complexity: O(N) - each node once
// Space Complexity: O(H) - the call stack
```

> **Interactive animation:** `all-t56-maxpath` with `code 56-q4`

<a id="57-tree-construction-serialization-lca"></a>

## 57. Tree Construction, Serialization & LCA

### Theory

- **Build from two traversals** `O(N)` <!-- great -->
- **Serialize and read back** `O(N)` <!-- great -->
- **LCA in a binary tree** `O(N)` <!-- good -->
- **LCA in a BST** `O(H)` <!-- great -->

Three connected skills: rebuilding a tree from its traversals, turning a tree into text and back, and finding the **lowest common ancestor** (LCA), the deepest node that has both given nodes below it.

1. **Preorder tells you the root**: it is the first value. **Postorder** has it last.
2. **Inorder tells you the sides**: everything left of the root belongs to the left subtree.
3. **One of preorder or postorder, plus inorder, is enough** if all values are different. Preorder and postorder together are not, because a single child could be left or right.
4. **With markers for missing children**, one traversal alone is enough. That is what serialization uses.

> **Interactive animation:** `all-t57-build`

```text
preorder  3 | 9 | 20 15 7        root 3
inorder   9 | 3 | 15 20 7        left side has 1 node, right side has 3
```

<a id="57-tree-construction-serialization-lca-lowest-common-ancestor"></a>

#### Lowest common ancestor

1. **In a binary tree**: ask both sides "did you find one of the two?". If both sides say yes, the current node is the LCA. If only one does, pass its answer up.
2. **In a BST**: walk down from the root. As long as both values are on the same side, go there. The first node that separates them is the LCA.
3. **With parent links**: it is the meeting point of two linked lists.
4. **Distance between two nodes**: `depth(a) + depth(b) - 2 * depth(lca)`.

> **Analogy** 👨‍👩‍👧
>
> **Picture it — the nearest common relative**
>
> Two cousins ask their parents, who ask their parents, until both questions arrive at the same person. This is the LCA. In a BST the family is sorted, so the question can be answered from the top without asking anybody else.

> **Interactive animation:** `all-t57-more-lca`

<a id="57-tree-construction-serialization-lca-how-to-approach-construction-problems"></a>

#### How to approach construction problems

1. Which value is the root?
2. Which values belong to the left and which to the right?
3. Recurse with **index ranges** and not with copies of the arrays.
4. A hash map from value to inorder index removes the search and brings the time from `O(N^2)` to `O(N)`.

- **Strength — Recursion does everything.** Each task is "handle the root, then both sides".
- **Weakness — Needs unique values.** With duplicates the position of the root in the inorder list is ambiguous.

> **Warning**
>
> When building from postorder, read from the end and build the **right** side first.

> **Interview**
>
> For the LCA, ask three questions: is it a BST, are both nodes guaranteed to exist, and may a node be its own ancestor (usually yes)?

### Questions

1. Build a tree from preorder and inorder

```text
preorder [3, 9, 20, 15, 7], inorder [9, 3, 15, 20, 7]  ->  [3, 9, 20, null, null, 15, 7]
```

<a id="57-tree-construction-serialization-lca-q1-consume-preorder-split-inorder"></a>

#### Consume preorder, split inorder **T(N), S(N)**

Read the preorder from left to right: each value is the root of the next subtree. Its position in the inorder list splits the current range. Because preorder lists the whole left side first, building left before right uses the values in exactly the right order.

```python
# Approach: Consume preorder, split inorder
# Helpers from topic 9: TreeNode
def build_from(preorder, inorder):
    where = {value: i for i, value in enumerate(inorder)}
    values = iter(preorder)

    def build(lo, hi):                       # inorder range of this subtree
        if lo > hi:
            return None
        root = TreeNode(next(values))
        mid = where[root.val]
        root.left = build(lo, mid - 1)       # must come before the right side
        root.right = build(mid + 1, hi)
        return root

    return build(0, len(inorder) - 1)

def postorder(node):
    return postorder(node.left) + postorder(node.right) + [node.val] if node else []

root = build_from([3, 9, 20, 15, 7], [9, 3, 15, 20, 7])
print(root.val, root.right.left.val, postorder(root))  # 3 15 [9, 15, 7, 20, 3]

# Time Complexity: O(N) - one map look-up per node
# Space Complexity: O(N) - the map and the call stack
```

```javascript
// Approach: Consume preorder, split inorder
// Helpers from topic 9: TreeNode
function buildFrom(preorder, inorder) {
    const where = new Map(inorder.map((value, i) => [value, i]));
    let next = 0;
    const build = (lo, hi) => {              // inorder range of this subtree
        if (lo > hi) return null;
        const root = new TreeNode(preorder[next++]);
        const mid = where.get(root.val);
        root.left = build(lo, mid - 1);      // must come before the right side
        root.right = build(mid + 1, hi);
        return root;
    };
    return build(0, inorder.length - 1);
}

const postorder = (node) => (node ? [...postorder(node.left), ...postorder(node.right), node.val] : []);

const root = buildFrom([3, 9, 20, 15, 7], [9, 3, 15, 20, 7]);
console.log(root.val, root.right.left.val, postorder(root));  // 3 15 [ 9, 15, 7, 20, 3 ]

// Time Complexity: O(N) - one map look-up per node
// Space Complexity: O(N) - the map and the call stack
```

> **Interactive animation:** `all-t57-rebuild` with `code 57-q1`

2. Build from inorder and postorder

<a id="57-tree-construction-serialization-lca-q2-read-postorder-from-the-back"></a>

#### Read postorder from the back **T(N), S(N)**

The last value is the root. Before it stands the whole right side, so build **right before left** while reading backward.

```python
# Approach: Read postorder from the back
# Helpers from topic 9: TreeNode
def build_from(inorder, postorder):
    where = {value: i for i, value in enumerate(inorder)}
    values = postorder[:]

    def build(lo, hi):
        if lo > hi:
            return None
        root = TreeNode(values.pop())        # from the back
        mid = where[root.val]
        root.right = build(mid + 1, hi)      # right side first
        root.left = build(lo, mid - 1)
        return root

    return build(0, len(inorder) - 1)

def preorder(node):
    return [node.val] + preorder(node.left) + preorder(node.right) if node else []

print(preorder(build_from([9, 3, 15, 20, 7], [9, 15, 7, 20, 3])))  # [3, 9, 20, 15, 7]

# Time Complexity: O(N) - one map look-up per node
# Space Complexity: O(N) - the map and the call stack
```

```javascript
// Approach: Read postorder from the back
// Helpers from topic 9: TreeNode
function buildFrom(inorder, postorder) {
    const where = new Map(inorder.map((value, i) => [value, i]));
    const values = [...postorder];
    const build = (lo, hi) => {
        if (lo > hi) return null;
        const root = new TreeNode(values.pop());     // from the back
        const mid = where.get(root.val);
        root.right = build(mid + 1, hi);             // right side first
        root.left = build(lo, mid - 1);
        return root;
    };
    return build(0, inorder.length - 1);
}

const preorder = (node) => (node ? [node.val, ...preorder(node.left), ...preorder(node.right)] : []);

console.log(preorder(buildFrom([9, 3, 15, 20, 7], [9, 15, 7, 20, 3])));  // [ 3, 9, 20, 15, 7 ]

// Time Complexity: O(N) - one map look-up per node
// Space Complexity: O(N) - the map and the call stack
```

> **Interactive animation:** `all-t57-postorder` with `code 57-q2`

3. Sorted array to balanced BST

```text
[1, 2, 3, 4, 5, 6, 7]  ->  4 at the top, height 3
```

<a id="57-tree-construction-serialization-lca-q3-middle-becomes-the-root"></a>

#### Middle becomes the root **T(N), S(log N)**

Taking the middle gives both sides the same number of nodes, so the tree is balanced. It is binary search turned into a tree.

```python
# Approach: Middle becomes the root
# Helpers from topic 9: TreeNode
def to_bst(nums, lo=0, hi=None):
    hi = len(nums) - 1 if hi is None else hi
    if lo > hi:
        return None
    mid = (lo + hi) // 2
    return TreeNode(nums[mid], to_bst(nums, lo, mid - 1), to_bst(nums, mid + 1, hi))

def preorder(node):
    return [node.val] + preorder(node.left) + preorder(node.right) if node else []

print(preorder(to_bst([1, 2, 3, 4, 5, 6, 7])))  # [4, 2, 1, 3, 6, 5, 7]

# Time Complexity: O(N) - each element once
# Space Complexity: O(log N) - the call stack
```

```javascript
// Approach: Middle becomes the root
// Helpers from topic 9: TreeNode
function toBst(nums, lo = 0, hi = nums.length - 1) {
    if (lo > hi) return null;
    const mid = (lo + hi) >> 1;
    return new TreeNode(nums[mid], toBst(nums, lo, mid - 1), toBst(nums, mid + 1, hi));
}

const preorder = (node) => (node ? [node.val, ...preorder(node.left), ...preorder(node.right)] : []);

console.log(JSON.stringify(preorder(toBst([1, 2, 3, 4, 5, 6, 7]))));  // [4,2,1,3,6,5,7]

// Time Complexity: O(N) - each element once
// Space Complexity: O(log N) - the call stack
```

> **Interactive animation:** `all-t57-bst` with `code 57-q3`

4. Serialize and deserialize a tree

Turn a tree into a string and back.

```text
[1, 2, 3, null, null, 4, 5]  <->  "1,2,#,#,3,4,#,#,5,#,#"
```

<a id="57-tree-construction-serialization-lca-q4-preorder-with-markers"></a>

#### Preorder with markers **T(N), S(N)**

Write a `#` for every missing child. When reading back, the first token is the root, then comes the complete left side, then the right side. The markers show where a side ends, so no second traversal is needed and duplicates are no problem.

```python
# Approach: Preorder with markers
# Helpers from topic 9: TreeNode, build_tree
def serialize(node):
    if node is None:
        return "#"
    return f"{node.val},{serialize(node.left)},{serialize(node.right)}"

def deserialize(text):
    tokens = iter(text.split(","))

    def build():
        token = next(tokens)
        if token == "#":
            return None
        return TreeNode(int(token), build(), build())      # left, then right

    return build()

text = serialize(build_tree([1, 2, 3, None, None, 4, 5]))
print(text)  # 1,2,#,#,3,4,#,#,5,#,#
print(serialize(deserialize(text)) == text)  # True

# Time Complexity: O(N) - each node and marker once
# Space Complexity: O(N) - the text and the call stack
```

```javascript
// Approach: Preorder with markers
// Helpers from topic 9: TreeNode, buildTree
function serialize(node) {
    return node ? `${node.val},${serialize(node.left)},${serialize(node.right)}` : "#";
}

function deserialize(text) {
    const tokens = text.split(",");
    let i = 0;
    const build = () => {
        const token = tokens[i++];
        return token === "#" ? null : new TreeNode(Number(token), build(), build());  // left, then right
    };
    return build();
}

const text = serialize(buildTree([1, 2, 3, null, null, 4, 5]));
console.log(text);  // 1,2,#,#,3,4,#,#,5,#,#
console.log(serialize(deserialize(text)) === text);  // true

// Time Complexity: O(N) - each node and marker once
// Space Complexity: O(N) - the text and the call stack
```

> **Interactive animation:** `all-t57-serialize` with `code 57-q4`

5. Lowest common ancestor

Return the LCA of two nodes, first in any binary tree, then in a BST.

```text
[6, 2, 8, 0, 4, 7, 9]:  lca(0, 4) = 2     lca(2, 4) = 2     lca(4, 7) = 6
```

<a id="57-tree-construction-serialization-lca-q5-ask-both-sides"></a>

#### 1. Ask both sides **T(N), S(H)**

A call returns one of the two nodes, or their LCA, or nothing. If both sides return something, the two nodes were found on different sides, so this node is the answer. A node that is itself one of the two stops the search below it.

```python
# Approach: Ask both sides
# Helpers from topic 9: build_tree
def lca(node, a, b):
    if node is None or node.val in (a, b):
        return node
    left, right = lca(node.left, a, b), lca(node.right, a, b)
    if left and right:
        return node                          # one on each side
    return left or right

root = build_tree([6, 2, 8, 0, 4, 7, 9])
print(lca(root, 0, 4).val, lca(root, 2, 4).val, lca(root, 4, 7).val)  # 2 2 6

# Time Complexity: O(N) - each node at most once
# Space Complexity: O(H) - the call stack
```

```javascript
// Approach: Ask both sides
// Helpers from topic 9: buildTree
function lca(node, a, b) {
    if (!node || node.val === a || node.val === b) return node;
    const left = lca(node.left, a, b), right = lca(node.right, a, b);
    if (left && right) return node;          // one on each side
    return left ?? right;
}

const root = buildTree([6, 2, 8, 0, 4, 7, 9]);
console.log(lca(root, 0, 4).val, lca(root, 2, 4).val, lca(root, 4, 7).val);  // 2 2 6

// Time Complexity: O(N) - each node at most once
// Space Complexity: O(H) - the call stack
```

<a id="57-tree-construction-serialization-lca-q5-use-the-order-of-a-bst"></a>

#### 2. Use the order of a BST **T(H), S(1)**

Both values smaller: go left. Both larger: go right. Otherwise the paths separate here. No recursion is needed.

```python
# Approach: Use the order of a BST
# Helpers from topic 9: build_tree
def lca(node, a, b):
    while True:
        if max(a, b) < node.val:
            node = node.left
        elif min(a, b) > node.val:
            node = node.right
        else:
            return node                      # the paths separate here

root = build_tree([6, 2, 8, 0, 4, 7, 9])
print(lca(root, 0, 4).val, lca(root, 2, 4).val, lca(root, 4, 7).val)  # 2 2 6

# Time Complexity: O(H) - one path down
# Space Complexity: O(1) - one pointer
```

```javascript
// Approach: Use the order of a BST
// Helpers from topic 9: buildTree
function lca(node, a, b) {
    for (;;) {
        if (Math.max(a, b) < node.val) node = node.left;
        else if (Math.min(a, b) > node.val) node = node.right;
        else return node;                    // the paths separate here
    }
}

const root = buildTree([6, 2, 8, 0, 4, 7, 9]);
console.log(lca(root, 0, 4).val, lca(root, 2, 4).val, lca(root, 4, 7).val);  // 2 2 6

// Time Complexity: O(H) - one path down
// Space Complexity: O(1) - one pointer
```

> **Interactive animation:** `all-t57-lca` with `code 57-q5`

<a id="unit-23"></a>

## Unit 23 — Algorithms · Graphs

Reachability, ordering, shortest routes, cheapest networks and maximum flow.

<a id="58-connectivity-flood-fill-bfs-variants"></a>

## 58. Connectivity, Flood Fill & BFS Variants

### Theory

- **Components** `O(V + E)` <!-- good -->
- **Multi-source BFS** `O(V + E)` <!-- good -->
- **0-1 BFS** `O(V + E)` <!-- great -->
- **Bidirectional BFS** `about O(b^(d/2))` <!-- great -->

Topic 17 introduced DFS and BFS. This topic uses them for **reachability** questions and shows three variants of BFS that solve problems the plain version cannot.

1. **Connected components.** Start a traversal at every vertex that has not been visited. The number of starts is the number of components.
2. **Flood fill.** A traversal on a grid that spreads over equal neighbouring cells: islands, paint buckets, regions.
3. **Multi-source BFS.** Put **all** sources into the queue at the beginning. The wave starts everywhere at once, and every cell gets the distance to its **nearest** source.
4. **0-1 BFS.** Edges cost 0 or 1. Use a deque: an edge with cost 0 goes to the front, one with cost 1 to the back.
5. **Bidirectional BFS.** Search from both ends and stop when the waves meet.

> **Interactive animation:** `all-t58-waves`

<a id="58-connectivity-flood-fill-bfs-variants-why-bidirectional-search-is-faster"></a>

#### Why bidirectional search is faster

1. With `b` neighbours per vertex and distance `d`, one wave visits about `b^d` vertices.
2. Two waves of depth `d / 2` visit `2 * b^(d/2)`. For `b = 10` and `d = 6` this is 2,000 instead of 1,000,000.
3. You need a known target, and you must be able to walk edges backward.

```text
0-1 BFS deque      front [ distance d | distance d ... | distance d + 1 ... ] back
cost 0: same distance   -> push to the front
cost 1: one further     -> push to the back
The deque stays sorted by itself, so no heap is needed.
```

> **Analogy** 🔥
>
> **Picture it — fires in a dry field**
>
> If ten fires start at the same moment, every spot burns at the time of its nearest fire. You do not need ten simulations. That is multi-source BFS: one queue, many starting points.

> **Interactive animation:** `all-t58-two-waves`

<a id="58-connectivity-flood-fill-bfs-variants-how-to-recognise-it"></a>

#### How to recognise it

1. "How many islands, groups or regions": components or flood fill.
2. "Distance to the nearest ...", "how long until everything is ...": multi-source BFS.
3. "Fewest changes, walls or reversals": 0-1 BFS with cost 1 for a change.
4. "Shortest transformation from A to B" with huge branching: bidirectional BFS.

- **Strength — Linear time.** Each vertex and each edge is handled a constant number of times.
- **Weakness — Only for equal or 0/1 costs.** Other weights need Dijkstra (topic 60).

> **Warning**
>
> On grids, mark a cell when it **enters** the queue. Marking it when it leaves lets the same cell in several times.

> **Interview**
>
> State what a vertex and an edge are for the given problem. For a word ladder: a vertex is a word, and an edge is a change of one letter.

### Questions

1. Number of islands

`1` is land and `0` is water. Count the groups of land connected horizontally or vertically.

```text
1 1 0 0
1 0 0 1        ->  3
0 0 1 0
```

<a id="58-connectivity-flood-fill-bfs-variants-q1-flood-fill"></a>

#### Flood fill **T(R * C), S(R * C)**

Go through all cells. A `1` is the start of a new island: count it, and sink the whole island by turning its cells into `0`. An explicit stack avoids deep recursion on large grids.

```python
# Approach: Flood fill
def count_islands(rows):
    grid = [list(row) for row in rows]
    count = 0
    for r in range(len(grid)):
        for c in range(len(grid[0])):
            if grid[r][c] != "1":
                continue
            count += 1
            grid[r][c] = "0"
            stack = [(r, c)]
            while stack:                         # sink the whole island
                x, y = stack.pop()
                for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                    if 0 <= nx < len(grid) and 0 <= ny < len(grid[0]) and grid[nx][ny] == "1":
                        grid[nx][ny] = "0"
                        stack.append((nx, ny))
    return count

print(count_islands(["1100", "1001", "0010"]), count_islands(["000"]))  # 3 0

# Time Complexity: O(R * C) - each cell is sunk once
# Space Complexity: O(R * C) - the stack in the worst case
```

```javascript
// Approach: Flood fill
function countIslands(rows) {
    const grid = rows.map((row) => [...row]);
    let count = 0;
    for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[0].length; c++) {
            if (grid[r][c] !== "1") continue;
            count++;
            grid[r][c] = "0";
            const stack = [[r, c]];
            while (stack.length) {               // sink the whole island
                const [x, y] = stack.pop();
                for (const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
                    if (grid[nx]?.[ny] === "1") {
                        grid[nx][ny] = "0";
                        stack.push([nx, ny]);
                    }
                }
            }
        }
    }
    return count;
}

console.log(countIslands(["1100", "1001", "0010"]), countIslands(["000"]));  // 3 0

// Time Complexity: O(R * C) - each cell is sunk once
// Space Complexity: O(R * C) - the stack in the worst case
```

> **Interactive animation:** `all-t58-islands` with `code 58-q1`

2. Rotting oranges

`2` is a rotten orange, `1` a fresh one, `0` an empty cell. Every minute, rot spreads to neighbouring fresh oranges. Return the minutes until none is fresh, or `-1`.

```text
2 1 1
1 1 0      ->  4
0 1 1
```

<a id="58-connectivity-flood-fill-bfs-variants-q2-multi-source-bfs"></a>

#### Multi-source BFS **T(R * C), S(R * C)**

All rotten oranges start the wave together. Each level of the BFS is one minute. Count the fresh oranges; if some remain at the end, they are unreachable.

```python
# Approach: Multi-source BFS
def minutes_to_rot(cells):
    grid = [row[:] for row in cells]
    wave = [(r, c) for r, row in enumerate(grid) for c, v in enumerate(row) if v == 2]
    fresh = sum(row.count(1) for row in grid)
    minutes = 0
    while wave and fresh:
        minutes += 1
        following = []
        for r, c in wave:                        # one minute: the whole level
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= nr < len(grid) and 0 <= nc < len(grid[0]) and grid[nr][nc] == 1:
                    grid[nr][nc] = 2
                    fresh -= 1
                    following.append((nr, nc))
        wave = following
    return -1 if fresh else minutes

print(minutes_to_rot([[2, 1, 1], [1, 1, 0], [0, 1, 1]]), minutes_to_rot([[2, 0, 1]]))  # 4 -1

# Time Complexity: O(R * C) - each orange enters the queue once
# Space Complexity: O(R * C) - the queue
```

```javascript
// Approach: Multi-source BFS
function minutesToRot(cells) {
    const grid = cells.map((row) => [...row]);
    let wave = [], fresh = 0, minutes = 0;
    grid.forEach((row, r) => row.forEach((v, c) => {
        if (v === 2) wave.push([r, c]);
        if (v === 1) fresh++;
    }));
    while (wave.length && fresh) {
        minutes++;
        const following = [];
        for (const [r, c] of wave) {             // one minute: the whole level
            for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
                if (grid[nr]?.[nc] === 1) {
                    grid[nr][nc] = 2;
                    fresh--;
                    following.push([nr, nc]);
                }
            }
        }
        wave = following;
    }
    return fresh ? -1 : minutes;
}

console.log(minutesToRot([[2, 1, 1], [1, 1, 0], [0, 1, 1]]), minutesToRot([[2, 0, 1]]));  // 4 -1

// Time Complexity: O(R * C) - each orange enters the queue once
// Space Complexity: O(R * C) - the queue
```

> **Interactive animation:** `all-t58-rot` with `code 58-q2`

3. Fewest walls to break

Move from the top-left to the bottom-right cell. Entering a wall (`1`) means breaking it. Return the smallest number of broken walls.

```text
0 1 0
1 1 0      ->  1
0 0 0
```

<a id="58-connectivity-flood-fill-bfs-variants-q3-0-1-bfs"></a>

#### 0-1 BFS **T(R * C), S(R * C)**

Entering an open cell costs 0 and a wall costs 1. With a deque, cells come out in order of their cost: free moves are handled first. A cell may be improved later, so check whether the new cost is lower.

```python
# Approach: 0-1 BFS
from collections import deque

def fewest_walls(grid):
    rows, cols = len(grid), len(grid[0])
    cost = [[float("inf")] * cols for _ in range(rows)]
    cost[0][0] = grid[0][0]
    d = deque([(0, 0)])
    while d:
        r, c = d.popleft()
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < rows and 0 <= nc < cols and cost[r][c] + grid[nr][nc] < cost[nr][nc]:
                cost[nr][nc] = cost[r][c] + grid[nr][nc]
                if grid[nr][nc]:
                    d.append((nr, nc))           # cost 1: to the back
                else:
                    d.appendleft((nr, nc))       # cost 0: to the front
    return cost[-1][-1]

print(fewest_walls([[0, 1, 0], [1, 1, 0], [0, 0, 0]]), fewest_walls([[0, 0], [1, 0]]))  # 1 0

# Time Complexity: O(R * C) - each cell is improved only a few times
# Space Complexity: O(R * C) - costs and the deque
```

```javascript
// Approach: 0-1 BFS
function fewestWalls(grid) {
    const cost = grid.map((row) => row.map(() => Infinity));
    cost[0][0] = grid[0][0];
    let now = [[0, 0]], later = [];              // two arrays act as the two ends of the deque
    while (now.length) {
        const [r, c] = now.pop();
        for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
            const wall = grid[nr]?.[nc];
            if (wall === undefined || cost[r][c] + wall >= cost[nr][nc]) continue;
            cost[nr][nc] = cost[r][c] + wall;
            (wall ? later : now).push([nr, nc]); // cost 0 is handled first
        }
        if (!now.length) [now, later] = [later, []];
    }
    return cost.at(-1).at(-1);
}

console.log(fewestWalls([[0, 1, 0], [1, 1, 0], [0, 0, 0]]), fewestWalls([[0, 0], [1, 0]]));  // 1 0

// Time Complexity: O(R * C) - each cell is improved only a few times
// Space Complexity: O(R * C) - costs and the deque
```

> **Interactive animation:** `all-t58-walls` with `code 58-q3`

4. Word ladder

Change one letter at a time; every intermediate word must be in the list. Return the number of words in the shortest chain, or 0.

```text
hit -> cog, list [hot, dot, dog, lot, log, cog]  ->  5      hit hot dot dog cog
```

<a id="58-connectivity-flood-fill-bfs-variants-q4-bidirectional-bfs"></a>

#### Bidirectional BFS **T(N * L * 26), S(N)**

The words are vertices. Always expand the **smaller** of the two waves by one step. If a new word already belongs to the other wave, the chain is complete. **Tip:** generating all neighbours by replacing each letter is faster than comparing with every word in a long list.

```python
# Approach: Bidirectional BFS
def ladder(begin, end, words):
    words = set(words)
    if end not in words:
        return 0
    front, back, steps = {begin}, {end}, 1
    while front and back:
        if len(front) > len(back):
            front, back = back, front            # expand the smaller wave
        words -= front
        steps += 1
        following = set()
        for word in front:
            for i in range(len(word)):
                for ch in "abcdefghijklmnopqrstuvwxyz":
                    changed = word[:i] + ch + word[i + 1:]
                    if changed in back:
                        return steps             # the waves meet
                    if changed in words:
                        following.add(changed)
        words -= following
        front = following
    return 0

print(ladder("hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]))  # 5
print(ladder("hit", "cog", ["hot", "dot"]))  # 0

# Time Complexity: O(N * L * 26) - in the worst case; usually far less, because the waves stay small
# Space Complexity: O(N) - the word set and the waves
```

```javascript
// Approach: Bidirectional BFS
function ladder(begin, end, list) {
    const words = new Set(list);
    if (!words.has(end)) return 0;
    let front = new Set([begin]), back = new Set([end]), steps = 1;
    while (front.size && back.size) {
        if (front.size > back.size) [front, back] = [back, front];   // expand the smaller wave
        for (const word of front) words.delete(word);
        steps++;
        const following = new Set();
        for (const word of front) {
            for (let i = 0; i < word.length; i++) {
                for (const ch of "abcdefghijklmnopqrstuvwxyz") {
                    const changed = word.slice(0, i) + ch + word.slice(i + 1);
                    if (back.has(changed)) return steps;             // the waves meet
                    if (words.has(changed)) following.add(changed);
                }
            }
        }
        for (const word of following) words.delete(word);
        front = following;
    }
    return 0;
}

console.log(ladder("hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]));  // 5
console.log(ladder("hit", "cog", ["hot", "dot"]));  // 0

// Time Complexity: O(N * L * 26) - in the worst case; usually far less, because the waves stay small
// Space Complexity: O(N) - the word set and the waves
```

> **Interactive animation:** `all-t58-ladder` with `code 58-q4`

<a id="59-cycles-colouring-topological-sort"></a>

## 59. Cycles, Colouring & Topological Sort

### Theory

- **Cycle detection** `O(V + E)` <!-- good -->
- **Bipartite check** `O(V + E)` <!-- good -->
- **Topological sort** `O(V + E)` <!-- good -->
- **M-colouring** `O(M^V)` <!-- bad -->

Three questions about the structure of a graph: does it contain a **cycle**, can its vertices be **coloured** so that neighbours differ, and in which **order** can dependent tasks be done?

<a id="59-cycles-colouring-topological-sort-cycles"></a>

#### Cycles

1. **Undirected graph**: DFS meets a visited vertex that is not the parent it came from.
2. **Directed graph**: a visited vertex alone proves nothing. It must still be **on the current path**. Use three colours: white (new), grey (on the path), black (finished). An edge to a **grey** vertex closes a cycle.

> **Interactive animation:** `all-t59-colours`

<a id="59-cycles-colouring-topological-sort-two-colours"></a>

#### Two colours

1. A graph is **bipartite** if two colours are enough. This is true exactly when it has no cycle of **odd** length.
2. Test: give every new neighbour the opposite colour. If a neighbour already has the same colour, it is impossible.
3. For **more than two** colours no fast method is known in general; use backtracking.

> **Interactive animation:** `all-t59-more-bipartite`

<a id="59-cycles-colouring-topological-sort-topological-order"></a>

#### Topological order

1. In a DAG, line up the vertices so that every edge points forward. Think of courses with prerequisites.
2. **Kahn's algorithm (BFS)**: take a vertex with in-degree 0, remove its edges, repeat. If vertices remain at the end, there is a cycle.
3. **DFS version**: append each vertex when it is **finished**, then reverse the list.

```text
shirt -> tie -> jacket          valid orders:  shirt tie trousers shoes jacket
trousers -> shoes                              trousers shirt shoes tie jacket
trousers -> jacket              an order is usually not unique
```

> **Analogy** 🧥
>
> **Picture it — getting dressed**
>
> You cannot put on shoes before socks. Any order that respects all the arrows is fine. If two garments each had to come before the other, you would never leave the house: that is a cycle.

> **Interactive animation:** `all-t59-kahn`

<a id="59-cycles-colouring-topological-sort-how-to-recognise-it"></a>

#### How to recognise it

1. "Prerequisites", "build order", "dependencies": topological sort.
2. "Can all tasks be finished?": cycle detection in a directed graph.
3. "Two teams", "possible dislikes", "odd cycle": bipartite check.
4. "Longest path in a DAG" or "fewest semesters": process the vertices in topological order.

- **Strength — Linear and robust.** A single traversal answers each question.
- **Weakness — Only for DAGs.** With a cycle there is no topological order at all.

> **Warning**
>
> Start from **every** unvisited vertex. The cycle or the odd ring may be in another component.

> **Interview**
>
> For directed graphs explain why "visited" is not enough: two paths may lead to the same vertex without forming a cycle.

### Questions

1. Detect a cycle

Decide whether a graph contains a cycle, once for an undirected and once for a directed graph.

<a id="59-cycles-colouring-topological-sort-q1-parent-check-and-three-colours"></a>

#### Parent check and three colours **T(V + E), S(V)**

In the undirected case ignore the edge back to the parent. In the directed case keep the state of each vertex: a grey neighbour lies on the current path, so the path forms a loop.

```python
# Approach: Parent check and three colours
# Helpers from topic 10: make_graph
def has_cycle_undirected(graph):
    seen = set()

    def visit(u, parent):
        seen.add(u)
        for v in graph[u]:
            if v == parent:
                continue
            if v in seen or visit(v, u):
                return True
        return False

    return any(u not in seen and visit(u, None) for u in graph)

def has_cycle_directed(graph):
    state = {}                               # missing: new, "grey": on the path, "black": finished

    def visit(u):
        state[u] = "grey"
        for v in graph[u]:
            if state.get(v) == "grey" or (v not in state and visit(v)):
                return True
        state[u] = "black"
        return False

    return any(u not in state and visit(u) for u in graph)

triangle, diamond = [("A", "B"), ("B", "C"), ("C", "A")], [("A", "B"), ("A", "C"), ("B", "D"), ("C", "D")]
print(has_cycle_undirected(make_graph(triangle)), has_cycle_undirected(make_graph(triangle[:2])))  # True False
print(has_cycle_directed(make_graph(triangle, True)), has_cycle_directed(make_graph(diamond, True)))  # True False

# Time Complexity: O(V + E) - each vertex and edge once
# Space Complexity: O(V) - states and the call stack
```

```javascript
// Approach: Parent check and three colours
// Helpers from topic 10: makeGraph
function hasCycleUndirected(graph) {
    const seen = new Set();
    const visit = (u, parent) => {
        seen.add(u);
        return graph[u].some((v) => v !== parent && (seen.has(v) || visit(v, u)));
    };
    return Object.keys(graph).some((u) => !seen.has(u) && visit(u, null));
}

function hasCycleDirected(graph) {
    const state = {};                        // missing: new, "grey": on the path, "black": finished
    const visit = (u) => {
        state[u] = "grey";
        for (const v of graph[u]) {
            if (state[v] === "grey" || (!state[v] && visit(v))) return true;
        }
        state[u] = "black";
        return false;
    };
    return Object.keys(graph).some((u) => !state[u] && visit(u));
}

const triangle = [["A", "B"], ["B", "C"], ["C", "A"]];
const diamond = [["A", "B"], ["A", "C"], ["B", "D"], ["C", "D"]];
console.log(hasCycleUndirected(makeGraph(triangle)), hasCycleUndirected(makeGraph(triangle.slice(0, 2))));  // true false
console.log(hasCycleDirected(makeGraph(triangle, true)), hasCycleDirected(makeGraph(diamond, true)));  // true false

// Time Complexity: O(V + E) - each vertex and edge once
// Space Complexity: O(V) - states and the call stack
```

> **Interactive animation:** `all-t59-cycle` with `code 59-q1`

2. Is the graph bipartite?

Split the vertices into two groups so that every edge joins different groups, or report that it is impossible.

<a id="59-cycles-colouring-topological-sort-q2-two-colour-bfs"></a>

#### Two-colour BFS **T(V + E), S(V)**

Give the start vertex colour 0 and every neighbour the other colour. A conflict means there is an odd cycle. Repeat for every component.

```python
# Approach: Two-colour BFS
# Helpers from topic 10: make_graph
def two_groups(graph):
    colour = {}
    for start in graph:
        if start in colour:
            continue
        colour[start], stack = 0, [start]
        while stack:
            u = stack.pop()
            for v in graph[u]:
                if v not in colour:
                    colour[v] = 1 - colour[u]
                    stack.append(v)
                elif colour[v] == colour[u]:
                    return None              # an odd cycle
    return [sorted(v for v in colour if colour[v] == c) for c in (0, 1)]

print(two_groups(make_graph([("A", "B"), ("B", "C"), ("C", "D"), ("D", "A")])))  # [['A', 'C'], ['B', 'D']]
print(two_groups(make_graph([("A", "B"), ("B", "C"), ("C", "A")])))  # None

# Time Complexity: O(V + E) - each vertex and edge once
# Space Complexity: O(V) - the colours
```

```javascript
// Approach: Two-colour BFS
// Helpers from topic 10: makeGraph
function twoGroups(graph) {
    const colour = {};
    for (const start in graph) {
        if (start in colour) continue;
        colour[start] = 0;
        const stack = [start];
        while (stack.length) {
            const u = stack.pop();
            for (const v of graph[u]) {
                if (!(v in colour)) {
                    colour[v] = 1 - colour[u];
                    stack.push(v);
                } else if (colour[v] === colour[u]) {
                    return null;             // an odd cycle
                }
            }
        }
    }
    return [0, 1].map((c) => Object.keys(colour).filter((v) => colour[v] === c).sort());
}

console.log(twoGroups(makeGraph([["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"]])));  // [ [ 'A', 'C' ], [ 'B', 'D' ] ]
console.log(twoGroups(makeGraph([["A", "B"], ["B", "C"], ["C", "A"]])));  // null

// Time Complexity: O(V + E) - each vertex and edge once
// Space Complexity: O(V) - the colours
```

> **Interactive animation:** `all-t59-bipartite` with `code 59-q2`

3. Course schedule

`[a, b]` means course `b` must be finished before `a`. Return a possible order of all courses, or an empty list.

```text
4 courses, [1,0] [2,0] [3,1] [3,2]  ->  [0, 1, 2, 3]
```

<a id="59-cycles-colouring-topological-sort-q3-kahns-algorithm"></a>

#### 1. Kahn's algorithm **T(V + E), S(V + E)**

A course without open prerequisites can be taken now. Finishing it lowers the in-degree of the courses that depend on it. If the queue becomes empty too early, the remaining courses wait for each other.

```python
# Approach: Kahn's algorithm
def course_order(n, prerequisites):
    after, open_count = [[] for _ in range(n)], [0] * n
    for course, before in prerequisites:
        after[before].append(course)
        open_count[course] += 1
    order = [c for c in range(n) if open_count[c] == 0]
    for course in order:                     # the list grows while we loop over it
        for following in after[course]:
            open_count[following] -= 1
            if open_count[following] == 0:
                order.append(following)
    return order if len(order) == n else []

print(course_order(4, [[1, 0], [2, 0], [3, 1], [3, 2]]), course_order(2, [[0, 1], [1, 0]]))  # [0, 1, 2, 3] []

# Time Complexity: O(V + E) - each course and prerequisite once
# Space Complexity: O(V + E) - the graph and the in-degrees
```

```javascript
// Approach: Kahn's algorithm
function courseOrder(n, prerequisites) {
    const after = Array.from({ length: n }, () => []), open = Array(n).fill(0);
    for (const [course, before] of prerequisites) {
        after[before].push(course);
        open[course]++;
    }
    const order = open.flatMap((count, c) => (count === 0 ? [c] : []));
    for (const course of order) {            // the array grows while we loop over it
        for (const following of after[course]) {
            if (--open[following] === 0) order.push(following);
        }
    }
    return order.length === n ? order : [];
}

console.log(courseOrder(4, [[1, 0], [2, 0], [3, 1], [3, 2]]), courseOrder(2, [[0, 1], [1, 0]]));  // [ 0, 1, 2, 3 ] []

// Time Complexity: O(V + E) - each course and prerequisite once
// Space Complexity: O(V + E) - the graph and the in-degrees
```

<a id="59-cycles-colouring-topological-sort-q3-dfs-and-reversed-finishing-order"></a>

#### 2. DFS and reversed finishing order **T(V + E), S(V + E)**

A vertex is finished only after everything that depends on it. So the finishing order, read backward, is a topological order. The three colours detect a cycle on the way.

```python
# Approach: DFS and reversed finishing order
def course_order(n, prerequisites):
    after = [[] for _ in range(n)]
    for course, before in prerequisites:
        after[before].append(course)
    state, finished = [0] * n, []            # 0 new, 1 on the path, 2 finished

    def visit(u):
        state[u] = 1
        for v in after[u]:
            if state[v] == 1 or (state[v] == 0 and not visit(v)):
                return False
        state[u] = 2
        finished.append(u)
        return True

    ok = all(state[u] or visit(u) for u in range(n))
    return finished[::-1] if ok else []

def is_valid(order, prerequisites):
    return all(order.index(before) < order.index(course) for course, before in prerequisites)

pairs = [[1, 0], [2, 0], [3, 1], [3, 2]]
print(course_order(4, pairs), is_valid(course_order(4, pairs), pairs), course_order(2, [[0, 1], [1, 0]]))  # [0, 2, 1, 3] True []

# Time Complexity: O(V + E) - each course and prerequisite once
# Space Complexity: O(V + E) - the graph and the call stack
```

```javascript
// Approach: DFS and reversed finishing order
function courseOrder(n, prerequisites) {
    const after = Array.from({ length: n }, () => []);
    for (const [course, before] of prerequisites) after[before].push(course);
    const state = Array(n).fill(0), finished = [];   // 0 new, 1 on the path, 2 finished
    const visit = (u) => {
        state[u] = 1;
        for (const v of after[u]) {
            if (state[v] === 1 || (state[v] === 0 && !visit(v))) return false;
        }
        state[u] = 2;
        finished.push(u);
        return true;
    };
    for (let u = 0; u < n; u++) if (!state[u] && !visit(u)) return [];
    return finished.reverse();
}

const isValid = (order, prerequisites) =>
    prerequisites.every(([course, before]) => order.indexOf(before) < order.indexOf(course));

const pairs = [[1, 0], [2, 0], [3, 1], [3, 2]];
console.log(courseOrder(4, pairs), isValid(courseOrder(4, pairs), pairs), courseOrder(2, [[0, 1], [1, 0]]));  // [ 0, 2, 1, 3 ] true []

// Time Complexity: O(V + E) - each course and prerequisite once
// Space Complexity: O(V + E) - the graph and the call stack
```

> **Interactive animation:** `all-t59-courses` with `code 59-q3`

4. Colour a graph with M colours

Give each vertex one of `m` colours so that neighbours differ. Return a colouring, or nothing.

<a id="59-cycles-colouring-topological-sort-q4-backtracking"></a>

#### Backtracking **T(M^V), S(V)**

Go through the vertices in order and try each colour that no neighbour uses. If none fits, go back. **Tip:** start with the vertices that have the most neighbours, because conflicts then appear early.

```python
# Approach: Backtracking
# Helpers from topic 10: make_graph
def colour_graph(graph, m):
    vertices, colour = sorted(graph, key=lambda u: (-len(graph[u]), u)), {}

    def place(i):
        if i == len(vertices):
            return True
        u = vertices[i]
        for c in range(m):
            if all(colour.get(v) != c for v in graph[u]):
                colour[u] = c
                if place(i + 1):
                    return True
                del colour[u]
        return False

    return dict(sorted(colour.items())) if place(0) else None

wheel = make_graph([("A", "B"), ("B", "C"), ("C", "D"), ("D", "A"), ("E", "A"), ("E", "B"), ("E", "C"), ("E", "D")])
print(colour_graph(wheel, 2), colour_graph(wheel, 3))  # None {'A': 1, 'B': 2, 'C': 1, 'D': 2, 'E': 0}

# Time Complexity: O(M^V) - in the worst case
# Space Complexity: O(V) - the colours and the call stack
```

```javascript
// Approach: Backtracking
// Helpers from topic 10: makeGraph
function colourGraph(graph, m) {
    const vertices = Object.keys(graph).sort((a, b) => graph[b].length - graph[a].length || a.localeCompare(b));
    const colour = {};
    const place = (i) => {
        if (i === vertices.length) return true;
        const u = vertices[i];
        for (let c = 0; c < m; c++) {
            if (graph[u].some((v) => colour[v] === c)) continue;
            colour[u] = c;
            if (place(i + 1)) return true;
            delete colour[u];
        }
        return false;
    };
    return place(0) ? Object.fromEntries(Object.entries(colour).sort()) : null;
}

const wheel = makeGraph([["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["E", "A"], ["E", "B"], ["E", "C"], ["E", "D"]]);
console.log(colourGraph(wheel, 2), colourGraph(wheel, 3));  // null { A: 1, B: 2, C: 1, D: 2, E: 0 }

// Time Complexity: O(M^V) - in the worst case
// Space Complexity: O(V) - the colours and the call stack
```

> **Interactive animation:** `all-t59-mcolour` with `code 59-q4`

<a id="60-shortest-paths"></a>

## 60. Shortest Paths

### Theory

- **BFS, equal weights** `O(V + E)` <!-- great -->
- **Dijkstra** `O(E log V)` <!-- good -->
- **Bellman-Ford** `O(V * E)` <!-- ok -->
- **Floyd-Warshall** `O(V^3)` <!-- bad -->

The shortest path depends on the **weights**. Each algorithm makes one assumption about them; choose the fastest one whose assumption holds.

1. **All edges cost the same**: BFS. The first arrival is the shortest.
2. **No negative weights**: Dijkstra. Always finish the closest open vertex.
3. **Negative weights possible**: Bellman-Ford. It also finds negative cycles.
4. **All pairs of vertices**: Floyd-Warshall. Three short loops, for up to about 400 vertices.

All of them use **relaxation**: if the way over `u` to `v` is shorter than the best known one, update it. `dist[v] = min(dist[v], dist[u] + w)`.

> **Interactive animation:** `all-t60-relax`

<a id="60-shortest-paths-why-dijkstra-works-and-when-it-does-not"></a>

#### Why Dijkstra works, and when it does not

1. The vertex with the smallest open distance is final. Every other way to it leads through a vertex that is already further away.
2. This argument needs **non-negative** weights. A negative edge could still make it shorter later.
3. Use a heap. When a distance improves, push a new entry and ignore the outdated one later (lazy deletion).

> **Interactive animation:** `all-t60-negative`

<a id="60-shortest-paths-bellman-ford"></a>

#### Bellman-Ford

1. A shortest path without a cycle has at most `V - 1` edges.
2. Relax **all** edges `V - 1` times. After round `k` every shortest path with at most `k` edges is correct.
3. If another round still improves something, there is a **negative cycle**, and no shortest path exists.

> **Interactive animation:** `all-t60-more-bellman`

<a id="60-shortest-paths-floyd-warshall"></a>

#### Floyd-Warshall

1. Allow the vertices `0, 1, 2, ...` one after another as **intermediate stops**.
2. `d[i][j] = min(d[i][j], d[i][k] + d[k][j])`, with `k` in the **outermost** loop.

> **Analogy** 💧
>
> **Picture it — water flowing through pipes**
>
> Pour water into the start. It reaches the nearest junction first and spreads from there. The moment in which water arrives at a junction is its shortest distance, and it can never arrive earlier again. That is Dijkstra.

> **Interactive animation:** `all-t60-more-floyd`

<a id="60-shortest-paths-how-to-recognise-it"></a>

#### How to recognise it

1. "Fewest steps": BFS. "Cheapest route": Dijkstra.
2. "At most K stops": Bellman-Ford with `K + 1` rounds.
3. "Minimise the largest step on the way": Dijkstra with `max` instead of `+`.
4. "Exchange rates, possible profit": negative cycle on logarithms.

- **Strength — Covers almost all route problems.** The same skeleton with another "cost" answers many questions.
- **Weakness — One wrong assumption breaks it.** Dijkstra with a negative edge returns wrong distances without any warning.

> **Warning**
>
> In Floyd-Warshall the order of the loops matters. With `k` inside, the results are wrong.

> **Interview**
>
> Always ask first whether weights can be negative. Then name the algorithm and its assumption together.

### Questions

1. Dijkstra with path reconstruction

Return the shortest distance and the route from a start to a target. No weight is negative.

```text
A-B 4, A-C 1, C-B 2, B-D 5, C-D 8     A to D  ->  8, A C B D
```

<a id="60-shortest-paths-q1-min-heap-of-distances"></a>

#### Min-heap of distances **T(E log V), S(V + E)**

Take the closest open vertex, relax its edges, and remember for each vertex where the best way came from. The route is read backward from the target. **Tip:** when the target leaves the heap, its distance is final and you can stop.

```python
# Approach: Min-heap of distances
def dijkstra(graph, start, target):
    dist, came_from, heap = {start: 0}, {}, [(0, start)]
    while heap:
        d, u = heapq.heappop(heap)
        if u == target:
            break
        if d > dist[u]:
            continue                             # an outdated entry
        for v, w in graph[u].items():
            if d + w < dist.get(v, float("inf")):
                dist[v] = d + w                  # relax the edge
                came_from[v] = u
                heapq.heappush(heap, (dist[v], v))
    if target not in dist:
        return None
    path = [target]
    while path[-1] != start:
        path.append(came_from[path[-1]])
    return dist[target], path[::-1]

graph = {"A": {"B": 4, "C": 1}, "B": {"D": 5}, "C": {"B": 2, "D": 8}, "D": {}, "E": {}}
print(dijkstra(graph, "A", "D"), dijkstra(graph, "A", "E"))  # (8, ['A', 'C', 'B', 'D']) None

# Time Complexity: O(E log V) - each edge pushes at most one entry
# Space Complexity: O(V + E) - distances and the heap
```

```javascript
// Approach: Min-heap of distances
// Helpers from topic 26: Heap
function dijkstra(graph, start, target) {
    const dist = { [start]: 0 }, cameFrom = {};
    const heap = new Heap([[0, start]], (a, b) => a[0] < b[0]);
    while (heap.size) {
        const [d, u] = heap.pop();
        if (u === target) break;
        if (d > dist[u]) continue;               // an outdated entry
        for (const [v, w] of Object.entries(graph[u])) {
            if (d + w < (dist[v] ?? Infinity)) {
                dist[v] = d + w;                 // relax the edge
                cameFrom[v] = u;
                heap.push([dist[v], v]);
            }
        }
    }
    if (!(target in dist)) return null;
    const path = [target];
    while (path.at(-1) !== start) path.push(cameFrom[path.at(-1)]);
    return [dist[target], path.reverse()];
}

const graph = { A: { B: 4, C: 1 }, B: { D: 5 }, C: { B: 2, D: 8 }, D: {}, E: {} };
console.log(dijkstra(graph, "A", "D"), dijkstra(graph, "A", "E"));  // [ 8, [ 'A', 'C', 'B', 'D' ] ] null

// Time Complexity: O(E log V) - each edge pushes at most one entry
// Space Complexity: O(V + E) - distances and the heap
```

> **Interactive animation:** `all-t60-dijkstra` with `code 60-q1`

2. Bellman-Ford with negative cycles

Return all distances from a start vertex, or report a negative cycle.

```text
0->1 4, 0->2 5, 2->1 -3, 1->3 2   from 0  ->  [0, 2, 5, 4]
```

<a id="60-shortest-paths-q2-relax-every-edge-v-1-times"></a>

#### Relax every edge V - 1 times **T(V * E), S(V)**

No heap and no order: just go through the edge list again and again. Stop early when a round changes nothing. An improvement in round `V` proves that there is a negative cycle.

```python
# Approach: Relax every edge V - 1 times
def bellman_ford(n, edges, start):
    dist = [float("inf")] * n
    dist[start] = 0
    for _ in range(n):
        changed = False
        for u, v, w in edges:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                changed = True
        if not changed:
            return dist
    return None                                  # still improving in round n: negative cycle

print(bellman_ford(4, [(0, 1, 4), (0, 2, 5), (2, 1, -3), (1, 3, 2)], 0))  # [0, 2, 5, 4]
print(bellman_ford(3, [(0, 1, 1), (1, 2, -1), (2, 1, -1)], 0))  # None

# Time Complexity: O(V * E) - at most V rounds
# Space Complexity: O(V) - the distances
```

```javascript
// Approach: Relax every edge V - 1 times
function bellmanFord(n, edges, start) {
    const dist = Array(n).fill(Infinity);
    dist[start] = 0;
    for (let round = 0; round < n; round++) {
        let changed = false;
        for (const [u, v, w] of edges) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                changed = true;
            }
        }
        if (!changed) return dist;
    }
    return null;                                 // still improving in round n: negative cycle
}

console.log(bellmanFord(4, [[0, 1, 4], [0, 2, 5], [2, 1, -3], [1, 3, 2]], 0));  // [ 0, 2, 5, 4 ]
console.log(bellmanFord(3, [[0, 1, 1], [1, 2, -1], [2, 1, -1]], 0));  // null

// Time Complexity: O(V * E) - at most V rounds
// Space Complexity: O(V) - the distances
```

> **Interactive animation:** `all-t60-bellman` with `code 60-q2`

3. Cheapest flight with at most K stops

```text
0->1 100, 1->2 100, 2->3 100, 0->3 500     0 to 3
K = 1 -> 500        K = 2 -> 300
```

<a id="60-shortest-paths-q3-bellman-ford-with-k-1-rounds"></a>

#### Bellman-Ford with K + 1 rounds **T(K * E), S(V)**

`K` stops means at most `K + 1` flights, and round `r` covers all routes with at most `r` flights. **Watch out:** use a **copy** of the previous round. Otherwise a single round could chain several flights. Plain Dijkstra fails here, because a more expensive route with fewer stops may be needed.

```python
# Approach: Bellman-Ford with K + 1 rounds
def cheapest(n, flights, src, dst, k):
    dist = [float("inf")] * n
    dist[src] = 0
    for _ in range(k + 1):
        following = dist[:]                      # only routes from the previous round count
        for u, v, price in flights:
            following[v] = min(following[v], dist[u] + price)
        dist = following
    return dist[dst] if dist[dst] < float("inf") else -1

flights = [(0, 1, 100), (1, 2, 100), (2, 3, 100), (0, 3, 500)]
print(cheapest(4, flights, 0, 3, 1), cheapest(4, flights, 0, 3, 2), cheapest(4, flights, 3, 0, 5))  # 500 300 -1

# Time Complexity: O(K * E) - K + 1 rounds
# Space Complexity: O(V) - two arrays
```

```javascript
// Approach: Bellman-Ford with K + 1 rounds
function cheapest(n, flights, src, dst, k) {
    let dist = Array(n).fill(Infinity);
    dist[src] = 0;
    for (let round = 0; round <= k; round++) {
        const following = [...dist];             // only routes from the previous round count
        for (const [u, v, price] of flights) {
            following[v] = Math.min(following[v], dist[u] + price);
        }
        dist = following;
    }
    return dist[dst] < Infinity ? dist[dst] : -1;
}

const flights = [[0, 1, 100], [1, 2, 100], [2, 3, 100], [0, 3, 500]];
console.log(cheapest(4, flights, 0, 3, 1), cheapest(4, flights, 0, 3, 2), cheapest(4, flights, 3, 0, 5));  // 500 300 -1

// Time Complexity: O(K * E) - K + 1 rounds
// Space Complexity: O(V) - two arrays
```

> **Interactive animation:** `all-t60-stops` with `code 60-q3`

4. Shortest paths between all pairs

<a id="60-shortest-paths-q4-floyd-warshall"></a>

#### Floyd-Warshall **T(V^3), S(V^2)**

Start with the direct edges. Then allow one more vertex as an intermediate stop in each round. After the last round every route has been considered. A negative value on the diagonal reveals a negative cycle.

```python
# Approach: Floyd-Warshall
def all_pairs(n, edges):
    INF = float("inf")
    d = [[0 if i == j else INF for j in range(n)] for i in range(n)]
    for u, v, w in edges:
        d[u][v] = min(d[u][v], w)
    for k in range(n):                           # k is the newly allowed stop
        for i in range(n):
            for j in range(n):
                d[i][j] = min(d[i][j], d[i][k] + d[k][j])
    return [["-" if x == INF else x for x in row] for row in d]

print(all_pairs(3, [(0, 1, 3), (1, 2, -2), (0, 2, 5), (2, 0, 4)]))  # [[0, 3, 1], [2, 0, -2], [4, 7, 0]]
print(all_pairs(2, [(0, 1, 7)]))  # [[0, 7], ['-', 0]]

# Time Complexity: O(V^3) - three nested loops
# Space Complexity: O(V^2) - the distance table
```

```javascript
// Approach: Floyd-Warshall
function allPairs(n, edges) {
    const d = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : Infinity)));
    for (const [u, v, w] of edges) d[u][v] = Math.min(d[u][v], w);
    for (let k = 0; k < n; k++) {                // k is the newly allowed stop
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) d[i][j] = Math.min(d[i][j], d[i][k] + d[k][j]);
        }
    }
    return d.map((row) => row.map((x) => (x === Infinity ? "-" : x)));
}

console.log(JSON.stringify(allPairs(3, [[0, 1, 3], [1, 2, -2], [0, 2, 5], [2, 0, 4]])));  // [[0,3,1],[2,0,-2],[4,7,0]]
console.log(JSON.stringify(allPairs(2, [[0, 1, 7]])));  // [[0,7],["-",0]]

// Time Complexity: O(V^3) - three nested loops
// Space Complexity: O(V^2) - the distance table
```

> **Interactive animation:** `all-t60-floyd` with `code 60-q4`

<a id="61-minimum-spanning-trees"></a>

## 61. Minimum Spanning Trees

### Theory

- **Kruskal** `O(E log E)` <!-- good -->
- **Prim with a heap** `O(E log V)` <!-- good -->
- **Edges in the result** `V - 1` <!-- great -->

A **spanning tree** connects all vertices with exactly `V - 1` edges and no cycle. The **minimum spanning tree (MST)** is the one with the smallest total weight. Think of the cheapest cable network that connects all houses.

1. **Cut property.** Divide the vertices into two groups in any way. The cheapest edge between the groups belongs to some MST. Both algorithms rest on this one fact.
2. **Kruskal**: go through the edges from cheap to expensive and take each one that does not close a cycle. Union-Find (topic 30) answers that question.
3. **Prim**: grow a single tree. Always add the cheapest edge that leads out of it. A heap finds it.
4. The **total weight** is unique, but the tree itself may not be if weights are equal.

> **Interactive animation:** `all-t61-cut`

```text
             Kruskal                     Prim
Grows        many small trees            one tree
Needs        sorted edges, Union-Find    adjacency list, heap
Best for     sparse graphs, edge lists   dense graphs
```

<a id="61-minimum-spanning-trees-mst-is-not-a-shortest-path-tree"></a>

#### MST is not a shortest path tree

1. An MST minimises the **sum of all edges**.
2. Dijkstra minimises the distance from **one start** to each vertex.
3. Between two vertices the way inside an MST can be longer than the shortest path. But it always has the smallest possible **largest edge**.

> **Analogy** 🏘️
>
> **Picture it — connecting villages with roads**
>
> Kruskal builds the cheapest road anywhere in the country, as long as it joins two parts that are not yet connected. Prim starts in one village and always extends its own network by the cheapest road. Both spend the same amount in the end.

> **Interactive animation:** `all-t61-mst-vs`

<a id="61-minimum-spanning-trees-how-to-recognise-it"></a>

#### How to recognise it

1. "Connect everything at the lowest cost".
2. "Cluster into K groups that are as far apart as possible": run Kruskal and stop when `K` groups are left.
3. "Smallest possible largest edge between two points": the path inside the MST.
4. **Maximum** spanning tree: sort in descending order.

- **Strength — Greedy that is proven.** The cut property guarantees the best result.
- **Weakness — Undirected graphs only.** Directed graphs need a different algorithm (Edmonds).

> **Warning**
>
> If the graph is not connected, there is no spanning tree. Check that you really took `V - 1` edges.

> **Interview**
>
> Explain the cut property in one sentence, and then say which data structure each algorithm needs.

### Questions

1. Cheapest network with Kruskal

Return the total weight and the edges of an MST, or nothing if the graph is not connected.

```text
0-1 4, 0-2 1, 1-2 2, 1-3 5, 2-3 8     ->  8: 0-2, 1-2, 1-3
```

<a id="61-minimum-spanning-trees-q1-sort-edges-and-join-groups"></a>

#### Sort edges and join groups **T(E log E), S(V)**

Take the cheapest edge first. If its ends are already in the same group, it would close a cycle, so skip it. Stop after `V - 1` edges.

```python
# Approach: Sort edges and join groups
# Helpers from topic 30: DSU
def kruskal(n, edges):
    groups, total, chosen = DSU(n), 0, []
    for w, a, b in sorted((w, a, b) for a, b, w in edges):
        if groups.union(a, b):               # joins two different groups
            total += w
            chosen.append([a, b])
    return [total, chosen] if len(chosen) == n - 1 else None

print(kruskal(4, [(0, 1, 4), (0, 2, 1), (1, 2, 2), (1, 3, 5), (2, 3, 8)]), kruskal(3, [(0, 1, 1)]))  # [8, [[0, 2], [1, 2], [1, 3]]] None

# Time Complexity: O(E log E) - sorting dominates
# Space Complexity: O(V) - the groups
```

```javascript
// Approach: Sort edges and join groups
// Helpers from topic 30: DSU
function kruskal(n, edges) {
    const groups = new DSU(n), chosen = [];
    let total = 0;
    for (const [a, b, w] of [...edges].sort((x, y) => x[2] - y[2])) {
        if (groups.union(a, b)) {            // joins two different groups
            total += w;
            chosen.push([a, b]);
        }
    }
    return chosen.length === n - 1 ? [total, chosen] : null;
}

console.log(kruskal(4, [[0, 1, 4], [0, 2, 1], [1, 2, 2], [1, 3, 5], [2, 3, 8]]), kruskal(3, [[0, 1, 1]]));  // [ 8, [ [ 0, 2 ], [ 1, 2 ], [ 1, 3 ] ] ] null

// Time Complexity: O(E log E) - sorting dominates
// Space Complexity: O(V) - the groups
```

> **Interactive animation:** `all-t61-kruskal` with `code 61-q1`

2. Cheapest network with Prim

<a id="61-minimum-spanning-trees-q2-grow-one-tree"></a>

#### Grow one tree **T(E log V), S(V + E)**

Start anywhere. The heap holds edges that lead out of the tree. Take the cheapest; if its far end is already inside, ignore it. The code is almost the same as Dijkstra, but the key is the **edge weight** and not the distance from the start.

```python
# Approach: Grow one tree
def prim(n, edges):
    graph = [[] for _ in range(n)]
    for a, b, w in edges:
        graph[a].append((w, b))
        graph[b].append((w, a))
    inside, total, heap = set(), 0, [(0, 0)]
    while heap and len(inside) < n:
        w, u = heapq.heappop(heap)
        if u in inside:
            continue
        inside.add(u)
        total += w
        for edge in graph[u]:
            if edge[1] not in inside:
                heapq.heappush(heap, edge)
    return total if len(inside) == n else None

print(prim(4, [(0, 1, 4), (0, 2, 1), (1, 2, 2), (1, 3, 5), (2, 3, 8)]), prim(3, [(0, 1, 1)]))  # 8 None

# Time Complexity: O(E log V) - each edge enters the heap at most twice
# Space Complexity: O(V + E) - the graph and the heap
```

```javascript
// Approach: Grow one tree
// Helpers from topic 26: Heap
function prim(n, edges) {
    const graph = Array.from({ length: n }, () => []);
    for (const [a, b, w] of edges) {
        graph[a].push([w, b]);
        graph[b].push([w, a]);
    }
    const inside = new Set(), heap = new Heap([[0, 0]], (x, y) => x[0] < y[0]);
    let total = 0;
    while (heap.size && inside.size < n) {
        const [w, u] = heap.pop();
        if (inside.has(u)) continue;
        inside.add(u);
        total += w;
        for (const edge of graph[u]) if (!inside.has(edge[1])) heap.push(edge);
    }
    return inside.size === n ? total : null;
}

console.log(prim(4, [[0, 1, 4], [0, 2, 1], [1, 2, 2], [1, 3, 5], [2, 3, 8]]), prim(3, [[0, 1, 1]]));  // 8 null

// Time Complexity: O(E log V) - each edge enters the heap at most twice
// Space Complexity: O(V + E) - the graph and the heap
```

> **Interactive animation:** `all-t61-prim` with `code 61-q2`

3. Connect all points

Points lie in a plane. Connecting two points costs `|x1 - x2| + |y1 - y2|`. Return the lowest cost to connect all.

```text
(0,0) (2,2) (3,10) (5,2) (7,0)  ->  20
```

<a id="61-minimum-spanning-trees-q3-prim-without-a-heap"></a>

#### Prim without a heap **T(N^2), S(N)**

Every pair of points is an edge, so there are about `N^2 / 2` of them. Sorting them all is wasteful. Keep an array with the cheapest connection of each outside point to the tree. In each round take the smallest and update the rest. For dense graphs this is faster than a heap.

```python
# Approach: Prim without a heap
def connect_points(points):
    best = [float("inf")] * len(points)
    best[0] = 0
    outside, total = set(range(len(points))), 0
    while outside:
        u = min(outside, key=lambda i: best[i])      # closest point outside the tree
        outside.remove(u)
        total += best[u]
        for v in outside:
            distance = abs(points[u][0] - points[v][0]) + abs(points[u][1] - points[v][1])
            best[v] = min(best[v], distance)
    return total

print(connect_points([(0, 0), (2, 2), (3, 10), (5, 2), (7, 0)]), connect_points([(1, 1)]))  # 20 0

# Time Complexity: O(N^2) - N rounds with one pass each
# Space Complexity: O(N) - one distance per point
```

```javascript
// Approach: Prim without a heap
function connectPoints(points) {
    const best = points.map((_, i) => (i ? Infinity : 0));
    const outside = new Set(points.keys());
    let total = 0;
    while (outside.size) {
        const u = [...outside].reduce((a, b) => (best[b] < best[a] ? b : a));   // closest outside point
        outside.delete(u);
        total += best[u];
        for (const v of outside) {
            const distance = Math.abs(points[u][0] - points[v][0]) + Math.abs(points[u][1] - points[v][1]);
            best[v] = Math.min(best[v], distance);
        }
    }
    return total;
}

console.log(connectPoints([[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]]), connectPoints([[1, 1]]));  // 20 0

// Time Complexity: O(N^2) - N rounds with one pass each
// Space Complexity: O(N) - one distance per point
```

> **Interactive animation:** `all-t61-points` with `code 61-q3`

<a id="62-network-flow"></a>

## 62. Network Flow

### Theory

- **Ford-Fulkerson** `O(E * F)` <!-- ok -->
- **Edmonds-Karp** `O(V * E^2)` <!-- ok -->
- **Bipartite matching** `O(V * E)` <!-- good -->

A **flow network** is a directed graph in which each edge has a **capacity**, like a pipe that carries at most so many litres per second. The question: how much can flow from the **source** `s` to the **sink** `t` at the same time?

1. **Capacity rule**: the flow on an edge is at most its capacity.
2. **Conservation**: everything that flows into a vertex flows out again, except at `s` and `t`.
3. **Residual graph**: what could still change. For an edge with capacity 10 and flow 7, there are 3 left forward, and 7 backward, meaning "7 can be taken back".
4. **Augmenting path**: a path from `s` to `t` with remaining capacity on every edge. Push as much as the narrowest edge allows.
5. If no such path exists, the flow is **maximal**.

> **Interactive animation:** `all-t62-residual`

<a id="62-network-flow-why-backward-edges-matter"></a>

#### Why backward edges matter

1. An early path may have chosen badly. The backward edge lets a later path **cancel** part of it and send it another way.
2. Without backward edges the method would be a greedy one that can get stuck too early.

> **Interactive animation:** `all-t62-undo`

<a id="62-network-flow-two-versions"></a>

#### Two versions

1. **Ford-Fulkerson**: find any augmenting path, for example with DFS. With whole numbers it needs at most `F` rounds, where `F` is the maximum flow. This can be very slow for large capacities.
2. **Edmonds-Karp**: always take a **shortest** path, found with BFS. Then the number of rounds is at most `V * E`, independent of the capacities.

<a id="62-network-flow-maximum-flow-equals-minimum-cut"></a>

#### Maximum flow equals minimum cut

1. A **cut** divides the vertices into a side with `s` and a side with `t`. Its size is the sum of the capacities leading from the first to the second.
2. The maximum flow equals the size of the smallest cut: the narrowest place of the whole network.
3. To find the cut: after the last round, take everything still reachable from `s` in the residual graph.

> **Analogy** 🚰
>
> **Picture it — water pipes in a city**
>
> Open the tap at the source and see how much arrives. If too much runs through one street, you may turn some of it back and lead it through another. The limit is not a single pipe but the narrowest ring around the source.

> **Interactive animation:** `all-t62-mincut`

<a id="62-network-flow-how-to-recognise-it"></a>

#### How to recognise it

1. "Maximum amount through a network".
2. "Assign people to jobs, one each": bipartite matching. Every edge has capacity 1.
3. "Fewest edges whose removal separates A and B": minimum cut.
4. "Number of paths without a common edge": all capacities 1.

- **Strength — Models surprisingly much.** Matching, scheduling and cutting problems all become flows.
- **Weakness — Heavy machinery.** Always check first whether a greedy or DP solution exists.

> **Warning**
>
> When you push flow, change **both** directions: lower the forward capacity and raise the backward one.

> **Interview**
>
> It is rare in interviews. Being able to explain the residual graph and max-flow min-cut in simple words is usually enough.

### Questions

1. Maximum flow with Edmonds-Karp

```text
s->a 10, s->b 5, a->b 15, a->t 5, b->t 10   ->   15
```

<a id="62-network-flow-q1-bfs-for-augmenting-paths"></a>

#### BFS for augmenting paths **T(V * E^2), S(V^2)**

Store the remaining capacities in a table. Find a shortest path with BFS, determine its narrowest edge, and update both directions. When BFS no longer reaches the sink, the reached vertices form the source side of a minimum cut.

```python
# Approach: BFS for augmenting paths
from collections import deque

def max_flow(n, edges, s, t):
    left = [[0] * n for _ in range(n)]               # remaining capacity
    for u, v, capacity in edges:
        left[u][v] += capacity
    flow = 0
    while True:
        came_from, queue = {s: None}, deque([s])
        while queue and t not in came_from:
            u = queue.popleft()
            for v in range(n):
                if v not in came_from and left[u][v] > 0:
                    came_from[v] = u
                    queue.append(v)
        if t not in came_from:
            return flow, sorted(came_from)           # value, source side of a minimum cut
        path, v = [], t
        while v != s:
            path.append((came_from[v], v))
            v = came_from[v]
        push = min(left[u][v] for u, v in path)      # the narrowest edge
        for u, v in path:
            left[u][v] -= push
            left[v][u] += push                       # this much can be taken back
        flow += push

S, A, B, T = range(4)
print(max_flow(4, [(S, A, 10), (S, B, 5), (A, B, 15), (A, T, 5), (B, T, 10)], S, T))  # (15, [0])
print(max_flow(4, [(S, A, 3), (S, B, 2), (A, T, 2), (B, T, 9)], S, T))  # (4, [0, 1])

# Time Complexity: O(V * E^2) - at most V * E rounds of BFS
# Space Complexity: O(V^2) - the capacity table
```

```javascript
// Approach: BFS for augmenting paths
function maxFlow(n, edges, s, t) {
    const left = Array.from({ length: n }, () => Array(n).fill(0));   // remaining capacity
    for (const [u, v, capacity] of edges) left[u][v] += capacity;
    let flow = 0;
    for (;;) {
        const cameFrom = new Map([[s, null]]), queue = [s];
        for (const u of queue) {
            for (let v = 0; v < n; v++) {
                if (!cameFrom.has(v) && left[u][v] > 0) {
                    cameFrom.set(v, u);
                    queue.push(v);
                }
            }
        }
        if (!cameFrom.has(t)) return [flow, [...cameFrom.keys()].sort((a, b) => a - b)];
        const path = [];
        for (let v = t; v !== s; v = cameFrom.get(v)) path.push([cameFrom.get(v), v]);
        const push = Math.min(...path.map(([u, v]) => left[u][v]));   // the narrowest edge
        for (const [u, v] of path) {
            left[u][v] -= push;
            left[v][u] += push;                                       // this much can be taken back
        }
        flow += push;
    }
}

const [S, A, B, T] = [0, 1, 2, 3];
console.log(maxFlow(4, [[S, A, 10], [S, B, 5], [A, B, 15], [A, T, 5], [B, T, 10]], S, T));  // [ 15, [ 0 ] ]
console.log(maxFlow(4, [[S, A, 3], [S, B, 2], [A, T, 2], [B, T, 9]], S, T));  // [ 4, [ 0, 1 ] ]

// Time Complexity: O(V * E^2) - at most V * E rounds of BFS
// Space Complexity: O(V^2) - the capacity table
```

> **Interactive animation:** `all-t62-edmonds` with `code 62-q1`

2. Ford-Fulkerson with DFS

Implement the simplest version and see how cancelling a bad first choice works.

<a id="62-network-flow-q2-any-augmenting-path"></a>

#### Any augmenting path **T(E * F), S(V^2)**

A recursive DFS pushes flow directly: it returns how much reached the sink and updates the edges on the way back. The code is very short. **Watch out:** with capacities like 1,000,000 an unlucky DFS may push only 1 unit per round, which is why Edmonds-Karp prefers shortest paths.

```python
# Approach: Any augmenting path
def max_flow(n, edges, s, t):
    left = [[0] * n for _ in range(n)]
    for u, v, capacity in edges:
        left[u][v] += capacity

    def push(u, amount, seen):                   # returns how much arrived at the sink
        if u == t:
            return amount
        seen.add(u)
        for v in range(n):
            if v not in seen and left[u][v] > 0:
                arrived = push(v, min(amount, left[u][v]), seen)
                if arrived:
                    left[u][v] -= arrived
                    left[v][u] += arrived
                    return arrived
        return 0

    rounds = []
    while arrived := push(s, float("inf"), set()):
        rounds.append(arrived)
    return sum(rounds), rounds

S, A, B, T = range(4)
print(max_flow(4, [(S, A, 1), (S, B, 1), (A, B, 1), (A, T, 1), (B, T, 1)], S, T))  # (2, [1, 1])
print(max_flow(4, [(S, A, 10), (S, B, 5), (A, B, 15), (A, T, 5), (B, T, 10)], S, T))  # (15, [10, 5])

# Time Complexity: O(E * F) - F is the value of the maximum flow
# Space Complexity: O(V^2) - the capacity table
```

```javascript
// Approach: Any augmenting path
function maxFlow(n, edges, s, t) {
    const left = Array.from({ length: n }, () => Array(n).fill(0));
    for (const [u, v, capacity] of edges) left[u][v] += capacity;
    const push = (u, amount, seen) => {          // returns how much arrived at the sink
        if (u === t) return amount;
        seen.add(u);
        for (let v = 0; v < n; v++) {
            if (seen.has(v) || left[u][v] === 0) continue;
            const arrived = push(v, Math.min(amount, left[u][v]), seen);
            if (arrived) {
                left[u][v] -= arrived;
                left[v][u] += arrived;
                return arrived;
            }
        }
        return 0;
    };
    const rounds = [];
    for (let arrived; (arrived = push(s, Infinity, new Set()));) rounds.push(arrived);
    return [rounds.reduce((a, b) => a + b, 0), rounds];
}

const [S, A, B, T] = [0, 1, 2, 3];
console.log(maxFlow(4, [[S, A, 1], [S, B, 1], [A, B, 1], [A, T, 1], [B, T, 1]], S, T));  // [ 2, [ 1, 1 ] ]
console.log(maxFlow(4, [[S, A, 10], [S, B, 5], [A, B, 15], [A, T, 5], [B, T, 10]], S, T));  // [ 15, [ 10, 5 ] ]

// Time Complexity: O(E * F) - F is the value of the maximum flow
// Space Complexity: O(V^2) - the capacity table
```

> **Interactive animation:** `all-t62-cancel` with `code 62-q2`

3. Assign workers to jobs

Each worker can do certain jobs, and each job needs one worker. Return the largest number of filled jobs.

```text
Ann: 0, 1     Bob: 0     Cid: 1, 2     ->  3      Bob 0, Ann 1, Cid 2
```

<a id="62-network-flow-q3-bipartite-matching"></a>

#### Bipartite matching **T(V * E), S(V)**

In a flow network with capacity 1 everywhere, an augmenting path has a simple meaning: worker `w` wants job `j`. If `j` is taken, ask its current owner to move to another job, and so on along a chain. This is called Kuhn's algorithm.

```python
# Approach: Bipartite matching
def assign(can_do, jobs):
    owner = [None] * jobs

    def find_job(worker, asked):
        for job in can_do[worker]:
            if job in asked:
                continue
            asked.add(job)
            if owner[job] is None or find_job(owner[job], asked):    # the owner moves on
                owner[job] = worker
                return True
        return False

    return sum(find_job(worker, set()) for worker in range(len(can_do))), owner

print(assign([[0, 1], [0], [1, 2]], 3), assign([[0], [0]], 1))  # (3, [1, 0, 2]) (1, [0])

# Time Complexity: O(V * E) - one search per worker
# Space Complexity: O(V) - the owner of each job
```

```javascript
// Approach: Bipartite matching
function assign(canDo, jobs) {
    const owner = Array(jobs).fill(null);
    const findJob = (worker, asked) => {
        for (const job of canDo[worker]) {
            if (asked.has(job)) continue;
            asked.add(job);
            if (owner[job] === null || findJob(owner[job], asked)) {   // the owner moves on
                owner[job] = worker;
                return true;
            }
        }
        return false;
    };
    const filled = canDo.filter((_, worker) => findJob(worker, new Set())).length;
    return [filled, owner];
}

console.log(assign([[0, 1], [0], [1, 2]], 3), assign([[0], [0]], 1));  // [ 3, [ 1, 0, 2 ] ] [ 1, [ 0 ] ]

// Time Complexity: O(V * E) - one search per worker
// Space Complexity: O(V) - the owner of each job
```

> **Interactive animation:** `all-t62-matching` with `code 62-q3`

<a id="unit-24"></a>

## Unit 24 — Algorithms · Dynamic Programming & Games

From one-dimensional recurrences to bitmask states and adversarial search.

<a id="63-dp-foundations-1d-dp"></a>

## 63. DP Foundations & 1D DP

### Theory

- **Cost** `states * work per state` <!-- good -->
- **Climbing stairs** `O(N) time, O(1) space` <!-- great -->
- **Coin change** `O(N * A)` <!-- good -->

**Dynamic programming (DP)** solves a problem by storing the answers of smaller, overlapping subproblems. It is recursion with a memory. Use it when the same question would otherwise be answered many times.

1. **Overlapping subproblems.** The call tree contains the same input again and again.
2. **Optimal substructure.** The best answer can be built from best answers of smaller parts.
3. **State.** The few numbers that describe a subproblem completely, for example "index `i`" or "index and remaining money".
4. **Transition.** How the answer of a state follows from smaller states.
5. **Base cases** and the **order** in which the states are filled.

> **Interactive animation:** `all-t63-ways`

<a id="63-dp-foundations-1d-dp-top-down-and-bottom-up"></a>

#### Top-down and bottom-up

1. **Top-down (memoization)**: write the recursion and store each result. Natural to write, and it computes only the states that are needed.
2. **Bottom-up (tabulation)**: fill a table from small to large. No recursion limit, and usually a bit faster.
3. **Less memory**: if a state needs only the previous one or two entries, keep just those.

```text
Climbing stairs, 1 or 2 steps at a time
state        ways(i): number of ways to reach step i
transition   ways(i) = ways(i - 1) + ways(i - 2)
base         ways(0) = 1, ways(1) = 1
order        i = 2, 3, ..., n
answer       ways(n)
```

> **Interactive animation:** `all-t63-directions`

<a id="63-dp-foundations-1d-dp-a-recipe-in-five-questions"></a>

#### A recipe in five questions

1. What is the **last decision**? (the last step, the last coin, take or skip)
2. What do I need to know to decide? That is the **state**.
3. What does the answer look like **after** the decision? That is the transition.
4. Where does it end? Base cases.
5. How many states are there, times how much work? That is the cost.

> **Analogy** 📒
>
> **Picture it — a notebook of solved exercises**
>
> Before you solve an exercise, look whether it is already in the notebook. The first time takes effort, and every later time costs one look. DP is nothing more than keeping that notebook in order.

<a id="63-dp-foundations-1d-dp-how-to-recognise-it"></a>

#### How to recognise it

1. "Number of ways", "smallest", "largest", "is it possible", together with a sequence of **choices**.
2. A greedy choice fails, and trying everything is exponential.
3. If the problem asks for **all solutions** and not just a count or an optimum, use backtracking.

- **Strength — From exponential to polynomial.** Remembering results removes the repeated branches.
- **Weakness — The state is the hard part.** A state that is too small gives wrong answers; one that is too large is too slow.

> **Warning**
>
> Use `-1` or `None` for "not computed" only if it cannot be a real answer. Otherwise use a map.

> **Interview**
>
> Write the recursion first, even if you will present the table. It shows the state and the transition clearly.

### Questions

1. Climbing stairs

You climb 1 or 2 steps at a time. In how many ways can you reach step `n`?

```text
n = 4  ->  5      1111, 112, 121, 211, 22
```

<a id="63-dp-foundations-1d-dp-q1-top-down-with-memo"></a>

#### 1. Top-down with memo **T(N), S(N)**

The last move came from step `n - 1` or `n - 2`, so add both answers.

```python
# Approach: Top-down with memo
from functools import cache

@cache
def ways(n):
    return 1 if n < 2 else ways(n - 1) + ways(n - 2)

print(ways(4), ways(40))  # 5 165580141

# Time Complexity: O(N) - each step is computed once
# Space Complexity: O(N) - the memo and the call stack
```

```javascript
// Approach: Top-down with memo
function ways(n, memo = new Map()) {
    if (n < 2) return 1;
    if (!memo.has(n)) memo.set(n, ways(n - 1, memo) + ways(n - 2, memo));
    return memo.get(n);
}

console.log(ways(4), ways(40));  // 5 165580141

// Time Complexity: O(N) - each step is computed once
// Space Complexity: O(N) - the memo and the call stack
```

<a id="63-dp-foundations-1d-dp-q1-two-variables"></a>

#### 2. Two variables **T(N), S(1)**

Each entry needs only the two before it, so a table is unnecessary.

```python
# Approach: Two variables
def ways(n):
    before, current = 1, 1               # steps 0 and 1
    for _ in range(n - 1):
        before, current = current, before + current
    return current

print(ways(4), ways(40))  # 5 165580141

# Time Complexity: O(N) - one addition per step
# Space Complexity: O(1) - two numbers
```

```javascript
// Approach: Two variables
function ways(n) {
    let before = 1, current = 1;         // steps 0 and 1
    for (let i = 1; i < n; i++) [before, current] = [current, before + current];
    return current;
}

console.log(ways(4), ways(40));  // 5 165580141

// Time Complexity: O(N) - one addition per step
// Space Complexity: O(1) - two numbers
```

> **Interactive animation:** `all-t63-stairs` with `code 63-q1`

2. House robber

Houses stand in a row and contain money. You may not rob two neighbouring houses. Return the largest amount. Then solve the version in which the houses form a circle.

```text
[2, 7, 9, 3, 1]  ->  12      (2 + 9 + 1)
```

<a id="63-dp-foundations-1d-dp-q2-take-or-skip"></a>

#### Take or skip **T(N), S(1)**

The last decision is about the last house: skip it and keep `best(i - 1)`, or take it and add `best(i - 2)`. For the circle, the first and the last house are neighbours, so at least one is skipped: solve the row without the first and without the last, and take the larger.

```python
# Approach: Take or skip
def rob(houses):
    skip, best = 0, 0                    # best without / including the latest decision
    for money in houses:
        skip, best = best, max(best, skip + money)
    return best

def rob_circle(houses):
    if len(houses) == 1:
        return houses[0]
    return max(rob(houses[1:]), rob(houses[:-1]))

print(rob([2, 7, 9, 3, 1]), rob_circle([2, 3, 2]), rob_circle([1, 2, 3, 1]))  # 12 3 4

# Time Complexity: O(N) - one pass (two for the circle)
# Space Complexity: O(1) - two numbers
```

```javascript
// Approach: Take or skip
function rob(houses) {
    let skip = 0, best = 0;              // best without / including the latest decision
    for (const money of houses) [skip, best] = [best, Math.max(best, skip + money)];
    return best;
}

function robCircle(houses) {
    if (houses.length === 1) return houses[0];
    return Math.max(rob(houses.slice(1)), rob(houses.slice(0, -1)));
}

console.log(rob([2, 7, 9, 3, 1]), robCircle([2, 3, 2]), robCircle([1, 2, 3, 1]));  // 12 3 4

// Time Complexity: O(N) - one pass (two for the circle)
// Space Complexity: O(1) - two numbers
```

> **Interactive animation:** `all-t63-robber` with `code 63-q2`

3. Coin change

Coins may be used any number of times. **a)** Return the smallest number of coins for an amount, or `-1`. **b)** Return the number of different combinations.

```text
coins [1, 3, 4], amount 6  ->  2 coins (3 + 3)      4 combinations
```

<a id="63-dp-foundations-1d-dp-q3-two-small-tables"></a>

#### Two small tables **T(N * A), S(A)**

**a)** The last coin is one of the given coins: `fewest(a) = 1 + min(fewest(a - coin))`. **b)** To count **combinations** and not orders, take the coins one after another in the **outer** loop. If the amount were the outer loop, `1 + 3` and `3 + 1` would both be counted.

```python
# Approach: Two small tables
def fewest_coins(coins, amount):
    fewest = [0] + [float("inf")] * amount
    for a in range(1, amount + 1):
        for coin in coins:
            if coin <= a:
                fewest[a] = min(fewest[a], fewest[a - coin] + 1)
    return fewest[amount] if fewest[amount] < float("inf") else -1

def combinations(coins, amount):
    ways = [1] + [0] * amount
    for coin in coins:                       # coins outside: each combination once
        for a in range(coin, amount + 1):
            ways[a] += ways[a - coin]
    return ways[amount]

print(fewest_coins([1, 3, 4], 6), fewest_coins([5], 3), combinations([1, 3, 4], 6))  # 2 -1 4

# Time Complexity: O(N * A) - N coins, amount A
# Space Complexity: O(A) - one table
```

```javascript
// Approach: Two small tables
function fewestCoins(coins, amount) {
    const fewest = [0, ...Array(amount).fill(Infinity)];
    for (let a = 1; a <= amount; a++) {
        for (const coin of coins) {
            if (coin <= a) fewest[a] = Math.min(fewest[a], fewest[a - coin] + 1);
        }
    }
    return fewest[amount] === Infinity ? -1 : fewest[amount];
}

function combinations(coins, amount) {
    const ways = [1, ...Array(amount).fill(0)];
    for (const coin of coins) {              // coins outside: each combination once
        for (let a = coin; a <= amount; a++) ways[a] += ways[a - coin];
    }
    return ways[amount];
}

console.log(fewestCoins([1, 3, 4], 6), fewestCoins([5], 3), combinations([1, 3, 4], 6));  // 2 -1 4

// Time Complexity: O(N * A) - N coins, amount A
// Space Complexity: O(A) - one table
```

> **Interactive animation:** `all-t63-coins` with `code 63-q3`

<a id="64-longest-increasing-subsequence"></a>

## 64. Longest Increasing Subsequence

### Theory

- **DP over pairs** `O(N^2)` <!-- ok -->
- **Patience sorting** `O(N log N)` <!-- great -->
- **Space** `O(N)` <!-- good -->

A **subsequence** keeps the order but may skip elements. The **longest increasing subsequence (LIS)** is the longest one in which every value is larger than the one before.

1. **State for the simple DP**: `length[i]` is the longest increasing subsequence that **ends** at index `i`.
2. **Transition**: look at all earlier, smaller elements and extend the best one: `length[i] = 1 + max(length[j])`.
3. **Faster**: keep `tails[k]`, the **smallest possible last value** of an increasing subsequence of length `k + 1`. This list is always sorted, so binary search finds the position for each new value.

> **Interactive animation:** `all-t64-tails`

<a id="64-longest-increasing-subsequence-why-tails-works"></a>

#### Why `tails` works

1. A smaller last value is always better, because more values can follow it.
2. A new value either extends the longest subsequence (it is larger than all tails) or improves one entry: the first tail that is not smaller.
3. **Only the length** of `tails` is the answer. Its content is usually **not** a real subsequence.

```text
[10, 9, 2, 5, 3, 7, 101, 18]
tails  [10] [9] [2] [2,5] [2,3] [2,3,7] [2,3,7,101] [2,3,7,18]     length 4
```

> **Interactive animation:** `all-t64-why-tails`

<a id="64-longest-increasing-subsequence-related-problems"></a>

#### Related problems

1. **Non-decreasing** (equal values allowed): search for the first tail that is **larger** (`bisect_right`).
2. **Russian doll envelopes**: sort by width, then find the LIS of the heights.
3. **Fewest removals to make it sorted**: `N - LIS`.
4. **Fewest non-increasing sequences that cover the array**: equals the LIS length.

> **Analogy** 🃏
>
> **Picture it — the card game patience**
>
> Put each card on the leftmost pile whose top card is not smaller. If there is none, start a new pile. The number of piles at the end is the length of the LIS. The top cards are the `tails`.

- **Strength — Binary search in a DP.** A look at the structure of the states turns `N^2` into `N log N`.
- **Weakness — Reconstruction needs more work.** For the elements themselves, store predecessors.

> **Warning**
>
> For **strictly** increasing use the lower bound (`bisect_left`). With the upper bound, equal values would count as an extension.

> **Interview**
>
> Present the `N^2` version first; it is easy to explain. Then say "the inner search looks for the best smaller element, so I want a sorted structure".

### Questions

1. Length of the LIS

```text
[10, 9, 2, 5, 3, 7, 101, 18]  ->  4      [2, 3, 7, 18]
```

<a id="64-longest-increasing-subsequence-q1-best-chain-ending-here"></a>

#### 1. Best chain ending here **T(N^2), S(N)**

For each element compare with all earlier ones. It is easy to adapt to other conditions, such as "divides" instead of "smaller".

```python
# Approach: Best chain ending here
def lis(nums):
    length = []
    for i, value in enumerate(nums):
        length.append(1 + max((length[j] for j in range(i) if nums[j] < value), default=0))
    return max(length, default=0)

print(lis([10, 9, 2, 5, 3, 7, 101, 18]), lis([7, 7, 7]), lis([]))  # 4 1 0

# Time Complexity: O(N^2) - all pairs
# Space Complexity: O(N) - one length per index
```

```javascript
// Approach: Best chain ending here
function lis(nums) {
    const length = [];
    nums.forEach((value, i) => {
        let best = 0;
        for (let j = 0; j < i; j++) if (nums[j] < value) best = Math.max(best, length[j]);
        length.push(best + 1);
    });
    return Math.max(0, ...length);
}

console.log(lis([10, 9, 2, 5, 3, 7, 101, 18]), lis([7, 7, 7]), lis([]));  // 4 1 0

// Time Complexity: O(N^2) - all pairs
// Space Complexity: O(N) - one length per index
```

<a id="64-longest-increasing-subsequence-q1-patience-sorting"></a>

#### 2. Patience sorting **T(N log N), S(N)**

Replace the first tail that is not smaller, or append. A single binary search per element.

```python
# Approach: Patience sorting
from bisect import bisect_left

def lis(nums):
    tails = []
    for value in nums:
        i = bisect_left(tails, value)
        tails[i:i + 1] = [value]             # replace, or append at the end
    return len(tails)

print(lis([10, 9, 2, 5, 3, 7, 101, 18]), lis([7, 7, 7]), lis([]))  # 4 1 0

# Time Complexity: O(N log N) - one binary search per element
# Space Complexity: O(N) - the tails
```

```javascript
// Approach: Patience sorting
function lis(nums) {
    const tails = [];
    for (const value of nums) {
        let lo = 0, hi = tails.length;
        while (lo < hi) {                    // first tail that is not smaller
            const mid = (lo + hi) >> 1;
            if (tails[mid] < value) lo = mid + 1;
            else hi = mid;
        }
        tails[lo] = value;                   // replace, or append at the end
    }
    return tails.length;
}

console.log(lis([10, 9, 2, 5, 3, 7, 101, 18]), lis([7, 7, 7]), lis([]));  // 4 1 0

// Time Complexity: O(N log N) - one binary search per element
// Space Complexity: O(N) - the tails
```

> **Interactive animation:** `all-t64-lis` with `code 64-q1`

2. Print one LIS

Return the elements of a longest increasing subsequence.

<a id="64-longest-increasing-subsequence-q2-remember-the-predecessor"></a>

#### Remember the predecessor **T(N log N), S(N)**

Store **indexes** in `tails`. When a value takes position `k`, its predecessor is the current entry at position `k - 1`. Follow the links backward from the last tail.

```python
# Approach: Remember the predecessor
from bisect import bisect_left

def print_lis(nums):
    tails, at, before = [], [], []           # at[k]: index of tails[k]
    for i, value in enumerate(nums):
        k = bisect_left(tails, value)
        tails[k:k + 1] = [value]
        at[k:k + 1] = [i]
        before.append(at[k - 1] if k else -1)
    out, i = [], at[-1] if at else -1
    while i >= 0:
        out.append(nums[i])
        i = before[i]
    return out[::-1]

print(print_lis([10, 9, 2, 5, 3, 7, 101, 18]), print_lis([3, 4, 1]))  # [2, 3, 7, 18] [3, 4]

# Time Complexity: O(N log N) - one binary search per element
# Space Complexity: O(N) - tails and links
```

```javascript
// Approach: Remember the predecessor
function printLis(nums) {
    const at = [], before = [];              // at[k]: index of the smallest tail of length k + 1
    nums.forEach((value, i) => {
        let lo = 0, hi = at.length;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (nums[at[mid]] < value) lo = mid + 1;
            else hi = mid;
        }
        at[lo] = i;
        before.push(lo ? at[lo - 1] : -1);
    });
    const out = [];
    for (let i = at.at(-1) ?? -1; i >= 0; i = before[i]) out.push(nums[i]);
    return out.reverse();
}

console.log(printLis([10, 9, 2, 5, 3, 7, 101, 18]), printLis([3, 4, 1]));  // [ 2, 3, 7, 18 ] [ 3, 4 ]

// Time Complexity: O(N log N) - one binary search per element
// Space Complexity: O(N) - tails and links
```

> **Interactive animation:** `all-t64-restore` with `code 64-q2`

3. Russian doll envelopes

An envelope fits into another if both its width and its height are smaller. Return the largest number of envelopes that fit into each other.

```text
[5,4] [6,4] [6,7] [2,3]  ->  3      [2,3] in [5,4] in [6,7]
```

<a id="64-longest-increasing-subsequence-q3-sort-by-width-lis-on-height"></a>

#### Sort by width, LIS on height **T(N log N), S(N)**

After sorting by width only the heights matter. **The trick:** with equal widths sort the heights in **descending** order. Then two envelopes of the same width can never both be part of an increasing sequence.

```python
# Approach: Sort by width, LIS on height
from bisect import bisect_left

def most_envelopes(envelopes):
    tails = []
    for _, height in sorted(envelopes, key=lambda e: (e[0], -e[1])):
        i = bisect_left(tails, height)
        tails[i:i + 1] = [height]
    return len(tails)

print(most_envelopes([[5, 4], [6, 4], [6, 7], [2, 3]]), most_envelopes([[1, 1], [1, 2], [1, 3]]))  # 3 1

# Time Complexity: O(N log N) - sorting and the LIS
# Space Complexity: O(N) - the tails
```

```javascript
// Approach: Sort by width, LIS on height
function mostEnvelopes(envelopes) {
    const tails = [];
    for (const [, height] of [...envelopes].sort((a, b) => a[0] - b[0] || b[1] - a[1])) {
        let lo = 0, hi = tails.length;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (tails[mid] < height) lo = mid + 1;
            else hi = mid;
        }
        tails[lo] = height;
    }
    return tails.length;
}

console.log(mostEnvelopes([[5, 4], [6, 4], [6, 7], [2, 3]]), mostEnvelopes([[1, 1], [1, 2], [1, 3]]));  // 3 1

// Time Complexity: O(N log N) - sorting and the LIS
// Space Complexity: O(N) - the tails
```

> **Interactive animation:** `all-t64-dolls` with `code 64-q3`

<a id="65-grid-dp-catalan-numbers"></a>

## 65. Grid DP & Catalan Numbers

### Theory

- **Grid DP** `O(R * C)` <!-- good -->
- **Space with one row** `O(C)` <!-- great -->
- **Cherry pickup** `O(N^3)` <!-- ok -->
- **Catalan, table** `O(N^2)` <!-- ok -->

On a grid the state is simply the **position**. The answer of a cell follows from the few cells from which it can be reached.

1. **Moves right and down only**: each cell depends on the one above and the one on its left. Filling row by row, both are already known.
2. **Counting** adds the neighbours; **optimising** takes their minimum or maximum.
3. **Borders**: the first row and the first column have only one neighbour.
4. **One row is enough.** When filling from left to right, `row[c]` still holds the value from above, and `row[c - 1]` is the new value on the left.

> **Interactive animation:** `all-t65-grid`

<a id="65-grid-dp-catalan-numbers-which-direction"></a>

#### Which direction?

1. Usually you can fill from the start or from the end.
2. If the **condition concerns the future**, such as "never let your health fall to 0", fill from the end. Then each cell says what is needed from here on.

<a id="65-grid-dp-catalan-numbers-two-walkers-at-once"></a>

#### Two walkers at once

1. "Go there and back and collect the most" looks like two walks, but the second depends on the first.
2. Let **two walkers** start together. After the same number of steps they are on the same diagonal, so `(r1, c1, r2)` determines everything.

> **Interactive animation:** `all-t65-walkers`

<a id="65-grid-dp-catalan-numbers-catalan-numbers"></a>

#### Catalan numbers

1. The sequence `1, 1, 2, 5, 14, 42, ...` appears wherever a structure splits into a left and a right part.
2. `C(n) = sum of C(i) * C(n - 1 - i)`. There is also a formula: `C(n) = (2n choose n) / (n + 1)`.
3. It counts **binary search trees** with `n` keys, **valid bracket strings** with `n` pairs, grid paths that stay below the diagonal, and ways to cut a polygon into triangles.

> **Analogy** 🏙️
>
> **Picture it — walking through a city with one-way streets**
>
> To know how many ways lead to a crossing, ask the two crossings before it and add up. Nobody has to walk a complete route.

- **Strength — Easy to picture.** The table has the same shape as the problem.
- **Weakness — Only with an order.** If moves in all four directions are allowed, there is no filling order. Use BFS or Dijkstra.

> **Warning**
>
> With a single row, mind the direction of the loop. Overwriting a value that is still needed is the most common bug.

> **Interview**
>
> Offer the reduction to one row yourself after the table works. It is a cheap improvement and shows control.

> **Interactive animation:** `all-t65-more-catalan`

### Questions

1. Unique paths with obstacles

Move only right or down from the top-left to the bottom-right cell. `1` is blocked. Return the number of paths.

```text
0 0 0
0 1 0      ->  2
0 0 0
```

<a id="65-grid-dp-catalan-numbers-q1-one-row"></a>

#### One row **T(R * C), S(C)**

`ways[c]` is the number of paths to the current cell in column `c`. A blocked cell has 0 ways; otherwise add the left neighbour to the old value from above.

```python
# Approach: One row
def unique_paths(grid):
    ways = [1] + [0] * (len(grid[0]) - 1)
    for row in grid:
        for c, blocked in enumerate(row):
            if blocked:
                ways[c] = 0
            elif c:
                ways[c] += ways[c - 1]       # above (old value) + left (new value)
    return ways[-1]

print(unique_paths([[0, 0, 0], [0, 1, 0], [0, 0, 0]]), unique_paths([[0] * 7 for _ in range(3)]))  # 2 28

# Time Complexity: O(R * C) - each cell once
# Space Complexity: O(C) - one row
```

```javascript
// Approach: One row
function uniquePaths(grid) {
    const ways = grid[0].map((_, c) => (c ? 0 : 1));
    for (const row of grid) {
        row.forEach((blocked, c) => {
            if (blocked) ways[c] = 0;
            else if (c) ways[c] += ways[c - 1];      // above (old value) + left (new value)
        });
    }
    return ways.at(-1);
}

console.log(uniquePaths([[0, 0, 0], [0, 1, 0], [0, 0, 0]]), uniquePaths(Array.from({ length: 3 }, () => Array(7).fill(0))));  // 2 28

// Time Complexity: O(R * C) - each cell once
// Space Complexity: O(C) - one row
```

> **Interactive animation:** `all-t65-paths` with `code 65-q1`

2. Minimum path sum and triangle

**a)** Smallest sum from the top-left to the bottom-right cell, moving right or down. **b)** Smallest sum from the top to the bottom of a triangle, moving to one of the two numbers below.

```text
1 3 1                         2
1 5 1   ->  7                3 4
4 2 1                       6 5 7      ->  11
                           4 1 8 3
```

<a id="65-grid-dp-catalan-numbers-q2-row-by-row-and-bottom-up"></a>

#### Row by row, and bottom-up **T(R * C), S(C)**

**a)** Add the cheaper of the two predecessors. **b)** Start in the **last** row: each number adds the smaller of the two below. This way no borders need special treatment, and the answer stands at the top.

```python
# Approach: Row by row, and bottom-up
def min_path(grid):
    best = [0] + [float("inf")] * (len(grid[0]) - 1)
    for row in grid:
        for c, cost in enumerate(row):
            best[c] = cost + (min(best[c], best[c - 1]) if c else best[c])
    return best[-1]

def min_triangle(rows):
    best = rows[-1][:]
    for row in reversed(rows[:-1]):
        best = [value + min(best[i], best[i + 1]) for i, value in enumerate(row)]
    return best[0]

print(min_path([[1, 3, 1], [1, 5, 1], [4, 2, 1]]), min_triangle([[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]))  # 7 11

# Time Complexity: O(R * C) - each cell once
# Space Complexity: O(C) - one row
```

```javascript
// Approach: Row by row, and bottom-up
function minPath(grid) {
    const best = grid[0].map((_, c) => (c ? Infinity : 0));
    for (const row of grid) {
        row.forEach((cost, c) => {
            best[c] = cost + (c ? Math.min(best[c], best[c - 1]) : best[c]);
        });
    }
    return best.at(-1);
}

function minTriangle(rows) {
    return rows.reduceRight((best, row) => row.map((value, i) => value + Math.min(best[i], best[i + 1])),
        Array(rows.length + 1).fill(0))[0];
}

console.log(minPath([[1, 3, 1], [1, 5, 1], [4, 2, 1]]), minTriangle([[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]));  // 7 11

// Time Complexity: O(R * C) - each cell once
// Space Complexity: O(C) - one row
```

> **Interactive animation:** `all-t65-minpath` with `code 65-q2`

3. Dungeon game

A knight walks right or down. Cells change the health by their value. The health must never fall below 1. Return the smallest starting health.

```text
-2  -3   3
-5 -10   1      ->  7
10  30  -5
```

<a id="65-grid-dp-catalan-numbers-q3-fill-from-the-end"></a>

#### Fill from the end **T(R * C), S(C)**

Going forward, two values matter at once: current health and lowest health so far, and they conflict. Going **backward** there is one question: "how much health do I need when entering this cell?" It is the need of the better next cell minus the value here, but at least 1.

```python
# Approach: Fill from the end
def start_health(dungeon):
    cols = len(dungeon[0])
    need = [float("inf")] * (cols + 1)
    need[cols - 1] = 1                       # after the last cell 1 must be left
    for row in reversed(dungeon):
        for c in range(cols - 1, -1, -1):
            need[c] = max(1, min(need[c], need[c + 1]) - row[c])
        need[cols] = float("inf")
    return need[0]

print(start_health([[-2, -3, 3], [-5, -10, 1], [10, 30, -5]]), start_health([[5]]))  # 7 1

# Time Complexity: O(R * C) - each cell once
# Space Complexity: O(C) - one row
```

```javascript
// Approach: Fill from the end
function startHealth(dungeon) {
    const cols = dungeon[0].length;
    const need = Array(cols + 1).fill(Infinity);
    need[cols - 1] = 1;                      // after the last cell 1 must be left
    for (const row of [...dungeon].reverse()) {
        for (let c = cols - 1; c >= 0; c--) {
            need[c] = Math.max(1, Math.min(need[c], need[c + 1]) - row[c]);
        }
    }
    return need[0];
}

console.log(startHealth([[-2, -3, 3], [-5, -10, 1], [10, 30, -5]]), startHealth([[5]]));  // 7 1

// Time Complexity: O(R * C) - each cell once
// Space Complexity: O(C) - one row
```

> **Interactive animation:** `all-t65-dungeon` with `code 65-q3`

4. Cherry pickup

Walk from the top-left to the bottom-right cell (right or down) and back again (left or up). Collect as many cherries as possible; each cherry counts once. `-1` is blocked.

```text
0 1 -1
1 0 -1      ->  5
1 1  1
```

<a id="65-grid-dp-catalan-numbers-q4-two-walkers-together"></a>

#### Two walkers together **T(N^3), S(N^2)**

A way back is a way there read in reverse, so send two people forward at the same time. After `d` steps, person 1 is in row `r1` and person 2 in row `r2`; their columns are `d - r1` and `d - r2`. If they stand on the same cell, count the cherry once.

```python
# Approach: Two walkers together
def cherries(grid):
    n, NO = len(grid), float("-inf")
    best = {(0, 0): grid[0][0]}
    for d in range(1, 2 * n - 1):
        layer = {}
        for r1 in range(max(0, d - n + 1), min(n, d + 1)):
            for r2 in range(r1, min(n, d + 1)):          # r1 <= r2 by symmetry
                a, b = grid[r1][d - r1], grid[r2][d - r2]
                if a < 0 or b < 0:
                    continue
                before = max(best.get(tuple(sorted((p, q))), NO)
                             for p in (r1, r1 - 1) for q in (r2, r2 - 1))
                if before > NO:
                    layer[r1, r2] = before + (a if r1 == r2 else a + b)
        best = layer
    return best.get((n - 1, n - 1), 0)

print(cherries([[0, 1, -1], [1, 0, -1], [1, 1, 1]]), cherries([[1, -1], [-1, 1]]))  # 5 0

# Time Complexity: O(N^3) - 2N steps with N * N pairs of rows
# Space Complexity: O(N^2) - one layer
```

```javascript
// Approach: Two walkers together
function cherries(grid) {
    const n = grid.length;
    const key = (p, q) => (p < q ? `${p},${q}` : `${q},${p}`);
    let best = new Map([["0,0", grid[0][0]]]);
    for (let d = 1; d < 2 * n - 1; d++) {
        const layer = new Map();
        for (let r1 = Math.max(0, d - n + 1); r1 <= Math.min(n - 1, d); r1++) {
            for (let r2 = r1; r2 <= Math.min(n - 1, d); r2++) {      // r1 <= r2 by symmetry
                const a = grid[r1][d - r1], b = grid[r2][d - r2];
                if (a < 0 || b < 0) continue;
                const before = Math.max(...[[r1, r2], [r1 - 1, r2], [r1, r2 - 1], [r1 - 1, r2 - 1]]
                    .map(([p, q]) => best.get(key(p, q)) ?? -Infinity));
                if (before > -Infinity) layer.set(key(r1, r2), before + (r1 === r2 ? a : a + b));
            }
        }
        best = layer;
    }
    return best.get(key(n - 1, n - 1)) ?? 0;
}

console.log(cherries([[0, 1, -1], [1, 0, -1], [1, 1, 1]]), cherries([[1, -1], [-1, 1]]));  // 5 0

// Time Complexity: O(N^3) - 2N steps with N * N pairs of rows
// Space Complexity: O(N^2) - one layer
```

> **Interactive animation:** `all-t65-cherry` with `code 65-q4`

5. How many binary search trees?

Return the number of different BSTs with the keys `1..n`.

```text
n = 3  ->  5
```

<a id="65-grid-dp-catalan-numbers-q5-catalan-recurrence"></a>

#### Catalan recurrence **T(N^2), S(N)**

Choose the root. If `i` keys are smaller, there are `C(i)` left trees and `C(n - 1 - i)` right trees, and every combination is possible. Sum over all roots.

```python
# Approach: Catalan recurrence
from math import comb

def count_trees(n):
    catalan = [1] + [0] * n
    for size in range(1, n + 1):
        catalan[size] = sum(catalan[i] * catalan[size - 1 - i] for i in range(size))
    return catalan

print(count_trees(6), comb(12, 6) // 7)      # table and closed formula  # [1, 1, 2, 5, 14, 42, 132] 132

# Time Complexity: O(N^2) - for each n, all roots
# Space Complexity: O(N) - the table
```

```javascript
// Approach: Catalan recurrence
function countTrees(n) {
    const catalan = [1];
    for (let size = 1; size <= n; size++) {
        let sum = 0;
        for (let i = 0; i < size; i++) sum += catalan[i] * catalan[size - 1 - i];
        catalan.push(sum);
    }
    return catalan;
}

const comb = (n, k) => (k ? (comb(n - 1, k - 1) * n) / k : 1);
console.log(JSON.stringify(countTrees(6)), comb(12, 6) / 7);     // table and closed formula  // [1,1,2,5,14,42,132] 132

// Time Complexity: O(N^2) - for each n, all roots
// Space Complexity: O(N) - the table
```

> **Interactive animation:** `all-t65-catalan` with `code 65-q5`

<a id="66-knapsack"></a>

## 66. Knapsack

### Theory

- **0/1 knapsack** `O(N * W)` <!-- ok -->
- **Unbounded knapsack** `O(N * W)` <!-- ok -->
- **Space with one row** `O(W)` <!-- great -->

You have items with a **weight** and a **value** and a bag with capacity `W`. Which items give the greatest value? In **0/1 knapsack** each item can be used once, in **unbounded knapsack** any number of times.

1. **State**: `best[w]` is the greatest value with capacity `w`, using the items considered so far.
2. **Decision for each item**: leave it (`best[w]` stays) or take it (`best[w - weight] + value`).
3. The cost `N * W` depends on the **size of the number** `W`, not on the number of items. It is called **pseudo-polynomial**.

> **Interactive animation:** `all-t66-table`

<a id="66-knapsack-one-row-and-the-direction-of-the-loop"></a>

#### One row and the direction of the loop

1. **0/1**: go through the capacities from **high to low**. Then `best[w - weight]` still belongs to the row without this item, so it is used at most once.
2. **Unbounded**: go from **low to high**. Then `best[w - weight]` may already contain this item, and it can be taken again.
3. This single change of direction is the whole difference.

```text
item weight 2, value 3, capacity 4, best = [0, 0, 0, 0, 0]
high to low   w=4: best[2]+3 = 3    w=3: 3    w=2: 3      -> [0,0,3,3,3]   used once
low to high   w=2: 3    w=3: 3    w=4: best[2]+3 = 6      -> [0,0,3,3,6]   used twice
```

> **Interactive animation:** `all-t66-loop-dir`

<a id="66-knapsack-problems-in-disguise"></a>

#### Problems in disguise

1. **Subset sum**: is there a subset with sum exactly `S`? Values are true/false.
2. **Equal partition**: subset sum with half of the total.
3. **Target sum with + and -**: count subsets with sum `(total + target) / 2`.
4. **Coin change, rod cutting**: unbounded knapsack.

> **Analogy** 🎒
>
> **Picture it — packing for a hike**
>
> For every item you ask: is the bag better with it, or is the space worth more for something else? The table remembers the best bag for every size, so you never pack the same bag twice.

- **Strength — One pattern, many problems.** Once you see "take or leave, with a budget", the code is always the same three lines.
- **Weakness — Large capacities.** With `W = 10^9` the table does not fit. Then use the value as the index, or meet in the middle.

> **Warning**
>
> Decide whether the capacity must be used **exactly** or **at most**. For "exactly", all entries except index 0 start as impossible.

> **Interview**
>
> Say "pseudo-polynomial" and explain it. Many candidates call `O(N * W)` simply polynomial.

> **Interactive animation:** `all-t66-more-subset`

### Questions

1. 0/1 knapsack

```text
weights [1, 3, 4, 5], values [1, 4, 5, 7], capacity 7  ->  9      items 3 and 4 kilos
```

<a id="66-knapsack-q1-full-table-with-the-chosen-items"></a>

#### 1. Full table with the chosen items **T(N * W), S(N * W)**

The rows are items, the columns capacities. The table also shows **which** items were taken: walking back from the last cell, a different value in the row above means the item was used.

```python
# Approach: Full table with the chosen items
def knapsack(weights, values, capacity):
    best = [[0] * (capacity + 1)]
    for weight, value in zip(weights, values):
        above = best[-1]
        best.append([max(above[w], above[w - weight] + value) if w >= weight else above[w]
                     for w in range(capacity + 1)])
    taken, w = [], capacity
    for i in range(len(weights), 0, -1):
        if best[i][w] != best[i - 1][w]:             # item i - 1 made a difference
            taken.append(i - 1)
            w -= weights[i - 1]
    return best[-1][capacity], taken[::-1]

print(knapsack([1, 3, 4, 5], [1, 4, 5, 7], 7))  # (9, [1, 2])

# Time Complexity: O(N * W) - each cell once
# Space Complexity: O(N * W) - the table
```

```javascript
// Approach: Full table with the chosen items
function knapsack(weights, values, capacity) {
    const best = [Array(capacity + 1).fill(0)];
    weights.forEach((weight, i) => {
        const above = best[i];
        best.push(above.map((x, w) => (w >= weight ? Math.max(x, above[w - weight] + values[i]) : x)));
    });
    const taken = [];
    let w = capacity;
    for (let i = weights.length; i > 0; i--) {
        if (best[i][w] !== best[i - 1][w]) {         // item i - 1 made a difference
            taken.push(i - 1);
            w -= weights[i - 1];
        }
    }
    return [best.at(-1)[capacity], taken.reverse()];
}

console.log(knapsack([1, 3, 4, 5], [1, 4, 5, 7], 7));  // [ 9, [ 1, 2 ] ]

// Time Complexity: O(N * W) - each cell once
// Space Complexity: O(N * W) - the table
```

<a id="66-knapsack-q1-one-row-high-to-low"></a>

#### 2. One row, high to low **T(N * W), S(W)**

The row above is needed only until its values are overwritten. Going from right to left keeps the needed values intact.

```python
# Approach: One row, high to low
def knapsack(weights, values, capacity):
    best = [0] * (capacity + 1)
    for weight, value in zip(weights, values):
        for w in range(capacity, weight - 1, -1):    # high to low: use each item once
            best[w] = max(best[w], best[w - weight] + value)
    return best[capacity]

print(knapsack([1, 3, 4, 5], [1, 4, 5, 7], 7))  # 9

# Time Complexity: O(N * W) - each cell once
# Space Complexity: O(W) - one row
```

```javascript
// Approach: One row, high to low
function knapsack(weights, values, capacity) {
    const best = Array(capacity + 1).fill(0);
    weights.forEach((weight, i) => {
        for (let w = capacity; w >= weight; w--) {   // high to low: use each item once
            best[w] = Math.max(best[w], best[w - weight] + values[i]);
        }
    });
    return best[capacity];
}

console.log(knapsack([1, 3, 4, 5], [1, 4, 5, 7], 7));  // 9

// Time Complexity: O(N * W) - each cell once
// Space Complexity: O(W) - one row
```

> **Interactive animation:** `all-t66-zero-one` with `code 66-q1`

2. Unbounded knapsack: rod cutting

A rod of length `n` can be cut into pieces. A piece of length `i` sells for `prices[i - 1]`. Return the best income.

```text
prices [1, 5, 8, 9], n = 4  ->  10      two pieces of length 2
```

<a id="66-knapsack-q2-one-row-low-to-high"></a>

#### One row, low to high **T(N^2), S(N)**

Every length may be cut several times, so going upward is correct: `best[w - length]` may already contain the same piece.

```python
# Approach: One row, low to high
def cut_rod(prices, n):
    best = [0] * (n + 1)
    for length, price in enumerate(prices, 1):
        for w in range(length, n + 1):               # low to high: reuse is allowed
            best[w] = max(best[w], best[w - length] + price)
    return best[n]

print(cut_rod([1, 5, 8, 9], 4), cut_rod([1, 5, 8, 9, 10, 17, 17, 20], 8))  # 10 22

# Time Complexity: O(N^2) - N lengths and N capacities
# Space Complexity: O(N) - one row
```

```javascript
// Approach: One row, low to high
function cutRod(prices, n) {
    const best = Array(n + 1).fill(0);
    prices.forEach((price, i) => {
        for (let w = i + 1; w <= n; w++) {           // low to high: reuse is allowed
            best[w] = Math.max(best[w], best[w - i - 1] + price);
        }
    });
    return best[n];
}

console.log(cutRod([1, 5, 8, 9], 4), cutRod([1, 5, 8, 9, 10, 17, 17, 20], 8));  // 10 22

// Time Complexity: O(N^2) - N lengths and N capacities
// Space Complexity: O(N) - one row
```

> **Interactive animation:** `all-t66-rod` with `code 66-q2`

3. Equal partition and target sum

**a)** Can the numbers be split into two groups with the same sum? **b)** Put `+` or `-` in front of each number. In how many ways is the result the target?

```text
[1, 5, 11, 5] -> true (11 and 5 + 5 + 1)        [1, 1, 1, 1, 1], target 3 -> 5
```

<a id="66-knapsack-q3-reduce-both-to-subset-sums"></a>

#### Reduce both to subset sums **T(N * S), S(S)**

**a)** One group must have half of the total, so an odd total is impossible. **b)** Let `P` be the sum of the numbers with `+`. Then `P - (total - P) = target`, so `P = (total + target) / 2`. Both are 0/1 knapsacks; the first stores "possible", the second counts.

```python
# Approach: Reduce both to subset sums
def subset_count(nums, goal):
    ways = [1] + [0] * goal                  # one way to reach 0: take nothing
    for x in nums:
        for s in range(goal, x - 1, -1):
            ways[s] += ways[s - x]
    return ways[goal]

def can_partition(nums):
    return sum(nums) % 2 == 0 and subset_count(nums, sum(nums) // 2) > 0

def target_sum(nums, target):
    total = sum(nums) + target
    if total % 2 or total < 0:
        return 0
    return subset_count(nums, total // 2)

print(can_partition([1, 5, 11, 5]), can_partition([1, 2, 5]), target_sum([1, 1, 1, 1, 1], 3))  # True False 5

# Time Complexity: O(N * S) - S is the sum that is looked for
# Space Complexity: O(S) - one row
```

```javascript
// Approach: Reduce both to subset sums
function subsetCount(nums, goal) {
    const ways = [1, ...Array(goal).fill(0)];    // one way to reach 0: take nothing
    for (const x of nums) {
        for (let s = goal; s >= x; s--) ways[s] += ways[s - x];
    }
    return ways[goal];
}

const sum = (nums) => nums.reduce((a, b) => a + b, 0);
const canPartition = (nums) => sum(nums) % 2 === 0 && subsetCount(nums, sum(nums) / 2) > 0;

function targetSum(nums, target) {
    const total = sum(nums) + target;
    return total % 2 || total < 0 ? 0 : subsetCount(nums, total / 2);
}

console.log(canPartition([1, 5, 11, 5]), canPartition([1, 2, 5]), targetSum([1, 1, 1, 1, 1], 3));  // true false 5

// Time Complexity: O(N * S) - S is the sum that is looked for
// Space Complexity: O(S) - one row
```

> **Interactive animation:** `all-t66-subset` with `code 66-q3`

<a id="67-dp-on-strings"></a>

## 67. DP on Strings

### Theory

- **LCS, edit distance** `O(N * M)` <!-- ok -->
- **Word break** `O(N * L)` <!-- good -->
- **Space with two rows** `O(M)` <!-- great -->

For two strings the state is a **pair of positions**: `dp[i][j]` is the answer for the first `i` letters of `A` and the first `j` letters of `B`. Look at the last letters and decide what to do with them.

1. **Table with an extra row and column** for the empty string. They hold the base cases.
2. **Letters equal**: usually go diagonally, `dp[i - 1][j - 1]`.
3. **Letters different**: combine the smaller problems: drop a letter from `A`, from `B`, or from both.
4. **Reading back**: walking from the last cell to the first shows the actual alignment.

> **Interactive animation:** `all-t67-lcs-table`

```text
                  equal                     different
LCS               1 + diagonal              max(up, left)
Edit distance     diagonal                  1 + min(up, left, diagonal)
Subsequences      diagonal + up             up
Wildcard *        up (matches one more)  or  left (matches nothing)
```

<a id="67-dp-on-strings-one-string"></a>

#### One string

1. **Word break**: `dp[i]` says whether the first `i` letters can be split into words. The last word begins at some `j` with `dp[j]` true.
2. **Longest palindromic subsequence**: LCS of the string and its reverse.
3. **Fewest insertions to make a palindrome**: length minus that value.

> **Analogy** 🧬
>
> **Picture it — comparing two versions of a text**
>
> Put both versions next to each other and move two fingers. If the letters agree, both fingers move on. If not, you either skip a letter on one side or replace one. The table tries all possibilities without repeating a single comparison.

> **Interactive animation:** `all-t67-palsub`

<a id="67-dp-on-strings-how-to-recognise-it"></a>

#### How to recognise it

1. Two strings, and the words "common", "transform", "match", "interleave", "subsequence".
2. The letters may be **skipped**. For contiguous matches there are other tools (topic 49).
3. Lengths up to a few thousand fit `N * M`.

- **Strength — Always the same frame.** Only the transition changes from problem to problem.
- **Weakness — Quadratic memory.** If you need only the number, two rows are enough. For the alignment you need the full table.

> **Warning**
>
> `dp[i][j]` refers to the letters `A[i - 1]` and `B[j - 1]`. This shift by one causes most mistakes.

> **Interview**
>
> Draw the small table with the empty row and column first, fill in the base cases, and then explain one cell.

### Questions

1. Longest common subsequence

```text
"abcde", "ace"  ->  "ace"
```

<a id="67-dp-on-strings-q1-table-and-reconstruction"></a>

#### Table and reconstruction **T(N * M), S(N * M)**

If the last letters are equal, they belong to the LCS. Otherwise at least one of them is useless, so take the better of the two smaller problems. Then walk back from the end to collect the letters.

```python
# Approach: Table and reconstruction
def lcs(a, b):
    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i, x in enumerate(a, 1):
        for j, y in enumerate(b, 1):
            dp[i][j] = dp[i - 1][j - 1] + 1 if x == y else max(dp[i - 1][j], dp[i][j - 1])
    out, i, j = [], len(a), len(b)
    while i and j:
        if a[i - 1] == b[j - 1]:
            out.append(a[i - 1])
            i, j = i - 1, j - 1
        elif dp[i - 1][j] >= dp[i][j - 1]:
            i -= 1
        else:
            j -= 1
    return "".join(reversed(out))

print(lcs("abcde", "ace"), len(lcs("abc", "def")), lcs("AGGTAB", "GXTXAYB"))  # ace 0 GTAB

# Time Complexity: O(N * M) - each cell once
# Space Complexity: O(N * M) - the table, needed for the letters
```

```javascript
// Approach: Table and reconstruction
function lcs(a, b) {
    const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
        }
    }
    let out = "", i = a.length, j = b.length;
    while (i && j) {
        if (a[i - 1] === b[j - 1]) {
            out = a[i - 1] + out;
            i--;
            j--;
        } else if (dp[i - 1][j] >= dp[i][j - 1]) i--;
        else j--;
    }
    return out;
}

console.log(lcs("abcde", "ace"), lcs("abc", "def").length, lcs("AGGTAB", "GXTXAYB"));  // ace 0 GTAB

// Time Complexity: O(N * M) - each cell once
// Space Complexity: O(N * M) - the table, needed for the letters
```

> **Interactive animation:** `all-t67-lcs` with `code 67-q1`

2. Edit distance

Return the fewest single-letter insertions, deletions and replacements that turn one word into the other. Also called Levenshtein distance.

```text
"horse" -> "ros"  =  3      replace h by r, delete r, delete e
```

<a id="67-dp-on-strings-q2-two-rows"></a>

#### Two rows **T(N * M), S(M)**

Equal letters cost nothing. Otherwise the last operation was a replacement (diagonal), a deletion (up) or an insertion (left). The base cases: turning `i` letters into the empty string takes `i` deletions. Only the previous row is needed.

```python
# Approach: Two rows
def edit_distance(a, b):
    above = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        row = [i]
        for j, y in enumerate(b, 1):
            row.append(above[j - 1] if x == y else 1 + min(above[j - 1], above[j], row[-1]))
        above = row
    return above[-1]

print(edit_distance("horse", "ros"), edit_distance("intention", "execution"), edit_distance("", "abc"))  # 3 5 3

# Time Complexity: O(N * M) - each cell once
# Space Complexity: O(M) - two rows
```

```javascript
// Approach: Two rows
function editDistance(a, b) {
    let above = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
        const row = [i];
        for (let j = 1; j <= b.length; j++) {
            row.push(a[i - 1] === b[j - 1] ? above[j - 1] : 1 + Math.min(above[j - 1], above[j], row[j - 1]));
        }
        above = row;
    }
    return above.at(-1);
}

console.log(editDistance("horse", "ros"), editDistance("intention", "execution"), editDistance("", "abc"));  // 3 5 3

// Time Complexity: O(N * M) - each cell once
// Space Complexity: O(M) - two rows
```

> **Interactive animation:** `all-t67-edit` with `code 67-q2`

3. Distinct subsequences

In how many ways can `t` be obtained from `s` by deleting letters?

```text
s = "babgbag", t = "bag"  ->  5
```

<a id="67-dp-on-strings-q3-one-row-right-to-left"></a>

#### One row, right to left **T(N * M), S(M)**

For each letter of `s`: do not use it (the count stays), or use it as `t[j]` if it is equal (add the count for the first `j` letters). Go through `t` from right to left, so that a letter of `s` is used only once, just as in 0/1 knapsack.

```python
# Approach: One row, right to left
def distinct(s, t):
    ways = [1] + [0] * len(t)                # the empty target can always be reached
    for ch in s:
        for j in range(len(t), 0, -1):
            if ch == t[j - 1]:
                ways[j] += ways[j - 1]
    return ways[-1]

print(distinct("babgbag", "bag"), distinct("rabbbit", "rabbit"))  # 5 3

# Time Complexity: O(N * M) - each pair once
# Space Complexity: O(M) - one row
```

```javascript
// Approach: One row, right to left
function distinct(s, t) {
    const ways = [1, ...Array(t.length).fill(0)];    // the empty target can always be reached
    for (const ch of s) {
        for (let j = t.length; j > 0; j--) if (ch === t[j - 1]) ways[j] += ways[j - 1];
    }
    return ways.at(-1);
}

console.log(distinct("babgbag", "bag"), distinct("rabbbit", "rabbit"));  // 5 3

// Time Complexity: O(N * M) - each pair once
// Space Complexity: O(M) - one row
```

> **Interactive animation:** `all-t67-distinct` with `code 67-q3`

4. Word break

Can the string be split into words from a dictionary? A word may be used several times.

```text
"applepenapple", [apple, pen]  ->  true        "catsandog", [cats, dog, sand, and, cat]  ->  false
```

<a id="67-dp-on-strings-q4-which-prefixes-can-be-split"></a>

#### Which prefixes can be split? **T(N * L^2), S(N + D)**

`ok[i]` means that the first `i` letters can be split. Look for the last word: it ends at `i` and begins at a position `j` with `ok[j]`. **Tip:** `j` needs to go back only as far as the longest word.

```python
# Approach: Which prefixes can be split?
def word_break(s, words):
    words = set(words)
    longest = max(map(len, words))
    ok = [True] + [False] * len(s)
    for i in range(1, len(s) + 1):
        ok[i] = any(ok[j] and s[j:i] in words for j in range(max(0, i - longest), i))
    return ok[-1]

print(word_break("applepenapple", ["apple", "pen"]))  # True
print(word_break("catsandog", ["cats", "dog", "sand", "and", "cat"]))  # False

# Time Complexity: O(N * L^2) - L is the longest word; each check copies up to L letters
# Space Complexity: O(N + D) - the flags and the dictionary
```

```javascript
// Approach: Which prefixes can be split?
function wordBreak(s, list) {
    const words = new Set(list), longest = Math.max(...list.map((w) => w.length));
    const ok = [true];
    for (let i = 1; i <= s.length; i++) {
        ok[i] = false;
        for (let j = Math.max(0, i - longest); j < i && !ok[i]; j++) {
            ok[i] = ok[j] && words.has(s.slice(j, i));
        }
    }
    return ok[s.length];
}

console.log(wordBreak("applepenapple", ["apple", "pen"]));  // true
console.log(wordBreak("catsandog", ["cats", "dog", "sand", "and", "cat"]));  // false

// Time Complexity: O(N * L^2) - L is the longest word; each check copies up to L letters
// Space Complexity: O(N + D) - the flags and the dictionary
```

> **Interactive animation:** `all-t67-words` with `code 67-q4`

5. Wildcard matching

`?` matches exactly one letter and `*` matches any sequence, including the empty one. Does the pattern match the whole string?

```text
"adceb", "*a*b" -> true      "acdcb", "a*c?b" -> false
```

<a id="67-dp-on-strings-q5-the-star-has-two-choices"></a>

#### The star has two choices **T(N * M), S(M)**

`*` either matches **nothing** (go left: drop the star) or **one more letter** (go up: keep the star and drop the letter). With these two steps it covers every length. A pattern of only stars matches the empty string.

```python
# Approach: The star has two choices
def matches(s, p):
    above = [True]
    for ch in p:
        above.append(above[-1] and ch == "*")        # the empty string
    for x in s:
        row = [False]
        for j, ch in enumerate(p, 1):
            if ch == "*":
                row.append(row[-1] or above[j])      # nothing, or one more letter
            else:
                row.append(above[j - 1] and ch in (x, "?"))
        above = row
    return above[-1]

print(matches("adceb", "*a*b"), matches("acdcb", "a*c?b"), matches("", "**"))  # True False True

# Time Complexity: O(N * M) - each cell once
# Space Complexity: O(M) - two rows
```

```javascript
// Approach: The star has two choices
function matches(s, p) {
    let above = [true];
    for (const ch of p) above.push(above.at(-1) && ch === "*");      // the empty string
    for (const x of s) {
        const row = [false];
        for (let j = 1; j <= p.length; j++) {
            if (p[j - 1] === "*") row.push(row[j - 1] || above[j]);  // nothing, or one more letter
            else row.push(above[j - 1] && (p[j - 1] === "?" || p[j - 1] === x));
        }
        above = row;
    }
    return above.at(-1);
}

console.log(matches("adceb", "*a*b"), matches("acdcb", "a*c?b"), matches("", "**"));  // true false true

// Time Complexity: O(N * M) - each cell once
// Space Complexity: O(M) - two rows
```

> **Interactive animation:** `all-t67-wildcard` with `code 67-q5`

<a id="68-partition-interval-dp"></a>

## 68. Partition & Interval DP

### Theory

- **Interval DP** `O(N^3)` <!-- bad -->
- **Palindrome cuts** `O(N^2)` <!-- good -->
- **States** `O(N^2) intervals` <!-- ok -->

In **interval DP** the state is a contiguous piece `[i..j]`. You decide where to **split** it, solve both parts, and add the cost of joining them.

1. **State**: `best[i][j]` for the piece from `i` to `j`.
2. **Transition**: try every split `k` between them: `best[i][k] + best[k][j] + cost(i, k, j)`.
3. **Order**: from short pieces to long ones. The outer loop runs over the **length**.
4. **Cost**: `N^2` pieces with up to `N` splits each, so `O(N^3)`. It works for `N` up to about 500.

> **Interactive animation:** `all-t68-merge`

```text
for length in 2 .. n:                  short pieces first
    for i in 0 .. n - length:
        j = i + length
        for k in i + 1 .. j - 1:       where is the split?
            best[i][j] = min(best[i][j], best[i][k] + best[k][j] + cost)
```

<a id="68-partition-interval-dp-first-or-last-decision"></a>

#### First or last decision?

1. Usually `k` is the **first** cut or the root. The two parts are then independent.
2. In **Burst Balloons** this fails: bursting `k` first makes its neighbours touch, so the parts influence each other.
3. The trick is to let `k` be the **last** one. Until then `k` stands as a wall between the parts, and they are independent again.
4. Whenever the parts depend on each other, try thinking from the other end.

> **Interactive animation:** `all-t68-burst`

<a id="68-partition-interval-dp-partition-dp-on-a-prefix"></a>

#### Partition DP on a prefix

1. If the pieces lie side by side and only the **number** of pieces or a sum matters, a prefix is enough as state: `cuts[j] = min(cuts[i] + 1)` for every valid last piece `i..j`.
2. This has only `N` states and costs `O(N^2)`.

> **Analogy** 🪵
>
> **Picture it — cutting a board**
>
> The workshop charges by the length of the board at the moment of cutting. Cutting in the middle first gives two short boards, and later cuts become cheap. Interval DP tries every first cut and trusts that the smaller boards are already solved in the best way.

> **Interactive animation:** `all-t68-prefix`

<a id="68-partition-interval-dp-how-to-recognise-it"></a>

#### How to recognise it

1. "Merge neighbours", "cut", "burst", "multiply matrices", "put brackets": the order matters and the total cost depends on it.
2. The pieces are **contiguous**.
3. `N` is small, at most a few hundred.

- **Strength — Solves ordering problems.** It covers `N!` orders with `N^2` states.
- **Weakness — Cubic.** For large `N` you need special properties of the cost function.

> **Warning**
>
> Fill by length. If you loop over `i` from 0 upward and then `j`, pieces are needed that do not exist yet.

> **Interview**
>
> Define exactly whether the ends of `[i, j]` belong to the piece. For balloons and cuts, **excluded** ends make the code much simpler.

### Questions

1. Minimum cost to cut a stick

A stick has the length `n`. Each cut costs the length of the piece that is being cut. Choose the best order.

```text
n = 7, cuts [1, 3, 4, 5]  ->  16
```

<a id="68-partition-interval-dp-q1-intervals-between-cut-positions"></a>

#### Intervals between cut positions **T(M^3), S(M^2)**

Add 0 and `n` to the sorted positions. `best[i][j]` is the cost to make all cuts strictly between position `i` and `j`. The first cut `k` costs the full length, then both parts are independent.

```python
# Approach: Intervals between cut positions
def cut_cost(n, cuts):
    at = [0, *sorted(cuts), n]
    size = len(at)
    best = [[0] * size for _ in range(size)]
    for gap in range(2, size):                       # neighbours need no cut
        for i in range(size - gap):
            j = i + gap
            best[i][j] = at[j] - at[i] + min(best[i][k] + best[k][j] for k in range(i + 1, j))
    return best[0][-1]

print(cut_cost(7, [1, 3, 4, 5]), cut_cost(9, [5, 6, 1, 4, 2]))  # 16 22

# Time Complexity: O(M^3) - M cuts
# Space Complexity: O(M^2) - the table
```

```javascript
// Approach: Intervals between cut positions
function cutCost(n, cuts) {
    const at = [0, ...[...cuts].sort((a, b) => a - b), n];
    const best = at.map(() => Array(at.length).fill(0));
    for (let gap = 2; gap < at.length; gap++) {      // neighbours need no cut
        for (let i = 0; i + gap < at.length; i++) {
            const j = i + gap;
            let least = Infinity;
            for (let k = i + 1; k < j; k++) least = Math.min(least, best[i][k] + best[k][j]);
            best[i][j] = at[j] - at[i] + least;
        }
    }
    return best[0].at(-1);
}

console.log(cutCost(7, [1, 3, 4, 5]), cutCost(9, [5, 6, 1, 4, 2]));  // 16 22

// Time Complexity: O(M^3) - M cuts
// Space Complexity: O(M^2) - the table
```

> **Interactive animation:** `all-t68-stick` with `code 68-q1`

2. Burst balloons

Bursting balloon `k` earns `left * value * right`, using its current neighbours. Outside the row, count 1. Return the largest total.

```text
[3, 1, 5, 8]  ->  167      burst 1, 5, 3, 8:  15 + 120 + 24 + 8
```

<a id="68-partition-interval-dp-q2-which-balloon-is-the-last"></a>

#### Which balloon is the last? **T(N^3), S(N^2)**

Put a 1 at both ends. In the open interval `(i, j)` let `k` be the balloon that bursts **last**. At that moment only the walls `i` and `j` are its neighbours, so it earns `v[i] * v[k] * v[j]`. The parts on both sides were finished before, independently of each other.

```python
# Approach: Which balloon is the last?
def burst(nums):
    v = [1, *nums, 1]
    best = [[0] * len(v) for _ in v]
    for gap in range(2, len(v)):
        for i in range(len(v) - gap):
            j = i + gap
            best[i][j] = max(best[i][k] + v[i] * v[k] * v[j] + best[k][j]
                             for k in range(i + 1, j))         # k bursts last
    return best[0][-1]

print(burst([3, 1, 5, 8]), burst([1, 5]))  # 167 10

# Time Complexity: O(N^3) - N^2 intervals with up to N choices
# Space Complexity: O(N^2) - the table
```

```javascript
// Approach: Which balloon is the last?
function burst(nums) {
    const v = [1, ...nums, 1];
    const best = v.map(() => Array(v.length).fill(0));
    for (let gap = 2; gap < v.length; gap++) {
        for (let i = 0; i + gap < v.length; i++) {
            const j = i + gap;
            for (let k = i + 1; k < j; k++) {                  // k bursts last
                best[i][j] = Math.max(best[i][j], best[i][k] + v[i] * v[k] * v[j] + best[k][j]);
            }
        }
    }
    return best[0].at(-1);
}

console.log(burst([3, 1, 5, 8]), burst([1, 5]));  // 167 10

// Time Complexity: O(N^3) - N^2 intervals with up to N choices
// Space Complexity: O(N^2) - the table
```

> **Interactive animation:** `all-t68-balloons` with `code 68-q2`

3. Fewest cuts into palindromes

Cut a string so that every part is a palindrome. Return the smallest number of cuts.

```text
"aab" -> 1  (aa | b)        "abcba" -> 0
```

<a id="68-partition-interval-dp-q3-prefix-dp-with-growing-centres"></a>

#### Prefix DP with growing centres **T(N^2), S(N)**

`cuts[j]` is the smallest number for the first `j` letters. Every palindrome `s[i..j-1]` allows `cuts[j] = cuts[i] + 1`. Growing around each centre (topic 48) finds all palindromes without a table. `cuts[0] = -1`, because the first part needs no cut in front of it.

```python
# Approach: Prefix DP with growing centres
def fewest_cuts(s):
    cuts = list(range(-1, len(s)))           # worst case: a cut after every letter
    for centre in range(len(s)):
        for left, right in ((centre, centre), (centre, centre + 1)):
            while left >= 0 and right < len(s) and s[left] == s[right]:
                cuts[right + 1] = min(cuts[right + 1], cuts[left] + 1)
                left -= 1
                right += 1
    return cuts[-1]

print(fewest_cuts("aab"), fewest_cuts("abcba"), fewest_cuts("abc"))  # 1 0 2

# Time Complexity: O(N^2) - all centres with all radii
# Space Complexity: O(N) - one number per prefix
```

```javascript
// Approach: Prefix DP with growing centres
function fewestCuts(s) {
    const cuts = Array.from({ length: s.length + 1 }, (_, i) => i - 1);  // a cut after every letter
    for (let centre = 0; centre < s.length; centre++) {
        for (let [left, right] of [[centre, centre], [centre, centre + 1]]) {
            while (left >= 0 && right < s.length && s[left] === s[right]) {
                cuts[right + 1] = Math.min(cuts[right + 1], cuts[left] + 1);
                left--;
                right++;
            }
        }
    }
    return cuts.at(-1);
}

console.log(fewestCuts("aab"), fewestCuts("abcba"), fewestCuts("abc"));  // 1 0 2

// Time Complexity: O(N^2) - all centres with all radii
// Space Complexity: O(N) - one number per prefix
```

> **Interactive animation:** `all-t68-cuts` with `code 68-q3`

4. Matrix chain multiplication

Multiplying an `a x b` matrix by a `b x c` matrix takes `a * b * c` multiplications. The order of the products does not change the result, only the work. Find the cheapest order.

```text
sizes [10, 30, 5, 60]: A 10x30, B 30x5, C 5x60
(AB)C = 1500 + 3000 = 4500      A(BC) = 9000 + 18000 = 27000
```

<a id="68-partition-interval-dp-q4-split-at-the-last-product"></a>

#### Split at the last product **T(N^3), S(N^2)**

The last multiplication joins a left block and a right block. `best[i][j]` covers the matrices between the sizes `i` and `j`. Store the split to print the brackets.

```python
# Approach: Split at the last product
def matrix_chain(sizes):
    n = len(sizes)
    best, split = [[0] * n for _ in range(n)], {}
    for gap in range(2, n):
        for i in range(n - gap):
            j = i + gap
            best[i][j], split[i, j] = min(
                (best[i][k] + best[k][j] + sizes[i] * sizes[k] * sizes[j], k) for k in range(i + 1, j))

    def show(i, j):
        if j == i + 1:
            return chr(65 + i)
        return "(" + show(i, split[i, j]) + show(split[i, j], j) + ")"

    return best[0][-1], show(0, n - 1)

print(matrix_chain([10, 30, 5, 60]), matrix_chain([40, 20, 30, 10, 30]))  # (4500, '((AB)C)') (26000, '((A(BC))D)')

# Time Complexity: O(N^3) - N^2 blocks with up to N splits
# Space Complexity: O(N^2) - costs and splits
```

```javascript
// Approach: Split at the last product
function matrixChain(sizes) {
    const n = sizes.length;
    const best = sizes.map(() => Array(n).fill(0)), split = sizes.map(() => []);
    for (let gap = 2; gap < n; gap++) {
        for (let i = 0; i + gap < n; i++) {
            const j = i + gap;
            best[i][j] = Infinity;
            for (let k = i + 1; k < j; k++) {
                const cost = best[i][k] + best[k][j] + sizes[i] * sizes[k] * sizes[j];
                if (cost < best[i][j]) [best[i][j], split[i][j]] = [cost, k];
            }
        }
    }
    const show = (i, j) => (j === i + 1
        ? String.fromCharCode(65 + i)
        : `(${show(i, split[i][j])}${show(split[i][j], j)})`);
    return [best[0][n - 1], show(0, n - 1)];
}

console.log(matrixChain([10, 30, 5, 60]), matrixChain([40, 20, 30, 10, 30]));  // [ 4500, '((AB)C)' ] [ 26000, '((A(BC))D)' ]

// Time Complexity: O(N^3) - N^2 blocks with up to N splits
// Space Complexity: O(N^2) - costs and splits
```

> **Interactive animation:** `all-t68-chain` with `code 68-q4`

<a id="69-dp-on-trees-graphs"></a>

## 69. DP on Trees & Graphs

### Theory

- **DP on trees** `O(N)` <!-- great -->
- **DP on a DAG** `O(V + E)` <!-- great -->
- **Paths with K edges** `O(K * E)` <!-- good -->

A DP needs an order in which smaller problems come first. In a **tree** the order is given: children before parents. In a **DAG** it is the topological order. In a **graph with cycles** you must create an order yourself, usually by counting the steps.

1. **Tree**: `dp[node]` combines the results of the children. One postorder traversal fills everything.
2. **Several states per node.** A small tuple such as `(taken, not taken)` answers "what if this node is used?".
3. **DAG**: process the vertices in topological order; every edge is one transition.
4. **General graph**: add the number of steps to the state, `dp[steps][vertex]`. The steps only grow, so there is no cycle.

> **Interactive animation:** `all-t69-tree`

<a id="69-dp-on-trees-graphs-typical-states-on-trees"></a>

#### Typical states on trees

1. **Independent set** (no two neighbours): `take = value + sum of skip(children)`, `skip = sum of max(take, skip)`.
2. **Vertex cover, cameras**: three states, such as "covered", "has a camera", "needs help".
3. **Longest path**: return the best downward path and record the best bent one (topic 56).
4. **Answers for every root**: rerooting (topic 50).

```text
DAG, longest path          best[v] = max over edges u -> v of best[u] + weight
DAG, number of paths       ways[v] = sum over edges u -> v of ways[u]
```

> **Analogy** 🏢
>
> **Picture it — an office party**
>
> Nobody wants to be at a party with their direct boss. Every manager calculates two numbers for their department: the fun with them present and the fun without them. The manager above needs only these two numbers and no names.

> **Interactive animation:** `all-t69-states`

<a id="69-dp-on-trees-graphs-how-to-recognise-it"></a>

#### How to recognise it

1. "Tree" together with "maximum", "minimum" or "number of ways": tree DP.
2. "Longest chain" or "number of paths" in something without cycles: DAG DP. The matrix with increasing paths is a hidden DAG.
3. "Exactly K steps": the step number belongs to the state.

- **Strength — Linear.** Each node and each edge is handled once.
- **Weakness — The number of states can grow.** More conditions per node multiply the cases.

> **Warning**
>
> Never run a memoised DFS on a graph with cycles without an additional state. It either loops forever or uses unfinished values.

> **Interview**
>
> Say what each number in the returned tuple means, before you write the combination step.

### Questions

1. Maximum independent set: House Robber III

Houses form a binary tree. If two directly connected houses are robbed, the alarm goes off. Return the largest amount.

```text
[3, 2, 3, null, 3, null, 1]  ->  7      (3 + 3 + 1)
```

<a id="69-dp-on-trees-graphs-q1-two-values-per-node"></a>

#### Two values per node **T(N), S(H)**

Return `(robbed, skipped)`. If this house is robbed, the children must be skipped. If it is skipped, each child may do what is better for it.

```python
# Approach: Two values per node
# Helpers from topic 9: build_tree
def rob(root):
    def visit(node):                         # returns (robbed, skipped)
        if node is None:
            return 0, 0
        left, right = visit(node.left), visit(node.right)
        return node.val + left[1] + right[1], max(left) + max(right)
    return max(visit(root))

print(rob(build_tree([3, 2, 3, None, 3, None, 1])), rob(build_tree([3, 4, 5, 1, 3, None, 1])))  # 7 9

# Time Complexity: O(N) - each node once
# Space Complexity: O(H) - the call stack
```

```javascript
// Approach: Two values per node
// Helpers from topic 9: buildTree
function rob(root) {
    const visit = (node) => {                // returns [robbed, skipped]
        if (!node) return [0, 0];
        const left = visit(node.left), right = visit(node.right);
        return [node.val + left[1] + right[1], Math.max(...left) + Math.max(...right)];
    };
    return Math.max(...visit(root));
}

console.log(rob(buildTree([3, 2, 3, null, 3, null, 1])), rob(buildTree([3, 4, 5, 1, 3, null, 1])));  // 7 9

// Time Complexity: O(N) - each node once
// Space Complexity: O(H) - the call stack
```

> **Interactive animation:** `all-t69-rob` with `code 69-q1`

2. Longest path in a DAG

Tasks take time and depend on each other. Return the shortest total time if independent tasks can run at the same time. This is the length of the **critical path**.

```text
A 3, B 2, C 4, D 1      A -> B, A -> C, B -> D, C -> D      ->  8  (A, C, D)
```

<a id="69-dp-on-trees-graphs-q2-dp-in-topological-order"></a>

#### DP in topological order **T(V + E), S(V)**

A task can start when all tasks before it are finished: `finish[v] = time[v] + max(finish[u])`. Kahn's algorithm (topic 59) delivers the tasks in the right order, so every value is ready when it is needed.

```python
# Approach: DP in topological order
# Helpers from topic 10: make_graph
def total_time(times, before):
    graph = make_graph(before, directed=True)
    open_count = {v: 0 for v in times}
    for _, v in before:
        open_count[v] += 1
    order = [v for v in times if open_count[v] == 0]
    finish = dict(times)
    for u in order:                          # grows while we loop
        for v in graph.get(u, []):
            finish[v] = max(finish[v], finish[u] + times[v])
            open_count[v] -= 1
            if open_count[v] == 0:
                order.append(v)
    return max(finish.values())

print(total_time({"A": 3, "B": 2, "C": 4, "D": 1}, [("A", "B"), ("A", "C"), ("B", "D"), ("C", "D")]))  # 8
print(total_time({"X": 5, "Y": 2}, []))  # 5

# Time Complexity: O(V + E) - each task and dependency once
# Space Complexity: O(V) - finish times and in-degrees
```

```javascript
// Approach: DP in topological order
// Helpers from topic 10: makeGraph
function totalTime(times, before) {
    const graph = makeGraph(before, true);
    const open = Object.fromEntries(Object.keys(times).map((v) => [v, 0]));
    for (const [, v] of before) open[v]++;
    const order = Object.keys(times).filter((v) => open[v] === 0);
    const finish = { ...times };
    for (const u of order) {                 // grows while we loop
        for (const v of graph[u] ?? []) {
            finish[v] = Math.max(finish[v], finish[u] + times[v]);
            if (--open[v] === 0) order.push(v);
        }
    }
    return Math.max(...Object.values(finish));
}

console.log(totalTime({ A: 3, B: 2, C: 4, D: 1 }, [["A", "B"], ["A", "C"], ["B", "D"], ["C", "D"]]));  // 8
console.log(totalTime({ X: 5, Y: 2 }, []));  // 5

// Time Complexity: O(V + E) - each task and dependency once
// Space Complexity: O(V) - finish times and in-degrees
```

> **Interactive animation:** `all-t69-critical` with `code 69-q2`

3. Longest increasing path in a matrix

Move in four directions to larger values only. Return the length of the longest path.

```text
9 9 4
6 6 8      ->  4      1 2 6 9
2 1 1
```

<a id="69-dp-on-trees-graphs-q3-memoised-dfs-on-a-hidden-dag"></a>

#### Memoised DFS on a hidden DAG **T(R * C), S(R * C)**

Moves go only to larger values, so there can be no cycle. Therefore the answer of a cell is fixed, "longest path starting here", and can be stored. A visited set is not needed.

```python
# Approach: Memoised DFS on a hidden DAG
from functools import cache

def longest_path(grid):
    rows, cols = len(grid), len(grid[0])

    @cache
    def start_at(r, c):
        return 1 + max((start_at(nr, nc)
                        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1))
                        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] > grid[r][c]), default=0)

    return max(start_at(r, c) for r in range(rows) for c in range(cols))

print(longest_path([[9, 9, 4], [6, 6, 8], [2, 1, 1]]), longest_path([[7]]))  # 4 1

# Time Complexity: O(R * C) - each cell is computed once
# Space Complexity: O(R * C) - the memo
```

```javascript
// Approach: Memoised DFS on a hidden DAG
function longestPath(grid) {
    const memo = grid.map((row) => row.map(() => 0));
    const startAt = (r, c) => {
        if (!memo[r][c]) {
            let best = 0;
            for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
                if (grid[nr]?.[nc] > grid[r][c]) best = Math.max(best, startAt(nr, nc));
            }
            memo[r][c] = best + 1;
        }
        return memo[r][c];
    };
    return Math.max(...grid.flatMap((row, r) => row.map((_, c) => startAt(r, c))));
}

console.log(longestPath([[9, 9, 4], [6, 6, 8], [2, 1, 1]]), longestPath([[7]]));  // 4 1

// Time Complexity: O(R * C) - each cell is computed once
// Space Complexity: O(R * C) - the memo
```

> **Interactive animation:** `all-t69-matrix` with `code 69-q3`

4. Number of walks with exactly K steps

In a directed graph that may contain cycles, count the walks from `a` to `b` with exactly `k` edges.

```text
A->B, B->C, C->A, A->C      A to C with 2 steps -> 1      with 4 steps -> 2
```

<a id="69-dp-on-trees-graphs-q4-steps-as-part-of-the-state"></a>

#### Steps as part of the state **T(K * E), S(V)**

`ways[v]` after `s` steps is the sum of `ways[u]` after `s - 1` steps over all edges `u -> v`. The step counter breaks every cycle. For a huge `k`, raise the adjacency matrix to the `k`-th power by repeated squaring (topic 34).

```python
# Approach: Steps as part of the state
def count_walks(edges, a, b, k):
    ways = {a: 1}
    for _ in range(k):
        following = {}
        for u, v in edges:
            if u in ways:
                following[v] = following.get(v, 0) + ways[u]
        ways = following
    return ways.get(b, 0)

edges = [("A", "B"), ("B", "C"), ("C", "A"), ("A", "C")]
print([count_walks(edges, "A", "C", k) for k in range(1, 8)])  # [1, 1, 1, 2, 2, 3, 4]

# Time Complexity: O(K * E) - one pass over the edges per step
# Space Complexity: O(V) - two rows
```

```javascript
// Approach: Steps as part of the state
function countWalks(edges, a, b, k) {
    let ways = { [a]: 1 };
    for (let step = 0; step < k; step++) {
        const following = {};
        for (const [u, v] of edges) {
            if (ways[u]) following[v] = (following[v] ?? 0) + ways[u];
        }
        ways = following;
    }
    return ways[b] ?? 0;
}

const edges = [["A", "B"], ["B", "C"], ["C", "A"], ["A", "C"]];
console.log(JSON.stringify([1, 2, 3, 4, 5, 6, 7].map((k) => countWalks(edges, "A", "C", k))));  // [1,1,1,2,2,3,4]

// Time Complexity: O(K * E) - one pass over the edges per step
// Space Complexity: O(V) - two rows
```

> **Interactive animation:** `all-t69-walks` with `code 69-q4`

<a id="70-digit-bitmask-dp"></a>

## 70. Digit & Bitmask DP

### Theory

- **Digit DP** `O(digits * states)` <!-- great -->
- **Travelling salesman** `O(N^2 * 2^N)` <!-- bad -->
- **Assignment** `O(N * 2^N)` <!-- bad -->
- **Largest practical N** `about 20` <!-- ok -->

Two techniques with unusual states. **Digit DP** counts numbers with a property by building them **digit by digit**. **Bitmask DP** uses a whole **set** as the state, written as the bits of one integer.

<a id="70-digit-bitmask-dp-digit-dp"></a>

#### Digit DP

1. Question: how many numbers from `0` to `N` have a property? `N` may have 18 digits or more, so counting one by one is impossible.
2. Build the number from left to right. The state contains the **position**, a **tight** flag, and whatever the property needs (digit sum, last digit, remainder).
3. **Tight** means: all digits so far equal the beginning of `N`. Then the next digit may be at most `N`'s digit. Once a smaller digit is chosen, everything after it is free.
4. **Leading zeros** need a flag if zeros matter, for example when counting zeros or comparing neighbours.
5. For a range `[A, B]` compute `f(B) - f(A - 1)`.

> **Interactive animation:** `all-t70-tight`

<a id="70-digit-bitmask-dp-bitmask-dp"></a>

#### Bitmask DP

1. Bit `i` of `mask` is 1 when element `i` has already been used. `N` elements give `2^N` masks.
2. The state "which ones are used" replaces "in which order were they used": `2^N` instead of `N!`.
3. Going through the masks from 0 upward is a valid order, because adding an element makes the number larger.
4. Useful operations: test `mask >> i & 1`, add `mask | 1 << i`, count the bits (topic 36).

```text
Travelling salesman:  best[mask][last] = cheapest way to visit the cities in mask, ending at last
N = 15:    N! = 1,307,674,368,000        N^2 * 2^N = 7,372,800
```

> **Analogy** 🔢
>
> **Picture it — an odometer with a limit**
>
> Turn the digits from left to right. As long as you are exactly on the limit, the next wheel must not go beyond the limit's digit. As soon as one wheel shows less, all wheels behind it turn freely, and the number of possibilities is already known.

> **Interactive animation:** `all-t70-mask`

<a id="70-digit-bitmask-dp-how-to-recognise-it"></a>

#### How to recognise it

1. "Count the numbers between A and B with ...", with a huge B: digit DP.
2. "N at most 20" together with "visit all", "assign all", "cover all": bitmask DP.
3. The **order** of the used elements does not matter for the rest, only **which** ones were used.

- **Strength — Tames impossible sizes.** `10^18` numbers or `15!` orders become a few million steps at most.
- **Weakness — Exponential memory for masks.** `2^25` states with a second dimension do not fit in memory.

> **Warning**
>
> In digit DP, store results only for states that are **not** tight (or include the flag in the key). A tight state depends on `N` itself.

> **Interview**
>
> For bitmask DP say the size right away: "20 elements mean about a million masks, that is fine".

### Questions

1. Count numbers with a given digit sum

Return how many numbers from `lo` to `hi` have a digit sum of exactly `s`.

```text
0..20 with digit sum 2  ->  3      2, 11, 20
```

<a id="70-digit-bitmask-dp-q1-position-sum-left-tight"></a>

#### Position, sum left, tight **T(D * S * 10), S(D * S)**

Choose the digits from left to right. At the end the remaining sum must be 0. Leading zeros do no harm here, because they do not change the digit sum.

```python
# Approach: Position, sum left, tight
from functools import cache

def count_up_to(limit, s):
    if limit < 0:
        return 0
    digits = list(map(int, str(limit)))

    @cache
    def go(i, left, tight):
        if left < 0:
            return 0
        if i == len(digits):
            return left == 0
        top = digits[i] if tight else 9
        return sum(go(i + 1, left - d, tight and d == top) for d in range(top + 1))

    return int(go(0, s, True))

def count_range(lo, hi, s):
    return count_up_to(hi, s) - count_up_to(lo - 1, s)

print(count_range(0, 20, 2), count_range(10, 20, 2), count_range(0, 10**15, 10))  # 3 2 1961241

# Time Complexity: O(D * S * 10) - D digits, digit sum S
# Space Complexity: O(D * S) - the memo
```

```javascript
// Approach: Position, sum left, tight
function countUpTo(limit, s) {
    if (limit < 0) return 0;
    const digits = String(limit).split("").map(Number), memo = new Map();
    const go = (i, left, tight) => {
        if (left < 0) return 0;
        if (i === digits.length) return left === 0 ? 1 : 0;
        const key = `${i},${left},${tight}`;
        if (!memo.has(key)) {
            const top = tight ? digits[i] : 9;
            let count = 0;
            for (let d = 0; d <= top; d++) count += go(i + 1, left - d, tight && d === top);
            memo.set(key, count);
        }
        return memo.get(key);
    };
    return go(0, s, true);
}

const countRange = (lo, hi, s) => countUpTo(hi, s) - countUpTo(lo - 1, s);

console.log(countRange(0, 20, 2), countRange(10, 20, 2), countRange(0, 10 ** 15, 10));  // 3 2 1961241

// Time Complexity: O(D * S * 10) - D digits, digit sum S
// Space Complexity: O(D * S) - the memo
```

> **Interactive animation:** `all-t70-digits` with `code 70-q1`

2. Numbers with no equal neighbouring digits

Return how many numbers from 1 to `n` have no two equal digits next to each other.

```text
n = 100  ->  90      11, 22, ..., 99 and 100 drop out
```

<a id="70-digit-bitmask-dp-q2-remember-the-last-digit"></a>

#### Remember the last digit **T(D * 10 * 10), S(D * 10)**

Now the state needs the previous digit. Leading zeros matter: `007` is the number 7 and does not contain two equal neighbours. The value `-1` for "not started yet" covers that.

```python
# Approach: Remember the last digit
from functools import cache

def count_smooth(n):
    digits = list(map(int, str(n)))

    @cache
    def go(i, last, tight):                  # last = -1: only leading zeros so far
        if i == len(digits):
            return int(last >= 0)
        top = digits[i] if tight else 9
        total = 0
        for d in range(top + 1):
            if d == last:
                continue
            started = last >= 0 or d > 0
            total += go(i + 1, d if started else -1, tight and d == top)
        return total

    return go(0, -1, True)

print(count_smooth(100), count_smooth(20), count_smooth(10**12))  # 90 19 317733228540

# Time Complexity: O(D * 10 * 10) - D digits, the last digit and the new one
# Space Complexity: O(D * 10) - the memo
```

```javascript
// Approach: Remember the last digit
function countSmooth(n) {
    const digits = String(n).split("").map(Number), memo = new Map();
    const go = (i, last, tight) => {         // last = -1: only leading zeros so far
        if (i === digits.length) return last >= 0 ? 1 : 0;
        const key = `${i},${last},${tight}`;
        if (!memo.has(key)) {
            const top = tight ? digits[i] : 9;
            let total = 0;
            for (let d = 0; d <= top; d++) {
                if (d === last) continue;
                const started = last >= 0 || d > 0;
                total += go(i + 1, started ? d : -1, tight && d === top);
            }
            memo.set(key, total);
        }
        return memo.get(key);
    };
    return go(0, -1, true);
}

console.log(countSmooth(100), countSmooth(20), countSmooth(10 ** 12));  // 90 19 317733228540

// Time Complexity: O(D * 10 * 10) - D digits, the last digit and the new one
// Space Complexity: O(D * 10) - the memo
```

> **Interactive animation:** `all-t70-smooth` with `code 70-q2`

3. Assign tasks to workers

`cost[w][t]` is the cost if worker `w` does task `t`. Everybody gets exactly one task. Return the lowest total cost.

```text
9 2 7
6 4 3      ->  9      worker 0: task 1, worker 1: task 2, worker 2: task 0
4 8 1
```

<a id="70-digit-bitmask-dp-q3-mask-of-used-tasks"></a>

#### Mask of used tasks **T(N * 2^N), S(2^N)**

Give out the tasks worker by worker. The number of 1 bits in the mask says which worker is next, so the mask alone is the complete state.

```python
# Approach: Mask of used tasks
def assign(cost):
    n = len(cost)
    best = [0] + [float("inf")] * ((1 << n) - 1)
    for mask in range(1 << n):
        worker = mask.bit_count()            # this many workers already have a task
        for task in range(n):
            if worker < n and not mask >> task & 1:
                following = mask | 1 << task
                best[following] = min(best[following], best[mask] + cost[worker][task])
    return best[-1]

print(assign([[9, 2, 7], [6, 4, 3], [4, 8, 1]]), assign([[5]]))  # 9 5

# Time Complexity: O(N * 2^N) - each mask tries every free task
# Space Complexity: O(2^N) - one value per mask
```

```javascript
// Approach: Mask of used tasks
function assign(cost) {
    const n = cost.length;
    const best = Array(1 << n).fill(Infinity);
    best[0] = 0;
    const bitCount = (x) => (x ? 1 + bitCount(x & (x - 1)) : 0);
    for (let mask = 0; mask < (1 << n) - 1; mask++) {
        const worker = bitCount(mask);       // this many workers already have a task
        for (let task = 0; task < n; task++) {
            if ((mask >> task) & 1) continue;
            const following = mask | (1 << task);
            best[following] = Math.min(best[following], best[mask] + cost[worker][task]);
        }
    }
    return best.at(-1);
}

console.log(assign([[9, 2, 7], [6, 4, 3], [4, 8, 1]]), assign([[5]]));  // 9 5

// Time Complexity: O(N * 2^N) - each mask tries every free task
// Space Complexity: O(2^N) - one value per mask
```

> **Interactive animation:** `all-t70-assign` with `code 70-q3`

4. Travelling salesman

Start in city 0, visit every city once and return. Return the shortest tour.

```text
 0 10 15 20
10  0 35 25      ->  80      0 1 3 2 0
15 35  0 30
20 25 30  0
```

<a id="70-digit-bitmask-dp-q4-visited-set-and-last-city"></a>

#### Visited set and last city **T(N^2 * 2^N), S(N * 2^N)**

To continue, you must know which cities are done and where you are; the order of the earlier ones does not matter. Extend each state by one unvisited city, and at the end add the way back.

```python
# Approach: Visited set and last city
def shortest_tour(dist):
    n, INF = len(dist), float("inf")
    best = [[INF] * n for _ in range(1 << n)]
    best[1][0] = 0                               # only city 0 is visited
    for mask in range(1 << n):
        for last in range(n):
            if best[mask][last] == INF:
                continue
            for city in range(n):
                if not mask >> city & 1:
                    following = mask | 1 << city
                    best[following][city] = min(best[following][city], best[mask][last] + dist[last][city])
    return min(best[-1][last] + dist[last][0] for last in range(n))

print(shortest_tour([[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]]))  # 80

# Time Complexity: O(N^2 * 2^N) - each mask with each last city and each next city
# Space Complexity: O(N * 2^N) - the table
```

```javascript
// Approach: Visited set and last city
function shortestTour(dist) {
    const n = dist.length;
    const best = Array.from({ length: 1 << n }, () => Array(n).fill(Infinity));
    best[1][0] = 0;                              // only city 0 is visited
    for (let mask = 1; mask < 1 << n; mask++) {
        for (let last = 0; last < n; last++) {
            if (best[mask][last] === Infinity) continue;
            for (let city = 0; city < n; city++) {
                if ((mask >> city) & 1) continue;
                const following = mask | (1 << city);
                best[following][city] = Math.min(best[following][city], best[mask][last] + dist[last][city]);
            }
        }
    }
    return Math.min(...best.at(-1).map((length, last) => length + dist[last][0]));
}

console.log(shortestTour([[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]]));  // 80

// Time Complexity: O(N^2 * 2^N) - each mask with each last city and each next city
// Space Complexity: O(N * 2^N) - the table
```

> **Interactive animation:** `all-t70-tour` with `code 70-q4`

<a id="71-game-theory-minimax-alpha-beta"></a>

## 71. Game Theory: Minimax & Alpha-Beta

### Theory

- **Minimax** `O(b^d)` <!-- bad -->
- **Alpha-beta, good order** `O(b^(d/2))` <!-- good -->
- **Nim** `O(N)` <!-- great -->
- **Interval games** `O(N^2)` <!-- good -->

In a **two-player game** with full information, both players see everything and play as well as they can. To judge a move, ask: what is the best my opponent can do afterwards?

1. **Minimax.** One player maximises the result, the other minimises it. The value of a position is the best value among its moves, from the point of view of the player whose turn it is.
2. **Terminal positions** have a known value: win, draw or loss.
3. **Zero-sum.** What is good for one is equally bad for the other. So one function is enough: `value = max(-value(after my move))`. This form is called **negamax**.
4. **Alpha-beta pruning** skips moves that cannot influence the result any more.

> **Interactive animation:** `all-t71-minimax`

<a id="71-game-theory-minimax-alpha-beta-alpha-beta-in-plain-words"></a>

#### Alpha-beta in plain words

1. **Alpha** is the result the maximiser already has for certain. **Beta** is the result the minimiser already has for certain.
2. As soon as `alpha >= beta`, the rest of this position does not matter: the other player would never let it come to this.
3. The result is **always the same** as with plain minimax.
4. **Good move ordering** (strong moves first) lets you search about twice as deep in the same time.

```text
        MAX
      /     \
   MIN       MIN          left MIN = 3, so MAX has at least 3
   / \       / \
  3   5     2   ?         right MIN is at most 2: "?" does not matter
```

> **Interactive animation:** `all-t71-more-alphabeta`

<a id="71-game-theory-minimax-alpha-beta-win-or-lose-positions"></a>

#### Win or lose positions

1. A position is **winning** if at least one move leads to a losing position for the opponent.
2. It is **losing** if every move leads to a winning position for the opponent.
3. **Nim**: several heaps; a move takes any number from one heap; whoever takes the last object wins. The position is losing exactly when the **XOR** of the heap sizes is 0.

> **Analogy** ♟️
>
> **Picture it — thinking for two**
>
> "If I move here, they answer there, and then I do this ...". Minimax is exactly this inner dialogue, carried through to the end. Alpha-beta is what every good player does by instinct: after seeing one refutation of a move, they stop looking for a second.

> **Interactive animation:** `all-t71-winlose`

<a id="71-game-theory-minimax-alpha-beta-how-to-recognise-it"></a>

#### How to recognise it

1. "Both players play optimally": minimax or a DP on win/lose positions.
2. The position can be written in a **small state** (a number, an interval): use a table.
3. The position is a whole board: search with alpha-beta, a depth limit and an evaluation function.
4. For large numbers, compute small cases and look for a **pattern**.

- **Strength — Perfect play.** With full search the result is proven and not only estimated.
- **Weakness — Explodes quickly.** Chess has about 35 moves per position. Without a depth limit and an estimate it is hopeless.

> **Warning**
>
> Do not mix the two viewpoints. In negamax the sign changes with every call, and alpha and beta swap their roles.

> **Interview**
>
> Define the state and whose turn it is first. A very common question is the coin game on an interval; its state is `(i, j)` and the value is the score **difference**.

### Questions

1. Who wins the coin game?

Coins lie in a row. The players alternately take a coin from either end. Can the first player get at least as much as the second?

```text
[1, 5, 2] -> false        [1, 5, 233, 7] -> true
```

<a id="71-game-theory-minimax-alpha-beta-q1-best-difference-on-an-interval"></a>

#### Best difference on an interval **T(N^2), S(N)**

`lead(i, j)` is the largest lead that the player to move can achieve over the other with the coins `i..j`. After taking a coin, the other player has the lead for the rest, so subtract it. One number covers both players.

```python
# Approach: Best difference on an interval
def best_lead(coins):
    lead = coins[:]                          # intervals of length 1
    for length in range(2, len(coins) + 1):
        for i in range(len(coins) - length + 1):
            j = i + length - 1
            lead[i] = max(coins[i] - lead[i + 1], coins[j] - lead[i])
    return lead[0]

print(best_lead([1, 5, 2]) >= 0, best_lead([1, 5, 233, 7]) >= 0, best_lead([1, 5, 233, 7]))  # False True 222

# Time Complexity: O(N^2) - each interval once
# Space Complexity: O(N) - one row of the table
```

```javascript
// Approach: Best difference on an interval
function bestLead(coins) {
    const lead = [...coins];                 // intervals of length 1
    for (let length = 2; length <= coins.length; length++) {
        for (let i = 0; i + length <= coins.length; i++) {
            const j = i + length - 1;
            lead[i] = Math.max(coins[i] - lead[i + 1], coins[j] - lead[i]);
        }
    }
    return lead[0];
}

console.log(bestLead([1, 5, 2]) >= 0, bestLead([1, 5, 233, 7]) >= 0, bestLead([1, 5, 233, 7]));  // false true 222

// Time Complexity: O(N^2) - each interval once
// Space Complexity: O(N) - one row of the table
```

> **Interactive animation:** `all-t71-coins` with `code 71-q1`

2. Perfect tic-tac-toe

Return the result of a tic-tac-toe position when both sides play perfectly: `1` if the player to move wins, `0` for a draw, `-1` for a loss. Compare the number of positions visited with and without pruning.

<a id="71-game-theory-minimax-alpha-beta-q2-negamax-with-alpha-beta"></a>

#### Negamax with alpha-beta **T(b^d), S(d)**

Try every free cell, and negate the value of the resulting position. `alpha` is what the current player already has; if it reaches `beta`, the opponent would avoid this position, so stop.

```python
# Approach: Negamax with alpha-beta
LINES = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]

def solve(board, player, prune=True):
    """Return (value for the player to move, best cell, positions visited)."""
    cells, visited = list(board), 0

    def search(me, other, alpha, beta):
        nonlocal visited
        visited += 1
        if any(all(cells[i] == other for i in line) for line in LINES):
            return -1, None                      # the opponent has just won
        if "." not in cells:
            return 0, None
        best, best_cell = -2, None
        for i in range(9):
            if cells[i] != ".":
                continue
            cells[i] = me
            value = -search(other, me, -beta, -alpha)[0]
            cells[i] = "."
            if value > best:
                best, best_cell = value, i
            alpha = max(alpha, best)
            if prune and alpha >= beta:
                break                            # the opponent would avoid this position
        return best, best_cell

    value, cell = search(player, "O" if player == "X" else "X", -2, 2)
    return value, cell, visited

print(solve(".........", "X", prune=False), solve(".........", "X"))  # (0, 0, 549946) (0, 0, 18297)
print(solve("XX.OO....", "X"), solve("XX..O....", "O"))  # (1, 2, 36) (0, 2, 75)

# Time Complexity: O(b^d) - alpha-beta visits only a small part of these positions
# Space Complexity: O(d) - the depth of the game
```

```javascript
// Approach: Negamax with alpha-beta
const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

function solve(board, player, prune = true) {
    const cells = [...board];                    // returns [value, best cell, positions visited]
    let visited = 0;
    const search = (me, other, alpha, beta) => {
        visited++;
        if (LINES.some((line) => line.every((i) => cells[i] === other))) return [-1, null];
        if (!cells.includes(".")) return [0, null];
        let best = -2, bestCell = null;
        for (let i = 0; i < 9; i++) {
            if (cells[i] !== ".") continue;
            cells[i] = me;
            const value = 0 - search(other, me, -beta, -alpha)[0];
            cells[i] = ".";
            if (value > best) [best, bestCell] = [value, i];
            alpha = Math.max(alpha, best);
            if (prune && alpha >= beta) break;   // the opponent would avoid this position
        }
        return [best, bestCell];
    };
    const [value, cell] = search(player, player === "X" ? "O" : "X", -2, 2);
    return [value, cell, visited];
}

console.log(solve(".........", "X", false), solve(".........", "X"));  // [ 0, 0, 549946 ] [ 0, 0, 18297 ]
console.log(solve("XX.OO....", "X"), solve("XX..O....", "O"));  // [ 1, 2, 36 ] [ 0, 2, 75 ]

// Time Complexity: O(b^d) - alpha-beta visits only a small part of these positions
// Space Complexity: O(d) - the depth of the game
```

> **Interactive animation:** `all-t71-alphabeta` with `code 71-q2`

3. Nim

Players alternately take any number of stones from **one** heap. Whoever takes the last stone wins. Does the first player win, and with which move?

```text
[3, 4, 5]  ->  win: take 2 from the first heap        [1, 1]  ->  loss
```

<a id="71-game-theory-minimax-alpha-beta-q3-xor-of-the-heaps"></a>

#### XOR of the heaps **T(N), S(1)**

If the XOR is 0, every move makes it non-zero, and from a non-zero XOR there is always a move back to 0. So whoever leaves 0 behind wins. To find the move, look for a heap `h` with `h ^ x < h` and reduce it to `h ^ x`.

```python
# Approach: XOR of the heaps
from functools import cache

def winning_move(heaps):
    x = 0
    for h in heaps:
        x ^= h
    for i, h in enumerate(heaps):
        if h ^ x < h:
            return i, h - (h ^ x)                # (heap, stones to take)
    return None                                  # every move loses

@cache
def wins(heaps):                                 # slow check by trying everything
    return any(not wins(heaps[:i] + (left,) + heaps[i + 1:])
               for i, h in enumerate(heaps) for left in range(h))

print(winning_move([3, 4, 5]), winning_move([1, 1]))  # (0, 2) None
small = [(a, b, c) for a in range(5) for b in range(5) for c in range(5)]
print(all((winning_move(heaps) is not None) == wins(heaps) for heaps in small))  # True

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - one number
```

```javascript
// Approach: XOR of the heaps
function winningMove(heaps) {
    const x = heaps.reduce((a, b) => a ^ b, 0);
    const i = heaps.findIndex((h) => (h ^ x) < h);
    return i < 0 ? null : [i, heaps[i] - (heaps[i] ^ x)];    // [heap, stones to take]
}

const memo = new Map();
function wins(heaps) {                           // slow check by trying everything
    const key = heaps.join();
    if (!memo.has(key)) {
        memo.set(key, heaps.some((h, i) =>
            Array.from({ length: h }, (_, left) => left).some((left) => !wins(heaps.with(i, left)))));
    }
    return memo.get(key);
}

console.log(winningMove([3, 4, 5]), winningMove([1, 1]));  // [ 0, 2 ] null
const all = Array.from({ length: 125 }, (_, n) => [Math.floor(n / 25), Math.floor(n / 5) % 5, n % 5]);
console.log(all.every((heaps) => (winningMove(heaps) !== null) === wins(heaps)));  // true

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - one number
```

> **Interactive animation:** `all-t71-nim` with `code 71-q3`

<a id="unit-25"></a>

## Unit 25 — Synthesis · Choosing & Applying

Comparing approaches on the same problem, then the reference toolkit.

<a id="72-multi-approach-comparisons"></a>

## 72. Multi-Approach Comparisons

### Theory

The same question can have several good answers, and a small change in the constraints can turn the best one into a wrong one. This topic solves four problems with several methods each, so you can see **what decides the choice**.

1. **Read the constraints first**: sign of the numbers, sorted or not, size, memory limit.
2. **Name the property a method needs**: a window needs a sum that grows when it expands; two pointers need order; binary search needs a monotonic test.
3. **Check whether the property holds.** If not, the method is not slower, it is **wrong**.
4. **Among the correct methods** take the simplest one that is fast enough.

> **Interactive animation:** `all-t72-decide`

<a id="72-multi-approach-comparisons-largest-subarray-sum-four-versions"></a>

#### Largest subarray sum, four versions

1. **Exactly K elements**, any numbers: fixed sliding window, `O(N)`.
2. **Sum at most K, only positive numbers**: variable sliding window, `O(N)`.
3. **No condition**, any numbers: Kadane, `O(N)`.
4. **Sum at most K, any numbers**: prefix sums with an ordered set or merge sort, `O(N log N)`.

```text
[3, -2, 4, -3], sum at most 1
Variable window   3 is too large, so it is dropped at once, and [3, -2] is never seen
Correct answer    [3, -2] with sum 1
```

> **Key idea**
>
> The question is never "which algorithm is best?" but "which property does this input have?".

> **Tip**
>
> Practise in pairs: solve a problem, change one constraint, and ask whether your solution is still correct.

> **Interview**
>
> Say it like this: "With only positive numbers I would use a window. You said negative numbers are possible, so the sum is not monotonic, and I use prefix sums instead."

### Questions

1. Largest subarray sum under four conditions

Solve all four versions and check them against a brute force.

<a id="72-multi-approach-comparisons-q1-fixed-window-variable-window-kadane"></a>

#### 1. Fixed window, variable window, Kadane **T(N), S(1)**

Three linear methods, each with its own requirement. **Watch out:** the variable window is only valid for numbers that are not negative.

```python
# Approach: Fixed window, variable window, Kadane
def exactly_k(nums, k):                      # any numbers, length k
    window = best = sum(nums[:k])
    for i in range(k, len(nums)):
        window += nums[i] - nums[i - k]
        best = max(best, window)
    return best

def at_most_positive(nums, limit):           # only non-negative numbers, sum <= limit
    left = total = best = 0
    for right, value in enumerate(nums):
        total += value
        while total > limit:
            total -= nums[left]
            left += 1
        best = max(best, total)
    return best

def kadane(nums):                            # any numbers, no condition
    current = best = nums[0]
    for value in nums[1:]:
        current = max(value, current + value)
        best = max(best, current)
    return best

print(exactly_k([2, 1, 5, 1, 3, 2], 3), at_most_positive([2, 1, 5, 1, 3], 7), kadane([-2, 1, -3, 4, -1, 2, 1]))  # 9 7 6

# Time Complexity: O(N) - each of the three functions makes one pass
# Space Complexity: O(1) - a few numbers
```

```javascript
// Approach: Fixed window, variable window, Kadane
function exactlyK(nums, k) {                 // any numbers, length k
    let window = nums.slice(0, k).reduce((a, b) => a + b, 0), best = window;
    for (let i = k; i < nums.length; i++) {
        window += nums[i] - nums[i - k];
        best = Math.max(best, window);
    }
    return best;
}

function atMostPositive(nums, limit) {       // only non-negative numbers, sum <= limit
    let left = 0, total = 0, best = 0;
    for (const value of nums) {
        total += value;
        while (total > limit) total -= nums[left++];
        best = Math.max(best, total);
    }
    return best;
}

function kadane(nums) {                      // any numbers, no condition
    let current = nums[0], best = nums[0];
    for (const value of nums.slice(1)) {
        current = Math.max(value, current + value);
        best = Math.max(best, current);
    }
    return best;
}

console.log(exactlyK([2, 1, 5, 1, 3, 2], 3), atMostPositive([2, 1, 5, 1, 3], 7), kadane([-2, 1, -3, 4, -1, 2, 1]));  // 9 7 6

// Time Complexity: O(N) - each of the three functions makes one pass
// Space Complexity: O(1) - a few numbers
```

<a id="72-multi-approach-comparisons-q1-any-numbers-with-a-limit-ordered-prefix-sums"></a>

#### 2. Any numbers with a limit: ordered prefix sums **T(N log N), S(N)**

For the end `j` we want the **smallest** earlier prefix that is at least `P[j] - limit`: then `P[j] - P[i]` is as large as possible without exceeding the limit. That is a "ceiling" query on an ordered set (topic 25). **Note:** a sorted array is used here, which shifts elements on insert; a balanced tree gives a true `O(N log N)`.

```python
# Approach: Any numbers with a limit: ordered prefix sums
from bisect import bisect_left, insort

def at_most(nums, limit):
    seen, prefix, best = [0], 0, float("-inf")
    for value in nums:
        prefix += value
        i = bisect_left(seen, prefix - limit)    # smallest earlier prefix that fits
        if i < len(seen):
            best = max(best, prefix - seen[i])
        insort(seen, prefix)
    return best

def brute(nums, limit):
    sums = [sum(nums[i:j]) for i in range(len(nums)) for j in range(i + 1, len(nums) + 1)]
    return max(s for s in sums if s <= limit)

print(at_most([3, -2, 4, -3], 1), brute([3, -2, 4, -3], 1))  # 1 1
print(at_most([2, 2, -1], 0), at_most([5, -3, 5], 6))  # -1 5

# Time Complexity: O(N log N) - with a balanced tree
# Space Complexity: O(N) - the prefix sums
```

```javascript
// Approach: Any numbers with a limit: ordered prefix sums
function lowerBound(sorted, target) {
    let lo = 0, hi = sorted.length;
    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (sorted[mid] < target) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

function atMost(nums, limit) {
    const seen = [0];
    let prefix = 0, best = -Infinity;
    for (const value of nums) {
        prefix += value;
        const i = lowerBound(seen, prefix - limit);      // smallest earlier prefix that fits
        if (i < seen.length) best = Math.max(best, prefix - seen[i]);
        seen.splice(lowerBound(seen, prefix), 0, prefix);
    }
    return best;
}

function brute(nums, limit) {
    let best = -Infinity;
    nums.forEach((_, i) => nums.slice(i).reduce((sum, value) => {
        if (sum + value <= limit) best = Math.max(best, sum + value);
        return sum + value;
    }, 0));
    return best;
}

console.log(atMost([3, -2, 4, -3], 1), brute([3, -2, 4, -3], 1));  // 1 1
console.log(atMost([2, 2, -1], 0), atMost([5, -3, 5], 6));  // -1 5

// Time Complexity: O(N log N) - with a balanced tree
// Space Complexity: O(N) - the prefix sums
```

<a id="72-multi-approach-comparisons-q1-any-numbers-with-a-limit-merge-sort"></a>

#### 3. Any numbers with a limit: merge sort **T(N log N), S(N)**

Divide the prefix sums in half. For a pair with `i` on the left and `j` on the right, both halves are already sorted, so a single pointer finds the best `i` for each `j`. This is the same idea as counting inversions (topic 44), and it needs no tree.

```python
# Approach: Any numbers with a limit: merge sort
from itertools import accumulate
from heapq import merge

def at_most(nums, limit):
    best = float("-inf")

    def sort(p):
        nonlocal best
        if len(p) == 1:
            return p
        left, right = sort(p[:len(p) // 2]), sort(p[len(p) // 2:])
        i = 0
        for end in right:                        # both halves are sorted
            while i < len(left) and left[i] < end - limit:
                i += 1
            if i < len(left):
                best = max(best, end - left[i])
        return list(merge(left, right))

    sort(list(accumulate(nums, initial=0)))
    return best

print(at_most([3, -2, 4, -3], 1), at_most([2, 2, -1], 0), at_most([5, -3, 5], 6))  # 1 -1 5

# Time Complexity: O(N log N) - log N levels with linear work
# Space Complexity: O(N) - the merged copies
```

```javascript
// Approach: Any numbers with a limit: merge sort
function atMost(nums, limit) {
    let best = -Infinity;
    const sort = (p) => {
        if (p.length === 1) return p;
        const mid = p.length >> 1;
        const left = sort(p.slice(0, mid)), right = sort(p.slice(mid));
        let i = 0;
        for (const end of right) {               // both halves are sorted
            while (i < left.length && left[i] < end - limit) i++;
            if (i < left.length) best = Math.max(best, end - left[i]);
        }
        const out = [];
        let a = 0, b = 0;
        while (a < left.length || b < right.length) {
            out.push(b === right.length || left[a] <= right[b] ? left[a++] : right[b++]);
        }
        return out;
    };
    const prefix = [0];
    for (const value of nums) prefix.push(prefix.at(-1) + value);
    sort(prefix);
    return best;
}

console.log(atMost([3, -2, 4, -3], 1), atMost([2, 2, -1], 0), atMost([5, -3, 5], 6));  // 1 -1 5

// Time Complexity: O(N log N) - log N levels with linear work
// Space Complexity: O(N) - the merged copies
```

> **Interactive animation:** `all-t72-subarray` with `code 72-q1`

2. Pair with a given sum in a sorted array

All elements are different. Return the two values, or nothing.

```text
[1, 3, 4, 6, 9], target 10  ->  1 and 9 (or 4 and 6)
```

<a id="72-multi-approach-comparisons-q2-brute-force"></a>

#### 1. Brute force **T(N^2), S(1)**

Every pair. Correct for any input, sorted or not.

```python
# Approach: Brute force
def has_pair(nums, target):
    return any(nums[i] + nums[j] == target for i in range(len(nums)) for j in range(i + 1, len(nums)))

print(has_pair([1, 3, 4, 6, 9], 10), has_pair([1, 3, 4, 6, 9], 8))  # True False

# Time Complexity: O(N^2) - all pairs
# Space Complexity: O(1) - two indexes
```

```javascript
// Approach: Brute force
function hasPair(nums, target) {
    return nums.some((a, i) => nums.slice(i + 1).some((b) => a + b === target));
}

console.log(hasPair([1, 3, 4, 6, 9], 10), hasPair([1, 3, 4, 6, 9], 8));  // true false

// Time Complexity: O(N^2) - all pairs
// Space Complexity: O(1) - two indexes
```

<a id="72-multi-approach-comparisons-q2-binary-search-for-the-partner"></a>

#### 2. Binary search for the partner **T(N log N), S(1)**

Fix the first value and search for `target - value` in the rest. It uses the order, but only halfway.

```python
# Approach: Binary search for the partner
from bisect import bisect_left

def has_pair(nums, target):
    for i, value in enumerate(nums):
        j = bisect_left(nums, target - value, i + 1)
        if j < len(nums) and nums[j] == target - value:
            return True
    return False

print(has_pair([1, 3, 4, 6, 9], 10), has_pair([1, 3, 4, 6, 9], 8))  # True False

# Time Complexity: O(N log N) - one search per element
# Space Complexity: O(1) - a few indexes
```

```javascript
// Approach: Binary search for the partner
function hasPair(nums, target) {
    return nums.some((value, i) => {
        let lo = i + 1, hi = nums.length - 1;
        while (lo <= hi) {
            const mid = (lo + hi) >> 1;
            if (nums[mid] === target - value) return true;
            if (nums[mid] < target - value) lo = mid + 1;
            else hi = mid - 1;
        }
        return false;
    });
}

console.log(hasPair([1, 3, 4, 6, 9], 10), hasPair([1, 3, 4, 6, 9], 8));  // true false

// Time Complexity: O(N log N) - one search per element
// Space Complexity: O(1) - a few indexes
```

<a id="72-multi-approach-comparisons-q2-hash-set"></a>

#### 3. Hash set **T(N), S(N)**

Remember what has been seen. It ignores the order completely, so it is the right choice for **unsorted** data.

```python
# Approach: Hash set
def has_pair(nums, target):
    seen = set()
    for value in nums:
        if target - value in seen:
            return True
        seen.add(value)
    return False

print(has_pair([1, 3, 4, 6, 9], 10), has_pair([1, 3, 4, 6, 9], 8))  # True False

# Time Complexity: O(N) - one look-up per element
# Space Complexity: O(N) - the set
```

```javascript
// Approach: Hash set
function hasPair(nums, target) {
    const seen = new Set();
    return nums.some((value) => seen.has(target - value) || !seen.add(value));
}

console.log(hasPair([1, 3, 4, 6, 9], 10), hasPair([1, 3, 4, 6, 9], 8));  // true false

// Time Complexity: O(N) - one look-up per element
// Space Complexity: O(N) - the set
```

<a id="72-multi-approach-comparisons-q2-two-pointers"></a>

#### 4. Two pointers **T(N), S(1)**

Uses the order fully: every comparison discards one element for good. The best choice when the array is already sorted.

```python
# Approach: Two pointers
def has_pair(nums, target):
    left, right = 0, len(nums) - 1
    while left < right and nums[left] + nums[right] != target:
        if nums[left] + nums[right] < target:
            left += 1
        else:
            right -= 1
    return left < right

print(has_pair([1, 3, 4, 6, 9], 10), has_pair([1, 3, 4, 6, 9], 8))  # True False

# Time Complexity: O(N) - each step discards one element
# Space Complexity: O(1) - two indexes
```

```javascript
// Approach: Two pointers
function hasPair(nums, target) {
    let left = 0, right = nums.length - 1;
    while (left < right && nums[left] + nums[right] !== target) {
        if (nums[left] + nums[right] < target) left++;
        else right--;
    }
    return left < right;
}

console.log(hasPair([1, 3, 4, 6, 9], 10), hasPair([1, 3, 4, 6, 9], 8));  // true false

// Time Complexity: O(N) - each step discards one element
// Space Complexity: O(1) - two indexes
```

> **Interactive animation:** `all-t72-pair` with `code 72-q2`

3. Generate all valid bracket strings

Return all valid strings with `n` pairs of brackets.

```text
n = 3  ->  ((()))  (()())  (())()  ()(())  ()()()
```

<a id="72-multi-approach-comparisons-q3-proactive-backtracking"></a>

#### 1. Proactive backtracking **T(4^N / sqrt(N)), S(N)**

Never make an invalid move: add `(` while some are left, and `)` only if more brackets are open than closed. Every branch ends in a solution.

```python
# Approach: Proactive backtracking
def brackets(n):
    out = []

    def add(text, opened, closed):
        if len(text) == 2 * n:
            out.append(text)
            return
        if opened < n:
            add(text + "(", opened + 1, closed)
        if closed < opened:
            add(text + ")", opened, closed + 1)

    add("", 0, 0)
    return out

print(sorted(brackets(3)))  # ['((()))', '(()())', '(())()', '()(())', '()()()']

# Time Complexity: O(4^N / sqrt(N)) - the number of results (Catalan) times their length, up to a constant
# Space Complexity: O(N) - the current string and the call stack
```

```javascript
// Approach: Proactive backtracking
function brackets(n) {
    const out = [];
    const add = (text, opened, closed) => {
        if (text.length === 2 * n) {
            out.push(text);
            return;
        }
        if (opened < n) add(text + "(", opened + 1, closed);
        if (closed < opened) add(text + ")", opened, closed + 1);
    };
    add("", 0, 0);
    return out;
}

console.log(brackets(3).sort());  // [ '((()))', '(()())', '(())()', '()(())', '()()()' ]

// Time Complexity: O(4^N / sqrt(N)) - the number of results (Catalan) times their length, up to a constant
// Space Complexity: O(N) - the current string and the call stack
```

<a id="72-multi-approach-comparisons-q3-reactive-backtracking"></a>

#### 2. Reactive backtracking **T(4^N / sqrt(N)), S(N)**

Make every move and check **on entering** the next call whether the state is still valid. The code is more uniform, but it makes additional calls that fail at once.

```python
# Approach: Reactive backtracking
def brackets(n):
    out = []

    def add(text, opened, closed):
        if opened > n or closed > opened:
            return                               # the previous move was invalid
        if len(text) == 2 * n:
            out.append(text)
            return
        add(text + "(", opened + 1, closed)
        add(text + ")", opened, closed + 1)

    add("", 0, 0)
    return out

print(sorted(brackets(3)))  # ['((()))', '(()())', '(())()', '()(())', '()()()']

# Time Complexity: O(4^N / sqrt(N)) - the same results, with about twice as many calls
# Space Complexity: O(N) - the current string and the call stack
```

```javascript
// Approach: Reactive backtracking
function brackets(n) {
    const out = [];
    const add = (text, opened, closed) => {
        if (opened > n || closed > opened) return;   // the previous move was invalid
        if (text.length === 2 * n) {
            out.push(text);
            return;
        }
        add(text + "(", opened + 1, closed);
        add(text + ")", opened, closed + 1);
    };
    add("", 0, 0);
    return out;
}

console.log(brackets(3).sort());  // [ '((()))', '(()())', '(())()', '()(())', '()()()' ]

// Time Complexity: O(4^N / sqrt(N)) - the same results, with about twice as many calls
// Space Complexity: O(N) - the current string and the call stack
```

<a id="72-multi-approach-comparisons-q3-explicit-stack"></a>

#### 3. Explicit stack **T(4^N / sqrt(N)), S(N^2)**

The same search without recursion. Each entry on the stack is one paused call.

```python
# Approach: Explicit stack
def brackets(n):
    out, stack = [], [("", 0, 0)]
    while stack:
        text, opened, closed = stack.pop()
        if len(text) == 2 * n:
            out.append(text)
            continue
        if closed < opened:
            stack.append((text + ")", opened, closed + 1))
        if opened < n:
            stack.append((text + "(", opened + 1, closed))
    return out

print(sorted(brackets(3)))  # ['((()))', '(()())', '(())()', '()(())', '()()()']

# Time Complexity: O(4^N / sqrt(N)) - the same states
# Space Complexity: O(N^2) - up to O(N) paused strings of length O(N)
```

```javascript
// Approach: Explicit stack
function brackets(n) {
    const out = [], stack = [["", 0, 0]];
    while (stack.length) {
        const [text, opened, closed] = stack.pop();
        if (text.length === 2 * n) {
            out.push(text);
            continue;
        }
        if (closed < opened) stack.push([text + ")", opened, closed + 1]);
        if (opened < n) stack.push([text + "(", opened + 1, closed]);
    }
    return out;
}

console.log(brackets(3).sort());  // [ '((()))', '(()())', '(())()', '()(())', '()()()' ]

// Time Complexity: O(4^N / sqrt(N)) - the same states
// Space Complexity: O(N^2) - up to O(N) paused strings of length O(N)
```

<a id="72-multi-approach-comparisons-q3-dynamic-programming"></a>

#### 4. Dynamic programming **T(4^N / sqrt(N)), S(4^N / sqrt(N))**

The first bracket closes somewhere: every string has the form `(inside)after`, where both parts are valid. This is the Catalan recurrence (topic 65), with strings instead of counts. It stores all smaller results.

```python
# Approach: Dynamic programming
def brackets(n):
    table = [[""]]
    for pairs in range(1, n + 1):
        table.append([f"({inside}){after}"
                      for i in range(pairs)
                      for inside in table[i]
                      for after in table[pairs - 1 - i]])
    return table[n]

print(sorted(brackets(3)))  # ['((()))', '(()())', '(())()', '()(())', '()()()']

# Time Complexity: O(4^N / sqrt(N)) - the size of the output, up to a constant
# Space Complexity: O(4^N / sqrt(N)) - all smaller results are kept
```

```javascript
// Approach: Dynamic programming
function brackets(n) {
    const table = [[""]];
    for (let pairs = 1; pairs <= n; pairs++) {
        const row = [];
        for (let i = 0; i < pairs; i++) {
            for (const inside of table[i]) {
                for (const after of table[pairs - 1 - i]) row.push(`(${inside})${after}`);
            }
        }
        table.push(row);
    }
    return table[n];
}

console.log(brackets(3).sort());  // [ '((()))', '(()())', '(())()', '()(())', '()()()' ]

// Time Complexity: O(4^N / sqrt(N)) - the size of the output, up to a constant
// Space Complexity: O(4^N / sqrt(N)) - all smaller results are kept
```

> **Interactive animation:** `all-t72-brackets` with `code 72-q3`

4. Smallest possible maximum after B operations

One operation adds an element's **original** value to its current value. Perform exactly `b` operations so that the largest element at the end is as small as possible.

```text
[1, 2, 3, 4], b = 3  ->  4        1 -> 4 (three times)
[5, 1, 4, 2], b = 5  ->  5        1 -> 5 (four times), 2 -> 4 (once)
```

<a id="72-multi-approach-comparisons-q4-greedy-with-a-min-heap"></a>

#### 1. Greedy with a min-heap **T(N + B log N), S(N)**

Always choose the element that will be **smallest after the operation**. The heap holds these next values. The result is the largest value that was ever produced, or the original maximum.

```python
# Approach: Greedy with a min-heap
def smallest_maximum(nums, b):
    heap = [(2 * x, x) for x in nums]            # (value after the next operation, original)
    heapq.heapify(heap)
    largest = max(nums)
    for _ in range(b):
        value, x = heap[0]
        largest = max(largest, value)
        heapq.heapreplace(heap, (value + x, x))
    return largest

print(smallest_maximum([1, 2, 3, 4], 3), smallest_maximum([5, 1, 4, 2], 5), smallest_maximum([3], 2))  # 4 5 9

# Time Complexity: O(N + B log N) - one heap step per operation
# Space Complexity: O(N) - the heap
```

```javascript
// Approach: Greedy with a min-heap
// Helpers from topic 26: Heap
function smallestMaximum(nums, b) {
    const heap = new Heap(nums.map((x) => [2 * x, x]), (p, q) => p[0] < q[0]);   // [next value, original]
    let largest = Math.max(...nums);
    for (let i = 0; i < b; i++) {
        const [value, x] = heap.pop();
        largest = Math.max(largest, value);
        heap.push([value + x, x]);
    }
    return largest;
}

console.log(smallestMaximum([1, 2, 3, 4], 3), smallestMaximum([5, 1, 4, 2], 5), smallestMaximum([3], 2));  // 4 5 9

// Time Complexity: O(N + B log N) - one heap step per operation
// Space Complexity: O(N) - the heap
```

<a id="72-multi-approach-comparisons-q4-binary-search-on-the-answer"></a>

#### 2. Binary search on the answer **T(N log M), S(1)**

With an upper limit `m`, element `x` allows `m // x - 1` operations. A higher limit allows more, so the test is monotonic. This does not depend on `b`, so it is the right choice when `b` is huge.

```python
# Approach: Binary search on the answer
def smallest_maximum(nums, b):
    lo, hi = max(nums), max(nums) + min(nums) * b
    while lo < hi:
        m = (lo + hi) // 2
        if sum(m // x - 1 for x in nums) >= b:
            hi = m
        else:
            lo = m + 1
    return lo

print(smallest_maximum([1, 2, 3, 4], 3), smallest_maximum([5, 1, 4, 2], 5), smallest_maximum([3], 2))  # 4 5 9

# Time Complexity: O(N log M) - M is the size of the answer range
# Space Complexity: O(1) - two bounds
```

```javascript
// Approach: Binary search on the answer
function smallestMaximum(nums, b) {
    let lo = Math.max(...nums), hi = lo + Math.min(...nums) * b;
    while (lo < hi) {
        const m = Math.floor((lo + hi) / 2);
        const operations = nums.reduce((sum, x) => sum + Math.floor(m / x) - 1, 0);
        if (operations >= b) hi = m;
        else lo = m + 1;
    }
    return lo;
}

console.log(smallestMaximum([1, 2, 3, 4], 3), smallestMaximum([5, 1, 4, 2], 5), smallestMaximum([3], 2));  // 4 5 9

// Time Complexity: O(N log M) - M is the size of the answer range
// Space Complexity: O(1) - two bounds
```

> **Interactive animation:** `all-t72-operations` with `code 72-q4`

<a id="73-problem-solving-playbook"></a>

## 73. Problem-Solving Playbook

### Theory

A repeatable way of working is worth more than a thousand solved problems. This page has two parts: a **workflow** for any problem, and a **catalogue** that maps typical wording to the right technique.

<a id="73-problem-solving-playbook-the-workflow"></a>

#### The workflow

1. **Restate** the problem in your own words and check one example by hand.
2. **Ask about the constraints**: size, negative numbers, duplicates, sorted, empty input, memory.
3. **Say the brute force** and its cost. It proves that you understand the problem and gives you something to improve.
4. **Find the waste.** What is computed twice? What is searched again and again?
5. **Remove the waste** with a structure or a pattern from the catalogue.
6. **State the invariant** in one sentence before you write the loop.
7. **Write the code**, then **trace** it with a small example and with the edge cases.
8. **Give the final cost** in time and space, and name one possible improvement.

> **Interactive animation:** `all-t73-workflow`

<a id="73-problem-solving-playbook-from-the-size-to-the-target-cost"></a>

#### From the size to the target cost

```text
N <= 12            O(N!)            permutations
N <= 20            O(2^N)           subsets, bitmask DP
N <= 500           O(N^3)           interval DP, Floyd-Warshall
N <= 5,000         O(N^2)           2D DP, all pairs
N <= 1,000,000     O(N log N), O(N) sorting, heap, window, hashing
N >= 10^9          O(log N), O(1)   binary search, formula, matrix power
```

> **Interactive animation:** `all-t73-doubling`

<a id="73-problem-solving-playbook-arrays-and-strings"></a>

#### Arrays and strings

1. **"Pair with sum"**: sorted means two pointers, unsorted means a hash map.
2. **"Contiguous" and "size K"**: fixed window. **"Longest" or "shortest" with a rule**: variable window.
3. **"Subarray sum equals K"**, possibly with negative numbers: prefix sums and a hash map.
4. **"Maximum subarray"**: Kadane. With products, also keep the minimum.
5. **"Next greater", "how far can I see"**: monotonic stack.
6. **"Maximum of every window"**: monotonic queue.
7. **"Values are 1 to N"**: index marking or cyclic sort.
8. **"Overlapping intervals"**: sort by start. **"As many as possible"**: sort by end.

<a id="73-problem-solving-playbook-searching-and-optimising"></a>

#### Searching and optimising

1. **Sorted, or sorted in parts**: binary search.
2. **"Minimise the maximum", "maximise the minimum"**: binary search on the answer.
3. **"K largest" or "median of a stream"**: heap or two heaps.
4. **"Number of ways", "best value", with choices**: dynamic programming.
5. **"All combinations", "every solution"**: backtracking.
6. **A locally best choice that you can prove**: greedy.

<a id="73-problem-solving-playbook-trees-and-graphs"></a>

#### Trees and graphs

1. **"Fewest steps"**: BFS. With costs: Dijkstra. With negative costs: Bellman-Ford.
2. **"Connected", "groups", connections arrive one by one**: Union-Find.
3. **"Order with prerequisites"**: topological sort.
4. **"Connect everything cheaply"**: minimum spanning tree.
5. **An answer that comes from subtrees**: postorder DFS with a return value.
6. **"Level", "width", "from the right"**: BFS level by level.
7. **"Prefix", "autocomplete"**: trie.
8. **Range queries with changes**: Fenwick tree for sums, segment tree for everything else.

> **Interactive animation:** `all-t73-route`

<a id="73-problem-solving-playbook-when-you-are-stuck"></a>

#### When you are stuck

1. **Make it smaller**: solve it for `N = 1, 2, 3` and look for the step from one size to the next.
2. **Make it easier**: assume that the array is sorted, that there are no duplicates, or that there is only one query.
3. **Turn it around**: start from the end, ask for the opposite, or let the answer be the thing you search for.
4. **Look at the last decision.** This question leads to most DP solutions.
5. **Draw it.** Topic 74 shows what to draw for each kind of problem.

> **Interactive animation:** `all-t73-smaller`

<a id="73-problem-solving-playbook-when-the-first-idea-is-too-slow"></a>

#### When the first idea is too slow

1. **An inner loop that searches**: hash map or binary search.
2. **An inner loop that looks for the minimum**: heap or monotonic stack.
3. **An inner loop that adds up a range**: prefix sums.
4. **Recursion with repeated inputs**: memoization.
5. **Many sorts**: keep the data sorted with a heap or a tree.

> **Key idea**
>
> Every fast solution is a slow solution without the repeated work. So always find the slow one first.

> **Tip**
>
> Set yourself time limits: 5 minutes to understand, 10 to find an approach, 15 to write, 5 to test. After 20 minutes without an idea, read a hint.

> **Warning**
>
> Do not start to type while your plan still contains "somehow". Exactly at that word the problem has not been solved yet.

> **Interview**
>
> Think aloud. Interviewers judge the path: a clear explanation with a small bug usually counts more than silent, perfect code.

> **Interactive animation:** `all-t73-speedup`

<a id="74-mental-models-visualisation-guide"></a>

## 74. Mental Models & Visualisation Guide

### Theory

Good problem solvers **see** the problem. For every family there is a picture that is quick to draw, and one sentence, the **invariant**, that stays true in every step. If you can draw the picture and say the sentence, the code is only typing.

<a id="74-mental-models-visualisation-guide-two-pointers-a-shrinking-corridor"></a>

#### Two pointers: a shrinking corridor

1. **Draw** the sorted row with one finger at each end.
2. **Invariant**: everything outside the fingers has been ruled out for good.
3. **Changes when** the array is not sorted: there is no reason to move a finger. Use a map.

```text
[ x x | 4  6  7  9 | x ]        x = can no longer be part of the answer
        L        R
```

> **Interactive animation:** `all-t74-corridor`

<a id="74-mental-models-visualisation-guide-sliding-window-a-rubber-band"></a>

#### Sliding window: a rubber band

1. **Draw** a frame over the row. The right edge pulls, and the left edge follows.
2. **Invariant**: the stored sum or counts describe exactly the elements in the frame.
3. **Changes when** negative numbers appear: a longer frame no longer means a larger sum. Use prefix sums.

> **Interactive animation:** `all-t74-window`

<a id="74-mental-models-visualisation-guide-binary-search-a-switch-from-no-to-yes"></a>

#### Binary search: a switch from no to yes

1. **Draw** a row `no no no yes yes yes`.
2. **Invariant**: everything left of `lo` is no, and everything from `hi` on is yes.
3. **Changes when** the answers jump back and forth: no binary search.

> **Interactive animation:** `all-t74-switch`

<a id="74-mental-models-visualisation-guide-stack-a-pile-of-open-questions"></a>

#### Stack: a pile of open questions

1. **Draw** a pile. Each sheet is something that is still waiting.
2. **Invariant** for the monotonic stack: the values on the pile are sorted, and each still waits for its larger (or smaller) partner.
3. **Queue instead of pile** when the oldest question must be answered first.

> **Interactive animation:** `all-t74-pile`

<a id="74-mental-models-visualisation-guide-recursion-a-tree-of-calls"></a>

#### Recursion: a tree of calls

1. **Draw** the first two levels. Write the arguments inside the nodes and the return values on the edges.
2. **Invariant**: each call returns the correct answer for its own part.
3. **Equal nodes in the tree** mean memoization. **A path that is as long as the input** means danger for the stack.

```text
            f(5)
          /      \
       f(4)      f(3)  <- the same as below: store it
      /    \
   f(3)    f(2)
```

> **Interactive animation:** `all-t74-calls`

<a id="74-mental-models-visualisation-guide-backtracking-a-maze-with-a-thread"></a>

#### Backtracking: a maze with a thread

1. **Draw** the decision tree. A node is a partial solution, and an edge is a choice.
2. **Invariant**: after returning from a branch the state is exactly as before.
3. **Cross out** branches that can no longer lead to a solution. The higher, the better.

> **Interactive animation:** `all-t74-maze`

<a id="74-mental-models-visualisation-guide-dynamic-programming-a-table-with-arrows"></a>

#### Dynamic programming: a table with arrows

1. **Draw** the table and mark one cell in the middle. Draw arrows from the cells that it needs.
2. **Invariant**: when a cell is computed, all cells with arrows to it are finished.
3. **The arrows show** the loop order and how many rows must be kept.

> **Interactive animation:** `all-t74-table`

<a id="74-mental-models-visualisation-guide-trees-letters-from-below"></a>

#### Trees: letters from below

1. **Draw** a node with two children, and write next to each edge what it sends up.
2. **Invariant**: the message from a child describes its whole subtree.
3. **If the message is not enough**, make it larger: return two or three values.

> **Interactive animation:** `all-t74-letters`

<a id="74-mental-models-visualisation-guide-graphs-a-growing-stain"></a>

#### Graphs: a growing stain

1. **Draw** three zones: finished, border, untouched.
2. **Invariant** for BFS: the border has distance `d` or `d + 1`. For Dijkstra: the finished zone has final distances.
3. **The structure of the border** decides the algorithm: queue for BFS, stack for DFS, heap for Dijkstra and Prim.

> **Interactive animation:** `all-t74-border`

<a id="74-mental-models-visualisation-guide-intervals-bars-above-a-time-axis"></a>

#### Intervals: bars above a time axis

1. **Draw** the bars, sorted by start, and a vertical line that moves to the right.
2. **Invariant**: everything left of the line is settled, and a counter shows how many bars it touches.

> **Interactive animation:** `all-t74-bars`

<a id="74-mental-models-visualisation-guide-bits-a-row-of-switches"></a>

#### Bits: a row of switches

1. **Draw** the numbers in binary below each other, aligned on the right.
2. **Look at one column at a time.** Most bit tricks only become visible there.

> **Analogy** 🗺️
>
> **Picture it — a map in your pocket**
>
> A map is not the landscape, but it shows where you are and which direction leads on. The drawing is your map, and the invariant is the compass needle.

> **Tip**
>
> Draw small, but not too small: 5 to 7 elements, with one duplicate and one special case. With 3 elements almost every wrong idea looks right.

> **Interview**
>
> Draw during the interview as well. It slows you down in a good way, and the other person can correct you early.

> **Interactive animation:** `all-t74-switches`

<a id="75-tips-heuristics-common-pitfalls"></a>

## 75. Tips, Heuristics & Common Pitfalls

### Theory

This page collects small rules that save time and the mistakes that cost the most points. Read it before an interview and after every failed test.

<a id="75-tips-heuristics-common-pitfalls-rules-of-thumb"></a>

#### Rules of thumb

1. **About `10^8` simple steps per second** in fast languages, about `10^7` in Python.
2. **Sorting is almost free.** If `O(N log N)` is allowed, ask whether sorted data would make the problem easier.
3. **A hash map removes one loop**, a heap one repeated minimum, prefix sums one repeated addition.
4. **If the answer is monotonic, search for it.**
5. **If greedy feels right, look for a counterexample for two minutes.** Then prove it or switch to DP.
6. **State first, code second.** In DP, trees and graphs the definition of the state is 80 percent of the work.
7. **The simplest correct solution wins.** Optimise only what the constraints demand.

> **Interactive animation:** `all-t75-growth`

<a id="75-tips-heuristics-common-pitfalls-habits-against-off-by-one-errors"></a>

#### Habits against off-by-one errors

1. Use **half-open** ranges `[lo, hi)`: the length is `hi - lo`, and neighbouring ranges share a border.
2. The length of a **closed** range `[l, r]` is `r - l + 1`.
3. Name variables by their meaning: `left`, `write`, `best_end`, and not `i`, `j`, `k` for everything.
4. Test loops with 0, 1 and 2 elements in your head.
5. For tables with an empty row, write next to them: "`dp[i]` belongs to the first `i` elements, the last one is `a[i - 1]`".

> **Interactive animation:** `all-t75-ranges`

<a id="75-tips-heuristics-common-pitfalls-edge-cases-the-checklist"></a>

#### Edge cases: the checklist

1. **Size**: empty, one element, two elements.
2. **Values**: all equal, already sorted, sorted backward, negative, zero, very large.
3. **Position**: the answer is at the very beginning, at the very end, or it does not exist.
4. **Trees**: empty, a single node, only left children.
5. **Graphs**: not connected, a cycle, an edge to itself, two edges between the same vertices.
6. **Strings**: empty, spaces, capital letters, repeated letters.

```python
def check(fast, slow, make_input, rounds=300):
    """Compare a fast solution with an obviously correct one on many small inputs."""
    import random
    rng = random.Random(1)                       # fixed seed: failures can be repeated
    for _ in range(rounds):
        data = make_input(rng)
        if fast(list(data)) != slow(list(data)):
            return "differs for " + str(data)
    return "all equal"

def kadane_wrong(nums):                          # classic bug: starts with best = 0
    best = current = 0
    for x in nums:
        current = max(0, current + x)
        best = max(best, current)
    return best

brute = lambda a: max(sum(a[i:j]) for i in range(len(a)) for j in range(i + 1, len(a) + 1))
result = check(kadane_wrong, brute, lambda r: [r.randint(-5, 5) for _ in range(r.randint(1, 4))])
print(result.split(" for ")[0])  # differs
```

```javascript
function check(fast, slow, makeInput, rounds = 300) {   // compare with an obviously correct solution
    let seed = 1;
    const random = (n) => (seed = (seed * 48271) % 2147483647) % n;   // repeatable numbers
    for (let i = 0; i < rounds; i++) {
        const data = makeInput(random);
        if (fast([...data]) !== slow([...data])) return `differs for ${data}`;
    }
    return "all equal";
}

function kadaneWrong(nums) {                            // classic bug: starts with best = 0
    let best = 0, current = 0;
    for (const x of nums) {
        current = Math.max(0, current + x);
        best = Math.max(best, current);
    }
    return best;
}

const brute = (a) => {
    let best = -Infinity;
    a.forEach((_, i) => a.slice(i).reduce((sum, x) => ((best = Math.max(best, sum + x)), sum + x), 0));
    return best;
};
const result = check(kadaneWrong, brute, (r) => Array.from({ length: 1 + r(4) }, () => r(11) - 5));
console.log(result.split(" for ")[0]);  // differs
```

> **Interactive animation:** `code 75-c1`

<a id="75-tips-heuristics-common-pitfalls-mistakes-that-happen-again-and-again"></a>

#### Mistakes that happen again and again

1. **Arrays**: removing elements while looping forward. **Fix**: loop backward or use a write pointer.
2. **Binary search**: `lo = mid` without rounding up runs forever. **Fix**: learn two templates and never mix them.
3. **Sliding window**: used with negative numbers. **Fix**: prefix sums.
4. **Hash map**: the element is stored before the look-up and is paired with itself. **Fix**: look first, then store.
5. **Recursion**: the base case comes too late, or the input does not get smaller. **Fix**: write the base case first.
6. **Backtracking**: the path is stored without a copy. **Fix**: `path[:]` or `[...path]`.
7. **DP**: the table is filled in the wrong order. **Fix**: draw the arrows.
8. **BFS**: marked when taken out and not when added. **Fix**: mark it immediately when adding.
9. **Dijkstra**: used with negative edges. **Fix**: Bellman-Ford.
10. **Linked lists**: the next node is lost. **Fix**: save it before you change the link.

> **Interactive animation:** `all-t75-bugs`

<a id="75-tips-heuristics-common-pitfalls-traps-in-python"></a>

#### Traps in Python

1. `[[0] * c] * r` repeats the **same** row. Use a list comprehension.
2. A default argument such as `path=[]` is shared by all calls.
3. `//` rounds down: `-7 // 2` is `-4`. For rounding toward zero use `int(a / b)`.
4. The recursion limit is about 1,000 calls.
5. `heapq` is a min-heap, and `list.pop(0)` costs `O(N)`.

<a id="75-tips-heuristics-common-pitfalls-traps-in-javascript"></a>

#### Traps in JavaScript

1. `sort()` without a comparator sorts as text.
2. `%` can be negative: use `((a % m) + m) % m`.
3. Integers are exact only up to `2^53`. Bit operators use 32 bits.
4. `Array(3).fill([])` stores the **same** array three times.
5. `[1, 2] === [1, 2]` is false. Use a string key for pairs in a `Map` or `Set`.

<a id="75-tips-heuristics-common-pitfalls-debugging-in-five-steps"></a>

#### Debugging in five steps

1. Find the **smallest** input that fails.
2. Say what you expect after **each** step, not only at the end.
3. Print the state at the start of the loop and compare it with the invariant.
4. The first line where expectation and output differ is the place of the bug.
5. Fix the cause, and run **all** earlier tests again.

- **Strength — Small tests with brute force.** They find more bugs than any amount of staring at the code.
- **Weakness — Random changes.** "Maybe `<=` instead of `<`" without a reason hides the bug for the next input.

> **Tip**
>
> Keep a list of your own mistakes. After 20 problems you will see the same three again and again, and those are the ones to practise.

> **Interview**
>
> If you find a bug, say it calmly: "This fails for an empty array, let me fix that." Finding your own bugs is a good sign and not a bad one.

<a id="76-cheat-sheet-where-to-go-next"></a>

## 76. Cheat Sheet & Where to Go Next

### Theory

The complete course on one page: costs, templates and links. Use it for a last look before an interview or as a reference at work.

<a id="76-cheat-sheet-where-to-go-next-data-structures"></a>

#### Data structures

```text
                       access    search     insert     delete     note
Array                  O(1)      O(N)       O(N)       O(N)       O(1) at the end
Linked list            O(N)      O(N)       O(1)       O(1)       at a known node
Stack, queue, deque    ends      O(N)       O(1)       O(1)
Hash map, hash set     -         O(1) avg   O(1) avg   O(1) avg   no order
Balanced search tree   O(log N)  O(log N)   O(log N)   O(log N)   sorted, floor, ceiling
Heap                   O(1) top  O(N)       O(log N)   O(log N)   build O(N)
Trie                   -         O(L)       O(L)       O(L)       L = word length
Fenwick, segment tree  -         -          -          -          query, update O(log N)
Union-Find             -         -          -          -          find, union ~O(1)
```

<a id="76-cheat-sheet-where-to-go-next-sorting"></a>

#### Sorting

```text
                 worst        average      space      stable
Insertion        O(N^2)       O(N^2)       O(1)       yes      small or nearly sorted
Merge            O(N log N)   O(N log N)   O(N)       yes      lists, counting pairs
Quick            O(N^2)       O(N log N)   O(log N)   no       arrays in memory
Heap             O(N log N)   O(N log N)   O(1)       no       little memory
Counting         O(N + K)     O(N + K)     O(N + K)   yes      small range K
Radix            O(D(N + B))  O(D(N + B))  O(N + B)   yes      D digits in base B
Timsort          O(N log N)   O(N log N)   O(N)       yes      built in
```

<a id="76-cheat-sheet-where-to-go-next-graphs"></a>

#### Graphs

```text
BFS, DFS            O(V + E)       steps, components, cycles
Topological sort    O(V + E)       DAG only
Dijkstra            O(E log V)     no negative weights
Bellman-Ford        O(V * E)       negative weights, finds negative cycles
Floyd-Warshall      O(V^3)         all pairs, small V
Kruskal, Prim       O(E log V)     minimum spanning tree
Edmonds-Karp        O(V * E^2)     maximum flow
```

> **Interactive animation:** `all-t76-tour`

<a id="76-cheat-sheet-where-to-go-next-template-binary-search"></a>

#### Template: binary search

```python
def first_true(lo, hi, test):            # the first x in [lo, hi) with test(x), otherwise hi
    while lo < hi:
        mid = (lo + hi) // 2
        if test(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo

nums = [1, 3, 3, 5]
print(first_true(0, len(nums), lambda i: nums[i] >= 3), first_true(0, len(nums), lambda i: nums[i] > 3))  # 1 3
```

```javascript
function firstTrue(lo, hi, test) {       // the first x in [lo, hi) with test(x), otherwise hi
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (test(mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

const nums = [1, 3, 3, 5];
console.log(firstTrue(0, nums.length, (i) => nums[i] >= 3), firstTrue(0, nums.length, (i) => nums[i] > 3));  // 1 3
```

> **Interactive animation:** `code 76-c1`

<a id="76-cheat-sheet-where-to-go-next-template-sliding-window"></a>

#### Template: sliding window

```python
def longest_window(items, limit):        # longest part with at most `limit` different items
    count, left, best = {}, 0, 0
    for right, x in enumerate(items):
        count[x] = count.get(x, 0) + 1               # 1. add on the right
        while len(count) > limit:                    # 2. repair on the left
            count[items[left]] -= 1
            if count[items[left]] == 0:
                del count[items[left]]
            left += 1
        best = max(best, right - left + 1)           # 3. record
    return best

print(longest_window("eceba", 2), longest_window("aa", 1))  # 3 2
```

```javascript
function longestWindow(items, limit) {   // longest part with at most `limit` different items
    const count = new Map();
    let left = 0, best = 0;
    for (let right = 0; right < items.length; right++) {
        count.set(items[right], (count.get(items[right]) ?? 0) + 1);     // 1. add on the right
        while (count.size > limit) {                                     // 2. repair on the left
            const x = items[left++];
            if (count.get(x) === 1) count.delete(x);
            else count.set(x, count.get(x) - 1);
        }
        best = Math.max(best, right - left + 1);                         // 3. record
    }
    return best;
}

console.log(longestWindow("eceba", 2), longestWindow("aa", 1));  // 3 2
```

> **Interactive animation:** `code 76-c2`

<a id="76-cheat-sheet-where-to-go-next-template-graph-traversal"></a>

#### Template: graph traversal

```python
from collections import deque

def bfs(neighbours, start):              # distance to every reachable vertex
    distance, queue = {start: 0}, deque([start])
    while queue:
        u = queue.popleft()              # pop() instead gives a depth-first visiting order
        for v in neighbours(u):
            if v not in distance:        # mark when adding
                distance[v] = distance[u] + 1
                queue.append(v)
    return distance

print(bfs(lambda n: [m for m in (2 * n, n - 1) if 0 < m <= 10], 3)[5])   # fewest steps from 3 to 5  # 2
```

```javascript
function bfs(neighbours, start) {        // distance to every reachable vertex
    const distance = new Map([[start, 0]]), queue = [start];
    for (const u of queue) {
        for (const v of neighbours(u)) {
            if (!distance.has(v)) {      // mark when adding
                distance.set(v, distance.get(u) + 1);
                queue.push(v);
            }
        }
    }
    return distance;
}

console.log(bfs((n) => [2 * n, n - 1].filter((m) => m > 0 && m <= 10), 3).get(5));   // fewest steps from 3 to 5  // 2
```

> **Interactive animation:** `code 76-c3`

<a id="76-cheat-sheet-where-to-go-next-template-backtracking"></a>

#### Template: backtracking

```python
def search(options, is_done, allowed):
    out, path = [], []

    def explore():
        if is_done(path):
            out.append(path[:])          # store a copy
            return
        for x in options:
            if allowed(path, x):
                path.append(x)           # choose
                explore()                # explore
                path.pop()               # unchoose

    explore()
    return out

print(search([1, 2, 3], lambda p: len(p) == 2, lambda p, x: x not in p))  # [[1, 2], [1, 3], [2, 1], [2, 3], [3, 1], [3, 2]]
```

```javascript
function search(options, isDone, allowed) {
    const out = [], path = [];
    const explore = () => {
        if (isDone(path)) {
            out.push([...path]);         // store a copy
            return;
        }
        for (const x of options) {
            if (!allowed(path, x)) continue;
            path.push(x);                // choose
            explore();                   // explore
            path.pop();                  // unchoose
        }
    };
    explore();
    return out;
}

console.log(JSON.stringify(search([1, 2, 3], (p) => p.length === 2, (p, x) => !p.includes(x))));  // [[1,2],[1,3],[2,1],[2,3],[3,1],[3,2]]
```

> **Interactive animation:** `code 76-c4`

<a id="76-cheat-sheet-where-to-go-next-formulas"></a>

#### Formulas

```text
1 + 2 + ... + N               N(N + 1) / 2
1 + 2 + 4 + ... + 2^k         2^(k + 1) - 1
Subarrays of N elements       N(N + 1) / 2
Subsets, orders               2^N, N!
Combinations                  N! / (R! (N - R)!)
Children in a heap (from 0)   2i + 1, 2i + 2        parent (i - 1) // 2
Subarrays with element i      (i + 1)(N - i)
Edges in a tree               V - 1
```

<a id="76-cheat-sheet-where-to-go-next-words-that-are-easily-confused"></a>

#### Words that are easily confused

1. **Subarray**: contiguous. **Subsequence**: in order, with gaps. **Subset**: without order.
2. **Depth**: distance from the root. **Height**: distance to the deepest leaf.
3. **Complete tree**: filled from the left. **Perfect**: all levels full. **Full**: 0 or 2 children.
4. **Stable**: equal elements keep their order. **In place**: only constant extra memory.
5. **Amortized**: average over a sequence of operations. **Average case**: average over inputs.
6. **Memoization**: recursion with a memory. **Tabulation**: a table filled in a loop.
7. **Backtracking**: undoes choices. **Greedy**: never does.

<a id="76-cheat-sheet-where-to-go-next-the-last-two-minutes-before-an-interview"></a>

#### The last two minutes before an interview

1. Repeat the restating, the example and the constraints.
2. Brute force first, then the waste, then the improvement.
3. Say the invariant before you write the loop.
4. Test: empty, one element, duplicates.
5. State time and space without being asked.

<a id="76-cheat-sheet-where-to-go-next-where-to-go-next"></a>

#### Where to go next

1. Repeat the topics that felt slow, and solve two problems for each without looking at the solution.
2. [All DSA courses](dsa-courses.html): the catalog of this site, with other explanations of the same topics.
3. [Recursion Course](recursion/recursion-course.html): more depth on recursion, backtracking and the way to DP.
4. [Python documentation: heapq](https://docs.python.org/3/library/heapq.html), [bisect](https://docs.python.org/3/library/bisect.html) and [collections](https://docs.python.org/3/library/collections.html): the tools used in this course.
5. [MDN: Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map) and [Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array): the JavaScript side.
6. [Algorithms, 4th Edition](https://algs4.cs.princeton.edu/home/) by Robert Sedgewick and Kevin Wayne: the free companion site of the classic textbook.

> **Key idea**
>
> You do not need to know every solution. You need to recognise the pattern, say the invariant and check the result.

> **Tip**
>
> Plan repetition: look at a solved problem again after 1 day, 1 week and 1 month. What you can still explain then is really yours.
