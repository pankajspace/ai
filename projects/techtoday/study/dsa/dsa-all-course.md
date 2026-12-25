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

> **Interactive animation:** `all-t02-reverse`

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

console.log(rotate([1, 2, 3, 4, 5, 6, 7], 3));
// [
//   5, 6, 7, 1,
//   2, 3, 4
// ]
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

console.log(rotate([1, 2, 3, 4, 5, 6, 7], 3));
// [
//   5, 6, 7, 1,
//   2, 3, 4
// ]
console.log(rotate([1, 2, 3], 4));  // [ 3, 1, 2 ]

// Time Complexity: O(N) - every element is swapped at most twice
// Space Complexity: O(1) - in place
```

> **Interactive animation:** `all-t02-rotate`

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

> **Interactive animation:** `all-t02-subarrays`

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

> **Interactive animation:** `all-t03-sums`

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

> **Interactive animation:** `all-t03-staircase`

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

> **Interactive animation:** `all-t03-sparse`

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

> **Interactive animation:** `all-t04-palindrome`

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

> **Interactive animation:** `all-t04-anagram`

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

> **Interactive animation:** `all-t04-compress`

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
