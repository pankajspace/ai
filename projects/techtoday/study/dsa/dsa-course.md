<!--
Source: dsa-course.html
Title: Data Structures & Algorithms Course | TechToday
Description: A complete Data Structures & Algorithms course from Basic visual mental models to Advanced implementations, proofs, and interview patterns — animated step by step with Python, JavaScript, and Java code.
Theme-color: #0b0d10
Stylesheets: dsa-study.css, ../../site-header.css
Scripts: dsa-study.js
-->

Navigation: [TechToday](../../index.html) · [← DSA Courses](dsa-courses.html)

<a id="dsa-course"></a>

# Data Structures & Algorithms

Start with **Basic** (13 topics) for the everyday mental models, animations and core structures you meet every week, then continue to **Advanced** (38 topics) for memory internals, complexity proofs, trees, graphs, dynamic programming, string algorithms and interview patterns. Press **Play** on any animation to watch the idea move.

> **Key idea**
>
> The whole field answers one question: **given the shape of my data and the operations I need, what is the cheapest way to arrange it?** Every structure below is one answer, and every one is a trade — you buy fast lookups with extra memory, or fast inserts with slow scans. Nothing is universally best.

<a id="table-of-contents"></a>

## Table of Contents

**Basic**

1. [The Only Maths You Need](#1-the-only-maths-you-need)
2. [Arrays](#2-arrays)
3. [Strings](#3-strings)
4. [Linked Lists](#4-linked-lists)
5. [Stacks](#5-stacks)
6. [Queues](#6-queues)
7. [Hash Tables & Sets](#7-hash-tables-and-sets)
8. [Trees](#8-trees)
9. [Graphs](#9-graphs)
10. [Searching](#10-searching)
11. [Sorting](#11-sorting)
12. [The Four Problem-Solving Philosophies](#12-the-four-problem-solving-philosophies)
13. [Basic Recap: The Whole Thing on One Page](#13-basic-recap-the-whole-thing-on-one-page)

**Advanced**

14. [How to Approach Advanced DSA](#14-how-to-approach-advanced-dsa)
15. [Complexity Analysis](#15-complexity-analysis)
16. [How Memory Actually Works](#16-how-memory-actually-works)
17. [Arrays (Deep Dive)](#17-arrays-deep-dive)
18. [Strings (Deep Dive)](#18-strings-deep-dive)
19. [Two Pointers](#19-two-pointers)
20. [Sliding Window](#20-sliding-window)
21. [Prefix Sums & Difference Arrays](#21-prefix-sums-and-difference-arrays)
22. [Hash Tables (Deep Dive)](#22-hash-tables-deep-dive)
23. [Linked Lists (Deep Dive)](#23-linked-lists-deep-dive)
24. [Stacks (Deep Dive)](#24-stacks-deep-dive)
25. [Queues & Deques](#25-queues-and-deques)
26. [Recursion](#26-recursion)
27. [Sorting (Deep Dive)](#27-sorting-deep-dive)
28. [Searching & Binary Search](#28-searching-and-binary-search)
29. [Trees (Deep Dive)](#29-trees-deep-dive)
30. [Binary Search Trees](#30-binary-search-trees)
31. [Balanced Trees & B-Trees](#31-balanced-trees-and-b-trees)
32. [Heaps & Priority Queues](#32-heaps-and-priority-queues)
33. [Tries](#33-tries)
34. [Union-Find](#34-union-find)
35. [Graph Representations](#35-graph-representations)
36. [Graph Traversal](#36-graph-traversal)
37. [Topological Sort](#37-topological-sort)
38. [Shortest Paths](#38-shortest-paths)
39. [Minimum Spanning Trees](#39-minimum-spanning-trees)
40. [Greedy Algorithms](#40-greedy-algorithms)
41. [Divide & Conquer](#41-divide-and-conquer)
42. [Backtracking](#42-backtracking)
43. [Dynamic Programming](#43-dynamic-programming)
44. [Bit Manipulation](#44-bit-manipulation)
45. [Math & Number Theory](#45-math-and-number-theory)
46. [Range Query Structures](#46-range-query-structures)
47. [String Algorithms](#47-string-algorithms)
48. [Intervals & Sweep Line](#48-intervals-and-sweep-line)
49. [Complexity Cheat Sheet](#49-complexity-cheat-sheet)
50. [Pattern Recognition Playbook](#50-pattern-recognition-playbook)
51. [Practice Roadmap](#51-practice-roadmap)

---

<a id="basic"></a>

## Basic

The thirteen visual foundations every engineer needs: Big-O, arrays, strings, linked lists, stacks, queues, hash tables, trees, graphs, searching, sorting, and the four problem-solving philosophies — each with an everyday mental model, interactive animation, and runnable code.

<a id="unit-1"></a>

## Unit 1 — Foundations

One idea makes every structure and algorithm legible: how work and memory grow with input size.

<a id="1-the-only-maths-you-need"></a>

## 1. The Only Maths You Need

Before any structure makes sense you need one idea: **Big-O**. It does not measure seconds — seconds depend on your laptop. It measures how the work *grows* as the input grows, which is the only thing that still matters when your ten test rows become ten million production rows.

> **Analogy** 🔍
>
> **Picture it — finding a name in a phone book**
>
> Reading every name from page one is `O(n)`: twice the book, twice the work. Opening the middle and halving repeatedly is `O(log n)`: twice the book costs you *one* extra step. That gap is the entire subject.

1. `O(1)` **constant** — array index, hash lookup on average. Input size is irrelevant.
2. `O(log n)` **logarithmic** — binary search, balanced trees. You halve the problem each step.
3. `O(n)` **linear** — one pass over everything.
4. `O(n log n)` **linearithmic** — the good sorts (merge sort, heap sort). In practice, close enough to linear.
5. `O(n²)` **quadratic** — nested loops comparing every pair. Fine for thousands, painful beyond.
6. `O(2ⁿ)` / `O(n!)` **exponential / factorial** — every subset, every permutation. Dies around `n = 30` and `n = 12` respectively.

> **Tip**
>
> A yardstick worth memorising: a machine does roughly **10⁸ simple operations per second**. So at `n = 100,000`, an `O(n²)` solution needs `10¹⁰` operations and will time out, while `O(n log n)` needs about `1.7 × 10⁶` and finishes instantly. Read a problem's limits and they tell you which complexity is expected.

Big-O measures **space** the same way it measures time — and it is the half people forget:

1. **Auxiliary vs input/output space** — auxiliary space counts only the *extra* working memory an algorithm allocates (such as hash maps, queues, or DP buffers), separate from the input itself and any required output collection.
2. **Recursion call-stack depth** — every active recursive call pushes a stack frame, so recursing `d` levels deep costs `O(d)` stack space (`O(log n)` on a balanced tree, `O(n)` on a skewed tree or linear recursion) even if you allocate no data structures.
3. **Hidden copies and slices** — slicing (`nums[1:]`, `arr.slice()`) or concatenating immutable strings (`text += word`) allocates a fresh copy; inside a loop that inflates memory and quietly turns a linear pass into `O(n²)` time.

---

<a id="unit-2"></a>

## Unit 2 — Foundational Linear Structures

Linear structures store data sequentially: one item after another, in a row or a defined order.

<a id="2-arrays"></a>

## 2. Arrays

- **Access** `O(1)`
- **Append at end** `O(1)` amortised
- **Search** `O(n)`
- **Insert / delete in middle** `O(n)`
- **Space** `O(n)`

The most fundamental structure: a collection of items stored in **contiguous** memory blocks. The computer reserves a run of slots right next to each other, and each slot gets a serial number — an **index** — starting at **0**.

> **Analogy** 🎬
>
> **Picture it — cinema seats**
>
> Seats in a row, numbered in order. With a ticket for Seat 5 you do not ask everyone in seats 1 to 4 where it is — you walk straight to it. That is constant-time access, and it works because the seats are laid out in a predictable line.

Because the slots are equal-sized and adjacent, the address of item `i` is pure arithmetic: `base + i × size`. No searching involved — that single fact is why arrays are the default container in every language.

- **Strength — instant access** — Know the index and the computer jumps straight there, whether there are ten items or ten million.
- **Weakness — the shifting hassle** — Insert between seats 3 and 4 and everyone from 4 onward shuffles one place right. On a big array that is real work.

```text
index: 0 1 2 3 4
                [ 10 | 20 | 30 | 40 | 50 ] insert 25 at index 2
                ↓
                [ 10 | 20 | 25 | 30 | 40 | 50 ] ← 30, 40, 50 all had to move right
```

**Q1**

*How do fundamental array operations work?*

#### 1. Arrays
Review indexing, appending to the end in amortized `O(1)` time, inserting or deleting in the middle requiring `O(n)` element shifts, and allocating multi-dimensional grid structures.


```python
seats = [10, 20, 30, 40, 50]

seats[2]              # 30    O(1)  - straight there
seats.append(60)      # O(1) amortised - adding at the end is cheap
seats.insert(2, 25)   # O(n)  - everything after index 2 shifts right
seats.pop(0)          # O(n)  - everything shifts left
30 in seats           # O(n)  - it has to look at each item

# Gotcha: build 2-D grids row by row, or every row is the SAME list.
grid  = [[0] * 4 for _ in range(3)]   # correct
wrong = [[0] * 4] * 3                 # 3 references to one row

# Time Complexity: O(1) index/amortised append, O(n) insert/pop(0)/in, O(R * C) 2D grid init - Direct indexing seats[2] is O(1) and seats.append() is amortised O(1), whereas insert(2, 25), pop(0), and '30 in seats' shift or scan up to n elements in O(n); building an R x C grid via list comprehension takes O(R * C).
# Space Complexity: O(n) 1D list, O(R * C) 2D grid (O(1) auxiliary per in-place op) - The 1D list seats stores n elements in O(n) space with O(1) auxiliary space for index/insert/pop/search (aside from amortised resize), while [[0] * C for _ in range(R)] allocates O(R * C) cells.
```

```javascript
const seats = [10, 20, 30, 40, 50];

seats[2];                 // 30   O(1)
seats.push(60);           // O(1) amortised
seats.splice(2, 0, 25);   // O(n) - shifts everything after index 2
seats.shift();            // O(n) - re-indexes the whole array
seats.includes(30);       // O(n)

// Same 2-D gotcha as Python.
const grid1 = Array.from({ length: 3 }, () => new Array(4).fill(0)); // correct
const grid2 = new Array(3).fill(null).map(() => new Array(4).fill(0)); // correct
const grid3 = [...Array(3)].map(() => new Array(4).fill(0)); // correct
const wrong = new Array(3).fill(new Array(4).fill(0)); // wrong: only one row is created

// Time Complexity: O(1) index/amortised push, O(n) splice/shift/includes, O(R * C) 2D grid init - seats[2] is O(1) and push() is amortised O(1), while splice(), shift(), and includes() shift or scan up to n elements in O(n); Array.from and map() allocate and fill an R x C grid in O(R * C).
// Space Complexity: O(n) 1D array, O(R * C) 2D grid (O(1) auxiliary per in-place op) - The seats array holds n items in O(n) memory with O(1) auxiliary space for access, splice, shift, and includes, while each independent R x C 2D grid allocates O(R * C) elements.
```

```java
// Fixed-size primitive array
int[] seatsArr = {10, 20, 30, 40, 50};
int val = seatsArr[2];               // 30   O(1) - straight there

// Resizable array (ArrayList)
List<Integer> seats = new ArrayList<>(List.of(10, 20, 30, 40, 50));

seats.get(2);                        // 30   O(1)
seats.add(60);                       // O(1) amortised - adding at end is cheap
seats.add(2, 25);                    // O(n) - shifts everything after index 2 right
seats.remove(0);                     // O(n) - shifts everything left
seats.contains(30);                  // O(n) - linear scan

// 2-D grids:
int[][] grid = new int[3][4];        // correct: 3 rows, 4 columns (all 0)
// Gotcha: Arrays.fill with an array reference shares that same row
int[][] wrong = new int[3][];
Arrays.fill(wrong, new int[4]);      // wrong: 3 references to the same row

// Time Complexity: O(1) get/amortised add, O(n) middle add/remove(0)/contains, O(R * C) 2D grid init - Primitive array indexing and ArrayList.get() are O(1) and add(x) at the end is amortised O(1), whereas add(2, 25), remove(0), and contains(30) shift or scan n elements in O(n); new int[R][C] zero-initializes R * C cells in O(R * C).
// Space Complexity: O(n) 1D array/ArrayList, O(R * C) 2D grid (O(1) auxiliary per op) - seatsArr and ArrayList seats occupy O(n) storage with O(1) auxiliary space per single operation (barring backing-array resize), and new int[R][C] allocates O(R * C) integers.
```

<a id="why-append-is-cheap"></a>

#### 2. Why appending is cheap

A fixed block of memory cannot grow, so how is `append` `O(1)`? The array quietly reserves spare capacity. When it fills up, the language allocates a block **twice the size** and copies everything across — an `O(n)` operation. Because the size doubles, that copy happens exponentially rarely: across `n` appends the total copying is less than `2n`. Spread over all of them that is `O(1)` each, which is what **amortised** means — a long run is fast, not that every single call is.

**Q2**

*Move every zero in an array to the end, keeping the order of the other numbers, and do it in place. `[0, 3, 0, 5, 9, 0, 2]` becomes `[3, 5, 9, 2, 0, 0, 0]`.*

#### 1. Move zeroes in place
Building a new array is easy but not "in place". Instead use **two pointers**: one reads every element, the other marks where the next non-zero belongs. Swapping them pushes zeroes rightward automatically, and because the reader only ever moves forward this is a single `O(n)` pass with no extra memory.


```python
def move_zeroes(nums):
    """O(n) time, O(1) space. Order of the non-zeros is preserved."""
    write = 0                       # next slot a non-zero should land in
    for read in range(len(nums)):   # read scans every element once
        if nums[read] != 0:
            nums[write], nums[read] = nums[read], nums[write]
            write += 1

data = [0, 3, 0, 5, 9, 0, 2]
move_zeroes(data)
print(data)                         # [3, 5, 9, 2, 0, 0, 0]

# Time Complexity: O(n) - The read pointer scans all n elements of nums once, performing O(1) tuple swaps and write pointer increments per non-zero element.
# Space Complexity: O(1) - Mutates nums in place using only two integer index variables (write and read) with no extra collections.
```

```javascript
function moveZeroes(nums) {         // O(n) time, O(1) space
  let write = 0;                    // next slot a non-zero should land in
  for (let read = 0; read < nums.length; read++) {
    if (nums[read] !== 0) {
      [nums[write], nums[read]] = [nums[read], nums[write]];
      write++;
    }
  }
}

const data = [0, 3, 0, 5, 9, 0, 2];
moveZeroes(data);
console.log(data);                  // [3, 5, 9, 2, 0, 0, 0]

// Time Complexity: O(n) - A single for-loop advances read from 0 to nums.length - 1, doing O(1) destructuring swaps and incrementing write on non-zero entries.
// Space Complexity: O(1) - Reorders nums in place using only two scalar index variables (write and read).
```

```java
public static void moveZeroes(int[] nums) { // O(n) time, O(1) space
    int write = 0;                   // next slot a non-zero should land in
    for (int read = 0; read < nums.length; read++) { // read scans every element once
        if (nums[read] != 0) {
            int temp = nums[write];
            nums[write] = nums[read];
            nums[read] = temp;
            write++;
        }
    }
}

int[] data = {0, 3, 0, 5, 9, 0, 2};
moveZeroes(data);
System.out.println(Arrays.toString(data)); // [3, 5, 9, 2, 0, 0, 0]

// Time Complexity: O(n) - The for-loop advances read across all n elements of nums once, performing an O(1) three-step swap whenever nums[read] != 0.
// Space Complexity: O(1) - Operates in place on nums using only three primitive int variables (write, read, and temp).
```

**Q3**

*You are given an array where `prices[i]` is the stock price on day `i`. You may complete only one transaction — buy on one day, sell on a later day. Return the maximum profit, or `0` if none is possible.*

#### 1. Best time to buy and sell stock
A brute-force pair check is `O(n²)`. Instead track the **cheapest price seen so far** in a single `O(n)` pass with `O(1)` extra space: on any day, the best possible profit if you sold today is today's price minus that running minimum, so keep the largest such value as you go.


```python
def max_profit(prices):
    """O(n) time, O(1) space. One pass: track the lowest price seen so far."""
    min_price = float("inf")
    best = 0
    for price in prices:
        min_price = min(min_price, price)      # cheapest day to have bought
        best = max(best, price - min_price)    # profit if sold today
    return best

print(max_profit([7, 1, 5, 3, 6, 4]))   # 5  (buy at 1, sell at 6)

# Time Complexity: O(n) - Iterates through the n daily prices in a single pass, doing O(1) min and max comparisons at each step.
# Space Complexity: O(1) - Tracks only two scalar numbers (min_price and best) regardless of the length of prices.
```

```javascript
function maxProfit(prices) {            // O(n) time, O(1) space
  let minPrice = Infinity;
  let best = 0;
  for (const price of prices) {
    minPrice = Math.min(minPrice, price);    // cheapest day to have bought
    best = Math.max(best, price - minPrice); // profit if sold today
  }
  return best;
}

console.log(maxProfit([7, 1, 5, 3, 6, 4]));   // 5

// Time Complexity: O(n) - Scans the prices array once with a for-of loop, updating minPrice and best via O(1) Math.min and Math.max operations.
// Space Complexity: O(1) - Uses only two scalar variables (minPrice and best) with no extra array allocations.
```

```java
public static int maxProfit(int[] prices) { // O(n) time, O(1) space
    int minPrice = Integer.MAX_VALUE;
    int best = 0;
    for (int price : prices) {
        minPrice = Math.min(minPrice, price);      // cheapest day to have bought
        best = Math.max(best, price - minPrice);   // profit if sold today
    }
    return best;
}

System.out.println(maxProfit(new int[]{7, 1, 5, 3, 6, 4})); // 5 (buy at 1, sell at 6)

// Time Complexity: O(n) - Traverses the prices array in one enhanced for-loop pass, updating minPrice and best in O(1) per element.
// Space Complexity: O(1) - Maintains only two primitive int variables (minPrice and best) in constant auxiliary memory.
```

**Q4**

*Given a sorted array, remove the duplicates in place so every unique value appears once, keeping the relative order, and return the count of unique values. `[0,0,1,1,1,2,2,3,3,4]` becomes `[0,1,2,3,4,...]` with count `5`.*

#### 1. Remove duplicates from a sorted array
Two pointers again: a slow `write` pointer marks the last unique value placed, a fast `read` pointer scans ahead. Because the array is sorted, duplicates are always adjacent, so a value is genuinely new exactly when it differs from the one already at `write` — taking `O(n)` time and `O(1)` auxiliary space.


```python
def remove_duplicates(nums):
    """O(n) time, O(1) space. Sorted input means duplicates are always adjacent."""
    write = 1                          # first element is always unique
    for read in range(1, len(nums)):
        if nums[read] != nums[write - 1]:
            nums[write] = nums[read]   # a genuinely new value
            write += 1
    return write

data = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]
k = remove_duplicates(data)
print(k, data[:k])                     # 5 [0, 1, 2, 3, 4]

# Time Complexity: O(n) - The read pointer scans indices 1 through n - 1 once, comparing nums[read] with nums[write - 1] and overwriting duplicates in O(1) per step.
# Space Complexity: O(1) - remove_duplicates compacts nums in place using only scalar indices write and read (excluding the driver's data[:k] print slice).
```

```javascript
function removeDuplicates(nums) {       // O(n) time, O(1) space
  let write = 1;                        // first element is always unique
  for (let read = 1; read < nums.length; read++) {
    if (nums[read] !== nums[write - 1]) {
      nums[write] = nums[read];         // a genuinely new value
      write++;
    }
  }
  return write;
}

const data = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4];
const k = removeDuplicates(data);
console.log(k, data.slice(0, k));       // 5 [0, 1, 2, 3, 4]

// Time Complexity: O(n) - A single loop moves read from 1 to nums.length - 1, performing O(1) adjacent-unique checks and in-place writes at index write.
// Space Complexity: O(1) - removeDuplicates modifies nums in place with only two scalar indices write and read (excluding the demo data.slice(0, k) log).
```

```java
public static int removeDuplicates(int[] nums) { // O(n) time, O(1) space
    if (nums.length == 0) return 0;
    int write = 1;                         // first element is always unique
    for (int read = 1; read < nums.length; read++) {
        if (nums[read] != nums[write - 1]) {
            nums[write] = nums[read];      // a genuinely new value
            write++;
        }
    }
    return write;
}

int[] data = {0, 0, 1, 1, 1, 2, 2, 3, 3, 4};
int k = removeDuplicates(data);
System.out.println(k);                     // 5
System.out.println(Arrays.toString(Arrays.copyOf(data, k))); // [0, 1, 2, 3, 4]

// Time Complexity: O(n) - A single for-loop advances read from 1 to nums.length - 1, comparing against nums[write - 1] and copying unique values in O(1).
// Space Complexity: O(1) - removeDuplicates overwrites nums in place using only primitive indices write and read (excluding the demo Arrays.copyOf print call).
```

<a id="3-strings"></a>

## 3. Strings

- **Index** `O(1)`
- **Concatenate** `O(n + m)`
- **Naive search** `O(n·m)`
- **Space** `O(n)`
- **Immutable** in Python, JavaScript & Java

A string is an array of characters with one extra rule that changes everything: in Python, JavaScript, and Java it is **immutable**. You cannot overwrite a character in place — every "change" quietly builds a brand new string and copies the old one across.

> **Analogy** 🪧
>
> **Picture it — a carved stone sign**
>
> You cannot rub out one letter on a carved sign. To fix a typo you carve a whole new sign. Doing that once is fine; doing it once per word in a long speech is how an afternoon disappears.

> **Warning**
>
> That immutability is behind the single most common accidental slowdown in beginner code: `text += word` inside a loop is `O(n²)`, because each `+=` copies everything written so far. Collect the pieces in a mutable buffer and join once — `"".join(parts)` in Python, `parts.join("")` in JavaScript, or `StringBuilder` in Java — for `O(n)` time and `O(n)` space.

- **Strength — cheap to share** — Because nothing can modify a string, it is safe to pass around, use as a dictionary key, and cache.
- **Weakness — every edit copies** — Need to change characters in a loop? Convert to a list of characters, edit, then join back once.

**Q1**

*How do you build and edit strings without going quadratic?*

#### 1. Strings, done right
Collect the pieces and join them once, and reach for a mutable character list whenever you genuinely need to overwrite positions. The rest is the everyday toolkit — splitting, searching, reversing and counting characters, which is the single highest-value habit for string problems.


```python
s = "Hello, World"

s[0]                    # 'H'   O(1)
s.lower()               # O(n) - a NEW string, s is unchanged
s.split(", ")           # ['Hello', 'World']
s.find("World")         # 7, or -1 if absent
s[::-1]                 # 'dlroW ,olleH' - reverse by slicing

# BAD: each += copies everything so far -> O(n^2)
out = ""
for w in ["a", "b", "c"]:
    out += w

# GOOD: one allocation at the end -> O(n)
out = "".join(["a", "b", "c"])

# When you must overwrite characters, use a list and join once.
chars = list("hello")
chars[0] = "H"
print("".join(chars))   # 'Hello'

# Counting characters solves a huge share of string problems.
from collections import Counter
print(Counter("mississippi").most_common(2))    # [('i', 4), ('s', 4)]

# Time Complexity: O(1) index, O(n) lower/split/reverse/join/Counter, O(n * m) find, O(n^2) loop += - Indexing s[0] is O(1); lower(), split(), slicing s[::-1], list-and-join, and Counter() scan n characters in O(n); substring find() is O(n * m) worst case; repeated string += in a loop copies growing prefixes in O(n^2).
# Space Complexity: O(n) - Immutable transformations (lower, split, s[::-1], join) and mutable list(s) allocate O(n) character storage, while Counter stores O(u) <= O(n) unique character counts.
```

```javascript
const s = "Hello, World";

s[0];                       // 'H'   O(1)
s.toLowerCase();            // O(n) - a NEW string
s.split(", ");              // ['Hello', 'World']
s.indexOf("World");         // 7, or -1
[...s].reverse().join("");  // 'dlroW ,olleH' - spread is emoji-safe

// GOOD: collect, then join once -> predictably O(n)
const out = ["a", "b", "c"].join("");

// When you must overwrite characters, use an array and join once.
const chars = [..."hello"];
chars[0] = "H";
console.log(chars.join(""));    // 'Hello'

// Counting characters solves a huge share of string problems.
const freq = new Map();
for (const ch of "mississippi") freq.set(ch, (freq.get(ch) ?? 0) + 1);

// Time Complexity: O(1) index, O(n) toLowerCase/split/reverse/join/Map count, O(n * m) indexOf - Indexing s[0] is O(1); toLowerCase(), split(), spread-reverse-join, array join(), and the frequency Map loop each process n characters in O(n); indexOf() takes O(n * m) worst-case time for pattern length m.
// Space Complexity: O(n) - New strings, split/spread character arrays ([...s]), and the character frequency Map allocate up to O(n) space (O(u) unique code points in freq).
```

```java
String s = "Hello, World";

s.charAt(0);                // 'H'   O(1)
s.toLowerCase();            // O(n) - a NEW string, s is unchanged
s.split(", ");              // ["Hello", "World"]
s.indexOf("World");         // 7, or -1 if absent
new StringBuilder(s).reverse().toString(); // "dlroW ,olleH"

// BAD: each += copies everything so far -> O(n^2)
String outBad = "";
for (String w : List.of("a", "b", "c")) {
    outBad += w;
}

// GOOD: StringBuilder allocates once and resizes exponentially -> O(n)
StringBuilder sb = new StringBuilder();
for (String w : List.of("a", "b", "c")) {
    sb.append(w);
}
String out = sb.toString();

// When you must overwrite characters, use char[] and build a String once.
char[] chars = "hello".toCharArray();
chars[0] = 'H';
System.out.println(new String(chars)); // "Hello"

// Counting characters solves a huge share of string problems.
Map<Character, Integer> counts = new HashMap<>();
for (char ch : "mississippi".toCharArray()) {
    counts.put(ch, counts.getOrDefault(ch, 0) + 1);
}

// Time Complexity: O(1) charAt, O(n) toLowerCase/split/StringBuilder/char[]/HashMap, O(n * m) indexOf, O(n^2) loop += - charAt(0) is O(1); toLowerCase(), split(), StringBuilder reverse/append, toCharArray(), and HashMap counting run in O(n); indexOf() is O(n * m) worst case; repeated String += inside a loop copies growing prefixes in O(n^2).
// Space Complexity: O(n) - Allocates O(n) space for transformed strings, StringBuilder buffers, char[] arrays, and up to O(u) <= O(n) entries in the character-count HashMap.
```

> **Tip**
>
> **Characters are not bytes.** JavaScript strings are UTF-16, so an emoji takes two slots and `"😀".length === 2`. Reversing with `s.split("")` corrupts it; `[...s]` walks whole code points and is safe.

**Q2**

*Decide whether a string is a palindrome, counting only letters and digits and ignoring case. `"A man, a plan, a canal: Panama"` is one.*

#### 1. Valid palindrome with two pointers
Stripping the punctuation into a cleaned copy and comparing it with its reverse works, but allocates two more strings — and on an immutable type that is the expensive thing.

Walk **two pointers** inwards from both ends instead, skipping anything that is not alphanumeric as you go. Nothing is copied, so it is `O(n)` time and `O(1)` space.


```python
def is_palindrome(s):
    """O(n) time, O(1) space. No cleaned copy is ever built."""
    left, right = 0, len(s) - 1
    while left < right:
        while left < right and not s[left].isalnum():
            left += 1                       # skip junk on the left
        while left < right and not s[right].isalnum():
            right -= 1                      # skip junk on the right
        if s[left].lower() != s[right].lower():
            return False
        left, right = left + 1, right - 1
    return True

print(is_palindrome("A man, a plan, a canal: Panama"))   # True
print(is_palindrome("race a car"))                       # False

# Time Complexity: O(n) - Two pointers left and right move strictly inward across s without backtracking, visiting each of the n characters at most once.
# Space Complexity: O(1) - Compares single characters in place using only two integer pointers (left and right) without allocating a filtered or reversed copy of s.
```

```javascript
function isPalindrome(s) {                  // O(n) time, O(1) space
  const alnum = (c) => /[a-z0-9]/i.test(c);
  let left = 0, right = s.length - 1;
  while (left < right) {
    while (left < right && !alnum(s[left])) left++;      // skip junk
    while (left < right && !alnum(s[right])) right--;
    if (s[left].toLowerCase() !== s[right].toLowerCase()) return false;
    left++; right--;
  }
  return true;
}

console.log(isPalindrome("A man, a plan, a canal: Panama"));   // true
console.log(isPalindrome("race a car"));                       // false

// Time Complexity: O(n) - Pointers left and right converge monotonically toward the middle, testing each character at most once with an O(1) single-char regex and toLowerCase().
// Space Complexity: O(1) - Uses only scalar indices left and right plus a constant regex helper, avoiding any O(n) cleaned or reversed string copy.
```

```java
public static boolean isPalindrome(String s) { // O(n) time, O(1) space
    int left = 0, right = s.length() - 1;
    while (left < right) {
        while (left < right && !Character.isLetterOrDigit(s.charAt(left))) {
            left++;                         // skip junk on the left
        }
        while (left < right && !Character.isLetterOrDigit(s.charAt(right))) {
            right--;                        // skip junk on the right
        }
        if (Character.toLowerCase(s.charAt(left)) != Character.toLowerCase(s.charAt(right))) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}

System.out.println(isPalindrome("A man, a plan, a canal: Panama")); // true
System.out.println(isPalindrome("race a car"));                     // false

// Time Complexity: O(n) - Pointers left and right step inward across s.length() characters at most once total, using O(1) charAt, isLetterOrDigit, and toLowerCase checks.
// Space Complexity: O(1) - Reads characters directly via s.charAt() with two int pointers (left and right) and zero extra buffer allocations.
```

**Q3**

*Given two strings, decide whether the second is an anagram of the first — the same letters, the same number of times, in any order. `"anagram"` and `"nagaram"` are; `"rat"` and `"car"` are not.*

#### 1. Valid anagram by letter counts
If the lengths differ they cannot match. Otherwise count the letters of one string and compare against the counts of the other — identical multisets of letters mean an anagram in `O(n)` time and `O(1)` space for a fixed 26-letter alphabet (`O(k)` space for `k` distinct Unicode characters).


```python
from collections import Counter

def is_anagram(s, t):
    """O(n) time, O(1) space for a fixed alphabet (26 letters)."""
    if len(s) != len(t):
        return False
    return Counter(s) == Counter(t)      # same letters, same counts

print(is_anagram("anagram", "nagaram"))  # True
print(is_anagram("rat", "car"))          # False

# Time Complexity: O(n) - After an O(1) length check, Counter(s) and Counter(t) tally all n characters of each string in linear time and compare frequency maps in O(k) <= O(n).
# Space Complexity: O(1) fixed alphabet (O(k) for k distinct chars) - The two Counter hash maps store at most 26 entries for lowercase English letters (O(1)), or O(k) <= O(n) entries for arbitrary Unicode inputs.
```

```javascript
function isAnagram(s, t) {               // O(n) time, O(1) space (fixed alphabet)
  if (s.length !== t.length) return false;
  const counts = new Map();
  for (const ch of s) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  for (const ch of t) {
    if (!counts.has(ch)) return false;
    const next = counts.get(ch) - 1;
    if (next === 0) counts.delete(ch); else counts.set(ch, next);
  }
  return counts.size === 0;              // every count came back to zero
}

console.log(isAnagram("anagram", "nagaram"));   // true
console.log(isAnagram("rat", "car"));           // false

// Time Complexity: O(n) - Scans s once to populate the counts Map and scans t once to decrement and delete counts, doing O(1) average hash map operations per character.
// Space Complexity: O(1) fixed alphabet (O(k) for k distinct chars) - The counts Map holds at most 26 keys for lowercase English letters (O(1)), or O(k) <= O(n) keys for general Unicode characters.
```

```java
public static boolean isAnagram(String s, String t) { // O(n) time, O(1) space
    if (s.length() != t.length()) return false;
    int[] counts = new int[26];
    for (int i = 0; i < s.length(); i++) {
        counts[s.charAt(i) - 'a']++;
        counts[t.charAt(i) - 'a']--;
    }
    for (int count : counts) {
        if (count != 0) return false;       // counts must balance to 0
    }
    return true;
}

System.out.println(isAnagram("anagram", "nagaram")); // true
System.out.println(isAnagram("rat", "car"));         // false

// Time Complexity: O(n) - Iterates once from 0 to s.length() - 1 to increment and decrement frequencies in counts, followed by a fixed 26-slot zero check.
// Space Complexity: O(1) - Allocates a fixed-size int[26] frequency array regardless of string length n.
```

**Q4**

*Find the index of the first character in a string that does not repeat anywhere else in it. Return `-1` if every character repeats. `"leetcode"` → `0` (the `l`); `"loveleetcode"` → `2` (the `v`).*

#### 1. First unique character by counting
Count every character in one pass, then walk the string again in order and return the first character whose count is exactly `1`. The counting pass makes each lookup `O(1)` instead of rescanning the remainder for every candidate, running in `O(n)` time and `O(1)` space for a fixed alphabet (`O(k)` for `k` distinct characters).


```python
from collections import Counter

def first_uniq_char(s):
    """O(n) time, O(1) space (fixed alphabet). Two linear passes, never nested."""
    counts = Counter(s)                 # how many times each letter appears
    for i, ch in enumerate(s):
        if counts[ch] == 1:
            return i                    # first character seen only once
    return -1

print(first_uniq_char("leetcode"))       # 0
print(first_uniq_char("loveleetcode"))   # 2

# Time Complexity: O(n) - Makes two sequential O(n) passes over s: Counter(s) tallies character frequencies, and enumerate(s) finds the first index with count 1.
# Space Complexity: O(1) fixed alphabet (O(k) for k distinct chars) - Counter(s) stores at most 26 entries for a fixed lowercase alphabet (O(1)), or O(k) <= O(n) entries for k distinct characters.
```

```javascript
function firstUniqChar(s) {              // O(n) time, O(1) space (fixed alphabet)
  const counts = new Map();
  for (const ch of s) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  for (let i = 0; i < s.length; i++) {
    if (counts.get(s[i]) === 1) return i;   // first character seen only once
  }
  return -1;
}

console.log(firstUniqChar("leetcode"));       // 0
console.log(firstUniqChar("loveleetcode"));   // 2

// Time Complexity: O(n) - Performs one O(n) pass to populate the counts Map and a second O(n) pass probing counts.get(s[i]) === 1 in O(1) average time.
// Space Complexity: O(1) fixed alphabet (O(k) for k distinct chars) - The counts Map stores one entry per unique character: at most 26 entries for lowercase ASCII (O(1)) or O(k) <= O(n) for general strings.
```

```java
public static int firstUniqChar(String s) { // O(n) time, O(1) space (26 letters)
    int[] counts = new int[26];
    for (int i = 0; i < s.length(); i++) {
        counts[s.charAt(i) - 'a']++;
    }
    for (int i = 0; i < s.length(); i++) {
        if (counts[s.charAt(i) - 'a'] == 1) {
            return i;                       // first character seen only once
        }
    }
    return -1;
}

System.out.println(firstUniqChar("leetcode"));     // 0
System.out.println(firstUniqChar("loveleetcode")); // 2

// Time Complexity: O(n) - Runs two separate linear loops of length n over s: the first fills counts[26] and the second returns the earliest index with count 1.
// Space Complexity: O(1) - Uses a fixed 26-element int[] counts array whose size does not grow with s.length().
```

<a id="4-linked-lists"></a>

## 4. Linked Lists

- **Access / search** `O(n)`
- **Insert / delete at head (or after known node)** `O(1)`
- **Space** `O(n)`

Linked lists fix the array's shifting problem by giving up contiguity. Data is scattered anywhere in memory. Each **node** holds two things: the value, and a **pointer** — the address of the next node.

> **Analogy** 🗺️
>
> **Picture it — a treasure hunt**
>
> You start with one clue. It says "under the mango tree". At the mango tree is a note pointing to "the old well". You follow the chain of addresses to the treasure. You cannot skip to clue seven — you have to walk the chain.

> **Interactive animation:** `linked-list` — rendered by the page script in the HTML version.

- **Strength — cheap insertion** — To splice a node in between two others you just rewrite two pointers. Nothing else in memory moves.
- **Weakness — no jumping** — To reach the 100th item you start at the first and follow 99 pointers. There is no index arithmetic.

<a id="the-three-flavours"></a>

#### The three flavours

1. **Singly linked** — a one-way street; nodes point forward only.
2. **Doubly linked** — a two-way street; each node points forward *and* back. Costs an extra pointer, buys backward iteration and `O(1)` deletion given just the node.
3. **Circular** — the last node points back to the first, forming a loop. Think *repeat mode* in a music player, or a round-robin scheduler.

**Q1**

*How do you construct and traverse a singly linked list?*

#### 1. Defining a node and walking the chain
Define a self-referential node holding a value and a reference pointer, wire consecutive nodes together into a chain, and walk from head to tail using a temporary pointer until reaching null in `O(n)` time and `O(1)` auxiliary space (`O(n)` space for the `n` nodes).


```python
class Node:
    def __init__(self, value, nxt=None):
        self.value = value
        self.next = nxt

# Chain three nodes: 10 -> 20 -> 30 -> None
head = Node(10, Node(20, Node(30)))

def walk(head):
    while head:                 # the treasure hunt, one clue at a time
        print(head.value)
        head = head.next

# Time Complexity: O(n) - walk(head) follows head = head.next once per node until reaching None, visiting all n nodes in linear time (O(1) per Node construction).
# Space Complexity: O(1) auxiliary (O(n) for n list nodes) - walk(head) uses only a single local pointer reference with O(1) auxiliary memory, while the linked list itself stores O(n) Node objects.
```

```javascript
class Node {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}

// 10 -> 20 -> 30 -> null
const head = new Node(10, new Node(20, new Node(30)));

function walk(node) {
  while (node) {                // follow the chain of clues
    console.log(node.value);
    node = node.next;
  }
}

// Time Complexity: O(n) - walk(node) advances node = node.next through each link until null, visiting all n nodes once (O(1) per Node instantiation).
// Space Complexity: O(1) auxiliary (O(n) for n list nodes) - walk(node) traverses iteratively with a single pointer variable in O(1) extra space, while an n-node chain occupies O(n) heap memory.
```

```java
static class Node {
    int value;
    Node next;
    Node(int value) { this.value = value; }
    Node(int value, Node next) { this.value = value; this.next = next; }
}

// Chain three nodes: 10 -> 20 -> 30 -> null
Node head = new Node(10, new Node(20, new Node(30)));

public static void walk(Node head) {
    while (head != null) {                  // the treasure hunt, one clue at a time
        System.out.println(head.value);
        head = head.next;
    }
}

// Time Complexity: O(n) - walk(head) steps head = head.next in a while-loop until null, visiting every node in the n-node list once.
// Space Complexity: O(1) auxiliary (O(n) for n list nodes) - walk(head) mutates only its local head reference in O(1) auxiliary space, with O(n) space required to hold n Node instances.
```

**Q2**

*How do you reverse a singly linked list in place?*

#### 1. Reversing a list in place
Reversing a list is the single most asked linked-list question. Given the head of a list, flip every node's next pointer backwards in `O(n)` time and `O(1)` memory using three pointers (`prev`, `curr`, and `next`) so you don't lose the remaining chain during reassignment.


```python
def reverse(head):
    """The classic interview question. O(n) time, O(1) space."""
    prev = None
    while head:
        nxt = head.next         # remember where we were going
        head.next = prev        # flip this link backwards
        prev, head = head, nxt  # step both pointers forward
    return prev                 # the old tail is the new head

# Time Complexity: O(n) - The while-loop visits each of the n nodes exactly once, flipping head.next to prev in O(1) pointer operations per node.
# Space Complexity: O(1) - Rewires links iteratively in place using only three node references (prev, head, and nxt) and no recursion stack.
```

```javascript
function reverse(head) {        // O(n) time, O(1) space
  let prev = null;
  let cur = head;
  while (cur) {
    const next = cur.next;      // remember the rest
    cur.next = prev;            // flip the link
    prev = cur;
    cur = next;
  }
  return prev;                  // old tail becomes the new head
}

// Time Complexity: O(n) - Advances cur across all n nodes once, reversing cur.next to prev with O(1) pointer assignments per iteration.
// Space Complexity: O(1) - Reverses the list in place using only three pointer variables (prev, cur, and next).
```

```java
static class Node {
    int value;
    Node next;
    Node(int value) { this.value = value; }
    Node(int value, Node next) { this.value = value; this.next = next; }
}

public static Node reverse(Node head) {     // O(n) time, O(1) space
    Node prev = null;
    Node curr = head;
    while (curr != null) {
        Node next = curr.next;              // remember where we were going
        curr.next = prev;                   // flip this link backwards
        prev = curr;                        // step both pointers forward
        curr = next;
    }
    return prev;                            // the old tail is the new head
}

// Time Complexity: O(n) - Iterates through all n nodes once in a while-loop, redirecting curr.next to prev in O(1) time per node.
// Space Complexity: O(1) - Uses only three Node references (prev, curr, and next) to reverse links in place without recursion.
```

**Q3**

*Merge two already-sorted linked lists into one sorted list by splicing their existing nodes together — no new nodes are created.*

#### 1. Merge two sorted lists
Use a dummy head so the first real node needs no special case. Repeatedly compare the two current nodes and attach whichever is smaller, advancing only that list's pointer. When one list runs out, attach the remainder of the other whole — it is already sorted, giving `O(n + m)` time and `O(1)` auxiliary space.


```python
class Node:
    def __init__(self, value, nxt=None):
        self.value = value
        self.next = nxt

def merge_two_lists(a, b):
    """O(n + m) time, O(1) space. Reuses existing nodes, no new list is built."""
    dummy = tail = Node(0)              # placeholder so head needs no special case
    while a and b:
        if a.value <= b.value:
            tail.next, a = a, a.next
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b                  # one list is empty; the rest is already sorted
    return dummy.next

a = Node(1, Node(3, Node(5)))
b = Node(2, Node(4, Node(6)))
result = merge_two_lists(a, b)
out = []
while result:
    out.append(result.value); result = result.next
print(out)                              # [1, 2, 3, 4, 5, 6]

# Time Complexity: O(n + m) - Each iteration of while a and b advances either a or b by one node, performing at most n + m comparisons before attaching the remaining tail in O(1).
# Space Complexity: O(1) - merge_two_lists allocates only one sentinel Node(0) (dummy) and tail pointer to splice existing nodes in place (excluding the demo's out print list).
```

```javascript
class Node {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}

function mergeTwoLists(a, b) {          // O(n + m) time, O(1) space
  const dummy = new Node(0);
  let tail = dummy;
  while (a && b) {
    if (a.value <= b.value) { tail.next = a; a = a.next; }
    else { tail.next = b; b = b.next; }
    tail = tail.next;
  }
  tail.next = a || b;                   // whichever list remains is already sorted
  return dummy.next;
}

const a = new Node(1, new Node(3, new Node(5)));
const b = new Node(2, new Node(4, new Node(6)));
let node = mergeTwoLists(a, b);
const out = [];
while (node) { out.push(node.value); node = node.next; }
console.log(out);                       // [1, 2, 3, 4, 5, 6]

// Time Complexity: O(n + m) - Advances pointer a or b on every loop step across the two lists of lengths n and m, splicing the leftover sorted remainder in O(1).
// Space Complexity: O(1) - mergeTwoLists uses only one dummy Node(0) and a tail reference to relink existing nodes in place (excluding the demo out array used for logging).
```

```java
static class Node {
    int value;
    Node next;
    Node(int value) { this.value = value; }
    Node(int value, Node next) { this.value = value; this.next = next; }
}

public static Node mergeTwoLists(Node a, Node b) { // O(n + m) time, O(1) space
    Node dummy = new Node(0);               // placeholder so head needs no special case
    Node tail = dummy;
    while (a != null && b != null) {
        if (a.value <= b.value) {
            tail.next = a;
            a = a.next;
        } else {
            tail.next = b;
            b = b.next;
        }
        tail = tail.next;
    }
    tail.next = (a != null) ? a : b;        // the rest is already sorted
    return dummy.next;
}

Node a = new Node(1, new Node(3, new Node(5)));
Node b = new Node(2, new Node(4, new Node(6)));
Node result = mergeTwoLists(a, b);
List<Integer> out = new ArrayList<>();
while (result != null) {
    out.add(result.value);
    result = result.next;
}
System.out.println(out);                    // [1, 2, 3, 4, 5, 6]

// Time Complexity: O(n + m) - Steps through lists a (length n) and b (length m) in a single while-loop, advancing one list pointer per comparison and linking the remaining tail in O(1).
// Space Complexity: O(1) - mergeTwoLists allocates only a single dummy Node(0) and tail pointer to rewire existing nodes (excluding the demo ArrayList used to print).
```

**Q4**

*Given the head of a linked list, determine whether it contains a cycle — some node's `next` pointer loops back to an earlier node instead of eventually reaching `None`.*

#### 1. Detect a cycle with two pointers
Use Floyd's tortoise and hare: a slow pointer moves one node at a time, a fast pointer moves two. If there is no cycle the fast pointer reaches the end first; if there is one, the fast pointer eventually laps the slow pointer and they meet in `O(n)` time and `O(1)` space — no `O(n)` visited set needed.


```python
class Node:
    def __init__(self, value, nxt=None):
        self.value = value
        self.next = nxt

def has_cycle(head):
    """O(n) time, O(1) space. A fast pointer that loops must eventually lap the slow one."""
    slow = fast = head
    while fast and fast.next:
        slow = slow.next            # one step
        fast = fast.next.next       # two steps
        if slow is fast:
            return True             # the hare lapped the tortoise
    return False                    # fast reached the end - no loop

# 1 -> 2 -> 3 -> back to 2 (a cycle)
n2 = Node(2); n3 = Node(3, n2)
head = Node(1, n2); n2.next = n3
print(has_cycle(head))              # True

# Time Complexity: O(n) - Without a cycle, fast reaches None in ceil(n/2) steps; with a cycle, fast closes the gap to slow by 1 node per step and meets within at most n total iterations.
# Space Complexity: O(1) - Maintains only two node references (slow and fast) instead of an O(n) visited set.
```

```javascript
class Node {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}

function hasCycle(head) {           // O(n) time, O(1) space
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;               // one step
    fast = fast.next.next;          // two steps
    if (slow === fast) return true; // the hare lapped the tortoise
  }
  return false;                     // fast reached the end - no loop
}

const n2 = new Node(2);
const n3 = new Node(3, n2);
const head = new Node(1, n2);
n2.next = n3;                       // 1 -> 2 -> 3 -> back to 2
console.log(hasCycle(head));        // true

// Time Complexity: O(n) - fast advances two links per step and either hits null in O(n) steps or laps slow inside any cycle within at most n steps after slow enters the loop.
// Space Complexity: O(1) - Uses only two pointer variables (slow and fast) with zero auxiliary hash set allocations.
```

```java
static class Node {
    int value;
    Node next;
    Node(int value) { this.value = value; }
    Node(int value, Node next) { this.value = value; this.next = next; }
}

public static boolean hasCycle(Node head) { // O(n) time, O(1) space
    Node slow = head;
    Node fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;                   // one step
        fast = fast.next.next;              // two steps
        if (slow == fast) {
            return true;                    // the hare lapped the tortoise
        }
    }
    return false;                           // fast reached the end - no loop
}

Node n2 = new Node(2);
Node n3 = new Node(3, n2);
Node head = new Node(1, n2);
n2.next = n3;                               // 1 -> 2 -> 3 -> back to 2
System.out.println(hasCycle(head));         // true

// Time Complexity: O(n) - Floyd's slow and fast pointers terminate at null in n/2 steps on an acyclic list or collide within one cycle traversal (<= n steps total) when cyclic.
// Space Complexity: O(1) - Tracks only two Node references (slow and fast) in constant auxiliary memory.
```

<a id="5-stacks"></a>

## 5. Stacks

- **Push / pop / peek** `O(1)`
- **Search** `O(n)`
- **Space** `O(n)`
- **Rule** LIFO — last in, first out

A stack only lets you add or remove at **one end**, called the top. **Push** puts something on; **pop** takes the top one off.

> **Analogy** 🍽️
>
> **Picture it — a pile of plates**
>
> You stack washed plates one on top of another. The last plate you put down is the first one you pick up. Try to pull one from the bottom and the whole pile comes down.

That restriction sounds limiting until you notice it is the exact shape of **nesting**: the most recently opened thing must be the first one closed. Brackets, HTML tags, function calls and undo history are all nesting problems — which is why stacks are everywhere.

1. The browser **Back** button.
2. **Undo** (Ctrl+Z) in any editor.
3. The computer's own **call stack** — one frame per active function call.
4. Depth-first search, and checking balanced brackets.

**Q1**

*How do you determine if brackets and parentheses are balanced?*

#### 1. Balanced brackets — the classic stack problem
Given a string containing brackets like `()[]{}`, verify that every opening bracket has an identically matching closing bracket in the proper nesting order by pushing opening tokens onto a stack and popping to validate pairs upon encountering closing tokens in `O(n)` time and `O(n)` worst-case space.


```python
def is_balanced(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []

    for ch in s:
        if ch in "([{":
            stack.append(ch)            # remember what must be closed
        elif ch in pairs:
            # It must close the MOST RECENT opener - that is the LIFO rule.
            if not stack or stack.pop() != pairs[ch]:
                return False

    return not stack                    # nothing may be left open

print(is_balanced("{[()]}"))    # True
print(is_balanced("{[(])}"))    # False - right count, wrong nesting

# Time Complexity: O(n) - Iterates over all n characters of s once, doing O(1) bracket matching, list append(), and pop() operations per character.
# Space Complexity: O(n) - The stack list can hold up to n opening brackets in the worst case (e.g. all openers), alongside a constant 3-entry pairs dict.
```

```javascript
function isBalanced(s) {
  const pairs = { ")": "(", "]": "[", "}": "{" };
  const stack = [];

  for (const ch of s) {
    if (ch === "(" || ch === "[" || ch === "{") {
      stack.push(ch);                   // remember what must close
    } else if (ch in pairs) {
      if (stack.pop() !== pairs[ch]) return false;   // wrong opener
    }
  }
  return stack.length === 0;            // nothing left open
}

console.log(isBalanced("{[()]}"));      // true
console.log(isBalanced("{[(])}"));      // false

// Time Complexity: O(n) - Scans s once with a for-of loop, performing O(1) stack.push(), stack.pop(), and pairs lookup per character.
// Space Complexity: O(n) - The stack array grows up to O(n) when s consists entirely of opening brackets, plus a fixed 3-key pairs object.
```

```java
public static boolean isBalanced(String s) {
    Map<Character, Character> pairs = Map.of(')', '(', ']', '[', '}', '{');
    Deque<Character> stack = new ArrayDeque<>();

    for (char ch : s.toCharArray()) {
        if (ch == '(' || ch == '[' || ch == '{') {
            stack.push(ch);                 // remember what must be closed
        } else if (pairs.containsKey(ch)) {
            // Must close the MOST RECENT opener - that is the LIFO rule
            if (stack.isEmpty() || stack.pop() != pairs.get(ch)) {
                return false;
            }
        }
    }
    return stack.isEmpty();                 // nothing may be left open
}

System.out.println(isBalanced("{[()]}"));   // true
System.out.println(isBalanced("{[(])}"));   // false - right count, wrong nesting

// Time Complexity: O(n) - Converts s to a char array in O(n) and processes each character once with O(1) ArrayDeque push/pop and Map.of lookups.
// Space Complexity: O(n) - Allocates O(n) space for s.toCharArray() and up to n boxed Characters in the ArrayDeque stack (plus a fixed 3-entry pairs map).
```

**Q2**

*You are keeping a running record of a baseball game from a list of operations: an integer is a new score, `"+"` records the sum of the previous two scores, `"D"` records double the previous score, and `"C"` invalidates and removes the previous score. Return the sum of the scores left on the record.*

#### 1. Baseball game score with a stack
A stack is the natural fit because every operation only ever looks at what was recorded most recently. Push new scores, and for `+`/`D`/`C` peek or pop the top one or two entries instead of scanning the whole history — `O(n)` time across `n` operations and `O(n)` space for the score stack.


```python
def cal_points(ops):
    """O(n) time, O(n) space. The stack IS the record - only the top matters."""
    record = []
    for op in ops:
        if op == "+":
            record.append(record[-1] + record[-2])
        elif op == "D":
            record.append(2 * record[-1])
        elif op == "C":
            record.pop()                # the last score never happened
        else:
            record.append(int(op))
    return sum(record)

print(cal_points(["5", "2", "C", "D", "+"]))   # 30

# Time Complexity: O(n) - Processes each of the n operations in O(1) amortised stack append/pop time, followed by a single O(n) sum(record) pass.
# Space Complexity: O(n) - The record stack stores up to n integer scores when no 'C' cancellations occur.
```

```javascript
function calPoints(ops) {               // O(n) time, O(n) space
  const record = [];
  for (const op of ops) {
    if (op === "+") record.push(record.at(-1) + record.at(-2));
    else if (op === "D") record.push(2 * record.at(-1));
    else if (op === "C") record.pop();   // the last score never happened
    else record.push(Number(op));
  }
  return record.reduce((sum, x) => sum + x, 0);
}

console.log(calPoints(["5", "2", "C", "D", "+"]));   // 30

// Time Complexity: O(n) - Applies each of the n operations in O(1) via record.push(), pop(), and at(), then totals remaining scores in O(n) with reduce().
// Space Complexity: O(n) - The record array stores up to n numeric scores across the operation sequence.
```

```java
public static int calPoints(String[] ops) { // O(n) time, O(n) space
    Deque<Integer> record = new ArrayDeque<>();
    for (String op : ops) {
        switch (op) {
            case "+" -> {
                int top = record.pop();
                int newTop = top + record.peek();
                record.push(top);
                record.push(newTop);
            }
            case "D" -> record.push(2 * record.peek());
            case "C" -> record.pop();       // the last score never happened
            default -> record.push(Integer.parseInt(op));
        }
    }
    int total = 0;
    for (int score : record) total += score;
    return total;
}

System.out.println(calPoints(new String[]{"5", "2", "C", "D", "+"})); // 30

// Time Complexity: O(n) - Handles each of the n operations in O(1) using ArrayDeque push/pop/peek, then sums at most n remaining scores in O(n).
// Space Complexity: O(n) - The ArrayDeque<Integer> record holds up to n boxed scores in the worst case.
```

**Q3**

*Repeatedly remove any two adjacent, identical letters from a string until none remain, then return the result. `"abbaca"` becomes `"ca"`.*

#### 1. Cancel adjacent duplicates with a stack
Scan left to right, pushing each character onto a stack. If it matches the character already on top, that is an adjacent duplicate pair, so pop instead of pushing — removing a pair can expose a new pair right behind it, which the stack handles for free in `O(n)` time and `O(n)` space.


```python
def remove_duplicates(s):
    """O(n) time, O(n) space. Popping a match can expose a new match behind it."""
    stack = []
    for ch in s:
        if stack and stack[-1] == ch:
            stack.pop()              # cancels the adjacent duplicate pair
        else:
            stack.append(ch)
    return "".join(stack)

print(remove_duplicates("abbaca"))   # 'ca'

# Time Complexity: O(n) - Each of the n characters is pushed onto and popped from stack at most once, followed by an O(n) ''.join(stack) build.
# Space Complexity: O(n) - The stack list (and returned joined string) holds up to n characters when no adjacent duplicates cancel.
```

```javascript
function removeDuplicates(s) {       // O(n) time, O(n) space
  const stack = [];
  for (const ch of s) {
    if (stack.length && stack.at(-1) === ch) stack.pop();  // cancels the pair
    else stack.push(ch);
  }
  return stack.join("");
}

console.log(removeDuplicates("abbaca"));   // 'ca'

// Time Complexity: O(n) - Visits all n characters once with O(1) stack.at(-1), push(), and pop() calls, then builds the final string in O(n) via stack.join('').
// Space Complexity: O(n) - The stack array and resulting string store up to n characters when no adjacent pairs match.
```

```java
public static String removeDuplicates(String s) { // O(n) time, O(n) space
    StringBuilder stack = new StringBuilder();
    for (char ch : s.toCharArray()) {
        int len = stack.length();
        if (len > 0 && stack.charAt(len - 1) == ch) {
            stack.deleteCharAt(len - 1);    // cancels the adjacent duplicate pair
        } else {
            stack.append(ch);
        }
    }
    return stack.toString();
}

System.out.println(removeDuplicates("abbaca")); // "ca"

// Time Complexity: O(n) - Iterates over s.toCharArray() in O(n), using StringBuilder as a stack where append() and deleteCharAt(len - 1) at the end each run in O(1).
// Space Complexity: O(n) - Allocates O(n) characters for s.toCharArray() and up to n characters in the StringBuilder stack (and returned String).
```

<a id="6-queues"></a>

## 6. Queues

- **Enqueue / dequeue / peek** `O(1)`
- **Space** `O(n)`
- **Rule** FIFO — first in, first out

A queue is fairness. Data enters at the back (**enqueue**) and leaves from the front (**dequeue**).

> **Analogy** 🎟️
>
> **Picture it — a ticket counter**
>
> People queue for cinema tickets. The first to arrive is the first served. Nobody jumps the line, and new arrivals join at the back.

Both a stack and a queue accept the same items — only the *exit rule* differs. Watch them diverge from identical contents:

> **Interactive animation:** `stack-queue` — rendered by the page script in the HTML version.

<a id="queue-variants"></a>

#### The variants worth knowing

1. **Circular queue** — the end wraps around to the start, reusing the empty slots left behind at the front instead of growing forever.
2. **Double-ended queue (deque)** — add and remove at *both* ends. It subsumes both stack and queue.
3. **Priority queue** — items are served by importance, not arrival time. Think an **emergency room**: the heart-attack patient is seen before the mild headache who arrived an hour earlier. Usually built on a *heap* (below).

> **Warning**
>
> In JavaScript, never use `array.shift()` as a queue. It re-indexes the entire array, so it is `O(n)` and quietly turns an `O(V + E)` breadth-first search into `O(V²)`. Keep a head index instead, as in the code below.

**Q1**

*How do you implement an efficient queue in practice?*

#### 1. Queues, done right
Use Python's `collections.deque` or Java's `ArrayDeque` for `O(1)` appends and pops on both ends in `O(n)` space, and in JavaScript maintain a head-pointer offset over an array to avoid `O(n)` `shift()` re-indexing (noting uncompacted head-index arrays retain `O(m)` space across `m` enqueues).


```python
from collections import deque

q = deque()
q.append("a")       # enqueue at the back    O(1)
q.append("b")
q.popleft()         # dequeue from the front O(1)  -> 'a'

q.appendleft("z")   # deque powers: both ends are O(1)
q.pop()

# NEVER use list.pop(0) as a queue - it shifts every element, O(n).

# Time Complexity: O(1) per operation - collections.deque is a doubly linked list of blocks, so append(), popleft(), appendleft(), and pop() at either end each run in O(1) time.
# Space Complexity: O(n) - The deque occupies O(n) memory proportional to the n elements currently queued (O(1) auxiliary space per operation).
```

```javascript
// No built-in deque, and shift() is O(n). A head index fixes it:
class Queue {
  constructor() {
    this.items = [];
    this.head = 0;
  }

  enqueue(x) {
    this.items.push(x);                 // O(1) amortised
  }

  dequeue() {                           // O(1)
    if (this.head >= this.items.length) return undefined;
    return this.items[this.head++];     // move the pointer, not the data
  }

  get size() {
    return this.items.length - this.head;
  }
}

// Time Complexity: O(1) amortised enqueue, O(1) dequeue / size - enqueue() appends via items.push() in amortised O(1) time, while dequeue() advances this.head++ and size subtracts indices in worst-case O(1) without shifting.
// Space Complexity: O(m) across m total enqueues - this.items retains every pushed element because dequeue() only increments this.head without compacting consumed prefix slots, using O(m) space after m enqueues.
```

```java
// ArrayDeque implements both Queue (FIFO) and Deque (double-ended queue)
Deque<String> q = new ArrayDeque<>();

q.offerLast("a");       // enqueue at the back     O(1)
q.offerLast("b");
q.pollFirst();          // dequeue from the front  O(1) -> "a"

q.offerFirst("z");      // deque powers: both ends are O(1)
q.pollLast();

// NEVER use ArrayList.remove(0) as a queue - it shifts every element, O(n).

// Time Complexity: O(1) amortised per operation - ArrayDeque uses a circular resizable array, so offerLast(), pollFirst(), offerFirst(), and pollLast() at both ends run in amortised O(1) time.
// Space Complexity: O(n) - The backing circular buffer of ArrayDeque scales proportionally to the peak number of stored elements n (O(1) auxiliary per call).
```

<a id="priority-queue-heap"></a>

#### 2. The priority queue, up close

A **heap** is the usual implementation. It answers exactly one question fast — *what is the smallest item right now?* — and deliberately keeps everything else unsorted, which is why it is cheaper than a full tree. It needs no pointers at all: store the tree in a plain `O(n)`-space array where the children of index `i` live at `2i+1` and `2i+2`. Peeking at the top takes `O(1)`, pushing or popping sifts along the tree height in `O(log n)`, and building a heap bottom-up from `n` items takes `O(n)`.

> **Interactive animation:** `heap` — rendered by the page script in the HTML version.

**Using and building a heap**

```python
            import heapq

            # heapq turns any list into a MIN-heap in place.
            nums = [5, 1, 8, 3, 9, 2]
            heapq.heapify(nums)             # O(n), not O(n log n)
            heapq.heappush(nums, 0)         # O(log n)
            smallest = heapq.heappop(nums)  # O(log n) -> 0
            peek = nums[0]                  # O(1)

            # Top-k without sorting everything: O(n log k) time, O(k) space.
            def top_k(nums, k):
                heap = []
                for x in nums:
                    heapq.heappush(heap, x)
                    if len(heap) > k:
                        heapq.heappop(heap)     # evict the smallest; keep the k largest
                return sorted(heap, reverse=True)

            # For a MAX-heap, negate the values (heapq has no max variant).
            def max_heap_demo(values):
                heap = [-v for v in values]
                heapq.heapify(heap)
                return -heapq.heappop(heap)     # largest

            # Priority queues: push (priority, tiebreaker, payload) tuples so that
            # equal priorities never try to compare the payloads.
            import itertools
            counter = itertools.count()
            tasks = []
            heapq.heappush(tasks, (2, next(counter), "write tests"))
            heapq.heappush(tasks, (1, next(counter), "fix outage"))
            print(heapq.heappop(tasks)[2])      # 'fix outage'

            print(top_k([7, 2, 9, 4, 1, 8], 3)) # [9, 8, 7]
            print(heapq.nlargest(3, [7, 2, 9])) # [9, 7, 2] - built in

# Time Complexity: O(1) peek, O(log n) push/pop, O(n) heapify/max_heap_demo, O(n log k) top_k - heapify() sifts down in O(n), heappush/heappop take O(log n), nums[0] peek is O(1), max_heap_demo negates and heapifies in O(n), and top_k maintains a size-k heap across n items in O(n log k) plus O(k log k) final sort.
# Space Complexity: O(1) auxiliary heapify, O(n) heap storage / max_heap_demo, O(k) top_k - heapq.heapify mutates nums in place in O(1) extra space, max_heap_demo allocates an O(n) negated list, and top_k / nlargest keep at most k + 1 elements in O(k) space.
```

```javascript
            // JavaScript has no heap, so here is a complete one. Pass a comparator to
            // get a max-heap or to order objects by any field.
            class Heap {
              constructor(compare = (a, b) => a - b, items = []) {
                this.compare = compare;
                this.data = items;
                // Heapify bottom-up: O(n), not O(n log n).
                for (let i = (this.data.length >> 1) - 1; i >= 0; i--) this.#siftDown(i);
              }

              get size() {
                return this.data.length;
              }

              peek() {
                return this.data[0];              // O(1)
              }

              push(value) {                       // O(log n)
                this.data.push(value);
                this.#siftUp(this.data.length - 1);
              }

              pop() {                             // O(log n)
                if (this.data.length === 0) return undefined;
                const top = this.data[0];
                const last = this.data.pop();
                if (this.data.length) {
                  this.data[0] = last;
                  this.#siftDown(0);
                }
                return top;
              }

              #siftUp(i) {
                while (i > 0) {
                  const parent = (i - 1) >> 1;
                  if (this.compare(this.data[i], this.data[parent]) >= 0) break;
                  [this.data[i], this.data[parent]] = [this.data[parent], this.data[i]];
                  i = parent;
                }
              }

              #siftDown(i) {
                const n = this.data.length;
                while (true) {
                  let best = i;
                  const l = 2 * i + 1;
                  const r = 2 * i + 2;
                  if (l < n && this.compare(this.data[l], this.data[best]) < 0) best = l;
                  if (r < n && this.compare(this.data[r], this.data[best]) < 0) best = r;
                  if (best === i) return;
                  [this.data[i], this.data[best]] = [this.data[best], this.data[i]];
                  i = best;
                }
              }
            }

            const minHeap = new Heap();
            [5, 1, 8, 3].forEach((x) => minHeap.push(x));
            console.log(minHeap.pop());                     // 1

            const maxHeap = new Heap((a, b) => b - a);
            const tasks = new Heap((a, b) => a.priority - b.priority);
            tasks.push({ priority: 2, name: "write tests" });
            tasks.push({ priority: 1, name: "fix outage" });
            console.log(tasks.pop().name);                  // 'fix outage'

            function topK(nums, k) {                        // O(n log k)
              const heap = new Heap();
              for (const x of nums) {
                heap.push(x);
                if (heap.size > k) heap.pop();              // drop the smallest
              }
              return heap.data.sort((a, b) => b - a);
            }

            console.log(topK([7, 2, 9, 4, 1, 8], 3));       // [9, 8, 7]

// Time Complexity: O(1) peek, O(log n) push/pop, O(n) constructor heapify, O(n log k) topK - Bottom-up #siftDown in the Heap constructor runs in O(n), push/#siftUp and pop/#siftDown traverse tree height in O(log n), peek is O(1), and topK processes n items with a size-k heap plus k-item sort in O(n log k).
// Space Complexity: O(n) Heap storage (O(1) auxiliary per op), O(k) topK - Heap stores n elements in this.data with iterative O(1)-space #siftUp/#siftDown helpers, while topK bounds its internal Heap to at most k + 1 elements in O(k) space.
```

```java
// PriorityQueue is a MIN-heap by default: O(n) heapify from collection
PriorityQueue<Integer> nums = new PriorityQueue<>(List.of(5, 1, 8, 3, 9, 2));
nums.offer(0);                              // O(log n)
int smallest = nums.poll();                 // O(log n) -> 0
int peek = nums.peek();                     // O(1)

// Top-k without sorting everything: O(n log k) time, O(k) space.
public static List<Integer> topK(int[] nums, int k) {
    PriorityQueue<Integer> heap = new PriorityQueue<>(); // min-heap of size k
    for (int x : nums) {
        heap.offer(x);
        if (heap.size() > k) {
            heap.poll();                    // evict smallest; keep the k largest
        }
    }
    List<Integer> result = new ArrayList<>(heap);
    result.sort(Collections.reverseOrder());
    return result;
}

// For a MAX-heap, use Collections.reverseOrder()
PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());

// Priority queues with custom comparator / record
record Task(int priority, String name) {}

PriorityQueue<Task> tasks = new PriorityQueue<>(Comparator.comparingInt(Task::priority));
tasks.offer(new Task(2, "write tests"));
tasks.offer(new Task(1, "fix outage"));
System.out.println(tasks.poll().name());    // "fix outage"

System.out.println(topK(new int[]{7, 2, 9, 4, 1, 8}, 3)); // [9, 8, 7]

// Time Complexity: O(1) peek, O(log n) offer/poll, O(n) collection heapify, O(n log k) topK - Constructing PriorityQueue from a Collection heapifies in O(n), offer() and poll() sift in O(log n), peek() is O(1), and topK maintains a min-heap of size <= k + 1 across n elements plus an O(k log k) sort in O(n log k).
// Space Complexity: O(n) PriorityQueue storage, O(k) topK - A PriorityQueue of n elements uses O(n) backing array storage, while topK allocates a size-(k + 1) PriorityQueue and a size-k result ArrayList in O(k) space.
```

**Q2**

*Implement a FIFO queue using only two stacks. You may only use push, pop, peek and "is empty".*

#### 1. Queue from two stacks
Push incoming items directly onto an `in` stack. When dequeuing, pull from an `out` stack; if `out` is empty, transfer all elements from `in` to `out`, reversing their order to achieve FIFO. The trick is to refill `out` **only when it is empty**. Each element is moved between stacks at most once, so although a single `dequeue` may cost `O(n)`, the average over many calls is `O(1)` — amortised, using `O(n)` total space across the two stacks.


```python
class QueueFromStacks:
    def __init__(self):
        self.inbox = []             # newest items land here
        self.outbox = []            # reversed, so the oldest is on top

    def enqueue(self, x):
        self.inbox.append(x)        # always O(1)

    def _shift(self):
        # ONLY refill when outbox is empty, or the order breaks.
        if not self.outbox:
            while self.inbox:
                self.outbox.append(self.inbox.pop())   # reverse into outbox

    def dequeue(self):
        self._shift()
        return self.outbox.pop() if self.outbox else None

    def peek(self):
        self._shift()
        return self.outbox[-1] if self.outbox else None

q = QueueFromStacks()
q.enqueue(1); q.enqueue(2); q.enqueue(3)
print(q.dequeue(), q.dequeue(), q.dequeue())    # 1 2 3  - FIFO preserved

# Time Complexity: O(1) enqueue, O(1) amortised dequeue/peek (O(n) worst-case single call) - enqueue() appends to inbox in O(1), and _shift() pours inbox into outbox only when outbox is empty, so each element moves at most twice (push/pop inbox, push/pop outbox) for O(1) amortised time.
# Space Complexity: O(n) - Stores the n currently queued items split across the two lists inbox and outbox, using O(1) auxiliary space per operation.
```

```javascript
class QueueFromStacks {
  constructor() {
    this.inbox = [];                // newest items land here
    this.outbox = [];               // reversed, so the oldest is on top
  }

  enqueue(x) {
    this.inbox.push(x);             // always O(1)
  }

  #shift() {
    // ONLY refill when outbox is empty, or the ordering breaks.
    if (this.outbox.length === 0) {
      while (this.inbox.length) this.outbox.push(this.inbox.pop());
    }
  }

  dequeue() {
    this.#shift();
    return this.outbox.pop();
  }

  peek() {
    this.#shift();
    return this.outbox.at(-1);
  }
}

const q = new QueueFromStacks();
q.enqueue(1); q.enqueue(2); q.enqueue(3);
console.log(q.dequeue(), q.dequeue(), q.dequeue());   // 1 2 3

// Time Complexity: O(1) enqueue, O(1) amortised dequeue/peek (O(n) worst-case single call) - enqueue() pushes onto inbox in O(1), while #shift() transfers inbox to outbox only when outbox is empty, moving each element a constant number of times for O(1) amortised dequeue() and peek().
// Space Complexity: O(n) - Holds all n active queue elements across the inbox and outbox arrays with O(1) extra memory per call.
```

```java
static class QueueFromStacks {
    private final Deque<Integer> inbox = new ArrayDeque<>();  // newest items land here
    private final Deque<Integer> outbox = new ArrayDeque<>(); // reversed, oldest on top

    public void enqueue(int x) {
        inbox.push(x);                      // always O(1)
    }

    private void shift() {
        // ONLY refill when outbox is empty, or the order breaks.
        if (outbox.isEmpty()) {
            while (!inbox.isEmpty()) {
                outbox.push(inbox.pop());   // reverse into outbox
            }
        }
    }

    public Integer dequeue() {
        shift();
        return outbox.isEmpty() ? null : outbox.pop();
    }

    public Integer peek() {
        shift();
        return outbox.isEmpty() ? null : outbox.peek();
    }
}

QueueFromStacks q = new QueueFromStacks();
q.enqueue(1); q.enqueue(2); q.enqueue(3);
System.out.println(q.dequeue() + " " + q.dequeue() + " " + q.dequeue()); // 1 2 3 - FIFO preserved

// Time Complexity: O(1) enqueue, O(1) amortised dequeue/peek (O(n) worst-case single call) - enqueue() pushes onto inbox in O(1), and shift() transfers elements to outbox only when outbox is empty, bounding each item to two pushes and two pops for O(1) amortised dequeue() and peek().
// Space Complexity: O(n) - Maintains the n queued Integer elements partitioned across the inbox and outbox ArrayDeques.
```

**Q3**

*Implement a LIFO stack using only queue operations (enqueue, dequeue, peek at the front, is-empty).*

#### 1. Stack from one queue
Keep a single queue. After enqueuing a new element, rotate the queue by dequeuing and re-enqueuing every earlier element behind it — that puts the newest element back at the front, so the queue's own front always doubles as the stack's top. With a true `O(1)` queue, `push` costs `O(n)` while `pop` and `top` are `O(1)` in `O(n)` space (whereas using a plain JavaScript array's `O(n)` `shift()` degrades `push` to `O(n²)` and `pop` to `O(n)`).


```python
from collections import deque

class StackFromQueue:
    def __init__(self):
        self.q = deque()

    def push(self, x):
        """O(n): rotate the queue so the new item ends up at the front."""
        self.q.append(x)
        for _ in range(len(self.q) - 1):
            self.q.append(self.q.popleft())

    def pop(self):
        return self.q.popleft()         # O(1) - front is always the newest push

    def top(self):
        return self.q[0]                # O(1)

    def empty(self):
        return len(self.q) == 0

s = StackFromQueue()
s.push(1); s.push(2); s.push(3)
print(s.pop(), s.pop(), s.pop())        # 3 2 1  - LIFO preserved

# Time Complexity: O(n) push, O(1) pop / top / empty - push() rotates n - 1 existing items via O(1) deque.popleft() and append() calls in O(n), leaving the newest item at index 0 so pop(), top(), and empty() run in O(1).
# Space Complexity: O(n) - Stores all n stack elements inside a single collections.deque with O(1) auxiliary space during push rotations.
```

```javascript
class StackFromQueue {
  constructor() {
    this.q = [];
  }

  push(x) {                            // O(n^2) with array.shift() (O(n) with an O(1) queue)
    this.q.push(x);
    for (let i = 0; i < this.q.length - 1; i++) {
      this.q.push(this.q.shift());
    }
  }

  pop() {
    return this.q.shift();             // O(n) with array.shift() (O(1) with an O(1) queue)
  }

  top() {
    return this.q[0];                  // O(1)
  }

  get empty() {
    return this.q.length === 0;
  }
}

const s = new StackFromQueue();
s.push(1); s.push(2); s.push(3);
console.log(s.pop(), s.pop(), s.pop());   // 3 2 1

// Time Complexity: O(n^2) push, O(n) pop, O(1) top / empty (O(n) push, O(1) pop with O(1) queue) - Because this.q is a plain JS array, each shift() costs O(n): push() calls shift() n - 1 times for O(n^2) total and pop() calls shift() once in O(n), whereas a true O(1) queue yields O(n) push and O(1) pop.
// Space Complexity: O(n) - Stores the n stack elements in the single backing array this.q with O(1) extra variables during rotation.
```

```java
static class StackFromQueue {
    private final Queue<Integer> q = new ArrayDeque<>();

    public void push(int x) {
        // O(n): rotate the queue so the new item ends up at the front
        q.offer(x);
        for (int i = 0; i < q.size() - 1; i++) {
            q.offer(q.poll());
        }
    }

    public int pop() {
        return q.poll();                    // O(1) - front is always newest push
    }

    public int top() {
        return q.peek();                    // O(1)
    }

    public boolean empty() {
        return q.isEmpty();
    }
}

StackFromQueue s = new StackFromQueue();
s.push(1); s.push(2); s.push(3);
System.out.println(s.pop() + " " + s.pop() + " " + s.pop()); // 3 2 1 - LIFO preserved

// Time Complexity: O(n) push, O(1) pop / top / empty - push() enqueues x and rotates the previous n - 1 elements with O(1) ArrayDeque poll() and offer() calls in O(n), keeping the newest element at the front for O(1) pop(), top(), and empty().
// Space Complexity: O(n) - Holds all n stack elements inside a single ArrayDeque<Integer> with O(1) auxiliary space per operation.
```

**Q4**

*Implement a counter where each call `ping(t)` (with a strictly increasing timestamp `t` in milliseconds) returns how many calls, including this one, occurred in the trailing window `[t - 3000, t]`.*

#### 1. Recent request counter
Keep a queue of timestamps in arrival order. Every call appends the new timestamp, then pops any timestamps from the front that have fallen out of the trailing window. Because timestamps only increase, the front is always the oldest — each timestamp enters and leaves once for `O(1)` amortised time per `ping`, using `O(W)` space for the `W` active calls in the window (at most `3001` integer milliseconds when evicted via a real deque, or `O(N)` across `N` total calls in an uncompacted head-index array).


```python
from collections import deque

class RecentCounter:
    def __init__(self):
        self.times = deque()

    def ping(self, t):
        """Amortised O(1). Each timestamp enters and leaves the queue exactly once."""
        self.times.append(t)
        while self.times[0] < t - 3000:     # drop calls outside the trailing window
            self.times.popleft()
        return len(self.times)

counter = RecentCounter()
print(counter.ping(1), counter.ping(100), counter.ping(3001), counter.ping(3002))
# 1 2 3 3

# Time Complexity: O(1) amortised per ping (O(W) worst-case single call) - Each timestamp is appended once and popped via deque.popleft() at most once across all calls, giving O(1) amortised time per ping (at most W <= 3001 pops in one call for strictly increasing integer t).
# Space Complexity: O(W) (O(1) bounded at <= 3001 integer ms timestamps) - self.times evicts expired entries from the front and holds only the W timestamps inside [t - 3000, t] (at most 3001 integers when t is strictly increasing).
```

```javascript
class RecentCounter {
  constructor() {
    this.times = [];
    this.head = 0;                     // head index avoids O(n) shift()
  }

  ping(t) {                            // amortised O(1)
    this.times.push(t);
    while (this.times[this.head] < t - 3000) this.head++;  // drop the stale front
    return this.times.length - this.head;
  }
}

const counter = new RecentCounter();
console.log(counter.ping(1), counter.ping(100), counter.ping(3001), counter.ping(3002));
// 1 2 3 3

// Time Complexity: O(1) amortised per ping (O(W) worst-case single call) - this.times.push(t) is amortised O(1) and this.head advances past each timestamp at most once across all ping() calls, avoiding O(n) array.shift().
// Space Complexity: O(N) across N total ping calls - Because advancing this.head leaves expired timestamps in this.times without compacting the array, memory grows linearly with total calls N rather than window size W.
```

```java
static class RecentCounter {
    private final Queue<Integer> times = new ArrayDeque<>();

    public int ping(int t) {
        // Amortised O(1). Each timestamp enters and leaves queue exactly once.
        times.offer(t);
        while (!times.isEmpty() && times.peek() < t - 3000) {
            times.poll();                   // drop calls outside the trailing window
        }
        return times.size();
    }
}

RecentCounter counter = new RecentCounter();
System.out.println(counter.ping(1) + " " + counter.ping(100) + " " +
                   counter.ping(3001) + " " + counter.ping(3002)); // 1 2 3 3

// Time Complexity: O(1) amortised per ping (O(W) worst-case single call) - Each timestamp is offered once and polled at most once from the ArrayDeque, giving O(1) amortised time per ping (at most W <= 3001 polls in a single call).
// Space Complexity: O(W) (O(1) bounded at <= 3001 integer ms timestamps) - ArrayDeque reuses circular buffer slots as expired timestamps are polled, growing only to the peak window count W inside [t - 3000, t] (at most 3001 integers).
```

---

<a id="unit-3"></a>

## Unit 3 — High-Speed & Relational Structures

Past simple lines: structures for near-instant lookup, hierarchies, and networks.

<a id="7-hash-tables-and-sets"></a>

## 7. Hash Tables & Sets

- **Insert / lookup / delete** `O(1)` average
- **Worst case** `O(n)`
- **Space** `O(n)`
- **No ordering**

A hash table is an array you index with something other than a number. It stores **key-value pairs**, and a **hash function** is the machine that turns a key into a slot number.

> **Analogy** 📱
>
> **Picture it — your phone's contacts**
>
> You do not scroll through 1,000 names. You type "Alice" and the phone computes exactly where that record lives and shows it instantly. The name goes in, a drawer number comes out.

> **Interactive animation:** `hash-table` — rendered by the page script in the HTML version.

Two different keys can land in the same drawer — a **collision**. The usual fix is **chaining**: each bucket holds a little list, and lookups compare keys inside it. As long as the table stays mostly empty the chains stay tiny and lookups stay `O(1)` on average.

A **set** is the same machinery with the values thrown away — it stores only unique keys and silently swallows duplicates. Think a **VIP guest list** where a name cannot appear twice.

> **Interview**
>
> The single highest-value habit in this whole course: whenever you catch yourself writing a nested loop to ask *"have I seen this before?"* or *"does the matching item exist?"*, a hash set turns `O(n²)` into `O(n)`. That one substitution solves a startling share of interview problems.

**Q1**

*How do you eliminate nested loops using a hash table?*

#### 1. The O(n²) → O(n) rewrite
Solve the classic Two Sum problem — finding two numbers in an unsorted array that add up to a target sum — by querying an auxiliary hash map for the required complement (`target - x`) in average `O(1)` time instead of scanning the remainder with an inner loop. This trades `O(n)` auxiliary space (storing seen values and indices) to reduce runtime from `O(n²)` to `O(n)` average time.


```python
# Dictionaries and sets
ages = {"ada": 36, "alan": 41}
ages["grace"] = 45          # O(1) insert
ages.get("linus", 0)        # 0 - no KeyError
"ada" in ages               # O(1) membership

seen = {1, 2, 3}            # a set: unique keys only
seen.add(3)                 # still {1, 2, 3}

def two_sum(nums, target):
    """Find two numbers adding to target. O(n) average time, O(n) space."""
    seen = {}                       # value -> index
    for i, x in enumerate(nums):
        if target - x in seen:      # is my partner already here?
            return seen[target - x], i
        seen[x] = i
    return None

print(two_sum([2, 7, 11, 15], 9))   # (0, 1)

# Time Complexity: O(1) average dict/set ops; O(n) average for two_sum - Single dict/set insert, get, and 'in' lookups take O(1) average time (O(n) worst-case collisions), while two_sum enumerates nums once with O(1) average complement lookups in seen for O(n) average time.
# Space Complexity: O(n) - The demo ages dict and seen set hold fixed literals in O(1) space, while two_sum stores up to n value-to-index pairs in its seen dictionary.
```

```javascript
// Map is the right default - any key type, keeps insertion order.
const ages = new Map([["ada", 36], ["alan", 41]]);
ages.set("grace", 45);      // O(1)
ages.get("linus") ?? 0;     // 0
ages.has("ada");            // O(1)

const seen = new Set([1, 2, 3]);
seen.add(3);                // still {1, 2, 3}

function twoSum(nums, target) {     // O(n) average time, O(n) space
  const index = new Map();          // value -> index
  for (let i = 0; i < nums.length; i++) {
    if (index.has(target - nums[i])) return [index.get(target - nums[i]), i];
    index.set(nums[i], i);
  }
  return null;
}

console.log(twoSum([2, 7, 11, 15], 9));   // [0, 1]

// Time Complexity: O(1) average Map/Set ops; O(n) average for twoSum - Individual Map.set/get/has and Set.add calls run in O(1) average time, while twoSum scans nums.length elements once doing O(1) average index.has/get/set operations per element for O(n) average time.
// Space Complexity: O(n) - The demo ages Map and seen Set hold a constant number of entries, while twoSum allocates the index Map storing up to n value-to-index pairs.
```

```java
// HashMap and HashSet
Map<String, Integer> ages = new HashMap<>(Map.of("ada", 36, "alan", 41));
ages.put("grace", 45);                      // O(1) insert
ages.getOrDefault("linus", 0);              // 0 - no exception
ages.containsKey("ada");                    // O(1) membership

Set<Integer> seen = new HashSet<>(Set.of(1, 2, 3));
seen.add(3);                                // still [1, 2, 3]

public static int[] twoSum(int[] nums, int target) {
    // Find two numbers adding to target. O(n) average time, O(n) space.
    Map<Integer, Integer> seenMap = new HashMap<>(); // value -> index
    for (int i = 0; i < nums.length; i++) {
        int complement = target - nums[i];
        if (seenMap.containsKey(complement)) {       // is partner already here?
            return new int[]{seenMap.get(complement), i};
        }
        seenMap.put(nums[i], i);
    }
    return new int[0];
}

System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9))); // [0, 1]

// Time Complexity: O(1) average HashMap/HashSet ops; O(n) average for twoSum - Single HashMap put/getOrDefault/containsKey and HashSet add calls take O(1) average time, while twoSum loops through nums once performing O(1) average complement lookups in seenMap for O(n) average time.
// Space Complexity: O(n) - The demo ages HashMap and seen HashSet hold constant-size data, while twoSum stores up to n boxed Integer key-value entries in seenMap.
```

**Q2**

*Given two strings `ransom_note` and `magazine`, decide whether the note can be built from the magazine's letters, using each magazine letter at most once. `"aa"` from `"aab"` works; `"aa"` from `"ab"` does not.*

#### 1. Ransom note with a letter count
Searching the magazine for every letter of the note is `O(n·m)`. Use the key-value side of a hash table instead: count every magazine letter once into a dictionary, then walk the note and spend one copy per letter. The moment a needed letter's remaining count is already zero, the note is impossible. One pass over each string takes `O(n + m)` time and `O(1)` auxiliary space for a fixed 26-letter alphabet (or `O(k)` for `k` distinct characters).


```python
from collections import Counter

def can_construct(ransom_note, magazine):
    """O(n + m) time, O(1) space (fixed alphabet; O(k) distinct chars)."""
    supply = Counter(magazine)          # letter -> copies still available
    for ch in ransom_note:
        if supply[ch] == 0:
            return False                # ran out of this letter
        supply[ch] -= 1
    return True

print(can_construct("aa", "aab"))   # True
print(can_construct("aa", "ab"))    # False

# Time Complexity: O(n + m) - Counter(magazine) scans all m characters of magazine once, and the loop iterates through up to n characters of ransom_note doing O(1) average count checks and decrements in supply.
# Space Complexity: O(1) for fixed alphabet (O(k) for k distinct chars) - The supply Counter stores one entry per distinct character in magazine, using at most 26 entries (O(1)) for lowercase English letters or O(k) where k <= m in general.
```

```javascript
function canConstruct(ransomNote, magazine) {  // O(n + m) time, O(1) space (fixed alphabet)
  const supply = new Map();                    // letter -> copies still available
  for (const ch of magazine) supply.set(ch, (supply.get(ch) ?? 0) + 1);
  for (const ch of ransomNote) {
    if (!supply.get(ch)) return false;         // ran out of this letter
    supply.set(ch, supply.get(ch) - 1);
  }
  return true;
}

console.log(canConstruct("aa", "aab"));   // true
console.log(canConstruct("aa", "ab"));    // false

// Time Complexity: O(n + m) - The first loop counts all m characters of magazine into the supply Map and the second loop walks up to n characters of ransomNote with O(1) average Map lookups and updates.
// Space Complexity: O(1) for fixed alphabet (O(k) for k distinct chars) - The supply Map holds at most k distinct character keys from magazine, which is bounded by 26 (O(1)) for lowercase ASCII letters or O(min(m, alphabet)) in general.
```

```java
public static boolean canConstruct(String ransomNote, String magazine) {
    // O(n + m) time, O(1) space (fixed 26-slot frequency array).
    int[] supply = new int[26];
    for (int i = 0; i < magazine.length(); i++) {
        supply[magazine.charAt(i) - 'a']++;
    }
    for (int i = 0; i < ransomNote.length(); i++) {
        int idx = ransomNote.charAt(i) - 'a';
        if (supply[idx] == 0) {
            return false;                   // ran out of this letter
        }
        supply[idx]--;
    }
    return true;
}

System.out.println(canConstruct("aa", "aab")); // true
System.out.println(canConstruct("aa", "ab"));  // false

// Time Complexity: O(n + m) - The first loop indexes magazine.length() (m) characters into supply and the second loop checks up to ransomNote.length() (n) characters using O(1) direct array indexing.
// Space Complexity: O(1) - Allocates a fixed-length int[26] frequency array supply and scalar loop indices regardless of the lengths of ransomNote and magazine.
```

**Q3**

*Given an array of integers, determine whether any value appears at least twice.*

#### 1. Contains duplicate with a set
Comparing every pair is `O(n²)`. A hash set turns "have I seen this before?" into an `O(1)` average lookup: walk the array once, and if a value is already in the set the answer is immediate; otherwise add it and continue. This runs in `O(n)` average time and uses `O(n)` auxiliary space for the set.


```python
def contains_duplicate(nums):
    """O(n) time, O(n) space. A set answers 'have I seen this?' in O(1)."""
    seen = set()
    for x in nums:
        if x in seen:
            return True          # already seen this value once before
        seen.add(x)
    return False

print(contains_duplicate([1, 2, 3, 1]))   # True
print(contains_duplicate([1, 2, 3, 4]))   # False

# Time Complexity: O(n) average - Iterates through the n elements of nums at most once, performing an O(1) average membership check ('x in seen') and set insertion ('seen.add(x)') per element.
# Space Complexity: O(n) - The seen set stores up to n distinct elements from nums in the worst case when all values are unique.
```

```javascript
function containsDuplicate(nums) {        // O(n) time, O(n) space
  const seen = new Set();
  for (const x of nums) {
    if (seen.has(x)) return true;         // already seen this value once before
    seen.add(x);
  }
  return false;
}

console.log(containsDuplicate([1, 2, 3, 1]));   // true
console.log(containsDuplicate([1, 2, 3, 4]));   // false

// Time Complexity: O(n) average - Scans the n elements of nums in a single loop, checking seen.has(x) and calling seen.add(x) in O(1) average time per element.
// Space Complexity: O(n) - The seen Set grows to hold up to n unique elements when no duplicate is encountered.
```

```java
public static boolean containsDuplicate(int[] nums) { // O(n) time, O(n) space
    Set<Integer> seen = new HashSet<>();
    for (int x : nums) {
        if (!seen.add(x)) {                 // add returns false if already present
            return true;
        }
    }
    return false;
}

System.out.println(containsDuplicate(new int[]{1, 2, 3, 1})); // true
System.out.println(containsDuplicate(new int[]{1, 2, 3, 4})); // false

// Time Complexity: O(n) average - Walks the n integers in nums once and calls seen.add(x) on the HashSet in O(1) average time per element, returning early on the first duplicate.
// Space Complexity: O(n) - The seen HashSet stores up to n boxed Integer objects when all elements in nums are distinct.
```

**Q4**

*Given two integer arrays, return the unique values that appear in both, in any order.*

#### 1. Intersection of two arrays with sets
Convert the first array into a set for `O(1)` membership checks, then walk the second array once and keep whichever values are present in that set, collecting the results in a set of their own so duplicates in the second array don't produce repeats. Building the lookup set and scanning the second array takes `O(n + m)` average time and `O(n)` space (where `n` is the first array's length, since the result holds at most `min(n, m) <= n` items).


```python
def intersection(nums1, nums2):
    """O(n + m) average time, O(n) space. Set gives O(1) membership checks."""
    first = set(nums1)
    return list({x for x in nums2 if x in first})   # dedupes automatically

print(sorted(intersection([1, 2, 2, 1], [2, 2])))   # [2]

# Time Complexity: O(n + m) average - Building first = set(nums1) hashes n elements in O(n) average time, and the set comprehension scans m elements of nums2 with O(1) average lookups before converting up to min(n, m) matches to a list.
# Space Complexity: O(n) - The first set stores at most n = len(nums1) unique items, while the deduplicated comprehension set and returned list hold at most min(n, m) <= n items.
```

```javascript
function intersection(nums1, nums2) {     // O(n + m) average time, O(n) space
  const first = new Set(nums1);
  const result = new Set();
  for (const x of nums2) {
    if (first.has(x)) result.add(x);      // dedupes automatically
  }
  return [...result];
}

console.log(intersection([1, 2, 2, 1], [2, 2]).sort());   // [2]

// Time Complexity: O(n + m) average - Constructing new Set(nums1) processes n items in O(n) average time, iterating nums2 does m O(1) average first.has(x) checks and result.add(x) calls, and spreading [...result] copies at most min(n, m) items.
// Space Complexity: O(n) - The first Set holds up to n = nums1.length unique values, and both the result Set and output array hold at most min(n, m) <= n matched values.
```

```java
public static int[] intersection(int[] nums1, int[] nums2) { // O(n + m) average time, O(n) space
    Set<Integer> first = new HashSet<>();
    for (int x : nums1) first.add(x);

    Set<Integer> resultSet = new HashSet<>();
    for (int x : nums2) {
        if (first.contains(x)) {
            resultSet.add(x);               // dedupes automatically
        }
    }

    int[] result = new int[resultSet.size()];
    int i = 0;
    for (int x : resultSet) result[i++] = x;
    return result;
}

System.out.println(Arrays.toString(intersection(new int[]{1, 2, 2, 1}, new int[]{2, 2}))); // [2]

// Time Complexity: O(n + m) average - Populating first scans n = nums1.length elements, scanning nums2 performs m O(1) average HashSet lookups/inserts into resultSet, and copying resultSet into int[] result takes O(min(n, m)) time.
// Space Complexity: O(n) - The first HashSet stores up to n unique integers, while resultSet and the returned int[] result array each hold at most min(n, m) <= n elements.
```

<a id="8-trees"></a>

## 8. Trees

- **Traversal** `O(n)` time, `O(h)` DFS / `O(w)` BFS auxiliary space
- **Balanced operations** `O(log n)`
- **Degenerate** `O(n)`
- **Storage** `O(n)`

Trees hold **hierarchy** — data spreading out from a single origin. Computer-science trees grow **upside down**: they start at a **root** at the top and branch downward through **parents** and **children** to **leaves**, which are nodes with no children of their own.

> **Analogy** 👴
>
> **Picture it — a family tree**
>
> The grandfather is the root. His children branch off him, their children branch off them. Every person has exactly one parent, so there is exactly one path from the root to anyone — which is why tree code never needs to worry about going in circles.

<a id="binary-search-tree"></a>

#### Binary search tree — the guessing game

A **BST** adds one rule: every value in the left subtree is smaller than its parent, every value on the right is larger. That single invariant turns a walk into a search — at each node you throw away an entire subtree without looking at it. Search, insertion, and deletion each follow a single root-to-leaf path in `O(h)` time (`O(log n)` balanced, `O(n)` skewed), using `O(1)` auxiliary space iteratively or `O(h)` call-stack space recursively.

> **Interactive animation:** `bst-search` — rendered by the page script in the HTML version.

**A complete BST, including deletion**

```python
            class BST:
                class _Node:
                    __slots__ = ("value", "left", "right")

                    def __init__(self, value):
                        self.value = value
                        self.left = self.right = None

                def __init__(self):
                    self.root = None

                def insert(self, value):
                    """O(h) time and stack space. Duplicates are ignored."""
                    def go(node):
                        if node is None:
                            return BST._Node(value)
                        if value < node.value:
                            node.left = go(node.left)
                        elif value > node.value:
                            node.right = go(node.right)
                        return node
                    self.root = go(self.root)

                def contains(self, value):
                    """O(h), iterative - no stack frames needed."""
                    node = self.root
                    while node:
                        if value == node.value:
                            return True
                        node = node.left if value < node.value else node.right
                    return False

                def delete(self, value):
                    """O(h) time and stack space. Three cases, see the comments."""
                    def go(node, value):
                        if node is None:
                            return None
                        if value < node.value:
                            node.left = go(node.left, value)
                        elif value > node.value:
                            node.right = go(node.right, value)
                        else:
                            # Case 1 and 2: zero or one child - splice the child up.
                            if node.left is None:
                                return node.right
                            if node.right is None:
                                return node.left
                            # Case 3: two children. Replace this value with its
                            # in-order successor (smallest value in the right subtree),
                            # then delete that successor from the right subtree.
                            successor = node.right
                            while successor.left:
                                successor = successor.left
                            node.value = successor.value
                            node.right = go(node.right, successor.value)
                        return node
                    self.root = go(self.root, value)

                def in_order(self):
                    """Sorted iteration for free. O(n) time, O(h) stack space."""
                    stack, node = [], self.root
                    while stack or node:
                        while node:
                            stack.append(node)
                            node = node.left
                        node = stack.pop()
                        yield node.value
                        node = node.right

            tree = BST()
            for v in [8, 3, 10, 1, 6, 14, 4, 7, 13]:
                tree.insert(v)
            print(list(tree.in_order()))    # [1, 3, 4, 6, 7, 8, 10, 13, 14]
            tree.delete(3)
            print(list(tree.in_order()))    # [1, 4, 6, 7, 8, 10, 13, 14]

# Time Complexity: O(h) insert/contains/delete (O(log n) balanced, O(n) skewed); O(n) in_order - insert, contains, and delete each follow a single root-to-leaf path of height h (O(log n) average/balanced, O(n) degenerate), while in_order pushes and pops each of the n nodes exactly once.
# Space Complexity: O(h) auxiliary per op (O(1) contains); O(n) tree storage - insert and delete use O(h) recursion call-stack frames, iterative contains uses O(1) space, the in_order generator keeps at most h nodes on its explicit stack, and storing n _Node objects takes O(n) space.
```

```javascript
            class BST {
              constructor() {
                this.root = null;
              }

              insert(value) {                       // O(h) time & stack, duplicates ignored
                const go = (node) => {
                  if (!node) return { value, left: null, right: null };
                  if (value < node.value) node.left = go(node.left);
                  else if (value > node.value) node.right = go(node.right);
                  return node;
                };
                this.root = go(this.root);
              }

              contains(value) {                     // O(h), iterative
                let node = this.root;
                while (node) {
                  if (value === node.value) return true;
                  node = value < node.value ? node.left : node.right;
                }
                return false;
              }

              delete(value) {                       // O(h) time & stack
                const go = (node, value) => {
                  if (!node) return null;
                  if (value < node.value) node.left = go(node.left, value);
                  else if (value > node.value) node.right = go(node.right, value);
                  else {
                    if (!node.left) return node.right;    // 0 or 1 child
                    if (!node.right) return node.left;
                    // Two children: promote the in-order successor.
                    let successor = node.right;
                    while (successor.left) successor = successor.left;
                    node.value = successor.value;
                    node.right = go(node.right, successor.value);
                  }
                  return node;
                };
                this.root = go(this.root, value);
              }

              *inOrder() {                          // O(n) time, O(h) stack
                const stack = [];
                let node = this.root;
                while (stack.length || node) {
                  while (node) {
                    stack.push(node);
                    node = node.left;
                  }
                  node = stack.pop();
                  yield node.value;
                  node = node.right;
                }
              }
            }

            const tree = new BST();
            for (const v of [8, 3, 10, 1, 6, 14, 4, 7, 13]) tree.insert(v);
            console.log([...tree.inOrder()]);       // [1,3,4,6,7,8,10,13,14]

// Time Complexity: O(h) insert/contains/delete (O(log n) balanced, O(n) skewed); O(n) inOrder - insert, contains, and delete descend at most tree height h levels along one branch, while the *inOrder generator visits, pushes, and pops all n nodes once.
// Space Complexity: O(h) auxiliary per op (O(1) contains); O(n) tree storage - Recursive go helpers in insert and delete use O(h) stack depth, iterative contains uses O(1) pointers, *inOrder holds up to h ancestor nodes in stack, and n tree nodes take O(n) memory.
```

```java
static class BST {
    static class Node {
        int value;
        Node left, right;
        Node(int value) { this.value = value; }
    }

    Node root;

    public void insert(int value) {         // O(h) time & stack. Duplicates ignored.
        root = insert(root, value);
    }

    private Node insert(Node node, int value) {
        if (node == null) return new Node(value);
        if (value < node.value) node.left = insert(node.left, value);
        else if (value > node.value) node.right = insert(node.right, value);
        return node;
    }

    public boolean contains(int value) {    // O(h), iterative
        Node curr = root;
        while (curr != null) {
            if (value == curr.value) return true;
            curr = value < curr.value ? curr.left : curr.right;
        }
        return false;
    }

    public void delete(int value) {         // O(h) time & stack. Three cases.
        root = delete(root, value);
    }

    private Node delete(Node node, int value) {
        if (node == null) return null;
        if (value < node.value) node.left = delete(node.left, value);
        else if (value > node.value) node.right = delete(node.right, value);
        else {
            // Case 1 & 2: 0 or 1 child
            if (node.left == null) return node.right;
            if (node.right == null) return node.left;
            // Case 3: two children. Replace with in-order successor
            Node successor = node.right;
            while (successor.left != null) successor = successor.left;
            node.value = successor.value;
            node.right = delete(node.right, successor.value);
        }
        return node;
    }

    public List<Integer> inOrder() {        // O(n) time, O(h) stack, O(n) output
        List<Integer> result = new ArrayList<>();
        Deque<Node> stack = new ArrayDeque<>();
        Node curr = root;
        while (curr != null || !stack.isEmpty()) {
            while (curr != null) {
                stack.push(curr);
                curr = curr.left;
            }
            curr = stack.pop();
            result.add(curr.value);
            curr = curr.right;
        }
        return result;
    }
}

BST tree = new BST();
for (int v : List.of(8, 3, 10, 1, 6, 14, 4, 7, 13)) tree.insert(v);
System.out.println(tree.inOrder());         // [1, 3, 4, 6, 7, 8, 10, 13, 14]
tree.delete(3);
System.out.println(tree.inOrder());         // [1, 4, 6, 7, 8, 10, 13, 14]

// Time Complexity: O(h) insert/contains/delete (O(log n) balanced, O(n) skewed); O(n) inOrder - insert, contains, and delete traverse a single root-to-descendant path of length at most h, whereas inOrder pushes and pops every node once across n iterations.
// Space Complexity: O(h) auxiliary per op (O(1) contains); O(n) tree and inOrder output - Recursive insert and delete use O(h) call-stack frames, contains uses O(1) space, and inOrder uses O(h) auxiliary stack space in ArrayDeque plus O(n) output space for the returned ArrayList.
```

> **Warning**
>
> **The BST's fatal flaw:** insert `1, 2, 3, 4, 5` in order and every node becomes a right child. You now have a linked list wearing a tree costume, and every operation degrades to `O(n)`. Sorted input is not rare — it is *normal* for timestamps and IDs. Hence the next idea.

<a id="balanced-trees"></a>

#### Balanced trees — AVL and red-black

These trees notice when they are becoming lopsided and **rotate** — a constant-time pointer rearrangement that pulls one node up and pushes another down while preserving the ordering. The result is a guaranteed `O(log n)` height instead of a hopeful one, keeping search, insertion, and deletion at `O(log n)` worst-case time (`O(log n)` call-stack space when recursive).

*Diagram labels:* before — left heavy, height 3 · 5 · 3 · 1 · 4 · 8 · → · rotate right at 5 · after — balanced, height 2 · 3 · 1 · 5 · 4 · 8

*In-order reading is 1, 3, 4, 5, 8 both before and after — the rotation fixes the shape without disturbing the ordering.*

**AVL insertion with rotations**

```python
            class AVLNode:
                __slots__ = ("value", "left", "right", "height")

                def __init__(self, value):
                    self.value = value
                    self.left = self.right = None
                    self.height = 1

            def h(node):
                return node.height if node else 0

            def update(node):
                node.height = 1 + max(h(node.left), h(node.right))

            def balance_factor(node):
                """> 1 means left heavy, < -1 means right heavy."""
                return h(node.left) - h(node.right) if node else 0

            def rotate_right(y):
                """    y            x
                      / \\          / \\
                     x   C   ->    A   y      O(1) pointer surgery, order preserved.
                    / \\              / \\
                   A   B            B   C
                """
                x = y.left
                y.left = x.right
                x.right = y
                update(y)
                update(x)
                return x                # x is the new subtree root

            def rotate_left(x):
                y = x.right
                x.right = y.left
                y.left = x
                update(x)
                update(y)
                return y

            def avl_insert(node, value):
                """Ordinary BST insert, then rebalance on the way back up. O(log n) time & stack."""
                if node is None:
                    return AVLNode(value)
                if value < node.value:
                    node.left = avl_insert(node.left, value)
                elif value > node.value:
                    node.right = avl_insert(node.right, value)
                else:
                    return node

                update(node)
                bf = balance_factor(node)

                if bf > 1 and value < node.left.value:      # left-left
                    return rotate_right(node)
                if bf < -1 and value > node.right.value:    # right-right
                    return rotate_left(node)
                if bf > 1:                                  # left-right
                    node.left = rotate_left(node.left)
                    return rotate_right(node)
                if bf < -1:                                 # right-left
                    node.right = rotate_right(node.right)
                    return rotate_left(node)
                return node

            root = None
            for v in [10, 20, 30, 40, 50]:      # sorted input that would ruin a plain BST
                root = avl_insert(root, v)
            print(root.value, root.height)      # 20 3  - height 3 instead of 5

# Time Complexity: O(log n) per avl_insert; O(1) per rotation - AVL rebalancing keeps tree height strictly O(log n); avl_insert descends one path of O(log n) nodes and performs O(1) height updates and pointer rotations at each level on unwind.
# Space Complexity: O(log n) auxiliary per insert (O(n) tree storage) - Each avl_insert call recurses down at most O(log n) balanced tree levels on the call stack (while rotations use O(1) pointers and n inserted AVLNodes occupy O(n) space).
```

```javascript
            const h = (node) => (node ? node.height : 0);
            const update = (node) => { node.height = 1 + Math.max(h(node.left), h(node.right)); };
            const balanceFactor = (node) => (node ? h(node.left) - h(node.right) : 0);

            function rotateRight(y) {               // O(1), preserves in-order sequence
              const x = y.left;
              y.left = x.right;
              x.right = y;
              update(y);
              update(x);
              return x;                             // new subtree root
            }

            function rotateLeft(x) {
              const y = x.right;
              x.right = y.left;
              y.left = x;
              update(x);
              update(y);
              return y;
            }

            function avlInsert(node, value) {       // O(log n) time & stack: insert + rebalance
              if (!node) return { value, left: null, right: null, height: 1 };
              if (value < node.value) node.left = avlInsert(node.left, value);
              else if (value > node.value) node.right = avlInsert(node.right, value);
              else return node;

              update(node);
              const bf = balanceFactor(node);

              if (bf > 1 && value < node.left.value) return rotateRight(node);   // LL
              if (bf < -1 && value > node.right.value) return rotateLeft(node);  // RR
              if (bf > 1) {                                                      // LR
                node.left = rotateLeft(node.left);
                return rotateRight(node);
              }
              if (bf < -1) {                                                     // RL
                node.right = rotateRight(node.right);
                return rotateLeft(node);
              }
              return node;
            }

            let root = null;
            for (const v of [10, 20, 30, 40, 50]) root = avlInsert(root, v);
            console.log(root.value, root.height);   // 20 3

// Time Complexity: O(log n) per avlInsert; O(1) per rotation - Because AVL rotations maintain height O(log n), avlInsert traverses at most O(log n) nodes down and unwinds with O(1) balance checks and rotateLeft/rotateRight pointer updates per level.
// Space Complexity: O(log n) auxiliary per insert (O(n) tree storage) - The recursive avlInsert call stack is bounded by the balanced height O(log n), rotations rearrange pointers in O(1) space, and storing n node objects takes O(n) space.
```

```java
static class AVLNode {
    int value, height = 1;
    AVLNode left, right;
    AVLNode(int value) { this.value = value; }
}

public static int h(AVLNode node) {
    return node == null ? 0 : node.height;
}

public static void update(AVLNode node) {
    node.height = 1 + Math.max(h(node.left), h(node.right));
}

public static int balanceFactor(AVLNode node) {
    return node == null ? 0 : h(node.left) - h(node.right);
}

public static AVLNode rotateRight(AVLNode y) {
    AVLNode x = y.left;
    y.left = x.right;
    x.right = y;
    update(y);
    update(x);
    return x;                               // x is new subtree root
}

public static AVLNode rotateLeft(AVLNode x) {
    AVLNode y = x.right;
    x.right = y.left;
    y.left = x;
    update(x);
    update(y);
    return y;
}

public static AVLNode avlInsert(AVLNode node, int value) {
    // Ordinary BST insert, then rebalance on unwind. O(log n) time & stack.
    if (node == null) return new AVLNode(value);
    if (value < node.value) node.left = avlInsert(node.left, value);
    else if (value > node.value) node.right = avlInsert(node.right, value);
    else return node;

    update(node);
    int bf = balanceFactor(node);

    if (bf > 1 && value < node.left.value) return rotateRight(node);     // Left-Left
    if (bf < -1 && value > node.right.value) return rotateLeft(node);    // Right-Right
    if (bf > 1) {                                                        // Left-Right
        node.left = rotateLeft(node.left);
        return rotateRight(node);
    }
    if (bf < -1) {                                                       // Right-Left
        node.right = rotateRight(node.right);
        return rotateLeft(node);
    }
    return node;
}

AVLNode root = null;
for (int v : List.of(10, 20, 30, 40, 50)) root = avlInsert(root, v);
System.out.println(root.value + " " + root.height); // 20 3 (height 3 instead of 5)

// Time Complexity: O(log n) per avlInsert; O(1) per rotation - AVL balance invariants cap height at O(log n), so avlInsert visits O(log n) ancestors and executes O(1) height recalculations and single/double rotations while unwinding.
// Space Complexity: O(log n) auxiliary per insert (O(n) tree storage) - Recursion depth in avlInsert never exceeds the guaranteed O(log n) tree height, rotations use O(1) extra references, and n AVLNode instances use O(n) memory.
```

<a id="tries"></a>

#### Tries — the autocomplete tree

A **trie** (prefix tree) stores words along the *edges* rather than in the nodes. Each node is a single letter, and shared prefixes share one path — "car" and "cat" both travel the same `c → a` edges before splitting. Lookup and insertion take `O(L)` time for a word or prefix of length `L` (independent of how many words are stored), using `O(1)` auxiliary space for queries, `O(L)` new nodes per insert, and `O(total characters)` worst-case storage across all inserted words.

> **Interactive animation:** `trie` — rendered by the page script in the HTML version.

**A trie with autocomplete**

```python
            class Trie:
                def __init__(self):
                    self.children = {}      # character -> Trie
                    self.is_word = False
                    self.count = 0          # how many words pass through this node

                def insert(self, word):
                    """O(len(word))."""
                    node = self
                    for ch in word:
                        node = node.children.setdefault(ch, Trie())
                        node.count += 1
                    node.is_word = True

                def _walk(self, prefix):
                    """Follow a prefix; return the node it ends at, or None."""
                    node = self
                    for ch in prefix:
                        node = node.children.get(ch)
                        if node is None:
                            return None
                    return node

                def search(self, word):
                    node = self._walk(word)
                    return node is not None and node.is_word

                def starts_with(self, prefix):
                    return self._walk(prefix) is not None

                def count_prefix(self, prefix):
                    """How many stored words begin with this prefix. O(len(prefix))."""
                    node = self._walk(prefix)
                    return node.count if node else 0

                def autocomplete(self, prefix, limit=10):
                    """Every word under the prefix, via DFS from that node."""
                    node = self._walk(prefix)
                    if node is None:
                        return []
                    out = []

                    def dfs(node, path):
                        if len(out) >= limit:
                            return
                        if node.is_word:
                            out.append(prefix + path)
                        for ch, child in sorted(node.children.items()):
                            dfs(child, path + ch)

                    dfs(node, "")
                    return out

            trie = Trie()
            for w in ["car", "card", "care", "cat", "dog"]:
                trie.insert(w)

            print(trie.search("car"))            # True
            print(trie.search("ca"))             # False - a prefix is not a word
            print(trie.starts_with("ca"))        # True
            print(trie.count_prefix("car"))      # 3
            print(trie.autocomplete("car"))      # ['car', 'card', 'care']

# Time Complexity: O(L) insert/search/prefix; O(P + S * M) autocomplete - insert, search, starts_with, and count_prefix step through L characters with O(1) average dict lookups; autocomplete walks prefix of length P and runs DFS over S visited subtree nodes, sorting constant-alphabet children and concatenating path strings up to max word length M.
# Space Complexity: O(1) auxiliary search/prefix; O(L) per insert; O(M^2 + K * M) autocomplete - _walk-based queries use O(1) pointers, insert allocates up to L Trie nodes (O(total chars) overall), and autocomplete holds up to M - P recursive frames with growing path strings (O(M^2)) plus up to K <= limit output words of length <= M.
```

```javascript
            class Trie {
              constructor() {
                this.children = new Map();        // character -> Trie
                this.isWord = false;
                this.count = 0;                   // words passing through this node
              }

              insert(word) {                      // O(word.length)
                let node = this;
                for (const ch of word) {
                  if (!node.children.has(ch)) node.children.set(ch, new Trie());
                  node = node.children.get(ch);
                  node.count++;
                }
                node.isWord = true;
              }

              #walk(prefix) {
                let node = this;
                for (const ch of prefix) {
                  node = node.children.get(ch);
                  if (!node) return null;
                }
                return node;
              }

              search(word) {
                const node = this.#walk(word);
                return Boolean(node?.isWord);
              }

              startsWith(prefix) {
                return this.#walk(prefix) !== null;
              }

              countPrefix(prefix) {               // O(prefix.length)
                return this.#walk(prefix)?.count ?? 0;
              }

              autocomplete(prefix, limit = 10) {
                const start = this.#walk(prefix);
                if (!start) return [];
                const out = [];
                const dfs = (node, path) => {
                  if (out.length >= limit) return;
                  if (node.isWord) out.push(prefix + path);
                  for (const ch of [...node.children.keys()].sort()) {
                    dfs(node.children.get(ch), path + ch);
                  }
                };
                dfs(start, "");
                return out;
              }
            }

            const trie = new Trie();
            for (const w of ["car", "card", "care", "cat", "dog"]) trie.insert(w);

            console.log(trie.search("car"));        // true
            console.log(trie.search("ca"));         // false
            console.log(trie.startsWith("ca"));     // true
            console.log(trie.countPrefix("car"));   // 3
            console.log(trie.autocomplete("car"));  // ['car','card','care']

// Time Complexity: O(L) insert/search/prefix; O(P + S * M) autocomplete - insert, search, startsWith, and countPrefix iterate L characters using O(1) average Map lookups; autocomplete walks prefix length P then explores S subtree nodes via DFS, sorting Map keys and building path + ch strings up to max word length M.
// Space Complexity: O(1) auxiliary search/prefix; O(L) per insert; O(M^2 + K * M) autocomplete - #walk queries use O(1) extra variables, insert creates at most L Trie nodes, and autocomplete uses O(M - P) DFS frames each holding a path slice (O(M^2) stack strings) plus O(K * M) output space for K <= limit words.
```

```java
static class Trie {
    static class TrieNode {
        Map<Character, TrieNode> children = new TreeMap<>(); // sorted for autocomplete
        boolean isWord = false;
        int count = 0;                      // how many words pass through
    }

    private final TrieNode root = new TrieNode();

    public void insert(String word) {       // O(len(word)) fixed alphabet (TreeMap)
        TrieNode curr = root;
        for (char ch : word.toCharArray()) {
            curr = curr.children.computeIfAbsent(ch, c -> new TrieNode());
            curr.count++;
        }
        curr.isWord = true;
    }

    private TrieNode walk(String prefix) {
        TrieNode curr = root;
        for (char ch : prefix.toCharArray()) {
            curr = curr.children.get(ch);
            if (curr == null) return null;
        }
        return curr;
    }

    public boolean search(String word) {
        TrieNode node = walk(word);
        return node != null && node.isWord;
    }

    public boolean startsWith(String prefix) {
        return walk(prefix) != null;
    }

    public int countPrefix(String prefix) { // O(len(prefix))
        TrieNode node = walk(prefix);
        return node != null ? node.count : 0;
    }

    public List<String> autocomplete(String prefix, int limit) {
        TrieNode start = walk(prefix);
        if (start == null) return List.of();
        List<String> out = new ArrayList<>();
        dfs(start, new StringBuilder(prefix), out, limit);
        return out;
    }

    private void dfs(TrieNode node, StringBuilder path, List<String> out, int limit) {
        if (out.size() >= limit) return;
        if (node.isWord) out.add(path.toString());
        for (var entry : node.children.entrySet()) {
            path.append(entry.getKey());
            dfs(entry.getValue(), path, out, limit);
            path.deleteCharAt(path.length() - 1);
        }
    }
}

Trie trie = new Trie();
for (String w : List.of("car", "card", "care", "cat", "dog")) trie.insert(w);
System.out.println(trie.search("car"));         // true
System.out.println(trie.search("ca"));          // false - prefix is not a word
System.out.println(trie.startsWith("ca"));      // true
System.out.println(trie.countPrefix("car"));    // 3
System.out.println(trie.autocomplete("car", 10)); // [car, card, care]

// Time Complexity: O(L) insert/search/prefix (fixed alphabet); O(P + S + K * M) autocomplete - insert and walk traverse L characters doing TreeMap lookups in O(log Sigma) each (O(1) for fixed alphabet, O(L log Sigma) general); autocomplete walks prefix P, visits S pre-sorted TreeMap nodes with O(1) StringBuilder append/delete backtracking, and copies K <= limit words of length <= M.
// Space Complexity: O(L) temporary char[] in insert/walk; O(M) auxiliary (O(M + K * M) with output) in autocomplete - toCharArray() in insert and walk allocates an O(L) char[] copy (and insert adds up to L TrieNodes), while autocomplete shares one O(M) StringBuilder across O(M - P) DFS stack frames and returns up to K words of length <= M.
```

**Q1**

*Find the maximum depth of a binary tree — the number of nodes on the longest path from the root down to a leaf.*

#### 1. Maximum depth of a binary tree
This is the tree pattern in its purest form, and it is worth memorising because almost every tree question is a variation of it: **solve the left subtree, solve the right subtree, combine.**

The base case is an empty tree, which has depth `0`. Anything else is one (for the current node) plus whichever child subtree runs deeper. You never write a loop — the recursion visits each node exactly once in `O(n)` time and uses `O(h)` call-stack space (where `h` is the tree height: `O(log n)` balanced, `O(n)` skewed).


```python
class TreeNode:
    def __init__(self, value, left=None, right=None):
        self.value, self.left, self.right = value, left, right

def max_depth(node):
    """O(n) time, O(h) stack space."""
    if node is None:
        return 0                    # base case: an empty tree has no depth
    # Trust that each side returns its own answer, then combine.
    return 1 + max(max_depth(node.left), max_depth(node.right))

#        3
#       / \
#      9   20
#         /  \
#        15   7
tree = TreeNode(3, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)))
print(max_depth(tree))              # 3

# Time Complexity: O(n) - Recursively visits each of the n TreeNode instances in the binary tree once, performing one max comparison and addition per node.
# Space Complexity: O(h) - Uses O(h) recursion call-stack frames equal to the tree height h (O(log n) for a balanced tree, O(n) worst-case for a skewed chain).
```

```javascript
class TreeNode {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

function maxDepth(node) {           // O(n) time, O(h) stack space
  if (!node) return 0;              // base case: empty tree has no depth
  // Trust each side to return its own answer, then combine.
  return 1 + Math.max(maxDepth(node.left), maxDepth(node.right));
}

const tree = new TreeNode(3, new TreeNode(9),
                             new TreeNode(20, new TreeNode(15), new TreeNode(7)));
console.log(maxDepth(tree));        // 3

// Time Complexity: O(n) - Calls maxDepth once on every node in the n-node binary tree and combines left and right depths with Math.max in O(1) time per node.
// Space Complexity: O(h) - Auxiliary memory comes solely from the recursion call stack of depth h, which is O(log n) on a balanced tree and O(n) on a skewed tree.
```

```java
static class TreeNode {
    int value;
    TreeNode left, right;
    TreeNode(int value) { this.value = value; }
    TreeNode(int value, TreeNode left, TreeNode right) {
        this.value = value;
        this.left = left;
        this.right = right;
    }
}

public static int maxDepth(TreeNode root) { // O(n) time, O(h) call stack
    if (root == null) return 0;             // empty tree has depth 0
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

TreeNode tree = new TreeNode(3,
    new TreeNode(9),
    new TreeNode(20, new TreeNode(15), new TreeNode(7))
);
System.out.println(maxDepth(tree));         // 3

// Time Complexity: O(n) - Traverses every node in the n-node binary tree exactly once via recursive left and right calls, doing O(1) arithmetic per node.
// Space Complexity: O(h) - Consumes O(h) JVM call-stack frames proportional to tree height h (O(log n) when balanced, O(n) when degenerate).
```

**Q2**

*Given the root of a binary tree, invert it — every node's left and right children are swapped, all the way down.*

#### 1. Invert a binary tree
Same recursive shape as maximum depth: invert the left subtree, invert the right subtree, then swap the two (already inverted) results onto the current node. There is no separate combining step beyond the swap itself. Every node is visited and swapped once in `O(n)` time, using `O(h)` recursion stack space in place.


```python
class TreeNode:
    def __init__(self, value, left=None, right=None):
        self.value, self.left, self.right = value, left, right

def invert_tree(node):
    """O(n) time, O(h) stack space. Post-order: invert children, then swap them."""
    if node is None:
        return None
    left = invert_tree(node.left)
    right = invert_tree(node.right)
    node.left, node.right = right, left     # swap the (already inverted) children
    return node

#     4                  4
#    / \                / \
#   2   7      ->       7   2
#  / \ / \             / \ / \
# 1  3 6  9           9  6 3  1
tree = TreeNode(4, TreeNode(2, TreeNode(1), TreeNode(3)),
                    TreeNode(7, TreeNode(6), TreeNode(9)))
invert_tree(tree)
print(tree.left.value, tree.right.value)    # 7 2

# Time Complexity: O(n) - Post-order recursion visits each of the n nodes exactly once and swaps node.left and node.right in O(1) time.
# Space Complexity: O(h) - Inverts child pointers in place with no extra containers, using O(h) call-stack space for tree height h (O(log n) balanced, O(n) skewed).
```

```javascript
class TreeNode {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

function invertTree(node) {             // O(n) time, O(h) stack space
  if (!node) return null;
  const left = invertTree(node.left);
  const right = invertTree(node.right);
  node.left = right;                    // swap the (already inverted) children
  node.right = left;
  return node;
}

const tree = new TreeNode(4, new TreeNode(2, new TreeNode(1), new TreeNode(3)),
                              new TreeNode(7, new TreeNode(6), new TreeNode(9)));
invertTree(tree);
console.log(tree.left.value, tree.right.value);   // 7 2

// Time Complexity: O(n) - Visits all n TreeNode objects once during post-order recursion and reassigns node.left and node.right in O(1) time per node.
// Space Complexity: O(h) - Mutates the tree in place; the only auxiliary memory is the recursion stack reaching maximum depth h (O(log n) balanced, O(n) skewed).
```

```java
static class TreeNode {
    int value;
    TreeNode left, right;
    TreeNode(int value) { this.value = value; }
    TreeNode(int value, TreeNode left, TreeNode right) {
        this.value = value;
        this.left = left;
        this.right = right;
    }
}

public static TreeNode invertTree(TreeNode node) { // O(n) time, O(h) stack space
    if (node == null) return null;
    TreeNode left = invertTree(node.left);
    TreeNode right = invertTree(node.right);
    node.left = right;                      // swap the (already inverted) children
    node.right = left;
    return node;
}

TreeNode tree = new TreeNode(4,
    new TreeNode(2, new TreeNode(1), new TreeNode(3)),
    new TreeNode(7, new TreeNode(6), new TreeNode(9))
);
invertTree(tree);
System.out.println(tree.left.value + " " + tree.right.value); // 7 2

// Time Complexity: O(n) - Recurses once per node across all n nodes and swaps left and right child references in O(1) work at each node.
// Space Complexity: O(h) - Swaps links in place using only O(h) recursion call-stack frames, where h is tree height (O(log n) balanced, O(n) worst-case skewed).
```

**Q3**

*Given the root of a binary tree, check whether it is a mirror of itself — the left and right subtrees are reflections of each other.*

#### 1. Symmetric tree by mirrored recursion
Write a helper that compares two nodes at a time: their values must match, the left of one must mirror the right of the other, and vice versa. Recursing on those diagonal pairs is what makes the whole comparison work in one pass, visiting each node at most once in `O(n)` time with `O(h)` recursion stack space.


```python
class TreeNode:
    def __init__(self, value, left=None, right=None):
        self.value, self.left, self.right = value, left, right

def is_symmetric(root):
    """O(n) time, O(h) stack space. Compares left/right subtrees as mirror pairs."""
    def mirror(a, b):
        if a is None and b is None:
            return True
        if a is None or b is None or a.value != b.value:
            return False
        return mirror(a.left, b.right) and mirror(a.right, b.left)   # diagonal pairs

    return root is None or mirror(root.left, root.right)

#      1
#     / \
#    2   2
#   / \ / \
#  3  4 4  3
tree = TreeNode(1, TreeNode(2, TreeNode(3), TreeNode(4)),
                    TreeNode(2, TreeNode(4), TreeNode(3)))
print(is_symmetric(tree))     # True

# Time Complexity: O(n) - The mirror helper compares mirrored pairs of nodes (a.left with b.right and a.right with b.left), visiting each of the n nodes at most once.
# Space Complexity: O(h) - Recursion depth of mirror(a, b) tracks the tree height h, taking O(log n) call-stack space on a balanced tree and O(n) on a skewed tree.
```

```javascript
class TreeNode {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

function isSymmetric(root) {            // O(n) time, O(h) stack space
  const mirror = (a, b) => {
    if (!a && !b) return true;
    if (!a || !b || a.value !== b.value) return false;
    return mirror(a.left, b.right) && mirror(a.right, b.left);   // diagonal pairs
  };
  return !root || mirror(root.left, root.right);
}

const tree = new TreeNode(1, new TreeNode(2, new TreeNode(3), new TreeNode(4)),
                              new TreeNode(2, new TreeNode(4), new TreeNode(3)));
console.log(isSymmetric(tree));         // true

// Time Complexity: O(n) - Recursively pairs symmetric counterparts across left and right subtrees, performing O(1) value checks and visiting each of the n nodes at most once.
// Space Complexity: O(h) - Active mirror call frames grow at most to the tree height h (O(log n) balanced, O(n) degenerate) with no extra data structures.
```

```java
static class TreeNode {
    int value;
    TreeNode left, right;
    TreeNode(int value) { this.value = value; }
    TreeNode(int value, TreeNode left, TreeNode right) {
        this.value = value;
        this.left = left;
        this.right = right;
    }
}

public static boolean isSymmetric(TreeNode root) { // O(n) time, O(h) stack space
    return root == null || mirror(root.left, root.right);
}

private static boolean mirror(TreeNode a, TreeNode b) {
    if (a == null && b == null) return true;
    if (a == null || b == null || a.value != b.value) return false;
    return mirror(a.left, b.right) && mirror(a.right, b.left); // diagonal pairs
}

TreeNode tree = new TreeNode(1,
    new TreeNode(2, new TreeNode(3), new TreeNode(4)),
    new TreeNode(2, new TreeNode(4), new TreeNode(3))
);
System.out.println(isSymmetric(tree));      // true

// Time Complexity: O(n) - mirror(a, b) inspects each mirrored pair of nodes once in lockstep, touching every node in the n-node tree at most once.
// Space Complexity: O(h) - Uses O(h) call-stack depth matching the height h of the tree (O(log n) when balanced, O(n) in the worst case).
```

<a id="tree-traversals"></a>

#### 2. Tree Traversals

On a binary tree, systematic traversal produces four standard orders. The three depth-first ones differ only in *when* the node itself is visited relative to its children — a one-line change with completely different uses. In-order on a BST comes out perfectly sorted. All three recursive depth-first traversals run in `O(n)` time and `O(h)` auxiliary call-stack space (`O(n)` total space when collecting all `n` values into an output list).

#### 3. In-order traversal (Left → Root → Right)

Visits the left subtree, then the root, then the right subtree. Produces sorted order on any valid binary search tree.

> **Interactive animation:** `traversal` (option=inorder) — rendered by the page script in the HTML version.

#### 4. Pre-order traversal (Root → Left → Right)

Visits the root before its children. Ideal for serialising, copying, or prefix-evaluating trees.

> **Interactive animation:** `traversal` (option=preorder) — rendered by the page script in the HTML version.

#### 5. Post-order traversal (Left → Right → Root)

Visits both children before the parent. Essential for bottom-up calculations, directory size accumulation, and deletions.

> **Interactive animation:** `traversal` (option=postorder) — rendered by the page script in the HTML version.

**The node, and the three depth-first orders**

```python
            class TreeNode:
                def __init__(self, value, left=None, right=None):
                    self.value, self.left, self.right = value, left, right

            def preorder(node, out=None):
                """Node, left, right. Use to serialise or copy a tree."""
                out = [] if out is None else out
                if node:
                    out.append(node.value)
                    preorder(node.left, out)
                    preorder(node.right, out)
                return out

            def inorder(node, out=None):
                """Left, node, right. On a BST this yields sorted order."""
                out = [] if out is None else out
                if node:
                    inorder(node.left, out)
                    out.append(node.value)
                    inorder(node.right, out)
                return out

            def postorder(node, out=None):
                """Left, right, node. Children finish first - use to free or evaluate."""
                out = [] if out is None else out
                if node:
                    postorder(node.left, out)
                    postorder(node.right, out)
                    out.append(node.value)
                return out

# Time Complexity: O(n) - Each of preorder, inorder, and postorder visits every node in the n-node tree once and appends node.value to the shared out list in O(1) amortized time.
# Space Complexity: O(h) auxiliary, O(n) including output - Recursion uses O(h) call-stack frames for tree height h (O(log n) balanced, O(n) skewed), while the returned out list holds all n node values.
```

```javascript
            class TreeNode {
              constructor(value, left = null, right = null) {
                this.value = value;
                this.left = left;
                this.right = right;
              }
            }

            function preorder(node, out = []) {     // node, left, right
              if (!node) return out;
              out.push(node.value);
              preorder(node.left, out);
              preorder(node.right, out);
              return out;
            }

            function inorder(node, out = []) {      // left, node, right -> sorted on a BST
              if (!node) return out;
              inorder(node.left, out);
              out.push(node.value);
              inorder(node.right, out);
              return out;
            }

            function postorder(node, out = []) {    // left, right, node
              if (!node) return out;
              postorder(node.left, out);
              postorder(node.right, out);
              out.push(node.value);
              return out;
            }

// Time Complexity: O(n) - preorder, inorder, and postorder each visit all n nodes once and push each node's value onto the shared out array in O(1) amortized time.
// Space Complexity: O(h) auxiliary, O(n) including output - Each recursive traversal uses O(h) call-stack space (O(log n) balanced, O(n) skewed), and the out accumulator array stores n values.
```

```java
static class TreeNode {
    int value;
    TreeNode left, right;
    TreeNode(int value) { this.value = value; }
    TreeNode(int value, TreeNode left, TreeNode right) {
        this.value = value;
        this.left = left;
        this.right = right;
    }
}

// Pre-order:  root -> left -> right (cloning / serialising)
public static void preOrder(TreeNode node, List<Integer> out) {
    if (node == null) return;
    out.add(node.value);
    preOrder(node.left, out);
    preOrder(node.right, out);
}

// In-order:   left -> root -> right (BST sorted output)
public static void inOrder(TreeNode node, List<Integer> out) {
    if (node == null) return;
    inOrder(node.left, out);
    out.add(node.value);
    inOrder(node.right, out);
}

// Post-order: left -> right -> root (deleting / bottom-up stats)
public static void postOrder(TreeNode node, List<Integer> out) {
    if (node == null) return;
    postOrder(node.left, out);
    postOrder(node.right, out);
    out.add(node.value);
}

TreeNode tree = new TreeNode(1,
    new TreeNode(2, new TreeNode(4), new TreeNode(5)),
    new TreeNode(3)
);
List<Integer> pre = new ArrayList<>(), in = new ArrayList<>(), post = new ArrayList<>();
preOrder(tree, pre);   // [1, 2, 4, 5, 3]
inOrder(tree, in);     // [4, 2, 5, 1, 3]
postOrder(tree, post); // [4, 5, 2, 3, 1]

// Time Complexity: O(n) - preOrder, inOrder, and postOrder each recurse over every node in the n-node tree once and add node.value to the provided List<Integer> out in O(1) amortized time.
// Space Complexity: O(h) auxiliary, O(n) including output - The recursion stack reaches tree height O(h) (O(log n) balanced, O(n) skewed), while each output ArrayList stores n integers.
```

#### 6. Level-order traversal (BFS)

Visits nodes row by row from top to bottom using a FIFO queue in `O(n)` time and `O(w)` auxiliary queue space (where `w <= (n + 1) / 2` is the widest level, `O(n)` worst-case), plus `O(n)` output space.

> **Interactive animation:** `traversal` (option=level) — rendered by the page script in the HTML version.

**Level-order (BFS)**

```python
            from collections import deque

            def level_order(root):
                """BFS with a queue. Returns one list per level."""
                if not root:
                    return []
                levels, q = [], deque([root])
                while q:
                    level = []
                    for _ in range(len(q)):         # snapshot the size = this level
                        node = q.popleft()
                        level.append(node.value)
                        if node.left:
                            q.append(node.left)
                        if node.right:
                            q.append(node.right)
                    levels.append(level)
                return levels

# Time Complexity: O(n) - Every node is enqueued once and dequeued once via deque.popleft() in O(1) time across all levels, visiting all n nodes in O(n) total time.
# Space Complexity: O(w) auxiliary (O(n) worst-case and including output) - The deque q holds at most one level of maximum width w (up to (n + 1)/2 = O(n) nodes at the leaves of a complete tree), and levels stores all n values.
```

```javascript
            function levelOrder(root) {             // BFS, one array per level
              if (!root) return [];
              const levels = [];
              let frontier = [root];
              while (frontier.length) {
                levels.push(frontier.map((n) => n.value));
                const next = [];
                for (const node of frontier) {
                  if (node.left) next.push(node.left);
                  if (node.right) next.push(node.right);
                }
                frontier = next;
              }
              return levels;
            }

// Time Complexity: O(n) - Each level array frontier is mapped once for output and iterated once to push children into next without shift(), processing each of the n nodes in O(1) time.
// Space Complexity: O(w) auxiliary (O(n) worst-case and including output) - frontier and next hold at most two adjacent levels of width O(w) (up to O(n) in a wide tree), while levels accumulates all n node values.
```

```java
static class TreeNode {
    int value;
    TreeNode left, right;
    TreeNode(int value) { this.value = value; }
    TreeNode(int value, TreeNode left, TreeNode right) {
        this.value = value;
        this.left = left;
        this.right = right;
    }
}

public static List<List<Integer>> levelOrder(TreeNode root) {
    // Level-order: queue groups nodes row by row. O(n) time, O(w) queue space (O(n) total).
    if (root == null) return List.of();
    List<List<Integer>> levels = new ArrayList<>();
    Queue<TreeNode> q = new ArrayDeque<>();
    q.offer(root);

    while (!q.isEmpty()) {
        int levelSize = q.size();       // snapshot current level's breadth
        List<Integer> level = new ArrayList<>(levelSize);
        for (int i = 0; i < levelSize; i++) {
            TreeNode node = q.poll();
            level.add(node.value);
            if (node.left != null) q.offer(node.left);
            if (node.right != null) q.offer(node.right);
        }
        levels.add(level);
    }
    return levels;
}

TreeNode tree = new TreeNode(3,
    new TreeNode(9),
    new TreeNode(20, new TreeNode(15), new TreeNode(7))
);
System.out.println(levelOrder(tree));   // [[3], [9, 20], [15, 7]]

// Time Complexity: O(n) - Each of the n TreeNodes is offered to and polled from the ArrayDeque q once in O(1) amortized time while grouping values level by level.
// Space Complexity: O(w) auxiliary (O(n) worst-case and including output) - The ArrayDeque q stores at most O(w) nodes for the widest tree level (up to O(n) in a balanced tree), and levels stores all n integers across nested lists.
```

<a id="9-graphs"></a>

## 9. Graphs

- **Adjacency list** `O(V + E)` space
- **Traversal** `O(V + E)` time, `O(V)` BFS / recursive DFS space

Graphs are the most general structure there is: **vertices** (the data points) joined by **edges** (the connections). Any point may connect to any other. Trees, linked lists and grids are all just graphs with extra rules.

> **Analogy** 🕸️
>
> **Picture it — a social network**
>
> Every person is a vertex; every friendship is an edge. There is no root and no parent — everyone sits in parallel, and you can wander from anyone to anyone by following connections.

1. **Undirected** — the relationship runs both ways. *Facebook friends.*
2. **Directed** — one-way, drawn with arrows. *Instagram followers.*
3. **Weighted** — each edge carries a cost or distance. *Google Maps, in kilometres or minutes.*
4. **Unweighted** — connections with no value attached. *Plain social circles.*

**Q1**

*How do you represent and build a graph?*

#### 1. Building a graph
You almost always store a graph as an **adjacency list** — a map from each vertex to its list of neighbours. Building it from `E` edges takes `O(E)` average time (`O(V + E)` when initialising all `V` vertices), costs `O(V + E)` space, and makes "who is next to me?" instant, which is exactly what every traversal asks.


```python
from collections import defaultdict

def build(edges, directed=False):
    graph = defaultdict(list)
    for a, b in edges:
        graph[a].append(b)
        if not directed:
            graph[b].append(a)      # undirected: the road runs both ways
    return graph

friends = build([("ada", "alan"), ("alan", "grace"), ("ada", "grace")])
print(friends["ada"])               # ['alan', 'grace']

# A grid is a graph too: each cell is a vertex with up to four edges.
DIRECTIONS = ((-1, 0), (1, 0), (0, -1), (0, 1))

# Time Complexity: O(E) average (O(V + E) across active vertices) - Iterates once over all E pairs in edges, doing O(1) average defaultdict list lookups and appends (one append if directed, two if undirected).
# Space Complexity: O(V + E) - The defaultdict adjacency list stores a key for each of the V active vertices appearing in edges and E (directed) or 2E (undirected) neighbour entries.
```

```javascript
function build(edges, directed = false) {
  const graph = new Map();
  const add = (a, b) => {
    if (!graph.has(a)) graph.set(a, []);
    graph.get(a).push(b);
  };
  for (const [a, b] of edges) {
    add(a, b);
    if (!directed) add(b, a);       // undirected: both ways
  }
  return graph;
}

const friends = build([["ada", "alan"], ["alan", "grace"], ["ada", "grace"]]);
console.log(friends.get("ada"));    // ['alan', 'grace']

const DIRECTIONS = [[-1, 0], [1, 0], [0, -1], [0, 1]];   // grid neighbours

// Time Complexity: O(E) average (O(V + E) across active vertices) - Loops through all E edges once, performing O(1) average Map.has/set/get lookups and array pushes for one or both endpoints.
// Space Complexity: O(V + E) - The graph Map stores an adjacency array per active vertex (up to V keys) containing E directed or 2E undirected endpoint references in total.
```

```java
public static Map<String, List<String>> build(List<String[]> edges, boolean directed) {
    Map<String, List<String>> graph = new HashMap<>();
    for (String[] edge : edges) {
        String a = edge[0], b = edge[1];
        graph.computeIfAbsent(a, k -> new ArrayList<>()).add(b);
        if (!directed) {
            graph.computeIfAbsent(b, k -> new ArrayList<>()).add(a); // undirected
        }
    }
    return graph;
}

Map<String, List<String>> friends = build(List.of(
    new String[]{"ada", "alan"},
    new String[]{"alan", "grace"},
    new String[]{"ada", "grace"}
), false);
System.out.println(friends.get("ada"));      // [alan, grace]

// A grid is a graph too: 4 cardinal directions
int[][] DIRECTIONS = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};

// Time Complexity: O(E) average (O(V + E) across active vertices) - Processes each of the E edges once, calling HashMap.computeIfAbsent and ArrayList.add in O(1) amortized/average time for one or two endpoints.
// Space Complexity: O(V + E) - The HashMap holds up to V vertex keys and ArrayLists storing E (directed) or 2E (undirected) neighbour Strings in total.
```

**Q2**

*Given a grid of `1` (land) and `0` (water) containing exactly one island — land connected horizontally or vertically — return the island's perimeter.*

#### 1. Island perimeter by counting edges
The insight that unlocks a whole family of problems: **a grid is a graph**. Every cell is a vertex, and its up/down/left/right neighbours are its edges — nobody has to hand you an adjacency list.

Here you only need to look at those edges. Every land cell brings 4 sides; wherever two land cells touch, the shared side disappears from both of them. So count land cells and shared sides — checking only up and left counts each shared side exactly once — and the answer is `4 × land − 2 × shared`. A single grid pass solves this in `O(rows · cols)` time and `O(1)` auxiliary space.


```python
def island_perimeter(grid):
    """O(rows * cols) time, O(1) space - one look at each cell and its up/left neighbours."""
    land = shared = 0
    for r in range(len(grid)):
        for c in range(len(grid[0])):
            if grid[r][c] == 1:
                land += 1
                if r > 0 and grid[r - 1][c] == 1:
                    shared += 1         # touches the land cell above
                if c > 0 and grid[r][c - 1] == 1:
                    shared += 1         # touches the land cell to the left
    return 4 * land - 2 * shared        # each shared side hides two edges

print(island_perimeter([[0, 1, 0, 0],
                        [1, 1, 1, 0],
                        [0, 1, 0, 0],
                        [1, 1, 0, 0]]))     # 16

# Time Complexity: O(rows * cols) - Two nested loops scan every cell in the rows x cols grid once and perform at most two O(1) boundary/neighbour checks (up and left) per land cell.
# Space Complexity: O(1) - Uses only two integer counters (land and shared) and loop indices r, c with no visited set or auxiliary grid.
```

```javascript
function islandPerimeter(grid) {        // O(rows * cols) time, O(1) space
  let land = 0, shared = 0;
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      if (grid[r][c] !== 1) continue;
      land++;
      if (r > 0 && grid[r - 1][c] === 1) shared++;   // touches the cell above
      if (c > 0 && grid[r][c - 1] === 1) shared++;   // touches the cell to the left
    }
  }
  return 4 * land - 2 * shared;         // each shared side hides two edges
}

console.log(islandPerimeter([[0, 1, 0, 0],
                             [1, 1, 1, 0],
                             [0, 1, 0, 0],
                             [1, 1, 0, 0]]));   // 16

// Time Complexity: O(rows * cols) - Nested for-loops inspect each of the rows * cols cells once, checking grid[r - 1][c] and grid[r][c - 1] in O(1) time for land cells.
// Space Complexity: O(1) - Tracks only scalar counters land, shared, r, and c without allocating any extra arrays or recursion frames.
```

```java
public static int islandPerimeter(int[][] grid) { // O(rows * cols) time, O(1) space
    int land = 0, shared = 0;
    int rows = grid.length, cols = grid[0].length;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == 1) {
                land++;
                if (r > 0 && grid[r - 1][c] == 1) shared++; // touches land above
                if (c > 0 && grid[r][c - 1] == 1) shared++; // touches land to left
            }
        }
    }
    return 4 * land - 2 * shared;           // each shared side hides two edges
}

int[][] grid = {
    {0, 1, 0, 0},
    {1, 1, 1, 0},
    {0, 1, 0, 0},
    {1, 1, 0, 0}
};
System.out.println(islandPerimeter(grid));  // 16

// Time Complexity: O(rows * cols) - Iterates over all rows * cols matrix cells once and checks top and left adjacent cells in O(1) time whenever grid[r][c] == 1.
// Space Complexity: O(1) - Maintains only fixed scalar int variables (land, shared, rows, cols, r, c) with zero auxiliary heap allocations.
```

**Q3**

*Given a starting pixel in a grid of colours, change that pixel and every pixel connected to it (up, down, left, right) that shares the starting colour, to a new colour.*

#### 1. Flood fill by connected-component DFS
This time you actually walk from cell to connected cell — a connected-component DFS — repainting each cell as you visit it. The repainting doubles as the visited check, since a neighbour is only worth visiting if it still has the old colour. Each pixel is repainted at most once in `O(rows · cols)` time, while recursive DFS uses up to `O(rows · cols)` call-stack space in the worst case when the region spans the grid.


```python
def flood_fill(grid, sr, sc, new_color):
    """O(rows * cols) time, O(rows * cols) stack space - each cell repainted at most once."""
    old_color = grid[sr][sc]
    if old_color == new_color:
        return grid                     # nothing would change; avoid infinite recursion

    rows, cols = len(grid), len(grid[0])

    def fill(r, c):
        if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] != old_color:
            return                      # off the grid, or already a different colour
        grid[r][c] = new_color
        fill(r + 1, c); fill(r - 1, c)
        fill(r, c + 1); fill(r, c - 1)

    fill(sr, sc)
    return grid

image = [[1, 1, 1], [1, 1, 0], [1, 0, 1]]
print(flood_fill(image, 1, 1, 2))       # [[2,2,2],[2,2,0],[2,0,1]]

# Time Complexity: O(rows * cols) - Each cell matching old_color is repainted to new_color at most once and triggers four O(1) neighbour calls that immediately return if out of bounds or already repainted.
# Space Complexity: O(rows * cols) - Repaints grid in place, but recursive fill(r, c) DFS can snake through all rows * cols cells when the entire grid shares old_color, consuming O(rows * cols) call-stack frames.
```

```javascript
function floodFill(grid, sr, sc, newColor) {   // O(rows * cols) time & stack space
  const oldColor = grid[sr][sc];
  if (oldColor === newColor) return grid;      // avoid infinite recursion

  const rows = grid.length, cols = grid[0].length;
  const fill = (r, c) => {
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] !== oldColor) return;
    grid[r][c] = newColor;
    fill(r + 1, c); fill(r - 1, c);
    fill(r, c + 1); fill(r, c - 1);
  };

  fill(sr, sc);
  return grid;
}

const image = [[1, 1, 1], [1, 1, 0], [1, 0, 1]];
console.log(floodFill(image, 1, 1, 2));  // [[2,2,2],[2,2,0],[2,0,1]]

// Time Complexity: O(rows * cols) - Because repainting grid[r][c] = newColor marks each cell visited, fill executes its body at most once per cell across the rows * cols grid.
// Space Complexity: O(rows * cols) - Mutates grid in place without a visited set, but worst-case recursive DFS depth reaches O(rows * cols) call-stack frames if every pixel is connected.
```

```java
public static int[][] floodFill(int[][] grid, int sr, int sc, int newColor) {
    // O(rows * cols) time, O(rows * cols) worst-case stack space
    int oldColor = grid[sr][sc];
    if (oldColor == newColor) return grid;  // avoid infinite recursion
    fill(grid, sr, sc, oldColor, newColor);
    return grid;
}

private static void fill(int[][] grid, int r, int c, int oldColor, int newColor) {
    if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length || grid[r][c] != oldColor) {
        return;                             // off grid or different colour
    }
    grid[r][c] = newColor;
    fill(grid, r + 1, c, oldColor, newColor);
    fill(grid, r - 1, c, oldColor, newColor);
    fill(grid, r, c + 1, oldColor, newColor);
    fill(grid, r, c - 1, oldColor, newColor);
}

int[][] canvas = {{1, 1, 1}, {1, 1, 0}, {1, 0, 1}};
floodFill(canvas, 1, 1, 2);
for (int[] row : canvas) System.out.println(Arrays.toString(row));

// Time Complexity: O(rows * cols) - Every pixel in the connected region is recoloured once and explored in 4 directions, bounding total recursive calls by O(rows * cols).
// Space Complexity: O(rows * cols) - Modifies grid in place, while the recursive fill call stack can grow up to O(rows * cols) frames when the connected component spans the whole grid.
```

**Q4**

*Given an undirected graph as a list of edges, and two vertices `source` and `destination`, decide whether a path exists between them.*

#### 1. Reachability with breadth-first search
Build an adjacency list, then run a plain reachability search from `source`, marking each vertex visited exactly once. If `destination` is ever reached, a path exists. No shortest distance is needed — only "can I get there at all". Building the adjacency list from the edge array and running BFS takes `O(V + E)` time and `O(V + E)` auxiliary space.


```python
from collections import deque, defaultdict

def valid_path(n, edges, source, destination):
    """O(V + E) time, O(V + E) space. Plain BFS reachability - no distances needed."""
    graph = defaultdict(list)
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)

    visited = {source}
    queue = deque([source])
    while queue:
        node = queue.popleft()
        if node == destination:
            return True
        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)
    return False

print(valid_path(6, [[0,1],[0,2],[3,5],[5,4],[4,3]], 0, 5))                   # False
print(valid_path(6, [[0,1],[0,2],[1,2],[2,3],[3,5],[5,4],[4,3]], 0, 5))       # True

# Time Complexity: O(V + E) - Builds the undirected defaultdict adjacency list from all E edges in O(E) time, then BFS enqueues and dequeues each reachable vertex (<= V) once via deque.popleft() and scans its incident edges.
# Space Complexity: O(V + E) - Allocates the adjacency list graph holding up to V keys and 2E neighbour entries, plus the visited set and BFS deque holding up to O(V) vertices.
```

```javascript
function validPath(n, edges, source, destination) {   // O(V + E) time, O(V + E) space
  const graph = new Map();
  for (const [a, b] of edges) {
    if (!graph.has(a)) graph.set(a, []);
    if (!graph.has(b)) graph.set(b, []);
    graph.get(a).push(b);
    graph.get(b).push(a);
  }

  const visited = new Set([source]);
  const queue = [source];
  let head = 0;                        // index, not shift() - keeps it O(1)
  while (head < queue.length) {
    const node = queue[head++];
    if (node === destination) return true;
    for (const neighbor of graph.get(node) || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
  return false;
}

console.log(validPath(6, [[0,1],[0,2],[3,5],[5,4],[4,3]], 0, 5));                 // false
console.log(validPath(6, [[0,1],[0,2],[1,2],[2,3],[3,5],[5,4],[4,3]], 0, 5));     // true

// Time Complexity: O(V + E) - Populates the adjacency Map over E edges in O(E) time, then BFS advances the head pointer in O(1) (avoiding O(V) shift()) across at most V vertices and 2E adjacency entries.
// Space Complexity: O(V + E) - The adjacency Map stores up to V vertex arrays and 2E endpoints, while visited and the head-indexed queue array each hold at most V vertices.
```

```java
public static boolean validPath(int n, int[][] edges, int source, int destination) {
    // O(V + E) time, O(V + E) space. Plain BFS reachability - no distances needed.
    if (source == destination) return true;
    Map<Integer, List<Integer>> graph = new HashMap<>();
    for (int[] edge : edges) {
        graph.computeIfAbsent(edge[0], k -> new ArrayList<>()).add(edge[1]);
        graph.computeIfAbsent(edge[1], k -> new ArrayList<>()).add(edge[0]);
    }

    Set<Integer> visited = new HashSet<>();
    Queue<Integer> queue = new ArrayDeque<>();
    visited.add(source);
    queue.offer(source);

    while (!queue.isEmpty()) {
        int node = queue.poll();
        if (node == destination) return true;
        for (int neighbour : graph.getOrDefault(node, List.of())) {
            if (visited.add(neighbour)) {
                queue.offer(neighbour);
            }
        }
    }
    return false;
}

int[][] edges = {{0, 1}, {1, 2}, {2, 0}};
System.out.println(validPath(3, edges, 0, 2)); // true

// Time Complexity: O(V + E) - Constructs the HashMap adjacency list from E edges in O(E) average time, then BFS polls each reachable vertex at most once from ArrayDeque and inspects its adjacency list.
// Space Complexity: O(V + E) - Stores up to V vertex entries and 2E undirected edge endpoints in graph, alongside O(V) space for the visited HashSet and ArrayDeque queue.
```

<a id="graph-traversals"></a>

#### 2. Graph Traversals & Shortest Paths

Once data sits in a graph, you need a systematic way to explore its vertices and edges without getting trapped in cycles. There are two primary strategies, and they differ by a single detail: **which vertex you take out of the waiting frontier next.**

- **Depth-first search (DFS)** — Dive as deep as possible down one branch, then back up and try the next. Uses a **stack**, or plain recursion. Good for "does a path exist?", cycle detection and connected components.
- **Breadth-first search (BFS)** — Visit every immediate neighbour first, then everything two steps away, and so on. Uses a **queue**. Good for "fewest moves" and shortest paths on unweighted graphs.

> **Analogy** 💧
>
> **Picture it — a pebble in a pond**
>
> BFS spreads outward in expanding rings, finishing every point at distance 1 before touching anything at distance 2. That is exactly why the first time it reaches your target, it has arrived by the shortest route.

> **Warning**
>
> The one thing you must not forget on a graph — as opposed to a tree — is the **visited set**. Graphs contain cycles, and without it your traversal loops forever.

**Q5**

*How do you traverse a graph layer-by-layer using breadth-first search (BFS)?*

#### 1. Breadth-first search
Initialize a FIFO queue with the starting node and track visited vertices in a set; repeatedly dequeue the oldest node, process it, and enqueue all unvisited neighbors, exploring vertices in order of increasing distance in `O(V + E)` time and `O(V)` space for the visited set, queue, and traversal order.



```python
from collections import deque

def bfs(graph, start):
    """Queue -> oldest first -> explores level by level. O(V + E) time, O(V) space."""
    visited = {start}
    q = deque([start])
    order = []

    while q:
        node = q.popleft()              # OLDEST first
        order.append(node)
        for neighbour in graph[node]:
            if neighbour not in visited:
                visited.add(neighbour)  # mark on ENQUEUE, or it enters twice
                q.append(neighbour)
    return order

# Time Complexity: O(V + E) - Because neighbours are added to visited on enqueue, each reachable vertex (<= V) is pushed and popped via deque.popleft() once in O(1) time and each outgoing edge (<= E, or 2E undirected) is checked once.
# Space Complexity: O(V) - Given the input adjacency list graph, the visited set, deque q, and returned order list each store at most V vertices.
```

```javascript
function bfs(graph, start) {            // O(V + E) time, O(V) space: queue -> level by level
  const visited = new Set([start]);
  const queue = [start];
  const order = [];
  let head = 0;                         // index, not shift() - keeps it O(1)

  while (head < queue.length) {
    const node = queue[head++];         // OLDEST first
    order.push(node);
    for (const neighbour of graph.get(node) ?? []) {
      if (visited.has(neighbour)) continue;
      visited.add(neighbour);           // mark on ENQUEUE
      queue.push(neighbour);
    }
  }
  return order;
}

// Time Complexity: O(V + E) - Marking visited on enqueue ensures each reachable vertex enters queue once, is dequeued via queue[head++] in O(1) time, and has its outgoing adjacency list scanned once.
// Space Complexity: O(V) - Even though queue retains already-read slots behind head, each vertex is pushed at most once so queue, visited, and order each hold at most V entries.
```

```java
public static List<String> bfs(Map<String, List<String>> graph, String start) {
    // Queue -> oldest first -> explores level by level. O(V + E) time, O(V) space.
    Set<String> visited = new HashSet<>();
    Queue<String> q = new ArrayDeque<>();
    List<String> order = new ArrayList<>();

    visited.add(start);
    q.offer(start);

    while (!q.isEmpty()) {
        String node = q.poll();             // OLDEST first
        order.add(node);
        for (String neighbour : graph.getOrDefault(node, List.of())) {
            if (visited.add(neighbour)) {
                q.offer(neighbour);
            }
        }
    }
    return order;
}

Map<String, List<String>> network = Map.of(
    "A", List.of("B", "C"),
    "B", List.of("A", "D"),
    "C", List.of("A", "D", "E"),
    "D", List.of("B", "C"),
    "E", List.of("C")
);
System.out.println(bfs(network, "A"));      // [A, B, C, D, E]

// Time Complexity: O(V + E) - Each reachable vertex is added to visited and offered/polled from ArrayDeque q once in O(1) average time while iterating over its incident edges once.
// Space Complexity: O(V) - The visited HashSet, ArrayDeque q, and returned order ArrayList each store at most V vertex Strings.
```

> **Interactive animation:** `graph-traversal` (option=bfs) — rendered by the page script in the HTML version.

**Q6**

*How do you traverse deep into a graph iteratively using a stack (DFS)?*

#### 1. Depth-first search (iterative)
Swap the BFS queue for a LIFO stack. By taking the *newest* item instead of the oldest, the same loop dives down a single branch instead of spreading in rings. Pushing neighbours in reverse ensures they pop in identical order to the recursive walk. Each reachable vertex is expanded once in `O(V + E)` time; because vertices are marked visited when popped rather than pushed, the stack can hold up to `O(E)` duplicate pending entries on dense graphs (`O(V + E)` worst-case auxiliary space).



```python
def dfs_iterative(graph, start):
    """Stack -> newest first -> dives down one branch. O(V + E) time, O(V + E) space."""
    visited = set()
    stack = [start]
    order = []

    while stack:
        node = stack.pop()                  # NEWEST first
        if node in visited:
            continue
        visited.add(node)
        order.append(node)
        for neighbour in reversed(graph[node]):
            if neighbour not in visited:
                stack.append(neighbour)
    return order

# Time Complexity: O(V + E) - Each reachable vertex is marked visited on its first pop and expands its adjacency list (via O(1) reversed iterator) once, pushing at most one stack entry per incident edge so stale duplicates are skipped in O(1) each.
# Space Complexity: O(V + E) - visited and order hold at most V vertices, while lazy visited marking on pop (rather than push) allows up to O(E) duplicate pending entries on stack in dense graphs.
```

```javascript
function dfsIterative(graph, start) {       // O(V + E) time, O(V + E) space: stack -> dive deep
  const visited = new Set();
  const stack = [start];
  const order = [];

  while (stack.length) {
    const node = stack.pop();               // NEWEST first
    if (visited.has(node)) continue;
    visited.add(node);
    order.push(node);
    const neighbours = graph.get(node) ?? [];
    for (let i = neighbours.length - 1; i >= 0; i--) {
      if (!visited.has(neighbours[i])) stack.push(neighbours[i]);
    }
  }
  return order;
}

// Time Complexity: O(V + E) - Every reachable vertex passes the !visited.has(node) check at most once when popped, scanning its neighbours in reverse once and pushing at most O(E) total stack entries.
// Space Complexity: O(V + E) - visited and order hold up to V vertices, whereas marking visited on pop means multiple neighbours can push the same unvisited vertex onto stack up to O(E) entries in dense graphs.
```

```java
public static List<String> dfsIterative(Map<String, List<String>> graph, String start) {
    // Stack -> newest first -> dives down one branch. O(V + E) time, O(V + E) space.
    Set<String> visited = new HashSet<>();
    Deque<String> stack = new ArrayDeque<>();
    List<String> order = new ArrayList<>();

    stack.push(start);

    while (!stack.isEmpty()) {
        String node = stack.pop();          // NEWEST first
        if (!visited.add(node)) continue;
        order.add(node);

        List<String> neighbours = graph.getOrDefault(node, List.of());
        for (int i = neighbours.size() - 1; i >= 0; i--) {
            String neighbour = neighbours.get(i);
            if (!visited.contains(neighbour)) {
                stack.push(neighbour);
            }
        }
    }
    return order;
}

Map<String, List<String>> treeNet = Map.of(
    "A", List.of("B", "C"),
    "B", List.of("D", "E"),
    "C", List.of("F"),
    "D", List.of(), "E", List.of(), "F", List.of()
);
System.out.println(dfsIterative(treeNet, "A")); // [A, B, D, E, C, F]

// Time Complexity: O(V + E) - visited.add(node) succeeds at most once per reachable vertex on pop, so each vertex's neighbour list is scanned once and at most O(E) pushes/pops occur across the whole traversal.
// Space Complexity: O(V + E) - The visited HashSet and order ArrayList hold at most V vertices, while ArrayDeque stack can accumulate up to O(E) duplicate unpopped vertex references on dense graphs.
```

> **Interactive animation:** `graph-traversal` (option=dfs) — rendered by the page script in the HTML version.

<a id="dijkstra"></a>

#### 2. Dijkstra's algorithm — shortest path with costs

BFS finds the fewest *hops*. When edges have costs — kilometres, minutes, money — you need **Dijkstra**. It keeps a **min-heap** (priority queue) of the cheapest place to go next, and **relaxes** edges as it goes: whenever a shortcut is found, the recorded cost is lowered. With a binary min-heap and lazy deletion, Dijkstra runs in `O((V + E) log V)` time (on simple graphs) and uses `O(V + E)` auxiliary space (`O(V)` for distance/visited maps plus up to `O(E)` queued heap entries). This is what powers Google Maps.

> **Interactive animation:** `dijkstra` — rendered by the page script in the HTML version.

> **Key idea**
>
> Dijkstra only works because every weight is **non-negative** — that guarantees a settled node can never be improved later, since a detour only ever adds cost. With negative edges the logic collapses and you need Bellman-Ford instead.

**Dijkstra with a priority queue**

```python
            import heapq
            from collections import defaultdict

            def dijkstra(graph, start):
                """graph: {node: [(neighbour, weight)]}. O((V + E) log V) time, O(V + E) space."""
                dist = defaultdict(lambda: float("inf"))
                dist[start] = 0
                prev = {}
                visited = set()
                pq = [(0, start)]           # (distance, node) - the heap orders by distance

                while pq:
                    d, node = heapq.heappop(pq)
                    if node in visited:
                        continue            # a stale entry from an earlier, worse path
                    visited.add(node)       # this distance is now final

                    for neighbour, weight in graph[node]:
                        candidate = d + weight
                        if candidate < dist[neighbour]:     # relax
                            dist[neighbour] = candidate
                            prev[neighbour] = node
                            heapq.heappush(pq, (candidate, neighbour))
                            # We do not remove the old entry; we just skip it above.
                            # This "lazy deletion" is simpler and still O(E log V).

                return dict(dist), prev

            def rebuild_path(prev, start, goal):
                path, node = [], goal
                while node != start:
                    path.append(node)
                    node = prev.get(node)
                    if node is None:
                        return None         # unreachable
                path.append(start)
                return path[::-1]

            graph = {
                "A": [("B", 4), ("C", 2)],
                "B": [("A", 4), ("C", 1), ("D", 5)],
                "C": [("A", 2), ("B", 1), ("D", 8), ("F", 10)],
                "D": [("B", 5), ("C", 8), ("E", 2), ("F", 6)],
                "E": [("D", 2), ("F", 3)],
                "F": [("C", 10), ("D", 6), ("E", 3)],
            }
            dist, prev = dijkstra(graph, "A")
            print(dist["F"])                            # 12
            print(rebuild_path(prev, "A", "F"))         # ['A', 'C', 'B', 'D', 'F']

# Time Complexity: O((V + E) log V) dijkstra (O((V + E) log E) multigraph); O(V) rebuild_path - With lazy deletion, pq holds at most O(E) entries, performing up to O(E) heappush and heappop calls at O(log E) = O(log V) each on simple graphs; rebuild_path walks and reverses at most V prev links in O(V) time.
# Space Complexity: O(V + E) - dist, prev, visited, and the rebuilt path list each hold at most O(V) vertices, while the lazy-deletion min-heap pq can store up to O(E) stale/candidate (distance, node) tuples.
```

```javascript
            // Uses the Heap class from section 19.
            function dijkstra(graph, start) {       // O((V + E) log V) time, O(V + E) space
              const dist = new Map([[start, 0]]);
              const prev = new Map();
              const visited = new Set();
              const pq = new Heap((a, b) => a[0] - b[0]);   // [distance, node]
              pq.push([0, start]);

              while (pq.size) {
                const [d, node] = pq.pop();
                if (visited.has(node)) continue;    // stale entry - lazy deletion
                visited.add(node);                  // distance is now final

                for (const [neighbour, weight] of graph.get(node) ?? []) {
                  const candidate = d + weight;
                  if (candidate < (dist.get(neighbour) ?? Infinity)) {   // relax
                    dist.set(neighbour, candidate);
                    prev.set(neighbour, node);
                    pq.push([candidate, neighbour]);
                  }
                }
              }
              return { dist, prev };
            }

            function rebuildPath(prev, start, goal) {
              const path = [];
              let node = goal;
              while (node !== start) {
                path.push(node);
                node = prev.get(node);
                if (node === undefined) return null;    // unreachable
              }
              path.push(start);
              return path.reverse();
            }

            const graph = new Map([
              ["A", [["B", 4], ["C", 2]]],
              ["B", [["A", 4], ["C", 1], ["D", 5]]],
              ["C", [["A", 2], ["B", 1], ["D", 8], ["F", 10]]],
              ["D", [["B", 5], ["C", 8], ["E", 2], ["F", 6]]],
              ["E", [["D", 2], ["F", 3]]],
              ["F", [["C", 10], ["D", 6], ["E", 3]]],
            ]);
            const { dist, prev } = dijkstra(graph, "A");
            console.log(dist.get("F"));                     // 12
            console.log(rebuildPath(prev, "A", "F"));       // ['A','C','B','D','F']

// Time Complexity: O((V + E) log V) dijkstra (O((V + E) log E) multigraph); O(V) rebuildPath - Each edge relaxation pushes at most one [candidate, neighbour] pair into the min-heap pq, yielding at most O(V + E) heap push/pop operations of cost O(log E) = O(log V) on simple graphs, plus O(V) for rebuildPath.
// Space Complexity: O(V + E) - The dist and prev Maps, visited Set, and path array each use O(V) space, while lazy deletion allows up to O(E) queued [distance, node] entries in pq.
```

```java
record Edge(String to, int weight) {}
record NodeDist(String node, int dist) implements Comparable<NodeDist> {
    @Override
    public int compareTo(NodeDist o) {
        return Integer.compare(this.dist, o.dist);
    }
}

public static Map<String, Integer> dijkstra(Map<String, List<Edge>> graph, String start) {
    // Dijkstra with min-heap: O((V + E) log V) time, O(V + E) space
    Map<String, Integer> dist = new HashMap<>();
    dist.put(start, 0);
    Set<String> visited = new HashSet<>();
    PriorityQueue<NodeDist> pq = new PriorityQueue<>();
    pq.offer(new NodeDist(start, 0));

    while (!pq.isEmpty()) {
        NodeDist curr = pq.poll();
        String node = curr.node();
        int d = curr.dist();

        if (!visited.add(node)) continue;   // stale entry from worse path

        for (Edge edge : graph.getOrDefault(node, List.of())) {
            int candidate = d + edge.weight();
            if (candidate < dist.getOrDefault(edge.to(), Integer.MAX_VALUE)) {
                dist.put(edge.to(), candidate);
                pq.offer(new NodeDist(edge.to(), candidate));
            }
        }
    }
    return dist;
}

Map<String, List<Edge>> graph = Map.of(
    "A", List.of(new Edge("B", 4), new Edge("C", 2)),
    "C", List.of(new Edge("B", 1), new Edge("D", 5)),
    "B", List.of(new Edge("D", 1)),
    "D", List.of()
);
System.out.println(dijkstra(graph, "A"));   // {A=0, B=3, C=2, D=4}

// Time Complexity: O((V + E) log V) (O((V + E) log E) on multigraphs) - Each vertex is settled once via visited.add(node) and each edge relaxation offers at most one NodeDist to PriorityQueue pq, giving O(V + E) heap operations at O(log E) = O(log V) each on simple graphs.
// Space Complexity: O(V + E) - The dist HashMap and visited HashSet store up to V vertices, while PriorityQueue pq with lazy deletion can hold up to O(E) pending NodeDist records.
```

---

<a id="unit-4"></a>

## Unit 4 — Core Algorithms & Basic Recap

Structures hold the data. Algorithms are the disciplined, step-by-step methods for working with it.

<a id="10-searching"></a>

## 10. Searching

1. **Linear search** — `O(n)` time, `O(1)` auxiliary space. Check every item one by one with a single loop index. Slow, but it is the only option on unsorted data.
2. **Binary search** — `O(log n)` time, `O(1)` auxiliary space iteratively (`O(log n)` call-stack space if written recursively). Requires **sorted** data: open in the middle, decide whether the target is left or right, throw the other half away, and repeat.

> **Analogy** 📖
>
> **Picture it — a dictionary**
>
> Looking for "monsoon", you do not start at "aardvark". You flip to the middle, land on "K", and instantly discard the first half of the book. Finding one word among 100,000 takes about **17 steps**.

> **Interactive animation:** `binary-search` — rendered by the page script in the HTML version.

**Q1**

*How do you implement binary search iteratively on a sorted array?*

#### 1. Binary search
Given a sorted array and a target value, repeatedly compare the target against the middle element; adjust the low or high pointer to halve the remaining search space on every iteration, achieving `O(log n)` time with `O(1)` auxiliary space.


```python
def binary_search(nums, target):
    """Index of target, or -1. Requires a SORTED list."""
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2   # overflow-safe midpoint, good habit
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1            # discard mid and everything left of it
        else:
            hi = mid - 1            # discard mid and everything right of it
    return -1

print(binary_search([2, 5, 8, 12, 16, 23, 38, 56, 72, 91], 72))   # 8

# Time Complexity: O(log n) - Each while-loop iteration compares nums[mid] against target and halves the [lo, hi] interval via lo = mid + 1 or hi = mid - 1, taking at most floor(log2(n)) + 1 iterations.
# Space Complexity: O(1) - Iterative search maintains only three scalar index variables (lo, hi, mid) with no recursion stack or auxiliary data structures.
```

```javascript
function binarySearch(nums, target) {   // needs a SORTED array
  let lo = 0;
  let hi = nums.length - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);  // overflow-safe midpoint
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;   // drop the left half
    else hi = mid - 1;                      // drop the right half
  }
  return -1;
}

console.log(binarySearch([2, 5, 8, 12, 16, 23, 38, 56, 72, 91], 72));  // 8

// Time Complexity: O(log n) - The while (lo <= hi) loop discards half of the active [lo, hi] index range on every comparison, bounding work to at most floor(log2(n)) + 1 constant-time steps.
// Space Complexity: O(1) - Uses only three primitive index variables (lo, hi, mid) in place without recursion or extra allocations.
```

```java
public static int binarySearch(int[] nums, int target) {
    // Index of target, or -1. Requires a SORTED array. O(log n) time, O(1) space.
    int lo = 0, hi = nums.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;       // overflow-safe midpoint
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}

System.out.println(binarySearch(new int[]{-1, 0, 3, 5, 9, 12}, 9)); // 4
System.out.println(binarySearch(new int[]{-1, 0, 3, 5, 9, 12}, 2)); // -1

// Time Complexity: O(log n) - Each pass of while (lo <= hi) halves the remaining [lo, hi] search range around mid, performing at most floor(log2(n)) + 1 comparisons.
// Space Complexity: O(1) - Only three primitive int variables (lo, hi, mid) are allocated; no call stack recursion or extra arrays are used.
```

**Q2**

*Given a sorted list of lowercase letters and a `target` letter, return the smallest letter in the list that is strictly greater than `target`. If there is none, wrap around and return the first letter. `["c", "f", "j"]` with `"c"` → `"f"`; with `"j"` → `"c"`.*

#### 1. Next greatest letter by binary search
A linear scan works but ignores the sorting. Binary search for the **first position whose letter is greater than the target**: whenever `letters[mid] <= target`, the answer lies strictly right of `mid`; otherwise `mid` itself might be it, so keep it in range. If `lo` runs off the end, nothing was larger, and `lo % len(letters)` wraps back to index `0`. Halving the search range each step runs in `O(log n)` time with `O(1)` auxiliary space.


```python
def next_greatest_letter(letters, target):
    """O(log n) time, O(1) space. First letter strictly greater than target, wrapping around."""
    lo, hi = 0, len(letters)
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if letters[mid] <= target:
            lo = mid + 1            # mid is too small - the answer is to its right
        else:
            hi = mid                # mid might BE the answer - keep it in range
    return letters[lo % len(letters)]   # off the end wraps back to the first letter

print(next_greatest_letter(["c", "f", "j"], "a"))   # c
print(next_greatest_letter(["c", "f", "j"], "c"))   # f
print(next_greatest_letter(["c", "f", "j"], "j"))   # c  (wrapped around)

# Time Complexity: O(log n) - Binary search over the half-open range [0, len(letters)) halves hi - lo on every step (lo = mid + 1 or hi = mid), followed by an O(1) modulo index lookup.
# Space Complexity: O(1) - Tracks only three scalar integer indices (lo, hi, mid) without copying letters or recursing.
```

```javascript
function nextGreatestLetter(letters, target) {   // O(log n) time, O(1) space
  let lo = 0, hi = letters.length;
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (letters[mid] <= target) lo = mid + 1;    // too small - answer is to the right
    else hi = mid;                               // mid might be the answer
  }
  return letters[lo % letters.length];           // off the end wraps to the first letter
}

console.log(nextGreatestLetter(["c", "f", "j"], "a"));   // c
console.log(nextGreatestLetter(["c", "f", "j"], "c"));   // f
console.log(nextGreatestLetter(["c", "f", "j"], "j"));   // c

// Time Complexity: O(log n) - The while (lo < hi) loop halves the candidate range [lo, hi) on each character comparison and finishes with a single O(1) modulo wrap-around.
// Space Complexity: O(1) - Uses only scalar index variables (lo, hi, mid) with no recursion or auxiliary arrays.
```

```java
public static char nextGreatestLetter(char[] letters, char target) { // O(log n) time, O(1) space
    int lo = 0, hi = letters.length;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (letters[mid] <= target) {
            lo = mid + 1;                   // mid is too small
        } else {
            hi = mid;                       // mid might BE the answer
        }
    }
    return letters[lo % letters.length];    // off the end wraps to first letter
}

System.out.println(nextGreatestLetter(new char[]{'c', 'f', 'j'}, 'a')); // 'c'
System.out.println(nextGreatestLetter(new char[]{'c', 'f', 'j'}, 'c')); // 'f'

// Time Complexity: O(log n) - Repeatedly bisects [0, letters.length) in while (lo < hi) by updating lo = mid + 1 or hi = mid, converging in O(log n) comparisons plus an O(1) modulo return.
// Space Complexity: O(1) - Allocates only three primitive int variables (lo, hi, mid) and zero auxiliary data structures.
```

**Q3**

*Given a sorted array of distinct integers and a target, return the index if the target is found; otherwise return the index where it would be inserted to keep the array sorted.*

#### 1. Search insert position
Plain binary search with one twist: instead of returning `-1` on failure, `lo` converges, by the time the loop ends, on exactly the first position where the target could be inserted without breaking the order — every value skipped on the left was smaller. Runs in `O(log n)` time with `O(1)` auxiliary space.


```python
def search_insert(nums, target):
    """O(log n) time, O(1) space. lo lands on the insertion point even when the target is absent."""
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return lo                       # every value before lo was smaller than target

print(search_insert([1, 3, 5, 6], 5))   # 2  (found)
print(search_insert([1, 3, 5, 6], 2))   # 1  (would be inserted here)

# Time Complexity: O(log n) - Standard iterative binary search halves the [lo, hi] range each iteration until target is matched or lo crosses hi, taking at most floor(log2(n)) + 1 steps.
# Space Complexity: O(1) - Uses only three integer pointers (lo, hi, mid) in constant memory.
```

```javascript
function searchInsert(nums, target) {   // O(log n) time, O(1) space
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return lo;                            // every value before lo was smaller
}

console.log(searchInsert([1, 3, 5, 6], 5));   // 2
console.log(searchInsert([1, 3, 5, 6], 2));   // 1

// Time Complexity: O(log n) - Each iteration of while (lo <= hi) halves the remaining subarray via lo = mid + 1 or hi = mid - 1, converging on the match or insertion index in O(log n) steps.
// Space Complexity: O(1) - Only three scalar variables (lo, hi, mid) are maintained throughout the loop.
```

```java
public static int searchInsert(int[] nums, int target) { // O(log n) time, O(1) space
    int lo = 0, hi = nums.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return lo;                              // lo lands on insertion point
}

System.out.println(searchInsert(new int[]{1, 3, 5, 6}, 5)); // 2
System.out.println(searchInsert(new int[]{1, 3, 5, 6}, 2)); // 1
System.out.println(searchInsert(new int[]{1, 3, 5, 6}, 7)); // 4

// Time Complexity: O(log n) - Halves the [lo, hi] index interval on every comparison in while (lo <= hi), finding either target or its sorted insertion index lo in at most floor(log2(n)) + 1 iterations.
// Space Complexity: O(1) - Requires only three primitive int variables (lo, hi, mid) and no extra memory.
```

**Q4**

*You call a remote `is_bad_version(version)` check that returns whether a given version is bad. Every version after the first bad one is bad too. Find the first bad version while calling the check as few times as possible.*

#### 1. First bad version by binary search on the answer
Binary search over the **answer space** rather than an array — the results are monotonic (good, good, …, bad, bad), so halving the range of candidate versions each time still eliminates half the remaining possibilities, converging in `O(log n)` API calls (`O(log n)` time assuming an `O(1)` check) with `O(1)` auxiliary space instead of checking every version.


```python
def first_bad_version(n, is_bad_version):
    """O(log n) calls/time, O(1) space. Binary search over a monotonic true/false answer, not an array."""
    lo, hi = 1, n
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if is_bad_version(mid):
            hi = mid                # mid might BE the first bad one - keep it in range
        else:
            lo = mid + 1            # mid is good, the answer is strictly after it
    return lo

is_bad = lambda v: v >= 4            # versions 4, 5, 6, ... are bad
print(first_bad_version(6, is_bad))  # 4

# Time Complexity: O(log n) - Bisects the version interval [1, n] on each while (lo < hi) iteration, making ceil(log2(n)) calls to is_bad_version (O(log n) time assuming an O(1) predicate).
# Space Complexity: O(1) - Searches directly over the integer range [1, n] using only three scalar variables (lo, hi, mid) without materializing a version list.
```

```javascript
function firstBadVersion(n, isBadVersion) {   // O(log n) calls/time, O(1) space
  let lo = 1, hi = n;
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (isBadVersion(mid)) hi = mid;    // mid might be the first bad one
    else lo = mid + 1;                 // mid is good, answer is strictly after it
  }
  return lo;
}

console.log(firstBadVersion(6, (v) => v >= 4));   // 4

// Time Complexity: O(log n) - Halves the candidate version range [1, n] on every while (lo < hi) step via hi = mid or lo = mid + 1, invoking isBadVersion ceil(log2(n)) times.
// Space Complexity: O(1) - Maintains only three numeric variables (lo, hi, mid) with no array allocation or recursion.
```

```java
public static int firstBadVersion(int n, java.util.function.IntPredicate isBadVersion) {
    // O(log n) calls/time, O(1) space. Binary search over monotonic answer space.
    int lo = 1, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (isBadVersion.test(mid)) {
            hi = mid;                       // mid might BE first bad version
        } else {
            lo = mid + 1;                   // mid is good, answer is after it
        }
    }
    return lo;
}

java.util.function.IntPredicate isBad = v -> v >= 4;
System.out.println(firstBadVersion(6, isBad)); // 4

// Time Complexity: O(log n) - Binary search over [1, n] shrinks hi - lo by half per iteration, calling isBadVersion.test(mid) ceil(log2(n)) times (O(log n) time assuming an O(1) check).
// Space Complexity: O(1) - Uses only three primitive int variables (lo, hi, mid) with zero auxiliary heap memory.
```

<a id="11-sorting"></a>

## 11. Sorting

You will rarely write a sort in production — both languages ship excellent ones. You learn them because they are the clearest demonstration of algorithmic technique: one task, solved six ways, with the trade-offs on display. Below, each algorithm is animated step by step alongside its core mechanism.

#### 1. Bubble sort

Compare adjacent elements and swap them if they are out of order, repeating until the array is sorted. After pass `k`, the largest `k` values are parked at the end. `O(n²)` worst/average time, `O(n)` best-case time on already-sorted data (via early exit when a pass makes zero swaps), and `O(1)` auxiliary space (in-place, stable).

> **Interactive animation:** `sorting` (option=bubble) — rendered by the page script in the HTML version.

**Bubble sort**

```python
def bubble_sort(nums):
    """O(n^2) worst/average, O(n) best time; O(1) space. In-place, stable."""
    n = len(nums)
    swapped = True
    while swapped:
        swapped = False
        for i in range(n - 1):
            if nums[i] > nums[i + 1]:
                nums[i], nums[i + 1] = nums[i + 1], nums[i]
                swapped = True
        n -= 1
    return nums

print(bubble_sort([38, 12, 47, 5, 29]))          # [5, 12, 29, 38, 47]

# Time Complexity: O(n^2) average/worst, O(n) best - Up to n passes scan the shrinking unsorted prefix of length n - 1 down to 1 for n(n - 1)/2 comparisons in average/worst cases; on an already-sorted list swapped stays False and exits after one O(n) pass.
# Space Complexity: O(1) - Swaps adjacent elements of nums in place using only scalar variables (n, swapped, i).
```

```javascript
function bubbleSort(nums) {             // O(n^2) worst/avg, O(n) best time, O(1) space, stable
  let n = nums.length;
  let swapped = true;
  while (swapped) {
    swapped = false;
    for (let i = 0; i + 1 < n; i++) {
      if (nums[i] > nums[i + 1]) {
        [nums[i], nums[i + 1]] = [nums[i + 1], nums[i]];
        swapped = true;
      }
    }
    n--;
  }
  return nums;
}

console.log(bubbleSort([38, 12, 47, 5, 29]));      // [5, 12, 29, 38, 47]

// Time Complexity: O(n^2) average/worst, O(n) best - The outer while (swapped) loop runs up to n passes of the inner for loop (totaling n(n - 1)/2 adjacent comparisons), but terminates after a single O(n) pass when the array is already sorted.
// Space Complexity: O(1) - Mutates nums in place using only scalar state (n, swapped, i) and constant-size destructuring swaps.
```

```java
public static void bubbleSort(int[] nums) { // O(n^2) worst/avg, O(n) best time; O(1) space. In-place, stable.
    int n = nums.length;
    boolean swapped = true;
    while (swapped) {
        swapped = false;
        for (int i = 0; i < n - 1; i++) {
            if (nums[i] > nums[i + 1]) {
                int temp = nums[i];
                nums[i] = nums[i + 1];
                nums[i + 1] = temp;
                swapped = true;
            }
        }
        n--;
    }
}

int[] nums = {38, 12, 47, 5, 29};
bubbleSort(nums);
System.out.println(Arrays.toString(nums));  // [5, 12, 29, 38, 47]

// Time Complexity: O(n^2) average/worst, O(n) best - Nested while (swapped) and for (i < n - 1) loops perform up to n(n - 1)/2 comparisons and swaps in worst/average cases, or just n - 1 comparisons in O(n) time when already sorted.
// Space Complexity: O(1) - Sorts nums in place with only primitive local variables (n, swapped, i, temp).
```

#### 2. Selection sort

Repeatedly find the minimum element in the unsorted suffix and swap it into place. At most `n - 1` swaps total — the fewest writes of any comparison sort. Always `O(n²)` time (comparisons in best, average, and worst cases) with `O(n)` writes and `O(1)` auxiliary space (in-place, not stable).

> **Interactive animation:** `sorting` (option=selection) — rendered by the page script in the HTML version.

**Selection sort**

```python
def selection_sort(nums):
    """O(n^2) time (comparisons), O(n) swaps, O(1) space. In place, not stable."""
    n = len(nums)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if nums[j] < nums[min_idx]:
                min_idx = j
        if min_idx != i:
            nums[i], nums[min_idx] = nums[min_idx], nums[i]
    return nums

print(selection_sort([38, 12, 47, 5, 29]))       # [5, 12, 29, 38, 47]

# Time Complexity: O(n^2) - For each i from 0 to n - 2, the inner loop unconditionally scans j from i + 1 to n - 1, performing exactly n(n - 1)/2 comparisons in best, average, and worst cases (with at most n - 1 swaps).
# Space Complexity: O(1) - Swaps elements in place inside nums using only four scalar integers (n, i, j, min_idx).
```

```javascript
function selectionSort(nums) {          // O(n^2) time, O(n) swaps, O(1) space
  const n = nums.length;
  for (let i = 0; i < n - 1; i++) {
    let min = i;
    for (let j = i + 1; j < n; j++) {
      if (nums[j] < nums[min]) min = j;
    }
    if (min !== i) [nums[i], nums[min]] = [nums[min], nums[i]];
  }
  return nums;
}

console.log(selectionSort([38, 12, 47, 5, 29]));   // [5, 12, 29, 38, 47]

// Time Complexity: O(n^2) - Nested for loops always inspect every pair (i, j) with i < j, doing n(n - 1)/2 comparisons regardless of initial order and at most n - 1 swaps.
// Space Complexity: O(1) - Operates in place on nums using only scalar loop and index variables (n, i, j, min).
```

```java
public static void selectionSort(int[] nums) { // O(n^2) time, O(n) swaps, O(1) space. In place.
    int n = nums.length;
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (nums[j] < nums[minIdx]) minIdx = j;
        }
        if (minIdx != i) {
            int temp = nums[i];
            nums[i] = nums[minIdx];
            nums[minIdx] = temp;
        }
    }
}

int[] nums = {38, 12, 47, 5, 29};
selectionSort(nums);
System.out.println(Arrays.toString(nums));  // [5, 12, 29, 38, 47]

// Time Complexity: O(n^2) - The outer loop (n - 1 iterations) and inner suffix scan (n - 1 - i iterations) always execute n(n - 1)/2 comparisons across all inputs, performing at most n - 1 swaps.
// Space Complexity: O(1) - Sorts nums in place using only five primitive int variables (n, i, j, minIdx, temp).
```

#### 3. Insertion sort

Build the sorted array one element at a time, sliding each new item leftward into its proper position like cards in your hand. `O(n²)` worst/average time, `O(n)` best-case and nearly-sorted time with small constants, and `O(1)` auxiliary space (in-place, stable).

> **Interactive animation:** `sorting` (option=insertion) — rendered by the page script in the HTML version.

**Insertion sort**

```python
def insertion_sort(nums):
    """O(n^2) worst/average, O(n) best time; O(1) space. In-place, stable."""
    for i in range(1, len(nums)):
        key = nums[i]
        j = i - 1
        while j >= 0 and nums[j] > key:
            nums[j + 1] = nums[j]
            j -= 1
        nums[j + 1] = key
    return nums

print(insertion_sort([38, 12, 47, 5, 29]))       # [5, 12, 29, 38, 47]

# Time Complexity: O(n^2) average/worst, O(n) best - The outer loop runs n - 1 times while the inner while loop shifts elements greater than key right; reverse-sorted input shifts up to n(n - 1)/2 items (O(n^2)), whereas already-sorted input does 0 shifts (O(n)).
# Space Complexity: O(1) - Shifts values directly within nums using only three scalar variables (i, key, j).
```

```javascript
function insertionSort(nums) {          // O(n^2) worst/avg, O(n) best time, O(1) space, stable
  for (let i = 1; i < nums.length; i++) {
    const key = nums[i];
    let j = i - 1;
    while (j >= 0 && nums[j] > key) {
      nums[j + 1] = nums[j];
      j--;
    }
    nums[j + 1] = key;
  }
  return nums;
}

console.log(insertionSort([38, 12, 47, 5, 29]));   // [5, 12, 29, 38, 47]

// Time Complexity: O(n^2) average/worst, O(n) best - Each of the n - 1 outer iterations shifts up to i larger elements right in the while loop, costing O(n^2) on random or reversed arrays and O(n) when nums[j] <= key holds immediately on sorted input.
// Space Complexity: O(1) - Mutates nums in place using only scalar variables (i, key, j) with no extra buffers.
```

```java
public static void insertionSort(int[] nums) { // O(n^2) worst/avg, O(n) best time; O(1) space. In place, stable.
    for (int i = 1; i < nums.length; i++) {
        int key = nums[i];
        int j = i - 1;
        while (j >= 0 && nums[j] > key) {
            nums[j + 1] = nums[j];
            j--;
        }
        nums[j + 1] = key;
    }
}

int[] nums = {38, 12, 47, 5, 29};
insertionSort(nums);
System.out.println(Arrays.toString(nums));  // [5, 12, 29, 38, 47]

// Time Complexity: O(n^2) average/worst, O(n) best - Inserts each nums[i] into the sorted prefix by shifting larger values right; takes up to n(n - 1)/2 shifts in worst/average cases and n - 1 comparisons with zero shifts in the sorted best case.
// Space Complexity: O(1) - Uses only three primitive int variables (i, key, j) while shifting elements in place.
```

#### 4. Merge sort

Divide the array in half recursively until single elements remain, then merge sorted halves back together in linear time using two pointers. Guaranteed `O(n log n)` in all cases, stable, but requires `O(n)` auxiliary space.

> **Interactive animation:** `sorting` (option=merge) — rendered by the page script in the HTML version.

**Merge sort**

```python
def merge_sort(nums):
    """Divide and conquer. O(n log n) time always, O(n) space. Stable."""
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    left = merge_sort(nums[:mid])       # solve each half
    right = merge_sort(nums[mid:])

    out, i, j = [], 0, 0
    while i < len(left) and j < len(right):      # then merge them
        if left[i] <= right[j]:
            out.append(left[i]); i += 1
        else:
            out.append(right[j]); j += 1
    return out + left[i:] + right[j:]

print(merge_sort([38, 12, 47, 5, 29]))    # [5, 12, 29, 38, 47]

# Time Complexity: O(n log n) - Recursively halves nums across ceil(log2(n)) levels; at each level, slicing nums[:mid] and nums[mid:], merging with two pointers (i, j), and concatenating out + left[i:] + right[j:] total O(n) work.
# Space Complexity: O(n) - Sliced sublists and merged out lists active along a recursion branch hold n + n/2 + n/4 + ... = O(n) elements simultaneously, alongside O(log n) recursion call-stack frames.
```

```javascript
function mergeSort(nums) {              // O(n log n) time always, O(n) space, stable
  if (nums.length <= 1) return nums;
  const mid = nums.length >> 1;
  const left = mergeSort(nums.slice(0, mid));    // solve each half
  const right = mergeSort(nums.slice(mid));

  const out = [];
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {  // then merge
    if (left[i] <= right[j]) out.push(left[i++]);
    else out.push(right[j++]);
  }
  return [...out, ...left.slice(i), ...right.slice(j)];
}

console.log(mergeSort([38, 12, 47, 5, 29]));   // [5, 12, 29, 38, 47]

// Time Complexity: O(n log n) - Splits the array across ceil(log2(n)) recursion levels, performing O(n) total work per level across nums.slice copies, the two-pointer merge loop, and spread concatenation.
// Space Complexity: O(n) - Active slice copies (left, right) and merged out arrays along the current call chain sum to O(n) space, plus O(log n) recursion stack depth.
```

```java
public static int[] mergeSort(int[] nums) { // Divide & conquer. O(n log n) time always, O(n) space. Stable.
    if (nums.length <= 1) return nums;
    int mid = nums.length / 2;
    int[] left = mergeSort(Arrays.copyOfRange(nums, 0, mid));
    int[] right = mergeSort(Arrays.copyOfRange(nums, mid, nums.length));

    int[] out = new int[nums.length];
    int i = 0, j = 0, k = 0;
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) out[k++] = left[i++];
        else out[k++] = right[j++];
    }
    while (i < left.length) out[k++] = left[i++];
    while (j < right.length) out[k++] = right[j++];
    return out;
}

int[] sorted = mergeSort(new int[]{38, 12, 47, 5, 29});
System.out.println(Arrays.toString(sorted)); // [5, 12, 29, 38, 47]

// Time Complexity: O(n log n) - Divides nums in half to depth ceil(log2(n)), with Arrays.copyOfRange and the two-pointer merge into out costing O(n) total time across all subproblems at each depth.
// Space Complexity: O(n) - Allocates left, right, and out arrays whose live sizes along any active recursion path sum to O(n), plus O(log n) call-stack frames.
```

#### 5. Quicksort

Pick a pivot element, partition smaller elements to its left and larger elements to its right, and recurse on each side. `O(n log n)` average time and `O(n²)` worst-case time. In-place two-pointer partitioning (shown in Java below) uses `O(log n)` average (`O(n)` worst-case) recursion-stack space with excellent cache performance, whereas functional list-filtering versions (shown in Python and JavaScript for readability) allocate new subarrays using `O(n)` average (`O(n²)` worst-case) extra space.

> **Interactive animation:** `sorting` (option=quick) — rendered by the page script in the HTML version.

**Quicksort**

```python
def quicksort(nums):
    """Out-of-place 3-way split. O(n log n) avg / O(n^2) worst time; O(n) avg / O(n^2) worst space."""
    if len(nums) <= 1:
        return nums
    pivot = nums[len(nums) // 2]
    smaller = [x for x in nums if x < pivot]
    equal = [x for x in nums if x == pivot]
    larger = [x for x in nums if x > pivot]
    return quicksort(smaller) + equal + quicksort(larger)

print(quicksort([38, 12, 47, 5, 29]))     # [5, 12, 29, 38, 47]

# Time Complexity: O(n log n) average, O(n^2) worst - Three list comprehensions scan all m elements of a call in O(m) time; balanced middle-pivot splits take O(log n) levels for O(n log n) average time (O(n) if all equal), while repeatedly extreme middle pivots degrade to O(n) levels and O(n^2) time.
# Space Complexity: O(n) average, O(n^2) worst - Out-of-place list comprehensions (smaller, equal, larger) stay live in each parent frame during recursion, holding n + n/2 + ... = O(n) elements on average across O(log n) frames, or n + (n - 1) + ... + 1 = O(n^2) elements in a worst-case O(n)-deep stack.
```

```javascript
function quicksort(nums) {              // out-of-place filter: O(n log n) avg / O(n^2) worst time, O(n) avg / O(n^2) worst space
  if (nums.length <= 1) return nums;
  const pivot = nums[nums.length >> 1];
  const smaller = nums.filter((x) => x < pivot);
  const equal = nums.filter((x) => x === pivot);
  const larger = nums.filter((x) => x > pivot);
  return [...quicksort(smaller), ...equal, ...quicksort(larger)];
}

console.log(quicksort([38, 12, 47, 5, 29]));   // [5, 12, 29, 38, 47]

// Time Complexity: O(n log n) average, O(n^2) worst - Three nums.filter passes and spread concatenation cost O(m) per subproblem of size m, yielding O(n log n) time across O(log n) balanced levels on average and O(n^2) if middle pivots repeatedly produce 0-vs-(m - 1) splits.
// Space Complexity: O(n) average, O(n^2) worst - Creates new smaller, equal, and larger arrays per frame instead of partitioning in place: live arrays sum to O(n) across O(log n) balanced frames on average, but reach O(n^2) total space if recursion degrades to O(n) depth.
```

```java
public static void quicksort(int[] nums) { // O(n log n) avg / O(n^2) worst time; O(log n) avg / O(n) worst stack space (in-place)
    quicksort(nums, 0, nums.length - 1);
}

private static void quicksort(int[] nums, int lo, int hi) {
    if (lo >= hi) return;
    int pivot = nums[lo + (hi - lo) / 2];
    int i = lo, j = hi;
    while (i <= j) {
        while (nums[i] < pivot) i++;
        while (nums[j] > pivot) j--;
        if (i <= j) {
            int temp = nums[i]; nums[i] = nums[j]; nums[j] = temp;
            i++; j--;
        }
    }
    quicksort(nums, lo, j);
    quicksort(nums, i, hi);
}

int[] nums = {38, 12, 47, 5, 29};
quicksort(nums);
System.out.println(Arrays.toString(nums));  // [5, 12, 29, 38, 47]

// Time Complexity: O(n log n) average, O(n^2) worst - Two-pointer Hoare partitioning scans [lo, hi] in O(hi - lo + 1) time per call; balanced splits yield O(log n) recursion levels for O(n log n) average time, while adversarial inputs where the middle pivot is repeatedly extreme take O(n) levels and O(n^2) time.
// Space Complexity: O(log n) average, O(n) worst - Partitions nums in place with O(1) primitive locals per frame, so auxiliary memory comes solely from recursion call-stack depth: O(log n) on average and O(n) in the worst case.
```

#### 6. Heapsort

Convert the array into a max-heap in place, then repeatedly swap the maximum element at the root to the end and sift down. Guaranteed `O(n log n)` time and `O(1)` auxiliary space, but not stable.

> **Interactive animation:** `sorting` (option=heap) — rendered by the page script in the HTML version.

**Heapsort**

```python
def heapsort(nums):
    """O(n log n) always, O(1) auxiliary space, not stable."""
    def sift_down(n, i):
        while True:
            largest = i
            l, r = 2 * i + 1, 2 * i + 2
            if l < n and nums[l] > nums[largest]: largest = l
            if r < n and nums[r] > nums[largest]: largest = r
            if largest == i: break
            nums[i], nums[largest] = nums[largest], nums[i]
            i = largest

    # Build max-heap in place: O(n)
    for i in range(len(nums) // 2 - 1, -1, -1):
        sift_down(len(nums), i)
    # Extract max repeatedly: O(n log n)
    for end in range(len(nums) - 1, 0, -1):
        nums[0], nums[end] = nums[end], nums[0]
        sift_down(end, 0)
    return nums

print(heapsort([38, 12, 47, 5, 29]))             # [5, 12, 29, 38, 47]

# Time Complexity: O(n log n) - Bottom-up max-heap construction runs sift_down from len(nums)//2 - 1 down to 0 in O(n) total time, followed by n - 1 root swaps and O(log n) sift_down calls for O(n log n) total time.
# Space Complexity: O(1) - Heapifies and sorts nums in place using an iterative while-True sift_down loop and scalar index variables (largest, l, r, i, end).
```

```javascript
function heapSort(nums) {               // O(n log n) always, O(1) space
  const n = nums.length;
  const siftDown = (len, i) => {
    while (true) {
      let largest = i;
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      if (l < len && nums[l] > nums[largest]) largest = l;
      if (r < len && nums[r] > nums[largest]) largest = r;
      if (largest === i) break;
      [nums[i], nums[largest]] = [nums[largest], nums[i]];
      i = largest;
    }
  };

  for (let i = (n >> 1) - 1; i >= 0; i--) siftDown(n, i);
  for (let end = n - 1; end > 0; end--) {
    [nums[0], nums[end]] = [nums[end], nums[0]];
    siftDown(end, 0);
  }
  return nums;
}

console.log(heapSort([38, 12, 47, 5, 29]));        // [5, 12, 29, 38, 47]

// Time Complexity: O(n log n) - Building the in-place max-heap from (n >> 1) - 1 down to 0 takes O(n) time, and extracting the maximum n - 1 times via O(log n) iterative siftDown calls takes O(n log n) time.
// Space Complexity: O(1) - Iterative siftDown mutates nums in place using only scalar variables (n, largest, l, r, i, end) with zero recursion or auxiliary arrays.
```

```java
public static void heapsort(int[] nums) { // O(n log n) always, O(1) auxiliary space
    int n = nums.length;
    // Build max-heap in place: O(n)
    for (int i = n / 2 - 1; i >= 0; i--) siftDown(nums, n, i);

    // Repeatedly move root (largest) to the end
    for (int end = n - 1; end > 0; end--) {
        int temp = nums[0]; nums[0] = nums[end]; nums[end] = temp;
        siftDown(nums, end, 0);
    }
}

private static void siftDown(int[] nums, int n, int i) {
    while (true) {
        int largest = i;
        int l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && nums[l] > nums[largest]) largest = l;
        if (r < n && nums[r] > nums[largest]) largest = r;
        if (largest == i) break;
        int temp = nums[i]; nums[i] = nums[largest]; nums[largest] = temp;
        i = largest;
    }
}

int[] nums = {38, 12, 47, 5, 29};
heapsort(nums);
System.out.println(Arrays.toString(nums));  // [5, 12, 29, 38, 47]

// Time Complexity: O(n log n) - Floyd bottom-up heap construction costs O(n) across n/2 iterative siftDown calls, and the extraction loop performs n - 1 root swaps each followed by an O(log n) siftDown.
// Space Complexity: O(1) - Sorts nums completely in place with an iterative siftDown helper and constant primitive int locals.
```

Two words get used constantly when comparing sorts. A sort is **stable** if items that compare equal keep their original relative order — that is what lets you sort by surname, then by department, and still have surnames ordered within each department. It is **in place** if it mutates the input array directly without allocating a second buffer (`O(1)` extra heap memory, plus `O(log n)` average / `O(n)` worst-case call-stack space for recursive in-place sorts). Merge sort is stable but not in place (`O(n)` extra space); partitioned quicksort is in place (`O(log n)` average stack space) but not stable.

> **Tip**
>
> Python's `sort()` and JavaScript's `Array.prototype.sort()` are both **Timsort** — stable, `O(n log n)` time (`O(n)` on already-sorted input), and `O(n)` worst-case auxiliary space. Use them. One trap: JavaScript's `sort()` with no comparator sorts *as strings*, so `[10, 9, 1].sort()` gives `[1, 10, 9]`. Always pass `(a, b) => a - b`.

**Q1**

*Move all the even numbers in an array to the front, followed by all the odd numbers, in place. Any order within each group is fine. `[3, 1, 2, 4]` can become `[2, 4, 3, 1]`.*

#### 1. Sort array by parity with one partition pass
Calling `sort()` with a parity key works in `O(n log n)`, but there are only **two** categories, so a full sort is overkill. This is exactly the **partition** step at the heart of quicksort: keep a `write` pointer marking where the next even number belongs, scan with `i`, and swap every even value you find down to `write`. One pass: `O(n)` time and `O(1)` auxiliary space.


```python
def sort_array_by_parity(nums):
    """O(n) time, O(1) space. One quicksort-style partition pass."""
    write = 0                       # everything before write is even
    for i in range(len(nums)):
        if nums[i] % 2 == 0:
            nums[write], nums[i] = nums[i], nums[write]
            write += 1
    return nums

print(sort_array_by_parity([3, 1, 2, 4]))   # [2, 4, 3, 1]

# Time Complexity: O(n) - A single for loop scans i across all len(nums) elements once, performing an O(1) modulo check and in-place tuple swap whenever nums[i] is even.
# Space Complexity: O(1) - Partitions nums in place using only two integer indices (write and i).
```

```javascript
function sortArrayByParity(nums) {      // O(n) time, O(1) space
  let write = 0;                        // everything before write is even
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] % 2 === 0) {
      [nums[write], nums[i]] = [nums[i], nums[write]];
      write++;
    }
  }
  return nums;
}

console.log(sortArrayByParity([3, 1, 2, 4]));   // [2, 4, 3, 1]

// Time Complexity: O(n) - Iterates i from 0 to nums.length - 1 once, executing O(1) parity checks and destructuring swaps with the write pointer.
// Space Complexity: O(1) - Reorders nums in place using only scalar pointer variables (write and i).
```

```java
public static int[] sortArrayByParity(int[] nums) { // O(n) time, O(1) space
    int write = 0;                          // everything before write is even
    for (int i = 0; i < nums.length; i++) {
        if (nums[i] % 2 == 0) {
            int temp = nums[write];
            nums[write] = nums[i];
            nums[i] = temp;
            write++;
        }
    }
    return nums;
}

int[] nums = {3, 1, 2, 4};
sortArrayByParity(nums);
System.out.println(Arrays.toString(nums));  // [2, 4, 3, 1]

// Time Complexity: O(n) - Single linear scan from i = 0 to nums.length - 1 performs O(1) parity test and three-assignment swap per even element.
// Space Complexity: O(1) - Mutates nums in place with only primitive int variables (write, i, temp).
```

**Q2**

*`nums1` has length `m + n`, with the first `m` slots holding sorted values and the last `n` slots empty (zero-filled). Merge `nums2`'s `n` sorted values into `nums1` in place so the whole array ends up sorted.*

#### 1. Merge sorted array from the back
Merging from the front would require shifting elements every time. Instead fill from the back: compare the largest remaining candidates in each array and place the bigger one in the last open slot, working backwards so nothing already placed is ever overwritten. Each step places one value into its final slot in `nums1`, running in `O(m + n)` time with `O(1)` auxiliary space.


```python
def merge(nums1, m, nums2, n):
    """O(m + n) time, O(1) space. Fill from the back so nothing gets overwritten."""
    i, j, write = m - 1, n - 1, m + n - 1
    while j >= 0:                        # once nums2 is empty, nums1's own tail is already sorted
        if i >= 0 and nums1[i] > nums2[j]:
            nums1[write] = nums1[i]; i -= 1
        else:
            nums1[write] = nums2[j]; j -= 1
        write -= 1

nums1 = [1, 2, 3, 0, 0, 0]
merge(nums1, 3, [2, 5, 6], 3)
print(nums1)                             # [1, 2, 2, 3, 5, 6]

# Time Complexity: O(m + n) - The backward while j >= 0 loop places one element into nums1[write] and decrements either i or j on every step, running at most m + n iterations (O(n) best case if nums2 elements all exceed nums1[m - 1]).
# Space Complexity: O(1) - Writes directly into the trailing empty capacity of nums1 using only three scalar index pointers (i, j, write).
```

```javascript
function merge(nums1, m, nums2, n) {     // O(m + n) time, O(1) space
  let i = m - 1, j = n - 1, write = m + n - 1;
  while (j >= 0) {                       // nums1's own tail is already sorted once nums2 empties
    if (i >= 0 && nums1[i] > nums2[j]) nums1[write--] = nums1[i--];
    else nums1[write--] = nums2[j--];
  }
}

const nums1 = [1, 2, 3, 0, 0, 0];
merge(nums1, 3, [2, 5, 6], 3);
console.log(nums1);                      // [1, 2, 2, 3, 5, 6]

// Time Complexity: O(m + n) - Walks pointers i = m - 1 and j = n - 1 backward in while (j >= 0), consuming at least one element from nums1 or nums2 per iteration for at most m + n steps.
// Space Complexity: O(1) - Merges in place into nums1 using only three primitive index variables (i, j, write).
```

```java
public static void merge(int[] nums1, int m, int[] nums2, int n) { // O(m + n) time, O(1) space
    int i = m - 1, j = n - 1, write = m + n - 1;
    while (j >= 0) {                        // fill backwards so nothing gets overwritten
        if (i >= 0 && nums1[i] > nums2[j]) {
            nums1[write--] = nums1[i--];
        } else {
            nums1[write--] = nums2[j--];
        }
    }
}

int[] nums1 = {1, 2, 3, 0, 0, 0};
merge(nums1, 3, new int[]{2, 5, 6}, 3);
System.out.println(Arrays.toString(nums1)); // [1, 2, 2, 3, 5, 6]

// Time Complexity: O(m + n) - Each pass of while (j >= 0) compares nums1[i] and nums2[j] in O(1) time and advances write-- along with i-- or j--, taking at most m + n iterations.
// Space Complexity: O(1) - Fills nums1 from the back in place using only three int variables (i, j, write).
```

**Q3**

*Given an array sorted in non-decreasing order that may contain negative numbers, return an array of the squares of each number, also sorted in non-decreasing order.*

#### 1. Squares of a sorted array with two pointers
Squaring can flip the order — the most negative numbers become the largest squares — but the biggest square is always at one of the two ends of the original array. Walk two pointers inward from both ends, compare the squares, and place the larger one at the back of the result, filling it in already sorted. The two pointers visit each element once in `O(n)` time using `O(1)` auxiliary space (`O(n)` including the returned array).


```python
def sorted_squares(nums):
    """O(n) time, O(1) auxiliary space (O(n) output). The largest square is always at one of the two ends."""
    n = len(nums)
    result = [0] * n
    left, right = 0, n - 1
    for write in range(n - 1, -1, -1):
        if abs(nums[left]) > abs(nums[right]):
            result[write] = nums[left] ** 2
            left += 1
        else:
            result[write] = nums[right] ** 2
            right -= 1
    return result

print(sorted_squares([-4, -1, 0, 3, 10]))   # [0, 1, 9, 16, 100]

# Time Complexity: O(n) - A single backward loop for write from n - 1 down to 0 compares abs(nums[left]) with abs(nums[right]), squares the larger, and moves one pointer inward in O(1) per slot.
# Space Complexity: O(1) auxiliary, O(n) including output - Allocates the required result list of length n while using only four scalar variables (n, left, right, write) of extra working state.
```

```javascript
function sortedSquares(nums) {           // O(n) time, O(1) auxiliary space (O(n) output)
  const n = nums.length;
  const result = new Array(n);
  let left = 0, right = n - 1;
  for (let write = n - 1; write >= 0; write--) {
    if (Math.abs(nums[left]) > Math.abs(nums[right])) {
      result[write] = nums[left] ** 2; left++;
    } else {
      result[write] = nums[right] ** 2; right--;
    }
  }
  return result;
}

console.log(sortedSquares([-4, -1, 0, 3, 10]));   // [0, 1, 9, 16, 100]

// Time Complexity: O(n) - Iterates write from n - 1 down to 0 once, advancing either left++ or right-- after an O(1) Math.abs comparison and squaring operation.
// Space Complexity: O(1) auxiliary, O(n) including output - Allocates the returned result array of size n and uses only scalar variables (n, left, right, write) for auxiliary state.
```

```java
public static int[] sortedSquares(int[] nums) { // O(n) time, O(1) auxiliary space (O(n) output)
    int n = nums.length;
    int[] result = new int[n];
    int left = 0, right = n - 1;
    for (int write = n - 1; write >= 0; write--) {
        if (Math.abs(nums[left]) > Math.abs(nums[right])) {
            result[write] = nums[left] * nums[left];
            left++;
        } else {
            result[write] = nums[right] * nums[right];
            right--;
        }
    }
    return result;
}

System.out.println(Arrays.toString(sortedSquares(new int[]{-4, -1, 0, 3, 10}))); // [0, 1, 9, 16, 100]

// Time Complexity: O(n) - Fills all n slots of result in one backward loop (write = n - 1 down to 0), doing one Math.abs comparison, one multiplication, and one pointer step per element.
// Space Complexity: O(1) auxiliary, O(n) including output - Allocates only the required int[n] output array plus four primitive int variables (n, left, right, write) of O(1) auxiliary space.
```

<a id="12-the-four-problem-solving-philosophies"></a>

## 12. The Four Problem-Solving Philosophies

Almost every algorithm is built on one of four mindsets. Recognising which one a problem wants is most of the battle.

<a id="greedy"></a>

### 1. Greedy

**Philosophy:** take the best option available *right now* and never look back.

> **Analogy** 💵
>
> **Picture it — making change**
>
> A shopkeeper owing you 32 taka grabs the largest note that fits — 20 — then the next largest — 10 — then 2. No planning, no backtracking, done.

> **Warning**
>
> Greedy fails *silently*, which makes it dangerous. With coins {25, 10, 1}, making 30 greedily takes 25 + five 1s = **six coins**, but the best answer is three 10s. Always test your greedy rule against a small adversarial case before trusting it — if you can break it, you need dynamic programming.

**Q1**

*You load boxes onto a truck that holds at most `truck_size` boxes. `box_types[i] = [count, units_per_box]` means there are `count` boxes that each hold `units_per_box` units. Return the maximum total units you can load. `[[1, 3], [2, 2], [3, 1]]` with room for 4 boxes → `8`.*

#### 1. Maximum units on a truck, richest boxes first
Every box takes exactly one slot, so the only difference between boxes is how many units they carry. That makes the greedy rule safe: sort the box types by units per box, richest first, and keep loading until the truck is full. Swapping any loaded box for a poorer one could only lower the total. Sorting the `n` box types dominates at `O(n log n)` time, using `O(n)` auxiliary space for the sorted copy / Timsort merge buffer.


```python
def maximum_units(box_types, truck_size):
    """O(n log n) time, O(n) space (sorted copy). Fill each slot with the richest box left."""
    units = 0
    for count, per_box in sorted(box_types, key=lambda b: b[1], reverse=True):
        take = min(count, truck_size)   # as many of this type as still fit
        units += take * per_box
        truck_size -= take
        if truck_size == 0:
            break                       # the truck is full
    return units

print(maximum_units([[1, 3], [2, 2], [3, 1]], 4))              # 8
print(maximum_units([[5, 10], [2, 5], [4, 7], [3, 9]], 10))    # 91

# Time Complexity: O(n log n) - Sorting the n box_types entries by units per box via sorted() takes O(n log n), dominating the single O(n) greedy loading loop.
# Space Complexity: O(n) - sorted(box_types, ...) allocates a new n-element sorted list (plus Timsort's O(n) merge buffer).
```

```javascript
function maximumUnits(boxTypes, truckSize) {    // O(n log n) time, O(n) space
  const byValue = [...boxTypes].sort((a, b) => b[1] - a[1]);
  let units = 0;
  for (const [count, perBox] of byValue) {
    const take = Math.min(count, truckSize);    // as many as still fit
    units += take * perBox;
    truckSize -= take;
    if (truckSize === 0) break;                 // the truck is full
  }
  return units;
}

console.log(maximumUnits([[1, 3], [2, 2], [3, 1]], 4));             // 8
console.log(maximumUnits([[5, 10], [2, 5], [4, 7], [3, 9]], 10));   // 91

// Time Complexity: O(n log n) - Copying and sorting the n boxTypes entries by b[1] - a[1] takes O(n log n), followed by at most n greedy loop iterations.
// Space Complexity: O(n) - Spreading [...boxTypes] into byValue allocates an n-element shallow copy (and V8 Timsort uses up to O(n) merge space).
```

```java
public static int maximumUnits(int[][] boxTypes, int truckSize) { // O(n log n) time, O(n) TimSort space
    Arrays.sort(boxTypes, (a, b) -> Integer.compare(b[1], a[1])); // sort by units per box desc
    int units = 0;
    for (int[] box : boxTypes) {
        int take = Math.min(box[0], truckSize);
        units += take * box[1];
        truckSize -= take;
        if (truckSize == 0) break;          // truck is full
    }
    return units;
}

System.out.println(maximumUnits(new int[][]{{1, 3}, {2, 2}, {3, 1}}, 4)); // 8
System.out.println(maximumUnits(new int[][]{{5, 10}, {2, 5}, {4, 7}, {3, 9}}, 10)); // 91

// Time Complexity: O(n log n) - Arrays.sort on the n int[] rows of boxTypes takes O(n log n) comparisons, dominating the O(n) greedy scan.
// Space Complexity: O(n) - In Java, int[][] is an object array of int[] references, so Arrays.sort uses TimSort with up to O(n) temporary merge space.
```

**Q2**

*Each child `i` has a greed factor `g[i]` — the minimum cookie size that will content them. Each cookie `j` has a size `s[j]`. Each child gets at most one cookie. Maximise the number of content children.*

#### 1. Assign cookies greedily
Sort both children and cookies, then walk both with two pointers: try to satisfy the least-greedy remaining child with the smallest remaining cookie. If the current cookie is too small for the current child, it is too small for every greedier child too, so discard it; otherwise both are used up and both pointers advance. Sorting `n` children and `m` cookies takes `O(n log n + m log m)` time (followed by an `O(min(n, m))` sweep), using `O(n + m)` auxiliary space for Python/JS copies and Timsort (`O(log n + log m)` stack space for Java's primitive quicksort).


```python
def find_content_children(g, s):
    """O(n log n + m log m) time, O(n + m) Timsort space. Smallest cookie that satisfies is best."""
    g.sort(); s.sort()
    child = cookie = 0
    while child < len(g) and cookie < len(s):
        if s[cookie] >= g[child]:
            child += 1                  # this cookie satisfies this child
        cookie += 1                     # either way, this cookie is used up
    return child

print(find_content_children([1, 2, 3], [1, 1]))      # 1
print(find_content_children([1, 2], [1, 2, 3]))       # 2

# Time Complexity: O(n log n + m log m) - Sorting n children in g.sort() and m cookies in s.sort() takes O(n log n + m log m), followed by an O(min(n, m))-bounded two-pointer scan (at most m steps).
# Space Complexity: O(n + m) - Python's in-place Timsort allocates up to O(n) and O(m) temporary merge buffers across g.sort() and s.sort() (O(max(n, m)) = O(n + m) peak).
```

```javascript
function findContentChildren(g, s) {    // O(n log n + m log m) time, O(n + m) space
  g = [...g].sort((a, b) => a - b);
  s = [...s].sort((a, b) => a - b);
  let child = 0, cookie = 0;
  while (child < g.length && cookie < s.length) {
    if (s[cookie] >= g[child]) child++; // this cookie satisfies this child
    cookie++;                           // either way, this cookie is used up
  }
  return child;
}

console.log(findContentChildren([1, 2, 3], [1, 1]));   // 1
console.log(findContentChildren([1, 2], [1, 2, 3]));   // 2

// Time Complexity: O(n log n + m log m) - Sorting n children in g and m cookies in s takes O(n log n + m log m), dominating the single two-pointer while loop of at most m iterations.
// Space Complexity: O(n + m) - Spreading [...g] and [...s] allocates full copies of sizes n and m simultaneously, plus Timsort merge buffers.
```

```java
public static int findContentChildren(int[] g, int[] s) { // O(n log n + m log m) time, O(log n + log m) space
    Arrays.sort(g);
    Arrays.sort(s);
    int child = 0, cookie = 0;
    while (child < g.length && cookie < s.length) {
        if (s[cookie] >= g[child]) {
            child++;                        // this cookie satisfies this child
        }
        cookie++;                           // either way, cookie is consumed
    }
    return child;
}

System.out.println(findContentChildren(new int[]{1, 2, 3}, new int[]{1, 1}));    // 1
System.out.println(findContentChildren(new int[]{1, 2}, new int[]{1, 2, 3}));    // 2

// Time Complexity: O(n log n + m log m) - Arrays.sort on primitive int[] g (length n) and int[] s (length m) takes O(n log n + m log m), followed by at most m two-pointer loop iterations.
// Space Complexity: O(log n + log m) - Java's Arrays.sort(int[]) uses Dual-Pivot Quicksort in place, requiring O(log n) and O(log m) recursion call-stack space.
```

**Q3**

*Lemonade costs $5. Customers pay with a $5, $10, or $20 bill, one at a time, and you must give correct change from what you're holding. Starting with no change, decide whether you can serve every customer.*

#### 1. Lemonade change greedily
Only $5 and $10 bills are ever useful as change — nobody hands back a $20 — so the only state worth tracking is how many of each you hold. For a $20 payment, prefer breaking a $10 plus a $5 over three $5s: a $5 works as change for anything, but a $10 only works for a $10, so keeping $5s in reserve is strictly more flexible.


```python
def lemonade_change(bills):
    """O(n) time, O(1) space. Only $5 and $10 counts matter as state."""
    fives = tens = 0
    for bill in bills:
        if bill == 5:
            fives += 1
        elif bill == 10:
            if fives == 0:
                return False
            fives -= 1; tens += 1
        else:                            # bill == 20
            if tens > 0 and fives > 0:
                tens -= 1; fives -= 1    # prefer a $10 + $5 - keeps $5s in reserve
            elif fives >= 3:
                fives -= 3
            else:
                return False
    return True

print(lemonade_change([5, 5, 5, 10, 20]))   # True
print(lemonade_change([5, 5, 10, 10, 20]))  # False

# Time Complexity: O(n) - Iterates once through the n elements of bills, performing O(1) counter checks and updates per customer.
# Space Complexity: O(1) - Maintains only two integer counters (fives and tens) regardless of input size.
```

```javascript
function lemonadeChange(bills) {         // O(n) time, O(1) space
  let fives = 0, tens = 0;
  for (const bill of bills) {
    if (bill === 5) fives++;
    else if (bill === 10) {
      if (fives === 0) return false;
      fives--; tens++;
    } else {                             // bill === 20
      if (tens > 0 && fives > 0) { tens--; fives--; }   // keeps $5s in reserve
      else if (fives >= 3) fives -= 3;
      else return false;
    }
  }
  return true;
}

console.log(lemonadeChange([5, 5, 5, 10, 20]));    // true
console.log(lemonadeChange([5, 5, 10, 10, 20]));   // false

// Time Complexity: O(n) - Walks the bills array once in a single for-of loop with O(1) branching arithmetic per bill.
// Space Complexity: O(1) - Stores only two scalar bill counters (fives and tens).
```

```java
public static boolean lemonadeChange(int[] bills) { // O(n) time, O(1) space
    int fives = 0, tens = 0;
    for (int bill : bills) {
        if (bill == 5) {
            fives++;
        } else if (bill == 10) {
            if (fives == 0) return false;
            fives--;
            tens++;
        } else {                            // bill == 20
            if (tens > 0 && fives > 0) {
                tens--; fives--;            // prefer $10 + $5 to keep $5s in reserve
            } else if (fives >= 3) {
                fives -= 3;
            } else {
                return false;
            }
        }
    }
    return true;
}

System.out.println(lemonadeChange(new int[]{5, 5, 5, 10, 20})); // true
System.out.println(lemonadeChange(new int[]{5, 5, 10, 10, 20})); // false

// Time Complexity: O(n) - Performs a single enhanced-for pass over the n bills with O(1) state updates per iteration.
// Space Complexity: O(1) - Uses only two primitive int variables (fives and tens) for change tracking.
```

<a id="divide-and-conquer"></a>

### 2. Divide & Conquer

**Philosophy:** break an intimidating problem into small independent sub-problems, solve those, and combine the results.

Merge sort and quicksort are the canonical examples: split ten million items down to single items, where the problem is trivial, then reassemble. The sub-problems being *independent* is what separates this from dynamic programming.

All of it runs on **recursion** — a function that calls itself on a smaller input. You write it as if the smaller case is already solved, which is the mental leap, and handle only the smallest case by hand. Every recursive function needs exactly three things:

1. A **base case** that returns without recursing — in merge sort, a list of one item is already sorted.
2. A **recursive case** that calls itself on a *strictly smaller* input.
3. **Progress** — every path must move toward the base case.

> **Warning**
>
> Miss the base case, or fail to shrink the input, and the recursion never stops. Each call occupies a real frame on the **call stack**, so it does not hang — it crashes with `RecursionError` in Python (default limit ~1000 frames) or `Maximum call stack size exceeded` in JavaScript. Neither language optimises tail calls, so genuinely deep recursion must be rewritten as a loop with an explicit stack.

**Q1**

*Given an array sorted in ascending order, build a height-balanced binary search tree from it — one where the two subtrees of every node differ in height by at most one.*

#### 1. Sorted array to balanced BST
Divide and conquer in its purest form. The **middle** element must be the root: everything to its left is smaller and becomes the left subtree, everything to its right is larger and becomes the right subtree, and the two halves are the same size so the tree stays balanced. Build each half by the same method; the base case is an empty range, which is an empty tree. Every element becomes a node exactly once, so building the tree takes `O(n)` time and `O(log n)` auxiliary recursion-stack space (`O(n)` total space for the `n` tree nodes).


```python
class TreeNode:
    def __init__(self, value, left=None, right=None):
        self.value, self.left, self.right = value, left, right

def sorted_array_to_bst(nums):
    """O(n) time, O(log n) stack depth. The middle element becomes the root."""
    def build(lo, hi):
        if lo > hi:
            return None                         # base case: empty range, empty tree
        mid = (lo + hi) // 2
        return TreeNode(nums[mid],
                        build(lo, mid - 1),     # left half: all smaller
                        build(mid + 1, hi))     # right half: all larger
    return build(0, len(nums) - 1)

def inorder(node):
    return inorder(node.left) + [node.value] + inorder(node.right) if node else []

root = sorted_array_to_bst([-10, -3, 0, 5, 9])
print(root.value)       # 0
print(inorder(root))    # [-10, -3, 0, 5, 9] - an in-order walk of a BST is sorted

# Time Complexity: O(n) - sorted_array_to_bst visits each index once via build(lo, hi) to allocate n TreeNodes in O(n) time (note: the demo helper inorder(root) takes O(n log n) due to list concatenation across balanced levels).
# Space Complexity: O(log n) auxiliary (O(n) including output) - Halving [lo, hi] at mid keeps build's recursion call stack at O(log n) depth, while the constructed BST allocates n TreeNode objects.
```

```javascript
class TreeNode {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

function sortedArrayToBST(nums) {       // O(n) time, O(log n) stack depth
  const build = (lo, hi) => {
    if (lo > hi) return null;           // base case: empty range, empty tree
    const mid = (lo + hi) >> 1;
    return new TreeNode(nums[mid],
                        build(lo, mid - 1),    // left half: all smaller
                        build(mid + 1, hi));   // right half: all larger
  };
  return build(0, nums.length - 1);
}

const inorder = (node) =>
  node ? [...inorder(node.left), node.value, ...inorder(node.right)] : [];

const root = sortedArrayToBST([-10, -3, 0, 5, 9]);
console.log(root.value);      // 0
console.log(inorder(root));   // [-10, -3, 0, 5, 9]

// Time Complexity: O(n) - sortedArrayToBST creates exactly one TreeNode per element across n recursive build(lo, hi) calls in O(n) time (note: the demo helper inorder(root) takes O(n log n) due to array spreading at each level).
// Space Complexity: O(log n) auxiliary (O(n) including output) - Balanced halving limits build's call-stack depth to O(log n) frames, while the returned tree holds n TreeNode instances.
```

```java
static class TreeNode {
    int value;
    TreeNode left, right;
    TreeNode(int value) { this.value = value; }
    TreeNode(int value, TreeNode left, TreeNode right) {
        this.value = value;
        this.left = left;
        this.right = right;
    }
}

public static TreeNode sortedArrayToBST(int[] nums) { // O(n) time, O(log n) stack
    return build(nums, 0, nums.length - 1);
}

private static TreeNode build(int[] nums, int lo, int hi) {
    if (lo > hi) return null;
    int mid = lo + (hi - lo) / 2;           // middle element becomes the root
    return new TreeNode(nums[mid],
        build(nums, lo, mid - 1),           // left half: all smaller
        build(nums, mid + 1, hi)            // right half: all larger
    );
}

TreeNode bst = sortedArrayToBST(new int[]{-10, -3, 0, 5, 9});
System.out.println(bst.value);              // 0

// Time Complexity: O(n) - build(nums, lo, hi) visits every array midpoint once, instantiating n TreeNode objects in O(1) work per node.
// Space Complexity: O(log n) auxiliary (O(n) including output) - Splitting [lo, hi] at mid limits the recursion call stack to O(log n) depth, with O(n) total space for the n allocated TreeNodes.
```

**Q2**

*Given an array of size `n`, find the element that appears more than `⌊n / 2⌋` times. It is guaranteed to exist.*

#### 1. Majority element by divide and conquer
Split the array in half, recursively find the majority element of each half, and combine: if the two halves agree, that is the answer for the whole array. If they disagree, count how many times each candidate actually appears across the combined range and keep whichever wins — a majority element of the whole array must be a majority element of at least one half. Splitting in half and linearly recounting on disagreements gives `T(n) = 2T(n/2) + O(n) = O(n log n)` time and `O(log n)` call-stack space.


```python
def majority_element(nums):
    """O(n log n) time, O(log n) stack space. A majority of the whole must win at least one half."""
    def go(lo, hi):
        if lo == hi:
            return nums[lo]                       # base case: one element
        mid = (lo + hi) // 2
        left = go(lo, mid)
        right = go(mid + 1, hi)
        if left == right:
            return left                           # both halves agree
        # Disagreement: count each candidate across the WHOLE range and pick the winner.
        left_count = sum(1 for i in range(lo, hi + 1) if nums[i] == left)
        right_count = sum(1 for i in range(lo, hi + 1) if nums[i] == right)
        return left if left_count > right_count else right

    return go(0, len(nums) - 1)

print(majority_element([2, 2, 1, 1, 1, 2, 2]))   # 2

# Time Complexity: O(n log n) - go(lo, hi) splits each range into two halves and performs up to two O(hi - lo + 1) generator scans on disagreement, giving T(n) = 2T(n/2) + O(n) = O(n log n).
# Space Complexity: O(log n) - Passes index bounds lo and hi without slicing nums, using O(log n) recursion stack frames (and O(1) generator state per frame).
```

```javascript
function majorityElement(nums) {        // O(n log n) time, O(log n) stack space
  const go = (lo, hi) => {
    if (lo === hi) return nums[lo];               // base case: one element
    const mid = (lo + hi) >> 1;
    const left = go(lo, mid);
    const right = go(mid + 1, hi);
    if (left === right) return left;              // both halves agree
    // Disagreement: count each candidate across the WHOLE range and pick the winner.
    let leftCount = 0, rightCount = 0;
    for (let i = lo; i <= hi; i++) {
      if (nums[i] === left) leftCount++;
      if (nums[i] === right) rightCount++;
    }
    return leftCount > rightCount ? left : right;
  };
  return go(0, nums.length - 1);
}

console.log(majorityElement([2, 2, 1, 1, 1, 2, 2]));   // 2

// Time Complexity: O(n log n) - Recursively solves two half-sized ranges and scans lo..hi linearly when left !== right, satisfying T(n) = 2T(n/2) + O(n) = O(n log n).
// Space Complexity: O(log n) - Operates on index bounds lo and hi in place, so auxiliary memory is solely the O(log n)-deep call stack.
```

```java
public static int majorityElement(int[] nums) { // O(n log n) time, O(log n) stack space
    return go(nums, 0, nums.length - 1);
}

private static int go(int[] nums, int lo, int hi) {
    if (lo == hi) return nums[lo];          // base case: one element
    int mid = lo + (hi - lo) / 2;
    int left = go(nums, lo, mid);
    int right = go(nums, mid + 1, hi);
    if (left == right) return left;         // both halves agree

    // Disagreement: count each candidate across the WHOLE range
    int leftCount = 0, rightCount = 0;
    for (int i = lo; i <= hi; i++) {
        if (nums[i] == left) leftCount++;
        if (nums[i] == right) rightCount++;
    }
    return leftCount > rightCount ? left : right;
}

System.out.println(majorityElement(new int[]{2, 2, 1, 1, 1, 2, 2})); // 2

// Time Complexity: O(n log n) - go(nums, lo, hi) recurses on two halves and scans lo..hi once when candidates disagree, yielding T(n) = 2T(n/2) + O(n) = O(n log n).
// Space Complexity: O(log n) - No subarrays are allocated; halving [lo, hi] bounds the recursion call stack to O(log n) frames.
```

**Q3**

*Given a non-negative integer `x`, return the integer square root — the largest integer `r` such that `r * r <= x` — without using a built-in power or sqrt function.*

#### 1. Integer square root by binary search
Rather than testing every candidate from `0` upward, binary-search the answer itself: the integers whose square is `<= x` form a contiguous run starting at `0`, so halving the search range each time — the same halving trick as merge sort's split, applied to a range of candidate answers instead of an array — finds the boundary in `O(log x)` time and `O(1)` space.


```python
def my_sqrt(x):
    """O(log x) time, O(1) space. Binary search over the ANSWER, halving the range each step."""
    lo, hi = 0, x
    ans = 0
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if mid * mid <= x:
            ans = mid                   # a valid candidate - maybe not the biggest yet
            lo = mid + 1
        else:
            hi = mid - 1
    return ans

print(my_sqrt(8))    # 2   (2*2=4 <= 8 < 9=3*3)
print(my_sqrt(16))   # 4

# Time Complexity: O(log x) - Binary search halves the candidate interval [lo, hi] from [0, x] on every while-loop iteration, terminating in O(log x) steps.
# Space Complexity: O(1) - Uses only four integer variables (lo, hi, mid, ans) with no recursion or auxiliary collections.
```

```javascript
function mySqrt(x) {                    // O(log x) time, O(1) space
  let lo = 0, hi = x, ans = 0;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (mid * mid <= x) { ans = mid; lo = mid + 1; }  // valid, maybe not the biggest yet
    else hi = mid - 1;
  }
  return ans;
}

console.log(mySqrt(8));    // 2
console.log(mySqrt(16));   // 4

// Time Complexity: O(log x) - Halves the [lo, hi] search interval over [0, x] each iteration via mid * mid <= x in O(log x) iterations.
// Space Complexity: O(1) - Allocates only scalar number variables (lo, hi, ans, mid).
```

```java
public static int mySqrt(int x) { // O(log x) time, O(1) space. Binary search over [1, x / 2].
    if (x < 2) return x;
    int lo = 1, hi = x / 2;
    int ans = 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if ((long) mid * mid <= x) {
            ans = mid;                      // candidate answer, try larger
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    return ans;
}

System.out.println(mySqrt(8));              // 2
System.out.println(mySqrt(16));             // 4

// Time Complexity: O(log x) - Binary searches the answer space [1, x / 2], halving hi - lo every iteration for O(log x) loop steps.
// Space Complexity: O(1) - Maintains only primitive int scalars (lo, hi, ans, mid).
```

<a id="dynamic-programming"></a>

### 3. Dynamic Programming

**Philosophy:** those who do not remember the past are condemned to recompute it.

> **Analogy** 📔
>
> **Picture it — keeping a diary**
>
> Every time you finish a calculation you write the answer in a diary. When the same question comes up again — and in recursive problems it comes up constantly — you look it up instead of redoing the work.

Fibonacci is the standard demonstration. Naive recursion recomputes the same values an exponential number of times; caching them makes it linear. Step through the animation and watch the cache start intercepting calls:

> **Interactive animation:** `recursion` — rendered by the page script in the HTML version.

**Q1**

*Why is naive recursive Fibonacci calculation inefficient?*

#### 1. The naive version — exponential
Evaluate the recurrence `fib(n) = fib(n-1) + fib(n-2)` directly without memoization; because identical subproblems are recomputed repeatedly across branching recursive calls, the time complexity balloons exponentially to `O(2ⁿ)`, while the recursion call stack reaches `O(n)` depth.


```python
def fib_slow(n):
    """O(2^n) time, O(n) stack space - recomputes the same subproblems over and over."""
    if n <= 1:
        return n
    return fib_slow(n - 1) + fib_slow(n - 2)

# Time Complexity: O(2^n) - Each call with n > 1 branches into two unmemoized recursive calls fib_slow(n - 1) and fib_slow(n - 2), producing an exponential call tree (Theta(phi^n), bounded by O(2^n)).
# Space Complexity: O(n) - Depth-first evaluation along the fib_slow(n - 1) chain keeps at most n active frames on the call stack at once.
```

```javascript
function fibSlow(n) {                   // O(2^n) time, O(n) stack space
  if (n <= 1) return n;
  return fibSlow(n - 1) + fibSlow(n - 2);
}

// Time Complexity: O(2^n) - Branches into fibSlow(n - 1) and fibSlow(n - 2) without caching, recomputing overlapping subproblems exponentially (O(2^n)).
// Space Complexity: O(n) - The deepest active recursion chain fibSlow(n) -> fibSlow(n - 1) -> ... -> fibSlow(1) occupies O(n) call-stack frames.
```

```java
public static long fibSlow(int n) { // O(2^n) time, O(n) stack space - recomputes subproblems
    if (n <= 1) return n;
    return fibSlow(n - 1) + fibSlow(n - 2);
}

System.out.println(fibSlow(10));            // 55
// fibSlow(50) would run for years

// Time Complexity: O(2^n) - Every non-base call spawns two recursive calls fibSlow(n - 1) and fibSlow(n - 2) with no memoization, resulting in O(2^n) calls.
// Space Complexity: O(n) - Active stack frames only grow along one root-to-leaf branch at a time, reaching maximum recursion depth O(n).
```

**Q2**

*How does top-down memoization optimize recursive overlapping subproblems?*

#### 1. With memoisation — linear
Add a lookup table or hash map cache to record subproblem results as they are computed; whenever `fib(n)` is requested again, retrieve the cached value in `O(1)` time, collapsing the entire recursion tree from `O(2ⁿ)` down to linear `O(n)` time, using `O(n)` space for the cache and recursion stack.


```python
from functools import lru_cache

@lru_cache(maxsize=None)
def fib_fast(n):
    """O(n) time, O(n) space. The decorator IS the diary."""
    if n <= 1:
        return n
    return fib_fast(n - 1) + fib_fast(n - 2)

print(fib_fast(300))        # instant

# Time Complexity: O(n) - @lru_cache ensures each state k in 0..n is evaluated once, turning repeated fib_fast(k) branches into O(1) hash lookups.
# Space Complexity: O(n) - Stores O(n) entries in the unbounded lru_cache dictionary and reaches O(n) call-stack depth down fib_fast(n - 1).
```

```javascript
const memo = new Map();
function fibFast(n) {                   // O(n) time, O(n) space - the Map is the diary
  if (n <= 1) return n;
  if (memo.has(n)) return memo.get(n);
  const value = fibFast(n - 1) + fibFast(n - 2);
  memo.set(n, value);
  return value;
}

console.log(fibFast(90));               // use BigInt past 2^53 - 1

// Time Complexity: O(n) - Each integer k from 2 to n is computed once and cached in memo, with subsequent memo.has(n)/memo.get(n) hits taking O(1) average time.
// Space Complexity: O(n) - The memo Map holds O(n) cached entries and the initial top-down recursion chain uses O(n) call-stack frames.
```

```java
// O(n) time, O(n) space - caches every computed answer
public static long fibMemo(int n) {
    return fibMemo(n, new HashMap<>());
}

private static long fibMemo(int n, Map<Integer, Long> memo) {
    if (n <= 1) return n;
    if (memo.containsKey(n)) return memo.get(n);
    long res = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
    memo.put(n, res);
    return res;
}

System.out.println(fibMemo(50));            // 12586269025L

// Time Complexity: O(n) - The HashMap memo caches every solved subproblem k in 2..n so each is computed once with O(1) average lookup thereafter.
// Space Complexity: O(n) - Allocates O(n) boxed entries in the HashMap memo plus O(n) recursion frames on the JVM call stack.
```

**Q3**

*How do you convert top-down recursion into space-optimized bottom-up dynamic programming?*

#### 1. Bottom-up — linear time, constant space
Once you see that each answer depends only on the two before it, you can drop the recursion entirely and sweep forward with two variables — same result, no stack frames, constant memory.


```python
def fib_iterative(n):
    """O(n) time, O(1) space - no recursion at all."""
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a

print(fib_iterative(90))    # 2880067194370816120

# Time Complexity: O(n) - Runs a single for loop of n iterations performing one addition and tuple swap per step.
# Space Complexity: O(1) - Keeps only two rolling variables a and b with no cache table or recursion stack.
```

```javascript
function fibIterative(n) {              // O(n) time, O(1) space
  let [a, b] = [0, 1];
  for (let i = 0; i < n; i++) [a, b] = [b, a + b];
  return a;
}

console.log(fibIterative(90));          // use BigInt past 2^53 - 1

// Time Complexity: O(n) - Executes n loop iterations updating [a, b] = [b, a + b] in O(1) work per step.
// Space Complexity: O(1) - Maintains only two rolling numbers a and b and loop counter i.
```

```java
public static long fibIterative(int n) { // O(n) time, O(1) space - no recursion
    if (n <= 0) return 0;
    long a = 0, b = 1;
    for (int i = 0; i < n; i++) {
        long temp = a + b;
        a = b;
        b = temp;
    }
    return a;
}

System.out.println(fibIterative(90));       // 2880067194370816120L

// Time Complexity: O(n) - Iterates i from 0 to n - 1, performing O(1) primitive long addition and assignment per step.
// Space Complexity: O(1) - Uses only primitive scalars a, b, temp, and i.
```

**Q4**

*You climb a staircase of `n` steps, taking 1 or 2 steps at a time. How many distinct ways are there to reach the top?*

#### 1. Climbing stairs
To arrive at step `n` you must have come from `n - 1` or `n - 2`, so `ways(n) = ways(n - 1) + ways(n - 2)` — Fibonacci in disguise. Since only the last two values are ever needed, the table collapses into two variables: `O(n)` time, `O(1)` space.


```python
def climb_stairs(n):
    """O(n) time, O(1) space. Only the previous two answers are ever needed."""
    one_back, two_back = 1, 1       # ways(1) = 1, ways(0) = 1
    for _ in range(2, n + 1):
        one_back, two_back = one_back + two_back, one_back
    return one_back

print(climb_stairs(5))              # 8

# Time Complexity: O(n) - Loops from 2 to n once, advancing one_back and two_back with a single addition per step.
# Space Complexity: O(1) - Stores only two rolling integers (one_back and two_back) instead of an n-element DP array.
```

```javascript
function climbStairs(n) {           // O(n) time, O(1) space
  let oneBack = 1, twoBack = 1;     // ways(1) = 1, ways(0) = 1
  for (let i = 2; i <= n; i++) {
    [oneBack, twoBack] = [oneBack + twoBack, oneBack];
  }
  return oneBack;
}

console.log(climbStairs(5));        // 8

// Time Complexity: O(n) - Single for loop from i = 2 to n computing oneBack + twoBack in O(1) per iteration.
// Space Complexity: O(1) - Tracks only two scalar state variables (oneBack and twoBack) plus loop index i.
```

```java
public static int climbStairs(int n) { // O(n) time, O(1) space
    int oneBack = 1, twoBack = 1;      // ways(1) = 1, ways(0) = 1
    for (int i = 2; i <= n; i++) {
        int temp = oneBack + twoBack;
        twoBack = oneBack;
        oneBack = temp;
    }
    return oneBack;
}

System.out.println(climbStairs(5));         // 8

// Time Complexity: O(n) - Iterates from i = 2 to n in a single pass with O(1) integer additions per step.
// Space Complexity: O(1) - Uses only primitive int variables oneBack, twoBack, temp, and i.
```

**Q5**

*Generate the first `numRows` rows of Pascal's triangle, where each number is the sum of the two numbers directly above it, and each row starts and ends with `1`.*

#### 1. Pascal's triangle by tabulation
This is dynamic programming in its most visual form — a 2D table where each cell's answer is built directly from two already-solved cells in the previous row, exactly like the diary analogy: nothing above the current row is ever recomputed. Filling `1 + 2 + … + numRows` cells takes `O(numRows²)` time and `O(1)` auxiliary space (`O(numRows²)` space for the returned triangle).


```python
def generate(num_rows):
    """O(numRows^2) time, O(numRows^2) output space (O(1) auxiliary) - built from the row above."""
    triangle = []
    for r in range(num_rows):
        row = [1] * (r + 1)                 # every row starts and ends with 1
        for c in range(1, r):
            row[c] = triangle[r - 1][c - 1] + triangle[r - 1][c]   # two cells above
        triangle.append(row)
    return triangle

for row in generate(5):
    print(row)
# [1]
# [1, 1]
# [1, 2, 1]
# [1, 3, 3, 1]
# [1, 4, 6, 4, 1]

# Time Complexity: O(numRows^2) - Row r allocates r + 1 ones and computes r - 1 interior sums across r = 0..numRows - 1, totaling 1 + 2 + ... + numRows = O(numRows^2) operations.
# Space Complexity: O(1) auxiliary (O(numRows^2) including output) - Uses only loop variables r and c beyond the returned triangle list of lists holding numRows * (numRows + 1) / 2 integers.
```

```javascript
function generate(numRows) {            // O(numRows^2) time, O(numRows^2) output space (O(1) extra)
  const triangle = [];
  for (let r = 0; r < numRows; r++) {
    const row = new Array(r + 1).fill(1);   // every row starts and ends with 1
    for (let c = 1; c < r; c++) {
      row[c] = triangle[r - 1][c - 1] + triangle[r - 1][c];  // two cells above
    }
    triangle.push(row);
  }
  return triangle;
}

console.log(generate(5));
// [[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]

// Time Complexity: O(numRows^2) - Outer loop over numRows rows and inner loop over r + 1 cells compute each entry in O(1), totaling O(numRows^2) cell writes.
// Space Complexity: O(1) auxiliary (O(numRows^2) including output) - Allocates no extra structures outside the returned triangle 2D array of numRows * (numRows + 1) / 2 numbers.
```

```java
public static List<List<Integer>> generate(int numRows) { // O(numRows^2) time, O(numRows^2) output space
    List<List<Integer>> triangle = new ArrayList<>();
    for (int r = 0; r < numRows; r++) {
        List<Integer> row = new ArrayList<>();
        for (int c = 0; c <= r; c++) {
            if (c == 0 || c == r) {
                row.add(1);                 // edges are always 1
            } else {
                int val = triangle.get(r - 1).get(c - 1) + triangle.get(r - 1).get(c);
                row.add(val);
            }
        }
        triangle.add(row);
    }
    return triangle;
}

for (List<Integer> row : generate(5)) {
    System.out.println(row);
}
// [1]
// [1, 1]
// [1, 2, 1]
// [1, 3, 3, 1]
// [1, 4, 6, 4, 1]

// Time Complexity: O(numRows^2) - Nested loops over r in 0..numRows - 1 and c in 0..r populate every triangle cell in O(1) ArrayList lookups, taking O(numRows^2) total time.
// Space Complexity: O(1) auxiliary (O(numRows^2) including output) - Uses only scalar indices r, c, and val beyond the returned nested List<List<Integer>> of O(numRows^2) elements.
```

**Q6**

*Each step `i` of a staircase has a cost `cost[i]`. From step `i` you may climb 1 or 2 steps, paying `cost[i]` each time you leave a step. You may start at step 0 or step 1. Find the minimum cost to reach just past the top.*

#### 1. Min cost climbing stairs
The same recurrence as climbing stairs, with a cost attached: the cheapest way to reach step `i` is the cheaper of arriving from `i - 1` or `i - 2`, plus whichever of those steps you actually paid to leave. Only the previous two answers are ever needed, so it collapses to two variables just like before.


```python
def min_cost_climbing_stairs(cost):
    """O(n) time, O(1) space. Same shape as climbing stairs, weighted by cost."""
    one_back, two_back = 0, 0            # cost to reach the step just past index i
    for i in range(2, len(cost) + 1):
        one_back, two_back = min(one_back + cost[i - 1], two_back + cost[i - 2]), one_back
    return one_back

print(min_cost_climbing_stairs([10, 15, 20]))                          # 15
print(min_cost_climbing_stairs([1, 100, 1, 1, 1, 100, 1, 1, 100, 1]))  # 6

# Time Complexity: O(n) - Single loop from i = 2 to len(cost) evaluates min(one_back + cost[i - 1], two_back + cost[i - 2]) in O(1) per step.
# Space Complexity: O(1) - Maintains only two rolling cost scalars (one_back and two_back) and loop index i.
```

```javascript
function minCostClimbingStairs(cost) {  // O(n) time, O(1) space
  let oneBack = 0, twoBack = 0;         // cost to reach the step just past index i
  for (let i = 2; i <= cost.length; i++) {
    [oneBack, twoBack] = [Math.min(oneBack + cost[i - 1], twoBack + cost[i - 2]), oneBack];
  }
  return oneBack;
}

console.log(minCostClimbingStairs([10, 15, 20]));   // 15

// Time Complexity: O(n) - Sweeps i from 2 to cost.length once, performing one Math.min over two O(1) transitions per step.
// Space Complexity: O(1) - Stores only two rolling variables (oneBack and twoBack) plus index i.
```

```java
public static int minCostClimbingStairs(int[] cost) { // O(n) time, O(1) space
    int oneBack = 0, twoBack = 0;           // cost to reach the step just past index i
    for (int i = 2; i <= cost.length; i++) {
        int current = Math.min(oneBack + cost[i - 1], twoBack + cost[i - 2]);
        twoBack = oneBack;
        oneBack = current;
    }
    return oneBack;
}

System.out.println(minCostClimbingStairs(new int[]{10, 15, 20}));                         // 15
System.out.println(minCostClimbingStairs(new int[]{1, 100, 1, 1, 1, 100, 1, 1, 100, 1})); // 6

// Time Complexity: O(n) - Iterates once from i = 2 to cost.length computing Math.min of the previous two step totals in O(1) per iteration.
// Space Complexity: O(1) - Uses only primitive int variables oneBack, twoBack, current, and i.
```

<a id="backtracking"></a>

### 4. Backtracking

**Philosophy:** try a path; on hitting a dead end, step back to the last junction and try a different one.

> **Analogy** 🧩
>
> **Picture it — solving Sudoku**
>
> You pencil a 5 into a cell. Three moves later it breaks a rule. So you retrace, erase the 5, and try a 6. A maze works the same way — and so does a chess engine exploring millions of futures and abandoning the dead ends.

The code is always the same three lines — **choose, explore, un-choose**:

```text
def backtrack(state):
                if is_complete(state):
                record(state); return

                for choice in candidates(state):
                if not is_valid(choice, state):
                continue # PRUNE - this is what makes it tractable
                state.append(choice) # 1. choose
                backtrack(state) # 2. explore
                state.pop() # 3. un-choose
```

**Q1**

*How do you generate all possible subsets (the power set) of a collection using backtracking?*

#### 1. Backtracking: every subset of a list
At each element index, branch into two decisions: include the element or exclude it; recursively explore down each choice branch, record the accumulated state upon reaching each leaf, and un-choose the element to restore state for sibling branches. Copying `path` at each of the `2ⁿ` leaves takes `O(n · 2ⁿ)` time, using `O(n)` auxiliary space for `path` and the recursion stack (`O(n · 2ⁿ)` total space including the output power set).


```python
def subsets(nums):
    """O(n * 2^n) time, O(n) auxiliary space. At each index: take it, or skip it."""
    out, path = [], []

    def go(i):
        if i == len(nums):
            out.append(path[:])     # copy - path keeps mutating
            return
        go(i + 1)                   # skip nums[i]
        path.append(nums[i])        # 1. choose
        go(i + 1)                   # 2. explore
        path.pop()                  # 3. un-choose

    go(0)
    return out

print(subsets([1, 2, 3]))
# [[], [3], [2], [2,3], [1], [1,3], [1,2], [1,2,3]]

# Time Complexity: O(n * 2^n) - Explores a binary choice tree with 2^n leaves and executes path[:] (copying up to n elements, n/2 on average) at every leaf.
# Space Complexity: O(n) auxiliary (O(n * 2^n) including output) - The shared path list and recursion call stack each reach depth at most n, while out stores 2^n subsets totaling n * 2^(n - 1) items.
```

```javascript
function subsets(nums) {                // O(n * 2^n) time, O(n) auxiliary space
  const out = [];
  const path = [];

  const go = (i) => {
    if (i === nums.length) {
      out.push([...path]);              // copy - path keeps mutating
      return;
    }
    go(i + 1);                          // skip
    path.push(nums[i]);                 // 1. choose
    go(i + 1);                          // 2. explore
    path.pop();                         // 3. un-choose
  };

  go(0);
  return out;
}

console.log(subsets([1, 2, 3]).length); // 8

// Time Complexity: O(n * 2^n) - Branches twice per index across n levels (2^n leaves) and copies [...path] of average length n/2 at every leaf.
// Space Complexity: O(n) auxiliary (O(n * 2^n) including output) - Working memory is O(n) for the mutable path array and recursion stack frames; the returned out array holds O(n * 2^n) total elements.
```

```java
public static List<List<Integer>> subsets(int[] nums) { // O(n * 2^n) time, O(n) auxiliary space
    List<List<Integer>> out = new ArrayList<>();
    List<Integer> path = new ArrayList<>();
    backtrack(nums, 0, path, out);
    return out;
}

private static void backtrack(int[] nums, int i, List<Integer> path, List<List<Integer>> out) {
    if (i == nums.length) {
        out.add(new ArrayList<>(path));     // copy - path keeps mutating
        return;
    }
    // Decision 1: skip nums[i]
    backtrack(nums, i + 1, path, out);

    // Decision 2: take nums[i]
    path.add(nums[i]);                      // 1. choose
    backtrack(nums, i + 1, path, out);      // 2. explore
    path.remove(path.size() - 1);           // 3. un-choose
}

System.out.println(subsets(new int[]{1, 2, 3}));
// [[], [3], [2], [2, 3], [1], [1, 3], [1, 2], [1, 2, 3]]

// Time Complexity: O(n * 2^n) - Recurses through 2^n skip/take leaf states and clones new ArrayList<>(path) of size O(n) at each leaf.
// Space Complexity: O(n) auxiliary (O(n * 2^n) including output) - path and the backtrack call stack use O(n) auxiliary space, while out stores all 2^n subsets totaling O(n * 2^n) integers.
```

**Q2**

*Given the root of a binary tree, return every root-to-leaf path as a string, such as `"1->2->5"`.*

#### 1. Binary tree paths by backtracking
This is the choose / explore / un-choose skeleton on a tree. Push the current node onto a shared `path` (choose), recurse into its children (explore), then pop it off before returning (un-choose) so the sibling branch starts from a clean path. Whenever the node is a leaf, the path is complete — record it. Each node is visited once (`O(n)` recursive calls), while joining `path` of length `O(h)` across all leaves takes `O(n log n)` time on a balanced tree (`O(n²)` worst case), using `O(h)` auxiliary space for `path` and the call stack.


```python
class TreeNode:
    def __init__(self, value, left=None, right=None):
        self.value, self.left, self.right = value, left, right

def binary_tree_paths(root):
    """Every root-to-leaf path. Choose the node, explore its children, un-choose."""
    paths, path = [], []

    def go(node):
        if node is None:
            return
        path.append(str(node.value))            # 1. choose
        if node.left is None and node.right is None:
            paths.append("->".join(path))       # a leaf completes one path
        else:
            go(node.left)                       # 2. explore
            go(node.right)
        path.pop()                              # 3. un-choose

    go(root)
    return paths

#      1
#     / \
#    2   3
#     \
#      5
tree = TreeNode(1, TreeNode(2, None, TreeNode(5)), TreeNode(3))
print(binary_tree_paths(tree))      # ['1->2->5', '1->3']

# Time Complexity: O(n log n) balanced, O(n^2) worst case - Visits all n nodes once via go(node), and at each of L <= (n + 1)/2 leaves runs '->'.join(path) over O(h) nodes (O(n + L * h): O(n log n) balanced, O(n^2) on a spine-plus-subtree).
# Space Complexity: O(h) auxiliary (O(n log n) balanced, O(n^2) worst-case output) - The mutable path list and recursion call stack hold at most h + 1 entries (O(log n) balanced, O(n) skewed), while paths stores all root-to-leaf strings.
```

```javascript
class TreeNode {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

function binaryTreePaths(root) {        // choose, explore, un-choose
  const paths = [];
  const path = [];

  const go = (node) => {
    if (!node) return;
    path.push(String(node.value));              // 1. choose
    if (!node.left && !node.right) {
      paths.push(path.join("->"));              // a leaf completes one path
    } else {
      go(node.left);                            // 2. explore
      go(node.right);
    }
    path.pop();                                 // 3. un-choose
  };

  go(root);
  return paths;
}

const tree = new TreeNode(1, new TreeNode(2, null, new TreeNode(5)), new TreeNode(3));
console.log(binaryTreePaths(tree));   // ['1->2->5', '1->3']

// Time Complexity: O(n log n) balanced, O(n^2) worst case - Traverses n nodes once and calls path.join('->') of length O(h) at every leaf (O(n + L * h) total: O(n log n) for a balanced tree, O(n^2) worst case).
// Space Complexity: O(h) auxiliary (O(n log n) balanced, O(n^2) worst-case output) - Auxiliary space is O(h) for the active path array and recursion stack of height h; output paths stores up to O(n) strings of length O(h).
```

```java
static class TreeNode {
    int value;
    TreeNode left, right;
    TreeNode(int value) { this.value = value; }
    TreeNode(int value, TreeNode left, TreeNode right) {
        this.value = value;
        this.left = left;
        this.right = right;
    }
}

public static List<String> binaryTreePaths(TreeNode root) {
    // Every root-to-leaf path. Choose the node, explore children, un-choose.
    List<String> paths = new ArrayList<>();
    List<String> path = new ArrayList<>();
    dfs(root, path, paths);
    return paths;
}

private static void dfs(TreeNode node, List<String> path, List<String> paths) {
    if (node == null) return;
    path.add(String.valueOf(node.value));   // 1. choose
    if (node.left == null && node.right == null) {
        paths.add(String.join("->", path)); // leaf reached
    } else {
        dfs(node.left, path, paths);        // 2. explore
        dfs(node.right, path, paths);
    }
    path.remove(path.size() - 1);           // 3. un-choose
}

TreeNode tree = new TreeNode(1,
    new TreeNode(2, null, new TreeNode(5)),
    new TreeNode(3)
);
System.out.println(binaryTreePaths(tree));  // ["1->2->5", "1->3"]

// Time Complexity: O(n log n) balanced, O(n^2) worst case - DFS visits each of the n nodes once, while String.join('->', path) copies O(h) elements at up to O(n) leaves (O(n log n) balanced, O(n^2) worst case).
// Space Complexity: O(h) auxiliary (O(n log n) balanced, O(n^2) worst-case output) - path and the DFS call stack grow to the tree height O(h) (O(log n) balanced, O(n) skewed), excluding the returned paths list.
```

**Q3**

*A binary watch has 4 LEDs for hours (0–11) and 6 LEDs for minutes (0–59). Given a number of LEDs that are lit, return every possible time the watch could be showing.*

#### 1. Binary watch by backtracking over LEDs
Choose which of the 10 LED positions are lit, exactly like generating subsets — for each LED, decide to light it or not, tracking the running hour and minute totals. Whenever exactly the target number of LEDs are lit and the totals form a valid time, record it, then un-choose and try the next possibility. Because the watch has a fixed `10` LEDs, backtracking visits at most `2¹⁰ = 1,024` states — `O(1)` time and `O(1)` stack space (generalising to `O(2ᴸ)` time and `O(L)` stack space for `L` LEDs).


```python
def read_binary_watch(turned_on):
    """Backtracking over which of the 10 LEDs are lit. Small search space, brute force is fine."""
    times = []

    def go(i, count, hour, minute):
        if count == turned_on:
            if hour < 12 and minute < 60:
                times.append(f"{hour}:{minute:02d}")
            return
        if i == 10:
            return
        go(i + 1, count, hour, minute)                          # skip this LED
        if i < 4:
            go(i + 1, count + 1, hour + (1 << i), minute)              # choose an hour LED
        else:
            go(i + 1, count + 1, hour, minute + (1 << (i - 4)))        # choose a minute LED

    go(0, 0, 0, 0)
    return times

print(sorted(read_binary_watch(1)))
# ['0:01', '0:02', '0:04', '0:08', '0:16', '0:32', '1:00', '2:00', '4:00', '8:00']

# Time Complexity: O(1) - Backtracks over a fixed 10 LEDs (at most 2^10 = 1,024 skip/choose states, or O(2^L) for L = 10 LEDs), formatting valid times in O(1) (and sorting at most C(10, k) <= 252 strings in the demo print).
# Space Complexity: O(1) - Recursion depth never exceeds i = 10 stack frames (O(L) for L = 10 fixed LEDs) and times stores at most 190 valid time strings for any turned_on.
```

```javascript
function readBinaryWatch(turnedOn) {    // backtracking over which of the 10 LEDs are lit
  const times = [];

  const go = (i, count, hour, minute) => {
    if (count === turnedOn) {
      if (hour < 12 && minute < 60) {
        times.push(`${hour}:${String(minute).padStart(2, "0")}`);
      }
      return;
    }
    if (i === 10) return;
    go(i + 1, count, hour, minute);                             // skip this LED
    if (i < 4) go(i + 1, count + 1, hour + (1 << i), minute);           // hour LED
    else go(i + 1, count + 1, hour, minute + (1 << (i - 4)));           // minute LED
  };

  go(0, 0, 0, 0);
  return times;
}

console.log(readBinaryWatch(1).sort());
// ['0:01','0:02','0:04','0:08','0:16','0:32','1:00','2:00','4:00','8:00']

// Time Complexity: O(1) - Explores at most 2^10 = 1,024 combinations across the fixed 10 watch LEDs (O(2^L) with L = 10), pruning when count === turnedOn or i === 10.
// Space Complexity: O(1) - Call-stack depth is capped at 10 frames and the output times array holds at most a constant number (<= 190) of formatted 'h:mm' strings.
```

```java
public static List<String> readBinaryWatch(int turnedOn) {
    // Backtrack over which of the 10 LEDs are lit (4 for hours, 6 for mins)
    List<String> times = new ArrayList<>();
    int[] hours = {1, 2, 4, 8};
    int[] mins = {1, 2, 4, 8, 16, 32};
    backtrack(0, 0, 0, turnedOn, hours, mins, times);
    return times;
}

private static void backtrack(int idx, int h, int m, int count, int[] hours, int[] mins, List<String> times) {
    if (h > 11 || m > 59) return;
    if (count == 0) {
        times.add(String.format("%d:%02d", h, m));
        return;
    }
    for (int i = idx; i < 10; i++) {
        if (i < 4) {
            backtrack(i + 1, h + hours[i], m, count - 1, hours, mins, times);
        } else {
            backtrack(i + 1, h, m + mins[i - 4], count - 1, hours, mins, times);
        }
    }
}

System.out.println(readBinaryWatch(1)); // [0:01, 0:02, 0:04, 0:08, 0:16, 0:32, 1:00, 2:00, 4:00, 8:00]

// Time Complexity: O(1) - Combinatorial backtracking over the fixed 10 LEDs (4 hours, 6 minutes) visits at most C(10, turnedOn) <= 2^10 = 1,024 states, pruning immediately when h > 11 or m > 59.
// Space Complexity: O(1) - Allocates fixed 4- and 6-element hours/mins arrays, at most 10 recursion frames, and a bounded output list (<= 190 time strings).
```

**Q4**

*For an array, the XOR total of a subset is the XOR of all its elements (`0` for the empty subset). Return the sum of the XOR totals of every possible subset.*

#### 1. Subset XOR sum by backtracking
The exact same choose/explore shape as generating the power set, except instead of collecting each subset you fold its running XOR into a total the moment a leaf is reached. The XOR is passed by value rather than mutated in a shared list, so there is no separate un-choose step to write. Folding an integer in `O(1)` at each leaf (with no list copying) runs in `O(2ⁿ)` time and `O(n)` call-stack space.


```python
def subset_xor_sum(nums):
    """O(2^n) time, O(n) stack space - power-set backtracking, folding XOR instead of collecting."""
    total = 0

    def go(i, current_xor):
        nonlocal total
        if i == len(nums):
            total += current_xor        # every subset's XOR contributes once
            return
        go(i + 1, current_xor)                      # skip nums[i]
        go(i + 1, current_xor ^ nums[i])             # choose nums[i] and explore

    go(0, 0)
    return total

print(subset_xor_sum([1, 3]))       # 6  (subsets: 0, 1, 3, 1^3=2 -> 0+1+3+2)
print(subset_xor_sum([5, 1, 6]))    # 28

# Time Complexity: O(2^n) - Branches into skip and XOR choices at each of the n indices (2^(n + 1) - 1 total calls) and accumulates current_xor in O(1) at each leaf with no list copying.
# Space Complexity: O(n) - Passes current_xor by value with no auxiliary containers, so space is strictly the O(n)-deep recursion call stack.
```

```javascript
function subsetXORSum(nums) {           // O(2^n) time, O(n) stack space
  let total = 0;

  const go = (i, currentXor) => {
    if (i === nums.length) {
      total += currentXor;              // every subset's XOR contributes once
      return;
    }
    go(i + 1, currentXor);              // skip nums[i]
    go(i + 1, currentXor ^ nums[i]);    // choose nums[i] and explore
  };

  go(0, 0);
  return total;
}

console.log(subsetXORSum([1, 3]));      // 6
console.log(subsetXORSum([5, 1, 6]));   // 28

// Time Complexity: O(2^n) - Explores all 2^n subset leaves via two recursive calls per index, adding currentXor to total in O(1) at i === nums.length.
// Space Complexity: O(n) - No subset array is built; only O(n) active frames exist on the call stack along each root-to-leaf path.
```

```java
public static int subsetXORSum(int[] nums) {
    // O(2^n) time, O(n) stack space - power-set backtracking, folding XOR
    return backtrack(nums, 0, 0);
}

private static int backtrack(int[] nums, int i, int currentXor) {
    if (i == nums.length) {
        return currentXor;                  // every subset's XOR contributes once
    }
    // Sum of: skipping nums[i] + choosing nums[i]
    return backtrack(nums, i + 1, currentXor) +
           backtrack(nums, i + 1, currentXor ^ nums[i]);
}

System.out.println(subsetXORSum(new int[]{1, 3}));    // 6
System.out.println(subsetXORSum(new int[]{5, 1, 6})); // 28

// Time Complexity: O(2^n) - backtrack branches twice at each index i in 0..n - 1 and sums leaf currentXor values in O(1) across 2^(n + 1) - 1 calls.
// Space Complexity: O(n) - Uses no heap allocations; the recursion call stack reaches depth n.
```

> **Tip**
>
> **Pruning is everything.** Brute-force 8-queens would test 16.7 million placements; checking for conflicts as you go cuts it to roughly 2,000 recursive calls. When backtracking is too slow, the fix is a better constraint check — never a faster language.

---

<a id="13-basic-recap-the-whole-thing-on-one-page"></a>

## 13. Basic Recap: The Whole Thing on One Page

<a id="pick-a-structure"></a>

### Pick a structure

| Structure | Access | Search | Insert | Space | Reach for it when… |
| --- | --- | --- | --- | --- | --- |
| Array | `O(1)` | `O(n)` | `O(n)` (`O(1)`* end) | `O(n)` | you index or iterate far more than you insert |
| Linked list | `O(n)` | `O(n)` | `O(1)` at node | `O(n)` | you splice constantly and never index |
| Stack | `O(1)` top | `O(n)` | `O(1)` | `O(n)` | the problem nests — brackets, undo, DFS |
| Queue | `O(1)` front | `O(n)` | `O(1)` | `O(n)` | order of arrival matters — scheduling, BFS |
| Hash map / set | — | `O(1)` avg | `O(1)` avg | `O(n)` | you ask "have I seen this?" or "does X exist?" |
| Heap | `O(1)` min | `O(n)` | `O(log n)` | `O(n)` | you repeatedly need the best item — top-k, Dijkstra |
| Balanced BST | `O(log n)` | `O(log n)` | `O(log n)` | `O(n)` | you need sorted order *and* fast lookup |
| Trie | `O(L)` | `O(L)` | `O(L)` | `O(N·L)` | prefixes matter — autocomplete, dictionaries |
| Graph | — | `O(V + E)` | `O(1)` | `O(V + E)` | things connect to things — networks, maps, deps |

<a id="pick-an-approach"></a>

### Pick an approach

- **"Sorted array" + find a pair** — Two pointers, one at each end. `O(n)` time, `O(1)` space.
- **"Have I seen this before?"** — Hash set. Turns `O(n²)` time into `O(n)` average time using `O(n)` space.
- **"Top k" or "k-th largest"** — A heap of size `k`. `O(n log k)` time, `O(k)` space.
- **"Fewest moves / steps" (unweighted)** — BFS. `O(V + E)` time, `O(V)` space.
- **"Does a path exist?"** — DFS. `O(V + E)` time, `O(V)` space.
- **"Cheapest route" with non-negative costs** — Dijkstra. `O((V + E) log V)` time, `O(V)` space.
- **"How many ways" / "min or max cost"** — Dynamic programming. Time and space scale with `states × transitions` (often reducible via rolling variables).
- **"All combinations / permutations"** — Backtracking with pruning. Up to `O(n · 2ⁿ)` (subsets) or `O(n · n!)` (permutations) time, `O(n)` recursion-stack space.
- **"Prefix" or "autocomplete"** — Trie. `O(L)` time per query of length `L`, `O(N · L)` space across `N` words.
- **"Dependencies / prerequisites"** — Topological sort on a DAG. `O(V + E)` time, `O(V)` space.

<a id="how-to-attack-any-problem"></a>

### How to attack any problem

1. **Restate it** in your own words. Confirm the edge cases: empty input, one element, duplicates, negatives, maximum size.
2. **Write the brute force**, even just out loud. It gives you a correct baseline and a complexity to beat.
3. **Find the waste.** What is being recomputed? What gets thrown away between iterations?
4. **Match the pattern** from the list above.
5. **Say the complexity out loud** — time and space — before you call it done.

> **Key idea**
>
> Step 3 is the transferable skill. Two pointers, sliding windows, prefix sums, memoisation, monotonic stacks and hash maps are all the same move: *notice that you are throwing away work between iterations, and keep it instead.*

<a id="where-next"></a>

### Where to go next

1. 📘 Continue straight into the [Advanced level](#advanced) below — 38 deep-dive sections covering complexity proofs, memory layout, prefix sums, union-find, topological sort, MSTs, segment trees, string matching and a full practice roadmap.
2. 📚 Browse all guides in the [DSA Courses catalog](dsa-courses.html).
3. 📖 [VisuAlgo](https://visualgo.net/) — interactive visualisations of every structure here.
4. 🧠 [LeetCode](https://leetcode.com/) — for the repetitions. Time-box to 25 minutes, then read the solution and re-solve it from scratch the next day.

> *"Bad programmers worry about the code. Good programmers worry about data structures and their relationships."* — Linus Torvalds

---

<a id="advanced"></a>

## Advanced

Everything in depth: complexity proofs, hardware memory layout, two pointers, sliding window, prefix sums, hash-table internals, monotonic stacks and deques, recursion, balanced trees, heaps, tries, union-find, graph algorithms, DP, bit manipulation, segment trees, string matching, sweep line, cheat sheet, and practice roadmap.

<a id="unit-5"></a>

## Unit 5 — Foundations & Memory

How to measure an algorithm, and how memory shapes the real cost of every structure.

<a id="14-how-to-approach-advanced-dsa"></a>

## 14. How to Approach Advanced DSA

Data structures and algorithms is not a vocabulary test. It is the study of a single question: **given the shape of my data and the operations I need, what is the cheapest way to arrange it?** Every structure in this course is an answer to that question, and every structure is a trade — you buy fast lookups with extra memory, or fast inserts with slow scans. Nothing here is universally "best".

The material is arranged so that each section only depends on the ones before it. Complexity analysis comes first because it is the language everything else is described in. Then arrays, because arrays are what the hardware actually gives you and every other structure is either built on top of one or defined in contrast to one.

<a id="how-each-section-is-built"></a>

### How each section is built

1. **The idea in plain language** — what problem the structure solves and what it costs.
2. **A picture or an animation** — press Play, or step through with the arrows. Animations pause automatically when they scroll off screen.
3. **Implementations in Python and JavaScript** — click the language tabs at the top of any code block. Your choice is remembered across the whole page.
4. **Complexity and gotchas** — the numbers you should be able to recite, and the mistakes people actually make.
5. **When to reach for it** — the signal in a problem statement that says "use this".

> **Tip**
>
> Read with a keyboard nearby. Type the implementations out rather than copying them — the muscle memory of writing a binary search correctly is worth more than reading ten of them.

> **Key idea**
>
> New to the subject, or short on time? Start with the [Basic level](#basic) above — the same structures explained through everyday mental models in 13 visual topics, then come back here for the implementations, proofs and edge cases.

<a id="a-note-on-the-two-languages"></a>

### A note on the two languages

**Q1**

*How do language ergonomics and standard collections differ between Python and JavaScript?*

#### 1. The same idea, two languages
Python and JavaScript were chosen because they are the two languages most people already have. They are also instructive together: Python hands you `list`, `dict`, `set`, `heapq` and `deque` out of the box, while JavaScript gives you `Array`, `Map` and `Set` but *no* heap and no real deque. Where a language lacks a structure, this course implements it, which is the best possible way to learn how it works.


```python
# Python gives you a lot for free.
from collections import deque, defaultdict, Counter
import heapq

stack = []                      # list works as a stack
queue = deque()                 # O(1) pops from both ends
heap = []                       # heapq turns a list into a min-heap
lookup = {}                     # hash map
seen = set()                    # hash set
graph = defaultdict(list)       # adjacency list that self-initialises
freq = Counter("mississippi")   # {'i': 4, 's': 4, 'p': 2, 'm': 1}

# Time Complexity: O(1) container init, O(n) Counter build - Creating empty list, deque, dict, set, and defaultdict containers takes O(1) each, while Counter('mississippi') scans n characters in O(n) average time.
# Space Complexity: O(1) empty containers, O(k) Counter map - Empty collections allocate constant initial overhead, while freq stores counts for k <= n distinct characters.
```

```javascript
// JavaScript gives you less, so you build a little more.
const stack = [];               // push / pop
const queue = [];               // shift() is O(n) - use an index or a ring buffer
const heap = new MinHeap();     // not built in; we write one in section 32
const lookup = new Map();       // insertion-ordered hash map, any key type
const seen = new Set();
const graph = new Map();        // Map<node, node[]>
const freq = new Map();
for (const ch of "mississippi") freq.set(ch, (freq.get(ch) ?? 0) + 1);

// Time Complexity: O(1) container init, O(n) frequency loop - Instantiating empty Arrays, Maps, Set, and MinHeap takes O(1) each, while the for-of loop counts n characters with O(1) average Map get/set calls.
// Space Complexity: O(1) empty containers, O(k) frequency Map - Empty structures occupy O(1) space each, and freq stores k <= n unique character keys.
```

> **Warning**
>
> **The single most common JavaScript performance bug in interviews:** using `array.shift()` as a queue. It re-indexes the entire array, so it is `O(n)`, turning an `O(V + E)` BFS into `O(V²)`. Use a head pointer instead — section 25 shows how.

<a id="15-complexity-analysis"></a>

## 15. Complexity Analysis

- **Purpose** compare algorithms without running them
- **Measures** time, space
- **Ignores** constants, hardware, small inputs

Timing code with a stopwatch tells you about your laptop. Big-O tells you about your algorithm. It answers one specific question: *as the input grows, how does the work grow?* Constants and lower-order terms are dropped because they stop mattering once `n` gets large — an `O(n²)` algorithm will lose to an `O(n log n)` one eventually, no matter how cleverly the loop body is optimised.

<a id="the-notations"></a>

### The three notations

1. **Big-O** `O(f)` — an *upper* bound. "It grows no faster than this." This is what people mean 95% of the time.
2. **Big-Omega** `Ω(f)` — a *lower* bound. "It grows at least this fast." Comparison sorting is `Ω(n log n)`: no comparison sort can ever do better.
3. **Big-Theta** `Θ(f)` — a tight bound, when the upper and lower bounds match. Merge sort is `Θ(n log n)` because it is that fast on every possible input.

You should also separate **best / average / worst** case from these notations — they are independent axes. Quicksort's worst case is `O(n²)` and its average case is `O(n log n)`; both are Big-O statements about different input distributions.

<a id="the-growth-classes"></a>

### The growth classes, from best to worst

*Diagram labels:* input size n → · operations · O(1) · O(log n) · O(n) · O(n log n) · O(n²) · O(2ⁿ) · O(n!)

*The curves that matter. Anything above `O(n log n)` stops being usable long before the input gets interesting.*

1. `O(1)` **constant** — array index, hash lookup, push onto a stack. The input size is irrelevant.
2. `O(log n)` **logarithmic** — binary search, balanced tree operations, heap push/pop. You halve the problem each step. Doubling the input adds *one* step.
3. `O(n)` **linear** — a single pass. Doubling the input doubles the work. This is usually the floor, since you normally must at least read the input.
4. `O(n log n)` **linearithmic** — the good sorts, and any algorithm that sorts first. Practically indistinguishable from linear at real-world sizes.
5. `O(n²)` **quadratic** — nested loops over the same input, comparing every pair. Fine up to a few thousand items, painful beyond that.
6. `O(2ⁿ)` **exponential** — every subset. Naive recursive Fibonacci, brute-force subset problems. Dies around `n = 30`.
7. `O(n!)` **factorial** — every permutation. Travelling salesman by brute force. Dies around `n = 12`.

> **Key idea**
>
> A useful yardstick: a modern machine does roughly **10⁸ simple operations per second** in an interpreted language. If `n = 10⁵`, then `O(n²) = 10¹⁰` is far too slow but `O(n log n) ≈ 1.7 × 10⁶` is instant. Read the constraints in a problem and they will tell you the intended complexity.

<a id="how-to-count"></a>

### How to count, mechanically

1. **Sequential blocks add**, then you keep the largest: `O(n) + O(n²) = O(n²)`.
2. **Nested loops multiply**: a loop of `n` containing a loop of `m` is `O(n·m)`.
3. **Drop constants**: `O(3n + 50) = O(n)`. Three passes is still linear.
4. **A loop that divides the counter** (`i //= 2`, `i *= 2`) is `O(log n)`.
5. **Recursion**: multiply the number of calls by the work per call, or use the Master Theorem below.

**Q1**

*How do you calculate the Big-O time complexity of various loop structures?*

#### 1. Counting practice
Analyze single loops, nested iterations, independent sequential passes, and halving step counters to count precise operation bounds.


```python
def example(nums):                      # n = len(nums)
    total = 0                           # O(1)

    for x in nums:                      # O(n)
        total += x

    for i in range(len(nums)):          # O(n) outer
        for j in range(len(nums)):      # O(n) inner  -> O(n^2) together
            if nums[i] + nums[j] == 10:
                total += 1

    i = len(nums)
    while i > 1:                        # halves each time -> O(log n)
        i //= 2

    return total                        # O(n) + O(n^2) + O(log n) = O(n^2) time, O(1) space

def sum_pairs_once(nums):               # the classic O(n^2) -> O(n) rewrite
    seen, count = set(), 0
    for x in nums:                      # single pass, O(n) time
        count += (10 - x) in seen       # set membership is O(1) average
        seen.add(x)
    return count                        # O(n) time, O(n) extra space

# Time Complexity: O(n^2) for example, O(n) average for sum_pairs_once - example chains an O(n) sum loop, an O(n^2) nested pair loop, and an O(log n) halving while loop (O(n^2) total); sum_pairs_once scans nums once with O(1) average set lookups.
# Space Complexity: O(1) for example, O(n) for sum_pairs_once - example uses only scalar counters (total, x, i, j), whereas sum_pairs_once stores up to n distinct numbers in the seen set.
```

```javascript
function example(nums) {                  // n = nums.length
  let total = 0;                          // O(1)

  for (const x of nums) total += x;       // O(n)

  for (let i = 0; i < nums.length; i++) { // O(n) outer
    for (let j = 0; j < nums.length; j++) // O(n) inner -> O(n^2)
      if (nums[i] + nums[j] === 10) total++;
  }

  let i = nums.length;
  while (i > 1) i = Math.floor(i / 2);    // O(log n)

  return total;                           // dominated by O(n^2) time, O(1) space
}

function sumPairsOnce(nums) {             // the O(n^2) -> O(n) rewrite
  const seen = new Set();
  let count = 0;
  for (const x of nums) {                 // one pass, O(n)
    if (seen.has(10 - x)) count++;        // Set lookup is O(1) average
    seen.add(x);
  }
  return count;                           // O(n) time, O(n) space
}

// Time Complexity: O(n^2) for example, O(n) average for sumPairsOnce - example runs sequential O(n), O(n^2) nested, and O(log n) halving loops (dominated by O(n^2)); sumPairsOnce makes one O(n) pass with O(1) average Set.has/add operations.
// Space Complexity: O(1) for example, O(n) for sumPairsOnce - example allocates only scalar locals (total, i, j), whereas sumPairsOnce stores up to n values in the seen Set.
```

<a id="space-complexity"></a>

### Space complexity

Space is counted the same way, but only **auxiliary** space — extra memory your algorithm allocates — is usually reported. The input itself does not count. Three things people forget:

1. **The call stack is space.** Recursing `n` deep costs `O(n)` memory even if you allocate nothing. This is why a recursive traversal of a degenerate tree can overflow the stack.
2. **Slices and string concatenation allocate.** In Python `s[1:]` copies; in a loop that turns an `O(n)` algorithm into `O(n²)`. Use indices instead.
3. **Auxiliary space vs output space (and hidden library buffers).** When a problem requires returning a new result structure (such as an `n`-element array or all `2ⁿ` subsets), separate your working *auxiliary* space from the required *output* storage — and watch built-ins like Timsort (`list.sort()` in Python, `Array.prototype.sort()` in V8), which mutate in place yet allocate up to `O(n)` temporary merge space.

<a id="amortised-analysis"></a>

### Amortised analysis

Appending to a dynamic array is usually `O(1)`, but occasionally the array is full and must be copied to a bigger block, which is `O(n)`. Because the array doubles, that expensive copy happens exponentially rarely: after `n` appends the total copying work is `1 + 2 + 4 + … + n < 2n`. Spread across `n` operations that is `O(1)` each — **amortised constant**. The distinction matters: amortised `O(1)` means a long run is fast, not that every individual call is.

<a id="the-master-theorem"></a>

### The Master Theorem

For divide-and-conquer recurrences of the form `T(n) = a·T(n/b) + O(n^d)` — split into `a` subproblems of size `n/b`, with `O(n^d)` work to split and combine:

1. If `d > log_b(a)` the combine step dominates: `T(n) = O(n^d)`.
2. If `d = log_b(a)` every level costs the same: `T(n) = O(n^d · log n)`.
3. If `d < log_b(a)` the leaves dominate: `T(n) = O(n^(log_b a))`.

Merge sort is `a = 2, b = 2, d = 1`; since `log₂2 = 1 = d`, it is `O(n log n)`. Binary search is `a = 1, b = 2, d = 0`; `log₂1 = 0 = d`, giving `O(log n)`. Naive matrix multiplication by blocks is `a = 8, b = 2, d = 2`; `log₂8 = 3 > 2`, giving `O(n³)`.

<a id="16-how-memory-actually-works"></a>

## 16. How Memory Actually Works

Every complexity claim in this course rests on one hardware fact: **memory is a single enormous numbered array of bytes**, and the CPU can jump to any address in constant time. Everything else — objects, lists, trees, graphs — is a convention layered on top of that flat array.

*Diagram labels:* CONTIGUOUS ARRAY — one block, addresses computed by arithmetic · 10 · 20 · 30 · 40 · 50 · 1000 · 1008 · 1016 · 1024 · 1032 · addr = base + i × 8 · → O(1), cache friendly · LINKED NODES — scattered, each one must be followed · 10 · 20 · 30 · 40 · 2040 · 7112 · 3888 · 9024

*Contiguity is the whole difference between an array and a linked list. One supports arithmetic; the other supports pointer chasing.*

<a id="why-cache-locality-matters"></a>

### Why cache locality matters

The CPU does not fetch one byte at a time. It fetches a **cache line** — typically 64 bytes — and keeps it in a small, very fast memory close to the core. Reading `arr[0]` therefore drags `arr[1]` through `arr[7]` along for free. Walking an array is close to free after the first miss; walking a linked list is a cache miss per node, and a miss costs roughly **100×** a hit.

> **Key idea**
>
> Two structures with identical Big-O can differ by an order of magnitude in wall-clock time. Big-O tells you how the cost scales; cache locality tells you what the constant is. Prefer arrays until measurements say otherwise.

<a id="stack-versus-heap"></a>

### Stack versus heap

1. The **call stack** holds one frame per active function call: parameters, locals, and the return address. It grows and shrinks like a stack (hence the name) and is tiny — typically 1–8 MB. Runaway recursion exhausts it and you get `RecursionError` in Python or `RangeError: Maximum call stack size exceeded` in JavaScript.
2. The **heap** is the large pool where objects, lists and dictionaries live. It is managed by the garbage collector in both our languages, and allocation there is much more expensive than pushing a stack frame.

**Q1**

*What causes a stack overflow in recursive execution?*

#### 1. Watching the stack limit
Observe recursion depth limits by invoking self-calling functions until the process call stack exhausts its frame capacity.


```python
import sys

print(sys.getrecursionlimit())      # 1000 by default in CPython

def depth(n=0):
    try:
        return depth(n + 1)
    except RecursionError:
        return n

print(depth())                      # roughly 990-1000

# Python has no tail-call optimisation, so deep recursion must be
# rewritten as a loop with an explicit stack. This is why iterative
# graph traversals are safer on large inputs.

# Time Complexity: O(D) - depth(n) recurses once per frame until reaching CPython's recursion limit D (sys.getrecursionlimit(), ~1,000 by default) and unwinds D frames on RecursionError.
# Space Complexity: O(D) - Allocates D active stack frames on the Python call stack simultaneously before RecursionError is raised.
```

```javascript
function depth(n = 0) {
  try {
    return depth(n + 1);
  } catch {
    return n;                       // RangeError caught here
  }
}

console.log(depth());               // ~10,000-15,000 depending on engine

// No engine ships tail-call optimisation in practice either, so the same
// advice applies: convert deep recursion into an explicit stack loop.

// Time Complexity: O(D) - depth(n) makes D self-calls until exhausting the JS engine's call-stack capacity D (~10,000-15,000 frames) and unwinds the try/catch frames.
// Space Complexity: O(D) - Occupies D concurrent call-stack frames up to the engine's RangeError stack limit.
```

<a id="unit-6"></a>

## Unit 6 — Linear Structures & Hashing (Deep Dive)

Sequences and the techniques that make them fast: arrays, strings, two pointers, windows, prefix sums, hashing, lists, stacks and queues.

<a id="17-arrays-deep-dive"></a>

## 17. Arrays (Deep Dive)

- **Access** `O(1)`
- **Search** `O(n)`
- **Append** `O(1)*` amortised
- **Insert / delete at i** `O(n)`
- **Space** `O(n)`

An array is a contiguous block of equal-sized slots. Because the slots are equal-sized and adjacent, the address of element `i` is pure arithmetic: `base + i × element_size`. That single fact gives you `O(1)` random access and is the reason arrays are the default container in every language.

> **Analogy** 🎬
>
> **Picture it — cinema seats**
>
> Seats in a row, numbered in order. With a ticket for Seat 5 you do not ask everyone in seats 1 to 4 where it is — you walk straight there. But adding a seat between 3 and 4 means everyone from 4 onward shuffles right. Instant access, expensive insertion: the whole personality of an array.

The cost is rigidity. Inserting into the middle means every later element must shift right one slot, and deleting means they all shift left. Both are `O(n)`. A **dynamic array** (Python's `list`, JavaScript's `Array`) hides the fixed-size problem by allocating spare capacity and doubling when it runs out, which is where amortised `O(1)` append comes from.

*Diagram labels:* capacity 4, size 4 — full · a · b · c · d · append("e") → no room · allocate 2×, copy all n, free old · capacity 8, size 5 — room to spare · a · b · c · d · e · next 3 appends are O(1)

*Doubling means the expensive copy happens exponentially rarely, so the average cost per append stays constant.*

<a id="the-operations-that-cost"></a>

### The operations that cost

**Q1**

*How do dynamic array operations behave in Python and JavaScript?*

#### 1. Array fundamentals
Examine random indexing, appending, shifting insertions, element removals, and multi-dimensional array initialization traps.


```python
nums = [10, 20, 30, 40, 50]

nums[2]                 # O(1)  - pure address arithmetic
nums.append(60)         # O(1)* - amortised; may trigger a resize
nums.pop()              # O(1)  - removing from the end shifts nothing

nums.insert(1, 15)      # O(n)  - every later element shifts right
nums.pop(0)             # O(n)  - every later element shifts left
nums.remove(30)         # O(n)  - a search plus a shift
30 in nums              # O(n)  - linear scan; use a set for membership

nums.sort()             # O(n log n) - Timsort, in place, stable
sorted(nums)            # O(n log n) - returns a new list
nums.reverse()          # O(n)
nums[1:4]               # O(k)  - slicing COPIES; not free

# Two-dimensional arrays: build rows independently.
grid = [[0] * 4 for _ in range(3)]      # correct: 3 distinct rows
wrong = [[0] * 4] * 3                   # BUG: three references to ONE row
wrong[0][0] = 9
print(wrong)            # [[9,0,0,0],[9,0,0,0],[9,0,0,0]]

# Time Complexity: O(1) index/pop/append*, O(k) slice, O(n) insert/pop(0)/remove/in/reverse, O(n log n) sort, O(R * C) 2D init - Indexing and end pop/append* are O(1); slicing k items is O(k); middle insert, pop(0), remove, 'in', and reverse touch O(n) items; Timsort (sort/sorted) is O(n log n); 2D comprehension allocates R * C cells.
# Space Complexity: O(1) in-place ops, O(k) slice, O(n) sort/sorted, O(R * C) 2D grid - Index/append/pop/insert/reverse use O(1) extra memory (barring resize), nums[1:4] copies k items, Timsort/sorted() uses O(n) space, and the R x C grid allocates O(R * C) cells (vs O(R + C) aliased references in wrong).
```

```javascript
const nums = [10, 20, 30, 40, 50];

nums[2];                  // O(1)
nums.push(60);            // O(1)* amortised
nums.pop();               // O(1)

nums.splice(1, 0, 15);    // O(n) - insert at index 1
nums.shift();             // O(n) - removes the front, re-indexes everything
nums.indexOf(30);         // O(n)
nums.includes(30);        // O(n) - use a Set for membership tests

nums.sort((a, b) => a - b);  // O(n log n); WITHOUT the comparator JS sorts
                             // lexicographically: [1,10,2] not [1,2,10]
nums.slice(1, 4);         // O(k) - copies
nums.reverse();           // O(n) - in place

// Two-dimensional arrays: same aliasing trap as Python.
const grid = Array.from({ length: 3 }, () => new Array(4).fill(0)); // correct
const wrong = new Array(3).fill(new Array(4).fill(0));              // BUG
wrong[0][0] = 9;
console.log(wrong);       // every row shows 9 - they are the same array

// Time Complexity: O(1) index/pop/push*, O(k) slice, O(n) splice/shift/indexOf/includes/reverse, O(n log n) sort, O(R * C) 2D init - Indexing, pop, and amortized push are O(1); slice(1, 4) copies k items in O(k); splice, shift, indexOf, includes, and reverse scan/shift O(n) elements; sort is O(n log n); Array.from builds R * C cells.
// Space Complexity: O(1) in-place ops, O(k) slice, O(n) sort, O(R * C) 2D grid - In-place mutations use O(1) extra space, nums.slice(1, 4) allocates k elements, V8 Timsort uses up to O(n) temporary space, and Array.from allocates R * C distinct cells (vs O(R + C) aliased row refs in wrong).
```

> **Warning**
>
> Both languages share the **2-D aliasing trap**: multiplying or filling with a row object stores the same reference `n` times. Always construct each row with a comprehension or `Array.from`.

<a id="in-place-rotation"></a>

### A worked example: rotating in place

Rotating an array right by `k` looks like it needs a second array. The reversal trick does it with `O(1)` extra space — reverse everything, then reverse the two pieces. It is worth internalising because the same "reverse to rotate" idea shows up in string problems constantly.

```text
original [1, 2, 3, 4, 5, 6, 7] k = 3
                reverse all [7, 6, 5, 4, 3, 2, 1]
                reverse [0,k) [5, 6, 7, | 4, 3, 2, 1]
                reverse [k,n) [5, 6, 7, | 1, 2, 3, 4] ← rotated right by 3
```

**Q2**

*How do you rotate an array by k positions in O(1) extra space?*

#### 1. Rotate right by k in O(1) space
Reverse the entire array, reverse the first `k` elements, and reverse the remaining elements to cyclically shift all values in `O(n)` time without auxiliary memory.


```python
def rotate(nums, k):
    """Rotate nums right by k, in place. O(n) time, O(1) space."""
    n = len(nums)
    k %= n                          # rotating by n is a no-op
    if k == 0:
        return

    def reverse(lo, hi):
        while lo < hi:
            nums[lo], nums[hi] = nums[hi], nums[lo]
            lo, hi = lo + 1, hi - 1

    reverse(0, n - 1)               # whole array
    reverse(0, k - 1)               # first k
    reverse(k, n - 1)               # the rest

data = [1, 2, 3, 4, 5, 6, 7]
rotate(data, 3)
print(data)                         # [5, 6, 7, 1, 2, 3, 4]

# Time Complexity: O(n) - Three in-place two-pointer reverse calls over [0, n - 1], [0, k - 1], and [k, n - 1] execute n/2 + k/2 + (n - k)/2 = n swaps total.
# Space Complexity: O(1) - Swaps elements directly inside nums using only scalar variables n, k, lo, and hi.
```

```javascript
function rotate(nums, k) {
  const n = nums.length;
  k %= n;
  if (k === 0) return;

  const reverse = (lo, hi) => {
    while (lo < hi) {
      [nums[lo], nums[hi]] = [nums[hi], nums[lo]];
      lo++;
      hi--;
    }
  };

  reverse(0, n - 1);   // whole array
  reverse(0, k - 1);   // first k
  reverse(k, n - 1);   // the rest
}

const data = [1, 2, 3, 4, 5, 6, 7];
rotate(data, 3);
console.log(data);     // [5, 6, 7, 1, 2, 3, 4]

// Time Complexity: O(n) - Reversing [0, n - 1], [0, k - 1], and [k, n - 1] with two pointers performs at most n constant-time element swaps.
// Space Complexity: O(1) - Mutates nums in place using only scalar locals n, k, lo, and hi.
```

<a id="when-to-use-arrays"></a>

### When to reach for an array

1. You need **indexed access** or you iterate far more often than you insert.
2. The data is **fixed or grows only at the end**.
3. You care about **speed constants** — nothing beats a contiguous scan.
4. You are about to sort, binary search, or apply two pointers / sliding window — all of which require random access.

**Q3**

*Return an array where each position holds the product of every *other* element. `[1, 2, 3, 4]` becomes `[24, 12, 8, 6]`. Division is banned, and it must run in `O(n)`.*

#### 1. Product of array except self
Division would be a one-liner — until a single zero appears and the whole thing collapses. The division-free answer is two sweeps: one left-to-right accumulating the product of everything *before* each index, one right-to-left folding in everything *after*. The output array doubles as the scratch space, so the extra memory is `O(1)`.


```python
def product_except_self(nums):
    """O(n) time, O(1) extra space (the output does not count). No division."""
    out = [1] * len(nums)

    prefix = 1                          # product of everything to the left
    for i in range(len(nums)):
        out[i] = prefix
        prefix *= nums[i]

    suffix = 1                          # product of everything to the right
    for i in range(len(nums) - 1, -1, -1):
        out[i] *= suffix
        suffix *= nums[i]

    return out

print(product_except_self([1, 2, 3, 4]))    # [24, 12, 8, 6]
print(product_except_self([0, 4, 0]))       # [0, 0, 0] - zeros are handled

# Time Complexity: O(n) - Makes one forward pass of length n storing running prefix products into out and one backward pass of length n multiplying by running suffix products.
# Space Complexity: O(1) auxiliary (O(n) including output) - Uses only two scalar accumulators (prefix and suffix) and loop index i beyond the required n-element output list out.
```

```javascript
function productExceptSelf(nums) {      // O(n) time, O(1) extra space
  const out = new Array(nums.length).fill(1);

  let prefix = 1;                       // product of everything to the left
  for (let i = 0; i < nums.length; i++) {
    out[i] = prefix;
    prefix *= nums[i];
  }

  let suffix = 1;                       // product of everything to the right
  for (let i = nums.length - 1; i >= 0; i--) {
    out[i] *= suffix;
    suffix *= nums[i];
  }

  return out;
}

console.log(productExceptSelf([1, 2, 3, 4]));   // [24, 12, 8, 6]
console.log(productExceptSelf([0, 4, 0]));      // [0, 0, 0]

// Time Complexity: O(n) - Two sequential O(n) loops sweep left-to-right for prefix products and right-to-left for suffix products in O(1) work per index.
// Space Complexity: O(1) auxiliary (O(n) including output) - Allocates only scalar variables prefix, suffix, and i outside the returned n-element out array.
```

**Q4**

*Given daily stock prices, return the largest profit from a single buy followed by a later sell, or `0` if no trade is profitable.*

#### 1. Best time to buy and sell stock
The pairwise scan is `O(n²)`. Note that the best sale on any given day depends only on the **cheapest price seen so far** — a running minimum. That turns the problem into one pass over the array with two scalars, `O(n)` time and `O(1)` space.


```python
def max_profit(prices):
    """O(n) time, O(1) space. Track the cheapest buy seen so far."""
    cheapest, best = float("inf"), 0
    for price in prices:
        cheapest = min(cheapest, price)         # best day to have bought
        best = max(best, price - cheapest)      # sell today at today's price
    return best

print(max_profit([7, 1, 5, 3, 6, 4]))   # 5
print(max_profit([7, 6, 4, 3, 1]))      # 0 - never profitable

# Time Complexity: O(n) - Iterates through the n elements of prices in a single pass, computing min and max updates in O(1) per day.
# Space Complexity: O(1) - Maintains only two scalar tracking variables (cheapest and best).
```

```javascript
function maxProfit(prices) {            // O(n) time, O(1) space
  let cheapest = Infinity, best = 0;
  for (const price of prices) {
    cheapest = Math.min(cheapest, price);       // best day to have bought
    best = Math.max(best, price - cheapest);    // sell at today's price
  }
  return best;
}

console.log(maxProfit([7, 1, 5, 3, 6, 4]));   // 5
console.log(maxProfit([7, 6, 4, 3, 1]));      // 0 - never profitable

// Time Complexity: O(n) - Scans prices once with a for-of loop performing two O(1) Math.min/Math.max operations per price.
// Space Complexity: O(1) - Uses only two scalar variables (cheapest and best) regardless of array length.
```

<a id="18-strings-deep-dive"></a>

## 18. Strings (Deep Dive)

- **Index** `O(1)`
- **Concatenate** `O(n + m)`
- **Substring / slice** `O(k)`
- **Naive search** `O(n·m)`
- **Immutable** in both languages

**Q1**

*Why is repeated string concatenation expensive?*

#### 1. The quadratic concatenation trap
A string is an array of characters with one crucial extra property in both Python and JavaScript: **it is immutable**. You cannot change a character in place; every "modification" builds a whole new string. That single property is responsible for the most common accidental `O(n²)` in beginner code, whereas collecting pieces in a list/array and joining once runs in `O(n)` time and `O(n)` space.


```python
# BAD: each += allocates a new string and copies everything so far.
def build_bad(words):
    out = ""
    for w in words:
        out += w            # O(len(out)) each time -> O(n^2) overall
    return out

# GOOD: collect the pieces, join once. O(n) total.
def build_good(words):
    parts = []
    for w in words:
        parts.append(w)     # O(1) amortised
    return "".join(parts)   # one allocation of the final size

# Useful string operations
s = "Hello, World"
s.lower(), s.upper()        # O(n), new strings
s.split(", ")               # ['Hello', 'World']
s.replace("l", "L")         # O(n), new string
s.find("World")             # 7, or -1 if absent
s[::-1]                     # 'dlroW ,olleH' - reverse by slicing
list(s)                     # a mutable list of characters when you must edit

# Time Complexity: O(n^2) build_bad, O(n) build_good and string methods - With n total characters across m words, build_bad copies growing prefixes in O(n^2) worst-case time, whereas build_good appends m references and joins once in O(n + m) time; lower, upper, split, replace, find, slicing, and list(s) each scan the length-n string in O(n) time.
# Space Complexity: O(n) - build_bad holds an out string growing up to n characters, build_good stores m word references in parts plus the n-character joined string (O(n + m)), and each string method or slice allocates a new O(n) string or character list.
```

```javascript
// BAD in principle; engines optimise it with ropes, but do not rely on that.
function buildBad(words) {
  let out = "";
  for (const w of words) out += w;
  return out;
}

// GOOD: explicit and predictably O(n).
function buildGood(words) {
  const parts = [];
  for (const w of words) parts.push(w);
  return parts.join("");
}

const s = "Hello, World";
s.toLowerCase();            // O(n), new string
s.split(", ");              // ['Hello', 'World']
s.replaceAll("l", "L");     // O(n)
s.indexOf("World");         // 7, or -1
[...s].reverse().join("");  // 'dlroW ,olleH' - spread handles surrogate pairs
Array.from(s);              // mutable character array

// Time Complexity: O(n^2) buildBad (unoptimised), O(n) buildGood and string methods - Without engine rope optimisations, buildBad repeatedly copies prefixes in O(n^2) worst-case time across n total characters, while buildGood pushes m words and calls parts.join('') once in O(n + m) time; toLowerCase, split, replaceAll, indexOf, spread-reverse-join, and Array.from each run in O(n) time.
// Space Complexity: O(n) - buildGood stores m word references in parts plus the n-character result (O(n + m)), while [...s].reverse().join(''), Array.from(s), and the string transformations allocate O(n) character arrays or strings.
```

<a id="characters-are-not-bytes"></a>

### Characters are not bytes

Both languages index strings by code unit, not by "what a human calls a character". JavaScript strings are UTF-16, so an emoji occupies *two* slots and `"😀".length === 2`. Reversing with `s.split("").reverse()` corrupts such characters; spreading with `[...s]` iterates code points and is safe. Python 3 strings are sequences of code points, which avoids the surrogate problem but still splits combining accents.

<a id="frequency-counting"></a>

### The workhorse: frequency counting

**Q2**

*How do you verify if two strings are anagrams?*

#### 1. Anagrams by frequency count
A very large share of string problems — anagrams, permutations, "can we rearrange…", "longest substring with…" — reduce to counting characters. Tallying character frequencies checks whether two length-`n` strings are anagrams in `O(n)` time and `O(k)` auxiliary space (`k` distinct characters), whereas grouping words by sorting each word's letters takes `O(N log L)` time and `O(N)` space across `N` total characters (max word length `L`).


```python
from collections import Counter

def is_anagram(a: str, b: str) -> bool:
    """O(n) time, O(k) space where k = alphabet size."""
    if len(a) != len(b):
        return False
    return Counter(a) == Counter(b)

# Sorting also works but costs O(n log n):
#   return sorted(a) == sorted(b)

def group_anagrams(words):
    """Group words that are anagrams of each other. O(N log L) time, O(N) space (sorting each word)."""
    buckets = {}
    for w in words:
        key = tuple(sorted(w))          # canonical form; hashable
        buckets.setdefault(key, []).append(w)
    return list(buckets.values())

print(is_anagram("listen", "silent"))               # True
print(group_anagrams(["eat", "tea", "tan", "ate"])) # [['eat','tea','ate'], ['tan']]

# Time Complexity: O(n) is_anagram, O(N log L) group_anagrams - is_anagram builds and compares Counter(a) and Counter(b) over length-n strings in O(n) time; group_anagrams sorts each word w of length up to L via sorted(w) across N total characters in O(N log L) time.
# Space Complexity: O(k) is_anagram, O(N) group_anagrams - is_anagram stores frequency counts for up to k distinct characters in two Counter maps, while group_anagrams stores sorted character-tuple keys and all grouped words totalling N characters in buckets.
```

```javascript
function countChars(s) {
  const freq = new Map();
  for (const ch of s) freq.set(ch, (freq.get(ch) ?? 0) + 1);
  return freq;
}

function isAnagram(a, b) {              // O(n) time, O(k) space
  if (a.length !== b.length) return false;
  const freq = countChars(a);
  for (const ch of b) {
    const left = freq.get(ch);
    if (!left) return false;            // absent or already exhausted
    freq.set(ch, left - 1);
  }
  return true;
}

function groupAnagrams(words) {
  const buckets = new Map();
  for (const w of words) {
    const key = [...w].sort().join("");        // canonical form
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(w);
  }
  return [...buckets.values()];
}

console.log(isAnagram("listen", "silent"));               // true
console.log(groupAnagrams(["eat", "tea", "tan", "ate"])); // [['eat','tea','ate'],['tan']]

// Time Complexity: O(n) countChars/isAnagram, O(N log L) groupAnagrams - countChars and isAnagram scan length-n strings once with O(1) Map operations in O(n) time; groupAnagrams spreads and sorts each word of length up to L via [...w].sort() across N total characters in O(N log L) time.
// Space Complexity: O(k) countChars/isAnagram, O(N) groupAnagrams - countChars and isAnagram store at most k distinct character counts in the freq Map, while groupAnagrams stores sorted canonical string keys and all word references totalling N characters in buckets.
```

> **Interview**
>
> When a string problem mentions *lowercase English letters*, you can replace the hash map with a fixed 26-slot array indexed by `ord(ch) - ord('a')`. Same complexity, much smaller constant, and it makes comparing two counts a single array equality check.

**Q3**

*Decide whether a string is a palindrome, considering only letters and digits and ignoring case. `"A man, a plan, a canal: Panama"` is one.*

#### 1. Valid palindrome with two pointers
Building a cleaned copy and comparing it with its reverse is correct but allocates two extra strings. Two pointers walking inwards from both ends — skipping anything that is not alphanumeric — settles it in `O(n)` time and `O(1)` space.


```python
def is_palindrome(s):
    """O(n) time, O(1) space. Skips punctuation without building a new string."""
    left, right = 0, len(s) - 1
    while left < right:
        while left < right and not s[left].isalnum():
            left += 1                       # skip junk on the left
        while left < right and not s[right].isalnum():
            right -= 1                      # skip junk on the right
        if s[left].lower() != s[right].lower():
            return False
        left, right = left + 1, right - 1
    return True

print(is_palindrome("A man, a plan, a canal: Panama"))   # True
print(is_palindrome("race a car"))                       # False

# Time Complexity: O(n) - Converging pointers left and right only move inwards across s, testing isalnum() and lower() on each of the n characters at most once.
# Space Complexity: O(1) - Uses only two integer indices left and right without constructing a filtered or reversed copy of s.
```

```javascript
function isPalindrome(s) {                  // O(n) time, O(1) space
  const alnum = (c) => /[a-z0-9]/i.test(c);
  let left = 0, right = s.length - 1;
  while (left < right) {
    while (left < right && !alnum(s[left])) left++;      // skip junk
    while (left < right && !alnum(s[right])) right--;
    if (s[left].toLowerCase() !== s[right].toLowerCase()) return false;
    left++; right--;
  }
  return true;
}

console.log(isPalindrome("A man, a plan, a canal: Panama"));   // true
console.log(isPalindrome("race a car"));                       // false

// Time Complexity: O(n) - Pointers left and right converge from 0 and s.length - 1, applying the single-character regex alnum and toLowerCase() at most once per character.
// Space Complexity: O(1) - Maintains only scalar indices left and right plus the constant regex helper alnum with no auxiliary string allocation.
```

**Q4**

*Find the longest common prefix shared by an array of strings. `["flower", "flow", "flight"]` gives `"fl"`.*

#### 1. Longest common prefix
The prefix can never be longer than the shortest word, and it can only shrink. Walk the characters of the first word column by column and stop the instant one string disagrees — worst case `O(total characters)` time (plus `O(m)` auxiliary space if slicing `m` words via `words[1:]`, or `O(1)` auxiliary space when indexing directly, and `O(L)` output space for a length-`L` prefix).


```python
def longest_common_prefix(words):
    """O(total characters) worst case; usually exits after a few columns."""
    if not words:
        return ""
    for i, ch in enumerate(words[0]):       # walk the first word column by column
        for other in words[1:]:
            if i == len(other) or other[i] != ch:
                return words[0][:i]         # first disagreement ends the prefix
    return words[0]                         # the first word is itself the prefix

print(longest_common_prefix(["flower", "flow", "flight"]))   # "fl"
print(longest_common_prefix(["dog", "racecar"]))             # ""

# Time Complexity: O(S + m) - Walks at most L + 1 columns (where L is the shortest word length) across m words, slicing words[1:] and comparing up to S total characters across all words (O(S) for non-empty words).
# Space Complexity: O(m) auxiliary, O(L) output - Each outer iteration allocates a shallow list slice words[1:] holding m - 1 string references (O(m) auxiliary space), and returning words[0][:i] allocates a prefix string of length up to L.
```

```javascript
function longestCommonPrefix(words) {       // O(total characters) worst case
  if (words.length === 0) return "";
  for (let i = 0; i < words[0].length; i++) {
    const ch = words[0][i];
    for (const other of words.slice(1)) {
      if (i === other.length || other[i] !== ch) return words[0].slice(0, i);
    }
  }
  return words[0];                          // first word is the whole prefix
}

console.log(longestCommonPrefix(["flower", "flow", "flight"]));   // "fl"
console.log(longestCommonPrefix(["dog", "racecar"]));             // ""

// Time Complexity: O(S + m) - Iterates column by column up to the shortest word length L, slicing words.slice(1) and checking m - 1 words for at most S total character comparisons (O(S) for non-empty words).
// Space Complexity: O(m) auxiliary, O(L) output - words.slice(1) allocates a shallow array of m - 1 word references per column (O(m) auxiliary space), and words[0].slice(0, i) allocates the returned prefix of length up to L.
```

<a id="19-two-pointers"></a>

## 19. Two Pointers

- **Time** `O(n)`
- **Space** `O(1)`
- **Requires** sorted data or a monotonic property
- **Replaces** a nested `O(n²)` loop

Two pointers is the first genuine *technique* rather than a structure. The insight is simple: if the data is sorted, then comparing the two ends tells you something definitive, so you can eliminate one candidate per step instead of testing every pair. An `O(n²)` double loop collapses into a single `O(n)` pass with no extra memory.

> **Interactive animation:** `two-pointers` — rendered by the page script in the HTML version.

<a id="the-three-shapes"></a>

### The three shapes

1. **Converging** — one pointer at each end, moving towards each other. Pair sums, valid palindrome, container with most water, reversing in place.
2. **Same-direction (fast/slow)** — both start at the left; the fast one scans, the slow one marks where the next kept element goes. Removing duplicates, moving zeroes, partitioning.
3. **Two sequences** — one pointer per array, advancing whichever is behind. Merging sorted lists, intersection of sorted arrays, the merge step of merge sort.

**Q1**

*How do two pointers locate a target pair in a sorted array?*

#### 1. Converging: two-sum on a sorted array
Place pointers at opposite boundaries; if their sum is too small, advance the left pointer, and if too large, decrement the right pointer to find the target in `O(n)` time and `O(1)` space.


```python
def two_sum_sorted(nums, target):
    """Indices of a pair summing to target. O(n) time, O(1) space."""
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        total = nums[lo] + nums[hi]
        if total == target:
            return lo, hi
        if total < target:
            lo += 1         # need a bigger sum; nums[lo] is the smallest option
        else:
            hi -= 1         # need a smaller sum; nums[hi] is the biggest option
    return None

def is_palindrome(s: str) -> bool:
    """Ignore non-alphanumerics and case. O(n) time, O(1) space."""
    lo, hi = 0, len(s) - 1
    while lo < hi:
        while lo < hi and not s[lo].isalnum():
            lo += 1
        while lo < hi and not s[hi].isalnum():
            hi -= 1
        if s[lo].lower() != s[hi].lower():
            return False
        lo, hi = lo + 1, hi - 1
    return True

print(two_sum_sorted([1, 4, 7, 11, 15, 19, 24], 26))    # (2, 5)
print(is_palindrome("A man, a plan, a canal: Panama"))  # True

# Time Complexity: O(n) - Both two_sum_sorted and is_palindrome advance lo up or decrement hi down on every step until lo >= hi, visiting each of the n elements or characters at most once.
# Space Complexity: O(1) - Both functions use only scalar pointer indices lo and hi (plus total) without allocating auxiliary collections.
```

```javascript
function twoSumSorted(nums, target) {   // O(n) time, O(1) space
  let lo = 0;
  let hi = nums.length - 1;
  while (lo < hi) {
    const total = nums[lo] + nums[hi];
    if (total === target) return [lo, hi];
    if (total < target) lo++;           // need a bigger sum
    else hi--;                          // need a smaller sum
  }
  return null;
}

const isAlnum = (ch) => /[a-z0-9]/i.test(ch);

function isPalindrome(s) {              // O(n) time, O(1) space
  let lo = 0;
  let hi = s.length - 1;
  while (lo < hi) {
    while (lo < hi && !isAlnum(s[lo])) lo++;
    while (lo < hi && !isAlnum(s[hi])) hi--;
    if (s[lo].toLowerCase() !== s[hi].toLowerCase()) return false;
    lo++;
    hi--;
  }
  return true;
}

console.log(twoSumSorted([1, 4, 7, 11, 15, 19, 24], 26));   // [2, 5]
console.log(isPalindrome("A man, a plan, a canal: Panama")); // true

// Time Complexity: O(n) - Both twoSumSorted and isPalindrome shrink the [lo, hi] interval by at least one position per iteration, performing at most n comparisons.
// Space Complexity: O(1) - Uses only scalar indices lo, hi, and total (and returns a fixed 2-element index pair [lo, hi] when found).
```

**Q2**

*How do you remove duplicates from a sorted array in place?*

#### 1. Fast/slow: remove duplicates in place
Advance a fast reading pointer across every position while maintaining a slow writing pointer that only increments when discovering a novel value, preserving unique elements in `O(n)` time and `O(1)` auxiliary space.


```python
def dedupe_sorted(nums):
    """Keep unique values at the front; return the new length. O(n)/O(1)."""
    if not nums:
        return 0
    write = 1                       # slow pointer: next slot to fill
    for read in range(1, len(nums)):   # fast pointer: scans everything
        if nums[read] != nums[write - 1]:
            nums[write] = nums[read]
            write += 1
    return write

def move_zeroes(nums):
    """Push every zero to the end, keeping the order of the rest."""
    write = 0
    for read in range(len(nums)):
        if nums[read] != 0:
            nums[write], nums[read] = nums[read], nums[write]
            write += 1

data = [1, 1, 2, 2, 2, 3, 4, 4]
print(dedupe_sorted(data), data[:5])    # 4 [1, 2, 3, 4, 2]

z = [0, 3, 0, 5, 9, 0, 2]
move_zeroes(z)
print(z)                                # [3, 5, 9, 2, 0, 0, 0]

# Time Complexity: O(n) - Both dedupe_sorted and move_zeroes advance the fast read index across nums once in a single for-loop while updating the slow write index in O(1) per element.
# Space Complexity: O(1) - Both functions overwrite or swap elements of nums in place using only the two integer pointers read and write.
```

```javascript
function dedupeSorted(nums) {           // O(n) time, O(1) space
  if (nums.length === 0) return 0;
  let write = 1;                        // slow pointer
  for (let read = 1; read < nums.length; read++) {   // fast pointer
    if (nums[read] !== nums[write - 1]) nums[write++] = nums[read];
  }
  return write;
}

function moveZeroes(nums) {
  let write = 0;
  for (let read = 0; read < nums.length; read++) {
    if (nums[read] !== 0) {
      [nums[write], nums[read]] = [nums[read], nums[write]];
      write++;
    }
  }
}

const data = [1, 1, 2, 2, 2, 3, 4, 4];
console.log(dedupeSorted(data), data.slice(0, 4));  // 4 [1, 2, 3, 4]

const z = [0, 3, 0, 5, 9, 0, 2];
moveZeroes(z);
console.log(z);                          // [3, 5, 9, 2, 0, 0, 0]

// Time Complexity: O(n) - Both dedupeSorted and moveZeroes perform a single linear pass with read from 0/1 to nums.length - 1 and O(1) in-place writes or swaps at write.
// Space Complexity: O(1) - Mutates the input array nums in place using only scalar indices write and read.
```

> **Interview**
>
> **Recognition signal:** the problem says *sorted*, or asks for a pair/triplet, or demands `O(1)` extra space while rearranging an array. If the array is not sorted but order does not matter, sorting first for `O(n log n)` and then using two pointers is often the intended solution — that is how 3Sum works.

**Q3**

*Each entry of an array is the height of a vertical line. Pick two lines that, with the x-axis, hold the most water. `[1, 8, 6, 2, 5, 4, 8, 3, 7]` holds `49`.*

#### 1. Container with most water
Every pair is `O(n²)`. Start with the widest possible container — one pointer at each end — and move the pointer at the **shorter** line inwards. Moving the taller one can only lose area (the width shrinks and the height is still capped by the short line), so nothing better is ever skipped — `O(n)` time and `O(1)` space.


```python
def max_area(heights):
    """O(n) time, O(1) space. Always move the pointer at the shorter wall."""
    left, right, best = 0, len(heights) - 1, 0
    while left < right:
        height = min(heights[left], heights[right])     # the short wall caps it
        best = max(best, height * (right - left))
        if heights[left] < heights[right]:
            left += 1               # the short side is the only one worth moving
        else:
            right -= 1
    return best

print(max_area([1, 8, 6, 2, 5, 4, 8, 3, 7]))   # 49

# Time Complexity: O(n) - Starts with left = 0 and right = len(heights) - 1 and moves whichever pointer sits at the shorter wall inwards on each step, executing n - 1 iterations.
# Space Complexity: O(1) - Stores only four scalar integers: left, right, best, and height.
```

```javascript
function maxArea(heights) {             // O(n) time, O(1) space
  let left = 0, right = heights.length - 1, best = 0;
  while (left < right) {
    const height = Math.min(heights[left], heights[right]);
    best = Math.max(best, height * (right - left));
    if (heights[left] < heights[right]) left++;   // move the shorter wall
    else right--;
  }
  return best;
}

console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]));   // 49

// Time Complexity: O(n) - Advances left or decrements right on every while-loop iteration across heights.length - 1 steps, computing Math.min and Math.max in O(1).
// Space Complexity: O(1) - Maintains only scalar variables left, right, best, and height in constant extra memory.
```

<a id="20-sliding-window"></a>

## 20. Sliding Window

- **Time** `O(n)`
- **Space** `O(1)` or `O(k)`
- **Applies to** contiguous subarrays / substrings

Sliding window is two pointers specialised for **contiguous** ranges. Instead of recomputing a subarray's total from scratch every time you move, you update it incrementally: add the element entering on the right, subtract the element leaving on the left. Recomputation of `O(k)` per window becomes `O(1)`, and the whole scan becomes linear.

> **Interactive animation:** `sliding-window` — rendered by the page script in the HTML version.

<a id="fixed-versus-variable-windows"></a>

### Fixed versus variable windows

1. **Fixed size `k`** — the window always holds exactly `k` items. Slide it one step at a time. Maximum average, all anagrams of a pattern.
2. **Variable size** — grow the right edge greedily; whenever the window becomes invalid, shrink from the left until it is valid again. Longest substring without repeating characters, smallest subarray with sum ≥ target, longest substring with at most `k` distinct characters.

**Q1**

*How do you find the longest substring without repeating characters using a sliding window?*

#### 1. Variable window: longest substring without repeats
The variable form looks like a nested loop but is still `O(n)`: each index enters the window exactly once and leaves at most once, so the inner `while` runs at most `n` times in total across the whole outer loop — `O(n)` time, with `O(k)` auxiliary space for a character-index map (`k` distinct characters) or `O(1)` space for running numeric totals.


```python
def longest_unique(s: str) -> int:
    """Length of the longest substring with no repeated character. O(n)."""
    last_seen = {}          # char -> most recent index
    best = 0
    left = 0                # window is s[left:right]

    for right, ch in enumerate(s):
        # If we have seen ch inside the current window, jump left past it.
        if ch in last_seen and last_seen[ch] >= left:
            left = last_seen[ch] + 1
        last_seen[ch] = right
        best = max(best, right - left + 1)

    return best

def min_subarray_sum(nums, target):
    """Shortest subarray with sum >= target, or 0. Positive numbers only."""
    left = total = 0
    best = float("inf")

    for right, value in enumerate(nums):
        total += value                      # grow to the right
        while total >= target:              # shrink while still valid
            best = min(best, right - left + 1)
            total -= nums[left]
            left += 1

    return 0 if best == float("inf") else best

print(longest_unique("abcabcbb"))              # 3  ("abc")
print(min_subarray_sum([2, 3, 1, 2, 4, 3], 7)) # 2  ([4, 3])

# Time Complexity: O(n) - longest_unique scans s once with O(1) average dict lookups in last_seen; min_subarray_sum advances right n times and increments left at most n times total across the inner while loop.
# Space Complexity: O(k) longest_unique, O(1) min_subarray_sum - longest_unique stores up to k = min(n, alphabet_size) distinct characters in the last_seen dict, whereas min_subarray_sum uses only scalar variables left, total, and best.
```

```javascript
function longestUnique(s) {               // O(n) time, O(k) space
  const lastSeen = new Map();             // char -> most recent index
  let best = 0;
  let left = 0;

  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (lastSeen.has(ch) && lastSeen.get(ch) >= left) {
      left = lastSeen.get(ch) + 1;        // jump past the duplicate
    }
    lastSeen.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}

function minSubarraySum(nums, target) {   // positive numbers only
  let left = 0;
  let total = 0;
  let best = Infinity;

  for (let right = 0; right < nums.length; right++) {
    total += nums[right];                 // grow
    while (total >= target) {             // shrink while valid
      best = Math.min(best, right - left + 1);
      total -= nums[left++];
    }
  }
  return best === Infinity ? 0 : best;
}

console.log(longestUnique("abcabcbb"));               // 3
console.log(minSubarraySum([2, 3, 1, 2, 4, 3], 7));   // 2

// Time Complexity: O(n) - longestUnique visits each character once with O(1) Map lookups; minSubarraySum adds each element once as right grows and subtracts each element at most once as left advances.
// Space Complexity: O(k) longestUnique, O(1) minSubarraySum - longestUnique keeps at most k distinct characters in the lastSeen Map, while minSubarraySum uses only scalar variables left, total, and best.
```

> **Warning**
>
> Sliding window assumes that **growing the window never helps once it is invalid**. With negative numbers that assumption breaks — adding a negative value can bring a too-large sum back into range. For arrays containing negatives, use prefix sums with a hash map instead (next section).

**Q2**

*Given strings `s` and `t`, find the shortest substring of `s` that contains every character of `t` including duplicates. `("ADOBECODEBANC", "ABC")` gives `"BANC"`.*

#### 1. Minimum window substring
This is the hardest shape of the pattern, and the trick is the bookkeeping. Keep a count of what is still *missing* and a single `have` counter of how many distinct requirements are already satisfied. Expand the right edge until the window is valid, then shrink the left edge as far as it stays valid. Each index enters and leaves once: `O(n + m)` time and `O(k)` auxiliary space for the character frequency map (`k` distinct characters, plus `O(n)` worst-case output space for the returned substring slice).


```python
from collections import Counter

def min_window(s, t):
    """O(n + m) time. Each index is added once and removed at most once."""
    if not t or len(t) > len(s):
        return ""
    need = Counter(t)                       # character -> how many still needed
    missing = len(t)                        # total characters still owed
    best = (float("inf"), 0, 0)
    left = 0

    for right, ch in enumerate(s):
        if need[ch] > 0:
            missing -= 1                    # this character paid off a debt
        need[ch] -= 1                       # negatives mean "spare copies"

        while missing == 0:                 # window is valid - try to shrink it
            if right - left + 1 < best[0]:
                best = (right - left + 1, left, right)
            need[s[left]] += 1
            if need[s[left]] > 0:           # we just gave up a needed character
                missing += 1
            left += 1

    return "" if best[0] == float("inf") else s[best[1]:best[2] + 1]

print(min_window("ADOBECODEBANC", "ABC"))   # "BANC"

# Time Complexity: O(n + m) - Building Counter(t) takes O(m) time, then right visits each of the n characters of s once and left advances at most n times in the inner while loop, followed by at most an O(n) final slice.
# Space Complexity: O(k) auxiliary, O(n) output - The need Counter holds entries for up to k distinct characters across s and t, and s[best[1]:best[2] + 1] allocates up to O(n) characters for the returned substring.
```

```javascript
function minWindow(s, t) {                  // O(n + m) time
  if (!t || t.length > s.length) return "";
  const need = new Map();
  for (const ch of t) need.set(ch, (need.get(ch) ?? 0) + 1);

  let missing = t.length, left = 0, best = [Infinity, 0, 0];

  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if ((need.get(ch) ?? 0) > 0) missing--;   // paid off a debt
    need.set(ch, (need.get(ch) ?? 0) - 1);    // negatives are spare copies

    while (missing === 0) {                   // valid - shrink from the left
      if (right - left + 1 < best[0]) best = [right - left + 1, left, right];
      const out = s[left];
      need.set(out, need.get(out) + 1);
      if (need.get(out) > 0) missing++;       // gave up a needed character
      left++;
    }
  }

  return best[0] === Infinity ? "" : s.slice(best[1], best[2] + 1);
}

console.log(minWindow("ADOBECODEBANC", "ABC"));   // "BANC"

// Time Complexity: O(n + m) - Populating the need Map over t takes O(m) time, and the sliding window advances right n times and left at most n times across s before slicing the winning window.
// Space Complexity: O(k) auxiliary, O(n) output - The need Map stores counts for up to k distinct characters encountered in t and s, and s.slice(best[1], best[2] + 1) allocates up to O(n) output space.
```

**Q3**

*Given an array of positive integers and a target, find the length of the shortest contiguous subarray whose sum is at least the target, or `0` if none exists. `([2, 3, 1, 2, 4, 3], 7)` gives `2` (the run `[4, 3]`).*

#### 1. Minimum size subarray sum
This is the canonical *variable* window. Grow the right edge until the sum qualifies, then shrink the left edge for as long as it still qualifies, recording the best length each time. Because all values are positive, growing only ever increases the sum and shrinking only ever decreases it — that monotonicity is exactly what makes the two-pointer sweep valid, and each index enters and leaves once for `O(n)` time and `O(1)` space.


```python
def min_subarray_len(target, nums):
    """O(n) time, O(1) space. Valid only because every value is positive."""
    left = total = 0
    best = float("inf")

    for right, x in enumerate(nums):
        total += x
        while total >= target:                  # qualifies - try to shorten it
            best = min(best, right - left + 1)
            total -= nums[left]
            left += 1

    return 0 if best == float("inf") else best

print(min_subarray_len(7, [2, 3, 1, 2, 4, 3]))   # 2  ([4, 3])
print(min_subarray_len(11, [1, 1, 1, 1]))        # 0  (impossible)

# Time Complexity: O(n) - Each element x of nums is added once when right advances and subtracted at most once when the inner while loop increments left, for at most 2n pointer operations.
# Space Complexity: O(1) - Tracks only scalar state variables left, total, best, right, and x.
```

```javascript
function minSubArrayLen(target, nums) {         // O(n) time, O(1) space
  let left = 0, total = 0, best = Infinity;

  for (let right = 0; right < nums.length; right++) {
    total += nums[right];
    while (total >= target) {                   // qualifies - shorten it
      best = Math.min(best, right - left + 1);
      total -= nums[left++];
    }
  }

  return best === Infinity ? 0 : best;
}

console.log(minSubArrayLen(7, [2, 3, 1, 2, 4, 3]));   // 2
console.log(minSubArrayLen(11, [1, 1, 1, 1]));        // 0

// Time Complexity: O(n) - The outer for-loop increments right n times and the inner while-loop increments left monotonically at most n times across the entire execution.
// Space Complexity: O(1) - Uses only scalar variables left, right, total, and best with no auxiliary data structures.
```

<a id="21-prefix-sums-and-difference-arrays"></a>

## 21. Prefix Sums & Difference Arrays

- **Build** `O(n)`
- **Range query** `O(1)`
- **Space** `O(n)`
- **Trade** preprocessing for query speed

If you will be asked "what is the sum of `nums[i..j]`?" many times, answering each one by looping is `O(n)` per query. Precompute a running total instead and every query becomes one subtraction. This is the simplest example of the most important idea in algorithm design: **pay once up front to make the repeated operation cheap.**

```text
nums = [ 3, 1, 4, 1, 5, 9, 2 ]
                prefix = [0, 3, 4, 8, 9, 14, 23, 25] prefix[i] = sum of first i values
                ^ ^
                sum(nums[2..5]) = prefix[6] - prefix[2] = 23 - 4 = 19 one subtraction, O(1)
```

**Q1**

*How do prefix sums allow O(1) range sum queries?*

#### 1. 1-D prefix sums
Precompute running totals where each entry stores the cumulative sum up to that index; building the table takes `O(n)` time and `O(n)` space, after which any range sum `sum(nums[i..j])` is computed in `O(1)` time and `O(1)` auxiliary space via `prefix[j+1] - prefix[i]`.


```python
from itertools import accumulate

def build_prefix(nums):
    """prefix[i] = sum of nums[:i]; length n + 1 so no special cases."""
    prefix = [0] * (len(nums) + 1)
    for i, value in enumerate(nums):
        prefix[i + 1] = prefix[i] + value
    return prefix

nums = [3, 1, 4, 1, 5, 9, 2]
prefix = build_prefix(nums)                 # or: [0, *accumulate(nums)]
range_sum = lambda i, j: prefix[j + 1] - prefix[i]   # inclusive i..j
print(range_sum(2, 5))                      # 19

# Time Complexity: O(n) build, O(1) per query - build_prefix iterates through nums once to fill n + 1 cumulative sums in O(n) time, after which range_sum computes prefix[j + 1] - prefix[i] in O(1) time.
# Space Complexity: O(n) - Allocates the prefix list of length n + 1; each range_sum query uses O(1) auxiliary space.
```

```javascript
function buildPrefix(nums) {              // prefix[i] = sum of nums[0..i-1]
  const prefix = new Array(nums.length + 1).fill(0);
  for (let i = 0; i < nums.length; i++) prefix[i + 1] = prefix[i] + nums[i];
  return prefix;
}

const nums = [3, 1, 4, 1, 5, 9, 2];
const prefix = buildPrefix(nums);
const rangeSum = (i, j) => prefix[j + 1] - prefix[i];   // inclusive
console.log(rangeSum(2, 5));              // 19

// Time Complexity: O(n) build, O(1) per query - buildPrefix fills the (n + 1)-element prefix array in one O(n) loop, enabling rangeSum(i, j) to answer any range sum via a single subtraction in O(1) time.
// Space Complexity: O(n) - Stores n + 1 cumulative sums in the prefix array while queries use O(1) extra memory.
```

**Q2**

*How do you count subarrays that sum to k when numbers can be negative?*

#### 1. Counting subarrays with a given sum
Pairing prefix sums with a hash map answers a harder question: *how many* subarrays sum to exactly `k`. Because it never assumes the running total only grows, this one works with negative numbers in `O(n)` time and `O(n)` space (storing prefix-sum frequencies) — which is precisely where a sliding window fails.


```python
def subarrays_summing_to(nums, k):
    """Count subarrays with sum exactly k. Works with negatives. O(n)."""
    counts = {0: 1}         # a prefix sum of 0 has been seen once (empty prefix)
    running = answer = 0
    for value in nums:
        running += value
        # If running - k was seen before, every such position starts a valid
        # subarray ending here.
        answer += counts.get(running - k, 0)
        counts[running] = counts.get(running, 0) + 1
    return answer

print(subarrays_summing_to([1, 2, -1, 2, 1], 3))    # 3

# Time Complexity: O(n) - Iterates over nums in a single pass, updating running and performing O(1) average dictionary lookups and updates in counts at each element.
# Space Complexity: O(n) - The counts dictionary stores up to n + 1 distinct prefix sums seen so far.
```

```javascript
function subarraysSummingTo(nums, k) {    // handles negatives, O(n)
  const counts = new Map([[0, 1]]);       // empty prefix seen once
  let running = 0;
  let answer = 0;
  for (const value of nums) {
    running += value;
    answer += counts.get(running - k) ?? 0;
    counts.set(running, (counts.get(running) ?? 0) + 1);
  }
  return answer;
}

console.log(subarraysSummingTo([1, 2, -1, 2, 1], 3));   // 3

// Time Complexity: O(n) - Scans nums once, updating running and querying/updating the counts Map in O(1) average time per element.
// Space Complexity: O(n) - The counts Map holds up to n + 1 distinct running prefix-sum keys.
```

**Q3**

*How do you compute sub-matrix region sums in O(1) time?*

#### 1. 2-D prefix sums
The same idea lifts to two dimensions. Each cell stores the sum of the rectangle from the origin to it, built by **inclusion-exclusion** — add the cell above and the cell to the left, then subtract the corner you just counted twice. Building the table costs `O(rows · cols)` time and `O(rows · cols)` space; any sub-rectangle sum query then costs four lookups in `O(1)` time.


```python
def build_prefix_2d(grid):
    """pre[r][c] = sum of the rectangle from (0,0) to (r-1,c-1)."""
    rows, cols = len(grid), len(grid[0])
    pre = [[0] * (cols + 1) for _ in range(rows + 1)]
    for r in range(rows):
        for c in range(cols):
            pre[r + 1][c + 1] = (grid[r][c] + pre[r][c + 1]
                                 + pre[r + 1][c] - pre[r][c])   # inclusion-exclusion
    return pre

# Time Complexity: O(rows * cols) - Nested loops over rows and cols compute each entry pre[r + 1][c + 1] in O(1) arithmetic via four inclusion-exclusion terms.
# Space Complexity: O(rows * cols) - Allocates and returns the (rows + 1) by (cols + 1) 2D prefix-sum matrix pre.
```

```javascript
function buildPrefix2D(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const pre = Array.from({ length: rows + 1 }, () => new Array(cols + 1).fill(0));
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      pre[r + 1][c + 1] = grid[r][c] + pre[r][c + 1] + pre[r + 1][c] - pre[r][c];
    }
  }
  return pre;                             // inclusion-exclusion
}

// Time Complexity: O(rows * cols) - Allocates the 2D table and visits every cell (r, c) once in nested loops, computing each prefix rectangle sum in O(1) time.
// Space Complexity: O(rows * cols) - Allocates the (rows + 1) by (cols + 1) 2D array pre to hold cumulative rectangle sums.
```

**Q4**

*Find the index where the sum of everything to its left equals the sum of everything to its right. `[1, 7, 3, 6, 5, 6]` gives `3`.*

#### 1. Find the pivot index
Recomputing both sides at every index is `O(n²)`. One total plus a running left sum is enough: the right side is always `total − left − nums[i]`. A single pass, `O(n)` time and `O(1)` space.


```python
def pivot_index(nums):
    """O(n) time, O(1) space. right = total - left - nums[i], for free."""
    total = sum(nums)
    left = 0
    for i, x in enumerate(nums):
        if left == total - left - x:    # left side equals right side
            return i
        left += x
    return -1

print(pivot_index([1, 7, 3, 6, 5, 6]))   # 3
print(pivot_index([1, 2, 3]))            # -1

# Time Complexity: O(n) - Computes sum(nums) in O(n) time and then scans nums once in O(n) time comparing left against total - left - x.
# Space Complexity: O(1) - Maintains only scalar accumulators total, left, i, and x without storing a prefix array.
```

```javascript
function pivotIndex(nums) {             // O(n) time, O(1) space
  const total = nums.reduce((a, b) => a + b, 0);
  let left = 0;
  for (let i = 0; i < nums.length; i++) {
    if (left === total - left - nums[i]) return i;   // balanced here
    left += nums[i];
  }
  return -1;
}

console.log(pivotIndex([1, 7, 3, 6, 5, 6]));   // 3
console.log(pivotIndex([1, 2, 3]));            // -1

// Time Complexity: O(n) - Computes total via nums.reduce in O(n) time followed by a single O(n) indexed scan maintaining the running left sum.
// Space Complexity: O(1) - Uses only scalar numbers total, left, and i with no extra array allocation.
```

**Q5**

*In a binary array, find the longest subarray containing an equal number of `0`s and `1`s. `[0, 1, 0, 0, 1, 1, 0]` gives `6`.*

#### 1. Contiguous array of equal 0s and 1s
Rewrite every `0` as `−1`. An equal-count subarray is now a subarray summing to zero, which means the running total is the *same* at both ends. Store the first index at which each running total appears and the answer falls out in one pass: `O(n)` time and `O(n)` space for the hash map.


```python
def find_max_length(nums):
    """O(n) time. Treat 0 as -1: equal counts become a running sum of zero."""
    first_seen = {0: -1}                # running sum -> earliest index
    running = best = 0
    for i, x in enumerate(nums):
        running += 1 if x == 1 else -1
        if running in first_seen:
            best = max(best, i - first_seen[running])   # sum unchanged in between
        else:
            first_seen[running] = i     # only the EARLIEST index is useful
    return best

print(find_max_length([0, 1, 0, 0, 1, 1, 0]))   # 6

# Time Complexity: O(n) - Makes a single pass through nums, updating running by +1/-1 and performing one O(1) average dictionary lookup or insert in first_seen per index.
# Space Complexity: O(n) - The first_seen dictionary records earliest indices for up to n + 1 distinct running sums in [-n, n].
```

```javascript
function findMaxLength(nums) {          // O(n) time
  const firstSeen = new Map([[0, -1]]); // running sum -> earliest index
  let running = 0, best = 0;
  for (let i = 0; i < nums.length; i++) {
    running += nums[i] === 1 ? 1 : -1;  // treat 0 as -1
    if (firstSeen.has(running)) best = Math.max(best, i - firstSeen.get(running));
    else firstSeen.set(running, i);     // keep only the earliest index
  }
  return best;
}

console.log(findMaxLength([0, 1, 0, 0, 1, 1, 0]));   // 6

// Time Complexity: O(n) - Iterates through nums once, updating running and checking or inserting into the firstSeen Map in O(1) average time per step.
// Space Complexity: O(n) - The firstSeen Map stores at most n + 1 distinct running-sum keys and their earliest indices.
```

<a id="difference-arrays"></a>

### Difference arrays: the mirror image

**Q6**

*How do you perform multiple range updates efficiently using a difference array?*

#### 1. Range updates in O(1) each
Prefix sums make range *queries* cheap on static data. A difference array makes range *updates* cheap when you only need the final state. To add `v` to every element in `[i, j]`, record `+v` at `i` and `−v` at `j+1`; after all updates, one prefix-sum pass materialises the result. Each update is `O(1)` instead of `O(j − i)`, so applying `u` updates and materialising the length-`n` array takes `O(n + u)` total time and `O(n)` space.


```python
def apply_ranges(n, updates):
    """updates = [(start, end_inclusive, delta)]. O(n + len(updates))."""
    diff = [0] * (n + 1)
    for start, end, delta in updates:
        diff[start] += delta
        diff[end + 1] -= delta          # cancel the effect after the range

    result, running = [], 0
    for i in range(n):
        running += diff[i]              # prefix sum turns marks into values
        result.append(running)
    return result

# Three flight bookings on a 5-seat manifest.
print(apply_ranges(5, [(0, 2, 10), (1, 4, 20), (3, 3, 5)]))
# [10, 30, 30, 25, 20]

# Time Complexity: O(n + u) - Initialises diff of length n + 1 in O(n), applies all u = len(updates) range endpoint marks in O(1) each, and sweeps n positions once to accumulate result.
# Space Complexity: O(n) - Allocates the auxiliary diff list of size n + 1 plus the returned result list of size n.
```

```javascript
function applyRanges(n, updates) {        // updates: [start, endInclusive, delta]
  const diff = new Array(n + 1).fill(0);
  for (const [start, end, delta] of updates) {
    diff[start] += delta;
    diff[end + 1] -= delta;               // cancel after the range
  }

  const result = [];
  let running = 0;
  for (let i = 0; i < n; i++) {
    running += diff[i];                   // prefix sum materialises values
    result.push(running);
  }
  return result;
}

console.log(applyRanges(5, [[0, 2, 10], [1, 4, 20], [3, 3, 5]]));
// [10, 30, 30, 25, 20]

// Time Complexity: O(n + u) - Allocates and zeroes diff in O(n), marks u = updates.length ranges in O(u), and runs an n-step prefix-sum loop to build result.
// Space Complexity: O(n) - Uses O(n) auxiliary space for the (n + 1)-element diff array and O(n) output space for result.
```

<a id="22-hash-tables-deep-dive"></a>

## 22. Hash Tables (Deep Dive)

- **Insert / lookup / delete** `O(1)` average
- **Worst case** `O(n)`
- **Space** `O(n)`
- **No ordering** by key

A hash table is an array that you index with something other than an integer. A **hash function** converts the key into a bucket number, and then you use plain array indexing. That is the entire idea; everything else is damage control for the fact that two different keys can land in the same bucket.

> **Analogy** 📱
>
> **Picture it — your phone's contacts**
>
> You do not scroll through 1,000 names. You type "Alice" and the phone computes exactly which drawer that record lives in and opens it. A name goes in, a slot number comes out — and how many contacts you have stored makes no difference to how long it takes.

> **Interactive animation:** `hash-table` — rendered by the page script in the HTML version.

<a id="collisions"></a>

### Collisions and how they are handled

1. **Separate chaining** — each bucket holds a list (or, in modern Java, a tree once it gets long). Simple, tolerant of high load factors, costs an extra pointer hop.
2. **Open addressing** — on collision, probe for another empty slot (linear probing, quadratic probing, double hashing). Better cache behaviour, but deletion needs tombstones and performance collapses as the table fills. CPython's `dict` uses open addressing.

Both schemes rely on the **load factor** (items ÷ buckets) staying low. When it crosses a threshold — around 0.66 in CPython, 0.75 in Java — the table allocates a bigger array and **rehashes** every key. That single operation is `O(n)`, which is why hash table inserts are amortised `O(1)`, not truly constant.

> **Key idea**
>
> The `O(1)` is an *average* over a good hash function. If every key hashes to the same bucket, lookup degrades to a linear scan. This is a real attack vector — a **hash-flooding DoS** — which is why Python randomises string hashing per process and why you should never rely on hash iteration order.

<a id="what-can-be-a-key"></a>

### What can be a key

**Q1**

*What types can serve as hash table keys and how are maps and sets used?*

#### 1. Maps and sets in practice
A key must be **hashable**, which in practice means immutable — if a key mutates after insertion, its hash changes and the entry becomes unreachable. In Python that rules out `list`, `set` and `dict` as keys (use `tuple` or `frozenset`). JavaScript's plain objects stringify every key, so `obj[1]` and `obj["1"]` collide; `Map` does not do this and should be your default.


```python
from collections import defaultdict, Counter

# --- dict basics ---
ages = {"ada": 36, "alan": 41}
ages["grace"] = 45          # O(1) average insert
ages.get("linus", 0)        # 0 - no KeyError
"ada" in ages               # O(1) membership
del ages["alan"]            # O(1)

# defaultdict removes the "does this key exist yet?" boilerplate
graph = defaultdict(list)
graph["a"].append("b")      # no need to initialise graph["a"]

# Counter is a dict tuned for tallies
freq = Counter("mississippi")
print(freq.most_common(2))  # [('i', 4), ('s', 4)]

# --- set basics: a dict with no values ---
seen = {1, 2, 3}
seen.add(4)                 # O(1)
seen & {3, 4, 5}            # {3, 4} intersection
seen | {9}                  # union
seen - {1}                  # difference

# Tuple keys let you index by a composite - very common in DP and grids.
memo = {}
memo[(3, 7)] = "row 3, col 7"

def first_duplicate(nums):
    """The classic O(n) time / O(n) space trade against an O(n^2) scan."""
    seen = set()
    for x in nums:
        if x in seen:
            return x
        seen.add(x)
    return None

# Time Complexity: O(1) average dict/set ops, O(n) Counter/set algebra/first_duplicate - Individual dict/defaultdict/set inserts, lookups, and deletions take O(1) average time, while Counter(s), set intersection/union/difference, and first_duplicate(nums) scan up to n elements in O(n) average time.
# Space Complexity: O(n) - Stores O(n) elements across the hash tables, Counter frequencies, new sets returned by set algebra, and first_duplicate's seen set.
```

```javascript
// --- Map: the right default ---
const ages = new Map([["ada", 36], ["alan", 41]]);
ages.set("grace", 45);       // O(1) average
ages.get("linus") ?? 0;      // undefined -> 0
ages.has("ada");             // O(1)
ages.delete("alan");
ages.size;                   // O(1); plain objects need Object.keys().length

// Map preserves insertion order and accepts ANY key type.
const objKey = { id: 1 };
const meta = new Map([[objKey, "metadata"]]);   // impossible with a plain object

// --- Set ---
const seen = new Set([1, 2, 3]);
seen.add(4);
seen.has(2);                 // O(1)
const other = new Set([3, 4, 5]);
const intersection = [...seen].filter((x) => other.has(x));  // [3, 4]

// Composite keys must be serialised, since objects compare by reference.
const memo = new Map();
memo.set("3,7", "row 3, col 7");

function firstDuplicate(nums) {
  const seenValues = new Set();
  for (const x of nums) {
    if (seenValues.has(x)) return x;
    seenValues.add(x);
  }
  return null;
}

// Frequency tally, the JS way
function tally(items) {
  const freq = new Map();
  for (const item of items) freq.set(item, (freq.get(item) ?? 0) + 1);
  return freq;
}

// Time Complexity: O(1) average Map/Set ops, O(n) intersection/firstDuplicate/tally - Single Map/Set set, get, has, delete, add, and size operations take O(1) average time, while filtering [...seen] for intersection, firstDuplicate(nums), and tally(items) each iterate over n elements in O(n) average time.
// Space Complexity: O(n) - Allocates O(n) entries in seenValues (for firstDuplicate), freq (for tally), and the spread/filtered intersection array.
```

<a id="building-one-from-scratch"></a>

### Building one from scratch

**Q2**

*How do you implement a hash map from scratch using separate chaining?*

#### 1. A hash map with separate chaining
Implementing a hash map with chaining takes about thirty lines and removes all the mystery: hash each key into a bucket index, store key-value pairs in buckets, and rehash into a larger table when the load factor exceeds a threshold — giving `O(1)` average/amortised time for `put`, `get`, and `remove` (`O(n)` worst-case on full collision or resize) and `O(n)` space.


```python
class HashMap:
    def __init__(self, capacity=8):
        self.buckets = [[] for _ in range(capacity)]
        self.size = 0

    def _index(self, key):
        return hash(key) % len(self.buckets)

    def put(self, key, value):
        bucket = self.buckets[self._index(key)]
        for i, (k, _) in enumerate(bucket):
            if k == key:                    # update in place
                bucket[i] = (key, value)
                return
        bucket.append((key, value))
        self.size += 1
        if self.size / len(self.buckets) > 0.75:
            self._resize()

    def get(self, key, default=None):
        for k, v in self.buckets[self._index(key)]:
            if k == key:
                return v
        return default

    def remove(self, key):
        bucket = self.buckets[self._index(key)]
        for i, (k, _) in enumerate(bucket):
            if k == key:
                bucket.pop(i)
                self.size -= 1
                return True
        return False

    def _resize(self):
        """O(n), but happens rarely enough to amortise to O(1) per insert."""
        old = self.buckets
        self.buckets = [[] for _ in range(len(old) * 2)]
        self.size = 0
        for bucket in old:
            for k, v in bucket:
                self.put(k, v)

# Time Complexity: O(1) average/amortised put/get/remove (O(n) resize and worst-case) - Hashing and scanning a bucket chain take O(1) average time when load factor <= 0.75; doubling self.buckets in _resize costs O(n) but amortises to O(1) per insert (degrading to O(n) worst-case if all keys collide).
# Space Complexity: O(n) - Stores n (key, value) tuples across self.buckets, whose bucket array capacity stays proportional to n (O(n + capacity)).
```

```javascript
class HashMap {
  constructor(capacity = 8) {
    this.buckets = Array.from({ length: capacity }, () => []);
    this.size = 0;
  }

  #hash(key) {                          // FNV-style string hash
    const s = String(key);
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) % this.buckets.length;
  }

  put(key, value) {
    const bucket = this.buckets[this.#hash(key)];
    for (const entry of bucket) {
      if (entry[0] === key) {            // update in place
        entry[1] = value;
        return;
      }
    }
    bucket.push([key, value]);
    this.size++;
    if (this.size / this.buckets.length > 0.75) this.#resize();
  }

  get(key, fallback = undefined) {
    for (const [k, v] of this.buckets[this.#hash(key)]) if (k === key) return v;
    return fallback;
  }

  remove(key) {
    const bucket = this.buckets[this.#hash(key)];
    const i = bucket.findIndex(([k]) => k === key);
    if (i === -1) return false;
    bucket.splice(i, 1);
    this.size--;
    return true;
  }

  #resize() {                           // O(n), amortised away
    const old = this.buckets;
    this.buckets = Array.from({ length: old.length * 2 }, () => []);
    this.size = 0;
    for (const bucket of old) for (const [k, v] of bucket) this.put(k, v);
  }
}

// Time Complexity: O(1) average/amortised put/get/remove (O(n) resize and worst-case) - Assuming bounded key string length in #hash, bucket lookup/insert/remove runs in O(1) average time with O(n) table doubling in #resize amortised to O(1) per insert (O(n) worst-case under full hash collision).
// Space Complexity: O(n) - Holds n [key, value] pairs across this.buckets with array capacity maintained proportional to n (O(n + capacity)).
```

> **Interview**
>
> **Recognition signal:** any time you catch yourself writing a nested loop to ask "have I seen this before?" or "does the complement exist?", a hash set or map turns `O(n²)` into `O(n)`. That single substitution solves a startling fraction of interview questions.

**Q3**

*Return the indices of the two numbers in an unsorted array that add up to a target. Exactly one answer exists.*

#### 1. Two sum in one pass
The nested-loop answer is `O(n²)`. Instead ask a different question at each element: *have I already seen my complement?* A dictionary from value to index answers that in `O(1)` average time, so one pass settles it in `O(n)` time and `O(n)` space — and the map is filled *after* the lookup so an element never pairs with itself.


```python
def two_sum(nums, target):
    """O(n) time, O(n) space. Look up the complement instead of scanning for it."""
    seen = {}                           # value -> index
    for i, x in enumerate(nums):
        if target - x in seen:          # is my partner already behind me?
            return [seen[target - x], i]
        seen[x] = i                     # store AFTER the lookup
    return []

print(two_sum([2, 7, 11, 15], 9))       # [0, 1]
print(two_sum([3, 3], 6))               # [0, 1]

# Time Complexity: O(n) - Iterates through nums once, performing one O(1) average lookup (target - x in seen) and at most one insert into the seen dict per element.
# Space Complexity: O(n) - The seen dictionary stores up to n value-to-index mappings in the worst case.
```

```javascript
function twoSum(nums, target) {         // O(n) time, O(n) space
  const seen = new Map();               // value -> index
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);               // store AFTER the lookup
  }
  return [];
}

console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]
console.log(twoSum([3, 3], 6));         // [0, 1]

// Time Complexity: O(n) - Single for-loop over nums performing O(1) average Map.has, Map.get, and Map.set calls per element.
// Space Complexity: O(n) - The seen Map stores up to n numbers and their indices.
```

**Q4**

*Group a list of words so that anagrams land in the same bucket: `["eat", "tea", "tan", "ate", "nat", "bat"]` becomes `[["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]`.*

#### 1. Group anagrams
Comparing every word against every other is `O(n²·L)`. Build a **canonical key** that all anagrams of a word share and use it as a dictionary key. Sorting a word's letters is the easy key at `O(L log L)` per word (`O(n · L log L)` total); a 26-slot letter count is `O(L)` per word, giving `O(n · L)` total time and `O(n · L)` space across `n` words.


```python
from collections import defaultdict

def group_anagrams(words):
    """O(n * L) time with a count key. Anagrams collapse onto one bucket."""
    buckets = defaultdict(list)
    for word in words:
        counts = [0] * 26                       # a..z tally, order-independent
        for ch in word:
            counts[ord(ch) - ord("a")] += 1
        buckets[tuple(counts)].append(word)     # tuples are hashable, lists are not
    return list(buckets.values())

print(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))
# [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]

# Time Complexity: O(n * L) - For each of the n words (average/max length L), zeroes a 26-slot list, tallies its L characters, converts the 26 counts to a tuple in O(1), and appends to buckets.
# Space Complexity: O(n * L) - buckets stores up to n 26-integer tuple keys and groups all n words of length L (O(n) auxiliary tuple/reference overhead in Python plus O(n * L) total grouped string characters).
```

```javascript
function groupAnagrams(words) {                 // O(n * L) time
  const buckets = new Map();
  for (const word of words) {
    const counts = new Array(26).fill(0);       // a..z tally
    for (const ch of word) counts[ch.charCodeAt(0) - 97]++;
    const key = counts.join(",");               // Map keys compare by identity
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(word);
  }
  return [...buckets.values()];
}

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
// [['eat','tea','ate'], ['tan','nat'], ['bat']]

// Time Complexity: O(n * L) - For each of the n words of length L, fills a fixed 26-element counts array, scans L characters, serialises the 26 counts via join(','), and inserts into the buckets Map.
// Space Complexity: O(n * L) - buckets holds up to n serialised 26-count keys and references to all n grouped words totalling O(n * L) characters.
```

**Q5**

*Find the length of the longest run of consecutive integers in an unsorted array, in `O(n)` — so sorting is off the table. `[100, 4, 200, 1, 3, 2]` gives `4`.*

#### 1. Longest consecutive sequence
Drop everything into a set for `O(1)` membership tests. The linear bound comes from one guard: only begin counting at a value whose predecessor is absent, i.e. the true start of a run. Every run is then walked exactly once, so the whole algorithm runs in `O(n)` average time and `O(n)` space for the set.


```python
def longest_consecutive(nums):
    """O(n) time, O(n) space. Each run is walked once, from its true start."""
    seen = set(nums)
    best = 0
    for x in seen:
        if x - 1 in seen:               # not a run start - somebody else owns it
            continue
        length = 1
        while x + length in seen:       # walk this run to its end
            length += 1
        best = max(best, length)
    return best

print(longest_consecutive([100, 4, 200, 1, 3, 2]))          # 4
print(longest_consecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]))  # 9

# Time Complexity: O(n) - Building set(nums) takes O(n) average time, and the x - 1 in seen guard ensures the inner while loop only starts at true run beginnings, visiting each unique value at most once across all runs.
# Space Complexity: O(n) - The seen set stores up to n unique integers from nums.
```

```javascript
function longestConsecutive(nums) {     // O(n) time, O(n) space
  const seen = new Set(nums);
  let best = 0;
  for (const x of seen) {
    if (seen.has(x - 1)) continue;      // not the start of a run
    let length = 1;
    while (seen.has(x + length)) length++;
    best = Math.max(best, length);
  }
  return best;
}

console.log(longestConsecutive([100, 4, 200, 1, 3, 2]));   // 4

// Time Complexity: O(n) - Populating new Set(nums) costs O(n) average time, and skipping any x where seen.has(x - 1) guarantees each consecutive sequence is walked exactly once in O(n) total Set lookups.
// Space Complexity: O(n) - The seen Set stores up to n distinct numbers from nums.
```

<a id="23-linked-lists-deep-dive"></a>

## 23. Linked Lists (Deep Dive)

- **Access by index** `O(n)`
- **Insert / delete at a known node** `O(1)`
- **Search** `O(n)`
- **Space** `O(n)` + pointer overhead

A linked list gives up contiguity. Each node stores a value and the address of the next node, so nodes can live anywhere in memory. You lose `O(1)` indexing and cache locality; you gain the ability to splice elements in and out without moving anything else.

> **Analogy** 🗺️
>
> **Picture it — a treasure hunt**
>
> You start with one clue. It says "under the mango tree". At the mango tree is a note pointing to "the old well". You follow the chain of addresses to the treasure — and you cannot skip ahead to clue seven, because the only thing that knows where it is, is clue six.

> **Interactive animation:** `linked-list` — rendered by the page script in the HTML version.

<a id="variants"></a>

### The variants

1. **Singly linked** — one `next` pointer. Minimal memory; you can only walk forwards, and deleting a node requires its predecessor.
2. **Doubly linked** — `next` and `prev`. Costs one extra pointer per node but allows `O(1)` deletion given only the node itself, and backwards iteration. This is what an LRU cache is built from.
3. **Circular** — the tail points back to the head. Round-robin schedulers, ring buffers, the Josephus problem.

**Q1**

*How do you define a linked list node and build a chain?*

#### 1. Node type, and building a list
Construct a node holding a value and reference link, and populate nodes in reverse order so each points forward to its subsequent neighbor in `O(n)` time and `O(n)` output space (`O(1)` auxiliary space).


```python
class Node:
    __slots__ = ("value", "next")       # __slots__ saves memory per node

    def __init__(self, value, nxt=None):
        self.value = value
        self.next = nxt

def from_list(values):
    """Build a list back-to-front so each node points at the one after it."""
    head = None
    for value in reversed(values):
        head = Node(value, head)
    return head

def to_list(head):
    out = []
    while head:
        out.append(head.value)
        head = head.next
    return out

# Time Complexity: O(n) - Node creation is O(1); from_list iterates reversed(values) once to allocate n nodes, and to_list follows next pointers across all n nodes.
# Space Complexity: O(n) - from_list allocates n Node instances and to_list builds an n-element Python list out (both use O(1) auxiliary space beyond their O(n) outputs, as reversed(values) returns an O(1) iterator).
```

```javascript
class ListNode {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}

function fromArray(values) {          // build back-to-front
  let head = null;
  for (let i = values.length - 1; i >= 0; i--) head = new ListNode(values[i], head);
  return head;
}

function toArray(head) {
  const out = [];
  for (let cur = head; cur; cur = cur.next) out.push(cur.value);
  return out;
}

// Time Complexity: O(n) - ListNode construction is O(1); fromArray loops backwards over values.length elements to link n nodes, and toArray traverses all n nodes once.
// Space Complexity: O(n) - fromArray allocates n ListNode objects and toArray populates an n-element array out, each using O(1) auxiliary pointer space beyond the O(n) output.
```

**Q2**

*How do you reverse a linked list in place?*

#### 1. Reversing in place
Reversal is the canonical linked-list question. The whole trick is that you need three references live at once — save `next` before overwriting it, or the rest of the list becomes unreachable. Walking the chain once reverses it in `O(n)` time and `O(1)` auxiliary space.


```python
def reverse(head):
    """Flip every pointer. O(n) time, O(1) space - the canonical question."""
    prev = None
    while head:
        nxt = head.next     # 1. remember where we were going
        head.next = prev    # 2. flip this link backwards
        prev = head         # 3. prev advances
        head = nxt          # 4. head advances
    return prev             # prev is the old tail = the new head

head = from_list([1, 2, 3, 4, 5])
print(to_list(reverse(head)))       # [5, 4, 3, 2, 1]

# Time Complexity: O(n) - The while head loop visits each of the n linked-list nodes once, flipping head.next in four O(1) pointer assignments per node.
# Space Complexity: O(1) - reverse(head) rewires next pointers in place using only three node references: prev, head, and nxt.
```

```javascript
function reverse(head) {              // O(n) time, O(1) space
  let prev = null;
  let cur = head;
  while (cur) {
    const next = cur.next;            // 1. remember the rest
    cur.next = prev;                  // 2. flip the link
    prev = cur;                       // 3. advance prev
    cur = next;                       // 4. advance cur
  }
  return prev;                        // the old tail is the new head
}

console.log(toArray(reverse(fromArray([1, 2, 3, 4, 5]))));  // [5,4,3,2,1]

// Time Complexity: O(n) - Iterates cur across all n nodes once, reversing cur.next in O(1) pointer updates per step.
// Space Complexity: O(1) - reverse(head) mutates links in place using only three local references: prev, cur, and next.
```

**Q3**

*How do fast and slow pointers detect cycles and locate midpoints?*

#### 1. Fast and slow pointers: cycle detection and midpoint
These two belong together: both run a slow pointer at one step and a fast pointer at two, and differ only in what they do with the result. One detects a loop, the other lands on the midpoint — the same mechanism answering two questions in a single `O(n)` pass with `O(1)` auxiliary space.


```python
def has_cycle(head):
    """Floyd's tortoise and hare. O(n) time, O(1) space."""
    slow = fast = head
    while fast and fast.next:
        slow = slow.next            # one step
        fast = fast.next.next       # two steps
        if slow is fast:            # if there is a loop they must meet
            return True
    return False

def middle(head):
    """The slow pointer lands on the middle when fast reaches the end."""
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    return slow

# Time Complexity: O(n) - In middle, fast advances two nodes per step for floor(n / 2) iterations; in has_cycle, fast either hits None in n / 2 steps or laps slow within one cycle length (at most O(n) steps).
# Space Complexity: O(1) - Both has_cycle and middle maintain only two node pointers, slow and fast, rather than a visited set.
```

```javascript
function hasCycle(head) {             // Floyd's tortoise and hare
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}

function middle(head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
}

// Time Complexity: O(n) - Both hasCycle and middle advance slow by 1 link and fast by 2 links per iteration, terminating within O(n) steps whether cyclic or acyclic.
// Space Complexity: O(1) - Both functions allocate only the two pointer variables slow and fast.
```

> **Key idea**
>
> **Two techniques carry most linked-list problems.** First, a **dummy head** node in front of the real list removes every "what if I am deleting the first element?" special case. Second, **fast and slow pointers** find the middle, detect cycles, and locate the `k`-th node from the end in a single pass with constant memory.

<a id="lru-cache"></a>

### Where doubly linked lists earn their keep: an LRU cache

**Q4**

*How do you design a Least Recently Used (LRU) Cache with O(1) operations?*

#### 1. LRU cache in O(1)
An LRU cache needs `O(1)` lookup *and* `O(1)` "move this item to most recently used". A hash map alone gives the first; a doubly linked list alone gives the second. Combining them — map from key to node, list maintaining recency order — gives `O(1)` average time for both `get` and `put` in `O(capacity)` space, and it is exactly how `OrderedDict` and JavaScript's `Map` are implemented internally.


```python
class LRUCache:
    """Hash map for O(1) lookup + doubly linked list for O(1) reordering."""

    class _Node:
        __slots__ = ("key", "value", "prev", "next")

        def __init__(self, key=None, value=None):
            self.key, self.value = key, value
            self.prev = self.next = None

    def __init__(self, capacity):
        self.capacity = capacity
        self.table = {}
        # Sentinel head/tail so no insertion or removal is a special case.
        self.head, self.tail = self._Node(), self._Node()
        self.head.next, self.tail.prev = self.tail, self.head

    def _unlink(self, node):
        node.prev.next, node.next.prev = node.next, node.prev

    def _push_front(self, node):
        node.next, node.prev = self.head.next, self.head
        self.head.next.prev = node
        self.head.next = node

    def get(self, key):
        node = self.table.get(key)
        if node is None:
            return -1
        self._unlink(node)          # touch it: move to the front
        self._push_front(node)
        return node.value

    def put(self, key, value):
        if key in self.table:
            node = self.table[key]
            node.value = value
            self._unlink(node)
            self._push_front(node)
            return
        if len(self.table) == self.capacity:
            lru = self.tail.prev    # the node just before the tail sentinel
            self._unlink(lru)
            del self.table[lru.key]
        node = self._Node(key, value)
        self.table[key] = node
        self._push_front(node)

cache = LRUCache(2)
cache.put(1, "a"); cache.put(2, "b")
cache.get(1)                 # 'a' - 1 is now most recent
cache.put(3, "c")            # evicts key 2
print(cache.get(2))          # -1

# Time Complexity: O(1) average per get/put - get and put perform O(1) average dict lookups/inserts/deletes in self.table plus O(1) doubly-linked-list pointer splices in _unlink and _push_front.
# Space Complexity: O(capacity) - Evicts the tail-adjacent LRU node whenever len(self.table) == self.capacity, keeping at most capacity _Node entries (plus two sentinels) in memory.
```

```javascript
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.table = new Map();
    // Sentinel head/tail remove every edge case.
    this.head = { key: null, value: null };
    this.tail = { key: null, value: null };
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  #unlink(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  #pushFront(node) {
    node.next = this.head.next;
    node.prev = this.head;
    this.head.next.prev = node;
    this.head.next = node;
  }

  get(key) {
    const node = this.table.get(key);
    if (!node) return -1;
    this.#unlink(node);
    this.#pushFront(node);            // touch it
    return node.value;
  }

  put(key, value) {
    const existing = this.table.get(key);
    if (existing) {
      existing.value = value;
      this.#unlink(existing);
      this.#pushFront(existing);
      return;
    }
    if (this.table.size === this.capacity) {
      const lru = this.tail.prev;
      this.#unlink(lru);
      this.table.delete(lru.key);
    }
    const node = { key, value, prev: null, next: null };
    this.table.set(key, node);
    this.#pushFront(node);
  }
}

const cache = new LRUCache(2);
cache.put(1, "a");
cache.put(2, "b");
cache.get(1);                         // 'a'
cache.put(3, "c");                    // evicts key 2
console.log(cache.get(2));            // -1

// Time Complexity: O(1) average per get/put - get and put use O(1) average Map operations on this.table combined with constant-time pointer updates in #unlink and #pushFront.
// Space Complexity: O(capacity) - this.table and the doubly linked list store at most capacity nodes plus the head and tail sentinel objects.
```

> **Warning**
>
> Outside interviews and specific structures like LRU caches, adjacency lists and free lists, linked lists are usually the *wrong* choice. A dynamic array beats them on almost every real workload because of cache locality, even for middle insertions at small sizes.

<a id="24-stacks-deep-dive"></a>

## 24. Stacks (Deep Dive)

- **Push / pop / peek** `O(1)`
- **Search** `O(n)`
- **Space** `O(n)`
- **Discipline** LIFO — last in, first out

A stack is any collection where you only add and remove at one end. That restriction sounds limiting, but it is exactly the shape of **nesting**: the most recently opened thing must be the first one closed. Function calls, brackets, HTML tags, undo history, and depth-first search are all nesting problems, which is why the stack appears everywhere.

> **Analogy** 🍽️
>
> **Picture it — a pile of plates**
>
> You stack washed plates one on another. The last one down is the first one up. Pull from the bottom and the pile comes down — which is exactly why a function cannot return before the functions it called have returned.

> **Interactive animation:** `stack-queue` — rendered by the page script in the HTML version.

**Q1**

*How do you validate balanced brackets using a stack?*

#### 1. Balanced brackets - the canonical stack problem
Push opening symbols onto a LIFO stack; when encountering a closing symbol, pop the top element to verify that they form a matching pair in `O(n)` time and `O(n)` worst-case space.


```python
def is_balanced(s: str) -> bool:
    """O(n) time, O(n) space."""
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []

    for ch in s:
        if ch in "([{":
            stack.append(ch)            # remember what must be closed
        elif ch in pairs:
            # Must close the MOST RECENT opener - that is the LIFO rule.
            if not stack or stack.pop() != pairs[ch]:
                return False

    return not stack                    # nothing may be left open

print(is_balanced("{[()]}"))    # True
print(is_balanced("{[(])}"))    # False - correct count, wrong nesting

# Time Complexity: O(n) - Scans each of the n characters in s once, pushing openers or popping and comparing closers against the 3-entry pairs dict in O(1) per character.
# Space Complexity: O(n) - In the worst case (e.g. n opening brackets), stack grows to hold n characters alongside the constant 3-key pairs dictionary.
```

```javascript
function isBalanced(s) {                // O(n) time, O(n) space
  const pairs = { ")": "(", "]": "[", "}": "{" };
  const stack = [];

  for (const ch of s) {
    if (ch === "(" || ch === "[" || ch === "{") {
      stack.push(ch);
    } else if (ch in pairs) {
      if (stack.pop() !== pairs[ch]) return false;   // wrong or missing opener
    }
  }
  return stack.length === 0;            // nothing left open
}

console.log(isBalanced("{[()]}"));      // true
console.log(isBalanced("{[(])}"));      // false

// Time Complexity: O(n) - Iterates through every character of s once, executing at most one O(1) stack.push or stack.pop and pairs lookup per step.
// Space Complexity: O(n) - The stack array holds up to n opening brackets in the worst case.
```

<a id="monotonic-stack"></a>

### The monotonic stack

This is the highest-value stack idea and the one people miss. Keep the stack sorted (increasing or decreasing) by popping anything that would break the order as you push. Every element is pushed once and popped once, so the whole thing is `O(n)` even though it looks like a nested loop. It answers "for each element, what is the next greater/smaller one?" — the core of daily temperatures, stock spans, largest rectangle in a histogram, and trapping rain water.

```text
temps = [73, 74, 75, 71, 69, 72, 76, 73]
                answer = [ 1, 1, 4, 2, 1, 1, 0, 0] days until a warmer temperature

                stack holds INDICES whose answer is still unknown, with decreasing temperatures:
                i=0 push 0 stack [0]
                i=1 74 > 73 pop 0 -> ans[0]=1 stack [1]
                i=2 75 > 74 pop 1 -> ans[1]=1 stack [2]
                i=3 71 < 75 push 3 stack [2,3]
                i=4 69 < 71 push 4 stack [2,3,4]
                i=5 72 > 69 pop 4 -> ans[4]=1
                72 > 71 pop 3 -> ans[3]=2 stack [2,5]
                i=6 76 > 72 pop 5 -> ans[5]=1
                76 > 75 pop 2 -> ans[2]=4 stack [6]
                i=7 73 < 76 push 7 stack [6,7] -> both keep answer 0
```

**Q2**

*How does a monotonic stack find the next greater element in O(n) time?*

#### 1. Monotonic stack: next greater element
Maintain a stack of indices with decreasing values; pop and record answers for all elements smaller than the current value before pushing the new index. Because each index is pushed once and popped at most once, this runs in `O(n)` time and `O(n)` space.


```python
def days_until_warmer(temps):
    """For each day, how many days until a warmer one. O(n) time and space."""
    answer = [0] * len(temps)
    stack = []                          # indices, temperatures decreasing

    for i, t in enumerate(temps):
        # Everything cooler than today has just found its answer.
        while stack and temps[stack[-1]] < t:
            j = stack.pop()
            answer[j] = i - j
        stack.append(i)

    return answer                       # unresolved indices keep 0

def largest_rectangle(heights):
    """Largest rectangle in a histogram. O(n) with a monotonic stack."""
    stack = []                          # indices, heights increasing
    best = 0
    for i, h in enumerate([*heights, 0]):   # sentinel 0 flushes the stack
        while stack and heights[stack[-1]] >= h:
            height = heights[stack.pop()]
            # The bar extends left to the previous smaller bar (exclusive).
            left = stack[-1] + 1 if stack else 0
            best = max(best, height * (i - left))
        stack.append(i)
    return best

print(days_until_warmer([73, 74, 75, 71, 69, 72, 76, 73]))
# [1, 1, 4, 2, 1, 1, 0, 0]
print(largest_rectangle([2, 1, 5, 6, 2, 3]))    # 10

# Time Complexity: O(n) - In both days_until_warmer and largest_rectangle, each of the n indices (plus one sentinel in largest_rectangle) is pushed onto stack once and popped by the inner while loop at most once.
# Space Complexity: O(n) - days_until_warmer allocates an n-element answer list and an O(n) monotonic index stack; largest_rectangle allocates the (n + 1)-element [*heights, 0] list and an O(n) index stack.
```

```javascript
function daysUntilWarmer(temps) {       // O(n) time and space
  const answer = new Array(temps.length).fill(0);
  const stack = [];                     // indices, decreasing temperatures

  for (let i = 0; i < temps.length; i++) {
    while (stack.length && temps[stack.at(-1)] < temps[i]) {
      const j = stack.pop();
      answer[j] = i - j;                // today resolves day j
    }
    stack.push(i);
  }
  return answer;
}

function largestRectangle(heights) {    // O(n)
  const stack = [];                     // indices, increasing heights
  let best = 0;
  const bars = [...heights, 0];         // sentinel flushes the stack

  for (let i = 0; i < bars.length; i++) {
    while (stack.length && heights[stack.at(-1)] >= bars[i]) {
      const height = heights[stack.pop()];
      const left = stack.length ? stack.at(-1) + 1 : 0;
      best = Math.max(best, height * (i - left));
    }
    stack.push(i);
  }
  return best;
}

console.log(daysUntilWarmer([73, 74, 75, 71, 69, 72, 76, 73]));
// [1, 1, 4, 2, 1, 1, 0, 0]
console.log(largestRectangle([2, 1, 5, 6, 2, 3]));   // 10

// Time Complexity: O(n) - Both daysUntilWarmer and largestRectangle push each index onto stack once and pop each index at most once across the entire scan, giving O(n) total operations.
// Space Complexity: O(n) - daysUntilWarmer allocates the length-n answer array and O(n) stack, while largestRectangle allocates the (n + 1)-element bars array and O(n) stack.
```

**Q3**

*Design a stack with `push`, `pop`, `top` and `get_min`, every one of them `O(1)`.*

#### 1. Min stack
Caching a single minimum breaks as soon as it is popped — you would have to rescan. The fix is to notice that the history of minima is itself a stack: push the running minimum alongside every value so the two structures rise and fall together. `O(1)` everywhere, `O(n)` extra memory.


```python
class MinStack:
    """All four operations are O(1). The mins stack mirrors the main stack."""

    def __init__(self):
        self._items = []
        self._mins = []                 # _mins[i] = min of _items[0..i]

    def push(self, x):
        self._items.append(x)
        self._mins.append(x if not self._mins else min(x, self._mins[-1]))

    def pop(self):
        self._mins.pop()                # pop both - they always match in height
        return self._items.pop()

    def top(self):
        return self._items[-1]

    def get_min(self):
        return self._mins[-1]           # O(1): no scanning, ever

s = MinStack()
for v in (5, 2, 7, 2):
    s.push(v)
print(s.get_min())                      # 2
s.pop(); s.pop()
print(s.get_min())                      # 2 - the first 2 is still in there

# Time Complexity: O(1) per operation (amortised push/pop) - push and pop append/pop at the end of Python lists _items and _mins in O(1) amortised time, while top and get_min index [-1] in strict O(1) time.
# Space Complexity: O(n) - Stores n elements in self._items and n parallel running minima in self._mins across n pushed items (O(1) auxiliary space per method call).
```

```javascript
class MinStack {                        // all four operations are O(1)
  #items = [];
  #mins = [];                           // #mins[i] = min of #items[0..i]

  push(x) {
    this.#items.push(x);
    const previous = this.#mins.length ? this.#mins[this.#mins.length - 1] : x;
    this.#mins.push(Math.min(x, previous));
  }
  pop()    { this.#mins.pop(); return this.#items.pop(); }
  top()    { return this.#items[this.#items.length - 1]; }
  getMin() { return this.#mins[this.#mins.length - 1]; }   // O(1)
}

const s = new MinStack();
[5, 2, 7, 2].forEach((v) => s.push(v));
console.log(s.getMin());                // 2
s.pop(); s.pop();
console.log(s.getMin());                // 2

// Time Complexity: O(1) per operation (amortised push) - push appends to #items and #mins in O(1) amortised time, while pop, top, and getMin access or pop the tail of both arrays in O(1) time.
// Space Complexity: O(n) - Maintains two parallel private arrays #items and #mins each of length n for n stored elements.
```

<a id="25-queues-and-deques"></a>

## 25. Queues & Deques

- **Enqueue / dequeue** `O(1)`
- **Deque** `O(1)` at both ends
- **Space** `O(n)` (`O(capacity)` for fixed ring buffer)
- **Discipline** FIFO — first in, first out

A queue is fairness: whatever arrived first leaves first. It models real waiting lines, task schedulers, message buses, printer spools — and, most importantly for this course, it is the engine of breadth-first search. Because BFS explores in arrival order, it visits nodes in order of distance from the source, which is why it finds shortest paths in unweighted graphs.

> **Analogy** 🎟️
>
> **Picture it — a ticket counter**
>
> People queue for cinema tickets. First to arrive, first served; new arrivals join the back. Nobody jumps the line — and that fairness is precisely what makes BFS visit nodes in order of distance from the source.

A **deque** (double-ended queue) allows push and pop at both ends in `O(1)`. It subsumes both stack and queue and enables the monotonic-deque trick below.

<a id="queue-variants"></a>

### The three variants

1. **Circular queue (ring buffer)** — a fixed-size array whose end wraps around to its start, so the slots vacated at the front get reused instead of abandoned.
2. **Deque** — add and remove at both ends. Python's `collections.deque` is itself a doubly linked list of fixed-size blocks.
3. **Priority queue** — items leave by importance rather than arrival time. Think an **emergency room**: the heart-attack patient is seen before the mild headache who arrived an hour earlier. Covered properly in [section 32](#32-heaps-and-priority-queues), because the interesting part is the heap underneath.

<a id="why-circular"></a>

#### Why the wrap-around matters

Implement a queue naively on an array and every `dequeue` leaves a dead slot at the front. The head index marches rightwards forever and the array grows without bound even though the queue itself may hold three items. A circular queue fixes this with modular arithmetic — `(index + 1) % capacity` — giving genuinely constant memory. This is what audio buffers, network packet queues and streaming windows are built on.

```text
capacity 6, head=4, tail=1, size=3 (tail is the next free slot)

                index: 0 1 2 3 4 5
                [ E | | | | C | D ]
                ^tail ^head
                ‘-- oldest item E wrapped around
                into the space C
                dequeue -> C, head = (4 + 1) % 6 = 5 and D left behind
                enqueue F -> slot 1, tail = (1 + 1) % 6 = 2

                full when size == capacity ← track size explicitly; head == tail
                empty when size == 0 is ambiguous otherwise
```

**Q1**

*How do you implement a fixed-capacity circular queue using modular arithmetic?*

#### 1. Circular queue in fixed memory
Use modulo math `(head + size) % capacity` to wrap around array indices so enqueue and dequeue operations run in `O(1)` time within `O(capacity)` fixed space.


```python
class CircularQueue:
    """Fixed-capacity FIFO. Every operation O(1), memory never grows."""

    def __init__(self, capacity):
        self.data = [None] * capacity
        self.head = 0           # index of the oldest item
        self.size = 0           # tracked explicitly - see the note below

    def enqueue(self, value):
        if self.size == len(self.data):
            raise OverflowError("queue is full")
        tail = (self.head + self.size) % len(self.data)  # wrap around
        self.data[tail] = value
        self.size += 1

    def dequeue(self):
        if self.size == 0:
            raise IndexError("queue is empty")
        value = self.data[self.head]
        self.data[self.head] = None                 # release the reference
        self.head = (self.head + 1) % len(self.data)
        self.size -= 1
        return value

    def __len__(self):
        return self.size

q = CircularQueue(3)
q.enqueue("a"); q.enqueue("b"); q.enqueue("c")
print(q.dequeue())          # 'a'  - slot 0 is now free again
q.enqueue("d")              # reuses slot 0 instead of growing
print(len(q))               # 3

# Time Complexity: O(1) per enqueue/dequeue/len (O(capacity) init) - __init__ allocates [None] * capacity in O(capacity) time, while enqueue, dequeue, and __len__ compute modular indices and update self.size in O(1) time.
# Space Complexity: O(capacity) - Pre-allocates a fixed list self.data of length capacity that wraps indices via modulo without ever resizing.
```

```javascript
class CircularQueue {
  constructor(capacity) {
    this.data = new Array(capacity).fill(null);
    this.head = 0;                    // oldest item
    this.size = 0;                    // tracked explicitly
  }

  enqueue(value) {
    if (this.size === this.data.length) throw new RangeError("queue is full");
    const tail = (this.head + this.size) % this.data.length;   // wrap around
    this.data[tail] = value;
    this.size++;
  }

  dequeue() {
    if (this.size === 0) return undefined;
    const value = this.data[this.head];
    this.data[this.head] = null;      // release the reference for the GC
    this.head = (this.head + 1) % this.data.length;
    this.size--;
    return value;
  }
}

const q = new CircularQueue(3);
q.enqueue("a"); q.enqueue("b"); q.enqueue("c");
console.log(q.dequeue());             // 'a' - slot 0 is free again
q.enqueue("d");                       // reuses slot 0, no growth

// Time Complexity: O(1) per enqueue/dequeue (O(capacity) init) - The constructor fills a capacity-sized array in O(capacity) time, and enqueue and dequeue read/write single slots using modulo arithmetic in O(1) time.
// Space Complexity: O(capacity) - Holds a fixed-length array this.data of size capacity plus scalar fields head and size.
```

> **Warning**
>
> Track `size` explicitly rather than inferring emptiness from the indices. With only `head` and `tail`, the condition `head == tail` means *both* completely empty and completely full, and the two are indistinguishable. The usual alternatives are a separate counter, as above, or deliberately wasting one slot so the two states can never coincide.

**Q2**

*How do you implement an efficient queue in Python and JavaScript?*

#### 1. Queues, done correctly
In Python, use `collections.deque` for `O(1)` operations at both ends; in JavaScript, use an array with a tracked head index (and periodic compaction) for `O(1)` amortised enqueue/dequeue and `O(n)` space.


```python
from collections import deque

q = deque()
q.append("a")        # enqueue at the back      O(1)
q.append("b")
q.popleft()          # dequeue from the front   O(1)

q.appendleft("z")    # deque powers: push front O(1)
q.pop()              # pop back                 O(1)

# NEVER use list.pop(0) as a queue - it shifts every remaining element,
# which is O(n) and silently turns an O(V+E) BFS into O(V^2).

# A ring buffer: a fixed-size queue that overwrites the oldest entry.
recent = deque(maxlen=3)
for x in [1, 2, 3, 4, 5]:
    recent.append(x)
print(list(recent))          # [3, 4, 5]

# Time Complexity: O(1) per deque op, O(n) for n ring-buffer appends - collections.deque supports append, popleft, appendleft, and pop in O(1) time; appending n items into recent = deque(maxlen=k) takes O(n) time (and list(recent) takes O(k)).
# Space Complexity: O(n) unbounded deque, O(k) for deque(maxlen=k) - An unbounded deque uses O(n) space for n stored items, whereas deque(maxlen=3) caps storage at k = 3 elements by overwriting the oldest entry.
```

```javascript
// JavaScript has no deque, and Array.shift() is O(n). Use a head index:
// the array grows but never re-indexes, so both ends stay O(1) amortised.
class Queue {
  constructor() {
    this.items = [];
    this.head = 0;
  }

  enqueue(x) {
    this.items.push(x);                 // O(1)
  }

  dequeue() {                           // O(1) amortised
    if (this.head >= this.items.length) return undefined;
    const value = this.items[this.head];
    this.items[this.head++] = undefined; // release the reference for the GC
    if (this.head > 32 && this.head * 2 >= this.items.length) {
      this.items = this.items.slice(this.head);  // compact occasionally
      this.head = 0;
    }
    return value;
  }

  get size() {
    return this.items.length - this.head;
  }

  peek() {
    return this.items[this.head];
  }
}

const q = new Queue();
q.enqueue("a");
q.enqueue("b");
console.log(q.dequeue(), q.size);       // 'a' 1

// Time Complexity: O(1) amortised enqueue/dequeue, O(1) peek/size - enqueue calls Array.push in O(1) amortised time; dequeue advances this.head in O(1) and only slices to compact once dead slots reach half the array (head > 32), amortising the O(n) copy to O(1) per dequeue.
// Space Complexity: O(n) - Periodic compaction when this.head * 2 >= this.items.length bounds this.items to at most roughly twice the number of live queued elements n.
```

<a id="monotonic-deque"></a>

### Sliding window maximum with a monotonic deque

**Q3**

*How do you find the sliding window maximum in linear time?*

#### 1. Sliding window maximum in O(n)
Finding the maximum of every window of size `k` naively costs `O(n·k)`. Keep a deque of indices whose values are decreasing: the front is always the current maximum, and any element smaller than the one arriving can never be the maximum again, so it is discarded immediately. With a true `O(1)` deque, each index is pushed and popped at most once, giving `O(n)` time and `O(k)` auxiliary space (`O(n)` including output) — note that calling `Array.shift()` in JavaScript degrades worst-case time to `O(n·k)` on decreasing inputs unless a head-indexed deque is used.


```python
from collections import deque

def window_max(nums, k):
    """Maximum of every window of size k. O(n) time, O(k) auxiliary space."""
    dq = deque()        # indices; nums[dq] is strictly decreasing
    out = []

    for i, value in enumerate(nums):
        # 1. Drop indices that have fallen out of the window on the left.
        if dq and dq[0] <= i - k:
            dq.popleft()
        # 2. Drop smaller values from the back: they can never win again.
        while dq and nums[dq[-1]] <= value:
            dq.pop()
        dq.append(i)
        # 3. Once the first full window exists, the front is the maximum.
        if i >= k - 1:
            out.append(nums[dq[0]])

    return out

print(window_max([1, 3, -1, -3, 5, 3, 6, 7], 3))
# [3, 3, 5, 5, 6, 7]

# Time Complexity: O(n) - Using collections.deque, each of the n indices is appended once and popped (via O(1) popleft or pop) at most once across the entire loop.
# Space Complexity: O(k) auxiliary, O(n) output - The monotonic deque dq holds at most k indices within the active window (O(k) auxiliary space), while out collects n - k + 1 window maxima.
```

```javascript
function windowMax(nums, k) {           // O(n * k) worst-case with dq.shift() (O(n) with a true deque), O(k) auxiliary space
  const dq = [];                        // indices; values strictly decreasing
  const out = [];

  for (let i = 0; i < nums.length; i++) {
    if (dq.length && dq[0] <= i - k) dq.shift();       // 1. expire the front
    while (dq.length && nums[dq.at(-1)] <= nums[i]) dq.pop();  // 2. dominate
    dq.push(i);
    if (i >= k - 1) out.push(nums[dq[0]]);             // 3. front is the max
  }
  return out;
}

console.log(windowMax([1, 3, -1, -3, 5, 3, 6, 7], 3));
// [3, 3, 5, 5, 6, 7]

// Time Complexity: O(n * k) - Back pops are O(n) total, but dq is a plain JS Array where dq.shift() shifts up to k - 1 elements in O(k) time per step on strictly decreasing inputs, yielding O(n * k) worst-case time (O(n) requires a head-indexed deque).
// Space Complexity: O(k) auxiliary, O(n) output - dq retains at most k window indices at any moment (O(k) auxiliary space), while out stores n - k + 1 window maximum values.
```

**Q4**

*A grid holds empty cells (`0`), fresh oranges (`1`) and rotten ones (`2`). Every minute a rotten orange rots its four neighbours. Return the minutes until nothing fresh is left, or `-1` if that never happens.*

#### 1. Rotting oranges (multi-source BFS)
Rot spreads from many sources at once, so a per-orange BFS would recount the same cells. Seed the queue with *every* rotten orange, then drain it **one level at a time** — each drained level is one minute. This multi-source BFS is the standard way to answer "how long until everything is reached" questions, in `O(rows × cols)` time and `O(rows × cols)` worst-case queue space.


```python
from collections import deque

def oranges_rotting(grid):
    """O(rows * cols) time and space. Draining one queue level = one minute of decay."""
    rows, cols = len(grid), len(grid[0])
    queue = deque()
    fresh = 0

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                queue.append((r, c))    # every rotten orange is a start point
            elif grid[r][c] == 1:
                fresh += 1

    minutes = 0
    while queue and fresh:
        for _ in range(len(queue)):     # exactly one minute's worth of spread
            r, c = queue.popleft()
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                    grid[nr][nc] = 2    # marking as rotten also marks it visited
                    fresh -= 1
                    queue.append((nr, nc))
        minutes += 1

    return -1 if fresh else minutes     # unreachable fresh oranges -> -1

print(oranges_rotting([[2, 1, 1], [1, 1, 0], [0, 1, 1]]))   # 4
print(oranges_rotting([[2, 1, 1], [0, 1, 1], [1, 0, 1]]))   # -1

# Time Complexity: O(rows * cols) - Scans all rows * cols cells once to seed rotten oranges, then BFS visits and rots each fresh cell at most once via O(1) deque.popleft() and 4 neighbour checks.
# Space Complexity: O(rows * cols) - Marks visited cells in place in grid, while queue holds up to rows * cols (r, c) coordinate tuples in the worst case.
```

```javascript
function orangesRotting(grid) {         // O(rows * cols) time and space
  const rows = grid.length, cols = grid[0].length;
  let queue = [], fresh = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 2) queue.push([r, c]);   // every rotten cell is a seed
      else if (grid[r][c] === 1) fresh++;
    }
  }

  let minutes = 0;
  const moves = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  while (queue.length && fresh) {
    const next = [];                    // one minute's worth of spread
    for (const [r, c] of queue) {
      for (const [dr, dc] of moves) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
          grid[nr][nc] = 2;             // rotten also means visited
          fresh--;
          next.push([nr, nc]);
        }
      }
    }
    queue = next;
    minutes++;
  }

  return fresh ? -1 : minutes;
}

console.log(orangesRotting([[2, 1, 1], [1, 1, 0], [0, 1, 1]]));   // 4

// Time Complexity: O(rows * cols) - Initial seeding scans rows * cols cells, and level-by-level BFS swaps queue with next without Array.shift(), visiting each cell and its 4 neighbours at most once.
// Space Complexity: O(rows * cols) - Mutates grid in place to mark newly rotten cells and stores at most rows * cols [r, c] pairs across the queue and next frontier arrays.
```

<a id="unit-7"></a>

## Unit 7 — Recursion, Sorting & Searching

The three fundamental algorithmic moves: recurse, sort and binary-search.

<a id="26-recursion"></a>

## 26. Recursion

- **Cost** one stack frame per call
- **Space** `O(depth)`
- **Needs** a base case that is always reached

Recursion is what you use when a problem contains smaller copies of itself. You write the solution as if the smaller case is already solved — that leap of faith is the hard part — and handle only the base case explicitly. Trees, graphs, divide and conquer, backtracking and dynamic programming are all recursive at heart.

Every recursive function needs exactly three things:

1. A **base case** that returns without recursing.
2. A **recursive case** that calls itself on a strictly smaller input.
3. **Progress** — every path must move towards the base case, or you get infinite recursion and a stack overflow.

> **Interactive animation:** `recursion` — rendered by the page script in the HTML version.

**Q1**

*Why is naive recursion inefficient for overlapping subproblems?*

#### 1. Naive recursion — exponential
Computing `fib(n) = fib(n-1) + fib(n-2)` naively recomputes identical subtrees an exponential number of times, causing `O(2ⁿ)` runtime while using `O(n)` call-stack space (only one root-to-leaf path of depth `n` is active at any moment).


```python
def fib_naive(n):
    """O(2^n) time, O(n) stack space - recomputes identical subproblems."""
    if n <= 1:                      # base case
        return n
    return fib_naive(n - 1) + fib_naive(n - 2)

print(fib_naive(30))        # slow: ~1.6 million calls

# Time Complexity: O(2^n) - Each fib_naive(n) call with n > 1 branches into two uncached recursive calls fib_naive(n - 1) and fib_naive(n - 2), growing an exponential recursion tree.
# Space Complexity: O(n) - At most one root-to-leaf chain along fib_naive(n - 1) is active simultaneously, bounding recursion call-stack depth at n frames.
```

```javascript
function fibNaive(n) {                  // O(2^n) time, O(n) stack space
  if (n <= 1) return n;                 // base case
  return fibNaive(n - 1) + fibNaive(n - 2);
}

// Time Complexity: O(2^n) - fibNaive(n) branches into fibNaive(n - 1) and fibNaive(n - 2) without memoization, recomputing overlapping subtrees exponentially many times.
// Space Complexity: O(n) - Left recursive calls return and pop before right sibling calls start, keeping active call-stack depth at most n frames.
```

**Q2**

*How does memoization convert exponential recursion into linear time?*

#### 1. Memoised recursion — linear
The logic above is already correct — it is just wasteful, recomputing identical subtrees. Caching each result the first time it is produced collapses `O(2ⁿ)` to `O(n)` time using `O(n)` space (for the memo table plus `O(n)` call-stack depth) without changing a single line of the recurrence.


```python
from functools import lru_cache

@lru_cache(maxsize=None)
def fib_memo(n):
    """O(n) time, O(n) space. One line of caching removes the whole blow-up."""
    if n <= 1:
        return n
    return fib_memo(n - 1) + fib_memo(n - 2)

print(fib_memo(300))        # instant, arbitrary precision integers

# Time Complexity: O(n) - @lru_cache evaluates each distinct argument 0..n once and serves repeated fib_memo(k) lookups in O(1) expected hash time.
# Space Complexity: O(n) - The unbounded LRU cache stores n + 1 memoized values and the initial fib_memo(n - 1) descent uses O(n) call-stack frames.
```

```javascript
const memo = new Map();
function fibMemo(n) {                   // O(n) time and space
  if (n <= 1) return n;
  if (memo.has(n)) return memo.get(n);
  const value = fibMemo(n - 1) + fibMemo(n - 2);
  memo.set(n, value);
  return value;
}

// A reusable memoiser for any single-argument pure function.
const memoize = (fn, cache = new Map()) => (x) =>
  cache.has(x) ? cache.get(x) : (cache.set(x, fn(x)), cache.get(x));

console.log(fibMemo(90));               // 2880067194370816000 (float precision!)

// Time Complexity: O(n) - fibMemo computes each state 2..n once and hits the memo Map in O(1) expected time on repeated subproblems (memoize adds O(1) cache lookup per call).
// Space Complexity: O(n) - The memo Map stores O(n) cached Fibonacci values and the first recursive chain reaches O(n) call-stack depth.
```

**Q3**

*How do you eliminate recursion using bottom-up iteration?*

#### 1. Bottom-up iteration — constant space
Once you notice each value depends only on the previous two, the recursion is unnecessary. Sweeping forward with two variables gives the same answer in `O(n)` time and `O(1)` space with no stack frames at all.


```python
def fib_iterative(n):
    """O(n) time, O(1) space - no stack frames at all."""
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a

print(fib_iterative(90))    # 2880067194370816120

# Time Complexity: O(n) - A single for _ in range(n) loop performs n rolling pair additions (a, b = b, a + b).
# Space Complexity: O(1) - Maintains only two rolling variables a and b with no memo table or recursion stack.
```

```javascript
function fibIterative(n) {              // O(n) time, O(1) space
  let [a, b] = [0, 1];
  for (let i = 0; i < n; i++) [a, b] = [b, a + b];
  return a;
}

console.log(fibIterative(90));          // use BigInt beyond 2^53 - 1

// Time Complexity: O(n) - A single for loop runs n iterations updating the two rolling Fibonacci numbers a and b in O(1) time per step.
// Space Complexity: O(1) - Uses only constant scalar variables a, b, and loop index i.
```

**Q4**

*How do you convert recursion into iteration using an explicit stack?*

#### 1. Explicit stack instead of the call stack
Any recursion can be rewritten with an explicit stack, which is what the runtime was doing for you. Do this when the depth could exceed the stack limit — deep trees, long linked lists, large graphs. Both versions visit `n` nodes in `O(n)` time and `O(h)` space (`O(log n)` balanced, `O(n)` skewed), moving the `O(h)` frames from the limited call stack onto the heap.


```python
def dfs_recursive(node, visit):
    if node is None:
        return
    visit(node.value)
    dfs_recursive(node.left, visit)
    dfs_recursive(node.right, visit)

def dfs_iterative(root, visit):
    """Same pre-order walk, but the stack is ours and lives on the heap."""
    stack = [root]
    while stack:
        node = stack.pop()
        if node is None:
            continue
        visit(node.value)
        stack.append(node.right)    # push right first so left pops first
        stack.append(node.left)

# Time Complexity: O(n) - Both dfs_recursive and dfs_iterative visit each of the n tree nodes and its two child links once (assuming O(1) visit).
# Space Complexity: O(h) - dfs_recursive uses O(h) call-stack frames and dfs_iterative keeps at most h + 2 pending nodes/None entries on the explicit stack (O(log n) balanced, O(n) skewed).
```

```javascript
function dfsRecursive(node, visit) {
  if (!node) return;
  visit(node.value);
  dfsRecursive(node.left, visit);
  dfsRecursive(node.right, visit);
}

function dfsIterative(root, visit) {    // our stack lives on the heap
  const stack = [root];
  while (stack.length) {
    const node = stack.pop();
    if (!node) continue;
    visit(node.value);
    stack.push(node.right);             // push right first so left pops first
    stack.push(node.left);
  }
}

// Time Complexity: O(n) - Both dfsRecursive and dfsIterative process every node and its left/right pointers once in O(1) work per node.
// Space Complexity: O(h) - dfsRecursive uses O(h) call-stack frames while dfsIterative stores at most O(h) pending nodes on the heap-allocated stack (O(log n) balanced, O(n) skewed).
```

> **Tip**
>
> When a recursion feels confusing, draw the **recursion tree**: one node per call, children for the calls it makes. The number of nodes is your time complexity and the depth is your space complexity. If the same label appears on more than one node, memoisation will help — and that observation is literally the definition of dynamic programming.

**Q5**

*Move a tower of `n` discs from peg A to peg C using peg B, never placing a larger disc on a smaller one. Print the moves.*

#### 1. Towers of Hanoi
The recursive statement is almost the whole solution: move the top `n − 1` discs out of the way, move the biggest disc across, then move the `n − 1` back on top. Each disc doubles the work, so the move count is `2ⁿ − 1` (`O(2ⁿ)` time, `O(n)` call-stack space) — the canonical demonstration that a tidy recurrence can still be exponential.


```python
def hanoi(n, source="A", target="C", spare="B"):
    """2^n - 1 moves. Three lines of recursion; no iterative version is simpler."""
    if n == 0:
        return                              # nothing left to move
    hanoi(n - 1, source, spare, target)     # get the small discs out of the way
    print(f"move disc {n}: {source} -> {target}")
    hanoi(n - 1, spare, target, source)     # pile them back on the big disc

hanoi(3)
# move disc 1: A -> C     move disc 2: A -> B     move disc 1: C -> B
# move disc 3: A -> C     move disc 1: B -> A     move disc 2: B -> C
# move disc 1: A -> C     (7 moves = 2^3 - 1)

# Time Complexity: O(2^n) - Recurrence T(n) = 2T(n - 1) + 1 executes two hanoi(n - 1) calls per disc level, printing exactly 2^n - 1 moves.
# Space Complexity: O(n) - Only one recursive branch from disc n down to base case n == 0 is active at once, taking n + 1 call-stack frames.
```

```javascript
function hanoi(n, source = "A", target = "C", spare = "B") {   // 2^n - 1 moves
  if (n === 0) return;                      // nothing left to move
  hanoi(n - 1, source, spare, target);      // clear the small discs
  console.log(`move disc ${n}: ${source} -> ${target}`);
  hanoi(n - 1, spare, target, source);      // pile them back on
}

hanoi(3);                                   // 7 moves = 2^3 - 1

// Time Complexity: O(2^n) - Each call with n > 0 invokes hanoi(n - 1) twice around one console.log, performing 2^n - 1 moves total.
// Space Complexity: O(n) - Active call-stack depth is bounded by n + 1 frames along a single descent to n === 0.
```

**Q6**

*Flatten an arbitrarily nested array of integers into a flat list: `[1, [2, [3, [4]], 5]]` becomes `[1, 2, 3, 4, 5]`.*

#### 1. Flatten a nested list
This is the shape recursion exists for — the structure is defined in terms of itself, so the code should be too. Each element is either a value (emit it) or another list (recurse). Because each recursive call returns a new list that is copied into its parent via `extend` / `push(...)`, work is `O(n · d)` where `n` is total elements plus sublists and `d` is maximum nesting depth (up to `O(n²)` on deeply nested wrappers; passing one shared output list down achieves `O(n)` time). Call-stack depth is `O(d)` and total space including the flattened lists is `O(n)`.


```python
def flatten(items):
    """O(n * d) time (extend re-copies across d levels), O(n) space (O(d) stack)."""
    out = []
    for item in items:
        if isinstance(item, list):
            out.extend(flatten(item))   # a list: solve the same problem, smaller
        else:
            out.append(item)            # a value: emit it
    return out

print(flatten([1, [2, [3, [4]], 5]]))   # [1, 2, 3, 4, 5]
print(flatten([[], [[]], [1]]))         # [1]

# Time Complexity: O(n * d) - Visits all n elements and sublists, but out.extend(flatten(item)) allocates a new list per sublist and re-copies elements across up to d nesting levels (O(n^2) worst case).
# Space Complexity: O(n) - Uses O(d) recursion call-stack frames for nesting depth d plus O(n) space across the returned and intermediate out lists.
```

```javascript
function flatten(items) {               // O(n * d) time, O(n) space (O(d) stack)
  const out = [];
  for (const item of items) {
    if (Array.isArray(item)) out.push(...flatten(item));   // recurse
    else out.push(item);                                   // emit
  }
  return out;
}

console.log(flatten([1, [2, [3, [4]], 5]]));   // [1, 2, 3, 4, 5]
// The built-in equivalent: [1, [2, [3, [4]], 5]].flat(Infinity)

// Time Complexity: O(n * d) - Visits all n elements and subarrays, but out.push(...flatten(item)) re-copies returned child arrays at every ancestor level up to nesting depth d (O(n^2) worst case).
// Space Complexity: O(n) - Uses O(d) call-stack frames (plus spread arguments) and O(n) memory for the flattened output and intermediate out arrays.
```

**Q7**

*Reverse a singly linked list recursively, and say what it costs compared with the iterative version.*

#### 1. Recursive list reversal
Recurse to the tail first, then on the way back out make the next node point *backwards* and sever the old link. It is elegant, but honesty matters here: the stack grows to `O(n)`, so for a million-node list the iterative version is the one that survives. Interviewers usually want both, plus that trade-off stated.


```python
def reverse_recursive(node):
    """O(n) time, O(n) STACK - the iterative version uses O(1) space."""
    if node is None or node.next is None:
        return node                     # empty or single node: already reversed

    new_head = reverse_recursive(node.next)   # reverse everything after me
    node.next.next = node               # the next node now points back at me
    node.next = None                    # ...and I become the new tail
    return new_head                     # the old tail bubbles up unchanged

# Time Complexity: O(n) - Recurses once per node across all n nodes and rewires node.next.next and node.next in O(1) as each frame unwinds.
# Space Complexity: O(n) - Pushes n recursive frames onto the call stack before reaching the tail node base case.
```

```javascript
function reverseRecursive(node) {       // O(n) time, O(n) STACK
  if (node === null || node.next === null) return node;   // base case

  const newHead = reverseRecursive(node.next);   // reverse the rest
  node.next.next = node;                // the next node points back at me
  node.next = null;                     // ...and I become the tail
  return newHead;                       // old tail bubbles up unchanged
}

// Prefer the iterative version on long lists: it is O(1) space and cannot
// blow the call stack.

// Time Complexity: O(n) - Traverses all n linked-list nodes recursively and performs two O(1) pointer updates per node while unwinding.
// Space Complexity: O(n) - Allocates n call-stack frames down to the tail node before returning newHead back up the chain.
```

<a id="27-sorting-deep-dive"></a>

## 27. Sorting (Deep Dive)

- **Comparison-sort floor** `Ω(n log n)`
- **Practical default** the built-in sort
- **Key properties** stability, in-place, adaptivity

You will rarely write a sort in production — both languages ship excellent ones. You study them because they are the clearest possible demonstration of algorithmic technique: the same task solved six ways, with the trade-offs laid bare. Each algorithm is animated step by step alongside its implementation below.

<a id="the-three-properties"></a>

### The three properties that matter

1. **Stable** — equal elements keep their original relative order. This is what lets you sort by one key and then another to get a compound ordering. Merge sort and insertion sort are stable; quicksort and heapsort are not.
2. **In place** — uses `O(1)` or `O(log n)` extra memory. Quicksort and heapsort qualify; merge sort does not.
3. **Adaptive** — faster on data that is already partly sorted. Insertion sort is `O(n)` on sorted input; Timsort is built entirely around exploiting existing runs.

<a id="why-n-log-n-is-the-floor"></a>

### Why `n log n` is a hard floor

An algorithm that only compares elements is walking a decision tree: each comparison has two outcomes, so `c` comparisons distinguish at most `2^c` orderings. There are `n!` possible orderings, so you need `2^c ≥ n!`, giving `c ≥ log₂(n!) ≈ n log n`. No comparison sort can beat that. The only escape is to stop comparing — which is exactly what counting and radix sort do.

<a id="the-implementations"></a>

### The implementations

**Q1**

*How does bubble sort repeatedly swap adjacent elements to sort an array?*

#### 1. Bubble sort
Compare adjacent elements in pairwise passes, swapping out-of-order pairs so the largest remaining value bubbles to the end of the array after each pass. Runs in `O(n²)` worst/average time and `O(1)` auxiliary space; if a full pass makes zero swaps, early termination finishes in `O(n)` best-case time.



```python
def bubble_sort(nums):
    """O(n^2) worst/average, O(n) best. In-place, stable."""
    n = len(nums)
    swapped = True
    while swapped:
        swapped = False
        for i in range(n - 1):
            if nums[i] > nums[i + 1]:
                nums[i], nums[i + 1] = nums[i + 1], nums[i]
                swapped = True
        n -= 1
    return nums

print(bubble_sort([38, 12, 47, 5, 29]))          # [5, 12, 29, 38, 47]

# Time Complexity: O(n^2) worst/average, O(n) best - Outer while swapped loop runs up to n passes over shrinking prefix range(n - 1), doing n(n - 1)/2 comparisons worst case or stopping after one O(n) pass if already sorted.
# Space Complexity: O(1) - Swaps adjacent elements of nums in place using only scalar variables n, swapped, and i.
```

```javascript
function bubbleSort(nums) {             // O(n^2) worst, O(n) best, stable
  let n = nums.length;
  let swapped = true;
  while (swapped) {
    swapped = false;
    for (let i = 0; i + 1 < n; i++) {
      if (nums[i] > nums[i + 1]) {
        [nums[i], nums[i + 1]] = [nums[i + 1], nums[i]];
        swapped = true;
      }
    }
    n--;
  }
  return nums;
}

console.log(bubbleSort([38, 12, 47, 5, 29]));      // [5, 12, 29, 38, 47]

// Time Complexity: O(n^2) worst/average, O(n) best - Repeats adjacent-pair passes over 0..n - 1 until a pass makes no swaps, taking O(n^2) comparisons in general and O(n) on sorted input.
// Space Complexity: O(1) - Mutates nums in place using only local scalars n, swapped, and i.
```

> **Interactive animation:** `sorting` (option=bubble) — rendered by the page script in the HTML version.

**Q2**

*How does selection sort minimise write operations?*

#### 1. Selection sort
Scan the unsorted portion of the array for its minimum value and perform exactly one swap to place it at the boundary of the sorted prefix. It always performs `O(n²)` comparisons across all inputs in `O(1)` auxiliary space, but with at most `n − 1` swaps (`O(n)` writes) it makes the fewest writes of any comparison sort.



```python
def selection_sort(nums):
    """O(n^2) comparisons, O(n) swaps total. In place, not stable."""
    n = len(nums)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if nums[j] < nums[min_idx]:
                min_idx = j
        if min_idx != i:
            nums[i], nums[min_idx] = nums[min_idx], nums[i]
    return nums

print(selection_sort([38, 12, 47, 5, 29]))       # [5, 12, 29, 38, 47]

# Time Complexity: O(n^2) - Nested for i in range(n - 1) and for j in range(i + 1, n) loops always execute n(n - 1)/2 comparisons across all inputs, with at most n - 1 swaps.
# Space Complexity: O(1) - Sorts nums in place using only scalar indices n, i, j, and min_idx.
```

```javascript
function selectionSort(nums) {          // O(n^2) comparisons, O(n) swaps
  const n = nums.length;
  for (let i = 0; i < n - 1; i++) {
    let min = i;
    for (let j = i + 1; j < n; j++) {
      if (nums[j] < nums[min]) min = j;
    }
    if (min !== i) [nums[i], nums[min]] = [nums[min], nums[i]];
  }
  return nums;
}

console.log(selectionSort([38, 12, 47, 5, 29]));   // [5, 12, 29, 38, 47]

// Time Complexity: O(n^2) - Outer loop over n - 1 positions and inner scan over i + 1..n - 1 always perform n(n - 1)/2 comparisons and at most n - 1 swaps.
// Space Complexity: O(1) - Operates in place on nums with only constant scalar variables n, i, min, and j.
```

> **Interactive animation:** `sorting` (option=selection) — rendered by the page script in the HTML version.

**Q3**

*How does insertion sort achieve linear time on nearly-sorted data?*

#### 1. Insertion sort
Maintain a sorted prefix and slide each subsequent element leftward into its correct slot. Runs in `O(n²)` worst/average time and `O(1)` auxiliary space, but when data is already near its final place, inner while-loops exit almost immediately for `O(n)` best-case time with very small constant factors.



```python
def insertion_sort(nums):
    """O(n^2) worst, O(n) adaptive. In-place, stable."""
    for i in range(1, len(nums)):
        key = nums[i]
        j = i - 1
        while j >= 0 and nums[j] > key:
            nums[j + 1] = nums[j]
            j -= 1
        nums[j + 1] = key
    return nums

print(insertion_sort([38, 12, 47, 5, 29]))       # [5, 12, 29, 38, 47]

# Time Complexity: O(n^2) worst/average, O(n) best - Outer loop visits n - 1 items and inner while shifts up to i greater elements per step (O(n^2) on reverse-sorted data, O(n) when nums[j] <= key immediately).
# Space Complexity: O(1) - Shifts elements directly inside nums using only scalar locals i, key, and j.
```

```javascript
function insertionSort(nums) {          // O(n^2) worst, O(n) on sorted, stable
  for (let i = 1; i < nums.length; i++) {
    const key = nums[i];
    let j = i - 1;
    while (j >= 0 && nums[j] > key) {
      nums[j + 1] = nums[j];
      j--;
    }
    nums[j + 1] = key;
  }
  return nums;
}

console.log(insertionSort([38, 12, 47, 5, 29]));   // [5, 12, 29, 38, 47]

// Time Complexity: O(n^2) worst/average, O(n) best - Iterates i from 1 to n - 1 while shifting larger prefix elements right; exits the inner while immediately in O(n) total time when input is already sorted.
// Space Complexity: O(1) - Sorts nums in place with only constant local variables i, key, and j.
```

> **Interactive animation:** `sorting` (option=insertion) — rendered by the page script in the HTML version.

**Q4**

*How does merge sort guarantee O(n log n) stable sorting?*

#### 1. Merge sort
Recursively divide the input in half until single items remain, then merge sorted halves back together in linear time using two pointers — guaranteeing `O(n log n)` time in all cases using `O(n)` auxiliary space (`O(n)` slice/merge buffers plus `O(log n)` call-stack depth).



```python
def merge_sort(nums):
    """O(n log n) always. Stable. O(n) extra space."""
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    left = merge_sort(nums[:mid])
    right = merge_sort(nums[mid:])
    return merge(left, right)

def merge(left, right):
    """Two-pointer merge of two sorted lists. O(n + m)."""
    out, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        # <= (not <) is what makes this STABLE: ties take from the left.
        if left[i] <= right[j]:
            out.append(left[i]); i += 1
        else:
            out.append(right[j]); j += 1
    out.extend(left[i:])
    out.extend(right[j:])
    return out

print(merge_sort([38, 12, 47, 5, 29]))          # [5, 12, 29, 38, 47]

# Time Complexity: O(n log n) - Recursively halves nums across O(log n) levels and performs O(n) slicing plus two-pointer merge work per level in all cases.
# Space Complexity: O(n) - Peak live auxiliary memory is O(n) for active slice copies (nums[:mid], nums[mid:]) and merged out lists, plus O(log n) recursion stack frames.
```

```javascript
function mergeSort(nums) {              // O(n log n) always, O(n) space, stable
  if (nums.length <= 1) return nums;
  const mid = nums.length >> 1;
  return merge(mergeSort(nums.slice(0, mid)), mergeSort(nums.slice(mid)));
}

function merge(left, right) {           // O(n + m) two-pointer merge
  const out = [];
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {
    // <= keeps it STABLE: ties come from the left run.
    if (left[i] <= right[j]) out.push(left[i++]);
    else out.push(right[j++]);
  }
  while (i < left.length) out.push(left[i++]);
  while (j < right.length) out.push(right[j++]);
  return out;
}

console.log(mergeSort([38, 12, 47, 5, 29]));       // [5, 12, 29, 38, 47]

// Time Complexity: O(n log n) - Splits nums across O(log n) recursion levels, performing O(n) slice copies and linear two-pointer merge passes at each level regardless of input order.
// Space Complexity: O(n) - Allocates O(n) peak live memory across slice subarrays and merged out buffers alongside O(log n) call-stack frames.
```

> **Interactive animation:** `sorting` (option=merge) — rendered by the page script in the HTML version.

**Q5**

*How does quicksort partition in place without extra space?*

#### 1. Quicksort with Lomuto partitioning
Quicksort does its work while *splitting* rather than while merging, which is why it needs no second array. Two details make this version production-grade: a median-of-three pivot to avoid the `O(n²)` worst case on sorted input, and recursing into the smaller partition while looping on the larger, which caps stack depth at `O(log n)`.



```python
def quicksort(nums, lo=0, hi=None):
    """Average O(n log n), worst O(n^2). In place, not stable."""
    if hi is None:
        hi = len(nums) - 1
    while lo < hi:
        p = partition(nums, lo, hi)
        # Recurse into the SMALLER side, loop on the larger one.
        # This caps stack depth at O(log n) even in the worst case.
        if p - lo < hi - p:
            quicksort(nums, lo, p - 1)
            lo = p + 1
        else:
            quicksort(nums, p + 1, hi)
            hi = p - 1

def partition(nums, lo, hi):
    """Lomuto partition with a median-of-three pivot."""
    mid = (lo + hi) // 2
    # Order lo, mid, hi so the median ends up at hi as the pivot.
    if nums[mid] < nums[lo]:
        nums[mid], nums[lo] = nums[lo], nums[mid]
    if nums[hi] < nums[lo]:
        nums[hi], nums[lo] = nums[lo], nums[hi]
    if nums[mid] < nums[hi]:
        nums[mid], nums[hi] = nums[hi], nums[mid]

    pivot = nums[hi]
    store = lo
    for i in range(lo, hi):
        if nums[i] < pivot:
            nums[i], nums[store] = nums[store], nums[i]
            store += 1
    nums[store], nums[hi] = nums[hi], nums[store]
    return store

data = [38, 12, 47, 5, 29]
quicksort(data)
print(data)                                     # [5, 12, 29, 38, 47]

# Time Complexity: O(n log n) average, O(n^2) worst - Lomuto partition with median-of-three scans lo..hi in O(hi - lo) time, averaging O(log n) balanced splits but degrading to O(n^2) on all-equal inputs or pivot killers.
# Space Complexity: O(log n) - Partitions nums in place and recurses only into the smaller partition while looping on the larger side, capping call-stack depth at O(log n) even in the worst case.
```

```javascript
function quicksort(nums, lo = 0, hi = nums.length - 1) {
  while (lo < hi) {
    const p = partition(nums, lo, hi);
    // Recurse on the smaller side to bound stack depth at O(log n).
    if (p - lo < hi - p) {
      quicksort(nums, lo, p - 1);
      lo = p + 1;
    } else {
      quicksort(nums, p + 1, hi);
      hi = p - 1;
    }
  }
  return nums;
}

function partition(nums, lo, hi) {      // Lomuto, median-of-three pivot
  const mid = (lo + hi) >> 1;
  const swap = (a, b) => { [nums[a], nums[b]] = [nums[b], nums[a]]; };
  if (nums[mid] < nums[lo]) swap(mid, lo);
  if (nums[hi] < nums[lo]) swap(hi, lo);
  if (nums[mid] < nums[hi]) swap(mid, hi);

  const pivot = nums[hi];
  let store = lo;
  for (let i = lo; i < hi; i++) if (nums[i] < pivot) swap(i, store++);
  swap(store, hi);
  return store;
}

console.log(quicksort([38, 12, 47, 5, 29]));       // [5, 12, 29, 38, 47]

// Time Complexity: O(n log n) average, O(n^2) worst - In-place median-of-three Lomuto partition averages O(n log n) across balanced splits, with O(n^2) worst-case time on all-equal arrays or adversarial inputs.
// Space Complexity: O(log n) - Recursing strictly on the smaller partition and iterating on the larger bounds active recursion stack frames to O(log n) in all cases.
```

> **Interactive animation:** `sorting` (option=quick) — rendered by the page script in the HTML version.

**Q6**

*How does heapsort achieve guaranteed O(n log n) sorting in place?*

#### 1. Heapsort
Build a max-heap in place using bottom-up sift-down in `O(n)` time, then repeatedly swap the root maximum to the end of the array and restore the heap invariant in `O(log n)` time per element — guaranteeing `O(n log n)` time and `O(1)` auxiliary space.



```python
def heapsort(nums):
    """O(n log n) always, O(1) auxiliary space, not stable."""
    def sift_down(n, i):
        while True:
            largest = i
            l, r = 2 * i + 1, 2 * i + 2
            if l < n and nums[l] > nums[largest]: largest = l
            if r < n and nums[r] > nums[largest]: largest = r
            if largest == i: break
            nums[i], nums[largest] = nums[largest], nums[i]
            i = largest

    # Bottom-up heap construction: O(n)
    for i in range(len(nums) // 2 - 1, -1, -1):
        sift_down(len(nums), i)
    # Repeatedly move max to end: O(n log n)
    for end in range(len(nums) - 1, 0, -1):
        nums[0], nums[end] = nums[end], nums[0]
        sift_down(end, 0)
    return nums

print(heapsort([38, 12, 47, 5, 29]))             # [5, 12, 29, 38, 47]

# Time Complexity: O(n log n) - Bottom-up Floyd heapify builds the max-heap in O(n) time, followed by n - 1 root-to-end swaps that each call iterative sift_down in O(log n) time.
# Space Complexity: O(1) - Sorts nums in place using an iterative sift_down loop with only scalar index variables.
```

```javascript
function heapSort(nums) {               // O(n log n) always, O(1) space
  const n = nums.length;
  const siftDown = (len, i) => {
    while (true) {
      let largest = i;
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      if (l < len && nums[l] > nums[largest]) largest = l;
      if (r < len && nums[r] > nums[largest]) largest = r;
      if (largest === i) break;
      [nums[i], nums[largest]] = [nums[largest], nums[i]];
      i = largest;
    }
  };

  for (let i = (n >> 1) - 1; i >= 0; i--) siftDown(n, i);
  for (let end = n - 1; end > 0; end--) {
    [nums[0], nums[end]] = [nums[end], nums[0]];
    siftDown(end, 0);
  }
  return nums;
}

console.log(heapSort([38, 12, 47, 5, 29]));        // [5, 12, 29, 38, 47]

// Time Complexity: O(n log n) - Constructs a max-heap bottom-up in O(n) time, then extracts the maximum n - 1 times via O(log n) iterative siftDown calls.
// Space Complexity: O(1) - Mutates nums in place using an iterative siftDown closure and constant scalar locals.
```

> **Interactive animation:** `sorting` (option=heap) — rendered by the page script in the HTML version.

**Q7**

*How does counting sort achieve O(n + k) time without comparing elements?*

#### 1. Counting sort
Both of the above compare elements, so both are stuck behind the `n log n` barrier. Counting sort escapes it by not comparing at all — it uses the values themselves as array indices, running in `O(n + k)` time and `O(n + k)` space (`O(k)` count array plus `O(n)` output array, where `k` is the value range).


```python
def counting_sort(nums, max_value):
    """O(n + k) time, O(n + k) space - beats n log n by never comparing."""
    counts = [0] * (max_value + 1)
    for x in nums:
        counts[x] += 1
    out = []
    for value, count in enumerate(counts):
        out.extend([value] * count)
    return out

print(counting_sort([4, 1, 3, 1, 4, 0], 4))     # [0, 1, 1, 3, 4, 4]

# Time Complexity: O(n + k) - Initializes counts of size k = max_value + 1, tallies all n values in one loop, and scans k buckets extending out with n total items.
# Space Complexity: O(n + k) - Allocates O(k) auxiliary memory for counts (length max_value + 1) plus O(n) output space for the returned out list.
```

```javascript
function countingSort(nums, maxValue) { // O(n + k) time and space, no comparisons
  const counts = new Array(maxValue + 1).fill(0);
  for (const x of nums) counts[x]++;
  const out = [];
  counts.forEach((count, value) => {
    for (let i = 0; i < count; i++) out.push(value);
  });
  return out;
}

console.log(countingSort([4, 1, 3, 1, 4, 0], 4));  // [0, 1, 1, 3, 4, 4]

// Time Complexity: O(n + k) - Allocates and fills counts of length k = maxValue + 1, counts n elements, and iterates across k buckets pushing n sorted values into out.
// Space Complexity: O(n + k) - Uses O(k) auxiliary space for the counts array and O(n) space for the returned out array.
```

<a id="non-comparison-sorts"></a>

### Sorting without comparing

1. **Counting sort** `O(n + k)` time, `O(n + k)` space (`O(k)` count table + `O(n)` output) — tally each value in an array indexed by the value itself. Only usable when values are bounded non-negative integers (`k` not much larger than `n`).
2. **Radix sort** `O(d·(n + b))` time, `O(n + b)` space — counting-sort by each digit, least significant first, using a stable sort so earlier passes survive. Sorts fixed-width integers and fixed-length strings in effectively linear time.
3. **Bucket sort** `O(n)` average time (`O(n log n)` worst with Timsort per bucket, `O(n²)` with insertion sort), `O(n)` space — scatter values into buckets by range, sort each bucket, concatenate. Excellent when the input is uniformly distributed.

**Q8**

*How does radix sort achieve linear time on fixed-width integers?*

#### 1. Radix sort (LSD)
Sort numbers digit by digit from least significant digit (LSD) to most significant digit using a stable counting sort on each digit. Earlier digit orderings are preserved by stability, sorting in `O(d · (n + b))` time and `O(n + b)` space (`O(n)` for fixed base `b = 10`), where `d` is the digit count.


```python
def radix_sort(nums):
    """O(d * (n + b)) time, O(n + b) space. Non-negative integers, LSD stable."""
    if not nums:
        return nums
    max_val = max(nums)
    exp = 1
    while max_val // exp > 0:
        counts = [0] * 10
        for x in nums:
            digit = (x // exp) % 10
            counts[digit] += 1
        for i in range(1, 10):
            counts[i] += counts[i - 1]
        out = [0] * len(nums)
        for x in reversed(nums):
            digit = (x // exp) % 10
            counts[digit] -= 1
            out[counts[digit]] = x
        nums = out
        exp *= 10
    return nums

print(radix_sort([170, 45, 75, 90, 802, 24, 2, 66]))  # [2, 24, 45, 66, 75, 90, 170, 802]

# Time Complexity: O(d * (n + b)) - Finds max(nums) in O(n) and runs d base-10 digit passes (b = 10), each executing a stable counting sort over n items and b buckets.
# Space Complexity: O(n + b) - Each pass allocates counts of size b = 10 and an output list out of length n (simplifying to O(n) since base 10 is fixed).
```

```javascript
function radixSort(nums) {              // O(d * (n + b)) time, O(n + b) space
  if (!nums.length) return nums;
  let maxVal = Math.max(...nums);
  let exp = 1;
  let arr = [...nums];

  while (Math.floor(maxVal / exp) > 0) {
    const counts = new Array(10).fill(0);
    for (const x of arr) counts[Math.floor(x / exp) % 10]++;
    for (let i = 1; i < 10; i++) counts[i] += counts[i - 1];

    const out = new Array(arr.length);
    for (let i = arr.length - 1; i >= 0; i--) {
      const digit = Math.floor(arr[i] / exp) % 10;
      out[--counts[digit]] = arr[i];
    }
    arr = out;
    exp *= 10;
  }
  return arr;
}

console.log(radixSort([170, 45, 75, 90, 802, 24, 2, 66]));

// Time Complexity: O(d * (n + b)) - Computes maxVal in O(n) and performs d LSD counting-sort passes of O(n + b) work each with decimal base b = 10.
// Space Complexity: O(n + b) - Holds working copy arr and per-pass out array of length n plus counts of size b = 10 (plus O(n) spread args for Math.max(...nums), O(n) overall).
```

**Q9**

*How does bucket sort distribute and sort uniformly distributed data in linear average time?*

#### 1. Bucket sort
Divide the value interval `[0, 1)` into `n` equal sub-buckets. Distribute elements into their corresponding bucket, sort each bucket (built-in Timsort below gives `O(n log n)` worst-case time if all values cluster in one bucket, versus `O(n²)` with insertion sort), and concatenate the buckets in `O(n)` average time and `O(n)` space.


```python
def bucket_sort(nums):
    """O(n) average, O(n log n) worst time; O(n) space on uniform [0, 1) floats."""
    if not nums:
        return nums
    n = len(nums)
    buckets = [[] for _ in range(n)]
    for x in nums:
        idx = int(n * x)
        buckets[min(idx, n - 1)].append(x)
    out = []
    for bucket in buckets:
        bucket.sort()
        out.extend(bucket)
    return out

print(bucket_sort([0.78, 0.17, 0.39, 0.26, 0.72, 0.94, 0.21, 0.12, 0.23, 0.68]))

# Time Complexity: O(n) average, O(n log n) worst - Distributes n numbers across n buckets in O(n) and sorts each with Python's Timsort (O(1) expected per bucket on uniform [0, 1) data; O(n log n) if all collide in one bucket).
# Space Complexity: O(n) - Allocates n bucket lists holding n elements total plus the returned out list of length n and Timsort merge space.
```

```javascript
function bucketSort(nums) {             // O(n) avg, O(n log n) worst, O(n) space
  if (!nums.length) return nums;
  const n = nums.length;
  const buckets = Array.from({ length: n }, () => []);
  for (const x of nums) {
    const idx = Math.min(Math.floor(n * x), n - 1);
    buckets[idx].push(x);
  }
  return buckets.flatMap((b) => b.sort((a, b) => a - b));
}

console.log(bucketSort([0.78, 0.17, 0.39, 0.26, 0.72, 0.94, 0.21, 0.12, 0.23, 0.68]));

// Time Complexity: O(n) average, O(n log n) worst - Scatters n floats into n buckets and sorts each with V8's Timsort before flattening (O(n) expected on uniform [0, 1) inputs; O(n log n) if all land in one bucket).
// Space Complexity: O(n) - Allocates n bucket arrays storing n total values plus the new length-n array returned by flatMap.
```

<a id="what-the-built-ins-do"></a>

### What the built-ins actually do

**Q10**

*How do you sort complex objects by custom keys idiomatically?*

#### 1. Sorting by keys the idiomatic way
Python's `sort` is **Timsort**: it finds naturally sorted runs, extends short ones with insertion sort, and merges them. It is stable, `O(n)` best-case time on already-sorted runs, `O(n log n)` worst/average time, and uses `O(n)` worst-case auxiliary merge/key space. V8's `Array.prototype.sort` has been Timsort since 2018 and is also stable. Both are better than anything you will write by hand — the reason to know the alternatives is to recognise when the *problem* wants a different structure entirely.


```python
people = [("ada", 36), ("alan", 41), ("grace", 36)]

sorted(people, key=lambda p: p[1])              # by age, stable
sorted(people, key=lambda p: (-p[1], p[0]))     # age desc, then name asc
sorted(people, key=lambda p: p[1], reverse=True)

words = ["banana", "kiwi", "apple"]
words.sort(key=len)                             # in place, by length

# Stability composed: sort by the secondary key first, then the primary.
records = sorted(people, key=lambda p: p[0])    # name
records.sort(key=lambda p: p[1])                # then age; names stay ordered

# Time Complexity: O(n log n) worst/average, O(n) best - Each sorted() / list.sort() call runs Python's Timsort, computing key(x) once per element in O(n) and merging runs in O(n log n) comparisons (O(n) on pre-sorted runs).
# Space Complexity: O(n) - sorted() allocates a new n-element list, and CPython's Timsort also allocates O(n) decorated key pointers and up to O(n) temporary merge workspace even for list.sort().
```

```javascript
const people = [["ada", 36], ["alan", 41], ["grace", 36]];

people.sort((a, b) => a[1] - b[1]);            // by age, stable
people.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])); // age desc, name asc

const words = ["banana", "kiwi", "apple"];
words.sort((a, b) => a.length - b.length);     // in place

// The classic bug: sort() with no comparator sorts by STRING value.
console.log([10, 9, 1].sort());                // [1, 10, 9]  - wrong
console.log([10, 9, 1].sort((a, b) => a - b)); // [1, 9, 10]  - right

// Time Complexity: O(n log n) worst/average, O(n) best - V8's Array.prototype.sort uses Timsort, running O(n log n) comparator calls in general (times string length for localeCompare/default coercion) and O(n) on sorted runs.
// Space Complexity: O(n) - Sorts the target array in place (O(1) when already ordered) while allocating up to O(n) temporary merge buffer space during Timsort merges.
```

**Q11**

*An array holds only `0`, `1` and `2`. Sort it in a single pass with constant extra space — no counting pass, no library sort.*

#### 1. Sort colours (Dutch national flag)
Counting each value and rewriting the array takes two passes. The **Dutch national flag** partition does it in one: three pointers carve the array into *done-zeros*, *done-ones*, *unexamined* and *done-twos*. The subtlety is that swapping a `2` in from the back brings an unexamined value, so the cursor must not advance.


```python
def sort_colors(nums):
    """O(n) time, O(1) space, single pass. Three regions, three pointers."""
    low, i, high = 0, 0, len(nums) - 1
    while i <= high:
        if nums[i] == 0:
            nums[low], nums[i] = nums[i], nums[low]
            low += 1
            i += 1                      # what came back is a settled 0 or 1
        elif nums[i] == 2:
            nums[high], nums[i] = nums[i], nums[high]
            high -= 1                   # do NOT advance i: the swapped-in value
        else:                           # is still unexamined
            i += 1

data = [2, 0, 2, 1, 1, 0]
sort_colors(data)
print(data)                             # [0, 0, 1, 1, 2, 2]

# Time Complexity: O(n) - Single while i <= high pass where every step either increments i (for 0 or 1) or decrements high (for 2), finishing in at most n iterations.
# Space Complexity: O(1) - Partitions nums in place using only three integer pointers low, i, and high.
```

```javascript
function sortColors(nums) {             // O(n) time, O(1) space, one pass
  let low = 0, i = 0, high = nums.length - 1;
  const swap = (a, b) => { [nums[a], nums[b]] = [nums[b], nums[a]]; };

  while (i <= high) {
    if (nums[i] === 0) swap(low++, i++);       // settled on the left
    else if (nums[i] === 2) swap(high--, i);   // do NOT advance i
    else i++;                                  // a 1 is already in place
  }
}

const data = [2, 0, 2, 1, 1, 0];
sortColors(data);
console.log(data);                      // [0, 0, 1, 1, 2, 2]

// Time Complexity: O(n) - The while (i <= high) loop shrinks high - i by 1 on every branch, performing at most n comparisons and in-place swaps.
// Space Complexity: O(1) - Mutates nums in place using only scalar pointers low, i, high and the swap helper.
```

**Q12**

*Merge a sorted array `b` into a sorted array `a` that already has enough trailing space. Do it in place.*

#### 1. Merge sorted array in place
Merging forwards means shifting elements out of the way, which is `O(n·m)`. Fill **from the back** instead: the largest remaining value goes into the last free slot, and that slot is always beyond anything still unread. One reverse pass in `O(n + m)` time and `O(1)` auxiliary space.


```python
def merge_in_place(a, m, b, n):
    """O(n + m) time, O(1) space. Writing backwards never overwrites unread data."""
    i, j, write = m - 1, n - 1, m + n - 1
    while j >= 0:                       # once b is drained, a is already in place
        if i >= 0 and a[i] > b[j]:
            a[write] = a[i]
            i -= 1
        else:
            a[write] = b[j]
            j -= 1
        write -= 1

a = [1, 2, 3, 0, 0, 0]
merge_in_place(a, 3, [2, 5, 6], 3)
print(a)                                # [1, 2, 2, 3, 5, 6]

# Time Complexity: O(n + m) - Reverse two-pointer while j >= 0 loop decrements either i or j along with write each step, running at most m + n iterations.
# Space Complexity: O(1) - Writes directly into the preallocated trailing slots of list a using only three scalar indices i, j, and write.
```

```javascript
function mergeInPlace(a, m, b, n) {     // O(n + m) time, O(1) space
  let i = m - 1, j = n - 1, write = m + n - 1;
  while (j >= 0) {                      // when b is drained, a is already sorted
    if (i >= 0 && a[i] > b[j]) a[write--] = a[i--];
    else a[write--] = b[j--];
  }
}

const a = [1, 2, 3, 0, 0, 0];
mergeInPlace(a, 3, [2, 5, 6], 3);
console.log(a);                         // [1, 2, 2, 3, 5, 6]

// Time Complexity: O(n + m) - Single backwards pass while (j >= 0) advances i or j leftward on every write, performing at most m + n element copies.
// Space Complexity: O(1) - Merges in place into array a using only constant index variables i, j, and write.
```

**Q13**

*Arrange a list of non-negative integers so that concatenating them forms the largest possible number. `[3, 30, 34, 5, 9]` gives `"9534330"`.*

#### 1. Largest number via a custom comparator
Sorting descending numerically is wrong: `30` beats `3` numerically, yet `"330" > "303"`. The right comparator asks which *concatenation* is larger, `a + b` versus `b + a`. This is the classic reminder that a custom comparator must define a consistent total order, and the leading-zero case still needs handling. Sorting `n` numbers of average digit length `k` takes `O(n · k log n)` time and `O(n · k)` space (`O(n log n)` time and `O(n)` space for fixed-width integers).


```python
from functools import cmp_to_key

def largest_number(nums):
    """O(n * k log n) time, O(n * k) space (k = avg digit length). Order by a+b vs b+a."""
    def compare(a, b):
        if a + b == b + a:
            return 0
        return -1 if a + b > b + a else 1   # -1 means "a comes first"

    parts = sorted((str(x) for x in nums), key=cmp_to_key(compare))
    joined = "".join(parts)
    return "0" if joined[0] == "0" else joined   # [0, 0] must not become "00"

print(largest_number([3, 30, 34, 5, 9]))   # "9534330"
print(largest_number([0, 0]))              # "0"

# Time Complexity: O(n * k log n) - Converts n numbers to strings of average length k and performs O(n log n) Timsort comparisons that each concatenate and compare length-2k strings (O(n log n) for fixed-width ints).
# Space Complexity: O(n * k) - Stores n stringified numbers and cmp_to_key wrappers in parts plus the joined output string of total character length O(n * k) (O(n) for fixed-width ints).
```

```javascript
function largestNumber(nums) {          // O(n * k log n) time, O(n * k) space
  const parts = nums.map(String).sort((a, b) => (b + a).localeCompare(a + b));
  const joined = parts.join("");
  return joined[0] === "0" ? "0" : joined;   // [0, 0] must not become "00"
}

console.log(largestNumber([3, 30, 34, 5, 9]));   // "9534330"
console.log(largestNumber([0, 0]));              // "0"

// Time Complexity: O(n * k log n) - Maps n integers to strings of average length k and runs O(n log n) comparator calls each building and localeComparing length-2k concatenations (O(n log n) for fixed-width ints).
// Space Complexity: O(n * k) - Allocates the parts string array, Timsort merge workspace, and the final joined string totaling O(n * k) characters.
```

<a id="28-searching-and-binary-search"></a>

## 28. Searching & Binary Search

- **Linear** `O(n)`, no preconditions
- **Binary** `O(log n)`, needs order
- **Space** `O(1)` iterative

Binary search is the most valuable twenty lines of code in this course, and the most commonly written incorrectly. Jon Bentley reported that only about 10% of professional programmers could write a correct one given two hours; the bug that shipped in Java's standard library for nine years was an integer overflow in `(lo + hi) / 2`.

> **Interactive animation:** `binary-search` — rendered by the page script in the HTML version.

<a id="getting-it-right"></a>

### Getting the details right

1. **Pick a loop invariant and never break it.** The version below uses an inclusive range `[lo, hi]`, so the loop condition is `lo <= hi` and the updates skip `mid`. Mixing this with the half-open convention is where most bugs come from.
2. **Compute the midpoint safely** as `lo + (hi - lo) // 2`. In Python integers never overflow, but the habit matters everywhere else.
3. **Guarantee progress.** Every branch must shrink the range, otherwise you loop forever.

**Q1**

*How do you implement exact-match binary search iteratively?*

#### 1. Exact-match binary search
Maintain an inclusive range `[lo, hi]` and compare target with mid; adjust boundaries to discard halves while guaranteeing progress until the target is found or bounds cross in `O(log n)` time and `O(1)` space.


```python
def binary_search(nums, target):
    """Index of target, or -1. O(log n) time, O(1) space."""
    lo, hi = 0, len(nums) - 1           # inclusive range [lo, hi]
    while lo <= hi:
        mid = lo + (hi - lo) // 2       # overflow-safe by habit
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1                # discard mid and everything left
        else:
            hi = mid - 1                # discard mid and everything right
    return -1

print(binary_search([1, 3, 3, 3, 7, 9], 7))         # 4

# Time Complexity: O(log n) - Each while lo <= hi iteration halves the inclusive search range via lo = mid + 1 or hi = mid - 1.
# Space Complexity: O(1) - Iterative binary search maintaining only three scalar indices lo, hi, and mid.
```

```javascript
function binarySearch(nums, target) {   // O(log n) time, O(1) space
  let lo = 0;
  let hi = nums.length - 1;             // inclusive range
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);  // overflow-safe midpoint
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

console.log(binarySearch([1, 3, 3, 3, 7, 9], 7));      // 4

// Time Complexity: O(log n) - Halves the inclusive [lo, hi] interval on every loop step until nums[mid] === target or lo > hi.
// Space Complexity: O(1) - Iterative search using only three local integer variables lo, hi, and mid.
```

**Q2**

*How do you find the first and last boundary indices of duplicate values?*

#### 1. Lower and upper bound
Exact match is rarely what you actually want. With duplicates you need *boundaries*: the first index not below the target, and the first index above it. These two are mirror images — the only difference is `<` versus `<=` — so they belong side by side. Note they use the half-open range `[lo, hi)`, which is why the loop condition changes to `lo < hi`. Both run in `O(log n)` time and `O(1)` space.


```python
def lower_bound(nums, target):
    """First index with nums[i] >= target (insertion point). O(log n) time, O(1) space."""
    lo, hi = 0, len(nums)               # half-open [lo, hi)
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid                    # mid might be the answer - keep it
    return lo

def upper_bound(nums, target):
    """First index with nums[i] > target."""
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] <= target:         # the only change: <= instead of <
            lo = mid + 1
        else:
            hi = mid
    return lo

# The standard library already has both:
#   from bisect import bisect_left, bisect_right, insort

data = [1, 3, 3, 3, 7, 9]
print(lower_bound(data, 3), upper_bound(data, 3))   # 1 4  -> three 3s

# Time Complexity: O(log n) - Both lower_bound and upper_bound halve the half-open [lo, hi) range on every while lo < hi iteration.
# Space Complexity: O(1) - Both boundary searches run iteratively with only scalar variables lo, hi, and mid.
```

```javascript
function lowerBound(nums, target) {     // first index with nums[i] >= target
  let lo = 0;
  let hi = nums.length;                 // half-open range
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid;                      // mid may be the answer
  }
  return lo;
}

function upperBound(nums, target) {     // first index with nums[i] > target
  let lo = 0;
  let hi = nums.length;
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (nums[mid] <= target) lo = mid + 1;   // the only change: <= not <
    else hi = mid;
  }
  return lo;
}

const data = [1, 3, 3, 3, 7, 9];
console.log(lowerBound(data, 3), upperBound(data, 3)); // 1 4

// Time Complexity: O(log n) - Both lowerBound and upperBound halve the half-open [lo, hi) interval on every iteration in at most ceil(log2(n + 1)) steps.
// Space Complexity: O(1) - Each function uses only three local scalar variables lo, hi, and mid.
```

<a id="binary-search-on-the-answer"></a>

### Binary search on the answer

**Q3**

*How do you apply binary search to find the minimum feasible answer over a predicate?*

#### 1. Binary search over a monotonic predicate
The real power move: you do not need an array at all. If you can write a predicate `feasible(x)` that is **false, false, …, false, true, true, …, true** as `x` increases, you can binary search the answer space directly. Minimum capacity to ship packages in `d` days, minimum eating speed, smallest largest-subarray-sum — all the same template. For package shipping below, binary searching capacities in `[max(weights), sum(weights)]` runs `O(log W)` probes (`W = sum(weights)`), each doing an `O(n)` greedy scan for `O(n log W)` total time and `O(1)` space (note JS `Math.max(...weights)` uses `O(n)` call-stack argument slots unless written with `reduce`).


```python
def min_ship_capacity(weights, days):
    """Smallest feasible daily capacity. O(n log W) time (W = sum(weights)), O(1) space."""

    def feasible(capacity):
        """Monotonic: if capacity works, capacity + 1 also works."""
        needed, load = 1, 0
        for w in weights:
            if load + w > capacity:
                needed += 1     # start a new day
                load = 0
            load += w
        return needed <= days

    # Lower bound: must fit the heaviest single package in one day.
    # Upper bound: ship everything in one day.
    lo, hi = max(weights), sum(weights)
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if feasible(mid):
            hi = mid            # mid works - try to do better
        else:
            lo = mid + 1        # mid is too small
    return lo                   # first feasible capacity

print(min_ship_capacity([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5))    # 15

# Time Complexity: O(n log W) - Computes max(weights) and sum(weights) in O(n), then runs O(log W) binary-search probes over capacity range W = sum(weights) - max(weights), each executing an O(n) feasible scan.
# Space Complexity: O(1) - max, sum, feasible, and the binary search loop all iterate lazily using only scalar variables lo, hi, mid, needed, and load.
```

```javascript
function minShipCapacity(weights, days) {
  const feasible = (capacity) => {      // monotonic predicate
    let needed = 1;
    let load = 0;
    for (const w of weights) {
      if (load + w > capacity) {
        needed++;                       // start a new day
        load = 0;
      }
      load += w;
    }
    return needed <= days;
  };

  let lo = Math.max(...weights);        // must fit the heaviest package
  let hi = weights.reduce((a, b) => a + b, 0);   // everything in one day
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (feasible(mid)) hi = mid;        // works - try smaller
    else lo = mid + 1;                  // too small
  }
  return lo;
}

console.log(minShipCapacity([1,2,3,4,5,6,7,8,9,10], 5));   // 15

// Time Complexity: O(n log W) - Finds lo and hi in O(n) and performs O(log W) binary-search steps over range W = sum(weights) - max(weights), each scanning all n weights in feasible(mid).
// Space Complexity: O(n) - The binary search loop and feasible() use O(1) heap variables, but Math.max(...weights) spreads all n elements onto the JS call stack (use reduce for O(1) total space).
```

> **Interview**
>
> **Recognition signal:** the phrase "minimise the maximum" or "maximise the minimum", or a sorted input with a `O(log n)` requirement. If the answer lives in a numeric range and you can cheaply check a candidate, binary search the range.

**Q4**

*A sorted array of distinct values was rotated at an unknown pivot — `[4, 5, 6, 7, 0, 1, 2]` — and you must find a target in `O(log n)`.*

#### 1. Search in a rotated sorted array
Scanning is `O(n)` and throws the sortedness away. The key observation: cut anywhere and **at least one half is still perfectly sorted**. Work out which half that is by comparing the ends, check whether the target lies inside it, and discard the other half. Same `O(log n)` time and `O(1)` space (assuming distinct values), one extra branch.


```python
def search_rotated(nums, target):
    """O(log n) time, O(1) space. One half of every cut is always sorted."""
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid

        if nums[lo] <= nums[mid]:               # the LEFT half is sorted
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1                    # target is inside it
            else:
                lo = mid + 1
        else:                                   # the RIGHT half is sorted
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1

    return -1

print(search_rotated([4, 5, 6, 7, 0, 1, 2], 0))   # 4
print(search_rotated([4, 5, 6, 7, 0, 1, 2], 3))   # -1

# Time Complexity: O(log n) - Each iteration determines in O(1) whether lo..mid or mid..hi is sorted (on distinct values) and discards half of [lo, hi].
# Space Complexity: O(1) - Iterative search tracking only three integer indices lo, hi, and mid.
```

```javascript
function searchRotated(nums, target) {  // O(log n) time, O(1) space
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] === target) return mid;

    if (nums[lo] <= nums[mid]) {        // the LEFT half is sorted
      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
      else lo = mid + 1;
    } else {                            // the RIGHT half is sorted
      if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return -1;
}

console.log(searchRotated([4, 5, 6, 7, 0, 1, 2], 0));   // 4
console.log(searchRotated([4, 5, 6, 7, 0, 1, 2], 3));   // -1

// Time Complexity: O(log n) - Identifies the sorted half on distinct values in O(1) per step and halves the [lo, hi] interval until found or exhausted.
// Space Complexity: O(1) - Uses only constant scalar variables lo, hi, and mid.
```

<a id="unit-8"></a>

## Unit 8 — Trees & Hierarchies

Hierarchical structures: binary and balanced trees, heaps, tries and disjoint sets.

<a id="29-trees-deep-dive"></a>

## 29. Trees (Deep Dive)

- **Traversal** `O(n)`
- **Depth-based ops** `O(h)`
- **Balanced height** `h = log n`
- **Degenerate height** `h = n`

A tree is a connected graph with no cycles: `n` nodes and exactly `n − 1` edges, with one node designated the root. The defining property is that there is exactly one path between any two nodes, which is what makes recursion on trees so clean — no cycle detection is needed.

> **Analogy** 👴
>
> **Picture it — a family tree**
>
> The grandfather is the root; his children branch off him, their children off them. Everyone has exactly one parent, so there is exactly one route from the root to any person — which is the reason tree code never has to worry about walking in circles.

*Diagram labels:* A · B · C · D · E · F · root (depth 0) · internal nodes · leaves · edge · height = 2, size = 6, edges = 5

*Vocabulary: root, parent, child, sibling, leaf, subtree. **Depth** counts down from the root; **height** counts up from the deepest leaf.*

<a id="kinds-of-trees"></a>

### Kinds of trees

1. **Binary tree** — at most two children per node.
2. **Full** — every node has 0 or 2 children. **Complete** — every level filled except possibly the last, which fills left to right (this is what heaps require). **Perfect** — all leaves at the same depth, exactly `2^h − 1` nodes.
3. **Balanced** — height stays `O(log n)`. This is a promise about performance, not a shape.
4. **N-ary** — arbitrary children; file systems and DOM trees.

<a id="traversals"></a>

### The four traversals

**How do pre-order, in-order, and post-order depth-first traversals differ?** The three depth-first orders differ only in *when* the node itself is visited relative to its children — a one-line change with completely different uses. Below, each traversal is animated step by step alongside its implementation.

#### 1. Pre-order traversal (Root → Left → Right)

Visits the current node before either subtree. Used for creating copies, serialising trees, or calculating prefix expressions.

> **Interactive animation:** `traversal` (option=preorder) — rendered by the page script in the HTML version.

#### 2. In-order traversal (Left → Root → Right)

Visits the left subtree, then the root, then the right subtree. On a Binary Search Tree, this yields elements in monotonically increasing order.

> **Interactive animation:** `traversal` (option=inorder) — rendered by the page script in the HTML version.

#### 3. Post-order traversal (Left → Right → Root)

Visits both subtrees before visiting the current node. Essential for bottom-up computation (such as computing subtree sizes or heights) and deleting nodes safely.

> **Interactive animation:** `traversal` (option=postorder) — rendered by the page script in the HTML version.

**Q1**

*How do you implement a binary tree node and the three depth-first traversals (pre-order, in-order, and post-order)?*

#### 1. The node, and the three depth-first orders
Pre-order visits the current node before its subtrees, in-order yields elements in sorted order on a BST, and post-order processes both subtrees before the current node. All three visit every node once in `O(n)` time using `O(h)` auxiliary call-stack space (`O(log n)` balanced, `O(n)` skewed; `O(n)` total space including the returned output list).


```python
class TreeNode:
    def __init__(self, value, left=None, right=None):
        self.value, self.left, self.right = value, left, right

def preorder(node, out=None):
    """Node, left, right. Use to serialise or copy a tree."""
    out = [] if out is None else out
    if node:
        out.append(node.value)
        preorder(node.left, out)
        preorder(node.right, out)
    return out

def inorder(node, out=None):
    """Left, node, right. On a BST this yields sorted order."""
    out = [] if out is None else out
    if node:
        inorder(node.left, out)
        out.append(node.value)
        inorder(node.right, out)
    return out

def postorder(node, out=None):
    """Left, right, node. Children finish first - use to free or evaluate."""
    out = [] if out is None else out
    if node:
        postorder(node.left, out)
        postorder(node.right, out)
        out.append(node.value)
    return out

# Time Complexity: O(n) - Each traversal (preorder, inorder, postorder) visits every node once and appends its value to the shared out list in O(1) amortized time (TreeNode.__init__ is O(1)).
# Space Complexity: O(h) auxiliary, O(n) with output - Recursion stack grows to tree height O(h) (O(log n) balanced, O(n) skewed), while the returned out list stores all n values.
```

```javascript
class TreeNode {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

function preorder(node, out = []) {     // node, left, right
  if (!node) return out;
  out.push(node.value);
  preorder(node.left, out);
  preorder(node.right, out);
  return out;
}

function inorder(node, out = []) {      // left, node, right -> sorted on a BST
  if (!node) return out;
  inorder(node.left, out);
  out.push(node.value);
  inorder(node.right, out);
  return out;
}

function postorder(node, out = []) {    // left, right, node
  if (!node) return out;
  postorder(node.left, out);
  postorder(node.right, out);
  out.push(node.value);
  return out;
}

// Time Complexity: O(n) - Each DFS function visits all n nodes once and pushes values into the shared out accumulator array in O(1) amortized time (TreeNode constructor is O(1)).
// Space Complexity: O(h) auxiliary, O(n) with output - Uses O(h) call-stack frames proportional to tree height h (O(log n) balanced, O(n) skewed) plus O(n) space for the returned out array.
```

**Q2**

*How do you traverse a binary tree level by level using breadth-first search?*

#### 1. Level-order (BFS)
Level-order is the odd one out: it is not depth-first at all, so it uses a queue rather than the call stack. Snapshotting the queue length at the top of each round is what lets you emit one list per level instead of one flat sequence, visiting all `n` nodes in `O(n)` time and `O(w)` auxiliary queue space (`w <= ⌈n/2⌉` is the widest level, so `O(n)` worst-case on balanced trees and `O(n)` total with output).



```python
from collections import deque

def level_order(root):
    """BFS with a queue. Returns one list per level."""
    if not root:
        return []
    levels, q = [], deque([root])
    while q:
        level = []
        for _ in range(len(q)):         # snapshot the size = this level
            node = q.popleft()
            level.append(node.value)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        levels.append(level)
    return levels

# Time Complexity: O(n) - Each of the n nodes is appended to and popped from deque q exactly once in O(1) time via q.popleft().
# Space Complexity: O(n) - The BFS deque holds up to the widest tree level O(w) <= O(n) nodes (~n/2 on a balanced tree) and levels stores all n values.
```

```javascript
function levelOrder(root) {             // BFS, one array per level
  if (!root) return [];
  const levels = [];
  let frontier = [root];
  while (frontier.length) {
    levels.push(frontier.map((n) => n.value));
    const next = [];
    for (const node of frontier) {
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    frontier = next;
  }
  return levels;
}

// Time Complexity: O(n) - Processes every node once across level arrays frontier and next using map and push in O(1) amortized time per node (avoiding O(n) Array.shift).
// Space Complexity: O(n) - frontier and next hold up to the maximum level width O(w) <= O(n) nodes simultaneously, while levels stores all n node values.
```

> **Interactive animation:** `traversal` (option=level) — rendered by the page script in the HTML version.

**Q3**

*How do you perform an in-order tree traversal iteratively using an explicit stack?*

#### 1. In-order without recursion
Finally, the same in-order walk with the recursion removed. Worth knowing because it is what you reach for when a tree is deep enough to overflow the call stack — still `O(n)` time and `O(h)` auxiliary stack space (`O(n)` with output), but allocated safely on the heap.


```python
def inorder_iterative(root):
    """The same walk without recursion, using an explicit stack."""
    out, stack, cur = [], [], root
    while cur or stack:
        while cur:                      # go as far left as possible
            stack.append(cur)
            cur = cur.left
        cur = stack.pop()               # backtrack one node
        out.append(cur.value)
        cur = cur.right                 # then explore its right subtree
    return out

# Time Complexity: O(n) - Each of the n nodes is pushed onto stack once while descending left and popped once when visited before advancing right.
# Space Complexity: O(h) auxiliary, O(n) with output - Explicit stack holds at most h ancestor nodes along the current path (O(log n) balanced, O(n) skewed), plus O(n) for the returned out list.
```

```javascript
function inorderIterative(root) {       // explicit stack, no recursion
  const out = [];
  const stack = [];
  let cur = root;
  while (cur || stack.length) {
    while (cur) {                       // dive left
      stack.push(cur);
      cur = cur.left;
    }
    cur = stack.pop();                  // backtrack
    out.push(cur.value);
    cur = cur.right;                    // then go right
  }
  return out;
}

// Time Complexity: O(n) - Pushes and pops every node on the explicit stack exactly once across the outer and inner while loops.
// Space Complexity: O(h) auxiliary, O(n) with output - Explicit stack stores at most O(h) nodes along the active left spine (O(log n) balanced, O(n) skewed) and out stores n values.
```

**Q4**

*How do you perform pre-order and post-order tree traversals iteratively using an explicit stack?*

#### 1. Pre-order and post-order without recursion
Iterative pre-order visits the current node and pushes children (right child first so left pops first). Iterative post-order pops each node, records its value, pushes its left then right child, and returns the reversed output (or uses two stacks) to produce the exact `Left → Right → Root` sequence without recursion in `O(n)` time and `O(h)` auxiliary stack space (`O(n)` including the output list).


```python
def preorder_iterative(root):
    """Pre-order (Root, Left, Right) without recursion."""
    if not root:
        return []
    out, stack = [], [root]
    while stack:
        node = stack.pop()
        out.append(node.value)
        if node.right:                  # push right first so left pops first
            stack.append(node.right)
        if node.left:
            stack.append(node.left)
    return out

def postorder_iterative(root):
    """Post-order (Left, Right, Root) without recursion."""
    if not root:
        return []
    out, stack = [], [root]
    while stack:
        node = stack.pop()
        out.append(node.value)
        if node.left:                   # push left first
            stack.append(node.left)
        if node.right:                  # push right second
            stack.append(node.right)
    return out[::-1]                    # reverse produces Left -> Right -> Root

# Time Complexity: O(n) - Both preorder_iterative and postorder_iterative push and pop each node once on stack, with postorder_iterative doing one final O(n) out[::-1] reversal.
# Space Complexity: O(h) auxiliary, O(n) with output - Explicit stack holds at most O(h) pending sibling nodes (O(log n) balanced, O(n) skewed), while out (and out[::-1]) occupies O(n) output space.
```

```javascript
function preorderIterative(root) {      // Root, Left, Right
  if (!root) return [];
  const out = [];
  const stack = [root];
  while (stack.length) {
    const node = stack.pop();
    out.push(node.value);
    if (node.right) stack.push(node.right);   // right pushed first
    if (node.left) stack.push(node.left);     // left pops first
  }
  return out;
}

function postorderIterative(root) {     // Left, Right, Root
  if (!root) return [];
  const out = [];
  const stack = [root];
  while (stack.length) {
    const node = stack.pop();
    out.push(node.value);
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }
  return out.reverse();
}

// Time Complexity: O(n) - Both functions push and pop all n nodes once on stack, and postorderIterative reverses out in place in O(n) time.
// Space Complexity: O(h) auxiliary, O(n) with output - Explicit stack grows to at most O(h) pending nodes (O(log n) balanced, O(n) skewed), and the returned out array holds n elements.
```

<a id="tree-recursion-template"></a>

### The tree recursion template

**Q5**

*How do you compute the height, balance, and diameter of a binary tree?*

#### 1. Depth, balance and diameter from one pattern
Almost every tree question fits one shape: solve the left subtree, solve the right subtree, combine. Get comfortable with it and depth, diameter, balance checking and path sums all become five-line functions that run in a single `O(n)` post-order pass with `O(h)` call-stack space (`O(log n)` balanced, `O(n)` skewed).


```python
def height(node):
    """O(n) time, O(h) call-stack space - one visit per node."""
    if node is None:
        return 0
    return 1 + max(height(node.left), height(node.right))

def is_balanced(root):
    """Return -1 as a sentinel for 'already unbalanced' to stay O(n)."""
    def check(node):
        if node is None:
            return 0
        left = check(node.left)
        if left == -1:
            return -1
        right = check(node.right)
        if right == -1 or abs(left - right) > 1:
            return -1
        return 1 + max(left, right)
    return check(root) != -1

def diameter(root):
    """Longest path between any two nodes, in edges. O(n)."""
    best = 0

    def depth(node):
        nonlocal best
        if node is None:
            return 0
        left, right = depth(node.left), depth(node.right)
        # The longest path THROUGH this node, considered once per node.
        best = max(best, left + right)
        return 1 + max(left, right)

    depth(root)
    return best

def lowest_common_ancestor(node, a, b):
    """The deepest node that has both a and b in its subtree. O(n)."""
    if node is None or node is a or node is b:
        return node
    left = lowest_common_ancestor(node.left, a, b)
    right = lowest_common_ancestor(node.right, a, b)
    if left and right:
        return node             # a and b split here, so this is the LCA
    return left or right        # both are on one side

# Time Complexity: O(n) - Each function (height, is_balanced, diameter, lowest_common_ancestor) visits every node at most once in a single bottom-up DFS pass.
# Space Complexity: O(h) - Each recursive traversal uses O(h) call-stack frames equal to tree height h (O(log n) balanced, O(n) skewed) and O(1) state per frame.
```

```javascript
function height(node) {                 // O(n) time, O(h) stack space
  if (!node) return 0;
  return 1 + Math.max(height(node.left), height(node.right));
}

function isBalanced(root) {             // -1 sentinel keeps it O(n)
  const check = (node) => {
    if (!node) return 0;
    const left = check(node.left);
    if (left === -1) return -1;
    const right = check(node.right);
    if (right === -1 || Math.abs(left - right) > 1) return -1;
    return 1 + Math.max(left, right);
  };
  return check(root) !== -1;
}

function diameter(root) {               // longest path in edges, O(n)
  let best = 0;
  const depth = (node) => {
    if (!node) return 0;
    const left = depth(node.left);
    const right = depth(node.right);
    best = Math.max(best, left + right);   // path through this node
    return 1 + Math.max(left, right);
  };
  depth(root);
  return best;
}

function lowestCommonAncestor(node, a, b) {
  if (!node || node === a || node === b) return node;
  const left = lowestCommonAncestor(node.left, a, b);
  const right = lowestCommonAncestor(node.right, a, b);
  if (left && right) return node;       // a and b diverge here
  return left ?? right;
}

// Time Complexity: O(n) - All four functions (height, isBalanced, diameter, lowestCommonAncestor) perform a single post-order DFS visiting each node at most once.
// Space Complexity: O(h) - Call-stack depth reaches tree height O(h) (O(log n) balanced, O(n) skewed) with only constant local variables per frame.
```

**Q6**

*Given two nodes `p` and `q` in a binary tree (no parent pointers, not a search tree), find their lowest common ancestor — the deepest node that has both of them below it.*

#### 1. Lowest common ancestor of a binary tree
Collecting the root-to-node path for each and comparing them works but needs two traversals and extra memory. The recursive answer is four lines: ask each subtree *"did you find either node?"*. A node whose two children both report a find **is** the answer; otherwise pass up whichever side reported one. Single `O(n)` pass, `O(h)` stack.


```python
def lowest_common_ancestor(root, p, q):
    """O(n) time, O(h) stack. The split point is the answer."""
    if root is None or root is p or root is q:
        return root                     # found one - report it upwards

    left = lowest_common_ancestor(root.left, p, q)
    right = lowest_common_ancestor(root.right, p, q)

    if left and right:
        return root                     # p and q split here - this is the LCA
    return left or right                # both live on one side; pass it up

#         3
#        / #       5   1        LCA(5, 1) = 3   (they split at the root)
#      / \           LCA(6, 4) = 5   (4 is below 5, so 5 itself wins)
#     6   2

# Time Complexity: O(n) - Visits each tree node at most once, short-circuiting on p or q and combining left and right subtree answers in O(1) time.
# Space Complexity: O(h) - Recursion stack grows up to tree height h (O(log n) on balanced trees, O(n) on degenerate skewed trees).
```

```javascript
function lowestCommonAncestor(root, p, q) {   // O(n) time, O(h) stack
  if (root === null || root === p || root === q) return root;

  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);

  if (left && right) return root;       // p and q split here - this is the LCA
  return left || right;                 // both on one side; pass it up
}

// Note the second base case: if q sits BELOW p, the recursion stops at p and
// returns it, which is the correct answer - an ancestor may be one of the nodes.

// Time Complexity: O(n) - Traverses each node at most once in a single recursive pass with O(1) pointer checks per call.
// Space Complexity: O(h) - Uses O(h) call-stack frames proportional to tree height h (O(log n) balanced, O(n) skewed).
```

<a id="30-binary-search-trees"></a>

## 30. Binary Search Trees

- **Search / insert / delete** `O(h)`
- **Balanced** `O(log n)`
- **Degenerate** `O(n)`
- **Space** `O(n)` storage (`O(1)` iterative / `O(h)` recursive auxiliary)
- **Bonus** sorted iteration for free

A BST adds one rule to a binary tree: for every node, all values in the left subtree are smaller and all values in the right subtree are larger. That invariant turns a tree walk into a binary search — at each node you discard an entire subtree.

> **Interactive animation:** `bst-search` — rendered by the page script in the HTML version.

**Q1**

*How do you implement a Binary Search Tree (BST) supporting insertion, search, and node deletion?*

#### 1. A complete BST, including deletion
The BST's advantage over a hash map is **order**. A hash map answers "is `x` present?" faster, but a BST also answers "what is the smallest value greater than `x`?", "give me everything between 10 and 50", and "iterate in sorted order" — none of which a hash map can do at all. Single-path operations (`insert`, `contains`, `delete`) run in `O(h)` time (`O(1)` extra space iteratively, `O(h)` call-stack space recursively), and `in_order` yields all `n` keys in `O(n)` time using an `O(h)` stack.


```python
class BST:
    class _Node:
        __slots__ = ("value", "left", "right")

        def __init__(self, value):
            self.value = value
            self.left = self.right = None

    def __init__(self):
        self.root = None

    def insert(self, value):
        """O(h) time, O(h) stack. Duplicates are ignored."""
        def go(node):
            if node is None:
                return BST._Node(value)
            if value < node.value:
                node.left = go(node.left)
            elif value > node.value:
                node.right = go(node.right)
            return node
        self.root = go(self.root)

    def contains(self, value):
        """O(h) time, O(1) space - iterative, no stack frames needed."""
        node = self.root
        while node:
            if value == node.value:
                return True
            node = node.left if value < node.value else node.right
        return False

    def delete(self, value):
        """O(h) time, O(h) stack. Three cases, see the comments."""
        def go(node, value):
            if node is None:
                return None
            if value < node.value:
                node.left = go(node.left, value)
            elif value > node.value:
                node.right = go(node.right, value)
            else:
                # Case 1 and 2: zero or one child - splice the child up.
                if node.left is None:
                    return node.right
                if node.right is None:
                    return node.left
                # Case 3: two children. Replace this value with its
                # in-order successor (smallest value in the right subtree),
                # then delete that successor from the right subtree.
                successor = node.right
                while successor.left:
                    successor = successor.left
                node.value = successor.value
                node.right = go(node.right, successor.value)
            return node
        self.root = go(self.root, value)

    def in_order(self):
        """Sorted iteration for free: O(n) time, O(h) stack."""
        stack, node = [], self.root
        while stack or node:
            while node:
                stack.append(node)
                node = node.left
            node = stack.pop()
            yield node.value
            node = node.right

tree = BST()
for v in [8, 3, 10, 1, 6, 14, 4, 7, 13]:
    tree.insert(v)
print(list(tree.in_order()))    # [1, 3, 4, 6, 7, 8, 10, 13, 14]
tree.delete(3)
print(list(tree.in_order()))    # [1, 4, 6, 7, 8, 10, 13, 14]

# Time Complexity: O(h) insert/contains/delete, O(n) in_order - insert, contains, and delete each follow a single root-to-leaf path of height h (O(log n) balanced, O(n) skewed), while in_order visits all n nodes once in O(n).
# Space Complexity: O(h) auxiliary (O(1) contains), O(n) total - Storing n _Node instances takes O(n) space; recursive go() in insert/delete and the explicit stack in in_order use O(h) space, while iterative contains uses O(1).
```

```javascript
class BST {
  constructor() {
    this.root = null;
  }

  insert(value) {                       // O(h) time, O(h) stack (duplicates ignored)
    const go = (node) => {
      if (!node) return { value, left: null, right: null };
      if (value < node.value) node.left = go(node.left);
      else if (value > node.value) node.right = go(node.right);
      return node;
    };
    this.root = go(this.root);
  }

  contains(value) {                     // O(h) time, O(1) space (iterative)
    let node = this.root;
    while (node) {
      if (value === node.value) return true;
      node = value < node.value ? node.left : node.right;
    }
    return false;
  }

  delete(value) {                       // O(h) time, O(h) stack
    const go = (node, value) => {
      if (!node) return null;
      if (value < node.value) node.left = go(node.left, value);
      else if (value > node.value) node.right = go(node.right, value);
      else {
        if (!node.left) return node.right;    // 0 or 1 child
        if (!node.right) return node.left;
        // Two children: promote the in-order successor.
        let successor = node.right;
        while (successor.left) successor = successor.left;
        node.value = successor.value;
        node.right = go(node.right, successor.value);
      }
      return node;
    };
    this.root = go(this.root, value);
  }

  *inOrder() {                          // sorted iteration: O(n) time, O(h) stack
    const stack = [];
    let node = this.root;
    while (stack.length || node) {
      while (node) {
        stack.push(node);
        node = node.left;
      }
      node = stack.pop();
      yield node.value;
      node = node.right;
    }
  }
}

const tree = new BST();
for (const v of [8, 3, 10, 1, 6, 14, 4, 7, 13]) tree.insert(v);
console.log([...tree.inOrder()]);       // [1,3,4,6,7,8,10,13,14]

// Time Complexity: O(h) insert/contains/delete, O(n) inOrder - insert, contains, and delete traverse at most one root-to-leaf path of height h (O(log n) balanced, O(n) skewed), while inOrder yields all n nodes in O(n).
// Space Complexity: O(h) auxiliary (O(1) contains), O(n) total - The BST stores n node objects in O(n) space; recursive go() in insert/delete and the explicit stack in inOrder use O(h) space, while iterative contains uses O(1).
```

**Q2**

*Given a binary tree, decide whether it is a valid binary search tree.*

#### 1. Validate a BST in O(n)
The tempting answer — check that each node sits between its own two children — is **wrong**. The BST rule is not local: *every* value in the left subtree must be smaller, not just the immediate child. A tree like `[10, 5, 15, null, null, 6, 20]` passes the naive check but is invalid, because `6` sits in `10`'s right subtree while being smaller than `10`.

The fix is to carry the permitted range down as you descend. Each step narrows one side of the window, so a node is valid only if it falls inside the interval it inherited. Visiting every node once takes `O(n)` time and `O(h)` recursion stack space.


```python
def is_valid_bst(root):
    """O(n) time, O(h) stack. Every node must fit the range it inherits."""
    def check(node, low, high):
        if node is None:
            return True                 # an empty tree is trivially valid
        if not (low < node.value < high):
            return False                # violates a bound set by an ancestor
        # Going left tightens the upper bound; going right lifts the lower one.
        return (check(node.left, low, node.value)
                and check(node.right, node.value, high))

    return check(root, float("-inf"), float("inf"))

# The classic trap: this tree passes a naive parent-child check but is invalid,
# because 6 lives in 10's RIGHT subtree yet is smaller than 10.
#         10
#        /  \
#       5    15
#           /  \
#          6    20

# Time Complexity: O(n) - Recursive check() visits each of the n tree nodes at most once and performs O(1) lower/upper bound comparisons per node.
# Space Complexity: O(h) - The recursion call-stack depth of check() equals the tree height h (O(log n) when balanced, O(n) when skewed into a chain).
```

```javascript
function isValidBST(root) {             // O(n) time, O(h) stack
  const check = (node, low, high) => {
    if (!node) return true;             // empty tree is trivially valid
    if (!(low < node.value && node.value < high)) return false;
    // Going left tightens the upper bound; going right lifts the lower one.
    return check(node.left, low, node.value)
        && check(node.right, node.value, high);
  };
  return check(root, -Infinity, Infinity);
}

// Alternative: an in-order walk of a valid BST is strictly increasing, so you
// can traverse and check each value is greater than the previous one.

// Time Complexity: O(n) - Recursive check() traverses every node at most once, verifying low < node.value && node.value < high in O(1) time per node.
// Space Complexity: O(h) - Call-stack frames for check() grow up to the tree height h (O(log n) for a balanced BST, O(n) for a degenerate chain).
```

> **Warning**
>
> **The BST's fatal flaw:** insert `1, 2, 3, 4, 5` in order and every node becomes a right child. You now have a linked list wearing a tree costume, and every operation is `O(n)`. Sorted input is not rare — it is the *normal* case for timestamps, IDs and imported data. This is the entire reason for the next section.

**Q3**

*Return the `k`-th smallest value in a binary search tree.*

#### 1. Kth smallest element in a BST
Flattening the whole tree into a sorted list is `O(n)` time *and* `O(n)` memory. The BST property means an in-order walk already emits values in sorted order, so an explicit stack lets you stop the moment the `k`-th value pops out: `O(h + k)` time and `O(h)` stack space. If the question becomes "and now handle frequent updates", the follow-up answer is to augment each node with its subtree size.


```python
def kth_smallest(root, k):
    """O(h + k) time, O(h) space. Stops as soon as the answer is found."""
    stack, node = [], root
    while stack or node:
        while node:                     # dive to the smallest unvisited value
            stack.append(node)
            node = node.left
        node = stack.pop()
        k -= 1
        if k == 0:
            return node.value           # the k-th value in sorted order
        node = node.right               # in-order: left, self, right
    return None                         # the tree has fewer than k nodes

# Time Complexity: O(h + k) - Dives down the leftmost spine in O(h) pushes and pops k nodes in sorted order (exploring at most k right children) before returning early.
# Space Complexity: O(h) - The explicit stack list holds at most h ancestor nodes along the active root-to-leaf path (O(log n) balanced, O(n) skewed).
```

```javascript
function kthSmallest(root, k) {         // O(h + k) time, O(h) space
  const stack = [];
  let node = root;
  while (stack.length || node) {
    while (node) { stack.push(node); node = node.left; }   // dive left
    node = stack.pop();
    if (--k === 0) return node.value;   // the k-th value in sorted order
    node = node.right;
  }
  return null;                          // fewer than k nodes
}

// Time Complexity: O(h + k) - Pushes up to h left-spine nodes onto stack and performs k in-order pops and right-child transitions before terminating.
// Space Complexity: O(h) - The explicit stack array retains at most h nodes corresponding to the BST height (O(log n) balanced, O(n) worst-case skewed).
```

**Q4**

*Find the lowest common ancestor of two nodes in a *binary search tree*. How is this easier than the same question on a plain binary tree?*

#### 1. Lowest common ancestor of a BST
On a plain tree you must search both subtrees. In a BST the ordering tells you where to go without looking: if both values sit below the current node, walk left; if both sit above, walk right. The first node that lands *between* them is the split point, and therefore the answer. No recursion needed — `O(h)` time and `O(1)` space.


```python
def lca_bst(root, p, q):
    """O(h) time, O(1) space. The ordering replaces the search entirely."""
    node = root
    while node:
        if p.value < node.value and q.value < node.value:
            node = node.left            # both smaller - the answer is left
        elif p.value > node.value and q.value > node.value:
            node = node.right           # both larger - the answer is right
        else:
            return node                 # they split here (or one IS this node)
    return None

# Time Complexity: O(h) - The while loop descends one tree level per step by comparing p.value and q.value with node.value, taking at most h iterations (O(log n) balanced, O(n) skewed).
# Space Complexity: O(1) - Iterative descent updates a single local node pointer without recursion frames or auxiliary collections.
```

```javascript
function lcaBST(root, p, q) {           // O(h) time, O(1) space
  let node = root;
  while (node) {
    if (p.value < node.value && q.value < node.value) node = node.left;
    else if (p.value > node.value && q.value > node.value) node = node.right;
    else return node;                   // the split point is the LCA
  }
  return null;
}

// Time Complexity: O(h) - Walks a single path from root to the split ancestor in at most h comparisons of p.value and q.value against node.value.
// Space Complexity: O(1) - Maintains only the node cursor variable inside an iterative while loop with zero recursion or heap allocations.
```

<a id="31-balanced-trees-and-b-trees"></a>

## 31. Balanced Trees & B-Trees

- **All operations** `O(log n)` guaranteed
- **Space** `O(n)` storage (`O(log n)` auxiliary stack)
- **Mechanism** rotations or node splitting
- **Used by** language libraries, databases, filesystems

A self-balancing tree detects when it is getting lopsided and repairs itself. The repair operation for binary trees is the **rotation**: a constant-time pointer rearrangement that reduces height on one side while preserving the BST ordering.

*Diagram labels:* before — left heavy, height 3 · 5 · 3 · 1 · 4 · 8 · → · rotate right at 5 · after — balanced, height 2 · 3 · 1 · 5 · 4 · 8

*A rotation moves one node up and one down in `O(1)`. In-order traversal is unchanged (1, 3, 4, 5, 8 both before and after), so the BST property survives.*

<a id="the-families"></a>

### The families

1. **AVL tree** — keeps the heights of the two subtrees within 1 at every node. Strictly balanced, so lookups are the fastest of any BST, but it rotates more on writes. Good for read-heavy workloads.
2. **Red-black tree** — a looser invariant (no red node has a red child; every root-to-leaf path has the same number of black nodes) that guarantees height ≤ `2 log(n+1)`. Fewer rotations on writes. This is what Java's `TreeMap`, C++'s `std::map` and the Linux kernel scheduler use.
3. **Treap / skip list** — randomised structures that achieve `O(log n)` *expected* height with far simpler code. Redis sorted sets are skip lists.
4. **B-tree / B+ tree** — not binary. Each node holds many keys and has many children, so the tree is extremely shallow.

<a id="treeset-and-treemap"></a>

### TreeSet & TreeMap — the standard-library wrappers

You rarely build an AVL or red-black tree by hand. Every major language wraps one up for you:

1. **Java** — `TreeSet<T>` (sorted set of unique elements) and `TreeMap<K, V>` (sorted key-value map), both backed by a red-black tree.
2. **C++** — `std::set` / `std::map` (red-black tree). `std::multiset` / `std::multimap` allow duplicate keys.
3. **Python** — no built-in equivalent. Use the third-party `sortedcontainers` library (`SortedList`, `SortedDict`, `SortedSet`), which are backed by B-tree-like segmented lists and deliver `O(log n)` lookups and near-`O(log n)` (`O(√n)` theoretical chunk-shift) inserts and deletes.
4. **JavaScript** — no native sorted set/map. Use a manual BST, or libraries like `bintrees` or `functional-red-black-tree`.

**A `TreeSet`** is an ordered collection of unique elements. Under the hood it is simply a `TreeMap` where each element is stored as a key with a dummy placeholder value. Iterating always yields elements in sorted order.

**A `TreeMap`** is an ordered key-value map. It keeps all keys in sorted order (either natural ordering or by a custom comparator), so you can iterate from smallest to largest in `O(n)`.

#### When to use TreeSet / TreeMap over HashSet / HashMap

`HashMap` and `HashSet` give `O(1)` average lookups — use them when you only need "is `x` present?" or "what is the value for key `k`?". Reach for `TreeMap` / `TreeSet` when you need any of these `O(log n)` operations that hash tables **cannot** do:

1. **`floor(x)`** — largest element ≤ `x`.
2. **`ceiling(x)`** — smallest element ≥ `x`.
3. **`lower(x)`** — strictly greatest element < `x`.
4. **`higher(x)`** — strictly smallest element > `x`.
5. **`first()` / `last()`** — minimum and maximum.
6. **`subSet(from, to)`** — a live view of elements in a range.
7. **Sorted iteration** — iterate keys in order without a separate sort step.

> **Rule of thumb:** if the problem says "find the nearest", "next greater", "previous smaller", "range of values", or "k-th smallest in a stream" — think `TreeSet` / `TreeMap`.

**Q1**

*Given a stream of integers, support two operations: `add(val)` inserts a value, and `find_closest(target)` returns the element in the set nearest to `target` (break ties by returning the smaller one). Both operations must be `O(log n)`.*

#### 1. Nearest value using a sorted set
A `HashSet` cannot answer "nearest" without scanning all elements. A `TreeSet` answers both `add` and `find_closest` in `O(log n)` time using `O(n)` space via `floor` and `ceiling`: look one step below and one step above, then pick the closer one. (In Python, `SortedList` gives `O(log n)` `bisect_left` queries and `~O(log n)` practical / `O(√n)` chunked inserts; the standalone JavaScript demo below uses a flat sorted array for clarity, so `findClosest` is `O(log n)` while `splice` makes `add` `O(n)`.)


```python
from sortedcontainers import SortedList          # pip install sortedcontainers

class NearestFinder:
    """O(log n) find_closest and ~O(log n) add (O(sqrt(n)) chunk shift in SortedList; strict O(log n) in TreeSet), O(n) space."""
    def __init__(self):
        self.sl = SortedList()

    def add(self, val):
        self.sl.add(val)                          # ~O(log n) practical, O(sqrt(n)) chunk shift

    def find_closest(self, target):
        if not self.sl:
            return None
        idx = self.sl.bisect_left(target)         # O(log n) — position where target would go

        best = None
        # Check the element at idx (ceiling) and idx-1 (floor)
        for i in (idx, idx - 1):
            if 0 <= i < len(self.sl):
                cand = self.sl[i]
                if best is None or abs(cand - target) < abs(best - target) \
                        or (abs(cand - target) == abs(best - target) and cand < best):
                    best = cand
        return best


nf = NearestFinder()
for v in [4, 1, 9, 7, 3]:
    nf.add(v)

print(nf.find_closest(5))   # 4  — both 4 and 7 are candidates; 4 is closer
print(nf.find_closest(6))   # 7  — 7 is 1 away, 4 is 2 away
print(nf.find_closest(8))   # 9 vs 7 — both 1 away, pick smaller → 7

# Time Complexity: O(log n) find_closest, O(sqrt(n)) add (O(log n) in TreeSet) - find_closest runs SortedList.bisect_left in O(log n) and checks at most two neighbors (idx and idx - 1) in O(1); SortedList.add searches in O(log n) with O(sqrt(n)) chunk shift (strict O(log n) in a balanced BST).
# Space Complexity: O(n) - SortedList stores all n stream elements across its segmented sublists and positional index tree, with O(1) extra variables per query.
```

```javascript
// A minimal sorted-set simulation using a sorted array + binary search for clarity.
// In production, use a library like 'bintrees' for O(log n) insert.

class NearestFinder {
  constructor() { this.arr = []; }            // kept sorted

  add(val) {                                  // O(log n) search + O(n) shift (use BST lib for true O(log n))
    let lo = 0, hi = this.arr.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (this.arr[mid] < val) lo = mid + 1;
      else hi = mid;
    }
    if (this.arr[lo] !== val) this.arr.splice(lo, 0, val);
  }

  findClosest(target) {                       // O(log n)
    const a = this.arr, n = a.length;
    if (n === 0) return null;
    let lo = 0, hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (a[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    // lo is the ceiling index; lo-1 is the floor index
    let best = null;
    for (const i of [lo, lo - 1]) {
      if (i >= 0 && i < n) {
        const c = a[i];
        if (best === null
            || Math.abs(c - target) < Math.abs(best - target)
            || (Math.abs(c - target) === Math.abs(best - target) && c < best)) {
          best = c;
        }
      }
    }
    return best;
  }
}

const nf = new NearestFinder();
for (const v of [4, 1, 9, 7, 3]) nf.add(v);

console.log(nf.findClosest(5));   // 4
console.log(nf.findClosest(6));   // 7
console.log(nf.findClosest(8));   // 7  (tie-break: 7 < 9)

// Time Complexity: O(n) add, O(log n) findClosest - findClosest binary-searches this.arr in O(log n) and inspects two adjacent indices in O(1), while add binary-searches in O(log n) then shifts up to n elements via this.arr.splice in O(n).
// Space Complexity: O(n) - this.arr stores up to n unique sorted integers in O(n) space, while add and findClosest use O(1) scalar index variables.
```

<a id="why-databases-use-b-trees"></a>

### Why every database uses a B+ tree

On disk, the cost is not comparisons — it is **page reads**. A disk or SSD reads a 4–16 KB page at a time, and one random read costs roughly as much as a million in-memory comparisons. A binary tree over 10 million keys is ~23 levels deep, meaning up to 23 page reads per lookup. A B+ tree packs hundreds of keys into each page, so the branching factor is ~500 and the same 10 million keys fit in **three levels**. That is why `CREATE INDEX` builds a B+ tree and not an AVL tree.

```text
B+ tree, branching factor 4 (real ones are ~500)

                [ 20 | 50 ] internal nodes hold keys only
                / | \
                [ 5 | 12 ] [ 30 | 40 ] [ 60 | 80 ]
                / | \ ... ...
                leaves: [1,3,5] <-> [8,12] <-> [15,18] <-> [22,30] <-> ...
                ^ all values live in the leaves, linked left-to-right
                so a RANGE SCAN is one descent plus a linear walk
```

**Q2**

*How do AVL tree rotations maintain O(log n) height during insertions?*

#### 1. AVL insertion with rotations
Check the balance factor after standard BST insertion; perform single or double rotations (left or right) in `O(1)` time to restore balance whenever a subtree height difference exceeds one. Keeping the tree balanced guarantees `O(log n)` time and `O(log n)` recursion stack space per insertion (`O(n)` space for `n` nodes).


```python
class AVLNode:
    __slots__ = ("value", "left", "right", "height")

    def __init__(self, value):
        self.value = value
        self.left = self.right = None
        self.height = 1

def h(node):
    return node.height if node else 0

def update(node):
    node.height = 1 + max(h(node.left), h(node.right))

def balance_factor(node):
    """> 1 means left heavy, < -1 means right heavy."""
    return h(node.left) - h(node.right) if node else 0

def rotate_right(y):
    """    y            x
          / \\          / \\
         x   C   ->    A   y      O(1) pointer surgery, order preserved.
        / \\              / \\
       A   B            B   C
    """
    x = y.left
    y.left = x.right
    x.right = y
    update(y)
    update(x)
    return x                # x is the new subtree root

def rotate_left(x):
    y = x.right
    x.right = y.left
    y.left = x
    update(x)
    update(y)
    return y

def avl_insert(node, value):
    """Ordinary BST insert, then rebalance on the way back up. O(log n) time and stack."""
    if node is None:
        return AVLNode(value)
    if value < node.value:
        node.left = avl_insert(node.left, value)
    elif value > node.value:
        node.right = avl_insert(node.right, value)
    else:
        return node

    update(node)
    bf = balance_factor(node)

    if bf > 1 and value < node.left.value:      # left-left
        return rotate_right(node)
    if bf < -1 and value > node.right.value:    # right-right
        return rotate_left(node)
    if bf > 1:                                  # left-right
        node.left = rotate_left(node.left)
        return rotate_right(node)
    if bf < -1:                                 # right-left
        node.right = rotate_right(node.right)
        return rotate_left(node)
    return node

root = None
for v in [10, 20, 30, 40, 50]:      # sorted input that would ruin a plain BST
    root = avl_insert(root, v)
print(root.value, root.height)      # 20 3  - height 3 instead of 5

# Time Complexity: O(log n) per insert (O(1) per rotation) - avl_insert descends the height-balanced tree in O(log n) levels and rebalances on unwind with O(1) height updates and at most two O(1) pointer rotations.
# Space Complexity: O(log n) auxiliary (O(n) tree) - AVL balance bounds avl_insert recursion call-stack depth to O(log n) auxiliary frames, while n inserted AVLNode objects occupy O(n) total memory.
```

```javascript
const h = (node) => (node ? node.height : 0);
const update = (node) => { node.height = 1 + Math.max(h(node.left), h(node.right)); };
const balanceFactor = (node) => (node ? h(node.left) - h(node.right) : 0);

function rotateRight(y) {               // O(1), preserves in-order sequence
  const x = y.left;
  y.left = x.right;
  x.right = y;
  update(y);
  update(x);
  return x;                             // new subtree root
}

function rotateLeft(x) {
  const y = x.right;
  x.right = y.left;
  y.left = x;
  update(x);
  update(y);
  return y;
}

function avlInsert(node, value) {       // O(log n) time & stack: BST insert + rebalance
  if (!node) return { value, left: null, right: null, height: 1 };
  if (value < node.value) node.left = avlInsert(node.left, value);
  else if (value > node.value) node.right = avlInsert(node.right, value);
  else return node;

  update(node);
  const bf = balanceFactor(node);

  if (bf > 1 && value < node.left.value) return rotateRight(node);   // LL
  if (bf < -1 && value > node.right.value) return rotateLeft(node);  // RR
  if (bf > 1) {                                                      // LR
    node.left = rotateLeft(node.left);
    return rotateRight(node);
  }
  if (bf < -1) {                                                     // RL
    node.right = rotateRight(node.right);
    return rotateLeft(node);
  }
  return node;
}

let root = null;
for (const v of [10, 20, 30, 40, 50]) root = avlInsert(root, v);
console.log(root.value, root.height);   // 20 3

// Time Complexity: O(log n) per insert (O(1) per rotation) - avlInsert recurses down O(log n) balanced levels and restores the height invariant on unwind using O(1) height updates and at most two O(1) rotations.
// Space Complexity: O(log n) auxiliary (O(n) tree) - Each avlInsert call uses O(log n) recursion stack frames bounded by the AVL tree height, and storing n nodes uses O(n) total space.
```

**Q3**

*Convert a sorted array into a height-balanced binary search tree.*

#### 1. Sorted array to a balanced BST
Inserting the sorted values one by one is exactly the disaster described above — you get a right-leaning chain of height `n`. Balance has to be built in from the start.

Since the array is already sorted, its **middle element** is the median, so making it the root splits the remaining values evenly in two. Recurse on each half and the halving guarantees a height of `⌈log n⌉` — no rotations required, because you never create the imbalance in the first place. Touching each index once via `[lo, hi]` bounds takes `O(n)` time and `O(log n)` auxiliary recursion stack space (`O(n)` including the constructed tree).


```python
def sorted_array_to_bst(nums):
    """O(n) time, O(log n) stack. Height is guaranteed to be ceil(log n)."""
    def build(lo, hi):
        if lo > hi:
            return None
        mid = lo + (hi - lo) // 2       # median -> splits the rest evenly
        node = TreeNode(nums[mid])
        node.left = build(lo, mid - 1)
        node.right = build(mid + 1, hi)
        return node

    return build(0, len(nums) - 1)

tree = sorted_array_to_bst([1, 2, 3, 4, 5, 6, 7])
print(tree.value)       # 4 - the median becomes the root
# Naive sequential insertion of the same data gives a chain of height 7;
# this gives height 3.

# Time Complexity: O(n) - Recursive build(lo, hi) visits each index of nums exactly once using O(1) midpoint arithmetic without array slicing, creating n TreeNode objects.
# Space Complexity: O(log n) auxiliary (O(n) including output tree) - Halving the [lo, hi] index interval bounds recursion depth to O(log n) stack frames, while the constructed BST allocates n TreeNode instances in O(n) output space.
```

```javascript
function sortedArrayToBST(nums) {   // O(n) time, O(log n) stack
  const build = (lo, hi) => {
    if (lo > hi) return null;
    const mid = lo + ((hi - lo) >> 1);   // median splits the rest evenly
    return {
      value: nums[mid],
      left: build(lo, mid - 1),
      right: build(mid + 1, hi),
    };
  };
  return build(0, nums.length - 1);
}

const tree = sortedArrayToBST([1, 2, 3, 4, 5, 6, 7]);
console.log(tree.value);            // 4 - the median becomes the root

// Time Complexity: O(n) - build(lo, hi) splits the index range at mid without copying subarrays, allocating one tree node per array element across n recursive calls.
// Space Complexity: O(log n) auxiliary (O(n) including output tree) - Balanced midpoint recursion uses O(log n) call-stack frames of auxiliary memory, while the returned BST holds n node objects in O(n) output space.
```

**Q4**

*Convert a balanced binary search tree into a sorted, circular doubly linked list **in place** — reuse `left` as `previous` and `right` as `next`, allocating no new nodes.*

#### 1. BST to sorted circular doubly linked list
This is the question that checks whether you really understand in-order traversal. Walking the tree in order visits the values in exactly the sequence the list needs, so all that is left is to stitch each visited node to the previously visited one. Keep a `previous` pointer across the recursion, then close the ring between head and tail at the end: `O(n)` time, `O(h)` stack, zero allocations.


```python
def tree_to_doubly_list(root):
    """O(n) time, O(h) stack, no new nodes. left = prev, right = next."""
    if root is None:
        return None

    head = previous = None

    def visit(node):
        nonlocal head, previous
        if node is None:
            return
        visit(node.left)                # everything smaller is already linked

        if previous is None:
            head = node                 # the smallest value becomes the head
        else:
            previous.right = node       # stitch the two neighbours together
            node.left = previous
        previous = node

        visit(node.right)

    visit(root)
    head.left, previous.right = previous, head   # close the ring
    return head

# Time Complexity: O(n) - In-order DFS visit() visits each of the n nodes once, rewiring previous.right and node.left in O(1) per node and closing the circular ring in O(1).
# Space Complexity: O(h) - Reuses existing tree nodes in place with O(1) nonlocal pointers (head, previous) and O(h) recursion stack frames (O(log n) for a balanced BST, O(n) if skewed).
```

```javascript
function treeToDoublyList(root) {       // O(n) time, O(h) stack, no allocation
  if (!root) return null;

  let head = null, previous = null;

  const visit = (node) => {
    if (!node) return;
    visit(node.left);                   // everything smaller is linked already

    if (!previous) head = node;         // the smallest value is the head
    else { previous.right = node; node.left = previous; }
    previous = node;

    visit(node.right);
  };

  visit(root);
  head.left = previous;                 // close the ring
  previous.right = head;
  return head;
}

// Time Complexity: O(n) - Recursive in-order visit() processes every node once in O(1) pointer updates and links head and previous into a circular list in O(1).
// Space Complexity: O(h) - Allocates zero new list nodes by repurposing left/right pointers in place, using O(h) call-stack frames for visit() (O(log n) when balanced, O(n) worst case).
```

<a id="32-heaps-and-priority-queues"></a>

## 32. Heaps & Priority Queues

- **Peek min/max** `O(1)`
- **Push / pop** `O(log n)`
- **Build from array** `O(n)`
- **Space** `O(1)` extra — it lives in the array

A heap answers exactly one question fast: *what is the smallest (or largest) item right now?* It does not keep the rest sorted, and that deliberate weakness is why it is cheaper than a balanced tree. A **priority queue** is the abstract idea; a **binary heap** is the usual implementation.

The elegant part is that a heap needs no pointers at all. Store the complete binary tree level by level in an array and the relationships become arithmetic: for index `i`, children are at `2i+1` and `2i+2`, and the parent is at `(i−1)//2`.

> **Interactive animation:** `heap` — rendered by the page script in the HTML version.

**Q1**

*How do binary heap operations (heapify, push, and pop) maintain heap order?*

#### 1. Using and building a heap
Map a complete binary tree into a flat array using index arithmetic `2i+1` and `2i+2`, restoring heap invariants via sift-up and sift-down in `O(log n)` time (`O(1)` peek, `O(n)` bottom-up heapify in `O(1)` auxiliary space, and `O(n)` storage for `n` items).


```python
import heapq

# heapq turns any list into a MIN-heap in place.
nums = [5, 1, 8, 3, 9, 2]
heapq.heapify(nums)             # O(n), not O(n log n)
heapq.heappush(nums, 0)         # O(log n)
smallest = heapq.heappop(nums)  # O(log n) -> 0
peek = nums[0]                  # O(1)

# Top-k without sorting everything: O(n log k) time, O(k) space.
def top_k(nums, k):
    heap = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)     # evict the smallest; keep the k largest
    return sorted(heap, reverse=True)

# For a MAX-heap, negate the values (heapq has no max variant).
def max_heap_demo(values):
    heap = [-v for v in values]
    heapq.heapify(heap)
    return -heapq.heappop(heap)     # largest

# Priority queues: push (priority, tiebreaker, payload) tuples so that
# equal priorities never try to compare the payloads.
import itertools
counter = itertools.count()
tasks = []
heapq.heappush(tasks, (2, next(counter), "write tests"))
heapq.heappush(tasks, (1, next(counter), "fix outage"))
print(heapq.heappop(tasks)[2])      # 'fix outage'

print(top_k([7, 2, 9, 4, 1, 8], 3)) # [9, 8, 7]
print(heapq.nlargest(3, [7, 2, 9])) # [9, 7, 2] - built in

# Time Complexity: O(1) peek, O(log n) push/pop, O(n) heapify/max_heap_demo, O(n log k) top_k - nums[0] peeks in O(1), heappush/heappop sift in O(log n), bottom-up heapify and max_heap_demo run in O(n), and top_k/nlargest maintain a size-k heap plus O(k log k) sort in O(n log k).
# Space Complexity: O(1) auxiliary heapify/push/pop, O(k) top_k, O(n) max_heap_demo - heapify, heappush, and heappop mutate the list in place with O(1) extra space; top_k holds at most k + 1 elements in O(k) space; max_heap_demo builds a negated list of size n in O(n) space.
```

```javascript
// JavaScript has no heap, so here is a complete one. Pass a comparator to
// get a max-heap or to order objects by any field.
class Heap {
  constructor(compare = (a, b) => a - b, items = []) {
    this.compare = compare;
    this.data = items;
    // Heapify bottom-up: O(n), not O(n log n).
    for (let i = (this.data.length >> 1) - 1; i >= 0; i--) this.#siftDown(i);
  }

  get size() {
    return this.data.length;
  }

  peek() {
    return this.data[0];              // O(1)
  }

  push(value) {                       // O(log n)
    this.data.push(value);
    this.#siftUp(this.data.length - 1);
  }

  pop() {                             // O(log n)
    if (this.data.length === 0) return undefined;
    const top = this.data[0];
    const last = this.data.pop();
    if (this.data.length) {
      this.data[0] = last;
      this.#siftDown(0);
    }
    return top;
  }

  #siftUp(i) {
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(this.data[i], this.data[parent]) >= 0) break;
      [this.data[i], this.data[parent]] = [this.data[parent], this.data[i]];
      i = parent;
    }
  }

  #siftDown(i) {
    const n = this.data.length;
    while (true) {
      let best = i;
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      if (l < n && this.compare(this.data[l], this.data[best]) < 0) best = l;
      if (r < n && this.compare(this.data[r], this.data[best]) < 0) best = r;
      if (best === i) return;
      [this.data[i], this.data[best]] = [this.data[best], this.data[i]];
      i = best;
    }
  }
}

const minHeap = new Heap();
[5, 1, 8, 3].forEach((x) => minHeap.push(x));
console.log(minHeap.pop());                     // 1

const maxHeap = new Heap((a, b) => b - a);
const tasks = new Heap((a, b) => a.priority - b.priority);
tasks.push({ priority: 2, name: "write tests" });
tasks.push({ priority: 1, name: "fix outage" });
console.log(tasks.pop().name);                  // 'fix outage'

function topK(nums, k) {                        // O(n log k)
  const heap = new Heap();
  for (const x of nums) {
    heap.push(x);
    if (heap.size > k) heap.pop();              // drop the smallest
  }
  return heap.data.sort((a, b) => b - a);
}

console.log(topK([7, 2, 9, 4, 1, 8], 3));       // [9, 8, 7]

// Time Complexity: O(1) peek, O(log n) push/pop, O(n) constructor heapify, O(n log k) topK - Constructor bottom-up #siftDown builds the heap in O(n), peek is O(1), push/pop sift along O(log n) height, and topK filters n items through a size-k heap plus O(k log k) sort in O(n log k).
// Space Complexity: O(n) heap storage (O(1) auxiliary build/push/pop), O(k) topK - Heap stores elements in this.data with O(1) extra variables for iterative #siftUp/#siftDown, while topK allocates a Heap holding at most k + 1 elements in O(k) space.
```

<a id="why-build-is-linear"></a>

### Why building a heap is `O(n)`, not `O(n log n)`

Sifting down from the bottom up, half the nodes are leaves and need zero work, a quarter need at most one swap, an eighth need two, and so on. The total is `n × Σ(k / 2^k) = 2n = O(n)`. Pushing elements one at a time instead gives `O(n log n)`, so always `heapify` an existing array rather than looping over pushes.

**Q2**

*Merge `k` sorted linked lists into one sorted list.*

#### 1. Merge k sorted lists in O(N log k)
Concatenating everything and sorting is `O(N log N)` over all `N` elements and throws away the fact that each list is *already* sorted. The smallest unused value can only ever be at the head of one of the `k` lists — so you only ever need the minimum of `k` candidates, which is exactly what a heap gives you.

Hold one entry per list in a min-heap. Pop the smallest, append it, then push that list's next node. The heap never exceeds `k` items, giving `O(N log k)` time and `O(k)` auxiliary space (since list nodes are relinked in place) — a real improvement when `k` is much smaller than `N`.


```python
import heapq

def merge_k_lists(lists):
    """lists = [head, head, ...]. O(N log k) time, O(k) space."""
    heap = []
    # Seed with the head of each list. The counter breaks ties so Python
    # never tries to compare two Node objects.
    for i, head in enumerate(lists):
        if head:
            heapq.heappush(heap, (head.value, i, head))

    dummy = Node(None)          # dummy head removes the "is it first?" case
    tail = dummy

    while heap:
        _, i, node = heapq.heappop(heap)    # smallest head across all lists
        tail.next = node
        tail = node
        if node.next:                       # refill from the same list
            heapq.heappush(heap, (node.next.value, i, node.next))

    return dummy.next

# Three sorted lists -> one sorted list, touching each node once.

# Time Complexity: O(N log k) - Seeds up to k list heads and performs one O(log k) heappop and at most one O(log k) heappush for each of the N total nodes across all k lists.
# Space Complexity: O(k) - The min-heap stores at most one (value, index, node) tuple per non-empty list (at most k tuples), while nodes are relinked in place via dummy and tail.
```

```javascript
// Uses the Heap class from earlier in this section.
function mergeKLists(lists) {           // O(N log k) time, O(k) space
  const heap = new Heap((a, b) => a.value - b.value);
  for (const head of lists) if (head) heap.push(head);

  const dummy = { value: null, next: null };   // removes the "first?" case
  let tail = dummy;

  while (heap.size) {
    const node = heap.pop();            // smallest head across all lists
    tail.next = node;
    tail = node;
    if (node.next) heap.push(node.next);       // refill from the same list
  }

  tail.next = null;
  return dummy.next;
}

// Time Complexity: O(N log k) - Pushes up to k initial list heads and executes one pop and at most one push on a Heap of size at most k for each of the N total nodes.
// Space Complexity: O(k) - The Heap holds at most k list head references simultaneously, and the merged list reuses existing node objects in place with O(1) extra pointers.
```

> **Interview**
>
> **Recognition signal:** "top `k`", "`k`-th largest", "median of a stream", "merge `k` sorted lists", "schedule by priority", or Dijkstra/Prim. Note that for top-`k` largest you keep a *min*-heap of size `k` — the counterintuitive direction is the whole trick.

**Q3**

*Numbers arrive one at a time. After each arrival you may be asked for the median of everything seen so far. Design a structure that keeps both operations fast.*

#### 1. Find median from a data stream
Re-sorting on every query is `O(n log n)` per call. Split the data at the median instead: a **max-heap** for the lower half and a **min-heap** for the upper half. The two roots straddle the middle, so the median is either one root or the average of both. Keep the sizes within one of each other and insertion is `O(log n)`, the median query is `O(1)`, and the two heaps use `O(n)` total space across `n` stream elements.


```python
import heapq

class MedianFinder:
    """add: O(log n). median: O(1). Two heaps meeting at the middle."""

    def __init__(self):
        self._low = []                  # max-heap (negated) - the smaller half
        self._high = []                 # min-heap - the larger half

    def add(self, x):
        heapq.heappush(self._low, -x)                       # always land in low
        heapq.heappush(self._high, -heapq.heappop(self._low))   # pass the max up
        if len(self._high) > len(self._low):                # rebalance
            heapq.heappush(self._low, -heapq.heappop(self._high))

    def median(self):
        if len(self._low) > len(self._high):
            return -self._low[0]        # odd count - low holds the extra value
        return (-self._low[0] + self._high[0]) / 2

mf = MedianFinder()
for v in (5, 15, 1, 3):
    mf.add(v)
print(mf.median())                      # 4.0  -> sorted: [1, 3, 5, 15]

# Time Complexity: O(log n) add, O(1) median - add performs two or three heappush/heappop calls across _low and _high in O(log n), while median reads the root elements _low[0] and _high[0] in O(1).
# Space Complexity: O(n) - The _low max-heap and _high min-heap partition and store all n numbers inserted from the stream so far.
```

```javascript
// JavaScript has no built-in heap; this uses the MinHeap from earlier in the
// section, with the low half negated so a min-heap behaves like a max-heap.
class MedianFinder {                    // add: O(log n), median: O(1)
  constructor() {
    this.low = new MinHeap();           // negated -> acts as a max-heap
    this.high = new MinHeap();
  }

  add(x) {
    this.low.push(-x);                            // always land in low
    this.high.push(-this.low.pop());              // pass its max up to high
    if (this.high.size() > this.low.size()) {     // rebalance
      this.low.push(-this.high.pop());
    }
  }

  median() {
    if (this.low.size() > this.high.size()) return -this.low.peek();
    return (-this.low.peek() + this.high.peek()) / 2;
  }
}

// Time Complexity: O(log n) add, O(1) median - add executes at most three O(log n) push/pop rebalancing steps between this.low and this.high, and median inspects low.peek() and high.peek() in O(1).
// Space Complexity: O(n) - The two MinHeap instances (low and high) together retain all n elements added from the data stream.
```

**Q4**

*Given points on a plane, return the `k` closest to the origin.*

#### 1. K closest points to origin
Sorting everything is `O(n log n)` when only `k` results are wanted. Keep a **max-heap of size k**: push each point and evict the worst whenever the heap overflows, so it always holds the best `k` seen so far. That is `O(n log k)` time and `O(k)` memory — and it works on a stream, where sorting cannot. Comparing squared distances avoids a pointless square root.


```python
import heapq

def k_closest(points, k):
    """O(n log k) time, O(k) space. Squared distance - no sqrt needed."""
    heap = []                                   # max-heap of the best k so far
    for x, y in points:
        heapq.heappush(heap, (-(x * x + y * y), x, y))   # negate for a max-heap
        if len(heap) > k:
            heapq.heappop(heap)                 # drop the current worst
    return [[x, y] for _, x, y in heap]

print(k_closest([[1, 3], [-2, 2], [5, 8], [0, 1]], 2))   # [[-2, 2], [0, 1]]

# Time Complexity: O(n log k) - Loops through all n points, pushing each negated squared-distance tuple and popping whenever len(heap) > k in O(log k) time per point, plus O(k) output comprehension.
# Space Complexity: O(k) - The max-heap holds at most k + 1 point tuples in O(k) auxiliary memory (and returns a list of k [x, y] coordinate pairs).
```

```javascript
function kClosest(points, k) {          // O(n log k) time, O(k) space
  const heap = new MinHeap();           // stores [-distance, x, y]
  for (const [x, y] of points) {
    heap.push([-(x * x + y * y), x, y]);   // negate so the worst sits on top
    if (heap.size() > k) heap.pop();       // drop the current worst
  }
  return heap.toArray().map(([, x, y]) => [x, y]);
}

// Sorting is O(n log n) and needs the whole array up front; the size-k heap
// works on a stream and never holds more than k points.

// Time Complexity: O(n log k) - Iterates over n points with O(log k) push/pop operations on a MinHeap capped at k + 1 entries, followed by an O(k) map over the surviving k triples.
// Space Complexity: O(k) - The heap stores at most k + 1 [-distance, x, y] arrays at any step in O(k) auxiliary space, plus O(k) for the mapped return array.
```

<a id="33-tries"></a>

## 33. Tries

- **Insert / search** `O(L)` — length of the key
- **Prefix query** `O(L)`
- **Space** `O(T)` with hash-map children (or `O(T × Σ)` with fixed alphabet arrays), for `T` total inserted characters

A trie (from re*trie*val, usually pronounced "try") stores strings along the edges of a tree. Everything below a node shares that node's prefix, which makes the operations a hash map cannot do — autocomplete, prefix counting, longest common prefix — trivially cheap.

The headline property is that lookup time depends on the **length of the key**, not on how many keys are stored. A trie holding ten words and a trie holding ten million answer `startsWith("app")` in the same three steps.

> **Interactive animation:** `trie` — rendered by the page script in the HTML version.

**Q1**

*How does a trie perform prefix matching and autocomplete in O(L) time?*

#### 1. A trie with autocomplete
Store characters along tree edges where descendant nodes share common prefix paths, enabling `O(L)` word `insert`/`search`, `O(P)` `starts_with`/`count_prefix` in `O(1)` extra space, and subtree DFS for `autocomplete` (`O(T)` total space for `T` stored characters).


```python
class Trie:
    def __init__(self):
        self.children = {}      # character -> Trie
        self.is_word = False
        self.count = 0          # how many words pass through this node

    def insert(self, word):
        """O(len(word))."""
        node = self
        for ch in word:
            node = node.children.setdefault(ch, Trie())
            node.count += 1
        node.is_word = True

    def _walk(self, prefix):
        """Follow a prefix; return the node it ends at, or None."""
        node = self
        for ch in prefix:
            node = node.children.get(ch)
            if node is None:
                return None
        return node

    def search(self, word):
        node = self._walk(word)
        return node is not None and node.is_word

    def starts_with(self, prefix):
        return self._walk(prefix) is not None

    def count_prefix(self, prefix):
        """How many stored words begin with this prefix. O(len(prefix))."""
        node = self._walk(prefix)
        return node.count if node else 0

    def autocomplete(self, prefix, limit=10):
        """Every word under the prefix, via DFS from that node."""
        node = self._walk(prefix)
        if node is None:
            return []
        out = []

        def dfs(node, path):
            if len(out) >= limit:
                return
            if node.is_word:
                out.append(prefix + path)
            for ch, child in sorted(node.children.items()):
                dfs(child, path + ch)

        dfs(node, "")
        return out

trie = Trie()
for w in ["car", "card", "care", "cat", "dog"]:
    trie.insert(w)

print(trie.search("car"))            # True
print(trie.search("ca"))             # False - a prefix is not a word
print(trie.starts_with("ca"))        # True
print(trie.count_prefix("car"))      # 3
print(trie.autocomplete("car"))      # ['car', 'card', 'care']

# Time Complexity: O(L) insert/search, O(P) starts_with/count_prefix, O(P + M * L) autocomplete - insert and search step through L = len(word) dict lookups; starts_with and count_prefix walk P = len(prefix) nodes; autocomplete walks P nodes then DFS-visits M subtree nodes (up to limit matches), sorting children and copying path + ch up to length L.
# Space Complexity: O(T) trie storage; O(1) search/prefix, O(L^2 + limit * L) autocomplete - Storing words totaling T characters allocates at most T Trie nodes; _walk queries use O(1) extra space, while autocomplete uses O(L) DFS frames holding path strings plus up to limit output strings.
```

```javascript
class Trie {
  constructor() {
    this.children = new Map();        // character -> Trie
    this.isWord = false;
    this.count = 0;                   // words passing through this node
  }

  insert(word) {                      // O(word.length)
    let node = this;
    for (const ch of word) {
      if (!node.children.has(ch)) node.children.set(ch, new Trie());
      node = node.children.get(ch);
      node.count++;
    }
    node.isWord = true;
  }

  #walk(prefix) {
    let node = this;
    for (const ch of prefix) {
      node = node.children.get(ch);
      if (!node) return null;
    }
    return node;
  }

  search(word) {
    const node = this.#walk(word);
    return Boolean(node?.isWord);
  }

  startsWith(prefix) {
    return this.#walk(prefix) !== null;
  }

  countPrefix(prefix) {               // O(prefix.length)
    return this.#walk(prefix)?.count ?? 0;
  }

  autocomplete(prefix, limit = 10) {
    const start = this.#walk(prefix);
    if (!start) return [];
    const out = [];
    const dfs = (node, path) => {
      if (out.length >= limit) return;
      if (node.isWord) out.push(prefix + path);
      for (const ch of [...node.children.keys()].sort()) {
        dfs(node.children.get(ch), path + ch);
      }
    };
    dfs(start, "");
    return out;
  }
}

const trie = new Trie();
for (const w of ["car", "card", "care", "cat", "dog"]) trie.insert(w);

console.log(trie.search("car"));        // true
console.log(trie.search("ca"));         // false
console.log(trie.startsWith("ca"));     // true
console.log(trie.countPrefix("car"));   // 3
console.log(trie.autocomplete("car"));  // ['car','card','care']

// Time Complexity: O(L) insert/search, O(P) startsWith/countPrefix, O(P + M * L) autocomplete - insert and search perform L = word.length Map lookups; startsWith and countPrefix traverse P = prefix.length nodes; autocomplete walks P nodes then visits M subtree nodes (capped at limit matches), sorting keys and concatenating path + ch up to length L.
// Space Complexity: O(T) trie storage; O(1) search/prefix, O(L^2 + limit * L) autocomplete - The trie allocates up to T nodes and Map entries across T total inserted characters; #walk uses O(1) extra memory, while autocomplete uses O(L) call-stack frames with path strings and up to limit results.
```

> **Tip**
>
> Tries trade memory for speed aggressively. If space matters, a **radix tree** (compressed trie) collapses every chain of single-child nodes into one edge holding a whole substring — this is what IP routing tables and Git's object store use.

**Q2**

*Given a dictionary of roots and a sentence, replace every word that has a root as its prefix with the *shortest* such root. For roots `["cat", "bat", "rat"]` and the sentence `"the cattle was rattled by the battery"`, the answer is `"the cat was rat by the bat"`.*

#### 1. Replace words with their roots
Checking every word against every root is `O(words × roots × length)`. A trie collapses that: walk the word's characters down the trie and stop at the first node flagged as end-of-word. Because you stop at the first flag, you automatically get the shortest root — no comparison needed. Building the trie over `R` root characters and scanning a sentence of length `S` runs in `O(R + S)` time and `O(R + S)` space.


```python
def replace_words(roots, sentence):
    """O(total characters). Uses the Trie class from above."""
    trie = Trie()
    for root in roots:
        trie.insert(root)

    def shortest_root(word):
        node = trie
        for i, ch in enumerate(word):
            node = node.children.get(ch)
            if node is None:
                return word             # no root is a prefix of this word
            if node.is_word:
                return word[:i + 1]     # first flag hit = SHORTEST root
        return word

    return " ".join(shortest_root(w) for w in sentence.split())

print(replace_words(["cat", "bat", "rat"],
                    "the cattle was rattled by the battery"))
# 'the cat was rat by the bat'

# Time Complexity: O(R + S) - Inserts R total root characters into the Trie in O(R), then walks each word of the length-S sentence down the trie once (stopping at the first is_word node) in O(S).
# Space Complexity: O(R + S) - The Trie allocates at most O(R) nodes for all root characters, while sentence.split() and the joined output string use O(S) space.
```

```javascript
function replaceWords(roots, sentence) {    // O(total characters)
  const trie = new Trie();
  for (const root of roots) trie.insert(root);

  const shortestRoot = (word) => {
    let node = trie;
    for (let i = 0; i < word.length; i++) {
      node = node.children.get(word[i]);
      if (!node) return word;               // no root prefixes this word
      if (node.isWord) return word.slice(0, i + 1);   // first flag = shortest
    }
    return word;
  };

  return sentence.split(" ").map(shortestRoot).join(" ");
}

console.log(replaceWords(["cat", "bat", "rat"],
                         "the cattle was rattled by the battery"));
// 'the cat was rat by the bat'

// Time Complexity: O(R + S) - Populates the Trie with R total root characters in O(R) and scans up to S characters across sentence.split(' ') words, slicing at the first matching isWord flag.
// Space Complexity: O(R + S) - Stores up to R Trie nodes for the root dictionary plus O(S) memory for the split word arrays and joined return string.
```

**Q3**

*Design a dictionary supporting `add_word` and `search`, where a search string may contain `.` as a wildcard matching any single character.*

#### 1. Design add and search words
Adding is an ordinary trie insert. The wildcard is what makes it interesting: at a `.` the walk is no longer a single path, so the search has to branch into *every* child and succeed if any branch does — a depth-first search over the trie. A concrete word costs `O(L)`; a query that is all wildcards degrades to `O(min(T, 26^L))` (bounded by `T` total trie nodes), using `O(L)` recursion stack space and `O(T)` trie storage — worth stating out loud.


```python
class WordDictionary:
    """add: O(L). search: O(L) with no wildcards, branching at each '.'."""

    def __init__(self):
        self._children = {}
        self._is_word = False

    def add_word(self, word):
        node = self
        for ch in word:
            node = node._children.setdefault(ch, WordDictionary())
        node._is_word = True

    def search(self, pattern, index=0):
        if index == len(pattern):
            return self._is_word        # only a complete word counts
        ch = pattern[index]
        if ch == ".":                   # wildcard: try every child
            return any(child.search(pattern, index + 1)
                       for child in self._children.values())
        child = self._children.get(ch)
        return child is not None and child.search(pattern, index + 1)

d = WordDictionary()
for w in ("bad", "dad", "mad"):
    d.add_word(w)
print(d.search("pad"), d.search("bad"), d.search(".ad"), d.search("b.."))
# False True True True

# Time Complexity: O(L) add_word; O(L) exact search, O(min(T, 26^L)) wildcard search - add_word and wildcard-free search follow a single path of length L; each '.' branches over all _children values, exploring up to O(26^L) paths bounded by T total trie nodes.
# Space Complexity: O(L) auxiliary search stack (O(T) trie storage) - Recursive search advances an integer index without string slicing, using at most O(L) call-stack frames, while the trie stores T total inserted characters in O(T) nodes.
```

```javascript
class WordDictionary {                  // add: O(L); '.' branches the search
  constructor() {
    this.children = new Map();
    this.isWord = false;
  }

  addWord(word) {
    let node = this;
    for (const ch of word) {
      if (!node.children.has(ch)) node.children.set(ch, new WordDictionary());
      node = node.children.get(ch);
    }
    node.isWord = true;
  }

  search(pattern, index = 0) {
    if (index === pattern.length) return this.isWord;
    const ch = pattern[index];
    if (ch === ".") {                   // wildcard: any child may match
      for (const child of this.children.values()) {
        if (child.search(pattern, index + 1)) return true;
      }
      return false;
    }
    const child = this.children.get(ch);
    return child ? child.search(pattern, index + 1) : false;
  }
}

const d = new WordDictionary();
["bad", "dad", "mad"].forEach((w) => d.addWord(w));
console.log(d.search("pad"), d.search("bad"), d.search(".ad"), d.search("b.."));
// false true true true

// Time Complexity: O(L) addWord; O(L) exact search, O(min(T, 26^L)) wildcard search - addWord and concrete search perform L Map lookups in O(L), whereas '.' wildcards branch across children.values() up to O(26^L) paths (bounded by T total trie nodes).
// Space Complexity: O(L) auxiliary search stack (O(T) trie storage) - search recurses to depth L = pattern.length using an integer index (O(L) stack frames), while all inserted words of total length T occupy at most O(T) Trie nodes.
```

<a id="trieset-and-triemap"></a>

### TrieSet & TrieMap — using a trie as a collection

A basic trie already answers "is this word present?" — that is a **set**. Attach a value to each end-of-word node and the same structure becomes a **map**. These specialised collections are called **TrieSet** and **TrieMap**.

1. **TrieSet** — a set of strings backed by a trie. Supports `add`, `contains`, and `remove` in `O(L)` (key length), plus prefix queries that `HashSet` and `TreeSet` cannot do efficiently.
2. **TrieMap** — a map from string keys to arbitrary values. Each end-of-word node stores the associated value. Supports `put`, `get`, `delete` in `O(L)`, plus `keysWithPrefix(prefix)` and `longestPrefixOf(query)`.

#### Language support

1. **Scala** — ships `scala.collection.concurrent.TrieMap`, a lock-free concurrent hash-trie (note: this is a hash-array-mapped trie, not a string prefix trie).
2. **Java / C++ / Python / JavaScript** — no built-in trie collection. You build one from scratch (as shown above) or use libraries like `datrie` (Python), `marisa-trie` (Python/C++), or `trie-prefix-tree` (npm).

#### When to use a TrieSet / TrieMap over a HashMap

A `HashMap` with string keys gives `O(L)` average-case lookup (hashing the key costs `O(L)`), so raw lookup speed is similar. Choose a TrieMap / TrieSet when you need operations that hash tables **cannot** do:

1. **Prefix search** — "give me all keys starting with `pre`" by walking `P` prefix nodes and visiting only the `M` nodes in the matching subtree (`O(P + M · L)` when copying path strings of length up to `L`, or `O(P + C)` with a mutable buffer where `C` is total characters in that subtree).
2. **Autocomplete / typeahead** — walk the trie to the prefix node, then DFS the subtree to collect completions.
3. **Longest prefix matching** — "what is the longest stored key that is a prefix of this query?" Used in IP routing tables and URL routers.
4. **Lexicographic ordering** — a DFS of the trie yields all keys in sorted order without a separate sort step.
5. **Shared-prefix compression** — when many keys share long prefixes (URLs, file paths, DNS names), a trie uses less memory than storing each key independently.

> **Rule of thumb:** if the keys are strings and the problem involves prefixes, autocomplete, wildcard matching, or longest-prefix routing — use a TrieMap / TrieSet. For arbitrary key types or pure key-value lookup, stick to `HashMap`.

**Q4**

*Build a `TrieMap` that maps string keys to integer values. Support `put(key, value)`, `get(key)`, and `keys_with_prefix(prefix)` — return all key-value pairs whose key starts with `prefix`.*

#### 1. TrieMap with prefix lookup
This extends the basic trie from above: each end-of-word node stores a value instead of just a boolean flag. The prefix-collection walk is unchanged — DFS the subtree and collect nodes that carry a value (`O(L)` `put`/`get`, `O(P + M · L)` `keys_with_prefix` over `M` subtree nodes, and `O(T)` trie space).


```python
class TrieMap:
    """A string-keyed map backed by a trie. O(L) put/get, O(P + M*L) prefix query over M subtree nodes."""
    def __init__(self):
        self.children = {}
        self.value = None                # None means 'no entry here'
        self._has_value = False

    def put(self, key, value):           # O(L)
        node = self
        for ch in key:
            node = node.children.setdefault(ch, TrieMap())
        node.value = value
        node._has_value = True

    def get(self, key, default=None):    # O(L)
        node = self
        for ch in key:
            node = node.children.get(ch)
            if node is None:
                return default
        return node.value if node._has_value else default

    def keys_with_prefix(self, prefix):  # O(P + M*L) across M subtree nodes
        node = self
        for ch in prefix:
            node = node.children.get(ch)
            if node is None:
                return []
        results = []
        node._collect(prefix, results)
        return results

    def _collect(self, path, results):
        if self._has_value:
            results.append((path, self.value))
        for ch, child in sorted(self.children.items()):
            child._collect(path + ch, results)


tm = TrieMap()
for key, val in [("apple", 1), ("app", 2), ("apricot", 3), ("banana", 4)]:
    tm.put(key, val)

print(tm.get("app"))                    # 2
print(tm.get("ap"))                     # None — not a stored key
print(tm.keys_with_prefix("ap"))        # [('app', 2), ('apple', 1), ('apricot', 3)]
print(tm.keys_with_prefix("ban"))       # [('banana', 4)]
print(tm.keys_with_prefix("z"))         # []

# Time Complexity: O(L) put/get, O(P + M * L) keys_with_prefix - put and get traverse L = len(key) dict edges in O(L); keys_with_prefix walks P = len(prefix) nodes then DFS-visits M subtree nodes, sorting children and copying path + ch of length up to L.
# Space Complexity: O(T) trie storage; O(1) get, O(L^2) auxiliary keys_with_prefix - The trie stores at most T nodes across all inserted key characters; get uses O(1) extra space, while _collect uses O(L) recursion frames holding path strings (O(L^2) auxiliary) plus the returned results list.
```

```javascript
class TrieMap {                                // O(L) put/get, O(P + M*L) prefix query
  constructor() {
    this.children = new Map();
    this.value = undefined;
    this._hasValue = false;
  }

  put(key, value) {                            // O(L)
    let node = this;
    for (const ch of key) {
      if (!node.children.has(ch)) node.children.set(ch, new TrieMap());
      node = node.children.get(ch);
    }
    node.value = value;
    node._hasValue = true;
  }

  get(key) {                                   // O(L)
    let node = this;
    for (const ch of key) {
      node = node.children.get(ch);
      if (!node) return undefined;
    }
    return node._hasValue ? node.value : undefined;
  }

  keysWithPrefix(prefix) {                     // O(P + M*L) across M subtree nodes
    let node = this;
    for (const ch of prefix) {
      node = node.children.get(ch);
      if (!node) return [];
    }
    const results = [];
    node._collect(prefix, results);
    return results;
  }

  _collect(path, results) {
    if (this._hasValue) results.push([path, this.value]);
    for (const [ch, child] of [...this.children.entries()].sort()) {
      child._collect(path + ch, results);
    }
  }
}

const tm = new TrieMap();
for (const [k, v] of [["apple", 1], ["app", 2], ["apricot", 3], ["banana", 4]]) {
  tm.put(k, v);
}

console.log(tm.get("app"));                    // 2
console.log(tm.get("ap"));                     // undefined
console.log(tm.keysWithPrefix("ap"));          // [['app',2],['apple',1],['apricot',3]]
console.log(tm.keysWithPrefix("ban"));         // [['banana',4]]
console.log(tm.keysWithPrefix("z"));           // []

// Time Complexity: O(L) put/get, O(P + M * L) keysWithPrefix - put and get execute L = key.length Map lookups in O(L); keysWithPrefix walks P = prefix.length nodes then DFS-visits M subtree nodes, sorting entries and concatenating path + ch up to length L.
// Space Complexity: O(T) trie storage; O(1) get, O(L^2) auxiliary keysWithPrefix - Allocates up to T TrieMap nodes for T total key characters; get uses O(1) extra space, while _collect uses O(L) stack frames holding path strings plus the returned results array.
```

<a id="34-union-find"></a>

## 34. Union-Find

- **Find / union** `O(α(n))` — effectively constant
- **Space** `O(n)`
- **Answers** "are these two in the same group?"

Union-Find (a disjoint-set union, or DSU) maintains a collection of non-overlapping groups under two operations: `find(x)` returns a representative of `x`'s group, and `union(a, b)` merges two groups. Two elements are connected exactly when their representatives are identical.

Two optimisations turn a potentially `O(n)` structure into an effectively constant one. **Union by rank/size** always attaches the smaller tree under the larger, keeping trees shallow. **Path compression** flattens the path to the root during every `find`. Together they give `O(α(n))` amortised, where `α` is the inverse Ackermann function — less than 5 for any input that fits in the universe.

> **Interactive animation:** `dsu` — rendered by the page script in the HTML version.

**Q1**

*How do path compression and union by rank optimize disjoint-set operations?*

#### 1. Union-Find, fully optimised
Maintain parent pointers representing sets; during `find`, compress paths directly to the root, and during `union`, attach shallower trees beneath deeper ones to achieve near-constant `O(α(n))` amortized time with `O(n)` storage and `O(1)` extra space per iterative query.


```python
class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))    # every element is its own root
        self.rank = [0] * n             # upper bound on tree height
        self.count = n                  # number of disjoint groups

    def find(self, x):
        """Path compression: point every node on the path at the root."""
        root = x
        while self.parent[root] != root:
            root = self.parent[root]
        while self.parent[x] != root:   # second pass re-points the path
            self.parent[x], x = root, self.parent[x]
        return root

    def union(self, a, b):
        """Union by rank. Returns False if they were already connected."""
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False                # already together - a cycle edge
        if self.rank[ra] < self.rank[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra            # attach the shallower under the deeper
        if self.rank[ra] == self.rank[rb]:
            self.rank[ra] += 1
        self.count -= 1
        return True

    def connected(self, a, b):
        return self.find(a) == self.find(b)

def count_islands(grid):
    """Connected components in a grid, via DSU. O(rows * cols * a(n))."""
    rows, cols = len(grid), len(grid[0])
    dsu = UnionFind(rows * cols)
    water = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 0:
                water += 1
                continue
            for dr, dc in ((1, 0), (0, 1)):     # right and down is enough
                nr, nc = r + dr, c + dc
                if nr < rows and nc < cols and grid[nr][nc] == 1:
                    dsu.union(r * cols + c, nr * cols + nc)
    return dsu.count - water

uf = UnionFind(7)
uf.union(0, 1); uf.union(2, 3); uf.union(1, 3)
print(uf.connected(0, 3), uf.count)     # True 4

# Time Complexity: O(n) init, O(α(n)) amortized find/union/connected, O(R * C * α(R * C)) count_islands - UnionFind.__init__ allocates arrays of size n in O(n); iterative path compression and union by rank take O(α(n)) amortized per call; count_islands scans R * C grid cells doing up to two unions per cell.
# Space Complexity: O(n) UnionFind (O(1) per query), O(R * C) count_islands - UnionFind stores parent and rank lists of length n and uses iterative two-pass find with O(1) extra space; count_islands allocates a UnionFind of size rows * cols.
```

```javascript
class UnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.rank = new Array(n).fill(0);
    this.count = n;                     // number of disjoint groups
  }

  find(x) {                             // with path compression
    let root = x;
    while (this.parent[root] !== root) root = this.parent[root];
    while (this.parent[x] !== root) {   // flatten the path
      const next = this.parent[x];
      this.parent[x] = root;
      x = next;
    }
    return root;
  }

  union(a, b) {                         // union by rank
    let ra = this.find(a);
    let rb = this.find(b);
    if (ra === rb) return false;        // already connected -> cycle edge
    if (this.rank[ra] < this.rank[rb]) [ra, rb] = [rb, ra];
    this.parent[rb] = ra;
    if (this.rank[ra] === this.rank[rb]) this.rank[ra]++;
    this.count--;
    return true;
  }

  connected(a, b) {
    return this.find(a) === this.find(b);
  }
}

const uf = new UnionFind(7);
uf.union(0, 1);
uf.union(2, 3);
uf.union(1, 3);
console.log(uf.connected(0, 3), uf.count);   // true 4

// Time Complexity: O(n) constructor, O(α(n)) amortized find/union/connected - Constructor initializes parent and rank arrays of length n in O(n), while iterative two-pass path compression and union by rank run in O(α(n)) amortized time per operation.
// Space Complexity: O(n) total (O(1) auxiliary per operation) - Stores parent and rank arrays of length n in O(n) space, and iterative find/union use only O(1) scalar variables with no recursion stack.
```

**Q2**

*You are given an `n × n` matrix where `grid[i][j] = 1` means city `i` and city `j` are directly connected. A province is a group of cities connected directly or indirectly. How many provinces are there?*

#### 1. Count provinces
This is Union-Find's home territory: you are told about connections one at a time and asked how many groups survive. Union every connected pair, and the answer is simply how many groups remain — which the structure already tracks in `count`.

Only the upper triangle needs scanning, since the matrix is symmetric and `union` is order-independent: inspecting `n(n − 1)/2` pairs takes `O(n² · α(n))` time and `O(n)` space.


```python
def count_provinces(grid):
    """O(n^2 * a(n)) - one union attempt per pair. Uses UnionFind from above."""
    n = len(grid)
    uf = UnionFind(n)

    for i in range(n):
        for j in range(i + 1, n):       # upper triangle: the matrix is symmetric
            if grid[i][j] == 1:
                uf.union(i, j)          # already-connected pairs are a no-op

    return uf.count                     # groups left after every merge

print(count_provinces([[1, 1, 0],
                       [1, 1, 0],
                       [0, 0, 1]]))     # 2

# Time Complexity: O(n^2 * α(n)) - Initializes UnionFind(n) in O(n) and scans all n(n - 1)/2 upper-triangle entries of grid, calling O(α(n)) amortized uf.union(i, j) whenever grid[i][j] == 1.
# Space Complexity: O(n) - UnionFind(n) allocates parent and rank lists of length n, while the nested loops use O(1) scalar indices.
```

```javascript
function countProvinces(grid) {         // uses UnionFind from above
  const n = grid.length;
  const uf = new UnionFind(n);

  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {   // upper triangle - matrix is symmetric
      if (grid[i][j] === 1) uf.union(i, j);
    }
  }
  return uf.count;                      // groups remaining after every merge
}

console.log(countProvinces([[1, 1, 0],
                            [1, 1, 0],
                            [0, 0, 1]]));   // 2

// Time Complexity: O(n^2 * α(n)) - Creates UnionFind(n) in O(n) and inspects O(n^2) upper-triangle matrix cells, executing an O(α(n)) amortized union for each connected city pair.
// Space Complexity: O(n) - UnionFind(n) stores parent and rank arrays of size n in O(n) memory, with O(1) extra loop variables.
```

> **Interview**
>
> **Recognition signal:** connectivity, grouping, "number of provinces/islands/components", detecting a cycle while adding edges, accounts merge, or Kruskal's MST. Union-Find is the right answer whenever edges arrive incrementally and you only ever *merge* groups — it cannot split them again.

**Q3**

*A tree of `n` nodes had one extra edge added, creating exactly one cycle. Given the edge list, return the edge that can be removed — the last one in the input if several qualify.*

#### 1. Redundant connection
A DFS after every insertion re-walks the graph and lands at `O(n²)`. Union-find answers it in one pass: process edges in order and union each pair. The first edge whose two endpoints are **already in the same set** is the one that closed the cycle, so it is the answer. With path compression and union by rank the whole scan runs in `O(n · α(n))` time (effectively `O(n)`) and `O(n)` space.


```python
def find_redundant_connection(edges):
    """O(n * a(n)) time, O(n) space. The first edge joining two connected nodes is the cycle."""
    dsu = UnionFind(len(edges) + 1)     # nodes are labelled 1..n
    for a, b in edges:
        if not dsu.union(a, b):         # union returns False if already joined
            return [a, b]               # this edge closed the cycle
    return []

print(find_redundant_connection([[1, 2], [1, 3], [2, 3]]))   # [2, 3]

# Time Complexity: O(n * α(n)) - Allocates UnionFind(n + 1) in O(n) (where n = len(edges)) and processes each edge once with an O(α(n)) amortized union until an already-connected pair is found.
# Space Complexity: O(n) - UnionFind(len(edges) + 1) allocates parent and rank lists of length n + 1 in O(n) space.
```

```javascript
function findRedundantConnection(edges) {   // O(n * a(n)) time, O(n) space
  const dsu = new UnionFind(edges.length + 1);   // nodes are labelled 1..n
  for (const [a, b] of edges) {
    if (!dsu.union(a, b)) return [a, b];        // already connected -> the cycle
  }
  return [];
}

console.log(findRedundantConnection([[1, 2], [1, 3], [2, 3]]));   // [2, 3]

// Time Complexity: O(n * α(n)) - Initializes UnionFind(edges.length + 1) in O(n) and iterates over at most n edges, running one O(α(n)) amortized union check per edge.
// Space Complexity: O(n) - The UnionFind instance allocates parent and rank arrays of size n + 1 (where n = edges.length).
```

<a id="unit-9"></a>

## Unit 9 — Graphs

Modelling relationships as graphs, and the classic traversal, ordering, shortest-path and spanning-tree algorithms.

<a id="35-graph-representations"></a>

## 35. Graph Representations

- **Adjacency list** space `O(V + E)`
- **Adjacency matrix** space `O(V²)`
- **Edge lookup** list `O(deg)` vs matrix `O(1)`

A graph is just vertices and edges — the most general structure there is. Trees, linked lists, grids, road networks, dependency graphs, social networks and state machines are all graphs with extra constraints. Learning to *see* a problem as a graph is more than half the battle; once you do, four or five standard algorithms cover almost everything.

<a id="graph-vocabulary"></a>

### Vocabulary you need

1. **Directed vs undirected** — do edges have a direction? Twitter follows are directed; Facebook friendships are not.
2. **Weighted vs unweighted** — do edges carry a cost? Unweighted shortest path is BFS; weighted needs Dijkstra.
3. **Cyclic vs acyclic** — a directed acyclic graph (DAG) can be topologically sorted; a graph with cycles cannot.
4. **Dense vs sparse** — is `E ≈ V²` or `E ≈ V`? This decides your representation.
5. **Degree** — edges touching a vertex. In a directed graph, in-degree and out-degree are separate and both matter.

*Diagram labels:* 0 · 1 · 2 · 3 · adjacency list — O(V + E) · 0 → [1, 2] · 1 → [0, 2, 3] · 2 → [0, 1] · 3 → [1] · iterate neighbours fast; default choice · adjacency matrix — O(V²) · 0 1 1 0 · row 0 · 1 0 1 1 · 1 1 0 0 · O(1) "is there an edge?" · wasteful when sparse

*Use an adjacency list unless the graph is dense or you need constant-time edge existence checks.*

**Q1**

*How do you construct and represent an adjacency list for unweighted and weighted graphs?*

#### 1. Adjacency list — unweighted and weighted
An adjacency list associates each vertex with an array of its neighbors (and edge weights for weighted graphs), building from `E` edges in `O(E)` time while providing `O(V + E)` space complexity and fast neighbor iteration.


```python
from collections import defaultdict

def build_undirected(n, edges):
    """Adjacency list. O(V + E) space."""
    graph = defaultdict(list)
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)      # drop this line for a DIRECTED graph
    return graph

def build_weighted(n, edges):
    """edges = [(a, b, weight)] -> {node: [(neighbour, weight)]}"""
    graph = defaultdict(list)
    for a, b, w in edges:
        graph[a].append((b, w))
        graph[b].append((a, w))
    return graph

# Time Complexity: O(E) - Both build_undirected and build_weighted loop once over the E tuples in edges, performing two amortized O(1) defaultdict lookups and list appends per edge.
# Space Complexity: O(V + E) - The returned defaultdict stores up to V non-isolated vertex keys and 2E neighbor entries (or (neighbour, weight) tuples) across adjacency lists.
```

```javascript
function buildUndirected(edges) {       // Map<node, node[]>, O(V + E)
  const graph = new Map();
  const add = (a, b) => {
    if (!graph.has(a)) graph.set(a, []);
    graph.get(a).push(b);
  };
  for (const [a, b] of edges) {
    add(a, b);
    add(b, a);                          // omit for a DIRECTED graph
  }
  return graph;
}

function buildWeighted(edges) {         // edges: [a, b, weight]
  const graph = new Map();
  const add = (a, b, w) => {
    if (!graph.has(a)) graph.set(a, []);
    graph.get(a).push([b, w]);
  };
  for (const [a, b, w] of edges) {
    add(a, b, w);
    add(b, a, w);
  }
  return graph;
}

// Time Complexity: O(E) - Both builders iterate once through E = edges.length edges, performing two O(1) Map lookups and adjacency-array pushes per undirected edge.
// Space Complexity: O(V + E) - The returned Map holds up to V non-isolated vertex keys and 2E neighbor elements (or [node, weight] pairs) across all arrays.
```

**Q2**

*How do you represent a graph using an adjacency matrix?*

#### 1. Adjacency matrix
The matrix representation trades memory for a constant-time "is there an edge?" test. It is the right choice only when the graph is dense, or when an algorithm indexes edges directly — Floyd-Warshall being the obvious case. Allocating an `n × n` grid and marking `E` edges takes `O(V²)` time and `O(V²)` space.


```python
def build_matrix(n, edges):
    """O(V^2) space; good for dense graphs and Floyd-Warshall."""
    matrix = [[0] * n for _ in range(n)]
    for a, b in edges:
        matrix[a][b] = matrix[b][a] = 1
    return matrix

# Time Complexity: O(V^2) - Allocates an n x n zero matrix in O(V^2) time (where V = n) and performs O(1) symmetric cell assignments for each of the E <= V^2 edges.
# Space Complexity: O(V^2) - Constructs and returns an n x n 2D list of V^2 integers, using O(1) auxiliary variables outside the returned matrix.
```

```javascript
function buildMatrix(n, edges) {        // O(V^2)
  const matrix = Array.from({ length: n }, () => new Array(n).fill(0));
  for (const [a, b] of edges) {
    matrix[a][b] = 1;
    matrix[b][a] = 1;
  }
  return matrix;
}

// Time Complexity: O(V^2) - Creates and zero-fills n arrays of length n in O(V^2) time (V = n), then marks two matrix cells in O(1) for each of the E <= V^2 edges.
// Space Complexity: O(V^2) - Allocates and returns an n x n 2D array containing V^2 numeric entries, with O(1) extra loop variables.
```

**Q3**

*How do you model and traverse a 2D grid as an implicit graph?*

#### 1. A grid as an implicit graph
Grids need no builder at all. Each cell is a vertex and its edges are implicit in the four compass offsets — which is why so many "matrix" problems are really graph traversals in disguise. Yielding up to four in-bounds neighbors of any cell takes `O(1)` time and `O(1)` space.


```python
# A grid IS a graph: each cell is a vertex with up to four edges.
DIRECTIONS = ((-1, 0), (1, 0), (0, -1), (0, 1))

def grid_neighbours(grid, r, c):
    for dr, dc in DIRECTIONS:
        nr, nc = r + dr, c + dc
        if 0 <= nr < len(grid) and 0 <= nc < len(grid[0]):
            yield nr, nc

# Time Complexity: O(1) - Loops over the fixed 4-element DIRECTIONS tuple and performs O(1) grid boundary checks to yield up to four adjacent (nr, nc) coordinates.
# Space Complexity: O(1) - Uses a single generator frame with scalar variables nr, nc and the constant 4-tuple DIRECTIONS regardless of grid size.
```

```javascript
// A grid is a graph with implicit edges.
const DIRECTIONS = [[-1, 0], [1, 0], [0, -1], [0, 1]];

function* gridNeighbours(grid, r, c) {
  for (const [dr, dc] of DIRECTIONS) {
    const nr = r + dr;
    const nc = c + dc;
    if (nr >= 0 && nr < grid.length && nc >= 0 && nc < grid[0].length) {
      yield [nr, nc];
    }
  }
}

// Time Complexity: O(1) - Iterates across the constant 4-entry DIRECTIONS array and checks row/column bounds in O(1) to yield at most four neighbor pairs.
// Space Complexity: O(1) - Maintains only O(1) scalar coordinates inside the generator frame alongside the fixed 4-element DIRECTIONS constant.
```

**Q4**

*Given a reference to a node in a connected undirected graph, return a deep copy of the whole graph. Every node holds a value and a list of neighbours.*

#### 1. Clone an undirected graph
The difficulty is not the traversal — it is the **cycles**. Copying naively recurses forever, because `A`'s neighbour is `B` and `B`'s neighbour is `A`.

The fix is a map from *original node* to *its copy*. It does double duty: it is the visited set that stops the recursion, and it is how you find the already-made copy to wire up as a neighbour. Create the copy and record it in the map **before** recursing, or you loop. DFS visits every vertex and adjacency entry once in `O(V + E)` time, using `O(V)` auxiliary space for the map and recursion stack (`O(V + E)` including the cloned graph).


```python
def clone_graph(node):
    """O(V + E). The map is both the visited set and the original -> copy index."""
    if node is None:
        return None
    copies = {}                     # original node -> its clone

    def dfs(original):
        if original in copies:
            return copies[original]         # already cloned - stops cycles
        clone = Node(original.value)
        copies[original] = clone            # record BEFORE recursing
        for neighbour in original.neighbours:
            clone.neighbours.append(dfs(neighbour))
        return clone

    return dfs(node)

# Time Complexity: O(V + E) - DFS clones each of the V reachable vertices once (memoized in copies) and iterates over every vertex's neighbours list, traversing 2E undirected adjacency entries.
# Space Complexity: O(V) auxiliary (O(V + E) including cloned graph) - The copies dictionary holds V node mappings and DFS recursion reaches up to O(V) stack frames, while the returned deep copy allocates V Node instances and 2E neighbour links.
```

```javascript
function cloneGraph(node) {         // O(V + E)
  if (!node) return null;
  const copies = new Map();         // original node -> its clone

  const dfs = (original) => {
    if (copies.has(original)) return copies.get(original);   // stops cycles
    const clone = { value: original.value, neighbours: [] };
    copies.set(original, clone);    // record BEFORE recursing
    for (const neighbour of original.neighbours) {
      clone.neighbours.push(dfs(neighbour));
    }
    return clone;
  };

  return dfs(node);
}

// Time Complexity: O(V + E) - Recursive dfs() visits each of the V nodes once via the copies Map and loops over all neighbours arrays, touching each of the E undirected edges twice.
// Space Complexity: O(V) auxiliary (O(V + E) including cloned graph) - The copies Map stores V entries and the dfs() call stack grows up to O(V) deep, while the newly constructed clone graph occupies O(V + E) space.
```

**Q5**

*A grid of `"1"` (land) and `"0"` (water) is given. Count the islands — groups of land connected horizontally or vertically.*

#### 1. Number of islands
This is the question that turns a grid into a graph: every cell is a vertex and its four neighbours are its edges. Scan for an unvisited land cell, then flood the whole island with DFS or BFS so it is never counted twice; the number of times you had to start a flood is the number of islands. Sinking each visited cell to `"0"` avoids a separate visited set, giving `O(rows × cols)` time, though recursive DFS can still use up to `O(rows × cols)` call-stack space on a large connected island.


```python
def num_islands(grid):
    """O(rows * cols) time, O(rows * cols) worst-case DFS stack. Each cell is visited once and sunk."""
    if not grid:
        return 0
    rows, cols = len(grid), len(grid[0])

    def sink(r, c):
        if not (0 <= r < rows and 0 <= c < cols) or grid[r][c] != "1":
            return                      # off the grid, or water/already visited
        grid[r][c] = "0"                # sinking IS the visited marker
        sink(r + 1, c); sink(r - 1, c)
        sink(r, c + 1); sink(r, c - 1)

    islands = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":       # a brand new island
                islands += 1
                sink(r, c)
    return islands

print(num_islands([list("11000"), list("11000"), list("00100")]))   # 2

# Time Complexity: O(rows * cols) - The outer scan checks all rows * cols cells once, and sink() flips each '1' cell to '0' at most once while performing four O(1) neighbor checks.
# Space Complexity: O(rows * cols) - Mutates grid in place instead of allocating a visited set, but recursive sink() can reach O(rows * cols) call-stack depth if a single island spans the grid.
```

```javascript
function numIslands(grid) {             // O(rows * cols)
  if (!grid.length) return 0;
  const rows = grid.length, cols = grid[0].length;

  const sink = (r, c) => {
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] !== "1") return;
    grid[r][c] = "0";                   // sinking IS the visited marker
    sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1);
  };

  let islands = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === "1") { islands++; sink(r, c); }
    }
  }
  return islands;
}

// On a very large grid, swap the recursion for a BFS queue: the DFS stack can
// reach rows * cols deep and overflow.

// Time Complexity: O(rows * cols) - Scans every cell in the rows x cols grid and floods each land cell once by overwriting '1' with '0' before recursing to its four neighbors.
// Space Complexity: O(rows * cols) - Avoids a visited matrix by mutating grid in place, but the recursive sink() call stack can grow up to O(rows * cols) frames on an all-land grid.
```

**Q6**

*In a board of `"X"` and `"O"`, flip every region of `"O"`s that is completely surrounded by `"X"`s. A region touching the border is not surrounded and must survive.*

#### 1. Surrounded regions
Testing each region for "does it touch the border?" repeats work. Invert the problem: start from the border `"O"`s only and mark everything reachable from them as **safe**. Whatever is still `"O"` afterwards must be enclosed, so flip it. Two sweeps and one flood run in `O(rows × cols)` time in place on the board, using up to `O(rows × cols)` worst-case DFS call-stack space. Working from the guaranteed-safe boundary inwards is a pattern that reappears in many grid questions.


```python
def solve_surrounded(board):
    """O(rows * cols) time, O(rows * cols) worst-case DFS stack. Flood from the border, then flip the rest."""
    if not board:
        return
    rows, cols = len(board), len(board[0])

    def mark_safe(r, c):
        if not (0 <= r < rows and 0 <= c < cols) or board[r][c] != "O":
            return
        board[r][c] = "S"               # reachable from the border -> safe
        mark_safe(r + 1, c); mark_safe(r - 1, c)
        mark_safe(r, c + 1); mark_safe(r, c - 1)

    for r in range(rows):               # every border cell is a starting point
        mark_safe(r, 0); mark_safe(r, cols - 1)
    for c in range(cols):
        mark_safe(0, c); mark_safe(rows - 1, c)

    for r in range(rows):
        for c in range(cols):
            board[r][c] = "O" if board[r][c] == "S" else "X"

grid = [list("XXXX"), list("XOOX"), list("XXOX"), list("XOXX")]
solve_surrounded(grid)
print(["".join(row) for row in grid])
# ['XXXX', 'XXXX', 'XXXX', 'XOXX']   - only the border-touching O survives

# Time Complexity: O(rows * cols) - Launches DFS from border cells so each border-connected 'O' is marked 'S' once, then sweeps all rows * cols cells to restore 'S' to 'O' and flip enclosed cells to 'X'.
# Space Complexity: O(rows * cols) - Rewrites board cells in place using 'S' as the visited marker, while recursive mark_safe() can reach O(rows * cols) call-stack frames in the worst case.
```

```javascript
function solveSurrounded(board) {       // O(rows * cols)
  if (!board.length) return;
  const rows = board.length, cols = board[0].length;

  const markSafe = (r, c) => {
    if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] !== "O") return;
    board[r][c] = "S";                  // reachable from the border -> safe
    markSafe(r + 1, c); markSafe(r - 1, c);
    markSafe(r, c + 1); markSafe(r, c - 1);
  };

  for (let r = 0; r < rows; r++) { markSafe(r, 0); markSafe(r, cols - 1); }
  for (let c = 0; c < cols; c++) { markSafe(0, c); markSafe(rows - 1, c); }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      board[r][c] = board[r][c] === "S" ? "O" : "X";
    }
  }
}

// Time Complexity: O(rows * cols) - Border loops run markSafe() to tag each border-reachable 'O' cell once, followed by a full rows * cols pass that restores 'S' to 'O' and flips trapped regions to 'X'.
// Space Complexity: O(rows * cols) - Mutates board in place without an auxiliary visited grid, though recursive markSafe() uses up to O(rows * cols) call-stack depth when safe 'O' cells span the board.
```

<a id="36-graph-traversal"></a>

## 36. Graph Traversal

- **BFS & DFS time** `O(V + E)`
- **BFS space** `O(V)` queue & visited set
- **DFS space** `O(V)` visited set & call stack (`O(V + E)` lazy explicit stack)

BFS and DFS are the same algorithm with one difference: BFS takes the *oldest* item from the frontier (a queue), DFS takes the *newest* (a stack). Swap the container and the behaviour flips completely. Both visit every reachable vertex once and every edge once, so both are `O(V + E)`.

> **Analogy** 💧
>
> **Picture it — a pebble dropped in a pond**
>
> BFS spreads outward in expanding rings, finishing every point one step away before touching anything two steps away. That is why the first time it reaches your target it has necessarily arrived by the shortest route. DFS is the opposite instinct: pick a direction and run until you hit a wall.

The single thing you must not forget on a graph — as opposed to a tree — is the **visited set**. Graphs have cycles; without it you loop forever.

<a id="which-one-to-use"></a>

### Which one to use

1. **BFS** — shortest path in an *unweighted* graph, level-by-level processing, "minimum number of steps/moves", finding the nearest match, word ladders, flood fill from multiple sources.
2. **DFS** — does a path exist, connected components, cycle detection, topological sort, strongly connected components, and anything where you need to explore a full branch before backtracking.

**Q1**

*How do you traverse an unweighted graph level-by-level using Breadth-First Search (BFS)?*

#### 1. Breadth-first search
Starting from a given node, enqueue it, mark it visited immediately upon enqueueing to avoid duplicates, and process each node's unvisited neighbors in FIFO order.



```python
from collections import deque

def bfs(graph, start):
    """Visit order plus the distance (in edges) from start. O(V + E) time, O(V) space."""
    visited = {start}
    dist = {start: 0}
    order = []
    q = deque([start])

    while q:
        node = q.popleft()              # OLDEST first -> breadth first
        order.append(node)
        for neighbour in graph[node]:
            if neighbour not in visited:
                visited.add(neighbour)  # mark on ENQUEUE, not on dequeue,
                dist[neighbour] = dist[node] + 1   # or nodes enter twice
                q.append(neighbour)

    return order, dist

# Time Complexity: O(V + E) - Each reachable vertex is dequeued from deque q once (O(V)) and each outgoing adjacency-list entry is inspected once (O(E)).
# Space Complexity: O(V) - The visited set, dist dictionary, order list, and BFS deque q each store at most V vertices.
```

```javascript
function bfs(graph, start) {            // O(V + E)
  const visited = new Set([start]);
  const dist = new Map([[start, 0]]);
  const order = [];
  const queue = [start];
  let head = 0;                         // index instead of shift() - O(1)

  while (head < queue.length) {
    const node = queue[head++];         // OLDEST first
    order.push(node);
    for (const neighbour of graph.get(node) ?? []) {
      if (visited.has(neighbour)) continue;
      visited.add(neighbour);           // mark on ENQUEUE
      dist.set(neighbour, dist.get(node) + 1);
      queue.push(neighbour);
    }
  }
  return { order, dist };
}

// Time Complexity: O(V + E) - Advancing the head index dequeues each reachable vertex in O(1) without shift(), visiting at most V vertices and scanning E adjacency entries.
// Space Complexity: O(V) - The visited Set, dist Map, order array, and head-indexed queue array each hold at most V entries because nodes are marked visited on enqueue.
```

> **Interactive animation:** `graph-traversal` (option=bfs) — rendered by the page script in the HTML version.

**Q2**

*How do you traverse deep into a graph recursively using Depth-First Search (DFS)?*

#### 1. Depth-first search (recursive)
DFS dives along each branch until it hits a dead end or an already-visited vertex before backtracking. By relying on the call stack, each recursive call visits an unvisited neighbour. A `visited` set is mandatory on graphs to prevent infinite loops in cycles.


```python
def dfs_recursive(graph, start):
    """Recursive DFS: uses the system call stack. O(V + E) time, O(V) space."""
    visited = set()
    order = []

    def dfs(node):
        visited.add(node)
        order.append(node)
        for neighbour in graph[node]:
            if neighbour not in visited:
                dfs(neighbour)

    dfs(start)
    return order

# Undirected graph traversal from 'A'
print(dfs_recursive({"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "D"], "D": ["B", "C"]}, "A"))
# ['A', 'B', 'D', 'C']

# Time Complexity: O(V + E) - Recursive dfs(node) marks each reachable vertex visited once (O(V)) and iterates over its adjacency list graph[node] once (O(E)).
# Space Complexity: O(V) - The visited set and order list store up to V vertices, and the recursive dfs call stack can reach depth O(V) on a long path.
```

```javascript
function dfsRecursive(graph, start) {   // O(V + E) time, O(V) space
  const visited = new Set();
  const order = [];

  function dfs(node) {
    visited.add(node);
    order.push(node);
    for (const neighbour of graph.get(node) ?? []) {
      if (!visited.has(neighbour)) {
        dfs(neighbour);
      }
    }
  }

  dfs(start);
  return order;
}

const graph = new Map([
  ["A", ["B", "C"]],
  ["B", ["A", "D"]],
  ["C", ["A", "D"]],
  ["D", ["B", "C"]],
]);
console.log(dfsRecursive(graph, "A"));  // ['A', 'B', 'D', 'C']

// Time Complexity: O(V + E) - Each reachable node enters dfs(node) once (O(V)) and loops across its outgoing neighbours in graph.get(node) once (O(E)).
// Space Complexity: O(V) - The visited Set, order output array, and recursion call stack each grow up to O(V) in the worst case.
```

**Q3**

*How do you traverse deep into a graph iteratively using a stack (DFS)?*

#### 1. Depth-first search (iterative)
Swap the queue for a stack and the identical loop becomes depth-first. Note the `reversed` push order: pushing neighbours in reverse means they *pop* in the original order, so the walk matches the recursive version. Because nodes are marked `visited` on *pop* rather than on push to preserve that exact visit order, duplicate unvisited neighbours can sit on the explicit stack simultaneously — still `O(V + E)` time, with up to `O(V + E)` worst-case stack space.



```python
def dfs_iterative(graph, start):
    """Same shape, but a stack. O(V + E) time, O(V + E) worst-case stack space."""
    visited = set()
    order = []
    stack = [start]

    while stack:
        node = stack.pop()              # NEWEST first -> depth first
        if node in visited:
            continue
        visited.add(node)
        order.append(node)
        for neighbour in reversed(graph[node]):
            if neighbour not in visited:
                stack.append(neighbour)

    return order

# Time Complexity: O(V + E) - Each reachable vertex is marked visited and expanded once (reverse-iterating graph[node] in O(deg(node))), pushing and popping at most O(E) stack entries.
# Space Complexity: O(V + E) - visited and order hold up to V vertices, while marking visited on pop allows up to O(E) duplicate unvisited neighbour entries on stack simultaneously.
```

```javascript
function dfsIterative(graph, start) {   // O(V + E) time, O(V + E) space
  const visited = new Set();
  const order = [];
  const stack = [start];

  while (stack.length) {
    const node = stack.pop();           // NEWEST first
    if (visited.has(node)) continue;
    visited.add(node);
    order.push(node);
    const neighbours = graph.get(node) ?? [];
    for (let i = neighbours.length - 1; i >= 0; i--) {
      if (!visited.has(neighbours[i])) stack.push(neighbours[i]);
    }
  }
  return order;
}

// Time Complexity: O(V + E) - Each reachable vertex is expanded once when first popped, and at most O(E) neighbour entries are pushed to and popped from stack across the traversal.
// Space Complexity: O(V + E) - visited and order use O(V) space, while lazy visited-on-pop marking lets stack accumulate up to O(E) pending neighbour entries on dense graphs.
```

> **Interactive animation:** `graph-traversal` (option=dfs) — rendered by the page script in the HTML version.

**Q4**

*How do you reconstruct the shortest path between two nodes in an unweighted graph?*

#### 1. Shortest path reconstruction (unweighted)
Recording a **parent pointer** as each node is discovered turns BFS into a shortest-path finder. Because BFS reaches every node by the fewest edges, the first time you see the goal you already have the optimal route — just walk the parents backwards.


```python
from collections import deque

def shortest_path(graph, start, goal):
    """BFS + parent pointers. Optimal for UNWEIGHTED graphs only."""
    if start == goal:
        return [start]
    parent = {start: None}
    q = deque([start])

    while q:
        node = q.popleft()
        for neighbour in graph[node]:
            if neighbour in parent:
                continue
            parent[neighbour] = node
            if neighbour == goal:       # first time we see it = shortest
                path = [goal]
                while path[-1] is not None and parent[path[-1]] is not None:
                    path.append(parent[path[-1]])
                return path[::-1]
            q.append(neighbour)

    return None                         # unreachable

# Time Complexity: O(V + E) - BFS enqueues each reachable vertex at most once via deque q and checks each edge once, then walks and reverses at most V parent pointers.
# Space Complexity: O(V) - The parent dictionary, BFS deque q, and reconstructed path list each hold at most V vertices.
```

```javascript
function shortestPath(graph, start, goal) {   // unweighted only
  if (start === goal) return [start];
  const parent = new Map([[start, null]]);
  const queue = [start];
  let head = 0;

  while (head < queue.length) {
    const node = queue[head++];
    for (const neighbour of graph.get(node) ?? []) {
      if (parent.has(neighbour)) continue;
      parent.set(neighbour, node);
      if (neighbour === goal) {         // first sighting = shortest
        const path = [goal];
        while (parent.get(path.at(-1)) !== null) path.push(parent.get(path.at(-1)));
        return path.reverse();
      }
      queue.push(neighbour);
    }
  }
  return null;                          // unreachable
}

// Time Complexity: O(V + E) - Head-indexed BFS visits each reachable vertex once and relaxes each adjacency edge once, followed by at most O(V) parent walk and path.reverse() steps.
// Space Complexity: O(V) - The parent Map, queue array (bounded by V because parent is set on enqueue), and returned path array each use O(V) memory.
```

**Q5**

*How do you find all connected components in an undirected graph?*

#### 1. Connected components
Start a fresh traversal from every unvisited node. Each new start is one more disconnected piece, and the flood fill claims everything reachable from it.


```python
def connected_components(graph, nodes):
    """How many separate pieces does the graph have?"""
    seen, components = set(), 0
    for node in nodes:
        if node in seen:
            continue
        components += 1                 # a node we have never reached
        stack = [node]
        while stack:                    # flood the whole component
            cur = stack.pop()
            if cur in seen:
                continue
            seen.add(cur)
            stack.extend(graph[cur])
    return components

# Time Complexity: O(V + E) - The outer loop checks all V nodes and the inner stack flood-fill expands each vertex's adjacency list once when first added to seen, pushing/popping O(E) items.
# Space Complexity: O(V + E) - The seen set stores V vertices, while stack.extend(graph[cur]) with visited-on-pop checking can place up to O(E) neighbour references on stack.
```

```javascript
function connectedComponents(graph, nodes) {
  const seen = new Set();
  let components = 0;

  for (const node of nodes) {
    if (seen.has(node)) continue;
    components++;                       // a node we have never reached
    const stack = [node];
    while (stack.length) {              // flood the whole component
      const cur = stack.pop();
      if (seen.has(cur)) continue;
      seen.add(cur);
      stack.push(...(graph.get(cur) ?? []));
    }
  }
  return components;
}

// Time Complexity: O(V + E) - Iterates over all V nodes and expands each unvisited vertex's adjacency list once, with at most O(E) total pushes and pops on stack.
// Space Complexity: O(V + E) - The seen Set uses O(V) space, and pushing all neighbours before marking seen on pop can grow stack up to O(E) entries in dense components.
```

<a id="cycle-detection"></a>

### Cycle detection

**Q6**

*How do you detect a cycle in an undirected graph using DFS?*

#### 1. Cycle detection in an undirected graph
In an undirected graph, every edge is bidirectional. As DFS explores from `node` to `neighbour`, if `neighbour` has already been visited and is **not the parent** we just came from, an alternative path connects them — proving a **cycle exists**.


```python
def has_cycle_undirected(graph, nodes):
    """DFS with parent tracking. O(V + E) time, O(V) space."""
    visited = set()

    def dfs(node, parent):
        visited.add(node)
        for neighbour in graph[node]:
            if neighbour not in visited:
                if dfs(neighbour, node):
                    return True
            elif neighbour != parent:   # visited and not parent -> cycle
                return True
        return False

    for node in nodes:
        if node not in visited:
            if dfs(node, None):
                return True
    return False

# A -- B -- C -- A  (has cycle)
print(has_cycle_undirected({"A": ["B", "C"], "B": ["A", "C"], "C": ["A", "B"]}, ["A", "B", "C"]))  # True
# A -- B -- C  (no cycle)
print(has_cycle_undirected({"A": ["B"], "B": ["A", "C"], "C": ["B"]}, ["A", "B", "C"]))            # False

# Time Complexity: O(V + E) - Loops across V nodes and visits each vertex at most once in recursive dfs(node, parent), inspecting each undirected edge at most twice.
# Space Complexity: O(V) - The visited set holds up to V vertices and the recursive dfs call stack reaches at most O(V) depth.
```

```javascript
function hasCycleUndirected(graph, nodes) {  // O(V + E) time, O(V) space
  const visited = new Set();

  function dfs(node, parent) {
    visited.add(node);
    for (const neighbour of graph.get(node) ?? []) {
      if (!visited.has(neighbour)) {
        if (dfs(neighbour, node)) return true;
      } else if (neighbour !== parent) {
        return true;                    // visited and not parent -> cycle
      }
    }
    return false;
  }

  for (const node of nodes) {
    if (!visited.has(node)) {
      if (dfs(node, null)) return true;
    }
  }
  return false;
}

// Time Complexity: O(V + E) - Scans V nodes and enters dfs(node, parent) at most once per vertex, checking every adjacency-list edge in O(V + E) total work.
// Space Complexity: O(V) - The visited Set stores at most V vertices alongside O(V) worst-case recursion depth on the call stack.
```

**Q7**

*How do you detect a cycle in a directed graph using DFS (three-state / recursion stack)?*

#### 1. Cycle detection in a directed graph
In a directed graph, visiting an already-visited vertex does *not* imply a cycle (it could be a cross edge or forward edge). A cycle exists if and only if DFS encounters a node that is currently on the **active recursion stack** (a back edge). We track 3 states: `0 = unvisited` (WHITE), `1 = visiting` / on call stack (GREY), and `2 = visited` / completely explored (BLACK).


```python
def has_cycle_directed(graph, nodes):
    """Detect directed cycle via 3 states: 0=unvisited, 1=on stack, 2=done. O(V + E)."""
    state = {node: 0 for node in nodes}

    def dfs(node):
        state[node] = 1                 # push onto recursion stack
        for neighbour in graph[node]:
            if state[neighbour] == 1:   # back edge -> cycle!
                return True
            if state[neighbour] == 0 and dfs(neighbour):
                return True
        state[node] = 2                 # pop from stack / fully explored
        return False

    for node in nodes:
        if state[node] == 0:
            if dfs(node):
                return True
    return False

# 0 -> 1 -> 2 -> 0 (cycle)
print(has_cycle_directed({0: [1], 1: [2], 2: [0]}, [0, 1, 2]))       # True
# 0 -> 1, 0 -> 2 (DAG - no cycle)
print(has_cycle_directed({0: [1, 2], 1: [], 2: []}, [0, 1, 2]))       # False

# Time Complexity: O(V + E) - Initializes state for V nodes and transitions each vertex 0 -> 1 -> 2 at most once, examining each directed outgoing edge once.
# Space Complexity: O(V) - The 3-color state dictionary maps all V nodes and the recursive dfs call stack grows to at most O(V) frames.
```

```javascript
function hasCycleDirected(graph, nodes) {  // O(V + E) time, O(V) space
  // 0 = unvisited, 1 = visiting (on call stack), 2 = finished
  const state = new Map(nodes.map((n) => [n, 0]));

  function dfs(node) {
    state.set(node, 1);
    for (const neighbour of graph.get(node) ?? []) {
      if (state.get(neighbour) === 1) return true;  // back edge
      if (state.get(neighbour) === 0 && dfs(neighbour)) return true;
    }
    state.set(node, 2);
    return false;
  }

  for (const node of nodes) {
    if (state.get(node) === 0) {
      if (dfs(node)) return true;
    }
  }
  return false;
}

// Time Complexity: O(V + E) - Builds the state Map over V nodes and visits each vertex and directed edge at most once during the 3-state recursive DFS.
// Space Complexity: O(V) - The state Map stores V entries and active dfs recursion uses at most O(V) call-stack frames.
```

<a id="bipartite-graph"></a>

### Bipartite graph verification

**Q8**

*How do you determine if a graph is bipartite (2-colorable) using traversal?*

#### 1. Bipartite graph verification (2-coloring)
A graph is **bipartite** if vertices can be split into two sets such that no two adjacent nodes share the same set — which is mathematically equivalent to the graph having **no odd-length cycles**. We 2-color the graph during BFS: assign color 0 to the source, and for every neighbour, assign color `1 - color[u]`. If an adjacent neighbour already has the *same* color, the graph cannot be bipartite.


```python
from collections import deque

def is_bipartite(graph, nodes):
    """2-coloring via BFS. O(V + E) time, O(V) space."""
    color = {}                          # node -> 0 or 1

    for start in nodes:
        if start in color:
            continue
        color[start] = 0
        q = deque([start])

        while q:
            node = q.popleft()
            for neighbour in graph[node]:
                if neighbour not in color:
                    color[neighbour] = 1 - color[node]
                    q.append(neighbour)
                elif color[neighbour] == color[node]:
                    return False        # same color on adjacent nodes -> odd cycle!

    return True

# Triangle: 3 nodes all connected (odd cycle of length 3)
print(is_bipartite({"A": ["B", "C"], "B": ["A", "C"], "C": ["A", "B"]}, ["A", "B", "C"]))  # False
# Square: A-B-C-D-A (even cycle of length 4)
print(is_bipartite({"A": ["B", "D"], "B": ["A", "C"], "C": ["B", "D"], "D": ["A", "C"]}, ["A", "B", "C", "D"]))  # True

# Time Complexity: O(V + E) - Outer loop checks V nodes and BFS colors each vertex on enqueue, popping each vertex once from deque q and inspecting every edge across components.
# Space Complexity: O(V) - The color dictionary and BFS deque q together hold at most V vertices.
```

```javascript
function isBipartite(graph, nodes) {    // O(V + E) time, O(V) space
  const color = new Map();              // node -> 0 or 1

  for (const start of nodes) {
    if (color.has(start)) continue;
    color.set(start, 0);
    const queue = [start];
    let head = 0;

    while (head < queue.length) {
      const node = queue[head++];
      const nextColor = 1 - color.get(node);
      for (const neighbour of graph.get(node) ?? []) {
        if (!color.has(neighbour)) {
          color.set(neighbour, nextColor);
          queue.push(neighbour);
        } else if (color.get(neighbour) === color.get(node)) {
          return false;                 // adjacent vertices share color
        }
      }
    }
  }
  return true;
}

// Time Complexity: O(V + E) - Iterates through V start candidates and processes each vertex once via the head-indexed BFS queue while checking every incident edge.
// Space Complexity: O(V) - The color Map and head-indexed queue array each contain at most V vertices because colors are assigned on enqueue.
```

<a id="all-paths"></a>

### All paths from source to target

**Q9**

*How do you find all simple paths between two nodes using DFS with backtracking?*

#### 1. All paths from source to target (backtracking)
Standard graph traversal marks a vertex as visited permanently. To find **all distinct paths** from source to target, we use **backtracking**: add the node to the current path, mark it visited, recursively explore all unvisited neighbours, and upon return, *unmark* (backtrack) the node so alternative routes can traverse through it. On a DAG there are at most `2^(V−2)` paths of length up to `V`, costing `O(V · 2^V)` time; on a general graph with cycles, intermediate vertices can permute across up to `O((V−2)!)` simple paths (`O(V · V!)` worst-case time), while `path`, `visited`, and the recursion stack use `O(V)` auxiliary space.


```python
def all_paths_source_target(graph, source, target):
    """DFS with backtracking to find every simple path. O(V * 2^V) on DAGs, O(V * V!) in general."""
    results = []
    path = [source]
    visited = {source}

    def dfs(node):
        if node == target:
            results.append(list(path))
            return
        for neighbour in graph[node]:
            if neighbour not in visited:
                visited.add(neighbour)
                path.append(neighbour)
                dfs(neighbour)
                path.pop()                  # backtrack path
                visited.remove(neighbour)   # backtrack visited set

    dfs(source)
    return results

# Paths from 0 to 3 in graph 0->1->3, 0->2->3
print(all_paths_source_target({0: [1, 2], 1: [3], 2: [3], 3: []}, 0, 3))
# [[0, 1, 3], [0, 2, 3]]

# Time Complexity: O(V * 2^V) on DAGs, O(V * V!) general - Backtracking explores up to 2^(V-2) simple paths on a DAG (or up to O((V-2)!) permutations on a cyclic graph) and copies list(path) of length <= V per hit.
# Space Complexity: O(V) auxiliary, O(V * 2^V) DAG / O(V * V!) general total - path, visited, and dfs call-stack depth use O(V) auxiliary memory; storing all path copies in results takes up to O(V * 2^V) on DAGs or O(V * V!) in general.
```

```javascript
function allPathsSourceTarget(graph, source, target) {
  const results = [];
  const path = [source];
  const visited = new Set([source]);

  function dfs(node) {
    if (node === target) {
      results.push([...path]);
      return;
    }
    for (const neighbour of graph.get(node) ?? []) {
      if (!visited.has(neighbour)) {
        visited.add(neighbour);
        path.push(neighbour);
        dfs(neighbour);
        path.pop();                     // backtrack path
        visited.delete(neighbour);      // backtrack visited set
      }
    }
  }

  dfs(source);
  return results;
}

const graph = new Map([
  [0, [1, 2]],
  [1, [3]],
  [2, [3]],
  [3, []],
]);
console.log(allPathsSourceTarget(graph, 0, 3));  // [[0, 1, 3], [0, 2, 3]]

// Time Complexity: O(V * 2^V) on DAGs, O(V * V!) general - DFS with visited backtracking explores up to 2^(V-2) paths in a DAG (or O((V-2)!) simple paths in a cyclic graph), copying [...path] in O(V) at each target reach.
// Space Complexity: O(V) auxiliary, O(V * 2^V) DAG / O(V * V!) general total - path, visited Set, and recursion depth use O(V) auxiliary space, plus up to O(V * 2^V) on DAGs (or O(V * V!) on general graphs) for results.
```

<a id="multi-source-bfs"></a>

### Multi-source BFS

**Q10**

*How do you simulate simultaneous multi-source wave propagation using BFS?*

#### 1. Multi-source BFS on a grid
Seed the queue with *several* starting nodes at distance 0 and BFS normally. Every node then learns its distance to the *nearest* source in a single `O(V + E)` pass, rather than one BFS per source. Rotting oranges, nearest exit from a maze, and "distance to the closest 0 in a matrix" are all solved this way.


```python
from collections import deque

def minutes_to_rot_all(grid):
    """2 = rotten, 1 = fresh, 0 = empty. Returns minutes, or -1."""
    rows, cols = len(grid), len(grid[0])
    q = deque()
    fresh = 0

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                q.append((r, c, 0))     # EVERY rotten orange is a source
            elif grid[r][c] == 1:
                fresh += 1

    minutes = 0
    while q:
        r, c, t = q.popleft()
        minutes = max(minutes, t)
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                grid[nr][nc] = 2        # mark immediately to avoid duplicates
                fresh -= 1
                q.append((nr, nc, t + 1))

    return minutes if fresh == 0 else -1

print(minutes_to_rot_all([[2, 1, 1], [1, 1, 0], [0, 1, 1]]))    # 4

# Time Complexity: O(R * C) - Scans the R x C grid once to seed all rotten cells, then multi-source BFS visits and mutates each fresh cell at most once with 4 O(1) neighbor checks.
# Space Complexity: O(R * C) - The grid is updated in place to mark visited cells, while deque q holds up to R * C cell tuples when many cells start rotten.
```

```javascript
function minutesToRotAll(grid) {        // 2 rotten, 1 fresh, 0 empty
  const rows = grid.length;
  const cols = grid[0].length;
  const queue = [];
  let head = 0;
  let fresh = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 2) queue.push([r, c, 0]);   // every source at once
      else if (grid[r][c] === 1) fresh++;
    }
  }

  let minutes = 0;
  while (head < queue.length) {
    const [r, c, t] = queue[head++];
    minutes = Math.max(minutes, t);
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
        grid[nr][nc] = 2;               // mark on enqueue
        fresh--;
        queue.push([nr, nc, t + 1]);
      }
    }
  }
  return fresh === 0 ? minutes : -1;
}

console.log(minutesToRotAll([[2, 1, 1], [1, 1, 0], [0, 1, 1]]));   // 4

// Time Complexity: O(R * C) - Initial double loop inspects all R * C cells and the head-indexed BFS queue processes each grid cell at most once across 4 cardinal directions.
// Space Complexity: O(R * C) - Mutates grid in place for visited state and allocates up to O(R * C) entries in the head-indexed queue array.
```

<a id="37-topological-sort"></a>

## 37. Topological Sort

- **Time** `O(V + E)`
- **Space** `O(V)` queue/stack & state (`O(V + E)` when building the adjacency list)
- **Requires** a directed acyclic graph
- **Bonus** detects cycles for free

A topological order lists the vertices of a directed graph so that every edge points forwards. It answers "in what order can I do these tasks given their dependencies?" — build systems, course prerequisites, spreadsheet recalculation, package installation, and job scheduling are all topological sorts.

Such an order exists **if and only if the graph has no cycle**. A cycle means a circular dependency, and the algorithms below report it naturally: Kahn's algorithm finishes with vertices left over, and the DFS version finds a back edge.

```text
edges: shirt → tie → jacket socks → shoes pants → shoes, pants →
                belt

                in-degree: shirt 0 socks 0 pants 0 tie 1 belt 1 jacket 1 shoes 2

                queue starts with everything at in-degree 0: [shirt, socks, pants]
                take shirt → tie drops to 0 → queue [socks, pants, tie]
                take socks → shoes drops to 1
                take pants → shoes drops to 0, belt drops to 0
                ...
                valid order: shirt, socks, pants, tie, shoes, belt, jacket (not unique!)
```

**Q1**

*How do you find a topological ordering of a Directed Acyclic Graph (DAG) using Kahn's algorithm or DFS?*

#### 1. Kahn's algorithm and the DFS variant
Kahn's algorithm iteratively removes nodes with zero in-degree using a queue, while the DFS variant performs a post-order traversal and reverses the resulting list, also detecting cycles via three-color recursion tracking.


```python
from collections import deque, defaultdict

def topo_sort_kahn(n, edges):
    """BFS-based. Returns an order, or None if there is a cycle. O(V + E)."""
    graph = defaultdict(list)
    in_degree = [0] * n
    for a, b in edges:              # edge a -> b means a must come first
        graph[a].append(b)
        in_degree[b] += 1

    # Anything with no unmet dependency can start immediately.
    q = deque(v for v in range(n) if in_degree[v] == 0)
    order = []

    while q:
        node = q.popleft()
        order.append(node)
        for neighbour in graph[node]:
            in_degree[neighbour] -= 1       # one dependency satisfied
            if in_degree[neighbour] == 0:
                q.append(neighbour)

    # If we could not place every vertex, the leftovers form a cycle.
    return order if len(order) == n else None

def topo_sort_dfs(n, edges):
    """DFS-based: a node is appended once all its descendants are done."""
    graph = defaultdict(list)
    for a, b in edges:
        graph[a].append(b)

    WHITE, GREY, BLACK = 0, 1, 2        # unvisited / on the stack / finished
    colour = [WHITE] * n
    order = []

    def visit(node):
        if colour[node] == GREY:
            return False                # back edge -> cycle
        if colour[node] == BLACK:
            return True                 # already processed
        colour[node] = GREY
        for neighbour in graph[node]:
            if not visit(neighbour):
                return False
        colour[node] = BLACK
        order.append(node)              # post-order = reverse topological
        return True

    for v in range(n):
        if not visit(v):
            return None
    return order[::-1]

# 0 -> 1 -> 3, 0 -> 2 -> 3
print(topo_sort_kahn(4, [(0, 1), (0, 2), (1, 3), (2, 3)]))   # [0, 1, 2, 3]
print(topo_sort_kahn(2, [(0, 1), (1, 0)]))                   # None - cycle

# Time Complexity: O(V + E) - Both topo_sort_kahn and topo_sort_dfs build the adjacency list over E edges in O(V + E) and process each of the n = V vertices and E directed edges once.
# Space Complexity: O(V + E) - Constructing graph stores V vertex buckets and E edges (O(V + E)), alongside O(V) for in_degree/deque in Kahn's or colour/call stack/order in DFS.
```

```javascript
function topoSortKahn(n, edges) {       // O(V + E), null if cyclic
  const graph = Array.from({ length: n }, () => []);
  const inDegree = new Array(n).fill(0);
  for (const [a, b] of edges) {         // a must come before b
    graph[a].push(b);
    inDegree[b]++;
  }

  const queue = [];
  for (let v = 0; v < n; v++) if (inDegree[v] === 0) queue.push(v);

  const order = [];
  let head = 0;
  while (head < queue.length) {
    const node = queue[head++];
    order.push(node);
    for (const neighbour of graph[node]) {
      if (--inDegree[neighbour] === 0) queue.push(neighbour);
    }
  }
  return order.length === n ? order : null;   // leftovers mean a cycle
}

function topoSortDfs(n, edges) {
  const graph = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) graph[a].push(b);

  const WHITE = 0;
  const GREY = 1;
  const BLACK = 2;
  const colour = new Array(n).fill(WHITE);
  const order = [];

  const visit = (node) => {
    if (colour[node] === GREY) return false;    // back edge -> cycle
    if (colour[node] === BLACK) return true;
    colour[node] = GREY;
    for (const neighbour of graph[node]) if (!visit(neighbour)) return false;
    colour[node] = BLACK;
    order.push(node);                            // post-order
    return true;
  };

  for (let v = 0; v < n; v++) if (!visit(v)) return null;
  return order.reverse();
}

console.log(topoSortKahn(4, [[0, 1], [0, 2], [1, 3], [2, 3]]));  // [0,1,2,3]
console.log(topoSortKahn(2, [[0, 1], [1, 0]]));                  // null

// Time Complexity: O(V + E) - Both topoSortKahn (head-indexed BFS queue) and topoSortDfs (3-color post-order DFS + reverse) build the n-node adjacency list and traverse each vertex and edge once.
// Space Complexity: O(V + E) - The graph adjacency array holds V lists and E edges, plus O(V) memory for inDegree/queue/order in Kahn's and colour/recursion stack/order in DFS.
```

> **Key idea**
>
> The three-colour DFS is the general way to **detect a cycle in a directed graph**. Grey means "currently on the recursion stack", so reaching a grey node means you have looped back on yourself. In an *undirected* graph the test is different: a visited neighbour that is not your parent indicates a cycle, or simply use Union-Find.

**Q2**

*There are `n` courses labelled `0…n-1` and a list of pairs `[a, b]` meaning "you must take `b` before `a`". Return any valid order in which to take all the courses, or an empty list if it is impossible.*

#### 1. Course schedule ordering
"Must come before" is a directed edge, so this is a topological sort with one extra requirement: the impossible case. Kahn's algorithm reports it for free — if the queue empties before every course is placed, the leftovers are stuck waiting on each other, which is a cycle.

Watch the edge direction: the pair `[a, b]` reads "b before a", so the edge runs `b → a` and it is `a`'s in-degree that increases. Reversing this is the most common mistake in the problem.


```python
from collections import deque

def find_order(n, prerequisites):
    """O(V + E). Returns [] when a cycle makes the ordering impossible."""
    graph = [[] for _ in range(n)]
    in_degree = [0] * n

    for course, needed in prerequisites:    # [a, b] means b BEFORE a
        graph[needed].append(course)        # so the edge runs needed -> course
        in_degree[course] += 1

    # Anything with no outstanding prerequisite can be taken immediately.
    q = deque(c for c in range(n) if in_degree[c] == 0)
    order = []

    while q:
        course = q.popleft()
        order.append(course)
        for nxt in graph[course]:
            in_degree[nxt] -= 1             # one prerequisite satisfied
            if in_degree[nxt] == 0:
                q.append(nxt)

    # Fewer than n placed means the rest form a cycle.
    return order if len(order) == n else []

print(find_order(4, [[1, 0], [2, 0], [3, 1], [3, 2]]))  # [0, 1, 2, 3]
print(find_order(2, [[1, 0], [0, 1]]))                  # [] - circular

# Time Complexity: O(V + E) - Builds the prerequisite adjacency list and in-degrees in O(V + E) (V = n, E = len(prerequisites)), then dequeues each valid course once and decrements E edges.
# Space Complexity: O(V + E) - Stores V lists and E directed edges in graph, plus O(V) space for in_degree, deque q, and the returned order list.
```

```javascript
function findOrder(n, prerequisites) {  // O(V + E), [] if impossible
  const graph = Array.from({ length: n }, () => []);
  const inDegree = new Array(n).fill(0);

  for (const [course, needed] of prerequisites) {   // [a, b] = b BEFORE a
    graph[needed].push(course);                     // edge: needed -> course
    inDegree[course]++;
  }

  const queue = [];
  for (let c = 0; c < n; c++) if (inDegree[c] === 0) queue.push(c);

  const order = [];
  let head = 0;
  while (head < queue.length) {
    const course = queue[head++];
    order.push(course);
    for (const next of graph[course]) {
      if (--inDegree[next] === 0) queue.push(next);
    }
  }

  return order.length === n ? order : [];   // short means a cycle
}

console.log(findOrder(4, [[1, 0], [2, 0], [3, 1], [3, 2]]));  // [0,1,2,3]
console.log(findOrder(2, [[1, 0], [0, 1]]));                  // [] - circular

// Time Complexity: O(V + E) - Constructs the n-course adjacency array from E prerequisites and runs Kahn's BFS with a head pointer so every vertex and edge is processed in O(1) amortized time.
// Space Complexity: O(V + E) - Allocates O(V + E) for the graph adjacency array and O(V) for inDegree, queue, and order.
```

**Q3**

*You are given a list of words sorted according to an unknown alphabet. Recover an ordering of the letters consistent with that dictionary, or report that the input is contradictory.*

#### 1. Alien dictionary letter order
The hard half is realising this *is* a topological sort: comparing two adjacent words, the first position where they differ yields one ordering constraint — an edge. Build the graph from those edges and run Kahn's algorithm; a leftover node count means a cycle, i.e. no valid alphabet. Watch the trap case `["abc", "ab"]`: a prefix appearing *after* its own extension is invalid, and no edge would catch it.


```python
from collections import deque

def alien_order(words):
    """O(total characters). Each adjacent pair contributes at most one edge."""
    successors = {ch: set() for word in words for ch in word}
    in_degree = {ch: 0 for ch in successors}

    for first, second in zip(words, words[1:]):
        if len(first) > len(second) and first.startswith(second):
            return ""                   # "abc" before "ab" is impossible
        for a, b in zip(first, second):
            if a != b:                  # the first difference is the constraint
                if b not in successors[a]:
                    successors[a].add(b)
                    in_degree[b] += 1
                break                   # later characters say nothing

    queue = deque(ch for ch, d in in_degree.items() if d == 0)
    order = []
    while queue:
        ch = queue.popleft()
        order.append(ch)
        for nxt in successors[ch]:
            in_degree[nxt] -= 1
            if in_degree[nxt] == 0:
                queue.append(nxt)

    return "".join(order) if len(order) == len(in_degree) else ""   # cycle -> ""

print(alien_order(["wrt", "wrf", "er", "ett", "rftt"]))   # "wertf"
print(alien_order(["abc", "ab"]))                         # "" - contradictory

# Time Complexity: O(C) - Scans all C total characters to seed the alphabet maps, compares adjacent word pairs in O(C) total character checks, and runs Kahn's deque BFS in O(U + E) <= O(C).
# Space Complexity: O(U + E + N) - Stores U unique characters and E <= min(N - 1, U^2) edges in successors/in_degree (O(1) for fixed 26-letter alphabet) plus O(N) for the words[1:] shallow list slice.
```

```javascript
function alienOrder(words) {            // O(C) fixed alphabet, O(C + U^2) general
  const successors = new Map(), inDegree = new Map();
  for (const word of words) {
    for (const ch of word) {
      if (!successors.has(ch)) { successors.set(ch, new Set()); inDegree.set(ch, 0); }
    }
  }

  for (let i = 0; i + 1 < words.length; i++) {
    const [first, second] = [words[i], words[i + 1]];
    if (first.length > second.length && first.startsWith(second)) return "";
    for (let j = 0; j < Math.min(first.length, second.length); j++) {
      if (first[j] !== second[j]) {     // the first difference is the edge
        if (!successors.get(first[j]).has(second[j])) {
          successors.get(first[j]).add(second[j]);
          inDegree.set(second[j], inDegree.get(second[j]) + 1);
        }
        break;                          // later characters say nothing
      }
    }
  }

  const queue = [...inDegree].filter(([, d]) => d === 0).map(([ch]) => ch);
  const order = [];
  while (queue.length) {
    const ch = queue.shift();
    order.push(ch);
    for (const next of successors.get(ch)) {
      inDegree.set(next, inDegree.get(next) - 1);
      if (inDegree.get(next) === 0) queue.push(next);
    }
  }

  return order.length === inDegree.size ? order.join("") : "";   // cycle -> ""
}

console.log(alienOrder(["wrt", "wrf", "er", "ett", "rftt"]));   // "wertf"

// Time Complexity: O(C) fixed alphabet, O(C + U^2) general - Reads all C characters and adjacent word pairs in O(C), then runs Kahn's loop where queue.shift() costs O(U) across U unique letters (O(U^2), constant when U <= 26).
// Space Complexity: O(U + E) - successors, inDegree, queue, and order store U unique characters and E <= min(N - 1, U^2) edges (O(1) auxiliary space when the alphabet size U <= 26 is fixed).
```

<a id="38-shortest-paths"></a>

## 38. Shortest Paths

- **BFS** `O(V + E)` time, `O(V)` space — unweighted
- **Dijkstra** `O((V + E) log V)` time, `O(V + E)` lazy-heap space — non-negative
- **Bellman-Ford** `O(V·E)` time, `O(V)` space — handles negatives
- **Floyd-Warshall** `O(V³)` time, `O(V²)` space — all pairs

Every shortest-path algorithm is built from one primitive: **relaxation**. If the currently known distance to `v` is worse than going via `u`, improve it:

```text
if dist[u] + weight(u, v) < dist[v]:
                dist[v] = dist[u] + weight(u, v)
                prev[v] = u # remember how we got here, to rebuild the path
```

The algorithms differ only in the *order* in which they relax edges, and that order is what determines their speed and what graphs they can handle.

<a id="dijkstra"></a>

### Dijkstra's algorithm

Always finalise the unvisited node with the smallest tentative distance. Because every weight is non-negative, no future path can ever come back and improve it — any detour only adds cost. That observation is the proof of correctness, and it is also exactly why **negative weights break Dijkstra**.

> **Interactive animation:** `dijkstra` — rendered by the page script in the HTML version.

**Q1**

*How does Dijkstra's algorithm find single-source shortest paths on non-negative weighted graphs?*

#### 1. Dijkstra with a priority queue
By repeatedly extracting the unvisited vertex with the minimum tentative distance using a priority queue and relaxing its neighbors, Dijkstra computes shortest paths in \(O((V + E) \log V)\) time.


```python
import heapq
from collections import defaultdict

def dijkstra(graph, start):
    """graph: {node: [(neighbour, weight)]}. O((V + E) log V)."""
    dist = defaultdict(lambda: float("inf"))
    dist[start] = 0
    prev = {}
    visited = set()
    pq = [(0, start)]           # (distance, node) - the heap orders by distance

    while pq:
        d, node = heapq.heappop(pq)
        if node in visited:
            continue            # a stale entry from an earlier, worse path
        visited.add(node)       # this distance is now final

        for neighbour, weight in graph[node]:
            candidate = d + weight
            if candidate < dist[neighbour]:     # relax
                dist[neighbour] = candidate
                prev[neighbour] = node
                heapq.heappush(pq, (candidate, neighbour))
                # We do not remove the old entry; we just skip it above.
                # This "lazy deletion" is simpler and still O(E log V).

    return dict(dist), prev

def rebuild_path(prev, start, goal):
    path, node = [], goal
    while node != start:
        path.append(node)
        node = prev.get(node)
        if node is None:
            return None         # unreachable
    path.append(start)
    return path[::-1]

graph = {
    "A": [("B", 4), ("C", 2)],
    "B": [("A", 4), ("C", 1), ("D", 5)],
    "C": [("A", 2), ("B", 1), ("D", 8), ("F", 10)],
    "D": [("B", 5), ("C", 8), ("E", 2), ("F", 6)],
    "E": [("D", 2), ("F", 3)],
    "F": [("C", 10), ("D", 6), ("E", 3)],
}
dist, prev = dijkstra(graph, "A")
print(dist["F"])                            # 12
print(rebuild_path(prev, "A", "F"))         # ['A', 'C', 'B', 'D', 'F']

# Time Complexity: O((V + E) log V) Dijkstra, O(V) rebuild_path - Lazy-deletion binary heap pq pushes at most one entry per edge relaxation (up to E pushes/pops at O(log V) on simple graphs); rebuild_path walks and reverses <= V nodes.
# Space Complexity: O(V + E) - dist, prev, visited, and path hold up to O(V) vertices, while lazy deletion allows up to O(E) pending (candidate, neighbour) tuples in heap pq.
```

```javascript
// Uses the Heap class from section 32.
function dijkstra(graph, start) {       // O((V + E) log V)
  const dist = new Map([[start, 0]]);
  const prev = new Map();
  const visited = new Set();
  const pq = new Heap((a, b) => a[0] - b[0]);   // [distance, node]
  pq.push([0, start]);

  while (pq.size) {
    const [d, node] = pq.pop();
    if (visited.has(node)) continue;    // stale entry - lazy deletion
    visited.add(node);                  // distance is now final

    for (const [neighbour, weight] of graph.get(node) ?? []) {
      const candidate = d + weight;
      if (candidate < (dist.get(neighbour) ?? Infinity)) {   // relax
        dist.set(neighbour, candidate);
        prev.set(neighbour, node);
        pq.push([candidate, neighbour]);
      }
    }
  }
  return { dist, prev };
}

function rebuildPath(prev, start, goal) {
  const path = [];
  let node = goal;
  while (node !== start) {
    path.push(node);
    node = prev.get(node);
    if (node === undefined) return null;    // unreachable
  }
  path.push(start);
  return path.reverse();
}

const graph = new Map([
  ["A", [["B", 4], ["C", 2]]],
  ["B", [["A", 4], ["C", 1], ["D", 5]]],
  ["C", [["A", 2], ["B", 1], ["D", 8], ["F", 10]]],
  ["D", [["B", 5], ["C", 8], ["E", 2], ["F", 6]]],
  ["E", [["D", 2], ["F", 3]]],
  ["F", [["C", 10], ["D", 6], ["E", 3]]],
]);
const { dist, prev } = dijkstra(graph, "A");
console.log(dist.get("F"));                     // 12
console.log(rebuildPath(prev, "A", "F"));       // ['A','C','B','D','F']

// Time Complexity: O((V + E) log V) Dijkstra, O(V) rebuildPath - Min-heap pq performs at most O(E) lazy pushes and pops taking O(log V) each on simple graphs, and rebuildPath traces and reverses at most V parent links.
// Space Complexity: O(V + E) - dist, prev, and visited store up to V entries while lazy-deletion heap pq can hold up to O(E) candidate pairs before stale entries are popped.
```

<a id="bellman-ford-and-floyd-warshall"></a>

### When Dijkstra will not do

1. **Bellman-Ford** `O(V·E)` time, `O(V)` space — relax *every* edge `V−1` times. Slower, but it tolerates negative weights and, with one extra pass, detects negative cycles. Used in distance-vector routing and currency arbitrage detection.
2. **Floyd-Warshall** `O(V³)` time, `O(V²)` space — shortest paths between *all* pairs, in five lines. Practical up to a few hundred vertices, and the cleanest way to compute transitive closure.
3. **0-1 BFS** `O(V + E)` time, `O(V)` space — when weights are only 0 or 1, a deque replaces the heap: push weight-0 edges to the front, weight-1 edges to the back.
4. **A*** — Dijkstra plus a heuristic estimate of the remaining distance. If the heuristic never overestimates, the result is still optimal but far fewer nodes are explored. This is what routing and game pathfinding use.

**Q2**

*How do you compute shortest paths when edge weights can be negative, or between all pairs of vertices?*

#### 1. Bellman-Ford and Floyd-Warshall
Bellman-Ford relaxes all edges \(V-1\) times to handle negative weights and detect negative cycles in \(O(V \cdot E)\), while Floyd-Warshall computes all-pairs shortest paths via dynamic programming across intermediate vertices in \(O(V^3)\).


```python
def bellman_ford(n, edges, start):
    """edges = [(u, v, w)]. O(V * E) time, O(V) space. Detects negative cycles."""
    dist = [float("inf")] * n
    dist[start] = 0

    # After k rounds every shortest path using <= k edges is correct.
    # A simple path has at most n - 1 edges, so n - 1 rounds suffice.
    for _ in range(n - 1):
        changed = False
        for u, v, w in edges:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                changed = True
        if not changed:
            break                       # early exit: already stable

    # One more round: any further improvement means a negative cycle.
    for u, v, w in edges:
        if dist[u] + w < dist[v]:
            return None, "negative cycle"

    return dist, None

def floyd_warshall(matrix):
    """matrix[i][j] = weight or inf. All-pairs shortest paths. O(V^3) time, O(V^2) space."""
    n = len(matrix)
    dist = [row[:] for row in matrix]

    # k is the highest-numbered intermediate vertex allowed so far.
    # The loop order matters: k MUST be outermost.
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if dist[i][k] + dist[k][j] < dist[i][j]:
                    dist[i][j] = dist[i][k] + dist[k][j]

    return dist

# Time Complexity: O(V * E) Bellman-Ford, O(V^3) Floyd-Warshall - bellman_ford relaxes all E edges across up to n - 1 rounds plus 1 negative-cycle check; floyd_warshall runs triple nested k, i, j loops of size n = V.
# Space Complexity: O(V) Bellman-Ford, O(V^2) Floyd-Warshall - bellman_ford allocates a single dist list of length n = V, whereas floyd_warshall clones and updates an n x n distance matrix.
```

```javascript
function bellmanFord(n, edges, start) { // O(V * E) time, O(V) space
  const dist = new Array(n).fill(Infinity);
  dist[start] = 0;

  for (let round = 0; round < n - 1; round++) {
    let changed = false;
    for (const [u, v, w] of edges) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        changed = true;
      }
    }
    if (!changed) break;                // already stable
  }

  for (const [u, v, w] of edges) {      // one extra round detects negatives
    if (dist[u] + w < dist[v]) return { dist: null, error: "negative cycle" };
  }
  return { dist, error: null };
}

function floydWarshall(matrix) {        // O(V^3) time, O(V^2) space
  const n = matrix.length;
  const dist = matrix.map((row) => [...row]);

  for (let k = 0; k < n; k++) {         // k MUST be the outer loop
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (dist[i][k] + dist[k][j] < dist[i][j]) {
          dist[i][j] = dist[i][k] + dist[k][j];
        }
      }
    }
  }
  return dist;
}

// Time Complexity: O(V * E) Bellman-Ford, O(V^3) Floyd-Warshall - bellmanFord runs up to n relaxation passes over all E edges (with early exit if unchanged); floydWarshall executes three nested 0..n-1 loops.
// Space Complexity: O(V) Bellman-Ford, O(V^2) Floyd-Warshall - bellmanFord keeps only the length-n dist array, while floydWarshall allocates an n x n copy of matrix via matrix.map(row => [...row]).
```

**Q3**

*A network has `n` nodes labelled `1…n`. Given travel times as directed edges `[from, to, time]`, a signal is sent from node `k`. How long until *every* node receives it, or `-1` if some node never does?*

#### 1. Network delay time
"Time for all to receive" is the **maximum** of the shortest paths from `k` to every node — the last arrival sets the answer. Weights are positive travel times, so Dijkstra applies directly; run it once from `k` and take the largest finalised distance.

The unreachable case falls out naturally: if any distance is still infinite when the queue drains, that node has no route from `k`.


```python
import heapq
from collections import defaultdict

def network_delay_time(times, n, k):
    """O((V + E) log V). times = [(from, to, weight)], nodes are 1..n."""
    graph = defaultdict(list)
    for u, v, w in times:
        graph[u].append((v, w))         # DIRECTED - only one direction

    dist = {}
    pq = [(0, k)]                       # (distance so far, node)

    while pq:
        d, node = heapq.heappop(pq)
        if node in dist:
            continue                    # stale entry; already finalised
        dist[node] = d
        for neighbour, w in graph[node]:
            if neighbour not in dist:
                heapq.heappush(pq, (d + w, neighbour))

    # Every node must have been reached, and the slowest one is the answer.
    return max(dist.values()) if len(dist) == n else -1

print(network_delay_time([(2, 1, 1), (2, 3, 1), (3, 4, 1)], 4, 2))   # 2
print(network_delay_time([(1, 2, 1)], 2, 2))                         # -1

# Time Complexity: O((V + E) log V) - Builds the directed adjacency list from E = len(times) edges, pushes each edge at most once onto min-heap pq (O(E log V) on simple graphs), and takes max over n = V distances.
# Space Complexity: O(V + E) - The adjacency list graph and lazy min-heap pq hold up to O(E) entries, and dist stores up to V = n finalized node distances.
```

```javascript
// Uses the Heap class from section 32.
function networkDelayTime(times, n, k) {    // O((V + E) log V)
  const graph = new Map();
  for (const [u, v, w] of times) {          // DIRECTED edges
    if (!graph.has(u)) graph.set(u, []);
    graph.get(u).push([v, w]);
  }

  const dist = new Map();
  const pq = new Heap((a, b) => a[0] - b[0]);
  pq.push([0, k]);

  while (pq.size) {
    const [d, node] = pq.pop();
    if (dist.has(node)) continue;           // stale entry
    dist.set(node, d);
    for (const [neighbour, w] of graph.get(node) ?? []) {
      if (!dist.has(neighbour)) pq.push([d + w, neighbour]);
    }
  }

  // All nodes reached? Then the slowest arrival is the answer.
  return dist.size === n ? Math.max(...dist.values()) : -1;
}

console.log(networkDelayTime([[2,1,1],[2,3,1],[3,4,1]], 4, 2));   // 2
console.log(networkDelayTime([[1,2,1]], 2, 2));                   // -1

// Time Complexity: O((V + E) log V) - Populates graph from E directed travel-time edges, runs lazy-heap Dijkstra pushing at most E entries at O(log V) per heap op, and scans dist.values() of size V = n.
// Space Complexity: O(V + E) - graph and min-heap pq store up to O(E) edge entries alongside up to O(V) finalized distances in the dist Map.
```

<a id="39-minimum-spanning-trees"></a>

## 39. Minimum Spanning Trees

- **Kruskal** `O(E log E)` time, `O(V + E)` space — sort + Union-Find
- **Prim** `O(E log V)` binary-heap (`O(V²)` array on dense graphs), `O(V + E)` lazy-heap space
- **Result** `V − 1` edges, minimum total weight

A minimum spanning tree connects every vertex using the cheapest possible total edge weight, with no cycles. It is the answer to "lay cable to every building for the least money" — network design, clustering, and approximate travelling-salesman tours.

Note the difference from shortest paths: an MST minimises the *total* weight of the whole tree, not the distance between any particular pair. The path between two nodes in an MST is frequently *not* the shortest path between them.

1. **Kruskal** — sort all edges by weight (`O(E log E)` time, `O(V + E)` space), then add each one unless it would create a cycle. Union-Find is the cycle test, which is precisely why the two topics sit next to each other. Great on sparse graphs or when edges are already given as a list.
2. **Prim** — grow a single tree from an arbitrary vertex, always adding the cheapest edge that reaches a new vertex (`O(E log V)` time with a binary heap and `O(V + E)` lazy-heap space, or `O(V²)` time and `O(V)` space scanning a min-edge array without a heap). Structurally identical to Dijkstra with a different relaxation rule, and better on dense graphs (`E ≈ V²`) where `O(V²)` unheaped Prim avoids materialising and sorting `O(V²)` edges in `O(V² log V)`.

**Q1**

*How do you construct a Minimum Spanning Tree (MST) using Kruskal's or Prim's algorithm?*

#### 1. Kruskal and Prim
Both are greedy, and both are provably optimal because of the **cut property**: for any way of splitting the vertices into two groups, the lightest edge crossing the split is in some MST.


```python
import heapq

def kruskal(n, edges):
    """edges = [(weight, u, v)]. O(E log E), dominated by the sort."""
    uf = UnionFind(n)                   # from section 34
    mst, total = [], 0

    for weight, u, v in sorted(edges):  # cheapest first
        if uf.union(u, v):              # False means it would form a cycle
            mst.append((u, v, weight))
            total += weight
            if len(mst) == n - 1:
                break                   # a spanning tree has exactly n-1 edges

    return (mst, total) if len(mst) == n - 1 else (None, None)  # disconnected

def prim(graph, start):
    """graph: {node: [(neighbour, weight)]}. O(E log V)."""
    visited = {start}
    pq = [(w, start, v) for v, w in graph[start]]
    heapq.heapify(pq)
    mst, total = [], 0

    while pq and len(visited) < len(graph):
        weight, u, v = heapq.heappop(pq)
        if v in visited:
            continue                    # both ends already in the tree
        visited.add(v)
        mst.append((u, v, weight))
        total += weight
        for neighbour, w in graph[v]:   # extend the frontier
            if neighbour not in visited:
                heapq.heappush(pq, (w, v, neighbour))

    return mst, total

edges = [(4, 0, 1), (2, 0, 2), (1, 1, 2), (5, 1, 3), (8, 2, 3)]
print(kruskal(4, edges))    # ([(1, 2, 1), (0, 2, 2), (1, 3, 5)], 8)

# Time Complexity: O(E log E) Kruskal, O(E log V) Prim - kruskal sorts E edges in O(E log E) and runs up to E near-constant Union-Find unions; prim pushes/pops at most E frontier edges in binary heap pq at O(log V) each.
# Space Complexity: O(V + E) - kruskal allocates a sorted copy of E edges plus O(V) for UnionFind(n) and mst; prim uses O(V) for visited and mst plus up to O(E) lazy candidate edges in pq.
```

```javascript
function kruskal(n, edges) {            // edges: [weight, u, v]
  const uf = new UnionFind(n);          // from section 34
  const sorted = [...edges].sort((a, b) => a[0] - b[0]);
  const mst = [];
  let total = 0;

  for (const [weight, u, v] of sorted) {
    if (uf.union(u, v)) {               // false = would create a cycle
      mst.push([u, v, weight]);
      total += weight;
      if (mst.length === n - 1) break;
    }
  }
  return mst.length === n - 1 ? { mst, total } : null;   // disconnected
}

function prim(graph, start) {           // O(E log V), uses Heap from section 32
  const visited = new Set([start]);
  const pq = new Heap((a, b) => a[0] - b[0]);
  for (const [v, w] of graph.get(start) ?? []) pq.push([w, start, v]);

  const mst = [];
  let total = 0;

  while (pq.size && visited.size < graph.size) {
    const [weight, u, v] = pq.pop();
    if (visited.has(v)) continue;       // already in the tree
    visited.add(v);
    mst.push([u, v, weight]);
    total += weight;
    for (const [neighbour, w] of graph.get(v) ?? []) {
      if (!visited.has(neighbour)) pq.push([w, v, neighbour]);
    }
  }
  return { mst, total };
}

console.log(kruskal(4, [[4, 0, 1], [2, 0, 2], [1, 1, 2], [5, 1, 3], [8, 2, 3]]));
// { mst: [[1,2,1],[0,2,2],[1,3,5]], total: 8 }

// Time Complexity: O(E log E) Kruskal, O(E log V) Prim - kruskal copies and sorts E edges in O(E log E) followed by O(E * alpha(V)) DSU unions; prim performs up to O(E) binary-heap pushes and pops in O(E log V).
// Space Complexity: O(V + E) - kruskal stores the sorted E-edge copy, UnionFind(n), and V-1 mst edges; prim stores O(V) visited/mst entries and up to O(E) frontier edges in Heap pq.
```

**Q2**

*Given points on a plane, the cost of connecting two of them is their Manhattan distance `|x1-x2| + |y1-y2|`. Find the minimum total cost to connect all points so that there is exactly one path between any two.*

#### 1. Minimum cost to connect all points
"Connect everything for the least total cost, exactly one path between any pair" is the definition of a minimum spanning tree. The only twist is that no edge list is given — every pair is implicitly an edge, so you generate all `n(n-1)/2` of them and run Kruskal.

Note this is *not* a shortest-path problem. The MST minimises the total wiring, not the distance between any particular pair — the route between two points in the result may well be a detour.


```python
def min_cost_connect(points):
    """O(n^2 log n) - dominated by sorting the n^2 candidate edges."""
    n = len(points)
    edges = []
    for i in range(n):
        for j in range(i + 1, n):       # every pair is a candidate edge
            x1, y1 = points[i]
            x2, y2 = points[j]
            edges.append((abs(x1 - x2) + abs(y1 - y2), i, j))

    edges.sort()                        # cheapest first - Kruskal
    uf = UnionFind(n)
    total = used = 0

    for weight, u, v in edges:
        if uf.union(u, v):              # False means it would form a cycle
            total += weight
            used += 1
            if used == n - 1:           # a spanning tree has exactly n-1 edges
                break
    return total

print(min_cost_connect([(0, 0), (2, 2), (3, 10), (5, 2), (7, 0)]))   # 20

# Time Complexity: O(n^2 log n) - Generates all n(n - 1)/2 pairwise Manhattan edges in O(n^2), sorts them in O(n^2 log(n^2)) = O(n^2 log n), and runs Union-Find across them in O(n^2 * alpha(n)).
# Space Complexity: O(n^2) - The edges list materializes all n(n - 1)/2 candidate edges (O(n^2)), dominating the O(n) UnionFind structure.
```

```javascript
function minCostConnect(points) {       // O(n^2 log n), uses UnionFind
  const n = points.length;
  const edges = [];
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {   // every pair is a candidate edge
      const [x1, y1] = points[i];
      const [x2, y2] = points[j];
      edges.push([Math.abs(x1 - x2) + Math.abs(y1 - y2), i, j]);
    }
  }

  edges.sort((a, b) => a[0] - b[0]);    // cheapest first - Kruskal
  const uf = new UnionFind(n);
  let total = 0;
  let used = 0;

  for (const [weight, u, v] of edges) {
    if (uf.union(u, v)) {               // false = would create a cycle
      total += weight;
      if (++used === n - 1) break;      // spanning tree has n-1 edges
    }
  }
  return total;
}

console.log(minCostConnect([[0,0],[2,2],[3,10],[5,2],[7,0]]));   // 20

// Time Complexity: O(n^2 log n) - Nested loops create O(n^2) Manhattan-distance edges, edges.sort() orders them in O(n^2 log n), and Kruskal scans them with near-constant UnionFind unions.
// Space Complexity: O(n^2) - Stores all n(n - 1)/2 pairwise edges in the edges array (O(n^2)) plus O(n) parent/rank arrays inside UnionFind(n).
```

**Q3**

*Each of `n` houses can get water either by digging its own well at a cost, or by laying a pipe to another house at a cost. Supply every house for the least total cost.*

#### 1. Optimize water distribution
Wells and pipes look like two different problems, which is what makes this a good MST question. The trick is a **virtual node 0** representing the water source: digging a well at house `i` becomes an edge `0 — i` priced at the well cost. Now every option is just an edge, and the cheapest way to connect all `n + 1` nodes is a plain minimum spanning tree — Kruskal over the combined edge list, `O(E log E)`.


```python
def min_cost_to_supply_water(n, wells, pipes):
    """O(E log E). A virtual node turns 'dig a well' into 'lay a pipe to 0'."""
    edges = [(cost, 0, house) for house, cost in enumerate(wells, start=1)]
    edges += [(cost, a, b) for a, b, cost in pipes]
    edges.sort()                        # Kruskal: cheapest edge first

    dsu = UnionFind(n + 1)              # node 0 is the virtual water source
    total = 0
    for cost, a, b in edges:
        if dsu.union(a, b):             # only edges that join two components
            total += cost
    return total

print(min_cost_to_supply_water(3, [1, 2, 2], [[1, 2, 1], [2, 3, 1]]))   # 3

# Time Complexity: O(E log E) - Combines n virtual well edges and len(pipes) pipe edges into E = n + len(pipes) total edges, sorts them in O(E log E), and performs E UnionFind(n + 1) unions.
# Space Complexity: O(V + E) - Allocates the combined edges list of size E = n + len(pipes) and UnionFind(n + 1) of size V = n + 1 (simplifying to O(E) since E >= n).
```

```javascript
function minCostToSupplyWater(n, wells, pipes) {   // O(E log E)
  const edges = wells.map((cost, i) => [cost, 0, i + 1]);   // 0 = water source
  for (const [a, b, cost] of pipes) edges.push([cost, a, b]);
  edges.sort((x, y) => x[0] - y[0]);                // Kruskal: cheapest first

  const dsu = new UnionFind(n + 1);
  let total = 0;
  for (const [cost, a, b] of edges) {
    if (dsu.union(a, b)) total += cost;             // joins two components
  }
  return total;
}

console.log(minCostToSupplyWater(3, [1, 2, 2], [[1, 2, 1], [2, 3, 1]]));   // 3

// Time Complexity: O(E log E) - Builds E = n + pipes.length edges using virtual source node 0, sorts edges in O(E log E), and runs E Union-Find checks in O(E * alpha(n)).
// Space Complexity: O(V + E) - Holds E = n + pipes.length tuples in edges and V = n + 1 nodes in UnionFind(n + 1) (equivalently O(E) because E >= n).
```

<a id="unit-10"></a>

## Unit 10 — Paradigms & Advanced Topics

Greedy, divide and conquer, backtracking and DP, specialised techniques, and the revision material.

<a id="40-greedy-algorithms"></a>

## 40. Greedy Algorithms

- **Strategy** take the best local option, never reconsider
- **Typical cost** `O(n log n)` time (usually a sort) or `O(n)` single pass; `O(1)`–`O(n)` space
- **Risk** locally optimal ≠ globally optimal

A greedy algorithm makes the choice that looks best right now and never backtracks. When it works it is dramatically simpler and faster than dynamic programming. When it does not work it fails silently, producing a plausible but wrong answer — which is why **proving** greediness is valid matters more here than anywhere else.

Two properties must hold:

1. **Greedy choice property** — a globally optimal solution can be reached by making locally optimal choices.
2. **Optimal substructure** — after making a greedy choice, what remains is the same problem on a smaller input.

> **Warning**
>
> **The classic counterexample.** Making change for 30 with coins {25, 10, 1}: greedy takes 25, then five 1s — six coins. The optimal answer is three 10s. With US-style coin systems greedy happens to work; with arbitrary denominations it does not, and you need DP. Always test your greedy rule against a small adversarial case before trusting it.

**Q1**

*How do you find the maximum number of mutually compatible, non-overlapping intervals?*

#### 1. Interval scheduling — sort by end time
Sort intervals by their finish times and greedily select the interval that ends earliest; finishing earliest leaves maximal remaining time for subsequent intervals.


```python
def max_meetings(intervals):
    """Most non-overlapping intervals. Sort by END time - that is the trick.
    O(n log n). Finishing earliest leaves the most room for everything else."""
    intervals.sort(key=lambda iv: iv[1])
    count, last_end = 0, float("-inf")
    for start, end in intervals:
        if start >= last_end:       # no clash with the previous choice
            count += 1
            last_end = end
    return count

print(max_meetings([(1, 3), (2, 5), (4, 7), (6, 8)]))   # 2

# Time Complexity: O(n log n) - intervals.sort() orders the n intervals by end time in O(n log n), followed by a single O(n) greedy pass tracking last_end.
# Space Complexity: O(n) - Sorts intervals in place using O(1) scalar variables (count, last_end), while Python's Timsort uses up to O(n) temporary merge memory in the worst case.
```

```javascript
function maxMeetings(intervals) {       // sort by END time, O(n log n)
  const sorted = [...intervals].sort((a, b) => a[1] - b[1]);
  let count = 0;
  let lastEnd = -Infinity;
  for (const [start, end] of sorted) {
    if (start >= lastEnd) {             // no clash
      count++;
      lastEnd = end;
    }
  }
  return count;
}

console.log(maxMeetings([[1, 3], [2, 5], [4, 7], [6, 8]]));   // 2

// Time Complexity: O(n log n) - Copies and sorts n intervals by finish time in O(n log n), then scans sorted once in O(n) comparing start >= lastEnd.
// Space Complexity: O(n) - Allocates the cloned sorted array of n intervals ([...intervals]) plus O(1) scalar tracking variables count and lastEnd.
```

**Q2**

*How do you determine if you can reach the last index of an array (Jump Game)?*

#### 1. Jump game — can you reach the end?
Track the furthest index reachable so far. If the scan ever passes that frontier, no earlier jump could have bridged the gap and the answer is settled.


```python
def can_jump(nums):
    """nums[i] = max jump length from i. Can we reach the end? O(n)."""
    reach = 0
    for i, jump in enumerate(nums):
        if i > reach:               # this index is unreachable
            return False
        reach = max(reach, i + jump)
    return True

print(can_jump([2, 3, 1, 1, 4]))                        # True
print(can_jump([3, 2, 1, 0, 4]))                        # False

# Time Complexity: O(n) - Single enumerate(nums) pass inspects each of the n indices at most once, updating reach = max(reach, i + jump) in O(1).
# Space Complexity: O(1) - Maintains only scalar integer variables reach, i, and jump with no auxiliary data structures.
```

```javascript
function canJump(nums) {                // O(n)
  let reach = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > reach) return false;        // unreachable index
    reach = Math.max(reach, i + nums[i]);
  }
  return true;
}

console.log(canJump([2, 3, 1, 1, 4]), canJump([3, 2, 1, 0, 4])); // true false

// Time Complexity: O(n) - Single for-loop visits at most n elements of nums, performing O(1) comparison and Math.max update per index.
// Space Complexity: O(1) - Uses only two scalar variables (reach and loop index i).
```

**Q3**

*How do you calculate the minimum number of platforms needed for a train schedule?*

#### 1. Minimum platforms — two-pointer greedy
Sort arrivals and departures into two independent lists and walk them with two pointers — the same sweep-line counting used for intervals, expressed without building an event list.


```python
def min_platforms(arrivals, departures):
    """Fewest train platforms needed. Classic two-pointer greedy."""
    arrivals, departures = sorted(arrivals), sorted(departures)
    i = j = platforms = best = 0
    while i < len(arrivals):
        if arrivals[i] <= departures[j]:
            platforms += 1          # a train arrives before one leaves
            best = max(best, platforms)
            i += 1
        else:
            platforms -= 1          # a platform frees up
            j += 1
    return best

print(min_platforms([900, 940, 950], [910, 1200, 1120]))    # 2

# Time Complexity: O(n log n) - Sorting arrivals and departures each takes O(n log n), and the two-pointer while loop advances either i or j at each step for at most 2n = O(n) iterations.
# Space Complexity: O(n) - sorted(arrivals) and sorted(departures) allocate two new sorted lists of length n, alongside O(1) scalar pointers and counters.
```

```javascript
function minPlatforms(arrivals, departures) {
  const a = [...arrivals].sort((x, y) => x - y);
  const d = [...departures].sort((x, y) => x - y);
  let i = 0;
  let j = 0;
  let platforms = 0;
  let best = 0;
  while (i < a.length) {
    if (a[i] <= d[j]) {
      best = Math.max(best, ++platforms);   // a train arrives
      i++;
    } else {
      platforms--;                          // a platform frees up
      j++;
    }
  }
  return best;
}

console.log(minPlatforms([900, 940, 950], [910, 1200, 1120]));   // 2

// Time Complexity: O(n log n) - Cloning and sorting both schedules takes O(n log n), followed by a linear O(n) two-pointer sweep incrementing i or j every iteration.
// Space Complexity: O(n) - Creates two sorted array copies a and d of length n each, plus O(1) scalar variables i, j, platforms, and best.
```

<a id="41-divide-and-conquer"></a>

## 41. Divide & Conquer

- **Shape** divide, conquer, combine
- **Analysis** the Master Theorem
- **Parallelises** naturally

Break the problem into independent subproblems of the same type, solve them recursively, and combine the answers. The subproblems being *independent* is what distinguishes this from dynamic programming, where subproblems overlap and are therefore cached.

**Q1**

*How do you find the k-th smallest element in an unsorted array in O(n) average time using Quickselect?*

#### 1. Quickselect — k-th smallest in O(n)
Like quicksort, partition the array around a pivot, but narrow only into the one side that can contain the k-th element, turning \(O(n \log n)\) sorting into \(O(n)\) average selection (\(O(n^2)\) worst case if every pivot is extreme; \(O(1)\) auxiliary space in place, or \(O(n)\) when copying the input array).


```python
import random

def quickselect(nums, k):
    """k-th smallest (0-indexed) in O(n) average, O(n^2) worst case. Like quicksort, but we
    only recurse into the ONE side that can contain the answer, which turns
    n + n/2 + n/4 + ... into 2n."""
    nums = list(nums)
    lo, hi = 0, len(nums) - 1
    while True:
        if lo == hi:
            return nums[lo]
        pivot_index = random.randint(lo, hi)    # randomise to avoid O(n^2)
        nums[pivot_index], nums[hi] = nums[hi], nums[pivot_index]
        pivot = nums[hi]

        store = lo
        for i in range(lo, hi):
            if nums[i] < pivot:
                nums[i], nums[store] = nums[store], nums[i]
                store += 1
        nums[store], nums[hi] = nums[hi], nums[store]

        if k == store:
            return nums[store]
        if k < store:
            hi = store - 1              # answer is on the left
        else:
            lo = store + 1              # answer is on the right

print(quickselect([7, 2, 9, 4, 1, 8], 2))       # 4  (third smallest)

# Time Complexity: O(n) average, O(n^2) worst case - Random-pivot Lomuto partition shrinks lo..hi to one side only, doing n + n/2 + n/4 + ... = O(n) expected comparisons, or O(n^2) if every random pivot is extreme.
# Space Complexity: O(n) - nums = list(nums) allocates an O(n) working copy to avoid mutating the caller's input, while the iterative while-loop uses O(1) pointers and no recursion stack.
```

```javascript
function quickselect(input, k) {        // k-th smallest, O(n) avg / O(n^2) worst
  const nums = [...input];
  let lo = 0;
  let hi = nums.length - 1;
  const swap = (a, b) => { [nums[a], nums[b]] = [nums[b], nums[a]]; };

  while (true) {
    if (lo === hi) return nums[lo];
    swap(lo + Math.floor(Math.random() * (hi - lo + 1)), hi);   // random pivot
    const pivot = nums[hi];

    let store = lo;
    for (let i = lo; i < hi; i++) if (nums[i] < pivot) swap(i, store++);
    swap(store, hi);

    if (k === store) return nums[store];
    if (k < store) hi = store - 1;      // recurse left only
    else lo = store + 1;                // recurse right only
  }
}

console.log(quickselect([7, 2, 9, 4, 1, 8], 2));    // 4

// Time Complexity: O(n) average, O(n^2) worst case - Iterative random-pivot partitioning discards one side each round for O(n) expected linear work, degrading to O(n^2) only under repeated worst-case pivots.
// Space Complexity: O(n) - const nums = [...input] clones all n elements into a working array, while the iterative lo..hi loop itself uses O(1) extra variables.
```

**Q2**

*How do you compute powers in O(log n) time using binary exponentiation?*

#### 1. Binary exponentiation
Rather than multiplying `base` by itself `n` times, square repeatedly and peel off a factor whenever the exponent is odd — turning `O(n)` multiplications into `O(log n)`.


```python
def power(base, exponent):
    """base^exponent in O(log n) multiplications instead of O(n)."""
    result = 1
    while exponent > 0:
        if exponent & 1:                # odd exponent -> take one factor out
            result *= base
        base *= base                    # square the base
        exponent >>= 1                  # halve the exponent
    return result

print(power(2, 30))                             # 1073741824

# Time Complexity: O(log n) - Halves exponent n via exponent >>= 1 on every loop iteration, performing O(log n) squarings and multiplications (assuming O(1) fixed-width/modular multiplication).
# Space Complexity: O(1) - Iterative loop keeps only three scalar variables (result, base, exponent) in fixed-word arithmetic (unreduced big-integer output grows to O(n log base) bits).
```

```javascript
function power(base, exponent) {        // O(log n) multiplications
  let result = 1n;
  let b = BigInt(base);
  let e = BigInt(exponent);
  while (e > 0n) {
    if (e & 1n) result *= b;            // odd -> peel off one factor
    b *= b;                             // square
    e >>= 1n;                           // halve
  }
  return result;
}

console.log(power(2, 30).toString());               // 1073741824

// Time Complexity: O(log n) - Shifts exponent e right by 1 bit each iteration (e >>= 1n) for O(log n) multiplications where n = exponent (under constant-time word/modular multiplication).
// Space Complexity: O(1) - Uses only scalar variables result, b, and e without recursion (note unreduced BigInt values grow to O(n log base) bits for large exponents).
```

**Q3**

*How do you count inversions in an array in O(n log n) time?*

#### 1. Counting inversions during a merge sort
Counting inversions is divide and conquer hiding inside a sort. The pairs that are out of order are counted for free during the merge: whenever a value is taken from the right run, every element still left in the left run forms an inversion with it — so a whole batch is counted in one addition.


```python
def count_inversions(nums):
    """Pairs (i < j) with nums[i] > nums[j]. O(n log n) via merge sort:
    when we take from the right run, every remaining left element is an
    inversion with it - counted in one operation instead of one by one."""
    def sort(a):
        if len(a) <= 1:
            return a, 0
        mid = len(a) // 2
        left, x = sort(a[:mid])
        right, y = sort(a[mid:])
        merged, z = [], 0
        i = j = 0
        while i < len(left) and j < len(right):
            if left[i] <= right[j]:
                merged.append(left[i]); i += 1
            else:
                merged.append(right[j]); j += 1
                z += len(left) - i      # the whole rest of `left` is inverted
        merged.extend(left[i:]); merged.extend(right[j:])
        return merged, x + y + z

    return sort(list(nums))[1]

print(count_inversions([2, 4, 1, 3, 5]))        # 3

# Time Complexity: O(n log n) - Recursively halves the list across O(log n) levels and merges runs in O(n) total work per level while counting inversion batches in O(1) via len(left) - i.
# Space Complexity: O(n) - Active sliced subarrays (a[:mid], a[mid:]) and merged buffers live on the recursion path sum to O(n) elements at peak, plus O(log n) recursion stack depth.
```

```javascript
function countInversions(input) {       // O(n log n) via merge sort
  const sort = (a) => {
    if (a.length <= 1) return [a, 0];
    const mid = a.length >> 1;
    const [left, x] = sort(a.slice(0, mid));
    const [right, y] = sort(a.slice(mid));
    const merged = [];
    let i = 0;
    let j = 0;
    let z = 0;
    while (i < left.length && j < right.length) {
      if (left[i] <= right[j]) merged.push(left[i++]);
      else {
        merged.push(right[j++]);
        z += left.length - i;           // all remaining left values invert
      }
    }
    return [[...merged, ...left.slice(i), ...right.slice(j)], x + y + z];
  };
  return sort([...input])[1];
}

console.log(countInversions([2, 4, 1, 3, 5]));      // 3

// Time Complexity: O(n log n) - Merge-sort recursion splits the array across O(log n) levels and performs O(n) slicing, merging, and O(1) batch inversion counting per level.
// Space Complexity: O(n) - Peak live sliced/merged subarrays along the active O(log n)-deep call stack total O(n) elements.
```

<a id="42-backtracking"></a>

## 42. Backtracking

- **Shape** choose → explore → un-choose
- **Subsets** `O(n · 2ⁿ)` time (`2ⁿ` subsets), `O(n)` aux space
- **Permutations** `O(n · n!)` time (`n!` orderings), `O(n)` aux space
- **Rescued by** pruning

Backtracking is systematic brute force: build a candidate solution one decision at a time, abandon a branch the moment it cannot possibly work, and undo the last decision before trying the next one. It is DFS over a tree of decisions.

The pattern is always the same three lines, and recognising it makes subsets, permutations, combinations, N-Queens, Sudoku and word search all the same problem:

```text
def backtrack(state):
                if is_complete(state):
                record(state); return

                for choice in candidates(state):
                if not is_valid(choice, state):
                continue # PRUNE - this is what makes it tractable
                state.append(choice) # 1. choose
                backtrack(state) # 2. explore
                state.pop() # 3. un-choose (the "backtrack")
```

**Q1**

*How do you generate all possible subsets (the power set) of an array using backtracking?*

#### 1. Subsets — take it or skip it
At each index, branch into two decisions: skip the element or include it, explore recursively, and backtrack by popping the chosen element.


```python
def subsets(nums):
    """All 2^n subsets. At each index: take it or skip it."""
    out, path = [], []

    def go(i):
        if i == len(nums):
            out.append(path[:])         # copy - path keeps mutating
            return
        go(i + 1)                       # skip nums[i]
        path.append(nums[i])            # choose
        go(i + 1)                       # explore
        path.pop()                      # un-choose

    go(0)
    return out

print(len(subsets([1, 2, 3])))      # 8

# Time Complexity: O(n * 2^n) - Binary recursion tree branches into take/skip at all n indices (2^n leaves) and copies path[:] of up to n elements at every leaf.
# Space Complexity: O(n) auxiliary, O(n * 2^n) total - path and the go(i) recursion stack reach max depth n (O(n) auxiliary space), while out stores 2^n subset copies containing n * 2^(n-1) elements total.
```

```javascript
function subsets(nums) {                // 2^n subsets
  const out = [];
  const path = [];
  const go = (i) => {
    if (i === nums.length) {
      out.push([...path]);              // copy: path keeps mutating
      return;
    }
    go(i + 1);                          // skip
    path.push(nums[i]);                 // choose
    go(i + 1);                          // explore
    path.pop();                         // un-choose
  };
  go(0);
  return out;
}

console.log(subsets([1, 2, 3]).length); // 8

// Time Complexity: O(n * 2^n) - Explores 2^n take-or-skip leaf states across n indices and clones [...path] (up to n elements) at each leaf.
// Space Complexity: O(n) auxiliary, O(n * 2^n) total - Uses O(n) auxiliary space for path and n levels of recursion, plus O(n * 2^n) output space to hold all 2^n subsets in out.
```

**Q2**

*How do you generate all permutations of an array in place using backtracking?*

#### 1. Permutations — swap into place
Instead of taking or skipping, swap each remaining candidate into the current slot. Swapping in place avoids building a "used" set.


```python
def permutations(nums):
    """All n! orderings, swapping in place."""
    out = []

    def go(start):
        if start == len(nums):
            out.append(nums[:])
            return
        for i in range(start, len(nums)):
            nums[start], nums[i] = nums[i], nums[start]     # choose
            go(start + 1)                                   # explore
            nums[start], nums[i] = nums[i], nums[start]     # un-choose

    go(0)
    return out

print(len(permutations([1, 2, 3]))) # 6

# Time Complexity: O(n * n!) - Backtracking visits O(n!) tree nodes via O(1) in-place swaps and copies nums[:] of length n at each of the n! leaves.
# Space Complexity: O(n) auxiliary, O(n * n!) total - Swaps nums in place with O(n) recursion call-stack depth (no used set), while out stores all n! permutations of length n.
```

```javascript
function permutations(nums) {           // n! orderings
  const out = [];
  const swap = (a, b) => { [nums[a], nums[b]] = [nums[b], nums[a]]; };
  const go = (start) => {
    if (start === nums.length) {
      out.push([...nums]);
      return;
    }
    for (let i = start; i < nums.length; i++) {
      swap(start, i);                   // choose
      go(start + 1);                    // explore
      swap(start, i);                   // un-choose
    }
  };
  go(0);
  return out;
}

console.log(permutations([1, 2, 3]).length);  // 6

// Time Complexity: O(n * n!) - Generates all n! leaf states by swapping candidates in place and copies [...nums] in O(n) at every completed permutation.
// Space Complexity: O(n) auxiliary, O(n * n!) total - Requires O(n) auxiliary space for the go(start) call stack, plus O(n * n!) output space for the n! length-n arrays in out.
```

**Q3**

*How do you generate combinations of k numbers with optimal search pruning?*

#### 1. Combinations — with pruning
If there are not enough numbers left to ever reach length `k`, the loop stops rather than exploring a branch that cannot succeed.


```python
def combinations(n, k):
    """C(n, k) combinations, with pruning."""
    out, path = [], []

    def go(start):
        if len(path) == k:
            out.append(path[:])
            return
        # PRUNE: stop early if not enough numbers remain to reach length k.
        for value in range(start, n - (k - len(path)) + 2):
            path.append(value)
            go(value + 1)
            path.pop()

    go(1)
    return out

print(len(combinations(5, 3)))      # 10

# Time Complexity: O(k * C(n, k)) - Upper-bound pruning n - (k - len(path)) + 1 visits zero dead-end branches, doing at most k steps and an O(k) path[:] copy for each of the C(n, k) combinations.
# Space Complexity: O(k) auxiliary, O(k * C(n, k)) total - path and recursion call stack reach depth at most k (O(k) auxiliary), while out stores C(n, k) combinations of length k.
```

```javascript
function combinations(n, k) {           // C(n, k), with pruning
  const out = [];
  const path = [];
  const go = (start) => {
    if (path.length === k) {
      out.push([...path]);
      return;
    }
    // PRUNE: stop when too few numbers remain to reach length k.
    for (let value = start; value <= n - (k - path.length) + 1; value++) {
      path.push(value);
      go(value + 1);
      path.pop();
    }
  };
  go(1);
  return out;
}

console.log(combinations(5, 3).length);  // 10

// Time Complexity: O(k * C(n, k)) - Pruned loop bound enters only valid partial paths leading to C(n, k) leaves, spending O(k) to build and clone [...path] per combination.
// Space Complexity: O(k) auxiliary, O(k * C(n, k)) total - Maintains path of length <= k across k recursive stack frames (O(k) auxiliary), plus O(k * C(n, k)) output storage in out.
```

**Q4**

*How do you solve the N-Queens puzzle with constant-time conflict checking?*

#### 1. N-Queens — pruning with constant-time conflict checks
The three sets make each conflict check `O(1)`, using the fact that cells on a `\` diagonal share `row - col` and cells on a `/` diagonal share `row + col`.


```python
def solve_n_queens(n):
    """Count placements of n queens on n x n with no mutual attacks."""
    cols, diag, anti = set(), set(), set()
    count = 0

    def go(row):
        nonlocal count
        if row == n:
            count += 1
            return
        for col in range(n):
            # Constant-time conflict check thanks to the diagonal identities:
            # cells on a "\" diagonal share row - col; on "/" they share row + col.
            if col in cols or (row - col) in diag or (row + col) in anti:
                continue
            cols.add(col); diag.add(row - col); anti.add(row + col)
            go(row + 1)
            cols.remove(col); diag.remove(row - col); anti.remove(row + col)

    go(0)
    return count

print(solve_n_queens(8))            # 92

# Time Complexity: O(n!) - Places one queen per row while O(1) lookups in cols, diag, and anti prune occupied columns and diagonals, bounding valid partial row placements by O(n!).
# Space Complexity: O(n) - Sets cols, diag, and anti each hold at most n integers across n recursive go(row) frames, and only the scalar integer count is returned.
```

```javascript
function solveNQueens(n) {
  const cols = new Set();
  const diag = new Set();               // row - col
  const anti = new Set();               // row + col
  let count = 0;

  const go = (row) => {
    if (row === n) {
      count++;
      return;
    }
    for (let col = 0; col < n; col++) {
      if (cols.has(col) || diag.has(row - col) || anti.has(row + col)) continue;
      cols.add(col); diag.add(row - col); anti.add(row + col);
      go(row + 1);
      cols.delete(col); diag.delete(row - col); anti.delete(row + col);
    }
  };
  go(0);
  return count;
}

console.log(solveNQueens(8));                 // 92

// Time Complexity: O(n!) - Row-by-row backtracking checks cols, diag, and anti Sets in O(1) to immediately prune conflicting columns and diagonals, keeping explored placements within O(n!).
// Space Complexity: O(n) - cols, diag, and anti Sets store at most n entries each alongside n levels of recursion stack, returning only the scalar count.
```

> **Tip**
>
> **Pruning is everything.** Naive N-Queens for `n = 8` would test `8⁸ = 16.7` million placements; checking conflicts as you go cuts it to about 2,000 recursive calls. When a backtracking solution is too slow, the fix is almost never a faster language — it is a better constraint check, an earlier bound, or a smarter ordering of candidates.

<a id="43-dynamic-programming"></a>

## 43. Dynamic Programming

- **Requires** optimal substructure + overlapping subproblems
- **Top-down** recursion + memo
- **Bottom-up** iterative table
- **Typical** `O(states × transitions)` time, `O(states)` space (often reducible)

Dynamic programming is recursion that refuses to solve the same subproblem twice. That is genuinely all it is. The reputation for difficulty comes from the modelling step — deciding what a "state" is — not from the technique.

> **Analogy** 📔
>
> **Picture it — keeping a diary**
>
> Every time you finish a calculation you write the answer down. When the same question comes up again — and in recursive problems it comes up relentlessly — you look it up instead of redoing the work. That is the entire difference between `O(2ⁿ)` and `O(n)`.

Two conditions must hold. **Optimal substructure**: the best solution is built from best solutions to subproblems. **Overlapping subproblems**: the same subproblem is reached through many different paths. Without the second, you have plain divide and conquer.

<a id="the-two-styles"></a>

### The two styles

1. **Top-down (memoisation)** — write the natural recursion, add a cache. Easier to derive, only computes the states you actually need, costs stack depth.
2. **Bottom-up (tabulation)** — fill a table in dependency order with loops. No recursion limit, better constants, and it makes space optimisation obvious.

<a id="a-recipe-that-always-works"></a>

### A recipe that always works

1. **Define the state.** What is the smallest set of variables that fully describes a subproblem? Write `dp[i]` or `dp[i][j]` as an English sentence first.
2. **Write the recurrence.** How does one state depend on smaller ones? This is usually "the best of a small number of choices".
3. **Set the base cases.** The states that need no computation.
4. **Choose an iteration order** so every dependency is computed before it is needed.
5. **Optimise space** if only the last row or two is ever read.

<a id="one-dimensional-dp"></a>

### One-dimensional DP

**Q1**

*How many distinct ways can you climb a staircase of n steps taking 1 or 2 steps at a time?*

#### 1. Climbing stairs — Fibonacci in disguise
Notice that this is Fibonacci in disguise: the number of ways to reach step \(n\) is \(dp[n] = dp[n-1] + dp[n-2]\), which can be computed iteratively in \(O(n)\) time and \(O(1)\) space.


```python
def climb_stairs(n):
    """dp[i] = ways to reach step i. Fibonacci in disguise. O(n)/O(1)."""
    a, b = 1, 1                     # base cases: dp[0] = dp[1] = 1
    for _ in range(n - 1):
        a, b = b, a + b             # dp[i] = dp[i-1] + dp[i-2]
    return b

print(climb_stairs(10))                                     # 89

# Time Complexity: O(n) - The loop runs n - 1 iterations, performing one addition and tuple swap per step.
# Space Complexity: O(1) - Maintains only two rolling scalar integers a and b instead of an O(n) DP table.
```

```javascript
function climbStairs(n) {               // O(n) time, O(1) space
  let [a, b] = [1, 1];
  for (let i = 1; i < n; i++) [a, b] = [b, a + b];
  return b;
}

console.log(climbStairs(10));                  // 89

// Time Complexity: O(n) - Single for loop from i = 1 to n - 1 updating the rolling pair [a, b] in O(1) per iteration.
// Space Complexity: O(1) - Uses only two scalar variables a and b to track the previous two step counts.
```

**Q2**

*How do you find the maximum loot you can rob without alerting police by robbing adjacent houses?*

#### 1. House robber — no two adjacent
House robber adds a constraint to the same linear shape: you may not take two adjacent items. That turns one running value into two — the best if you take the current house, and the best if you skip it.


```python
def rob(houses):
    """dp[i] = most money from the first i houses, no two adjacent."""
    take, skip = 0, 0
    for money in houses:
        # Taking this house means we must have skipped the previous one.
        take, skip = skip + money, max(skip, take)
    return max(take, skip)          # O(n) time, O(1) space

print(rob([2, 7, 9, 3, 1]))                                 # 12

# Time Complexity: O(n) - Iterates once over all n elements in houses, computing skip + money and max(skip, take) in O(1) per house.
# Space Complexity: O(1) - Tracks only two scalar accumulators take and skip regardless of the number of houses.
```

```javascript
function rob(houses) {                  // no two adjacent, O(n)/O(1)
  let take = 0;
  let skip = 0;
  for (const money of houses) {
    [take, skip] = [skip + money, Math.max(skip, take)];
  }
  return Math.max(take, skip);
}

console.log(rob([2, 7, 9, 3, 1]));             // 12

// Time Complexity: O(n) - Single pass through the n elements of houses updating take and skip in constant time per element.
// Space Complexity: O(1) - Maintains only two scalar state variables take and skip with no auxiliary array.
```

**Q3**

*How do you find the fewest coins needed to make up a given amount?*

#### 1. Coin change — fewest coins
Coin change needs a real table rather than two variables, because the answer for an amount can depend on any smaller amount, not just the previous one or two.


```python
def coin_change(coins, amount):
    """Fewest coins summing to amount, or -1. O(amount * c) time, O(amount) space."""
    INF = float("inf")
    dp = [0] + [INF] * amount       # dp[x] = fewest coins to make x
    for x in range(1, amount + 1):
        for coin in coins:
            if coin <= x and dp[x - coin] + 1 < dp[x]:
                dp[x] = dp[x - coin] + 1
    return -1 if dp[amount] == INF else dp[amount]

print(coin_change([1, 5, 10, 25], 30))                      # 2

# Time Complexity: O(amount * c) - Outer loop iterates x from 1 to amount and inner loop tests all c = len(coins) denominations per sub-amount.
# Space Complexity: O(amount) - Allocates a 1D dp list of length amount + 1 storing the fewest coins for each value 0..amount.
```

```javascript
function coinChange(coins, amount) {    // O(amount * c) time, O(amount) space
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let x = 1; x <= amount; x++) {
    for (const coin of coins) {
      if (coin <= x) dp[x] = Math.min(dp[x], dp[x - coin] + 1);
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}

console.log(coinChange([1, 5, 10, 25], 30));   // 2

// Time Complexity: O(amount * c) - Outer loop runs amount times (x = 1..amount) while the inner loop tries each of the c = coins.length coin values.
// Space Complexity: O(amount) - Allocates a 1D dp array of length amount + 1 filled with minimum coin counts.
```

**Q4**

*How do you find the length of the Longest Increasing Subsequence (LIS) in O(n log n) time?*

#### 1. Longest increasing subsequence — patience sorting
Longest increasing subsequence has an obvious `O(n²)` DP, but the version below is the one worth knowing: it keeps an array of smallest possible tails and binary searches it, giving `O(n log n)` time and `O(n)` space.


```python
def longest_increasing_subsequence(nums):
    """O(n log n) time, O(n) space with patience sorting: tails[k] = smallest
    possible tail of an increasing subsequence of length k + 1."""
    from bisect import bisect_left
    tails = []
    for x in nums:
        i = bisect_left(tails, x)
        if i == len(tails):
            tails.append(x)         # x extends the longest subsequence
        else:
            tails[i] = x            # x makes a length-(i+1) tail smaller
    return len(tails)               # NOTE: length only, not the sequence

print(longest_increasing_subsequence([10, 9, 2, 5, 3, 7]))  # 3

# Time Complexity: O(n log n) - Scans all n numbers in nums and runs bisect_left in O(log n) over tails (length at most n) for each number.
# Space Complexity: O(n) - The tails list stores up to n elements in the worst case when nums is strictly increasing.
```

```javascript
function lis(nums) {                    // O(n log n) time, O(n) space (patience sorting)
  const tails = [];                     // tails[k] = smallest tail of length k+1
  for (const x of nums) {
    let lo = 0;
    let hi = tails.length;
    while (lo < hi) {                   // lower bound
      const mid = (lo + hi) >> 1;
      if (tails[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    tails[lo] = x;                      // append or replace
  }
  return tails.length;
}

console.log(lis([10, 9, 2, 5, 3, 7]));         // 3

// Time Complexity: O(n log n) - Iterates through n elements in nums and performs an O(log n) binary search (while lo < hi) on tails per element.
// Space Complexity: O(n) - The tails array grows up to length n when the input sequence is strictly increasing.
```

<a id="two-dimensional-dp"></a>

### Two-dimensional DP

When the state needs two indices — two strings, or items plus remaining capacity — you fill a grid. Watch the two canonical examples build themselves cell by cell.

> **Interactive animation:** `dp-lcs` — rendered by the page script in the HTML version.

> **Interactive animation:** `knapsack` — rendered by the page script in the HTML version.

**Q5**

*How do you find the length of the Longest Common Subsequence (LCS) between two strings?*

#### 1. Longest common subsequence
Model a 2D recurrence where \(dp[i][j]\) is the LCS of prefixes \(a[:i]\) and \(b[:j]\): if characters match, \(dp[i][j] = dp[i-1][j-1] + 1\); otherwise take \(\max(dp[i-1][j], dp[i][j-1])\). Because row \(i\) only reads row \(i - 1\), keeping two 1D rows (`prev` and `cur`) reduces space from \(O(n \cdot m)\) to \(O(\min(n, m))\) (or \(O(m)\)) while keeping \(O(n \cdot m)\) time.


```python
def lcs_length(a, b):
    """Longest common subsequence. O(n*m) time, O(min(n,m)) space here."""
    if len(a) < len(b):
        a, b = b, a                     # keep the shorter string as columns
    prev = [0] * (len(b) + 1)
    for ch_a in a:
        cur = [0] * (len(b) + 1)
        for j, ch_b in enumerate(b, start=1):
            if ch_a == ch_b:
                cur[j] = prev[j - 1] + 1        # characters pair up
            else:
                cur[j] = max(prev[j], cur[j - 1])   # drop one from either side
        prev = cur
    return prev[-1]

print(lcs_length("ABCBDAB", "BDCABA"))                  # 4

# Time Complexity: O(n * m) - Nested loops compare every character of a against every character of b (n * m pairs) in O(1) per cell.
# Space Complexity: O(min(n, m)) - Swaps inputs so b is the shorter string, keeping only two 1D rows prev and cur of length min(n, m) + 1.
```

```javascript
function lcsLength(a, b) {              // O(n*m) time, O(m) space
  let prev = new Array(b.length + 1).fill(0);
  for (const chA of a) {
    const cur = new Array(b.length + 1).fill(0);
    for (let j = 1; j <= b.length; j++) {
      if (chA === b[j - 1]) cur[j] = prev[j - 1] + 1;       // pair up
      else cur[j] = Math.max(prev[j], cur[j - 1]);          // drop one
    }
    prev = cur;
  }
  return prev[b.length];
}

console.log(lcsLength("ABCBDAB", "BDCABA"));               // 4

// Time Complexity: O(n * m) - Outer loop iterates over n = a.length characters and inner loop fills m = b.length columns in O(1) per cell.
// Space Complexity: O(m) - Keeps only two rolling 1D arrays prev and cur of size m + 1 (b.length + 1) without swapping a and b.
```

**Q6**

*How do you compute the minimum edit distance (Levenshtein distance) between two strings?*

#### 1. Edit distance (Levenshtein)
Edit distance uses the same two-string grid but three choices instead of two, one per allowed edit. Matching characters cost nothing and move diagonally; otherwise you pay 1 and take the cheapest of delete, insert or replace.


```python
def edit_distance(a, b):
    """Levenshtein: fewest insert/delete/replace to turn a into b. O(n*m) time & space."""
    n, m = len(a), len(b)
    dp = [[0] * (m + 1) for _ in range(n + 1)]

    for i in range(n + 1):
        dp[i][0] = i                    # delete every character of a
    for j in range(m + 1):
        dp[0][j] = j                    # insert every character of b

    for i in range(1, n + 1):
        for j in range(1, m + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]     # free - characters match
            else:
                dp[i][j] = 1 + min(
                    dp[i - 1][j],       # delete a[i-1]
                    dp[i][j - 1],       # insert b[j-1]
                    dp[i - 1][j - 1],   # replace
                )
    return dp[n][m]

print(edit_distance("kitten", "sitting"))               # 3

# Time Complexity: O(n * m) - Initializes base row/column in O(n + m) and fills all n * m cells of the DP grid in O(1) per cell.
# Space Complexity: O(n * m) - Allocates the full 2D (n + 1) x (m + 1) list dp for strings of lengths n = len(a) and m = len(b).
```

```javascript
function editDistance(a, b) {           // Levenshtein, O(n*m) time & space
  const n = a.length;
  const m = b.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));

  for (let i = 0; i <= n; i++) dp[i][0] = i;     // delete everything
  for (let j = 0; j <= m; j++) dp[0][j] = j;     // insert everything

  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      if (a[i - 1] === b[j - 1]) dp[i][j] = dp[i - 1][j - 1];   // free
      else dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[n][m];
}

console.log(editDistance("kitten", "sitting"));            // 3

// Time Complexity: O(n * m) - Initializes row 0 and column 0, then computes each of the n * m interior cells in O(1) time.
// Space Complexity: O(n * m) - Allocates a 2D (n + 1) x (m + 1) array dp via Array.from for strings of lengths n and m.
```

**Q7**

*How do you solve the 0/1 Knapsack problem using a space-optimized 1D array?*

#### 1. 0/1 knapsack, space-optimised
Knapsack shows the space optimisation that applies to most 2-D DP: since each row only ever reads the row above, one array suffices. The direction of the inner loop is the whole trick — iterate capacity **downwards** or an item can be picked twice.


```python
def knapsack(weights, values, capacity):
    """0/1 knapsack, space-optimised to one row. O(n*W) time, O(W) space."""
    dp = [0] * (capacity + 1)
    for w, v in zip(weights, values):
        # Iterate capacity DOWNWARDS so each item is used at most once.
        # Going upwards would let an item be reused -> unbounded knapsack.
        for c in range(capacity, w - 1, -1):
            dp[c] = max(dp[c], dp[c - w] + v)
    return dp[capacity]

print(knapsack([1, 3, 4, 2], [15, 20, 30, 18], 6))      # 63

# Time Complexity: O(n * W) - Outer loop visits n items via zip(weights, values) and inner loop sweeps c downwards across up to W = capacity states.
# Space Complexity: O(W) - Uses a single 1D list dp of length W + 1 (capacity + 1) updated in place.
```

```javascript
function knapsack(weights, values, capacity) {  // O(n*W) time, O(W) space
  const dp = new Array(capacity + 1).fill(0);
  for (let i = 0; i < weights.length; i++) {
    // DOWNWARDS so each item is used at most once.
    for (let c = capacity; c >= weights[i]; c--) {
      dp[c] = Math.max(dp[c], dp[c - weights[i]] + values[i]);
    }
  }
  return dp[capacity];
}

console.log(knapsack([1, 3, 4, 2], [15, 20, 30, 18], 6));  // 63

// Time Complexity: O(n * W) - Outer loop iterates over n = weights.length items while inner loop decrements c from W = capacity down to weights[i].
// Space Complexity: O(W) - Allocates a single 1D array dp of length W + 1 (capacity + 1).
```

<a id="dp-families"></a>

### The families worth recognising

1. **Linear** — `dp[i]` depends on a few earlier indices. Climbing stairs, house robber, maximum subarray (Kadane), decode ways.
2. **Knapsack** — items plus a capacity. 0/1 (each item once, iterate capacity downwards) versus unbounded (unlimited copies, iterate upwards). Subset sum and partition are knapsacks in disguise.
3. **Two sequences** — `dp[i][j]` over two strings. LCS, edit distance, regular expression matching, distinct subsequences.
4. **Interval** — `dp[i][j]` over a range, computed by increasing length. Matrix chain multiplication, burst balloons, longest palindromic subsequence.
5. **Grid** — `dp[r][c]` over a matrix. Unique paths, minimum path sum, maximal square.
6. **Bitmask** — `dp[mask]` where the mask is a subset of up to ~20 items. Travelling salesman, assignment problems.
7. **Digit DP** — counting numbers in a range with a property, one digit at a time.

> **Interview**
>
> **Recognition signal:** "how many ways", "minimum/maximum cost", "is it possible to reach", or a brute-force recursion whose tree contains repeated labels. If a greedy rule is easy to break with a counterexample but the problem still has optimal substructure, it is DP.

<a id="44-bit-manipulation"></a>

## 44. Bit Manipulation

- **Bitwise primitives** `O(1)` time & space (machine-word ints)
- **Set as a bitmask** up to 32 or 64 elements
- **Uses** flags, subsets, hashing, DP over subsets

Bit manipulation trades readability for speed and compactness. Its real value in this course is that a bitmask *is* a set: 32 boolean flags in a single integer, with union, intersection and membership as single CPU instructions. That is what makes subset-DP feasible.

> **Interactive animation:** `bits` — rendered by the page script in the HTML version.

<a id="the-vocabulary"></a>

### The vocabulary

1. `x & y` — AND, 1 only where both are 1. Used for masking and testing.
2. `x | y` — OR, 1 where either is 1. Used for setting.
3. `x ^ y` — XOR, 1 where they differ. Used for toggling; `x ^ x = 0` and `x ^ 0 = x`, which is the basis of the "find the single number" trick.
4. `~x` — NOT, flips every bit.
5. `x << k` — shift left, multiply by `2^k`. `x >> k` — shift right, integer-divide by `2^k`.

**Q1**

*What are the essential bit manipulation idioms for single-bit and whole-value operations?*

#### 1. The bit idioms worth memorising
The most frequent bitwise patterns include setting, clearing, toggling, and reading individual bits, as well as clearing the lowest set bit (\(x \ \& \ (x - 1)\)) and isolating it (\(x \ \& \ -x\)).


```python
x = 0b1011      # 11

# --- single-bit operations ---
x | (1 << 2)        # set bit 2       -> 0b1111
x & ~(1 << 1)       # clear bit 1     -> 0b1001
x ^ (1 << 0)        # toggle bit 0    -> 0b1010
(x >> 3) & 1        # read bit 3      -> 1

# --- whole-value idioms ---
x & (x - 1)         # clear the lowest set bit
x & -x              # isolate the lowest set bit
x & (x - 1) == 0    # is x a power of two? (careful: also true for 0)
bin(x).count("1")   # population count
x.bit_length()      # 4 - position of the highest set bit

# Time Complexity: O(1) fixed-width (O(log x) for bin(x).count('1') on arbitrary-precision ints) - Bitwise masks, shifts, and bit_length run in O(1) on machine-word ints; bin(x).count('1') builds and scans a string of O(log x) bits.
# Space Complexity: O(1) fixed-width (O(log x) for bin(x) string on arbitrary-precision ints) - Bitwise expressions operate on scalar integers in O(1) space, whereas bin(x) allocates a binary string of length O(log x).
```

```javascript
let x = 0b1011;         // 11

// --- single-bit operations ---
x | (1 << 2);           // set bit 2
x & ~(1 << 1);          // clear bit 1
x ^ (1 << 0);           // toggle bit 0
(x >> 3) & 1;           // read bit 3

// --- whole-value idioms ---
x & (x - 1);            // clear the lowest set bit
x & -x;                 // isolate the lowest set bit
(x & (x - 1)) === 0;    // power of two (also true for 0)
Math.clz32(x);          // count leading zeros -> highest set bit position

// Time Complexity: O(1) - All JavaScript bitwise operators (|, &, ^, ~, <<, >>) and Math.clz32 execute directly on 32-bit integers in constant time.
// Space Complexity: O(1) - Operates exclusively on scalar 32-bit integer values with no auxiliary data structures.
```

**Q2**

*How do you find the single unique number in an array where every other number appears twice?*

#### 1. XOR to find the single number
Exploiting the property that XOR is its own inverse (\(a \oplus a = 0\) and \(a \oplus 0 = a\)), XORing all elements together cancels out duplicate pairs, leaving the unique number in \(O(n)\) time and \(O(1)\) auxiliary memory.


```python
def single_number(nums):
    """Every value appears twice except one. XOR cancels the pairs. O(n)/O(1)."""
    result = 0
    for value in nums:
        result ^= value
    return result

print(single_number([4, 1, 2, 1, 2]))       # 4

# Time Complexity: O(n) - Single loop over all n elements of nums applying constant-time XOR (result ^= value).
# Space Complexity: O(1) - Uses only one scalar integer accumulator result.
```

```javascript
function singleNumber(nums) {           // XOR cancels pairs, O(n)/O(1)
  let result = 0;
  for (const value of nums) result ^= value;
  return result;
}

console.log(singleNumber([4, 1, 2, 1, 2]));   // 4

// Time Complexity: O(n) - Iterates once through the n elements of nums performing one 32-bit XOR operation per element.
// Space Complexity: O(1) - Maintains only the single scalar accumulator variable result.
```

**Q3**

*How do you count the number of set bits (population count / Hamming weight) in an integer?*

#### 1. Population count (Brian Kernighan)
Counting set bits naively tests all 32 or 64 positions. Brian Kernighan's trick instead clears the lowest set bit each round, so the loop runs once per *set* bit — far fewer iterations on sparse values.


```python
def count_bits(x):
    """Brian Kernighan: loops once per SET bit, not once per bit."""
    count = 0
    while x:
        x &= x - 1              # clears the lowest set bit
        count += 1
    return count

print(count_bits(0b1011))       # 3   (bin(x).count("1") is the built-in way)

# Time Complexity: O(k), at most O(log x) (O(1) for fixed-width ints) - Each pass executes x &= x - 1 to clear one set bit, looping k times where k <= floor(log2(x)) + 1 is the set-bit count.
# Space Complexity: O(1) - Uses only scalar integer variables count and x with no extra memory.
```

```javascript
function countBits(x) {                 // Brian Kernighan
  let count = 0;
  while (x) {
    x &= x - 1;                         // clears the lowest set bit
    count++;
  }
  return count;
}

console.log(countBits(0b1011));         // 3

// Time Complexity: O(k), at most O(1) (<= 32 iterations on 32-bit ints) - Clears the lowest set bit via x &= x - 1 each pass, running k times for k set bits (at most 32 iterations in JS 32-bit bitwise arithmetic).
// Space Complexity: O(1) - Uses only scalar variables count and x in constant space.
```

**Q4**

*How do you generate all subsets of a collection using bitmask enumeration?*

#### 1. Enumerating subsets with a bitmask
Finally, the bridge to bitmask DP: an `n`-bit integer *is* a subset of `n` items. Counting from `0` to `2ⁿ - 1` therefore enumerates every subset exactly once.


```python
def all_subsets(items):
    """Enumerate 2^n subsets by counting in binary."""
    n = len(items)
    for mask in range(1 << n):
        # bit i of mask says whether items[i] is in this subset
        yield [items[i] for i in range(n) if mask >> i & 1]

print(list(all_subsets(["a", "b"])))        # [[], ['a'], ['b'], ['a','b']]

# Time Complexity: O(n * 2^n) - Enumerates all 2^n bitmasks in range(1 << n) and checks all n bit positions in the list comprehension per mask.
# Space Complexity: O(n) auxiliary per yielded subset (O(n * 2^n) to collect all subsets) - The generator allocates one subset list of size at most n at a time; calling list(all_subsets(...)) stores all 2^n subsets of average size n/2.
```

```javascript
function* allSubsets(items) {           // 2^n subsets by counting in binary
  for (let mask = 0; mask < 1 << items.length; mask++) {
    // bit i of mask says whether items[i] is in this subset
    yield items.filter((_, i) => (mask >> i) & 1);
  }
}

console.log([...allSubsets(["a", "b"])]);     // [[], ['a'], ['b'], ['a','b']]

// Time Complexity: O(n * 2^n) - Loops mask from 0 to 2^n - 1 and runs items.filter across all n elements for every mask.
// Space Complexity: O(n) auxiliary per yielded subset (O(n * 2^n) to collect all subsets) - Each yielded filtered array holds at most n elements; spreading [...allSubsets(items)] retains all 2^n subsets totaling O(n * 2^n) items.
```

> **Warning**
>
> JavaScript's bitwise operators coerce to **signed 32-bit** integers, so `1 << 31` is negative and `1 << 32` is 1. Use `>>>` for unsigned right shift, and `BigInt` beyond 32 bits. Python integers are arbitrary precision and negative numbers behave as if they had infinite leading 1s.

**Q5**

*For every number from `0` to `n`, count how many `1` bits it has. Return the counts as an array, and do it in `O(n)` total.*

#### 1. Counting bits for 0..n
Calling a popcount on each number independently is `O(n log n)`. The linear solution is a small piece of dynamic programming over bits: every number `i` is some previously-seen number with one bit removed.

Use dynamic programming over bits: since `i & (i - 1)` clears the lowest set bit and is therefore strictly smaller than `i` — its answer is already computed, making each entry one lookup plus one addition.


```python
def count_bits(n):
    """O(n) time, O(n) space. dp[i] builds on an already-solved smaller value."""
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        # i & (i - 1) clears the lowest set bit, so it is smaller than i
        # and already computed. One fewer 1 bit than i, hence the + 1.
        dp[i] = dp[i & (i - 1)] + 1
    return dp

print(count_bits(8))    # [0, 1, 1, 2, 1, 2, 2, 3, 1]

# The alternative recurrence uses the shift instead:
#   dp[i] = dp[i >> 1] + (i & 1)
# "the bits of i without its last one, plus that last bit".

# Time Complexity: O(n) - Single loop from i = 1 to n computing dp[i] = dp[i & (i - 1)] + 1 in O(1) time per integer.
# Space Complexity: O(n) - Allocates the returned dp list of length n + 1 using O(1) extra scalar variables.
```

```javascript
function countBits(n) {         // O(n) time, O(n) space
  const dp = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    // i & (i - 1) clears the lowest set bit -> smaller, already computed.
    dp[i] = dp[i & (i - 1)] + 1;
  }
  return dp;
}

console.log(countBits(8));      // [0, 1, 1, 2, 1, 2, 2, 3, 1]

// Alternative recurrence: dp[i] = dp[i >> 1] + (i & 1)

// Time Complexity: O(n) - Single loop from 1 to n filling each entry dp[i] via one bitwise AND and array lookup in O(1).
// Space Complexity: O(n) - Allocates the dp result array of size n + 1 with O(1) additional working memory.
```

<a id="45-math-and-number-theory"></a>

## 45. Math & Number Theory

- **GCD** `O(log min(a,b))` time, `O(1)` space
- **Sieve** `O(n log log n)` time, `O(n)` space
- **Modular power** `O(log e)` time, `O(1)` space

**Q1**

*How do you compute the Greatest Common Divisor (GCD) and Least Common Multiple (LCM) of two integers?*

#### 1. GCD and LCM
Euclid's algorithm computes the GCD in \(O(\log \min(a, b))\) by repeatedly taking remainders (\(a, b = b, a \pmod b\)). LCM is then derived via \((a \cdot b) / \gcd(a, b)\), dividing first to avoid integer overflow.


```python
from math import gcd

def euclid(a, b):
    """gcd via repeated remainder. O(log min(a, b)) - Euclid, ~300 BC."""
    while b:
        a, b = b, a % b
    return a

def lcm(a, b):
    """Divide first to avoid overflow in fixed-width languages."""
    return a // gcd(a, b) * b

print(euclid(48, 18), lcm(4, 6))        # 6 12

# Time Complexity: O(log min(a, b)) - euclid halves the smaller value at least every two modulo iterations (a, b = b, a % b), and lcm calls gcd once plus O(1) arithmetic.
# Space Complexity: O(1) - Iterative remainder loop in euclid and division/multiplication in lcm use only scalar variables.
```

```javascript
function gcd(a, b) {                    // O(log min(a, b))
  while (b) [a, b] = [b, a % b];
  return a;
}

const lcm = (a, b) => (a / gcd(a, b)) * b;   // divide first

console.log(gcd(48, 18), lcm(4, 6));    // 6 12

// Time Complexity: O(log min(a, b)) - Iterative modulo reduction [a, b] = [b, a % b] terminates in at most O(log min(a, b)) steps, and lcm invokes gcd once.
// Space Complexity: O(1) - Operates in place on scalar parameters a and b without recursion or extra allocations.
```

**Q2**

*How do you find all prime numbers up to n using the Sieve of Eratosthenes?*

#### 1. Sieve of Eratosthenes
The sieve generates *every* prime below `n` at once. Crossing out starts at `p*p` rather than `2p`, because any smaller multiple of `p` already has a smaller prime factor and was struck out on an earlier pass.


```python
from math import isqrt

def sieve(n):
    """All primes up to n. O(n log log n) time, O(n) space."""
    is_prime = [True] * (n + 1)
    is_prime[0] = is_prime[1] = False
    # Start crossing out at p*p: smaller multiples already have a smaller factor.
    for p in range(2, isqrt(n) + 1):
        if is_prime[p]:
            for multiple in range(p * p, n + 1, p):
                is_prime[multiple] = False
    return [i for i, prime in enumerate(is_prime) if prime]

print(sieve(30))                        # [2,3,5,7,11,13,17,19,23,29]

# Time Complexity: O(n log log n) - Crosses out multiples starting at p*p for primes p <= isqrt(n) (harmonic prime sum n * sum(1/p) = O(n log log n)), plus an O(n) output comprehension.
# Space Complexity: O(n) - Allocates the boolean table is_prime of size n + 1 alongside the returned list of O(n / log n) primes.
```

```javascript
function sieve(n) {                     // O(n log log n) time, O(n) space
  const isPrime = new Array(n + 1).fill(true);
  isPrime[0] = isPrime[1] = false;
  for (let p = 2; p * p <= n; p++) {
    if (!isPrime[p]) continue;
    for (let m = p * p; m <= n; m += p) isPrime[m] = false;  // start at p*p
  }
  return isPrime.flatMap((prime, i) => (prime ? [i] : []));
}

console.log(sieve(30));                            // [2,3,...,29]

// Time Complexity: O(n log log n) - Marks multiples from p*p to n for each prime p <= sqrt(n) in O(n log log n) total inner steps, followed by an O(n) flatMap pass.
// Space Complexity: O(n) - Allocates the boolean array isPrime of length n + 1 plus the output array of primes.
```

**Q3**

*How do you find all prime factors of an integer using trial division?*

#### 1. Prime factorisation
Trial division only has to reach `√n`, because at most one prime factor can exceed it — whatever remains at the end is itself prime.


```python
def prime_factors(n):
    """O(sqrt(n)) time, O(log n) output space. Any factor > sqrt(n) appears at most once."""
    factors = []
    d = 2
    while d * d <= n:
        while n % d == 0:
            factors.append(d)
            n //= d
        d += 1
    if n > 1:
        factors.append(n)            # whatever survives is prime
    return factors

print(prime_factors(360))               # [2, 2, 2, 3, 3, 5]

# Time Complexity: O(sqrt(n)) - Trial divisor d increments at most sqrt(n) times while d * d <= n, and inner divisions n //= d occur at most log2(n) times in total.
# Space Complexity: O(1) auxiliary (O(log n) including output) - Uses only scalar variables d and n for working state, while factors stores at most floor(log2(n)) prime factors.
```

```javascript
function primeFactors(n) {              // O(sqrt(n)) time, O(log n) output space
  const factors = [];
  for (let d = 2; d * d <= n; d++) {
    while (n % d === 0) {
      factors.push(d);
      n /= d;
    }
  }
  if (n > 1) factors.push(n);           // whatever survives is prime
  return factors;
}

console.log(primeFactors(360));                    // [2,2,2,3,3,5]

// Time Complexity: O(sqrt(n)) - Outer loop tests divisors d up to sqrt(n) while inner divisions n /= d execute at most log2(n) times across the entire run.
// Space Complexity: O(1) auxiliary (O(log n) including output) - Maintains scalar variables d and n besides the returned factors array of length at most floor(log2(n)).
```

**Q4**

*How do you compute (base ^ exponent) % mod efficiently without integer overflow?*

#### 1. Modular exponentiation
Modular exponentiation is binary exponentiation with a `% mod` after every step, so the numbers never grow. It underpins RSA, hashing and every "answer modulo 10⁹+7" problem.


```python
def mod_pow(base, exponent, mod):
    """(base ** exponent) % mod without ever building a huge number."""
    result = 1
    base %= mod
    while exponent > 0:
        if exponent & 1:
            result = result * base % mod
        base = base * base % mod
        exponent >>= 1
    return result

# Python has these built in: pow(base, exp, mod), math.comb, math.gcd
from math import comb
print(mod_pow(2, 100, 1_000_000_007))   # 976371285
print(comb(10, 3))                      # 120

# Time Complexity: O(log exponent) - Binary exponentiation shifts exponent >>= 1 each pass, running floor(log2(exponent)) + 1 iterations of O(1) modular multiplications.
# Space Complexity: O(1) - Updates scalar variables result, base, and exponent iteratively while keeping values bounded by mod.
```

```javascript
function modPow(base, exponent, mod) {  // BigInt avoids overflow past 2^53
  let result = 1n;
  let b = BigInt(base) % BigInt(mod);
  let e = BigInt(exponent);
  const m = BigInt(mod);
  while (e > 0n) {
    if (e & 1n) result = (result * b) % m;
    b = (b * b) % m;
    e >>= 1n;
  }
  return result;
}

console.log(modPow(2, 100, 1000000007).toString()); // 976371285

// Time Complexity: O(log exponent) - Halves BigInt exponent e >>= 1n on each while-loop iteration, performing O(log exponent) modular squarings and multiplications.
// Space Complexity: O(1) - Uses four BigInt variables (result, b, e, m) whose intermediate products remain bounded below mod^2.
```

> **Warning**
>
> JavaScript numbers are IEEE-754 doubles: integers above `2⁵³ − 1` (`Number.MAX_SAFE_INTEGER`) silently lose precision, and `%` on negatives returns a negative result. For modular arithmetic use `((a % m) + m) % m`, and reach for `BigInt` when values get large. Python has neither problem — its integers are unbounded and `%` always returns a non-negative result for a positive modulus.

<a id="46-range-query-structures"></a>

## 46. Range Query Structures

- **Fenwick / segment tree** query & update `O(log n)`
- **Build & space** `O(n)` time (`O(n log n)` via `n` point updates), `O(n)` space
- **Beats** prefix sums when the data changes

A prefix-sum array answers range queries in `O(1)` but must be rebuilt entirely — an `O(n)` operation — whenever a single value changes. When you need *both* fast queries and fast updates, you need a tree.

<a id="fenwick-tree"></a>

### Fenwick tree (binary indexed tree)

The most compact solution for prefix sums with point updates: one array, two loops of three lines each. Index `i` stores the sum of a block whose length is the lowest set bit of `i`, so walking by `i -= i & -i` visits `O(log n)` blocks that exactly tile the prefix.

```text
index: 1 2 3 4 5 6 7 8
                covers: [1] [1-2] [3] [1-4] [5] [5-6] [7] [1-8]
                | | | |
                +--- each node covers (i & -i) elements ending at i

                prefix(7) = tree[7] + tree[6] + tree[4] 7 -> 6 -> 4 -> 0 (3 steps)
                update(5) touches tree[5], tree[6], tree[8] 5 -> 6 -> 8 -> ... (3 steps)
```

**Q1**

*How do you implement a Fenwick Tree (Binary Indexed Tree) for dynamic prefix sums and point updates?*

#### 1. Fenwick tree
Store cumulative sums where node \(i\) covers \(i \ \& \ -i\) elements ending at \(i\), enabling prefix sum queries and point updates in \(O(\log n)\) time using bitwise jumps.


```python
class Fenwick:
    """Prefix sums with point updates, both O(log n). 1-indexed internally."""

    def __init__(self, n):
        self.n = n
        self.tree = [0] * (n + 1)

    def update(self, i, delta):
        """Add delta at index i (0-based). O(log n)."""
        i += 1
        while i <= self.n:
            self.tree[i] += delta
            i += i & -i             # jump to the next node that covers i

    def prefix(self, i):
        """Sum of the first i elements (0-based exclusive). O(log n)."""
        total = 0
        while i > 0:
            total += self.tree[i]
            i -= i & -i             # strip the lowest set bit
        return total

    def range_sum(self, lo, hi):
        """Inclusive [lo, hi]."""
        return self.prefix(hi + 1) - self.prefix(lo)

fw = Fenwick(8)
for i, v in enumerate([3, 1, 4, 1, 5, 9, 2, 6]):
    fw.update(i, v)
print(fw.range_sum(2, 5))       # 19
fw.update(3, 10)                # nums[3] becomes 11
print(fw.range_sum(2, 5))       # 29 - no rebuild needed

# Time Complexity: O(n) init (O(n log n) via n updates), O(log n) update/prefix/range_sum - __init__ allocates n + 1 zeros in O(n) (populating via n update calls takes O(n log n)); update and prefix jump via i & -i at most O(log n) times.
# Space Complexity: O(n) - Stores the 1-indexed array self.tree of length n + 1; update, prefix, and range_sum use O(1) extra space.
```

```javascript
class Fenwick {
  constructor(n) {
    this.n = n;
    this.tree = new Array(n + 1).fill(0);
  }

  update(i, delta) {                    // O(log n), i is 0-based
    for (let k = i + 1; k <= this.n; k += k & -k) this.tree[k] += delta;
  }

  prefix(i) {                           // sum of first i elements, O(log n)
    let total = 0;
    for (let k = i; k > 0; k -= k & -k) total += this.tree[k];
    return total;
  }

  rangeSum(lo, hi) {                    // inclusive
    return this.prefix(hi + 1) - this.prefix(lo);
  }
}

const fw = new Fenwick(8);
[3, 1, 4, 1, 5, 9, 2, 6].forEach((v, i) => fw.update(i, v));
console.log(fw.rangeSum(2, 5));         // 19
fw.update(3, 10);
console.log(fw.rangeSum(2, 5));         // 29

// Time Complexity: O(n) init (O(n log n) via n updates), O(log n) update/prefix/rangeSum - Constructor allocates n + 1 zeros in O(n) (seeding via n update calls takes O(n log n)); update, prefix, and rangeSum traverse O(log n) bit jumps.
// Space Complexity: O(n) - Allocates this.tree of length n + 1 while all query and update methods use O(1) scalar variables.
```

<a id="segment-tree"></a>

### Segment tree

**Q2**

*How do you implement an iterative Segment Tree supporting arbitrary associative range queries and point updates?*

#### 1. Iterative segment tree, any associative operation
More code than a Fenwick tree, but far more general: it works for *any* associative combine function — minimum, maximum, GCD, sum, bitwise OR — and supports range assignment with lazy propagation. The iterative bottom-up version below is short enough to memorise.


```python
class SegmentTree:
    """Point update, range query. O(n) build, O(log n) per operation.
    Pass any associative combine: min, max, gcd, sum, ..."""

    def __init__(self, values, combine=min, identity=float("inf")):
        self.n = len(values)
        self.combine = combine
        self.identity = identity
        # Leaves live at [n, 2n); internal node i has children 2i and 2i+1.
        self.tree = [identity] * self.n + list(values)
        for i in range(self.n - 1, 0, -1):
            self.tree[i] = combine(self.tree[2 * i], self.tree[2 * i + 1])

    def update(self, i, value):
        i += self.n
        self.tree[i] = value
        i //= 2
        while i:                        # repair the ancestors
            self.tree[i] = self.combine(self.tree[2 * i], self.tree[2 * i + 1])
            i //= 2

    def query(self, lo, hi):
        """Half-open [lo, hi). Walk up from both ends, folding as we go."""
        result = self.identity
        lo += self.n
        hi += self.n
        while lo < hi:
            if lo & 1:                  # lo is a right child - take it
                result = self.combine(result, self.tree[lo])
                lo += 1
            if hi & 1:                  # hi is a right child - take hi-1
                hi -= 1
                result = self.combine(result, self.tree[hi])
            lo //= 2
            hi //= 2
        return result

st = SegmentTree([5, 2, 8, 1, 9, 3], combine=min, identity=float("inf"))
print(st.query(1, 5))       # 1  -> min of [2, 8, 1, 9]
st.update(3, 7)
print(st.query(1, 5))       # 2

# Time Complexity: O(n) build, O(log n) update/query - __init__ copies n leaves and computes n - 1 internal nodes bottom-up in O(n); update climbs O(log n) ancestors and query folds at most two nodes per level.
# Space Complexity: O(n) - Stores the flat segment tree array self.tree of size 2n; iterative update and query use O(1) auxiliary space.
```

```javascript
class SegmentTree {
  constructor(values, combine = Math.min, identity = Infinity) {
    this.n = values.length;
    this.combine = combine;
    this.identity = identity;
    this.tree = [...new Array(this.n).fill(identity), ...values];
    for (let i = this.n - 1; i > 0; i--) {
      this.tree[i] = combine(this.tree[2 * i], this.tree[2 * i + 1]);
    }
  }

  update(i, value) {                    // O(log n)
    let k = i + this.n;
    this.tree[k] = value;
    for (k >>= 1; k > 0; k >>= 1) {
      this.tree[k] = this.combine(this.tree[2 * k], this.tree[2 * k + 1]);
    }
  }

  query(lo, hi) {                       // half-open [lo, hi), O(log n)
    let result = this.identity;
    let l = lo + this.n;
    let r = hi + this.n;
    while (l < r) {
      if (l & 1) result = this.combine(result, this.tree[l++]);
      if (r & 1) result = this.combine(result, this.tree[--r]);
      l >>= 1;
      r >>= 1;
    }
    return result;
  }
}

const st = new SegmentTree([5, 2, 8, 1, 9, 3]);
console.log(st.query(1, 5));            // 1
st.update(3, 7);
console.log(st.query(1, 5));            // 2

// Same class, different operation:
const sums = new SegmentTree([5, 2, 8, 1], (a, b) => a + b, 0);
console.log(sums.query(0, 4));          // 16

// Time Complexity: O(n) build, O(log n) update/query - Constructor builds the 2n-node array bottom-up in O(n); update shifts k >>= 1 across O(log n) ancestors and query halves l and r over O(log n) levels.
// Space Complexity: O(n) - Allocates this.tree of exact length 2n while iterative update and query use O(1) extra scalar variables.
```

**Q3**

*Design a structure over an integer array supporting two operations, both efficient and interleaved arbitrarily: `update(i, value)` sets one element, and `sumRange(i, j)` returns the sum of an inclusive range.*

#### 1. Mutable range sum
The trap is picking one extreme. A plain array makes `update` `O(1)` but `sumRange` `O(n)`; a prefix-sum array flips it — `O(1)` queries but an `O(n)` rebuild on every write. If the question interleaves both, either choice is `O(n)` per operation overall.

A Fenwick tree balances them at `O(log n)` each. One wrinkle: it stores *deltas*, so to *set* a value you must add the difference from the current one — which means keeping the plain array alongside it.


```python
class NumArray:
    """Both operations O(log n). Uses the Fenwick class from above."""

    def __init__(self, nums):
        self.nums = list(nums)          # keep the raw values...
        self.tree = Fenwick(len(nums))  # ...because Fenwick stores DELTAS
        for i, value in enumerate(nums):
            self.tree.update(i, value)

    def update(self, i, value):
        delta = value - self.nums[i]    # convert "set" into "add this much"
        self.nums[i] = value
        self.tree.update(i, delta)

    def sum_range(self, i, j):
        return self.tree.range_sum(i, j)

arr = NumArray([1, 3, 5])
print(arr.sum_range(0, 2))      # 9
arr.update(1, 2)                # [1, 2, 5]
print(arr.sum_range(0, 2))      # 8

# Time Complexity: O(n log n) init, O(log n) update/sum_range - __init__ copies nums and executes n Fenwick updates in O(n log n); update computes delta and updates Fenwick in O(log n), and sum_range runs two O(log n) prefix sums.
# Space Complexity: O(n) - Stores self.nums (length n) alongside self.tree (Fenwick array of length n + 1); update and sum_range use O(1) extra memory.
```

```javascript
class NumArray {                    // both operations O(log n)
  constructor(nums) {
    this.nums = [...nums];          // keep raw values...
    this.tree = new Fenwick(nums.length);   // ...Fenwick stores DELTAS
    nums.forEach((value, i) => this.tree.update(i, value));
  }

  update(i, value) {
    const delta = value - this.nums[i];     // turn "set" into "add"
    this.nums[i] = value;
    this.tree.update(i, delta);
  }

  sumRange(i, j) {
    return this.tree.rangeSum(i, j);
  }
}

const arr = new NumArray([1, 3, 5]);
console.log(arr.sumRange(0, 2));    // 9
arr.update(1, 2);                   // [1, 2, 5]
console.log(arr.sumRange(0, 2));    // 8

// Time Complexity: O(n log n) init, O(log n) update/sumRange - Constructor clones nums and calls this.tree.update n times in O(n log n); update and sumRange each delegate to O(log n) Fenwick tree methods.
// Space Complexity: O(n) - Retains both this.nums (length n) and this.tree (length n + 1); update and sumRange require O(1) extra space.
```

<a id="47-string-algorithms"></a>

## 47. String Algorithms

- **Naive search** `O(n·m)` time, `O(1)` space
- **KMP** `O(n + m)` time, `O(m)` space
- **Rabin-Karp** `O(n + m)` expected (`O(n·m)` worst), `O(1)` rolling-hash space

Naive substring search restarts from scratch after every mismatch, re-examining characters it has already seen. The classic algorithms all remove that waste in different ways.

<a id="kmp"></a>

### Knuth-Morris-Pratt

KMP precomputes, for each prefix of the pattern, the length of the longest proper prefix that is also a suffix — the "failure function". On a mismatch it slides the pattern by exactly the right amount instead of by one, so the text pointer never moves backwards. Total time `O(n + m)`.

```text
pattern: A B A B C
                LPS: 0 0 1 2 0 lps[i] = longest proper prefix of pattern[0..i] that is also a suffix

                text: A B A B A B C
                pattern: A B A B C
                ^ mismatch at pattern index 4; lps[3] = 2
                so keep the matched "AB" and resume comparing at pattern index 2 —
                the text pointer NEVER goes backwards.
```

**Q1**

*How does the Knuth-Morris-Pratt (KMP) algorithm achieve O(n + m) substring search?*

#### 1. KMP — failure table and search
Precompute the longest proper prefix that is also a suffix (LPS table) for each prefix of the pattern. On a mismatch, use the LPS value to shift the pattern without ever decrementing the text pointer.


```python
def build_lps(pattern):
    """lps[i] = length of the longest proper prefix of pattern[:i+1]
    that is also a suffix of it. O(m)."""
    lps = [0] * len(pattern)
    length = 0
    i = 1
    while i < len(pattern):
        if pattern[i] == pattern[length]:
            length += 1
            lps[i] = length
            i += 1
        elif length:
            length = lps[length - 1]    # fall back, do not restart
        else:
            lps[i] = 0
            i += 1
    return lps

def kmp_search(text, pattern):
    """All start indices of pattern in text. O(n + m) time, O(m) aux space."""
    if not pattern:
        return []
    lps = build_lps(pattern)
    matches = []
    j = 0                               # index into pattern

    for i, ch in enumerate(text):       # i never goes backwards
        while j and ch != pattern[j]:
            j = lps[j - 1]              # slide the pattern, keep the overlap
        if ch == pattern[j]:
            j += 1
        if j == len(pattern):
            matches.append(i - j + 1)
            j = lps[j - 1]              # continue for overlapping matches

    return matches

print(kmp_search("ABABDABACDABABCABAB", "ABABCABAB"))   # [10]

# Time Complexity: O(n + m) - build_lps builds the pattern failure table in amortized O(m) steps, and kmp_search scans text (length n) once with amortized O(1) lps fallbacks per character.
# Space Complexity: O(m) auxiliary (O(n + m) including matches output) - Allocates the lps list of length m = len(pattern) in auxiliary memory, plus the matches output list of up to O(n) indices.
```

```javascript
function buildLps(pattern) {            // O(m)
  const lps = new Array(pattern.length).fill(0);
  let length = 0;
  let i = 1;
  while (i < pattern.length) {
    if (pattern[i] === pattern[length]) lps[i++] = ++length;
    else if (length) length = lps[length - 1];   // fall back, do not restart
    else lps[i++] = 0;
  }
  return lps;
}

function kmpSearch(text, pattern) {     // O(n + m) time, O(m) aux space
  if (!pattern) return [];
  const lps = buildLps(pattern);
  const matches = [];
  let j = 0;

  for (let i = 0; i < text.length; i++) {   // i never moves backwards
    while (j && text[i] !== pattern[j]) j = lps[j - 1];
    if (text[i] === pattern[j]) j++;
    if (j === pattern.length) {
      matches.push(i - j + 1);
      j = lps[j - 1];                   // allow overlapping matches
    }
  }
  return matches;
}

console.log(kmpSearch("ABABDABACDABABCABAB", "ABABCABAB"));  // [10]

// Time Complexity: O(n + m) - buildLps computes the length-m failure table in amortized O(m) time, and kmpSearch advances i across n text characters with amortized O(1) j fallbacks.
// Space Complexity: O(m) auxiliary (O(n + m) including matches output) - Allocates the lps array of size m = pattern.length as auxiliary workspace, plus the matches output array.
```

<a id="rabin-karp"></a>

### Rabin-Karp — the rolling hash

A completely different escape from the same waste. Instead of being clever about mismatches, compare a cheap **hash** of each window against the pattern's hash. The trick is that the hash rolls in `O(1)`: drop the leftmost character's contribution, shift, add the new one — no need to re-read the window.

**Q2**

*How does the Rabin-Karp algorithm use rolling hashes for substring search?*

#### 1. Rabin-Karp substring search
Hashes can collide, so a hit must always be verified against the real substring. That keeps it correct, and with a decent modulus collisions are rare enough that the expected cost stays `O(n + m)`.


```python
def rabin_karp(text, pattern, base=256, mod=1_000_000_007):
    """Rolling hash: O(n + m) expected time (O(n*m) worst), O(m) slice space on hit."""
    n, m = len(text), len(pattern)
    if m > n:
        return []

    high = pow(base, m - 1, mod)        # value of the leading digit
    pattern_hash = text_hash = 0
    for i in range(m):
        pattern_hash = (pattern_hash * base + ord(pattern[i])) % mod
        text_hash = (text_hash * base + ord(text[i])) % mod

    matches = []
    for i in range(n - m + 1):
        # Hash equality can be a collision, so always verify the substring.
        if text_hash == pattern_hash and text[i:i + m] == pattern:
            matches.append(i)
        if i < n - m:
            # Roll: drop the leftmost character, append the next one. O(1).
            text_hash = ((text_hash - ord(text[i]) * high) * base
                         + ord(text[i + m])) % mod
    return matches

print(rabin_karp("abracadabra", "abra"))                # [0, 7]

# Time Complexity: O(n + m) expected, O(n * m) worst case - Computes initial length-m hashes in O(m) and rolls across n - m + 1 windows in O(1) each; O(m) slice verification runs only on hash hits (up to O(n * m) if every window matches or collides).
# Space Complexity: O(1) rolling state, O(m) temporary slice on hash hit (plus O(k) output) - Rolling hash integers take O(1) space, text[i:i + m] allocates a temporary length-m substring on hash hits, and matches stores k found positions.
```

```javascript
function rabinKarp(text, pattern, base = 256n, mod = 1000000007n) {
  const n = text.length;
  const m = pattern.length;
  if (m > n) return [];

  let high = 1n;
  for (let i = 0; i < m - 1; i++) high = (high * base) % mod;

  let patternHash = 0n;
  let textHash = 0n;
  for (let i = 0; i < m; i++) {
    patternHash = (patternHash * base + BigInt(pattern.charCodeAt(i))) % mod;
    textHash = (textHash * base + BigInt(text.charCodeAt(i))) % mod;
  }

  const matches = [];
  for (let i = 0; i + m <= n; i++) {
    // Verify on a hash hit - collisions are possible.
    if (textHash === patternHash && text.slice(i, i + m) === pattern) matches.push(i);
    if (i + m < n) {
      textHash = (textHash - BigInt(text.charCodeAt(i)) * high) * base
        + BigInt(text.charCodeAt(i + m));
      textHash = ((textHash % mod) + mod) % mod;   // keep it non-negative
    }
  }
  return matches;
}

console.log(rabinKarp("abracadabra", "abra"));               // [0, 7]

// Time Complexity: O(n + m) expected, O(n * m) worst case - Computes high and initial hashes in O(m) and rolls the BigInt hash across n - m + 1 windows in O(1) per step; text.slice(i, i + m) === pattern costs O(m) only on hash hits.
// Space Complexity: O(1) rolling state, O(m) temporary slice on hash hit (plus O(k) output) - Maintains O(1) scalar BigInt rolling state, creates an up-to-O(m) substring slice when verifying hash hits, and stores k match indices in matches.
```

<a id="palindromes"></a>

### Palindromes: expand around centres

**Q3**

*How do you find the longest palindromic substring by expanding around centers?*

#### 1. Longest palindromic substring
Every palindrome has a centre — either a character (odd length) or a gap between two characters (even length). There are `2n − 1` centres, and expanding each is `O(n)`, giving `O(n²)` time and `O(1)` auxiliary space — beating the `O(n³)` brute force. Manacher's algorithm reaches `O(n)` but is rarely required.


```python
def longest_palindrome(s):
    """O(n^2) time, O(1) space. Try every possible centre."""
    if not s:
        return ""
    best_start, best_len = 0, 1

    def expand(lo, hi):
        nonlocal best_start, best_len
        while lo >= 0 and hi < len(s) and s[lo] == s[hi]:
            lo -= 1
            hi += 1
        length = hi - lo - 1            # we overshot by one on both sides
        if length > best_len:
            best_start, best_len = lo + 1, length

    for i in range(len(s)):
        expand(i, i)        # odd-length palindromes centred on a character
        expand(i, i + 1)    # even-length palindromes centred on a gap

    return s[best_start:best_start + best_len]

print(longest_palindrome("babad"))      # 'bab' (or 'aba')
print(longest_palindrome("cbbd"))       # 'bb'

# Time Complexity: O(n^2) - Expands outward from 2n odd and even centers across n = len(s) indices, performing up to O(n) character comparisons per center.
# Space Complexity: O(1) auxiliary (O(n) for returned substring) - Tracks only scalar indices (lo, hi, best_start, best_len) during expansion and slices the winning substring once at return.
```

```javascript
function longestPalindrome(s) {         // O(n^2) time, O(1) space
  if (!s) return "";
  let bestStart = 0;
  let bestLen = 1;

  const expand = (lo, hi) => {
    while (lo >= 0 && hi < s.length && s[lo] === s[hi]) {
      lo--;
      hi++;
    }
    const length = hi - lo - 1;         // overshot by one on each side
    if (length > bestLen) {
      bestStart = lo + 1;
      bestLen = length;
    }
  };

  for (let i = 0; i < s.length; i++) {
    expand(i, i);                       // odd length
    expand(i, i + 1);                   // even length
  }
  return s.slice(bestStart, bestStart + bestLen);
}

console.log(longestPalindrome("babad"));   // 'bab'
console.log(longestPalindrome("cbbd"));    // 'bb'

// Time Complexity: O(n^2) - Calls expand(i, i) and expand(i, i + 1) for each of the n indices, expanding up to O(n) matching pairs per center.
// Space Complexity: O(1) auxiliary (O(n) for returned substring) - Uses only scalar index variables during center expansion and allocates the output slice of length at most n once at the end.
```

<a id="48-intervals-and-sweep-line"></a>

## 48. Intervals & Sweep Line

- **Cost** `O(n log n)` time (the sort dominates), `O(n)` space for events/output
- **First move** sort by start, or split into events

Interval problems — meeting rooms, calendar booking, merging ranges, skyline — all begin the same way: **sort**. Sorting by start time makes overlaps adjacent; splitting each interval into a `+1` event at its start and a `−1` event at its end lets you sweep a line across the timeline and track how many intervals are active at once.

```text
intervals: [1,3] [2,6] [8,10] [15,18]

                sorted by start, then merge:
                [1,3] current = [1,3]
                [2,6] starts at 2 <= 3 -> overlap: extend to [1,6]
                [8,10] starts at 8 > 6 -> gap: emit [1,6], current = [8,10]
                [15,18] starts at 15 > 10 -> gap: emit [8,10], current = [15,18]

                result: [1,6] [8,10] [15,18]
```

**Q1**

*How do you merge overlapping intervals?*

#### 1. Merging overlapping intervals
Sort intervals by start time. Iterate through them, merging the current interval with the previous one if its start is \(\le\) the previous interval's end, or appending a new interval if there is a gap.


```python
def merge_intervals(intervals):
    """Combine every overlapping pair. O(n log n) time, O(n) space."""
    if not intervals:
        return []
    intervals = sorted(intervals)       # by start, then end
    merged = [list(intervals[0])]

    for start, end in intervals[1:]:
        if start <= merged[-1][1]:      # overlaps the current block
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end]) # disjoint - start a new block
    return merged

print(merge_intervals([[1, 3], [2, 6], [8, 10], [15, 18]]))
# [[1, 6], [8, 10], [15, 18]]

# Time Complexity: O(n log n) - Sorting n intervals with sorted(intervals) takes O(n log n) time, followed by a single O(n) merge scan.
# Space Complexity: O(n) - sorted(intervals) and intervals[1:] allocate O(n) auxiliary lists alongside the merged output list of up to n intervals.
```

```javascript
function mergeIntervals(intervals) {    // O(n log n) time, O(n) space
  if (!intervals.length) return [];
  const sorted = [...intervals].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const merged = [[...sorted[0]]];

  for (let i = 1; i < sorted.length; i++) {
    const [start, end] = sorted[i];
    const last = merged.at(-1);
    if (start <= last[1]) last[1] = Math.max(last[1], end);   // overlap
    else merged.push([start, end]);                            // gap
  }
  return merged;
}

console.log(mergeIntervals([[1, 3], [2, 6], [8, 10], [15, 18]]));
// [[1,6],[8,10],[15,18]]

// Time Complexity: O(n log n) - Cloning and sorting the n intervals takes O(n log n) time, followed by one O(n) linear pass to merge overlaps.
// Space Complexity: O(n) - Allocates the sorted shallow copy [...intervals] of length n (plus sort workspace) and the merged output array.
```

**Q2**

*How do you insert an interval into an already sorted list of non-overlapping intervals in O(n) time?*

#### 1. Inserting into a sorted interval list
If the list is *already* sorted and non-overlapping, inserting one new interval does not need a re-sort at all — a single `O(n)` pass in three phases: copy everything that ends before the new one starts, absorb everything that touches it, then copy the rest.


```python
def insert_interval(intervals, new):
    """Insert into an already-sorted, non-overlapping list. O(n) time & space."""
    out, i, n = [], 0, len(intervals)
    start, end = new

    while i < n and intervals[i][1] < start:     # entirely before
        out.append(intervals[i]); i += 1
    while i < n and intervals[i][0] <= end:      # overlapping - absorb
        start = min(start, intervals[i][0])
        end = max(end, intervals[i][1])
        i += 1
    out.append([start, end])
    out.extend(intervals[i:])                   # entirely after
    return out

print(insert_interval([[1, 3], [6, 9]], [2, 5]))    # [[1, 5], [6, 9]]

# Time Complexity: O(n) - Pointer i traverses the n pre-sorted intervals at most once across the before, overlapping, and trailing suffix phases.
# Space Complexity: O(n) - Builds the new out list of up to n + 1 intervals and creates a temporary tail slice intervals[i:] of up to n elements.
```

```javascript
function insertInterval(intervals, [start, end]) {   // O(n) time & space
  const out = [];
  let i = 0;
  let lo = start;
  let hi = end;

  while (i < intervals.length && intervals[i][1] < lo) out.push(intervals[i++]);
  while (i < intervals.length && intervals[i][0] <= hi) {
    lo = Math.min(lo, intervals[i][0]);
    hi = Math.max(hi, intervals[i][1]);
    i++;
  }
  out.push([lo, hi]);
  return [...out, ...intervals.slice(i)];
}

console.log(insertInterval([[1, 3], [6, 9]], [2, 5]));   // [[1,5],[6,9]]

// Time Complexity: O(n) - Advances index i once across the n pre-sorted intervals through prefix copy, overlap absorption, and suffix copy.
// Space Complexity: O(n) - Allocates out, intervals.slice(i), and the spread return array containing up to n + 1 intervals.
```

**Q3**

*How do you find the maximum number of concurrent intervals using a sweep-line algorithm (Meeting Rooms II)?*

#### 1. Sweep line — peak concurrency
Rather than manipulating intervals as objects, split each into a `+1` arrival and a `−1` departure, sort all the events, and run a counter along the timeline.


```python
def max_concurrent(intervals):
    """Peak number of simultaneous intervals - the sweep line. O(n log n) time, O(n) space."""
    events = []
    for start, end in intervals:
        events.append((start, 1))       # someone arrives
        events.append((end, -1))        # someone leaves
    # Ends sort before starts at the same instant, so touching intervals
    # ([1,2] and [2,3]) do not count as overlapping.
    events.sort(key=lambda e: (e[0], e[1]))

    active = best = 0
    for _, delta in events:
        active += delta
        best = max(best, active)
    return best

print(max_concurrent([[0, 30], [5, 10], [15, 20]]))     # 2

# Time Complexity: O(n log n) - Creates 2n start/end event tuples in O(n), sorts them in O(n log n) time, and sweeps through all 2n events in O(n).
# Space Complexity: O(n) - Allocates the events list of 2n tuples plus O(n) Timsort auxiliary memory.
```

```javascript
function maxConcurrent(intervals) {     // sweep line, O(n log n) time, O(n) space
  const events = [];
  for (const [start, end] of intervals) {
    events.push([start, 1]);            // arrival
    events.push([end, -1]);             // departure
  }
  events.sort((a, b) => a[0] - b[0] || a[1] - b[1]);   // ends before starts

  let active = 0;
  let best = 0;
  for (const [, delta] of events) best = Math.max(best, (active += delta));
  return best;
}

console.log(maxConcurrent([[0, 30], [5, 10], [15, 20]]));   // 2

// Time Complexity: O(n log n) - Builds 2n arrival/departure events in O(n), sorts them in O(n log n) time, and sweeps a running counter in O(n).
// Space Complexity: O(n) - Stores 2n two-element event pairs in the events array (plus sort workspace).
```

<a id="49-complexity-cheat-sheet"></a>

## 49. Complexity Cheat Sheet

These are the numbers to be able to recite. Everything is average case unless noted.

<a id="data-structure-costs"></a>

### Data structures

| Structure | Access | Search | Insert | Delete | Space |
| --- | --- | --- | --- | --- | --- |
| Array (dynamic) | `O(1)` | `O(n)` | `O(n)` / `O(1)` amortized at end | `O(n)` / `O(1)` at end | `O(n)` |
| Singly linked list | `O(n)` | `O(n)` | `O(1)` at head / after known node | `O(1)` at head / after known node | `O(n)` |
| Stack / queue / deque | `O(n)` | `O(n)` | `O(1)` at ends | `O(1)` at ends | `O(n)` |
| Hash map / set | — | `O(1)` avg, `O(n)` worst | `O(1)` amortized avg, `O(n)` worst | `O(1)` avg, `O(n)` worst | `O(n)` |
| Binary search tree | `O(h)` (`O(n)` worst) | `O(h)` (`O(n)` worst) | `O(h)` (`O(n)` worst) | `O(h)` (`O(n)` worst) | `O(n)` |
| Balanced BST (AVL, RB) | `O(log n)` | `O(log n)` | `O(log n)` | `O(log n)` | `O(n)` |
| Binary heap | `O(1)` min/max | `O(n)` | `O(log n)` (Build `O(n)`) | `O(log n)` min/max | `O(n)` |
| Trie | `O(L)` | `O(L)` | `O(L)` | `O(L)` | `O(alphabet · total)` |
| Union-Find | — | `O(α(n))` find | `O(α(n))` union | not supported | `O(n)` |
| Fenwick / segment tree | Range Query `O(log n)` | — | Point Update `O(log n)` (Build `O(n)`) | — (fixed size) | `O(n)` |

<a id="sorting-costs"></a>

### Sorting algorithms

| Algorithm | Best | Average | Worst | Space | Stable |
| --- | --- | --- | --- | --- | --- |
| Bubble | `O(n)` | `O(n²)` | `O(n²)` | `O(1)` | yes |
| Selection | `O(n²)` | `O(n²)` | `O(n²)` | `O(1)` | no |
| Insertion | `O(n)` | `O(n²)` | `O(n²)` | `O(1)` | yes |
| Merge | `O(n log n)` | `O(n log n)` | `O(n log n)` | `O(n)` | yes |
| Quick | `O(n log n)` | `O(n log n)` | `O(n²)` | `O(log n)` avg (`O(n)` worst) | no |
| Heap | `O(n log n)` | `O(n log n)` | `O(n log n)` | `O(1)` | no |
| Timsort (built-in) | `O(n)` | `O(n log n)` | `O(n log n)` | `O(n)` | yes |
| Counting | `O(n + k)` | `O(n + k)` | `O(n + k)` | `O(n + k)` | yes |
| Radix | `O(d(n + b))` | `O(d(n + b))` | `O(d(n + b))` | `O(n + b)` | yes |

<a id="graph-costs"></a>

### Graph algorithms

| Algorithm | Time | Space | Use it for |
| --- | --- | --- | --- |
| BFS / DFS | `O(V + E)` | `O(V)` | reachability, components, unweighted shortest path |
| Topological sort | `O(V + E)` | `O(V)` | dependency ordering, cycle detection in a digraph |
| Dijkstra (binary heap) | `O((V + E) log V)` | `O(V + E)` (lazy heap) / `O(V)` | shortest path, non-negative weights |
| Bellman-Ford | `O(V · E)` | `O(V)` | negative weights, negative-cycle detection |
| Floyd-Warshall | `O(V³)` | `O(V²)` | all-pairs shortest paths, transitive closure |
| Kruskal | `O(E log E)` | `O(V + E)` | MST on sparse graphs |
| Prim (binary heap / array) | `O((V + E) log V)` / `O(V²)` | `O(V + E)` / `O(V)` | MST: binary heap on sparse graphs, `O(V²)` array scan on dense graphs |

<a id="input-size-guide"></a>

### Reading the constraints

1. `n ≤ 10` — `O(n!)` permutations are fine.
2. `n ≤ 20` — `O(2ⁿ)` / `O(n · 2ⁿ)`: subsets, bitmask DP.
3. `n ≤ 100` — `O(n³)`: Floyd-Warshall, interval DP.
4. `n ≤ 1,000` — `O(n²)`: nested loops, 2-D DP.
5. `n ≤ 100,000` — `O(n log n)`: sorting, heaps, binary search, segment trees.
6. `n ≤ 1,000,000` — `O(n)` or `O(n log n)` only: hashing, two pointers, sliding window, prefix sums.
7. `n ≥ 10⁹` — `O(log n)` or `O(1)`: binary search on the answer, maths.

<a id="50-pattern-recognition-playbook"></a>

## 50. Pattern Recognition Playbook

Most problems are variations on about fifteen patterns. This section is the mapping from what a problem *says* to what you should *reach for*.

- **"Sorted array" + pair/triplet** Two pointers from both ends. Sort first if it is not sorted and the order does not matter.
- **"Contiguous subarray/substring"** Sliding window for positives; prefix sums with a hash map when negatives are allowed.
- **"Have I seen this before?"** Hash set or map. Turns `O(n²)` time into `O(n)` average time using `O(n)` space.
- **"Top k" / "k-th largest"** Heap of size `k` (`O(n log k)` time, `O(k)` space; min-heap for largest), or quickselect for `O(n)` average time (`O(n²)` worst) and `O(1)` space.
- **"Next greater / smaller element"** Monotonic stack. Also spans, histograms, rain water.
- **"Sliding window max/min"** Monotonic deque.
- **"Shortest path, unweighted"** BFS. Weighted and non-negative? Dijkstra. Negative? Bellman-Ford.
- **"Dependencies / prerequisites"** Topological sort on a DAG.
- **"Connected / grouped / islands"** DFS flood fill or Union-Find.
- **"All combinations / permutations"** Backtracking with pruning.
- **"How many ways" / "min or max cost"** Dynamic programming.
- **"Minimise the maximum"** Binary search on the answer with a feasibility check.
- **"Prefix / autocomplete"** Trie.
- **"Overlapping ranges"** Sort by start and merge, or a sweep line of +1/−1 events.
- **"In place, O(1) space"** Two pointers, in-place reversal, or index-as-hash marking.
- **"Cycle in a list or sequence"** Floyd's fast and slow pointers.
- **"Range query with updates"** Fenwick or segment tree. Static data? Prefix sums.
- **"Linked list, one pass"** Dummy head plus fast/slow pointers.

<a id="a-method-for-attacking-a-problem"></a>

### A method for attacking any problem

1. **Restate it** in your own words and confirm the inputs, outputs and edge cases. Empty input, one element, duplicates, negatives, and the maximum size.
2. **Write the brute force** — even just out loud. It gives you a correctness baseline and a complexity to beat.
3. **Find the waste.** What is being recomputed? What information is thrown away between iterations? The optimisation almost always comes from caching that information in a better structure.
4. **Match the pattern** from the list above.
5. **Verify on a small example by hand** before writing more code, especially the boundaries.
6. **State the complexity** of what you wrote, in time and in space.

> **Key idea**
>
> The single most transferable skill here is step 3. Two pointers, sliding window, prefix sums, memoisation, monotonic stacks and hash maps are all the same move: *notice that you are throwing away work between iterations, and keep it instead.*

<a id="51-practice-roadmap"></a>

## 51. Practice Roadmap

Reading this page will not make you good at algorithms any more than reading about swimming makes you a swimmer. Here is an order of practice that builds on itself.

<a id="phase-1"></a>

### Phase 1 — fluency with the basics

1. Arrays and strings: reverse in place, rotate, remove duplicates, valid palindrome, group anagrams.
2. Hashing: two sum, first unique character, contains duplicate, longest consecutive sequence.
3. Two pointers and sliding window: container with most water, longest substring without repeats, minimum window substring.
4. Stacks: valid parentheses, min stack, daily temperatures, evaluate reverse Polish notation.

<a id="phase-2"></a>

### Phase 2 — structures and recursion

1. Linked lists: reverse, merge two sorted, detect cycle, remove `n`-th from end, LRU cache.
2. Trees: all four traversals, maximum depth, validate a BST, lowest common ancestor, level-order.
3. Heaps: `k`-th largest, merge `k` sorted lists, top `k` frequent, median of a data stream.
4. Binary search: classic, first/last position, search in a rotated array, minimise the maximum.

<a id="phase-3"></a>

### Phase 3 — graphs and search

1. Grids as graphs: number of islands, rotting oranges, word search, surrounded regions.
2. Traversal: clone a graph, course schedule (topological sort), word ladder.
3. Weighted: network delay time (Dijkstra), cheapest flight within `k` stops, MST.
4. Backtracking: subsets, permutations, combination sum, N-Queens, Sudoku solver.

<a id="phase-4"></a>

### Phase 4 — dynamic programming and the rest

1. 1-D: climbing stairs, house robber, coin change, longest increasing subsequence, word break.
2. 2-D: unique paths, edit distance, longest common subsequence, 0/1 knapsack, regular expression matching.
3. Advanced structures: trie with autocomplete, Union-Find problems, Fenwick or segment tree.
4. Everything else: bit manipulation, intervals, sweep line, string matching.

<a id="how-to-practise"></a>

### How to practise so it sticks

1. **Time-box.** Twenty-five minutes of genuine effort, then read the solution. Struggling for three hours teaches you far less than reading a good solution and re-solving it from scratch the next day.
2. **Re-solve, do not re-read.** A problem is learned when you can write the solution without looking, a week later.
3. **Keep a mistake log.** Off-by-one in binary search, forgetting the visited set, mutating while iterating. Patterns in your own errors are more valuable than any problem list.
4. **Say the complexity out loud** after every solution, for both time and space.
5. **Prefer depth over volume.** Fifty problems understood thoroughly beat five hundred skimmed.

> *"Bad programmers worry about the code. Good programmers worry about data structures and their relationships."* — Linus Torvalds

<a id="where-to-go-next"></a>

### Where to go next

1. 📚 Browse all guides in the [DSA Courses catalog](dsa-courses.html).
2. 📖 [CP-Algorithms](https://cp-algorithms.com/) — rigorous write-ups of the advanced material.
3. 📖 *The Algorithm Design Manual* (Skiena) — the best book for building intuition about which algorithm to use.
4. 🧠 [LeetCode](https://leetcode.com/) and [Codeforces](https://codeforces.com/) — for the repetitions.

---

TechToday Study Library — Data Structures & Algorithms
