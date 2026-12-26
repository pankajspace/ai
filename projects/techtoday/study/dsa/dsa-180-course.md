<!--
Source: dsa-180-course.html
Title: DSA 180 Course | TechToday
Description: Every problem of Striver’s 180 in the same order, grouped by pattern: arrays, hashing, binary search, sliding window, backtracking, linked lists, stacks, greedy, heaps, trees, BSTs, graphs, dynamic programming, tries, strings, bits and primes.
Theme-color: #0b0d10
Stylesheets: dsa-study.css, ../../site-header.css
Scripts: dsa-a2z-walk.js, dsa-study.js
Body-class: is-all is-a2z is-dsa180
Back-href: dsa-courses.html
Back-label: DSA Courses
Footer: DSA 180 Course
-->

Navigation: [TechToday](../../index.html) · [← DSA Courses](dsa-courses.html)

<a id="dsa-180-course"></a>

# DSA 180

Follow Striver’s 180 in the same order and with the same sections: the interview problems that go one step deeper, grouped by pattern. Open any topic, solution or animation: every solution is written in JavaScript and Python, and every animation replays a real run of that code line by line.

<a id="table-of-contents"></a>

## Table of Contents

*Unit 1 — Arrays*

1. [Linear Scan](#1-linear-scan)
2. [Two Pointers](#2-two-pointers)
3. [Divide and Conquer](#3-divide-and-conquer)

*Unit 2 — Hashing*

4. [Hashing & Prefix Sums](#4-hashing-prefix-sums)

*Unit 3 — Binary Search*

5. [Binary Search](#5-binary-search)
6. [Search on Answer](#6-search-on-answer)
7. [Partition Search](#7-partition-search)

*Unit 4 — Sliding Window and Two Pointers*

8. [Sliding Window](#8-sliding-window)
9. [Counting Windows](#9-counting-windows)

*Unit 5 — Recursion and Backtracking*

10. [Subsets & Combinations](#10-subsets-combinations)
11. [Backtracking](#11-backtracking)

*Unit 6 — Linked List*

12. [Fast & Slow Pointers](#12-fast-slow-pointers)
13. [Reversal & Rewiring](#13-reversal-rewiring)

*Unit 7 — Stack and Queues*

14. [Monotonic Stack / Queue](#14-monotonic-stack-queue)
15. [Data Structure Design](#15-data-structure-design)

*Unit 8 — Greedy Algorithms*

16. [Greedy](#16-greedy)
17. [Intervals & Scheduling](#17-intervals-scheduling)

*Unit 9 — Heaps*

18. [Heap / Priority Queue](#18-heap-priority-queue)

*Unit 10 — Binary Trees*

19. [BFS](#19-bfs)
20. [DFS / Tree DP](#20-dfs-tree-dp)

*Unit 11 — Binary Search Trees*

21. [Inorder Traversal](#21-inorder-traversal)

*Unit 12 — Graphs*

22. [BFS / DFS](#22-bfs-dfs)
23. [Ordering & Connectivity](#23-ordering-connectivity)
24. [Shortest Path](#24-shortest-path)
25. [DSU / MST](#25-dsu-mst)

*Unit 13 — Dynamic Programming*

26. [State Transition DP](#26-state-transition-dp)
27. [Knapsack DP](#27-knapsack-dp)
28. [Sequence DP](#28-sequence-dp)
29. [Partition DP](#29-partition-dp)

*Unit 14 — Tries*

30. [Trie](#30-trie)

*Unit 15 — Strings*

31. [String Matching](#31-string-matching)

*Unit 16 — Bit Manipulation*

32. [Bit Manipulation](#32-bit-manipulation)

*Unit 17 — Mathematics*

33. [Number Theory](#33-number-theory)

---

<a id="unit-1"></a>

## Unit 1 — Arrays

One pass with the right memory, two pointers that work in place, and merge sort as a counting tool.

---

<a id="1-linear-scan"></a>

## 1. Linear Scan

### Theory

Go through the array once and carry a small piece of information from item to item. The whole difficulty is choosing what to remember.

1. **Decide what to remember**: a sum, a count, the previous item, or two positions.
2. **Choose its start value**: `0` for sums and counts, the first item for comparisons.
3. **Update it in the loop**, then return it.

<a id="1-linear-scan-what-to-carry"></a>

#### What to carry

1. **Cancel pairs**: the majority survives when different items remove each other.
2. **More than n / 3**: at most two values can do that, so vote with two candidates.
3. **Drop what cannot help**: a negative running sum never helps the next subarray (Kadane).
4. **Products**: a negative number turns the smallest product into the largest, so keep both.

```javascript
function runningBest(nums) {
    const wallet = [];
    let sum = 0;
    for (const x of nums) {
        sum = Math.max(sum + x, x);   // continue, or start again here
        wallet.push(sum);
    }
    return wallet;
}

console.log(runningBest([2, -5, 4, 1]));  // [ 2, -3, 4, 5 ]
```

```python
def running_best(nums):
    wallet = []
    total = 0
    for x in nums:
        total = max(total + x, x)   # continue, or start again here
        wallet.append(total)
    return wallet

print(running_best([2, -5, 4, 1]))  # [2, -3, 4, 5]
```

> **Interactive animation:** `code 16-c1`

> **Analogy** 📦
>
> **Picture it — a debt**
>
> In Kadane's algorithm the running sum is your wallet. As long as it is positive, take it along. As soon as it is below zero, it is a debt: leave it behind and start again with an empty wallet.

> **Tip**
>
> Say the brute force first and its complexity. Then name the repeated work. The optimal solution always removes exactly that.

> **Warning**
>
> In voting with two candidates, check the candidates **before** the empty slots. Otherwise the same value can fill both slots.

> **Key idea**
>
> One pass, one remembered value. Say in one sentence what the variable means after `i` items, and the loop is correct.

### Questions

1. Majority Element-I (Core)

Return the item that appears **more than** `n / 2` times. It always exists.

```text
[2, 2, 1, 1, 1, 2, 2] -> 2
```

<a id="1-linear-scan-q1-count-in-a-map"></a>

#### 1. Count in a map **T(N), S(N)**

Count, and return as soon as one counter passes half of the length.

```javascript
// Approach: Count in a map
function majority(nums) {
    const count = new Map();
    for (const x of nums) {
        const c = (count.get(x) ?? 0) + 1;
        if (c > nums.length / 2) return x;
        count.set(x, c);
    }
    return -1;
}

console.log(majority([2, 2, 1, 1, 1, 2, 2]));  // 2

// Time Complexity: O(N) - one pass
// Space Complexity: O(N) - one entry per different value
```

```python
# Approach: Count in a map
def majority(nums):
    count = {}
    for x in nums:
        c = count.get(x, 0) + 1
        if c > len(nums) / 2:
            return x
        count[x] = c
    return -1

print(majority([2, 2, 1, 1, 1, 2, 2]))  # 2

# Time Complexity: O(N) - one pass
# Space Complexity: O(N) - one entry per different value
```

<a id="1-linear-scan-q1-moores-voting"></a>

#### 2. Moore's voting **T(N), S(1)**

Let two different items cancel each other. The majority has more items than all others together, so it cannot be cancelled completely. Keep a candidate and its lead; when the lead is `0`, the next item becomes the candidate.

```javascript
// Approach: Moore's voting
function majority(nums) {
    let candidate = null, lead = 0;
    for (const x of nums) {
        if (lead === 0) candidate = x;
        lead += x === candidate ? 1 : -1;
    }
    return candidate;
}

console.log(majority([2, 2, 1, 1, 1, 2, 2]));  // 2

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - one candidate and one counter
```

```python
# Approach: Moore's voting
def majority(nums):
    candidate, lead = None, 0
    for x in nums:
        if lead == 0:
            candidate = x
        lead += 1 if x == candidate else -1
    return candidate

print(majority([2, 2, 1, 1, 1, 2, 2]))  # 2

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - one candidate and one counter
```

> **Warning**
>
> If a majority is **not** guaranteed, count the candidate in a second pass. The voting always ends with some candidate, even if there is no majority.

> **Interactive animation:** `code 16-q1`

2. Kadane's Algorithm (Core)

Return the largest sum of a contiguous, non-empty part of `nums`.

```text
[-2, 1, -3, 4, -1, 2, 1, -5, 4] -> 6   from [4, -1, 2, 1]
```

<a id="1-linear-scan-q2-all-subarrays"></a>

#### 1. All subarrays **T(N^2), S(1)**

Fix the start and extend the end. The sum grows by one item at a time, so no third loop is needed.

```javascript
// Approach: All subarrays
function maxSubarray(nums) {
    let best = -Infinity;
    for (let i = 0; i < nums.length; i++) {
        let sum = 0;
        for (let j = i; j < nums.length; j++) {
            sum += nums[j];
            best = Math.max(best, sum);
        }
    }
    return best;
}

console.log(maxSubarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]));  // 6
console.log(maxSubarray([-3, -1, -2]));  // -1

// Time Complexity: O(N^2) - every start with every end
// Space Complexity: O(1) - two sums
```

```python
# Approach: All subarrays
def max_subarray(nums):
    best = float("-inf")
    for i in range(len(nums)):
        total = 0
        for j in range(i, len(nums)):
            total += nums[j]
            best = max(best, total)
    return best

print(max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]))  # 6
print(max_subarray([-3, -1, -2]))  # -1

# Time Complexity: O(N^2) - every start with every end
# Space Complexity: O(1) - two sums
```

<a id="1-linear-scan-q2-drop-a-negative-sum"></a>

#### 2. Drop a negative sum **T(N), S(1)**

A subarray that starts with a negative sum is always improved by cutting that part off. So add the item, compare with the best, and set the sum to `0` when it falls below zero. Compare **before** the reset: then an array with only negative numbers also works.

```javascript
// Approach: Drop a negative sum
function maxSubarray(nums) {
    let best = -Infinity, sum = 0;
    for (const x of nums) {
        sum += x;
        best = Math.max(best, sum);
        if (sum < 0) sum = 0;
    }
    return best;
}

console.log(maxSubarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]));  // 6
console.log(maxSubarray([-3, -1, -2]));  // -1

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - two sums
```

```python
# Approach: Drop a negative sum
def max_subarray(nums):
    best, total = float("-inf"), 0
    for x in nums:
        total += x
        best = max(best, total)
        if total < 0:
            total = 0
    return best

print(max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]))  # 6
print(max_subarray([-3, -1, -2]))  # -1

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - two sums
```

> **Interview**
>
> Often asked next: return the subarray itself. Remember the start whenever the sum restarts, and store start and end when the best improves.

> **Interactive animation:** `code 16-q14`

3. Majority Element-II (Core)

Return all items that appear **more than** `n / 3` times.

```text
[3, 2, 3, 1, 3, 2, 2] -> [3, 2]
```

<a id="1-linear-scan-q3-count-in-a-map"></a>

#### 1. Count in a map **T(N), S(N)**

Count everything and filter. This is the reference solution.

```javascript
// Approach: Count in a map
function majorityTwo(nums) {
    const count = new Map();
    for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
    const out = [];
    for (const [x, c] of count) if (c > nums.length / 3) out.push(x);
    return out;
}

console.log(majorityTwo([3, 2, 3, 1, 3, 2, 2]));  // [ 3, 2 ]
console.log(majorityTwo([1, 2, 3]));  // []

// Time Complexity: O(N) - one pass
// Space Complexity: O(N) - one entry per different value
```

```python
# Approach: Count in a map
def majority_two(nums):
    count = {}
    for x in nums:
        count[x] = count.get(x, 0) + 1
    out = []
    for x, c in count.items():
        if c > len(nums) / 3:
            out.append(x)
    return out

print(majority_two([3, 2, 3, 1, 3, 2, 2]))  # [3, 2]
print(majority_two([1, 2, 3]))  # []

# Time Complexity: O(N) - one pass
# Space Complexity: O(N) - one entry per different value
```

<a id="1-linear-scan-q3-voting-with-two-candidates"></a>

#### 2. Voting with two candidates **T(N), S(1)**

Now three **different** items cancel each other. A value with more than a third of all votes survives that. At most two can survive, but survivors are only candidates, so count them in a second pass.

```javascript
// Approach: Voting with two candidates
function majorityTwo(nums) {
    let a = null, b = null, votesA = 0, votesB = 0;
    for (const x of nums) {
        if (x === a) votesA++;
        else if (x === b) votesB++;
        else if (votesA === 0) { a = x; votesA = 1; }
        else if (votesB === 0) { b = x; votesB = 1; }
        else { votesA--; votesB--; }
    }
    const out = [];
    for (const c of [a, b]) {
        let count = 0;
        for (const x of nums) if (x === c) count++;
        if (count > nums.length / 3) out.push(c);
    }
    return out;
}

console.log(majorityTwo([3, 2, 3, 1, 3, 2, 2]));  // [ 3, 2 ]
console.log(majorityTwo([1, 2, 3]));  // []

// Time Complexity: O(N) - one pass to vote, one to check
// Space Complexity: O(1) - two candidates and two counters
```

```python
# Approach: Voting with two candidates
def majority_two(nums):
    a = b = None
    votes_a = votes_b = 0
    for x in nums:
        if x == a:
            votes_a += 1
        elif x == b:
            votes_b += 1
        elif votes_a == 0:
            a, votes_a = x, 1
        elif votes_b == 0:
            b, votes_b = x, 1
        else:
            votes_a -= 1
            votes_b -= 1
    out = []
    for c in (a, b):
        count = 0
        for x in nums:
            if x == c:
                count += 1
        if count > len(nums) / 3:
            out.append(c)
    return out

print(majority_two([3, 2, 3, 1, 3, 2, 2]))  # [3, 2]
print(majority_two([1, 2, 3]))  # []

# Time Complexity: O(N) - one pass to vote, one to check
# Space Complexity: O(1) - two candidates and two counters
```

> **Interactive animation:** `code 17-q1`

4. Maximum Product Subarray in an Array (Core)

Return the largest product of a contiguous, non-empty part of `nums`.

```text
[2, 3, -2, 4] -> 6      [-2, 3, -4] -> 24
```

<a id="1-linear-scan-q4-keep-the-largest-and-the-smallest"></a>

#### 1. Keep the largest and the smallest **T(N), S(1)**

A sum can only be hurt by a negative number, but a product can be saved by a second one. So keep the largest **and** the smallest product that end here. A negative item swaps their roles. As in Kadane, each item may also start a new subarray.

```javascript
// Approach: Keep the largest and the smallest
function maxProduct(nums) {
    let best = nums[0], high = nums[0], low = nums[0];
    for (let i = 1; i < nums.length; i++) {
        const x = nums[i];
        if (x < 0) [high, low] = [low, high];
        high = Math.max(x, high * x);
        low = Math.min(x, low * x);
        best = Math.max(best, high);
    }
    return best;
}

console.log(maxProduct([2, 3, -2, 4]));  // 6
console.log(maxProduct([-2, 3, -4]));  // 24
console.log(maxProduct([-2, 0, 3]));  // 3

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - two products
```

```python
# Approach: Keep the largest and the smallest
def max_product(nums):
    best = high = low = nums[0]
    for i in range(1, len(nums)):
        x = nums[i]
        if x < 0:
            high, low = low, high
        high = max(x, high * x)
        low = min(x, low * x)
        best = max(best, high)
    return best

print(max_product([2, 3, -2, 4]))  # 6
print(max_product([-2, 3, -4]))  # 24
print(max_product([-2, 0, 3]))  # 3

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - two products
```

<a id="1-linear-scan-q4-products-from-both-sides"></a>

#### 2. Products from both sides **T(N), S(1)**

If the number of negative items is odd, one of them must be left out: the best part is then a prefix or a suffix. So multiply from the left and from the right, and restart behind a zero.

```javascript
// Approach: Products from both sides
function maxProduct(nums) {
    const n = nums.length;
    let best = -Infinity, prefix = 1, suffix = 1;
    for (let i = 0; i < n; i++) {
        if (prefix === 0) prefix = 1;
        if (suffix === 0) suffix = 1;
        prefix *= nums[i];
        suffix *= nums[n - 1 - i];
        best = Math.max(best, prefix, suffix);
    }
    return best;
}

console.log(maxProduct([2, 3, -2, 4]));  // 6
console.log(maxProduct([-2, 3, -4]));  // 24
console.log(maxProduct([-2, 0, 3]));  // 3

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - two products
```

```python
# Approach: Products from both sides
def max_product(nums):
    n = len(nums)
    best, prefix, suffix = float("-inf"), 1, 1
    for i in range(n):
        if prefix == 0:
            prefix = 1
        if suffix == 0:
            suffix = 1
        prefix *= nums[i]
        suffix *= nums[n - 1 - i]
        best = max(best, prefix, suffix)
    return best

print(max_product([2, 3, -2, 4]))  # 6
print(max_product([-2, 3, -4]))  # 24
print(max_product([-2, 0, 3]))  # 3

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - two products
```

> **Interactive animation:** `code 17-q5`

<a id="2-two-pointers"></a>

## 2. Two Pointers

### Theory

Two or more positions move through the same array, and each one has a clear job. So the work is done in place, usually in one pass.

1. **Reader and writer**: the reader looks at every item, the writer marks where the next good item goes. The writer is never ahead of the reader, so nothing is lost.
2. **Two sorted lists**: compare the two front items and move past the smaller one. Each step finishes one item, so it is linear.
3. **Fix one, search the rest**: 3 Sum and 4 Sum fix numbers until a two pointer search is left.
4. **Rain water**: the water above a place depends on the highest wall on each side.

```javascript
function keepEven(nums) {
    let write = 0;
    for (let read = 0; read < nums.length; read++) {
        if (nums[read] % 2 === 0) nums[write++] = nums[read];
    }
    return nums.slice(0, write);
}

console.log(keepEven([3, 4, 1, 8, 6]));  // [ 4, 8, 6 ]
```

```python
def keep_even(nums):
    write = 0
    for read in range(len(nums)):
        if nums[read] % 2 == 0:
            nums[write] = nums[read]
            write += 1
    return nums[:write]

print(keep_even([3, 4, 1, 8, 6]))  # [4, 8, 6]
```

> **Interactive animation:** `code 15-c1`

<a id="2-two-pointers-how-to-choose"></a>

#### How to choose

1. The question says "pair with sum": hash map if unsorted, two pointers if sorted.
2. The question says "subarray": think of a running value and of when to restart it.
3. The question says "in place": think of swapping, reversing, or using the array itself as memory.

> **Analogy** 📦
>
> **Picture it — packing a shelf**
>
> One hand (the reader) picks each book, the other hand (the writer) points at the next free place on the left. Only books you want to keep are moved to the free place.

> **Warning**
>
> In 3 Sum and 4 Sum, skip equal neighbours **after** using a value, not before. Otherwise you lose answers like `[-1, -1, 2]`.

> **Key idea**
>
> Give every pointer one job, and say what is already finished on each side of it.

### Questions

1. Sort an array of 0's 1's and 2's (Core)

Sort an array that contains only `0`, `1` and `2`, in place.

```text
[2, 0, 2, 1, 1, 0] -> [0, 0, 1, 1, 2, 2]
```

<a id="2-two-pointers-q1-count-and-rewrite"></a>

#### 1. Count and rewrite **T(N), S(1)**

Count how often each value appears, then write the array again. Simple, but it needs two passes.

```javascript
// Approach: Count and rewrite
function sortColors(nums) {
    const count = [0, 0, 0];
    for (const x of nums) count[x]++;
    let i = 0;
    for (let value = 0; value < 3; value++) {
        for (let k = 0; k < count[value]; k++) nums[i++] = value;
    }
    return nums;
}

console.log(sortColors([2, 0, 2, 1, 1, 0]));  // [ 0, 0, 1, 1, 2, 2 ]

// Time Complexity: O(N) - two passes
// Space Complexity: O(1) - three counters
```

```python
# Approach: Count and rewrite
def sort_colors(nums):
    count = [0, 0, 0]
    for x in nums:
        count[x] += 1
    i = 0
    for value in range(3):
        for _ in range(count[value]):
            nums[i] = value
            i += 1
    return nums

print(sort_colors([2, 0, 2, 1, 1, 0]))  # [0, 0, 1, 1, 2, 2]

# Time Complexity: O(N) - two passes
# Space Complexity: O(1) - three counters
```

<a id="2-two-pointers-q1-dutch-national-flag"></a>

#### 2. Dutch national flag **T(N), S(1)**

Keep three areas: zeros before `low`, ones between `low` and `mid`, twos after `high`. The unknown items are from `mid` to `high`. A `0` is swapped to the front, a `2` to the back, a `1` stays. After swapping with `high`, do not move `mid`: the item that arrived is still unknown.

```javascript
// Approach: Dutch national flag
function sortColors(nums) {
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
            high--;
        }
    }
    return nums;
}

console.log(sortColors([2, 0, 2, 1, 1, 0]));  // [ 0, 0, 1, 1, 2, 2 ]

// Time Complexity: O(N) - every step finishes one item
// Space Complexity: O(1) - three positions
```

```python
# Approach: Dutch national flag
def sort_colors(nums):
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
            high -= 1
    return nums

print(sort_colors([2, 0, 2, 1, 1, 0]))  # [0, 0, 1, 1, 2, 2]

# Time Complexity: O(N) - every step finishes one item
# Space Complexity: O(1) - three positions
```

> **Interactive animation:** `code 16-q13`

2. 3 Sum (Core)

Return all different triplets that add up to `0`.

```text
[-1, 0, 1, 2, -1, -4] -> [[-1, -1, 2], [-1, 0, 1]]
```

<a id="2-two-pointers-q2-fix-one-search-a-pair-with-a-set"></a>

#### 1. Fix one, search a pair with a set **T(N^2), S(N)**

For each item `i` you need a pair with the sum `-nums[i]`. A set of the values already passed finds the partner in one step. Sort first, so that every triplet has one fixed form and duplicates are easy to detect.

```javascript
// Approach: Fix one, search a pair with a set
function threeSum(nums) {
    nums.sort((a, b) => a - b);
    const found = new Map();
    for (let i = 0; i < nums.length; i++) {
        const seen = new Set();
        for (let j = i + 1; j < nums.length; j++) {
            const need = -nums[i] - nums[j];
            if (seen.has(need)) found.set([nums[i], need, nums[j]].join(), [nums[i], need, nums[j]]);
            seen.add(nums[j]);
        }
    }
    return [...found.values()];
}

console.log(JSON.stringify(threeSum([-1, 0, 1, 2, -1, -4])));  // [[-1,0,1],[-1,-1,2]]

// Time Complexity: O(N^2) - a pair search for each item; storing keys adds a little
// Space Complexity: O(N) - the set of seen items and of found triplets
```

```python
# Approach: Fix one, search a pair with a set
def three_sum(nums):
    nums.sort()
    found = {}
    for i in range(len(nums)):
        seen = set()
        for j in range(i + 1, len(nums)):
            need = -nums[i] - nums[j]
            if need in seen:
                found[(nums[i], need, nums[j])] = [nums[i], need, nums[j]]
            seen.add(nums[j])
    return list(found.values())

print((three_sum([-1, 0, 1, 2, -1, -4])))  # [[-1, 0, 1], [-1, -1, 2]]

# Time Complexity: O(N^2) - a pair search for each item; storing keys adds a little
# Space Complexity: O(N) - the set of seen items and of found triplets
```

<a id="2-two-pointers-q2-fix-one-two-pointers"></a>

#### 2. Fix one, two pointers **T(N^2), S(1)**

In a sorted array, put one pointer behind `i` and one at the end. If the sum is too small, only moving the left pointer can help; if it is too large, only the right one. After a hit, skip equal values on the left. Also skip an equal `i`.

```javascript
// Approach: Fix one, two pointers
function threeSum(nums) {
    nums.sort((a, b) => a - b);
    const out = [];
    for (let i = 0; i < nums.length - 2; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue;
        let left = i + 1, right = nums.length - 1;
        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right];
            if (sum < 0) left++;
            else if (sum > 0) right--;
            else {
                out.push([nums[i], nums[left], nums[right]]);
                left++;
                right--;
                while (left < right && nums[left] === nums[left - 1]) left++;
            }
        }
    }
    return out;
}

console.log(JSON.stringify(threeSum([-1, 0, 1, 2, -1, -4])));  // [[-1,-1,2],[-1,0,1]]

// Time Complexity: O(N^2) - a linear scan for each item
// Space Complexity: O(1) - sorting in place
```

```python
# Approach: Fix one, two pointers
def three_sum(nums):
    nums.sort()
    out = []
    for i in range(len(nums) - 2):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        left, right = i + 1, len(nums) - 1
        while left < right:
            total = nums[i] + nums[left] + nums[right]
            if total < 0:
                left += 1
            elif total > 0:
                right -= 1
            else:
                out.append([nums[i], nums[left], nums[right]])
                left += 1
                right -= 1
                while left < right and nums[left] == nums[left - 1]:
                    left += 1
    return out

print((three_sum([-1, 0, 1, 2, -1, -4])))  # [[-1, -1, 2], [-1, 0, 1]]

# Time Complexity: O(N^2) - a linear scan for each item
# Space Complexity: O(1) - sorting in place
```

> **Interactive animation:** `code 16-q11`

3. Next Permutation (Core)

Change `nums` to the next larger order of its items, as in a dictionary. If it is already the largest, return the smallest order.

```text
[1, 3, 2] -> [2, 1, 3]      [3, 2, 1] -> [1, 2, 3]
```

<a id="2-two-pointers-q3-find-the-dip-swap-reverse"></a>

#### 1. Find the dip, swap, reverse **T(N), S(1)**

1. From the right, the items rise as long as nothing can be improved. Find the first item that is smaller than its right neighbour: the **dip**.
2. Swap it with the smallest larger item to its right. From the right, that is the first one that is larger.
3. The part behind the dip is still falling. Reverse it to make it as small as possible.

```javascript
// Approach: Find the dip, swap, reverse
function nextPermutation(nums) {
    let dip = nums.length - 2;
    while (dip >= 0 && nums[dip] >= nums[dip + 1]) dip--;
    if (dip >= 0) {
        let j = nums.length - 1;
        while (nums[j] <= nums[dip]) j--;
        [nums[dip], nums[j]] = [nums[j], nums[dip]];
    }
    let left = dip + 1, right = nums.length - 1;
    while (left < right) {
        [nums[left], nums[right]] = [nums[right], nums[left]];
        left++;
        right--;
    }
    return nums;
}

console.log(nextPermutation([2, 1, 5, 4, 3]));  // [ 2, 3, 1, 4, 5 ]
console.log(nextPermutation([1, 3, 2]));  // [ 2, 1, 3 ]
console.log(nextPermutation([3, 2, 1]));  // [ 1, 2, 3 ]

// Time Complexity: O(N) - at most three passes
// Space Complexity: O(1) - in place
```

```python
# Approach: Find the dip, swap, reverse
def next_permutation(nums):
    dip = len(nums) - 2
    while dip >= 0 and nums[dip] >= nums[dip + 1]:
        dip -= 1
    if dip >= 0:
        j = len(nums) - 1
        while nums[j] <= nums[dip]:
            j -= 1
        nums[dip], nums[j] = nums[j], nums[dip]
    left, right = dip + 1, len(nums) - 1
    while left < right:
        nums[left], nums[right] = nums[right], nums[left]
        left += 1
        right -= 1
    return nums

print(next_permutation([2, 1, 5, 4, 3]))  # [2, 3, 1, 4, 5]
print(next_permutation([1, 3, 2]))  # [2, 1, 3]
print(next_permutation([3, 2, 1]))  # [1, 2, 3]

# Time Complexity: O(N) - at most three passes
# Space Complexity: O(1) - in place
```

> **Interactive animation:** `code 16-q15`

4. 4 Sum (Pro)

Return all different quadruplets that add up to `target`.

```text
[1, 0, -1, 0, -2, 2], target 0 -> [[-2,-1,1,2], [-2,0,0,2], [-1,0,0,1]]
```

<a id="2-two-pointers-q4-fix-two-two-pointers"></a>

#### 1. Fix two, two pointers **T(N^3), S(1)**

This is 3 Sum with one more loop. Sort, fix `i` and `j`, and let two pointers find the other two. Each of the levels skips equal neighbours, so every quadruplet appears once.

```javascript
// Approach: Fix two, two pointers
function fourSum(nums, target) {
    nums.sort((a, b) => a - b);
    const n = nums.length, out = [];
    for (let i = 0; i < n; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue;
        for (let j = i + 1; j < n; j++) {
            if (j > i + 1 && nums[j] === nums[j - 1]) continue;
            let left = j + 1, right = n - 1;
            while (left < right) {
                const sum = nums[i] + nums[j] + nums[left] + nums[right];
                if (sum < target) left++;
                else if (sum > target) right--;
                else {
                    out.push([nums[i], nums[j], nums[left], nums[right]]);
                    left++;
                    right--;
                    while (left < right && nums[left] === nums[left - 1]) left++;
                }
            }
        }
    }
    return out;
}

console.log(JSON.stringify(fourSum([1, 0, -1, 0, -2, 2], 0)));  // [[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]
console.log(JSON.stringify(fourSum([2, 2, 2, 2, 2], 8)));  // [[2,2,2,2]]

// Time Complexity: O(N^3) - a linear scan for each pair
// Space Complexity: O(1) - sorting in place
```

```python
# Approach: Fix two, two pointers
def four_sum(nums, target):
    nums.sort()
    n, out = len(nums), []
    for i in range(n):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        for j in range(i + 1, n):
            if j > i + 1 and nums[j] == nums[j - 1]:
                continue
            left, right = j + 1, n - 1
            while left < right:
                total = nums[i] + nums[j] + nums[left] + nums[right]
                if total < target:
                    left += 1
                elif total > target:
                    right -= 1
                else:
                    out.append([nums[i], nums[j], nums[left], nums[right]])
                    left += 1
                    right -= 1
                    while left < right and nums[left] == nums[left - 1]:
                        left += 1
    return out

print((four_sum([1, 0, -1, 0, -2, 2], 0)))  # [[-2, -1, 1, 2], [-2, 0, 0, 2], [-1, 0, 0, 1]]
print((four_sum([2, 2, 2, 2, 2], 8)))  # [[2, 2, 2, 2]]

# Time Complexity: O(N^3) - a linear scan for each pair
# Space Complexity: O(1) - sorting in place
```

> **Interactive animation:** `code 16-q12`

5. Merge two sorted arrays without extra space (Core)

`nums1` has `m` sorted items and `n` free places (zeros) at the end. `nums2` has `n` sorted items. Merge everything into `nums1`, without a third array.

```text
nums1 = [1, 3, 5, 0, 0], m = 3, nums2 = [2, 4] -> [1, 2, 3, 4, 5]
```

<a id="2-two-pointers-q5-fill-from-the-back"></a>

#### 1. Fill from the back **T(N + M), S(1)**

From the front you would overwrite items that you still need. The free places are at the back, so start there with the **largest** items. The write position can never overtake the unread items of `nums1`. If `nums2` is finished, the rest is already in place.

```javascript
// Approach: Fill from the back
function merge(nums1, m, nums2, n) {
    let i = m - 1, j = n - 1, write = m + n - 1;
    while (j >= 0) {
        if (i >= 0 && nums1[i] > nums2[j]) nums1[write] = nums1[i--];
        else nums1[write] = nums2[j--];
        write--;
    }
    return nums1;
}

console.log(merge([1, 3, 5, 0, 0], 3, [2, 4], 2));  // [ 1, 2, 3, 4, 5 ]
console.log(merge([0], 0, [1], 1));  // [ 1 ]

// Time Complexity: O(N + M) - every item is placed once
// Space Complexity: O(1) - three indexes
```

```python
# Approach: Fill from the back
def merge(nums1, m, nums2, n):
    i, j, write = m - 1, n - 1, m + n - 1
    while j >= 0:
        if i >= 0 and nums1[i] > nums2[j]:
            nums1[write] = nums1[i]
            i -= 1
        else:
            nums1[write] = nums2[j]
            j -= 1
        write -= 1
    return nums1

print(merge([1, 3, 5, 0, 0], 3, [2, 4], 2))  # [1, 2, 3, 4, 5]
print(merge([0], 0, [1], 1))  # [1]

# Time Complexity: O(N + M) - every item is placed once
# Space Complexity: O(1) - three indexes
```

> **Interview**
>
> If the two arrays are separate and have no free places, use the **gap method**: compare items that are `gap` apart over both arrays, swap if needed, and halve the gap until it is 1. That takes `O((N + M) log(N + M))` and no extra memory.

> **Interactive animation:** `code 17-q6`

6. Trapping Rainwater (Pro)

The numbers are heights of walls of width 1. Return how much water stays between them after rain.

```text
[4, 2, 0, 3, 2, 5] -> 9
```

<a id="2-two-pointers-q6-highest-wall-on-both-sides"></a>

#### 1. Highest wall on both sides **T(N), S(N)**

The water above place `i` reaches up to the **lower** of the two highest walls, left and right. Calculate both highest walls for every place in advance, and add `min(left, right) - height`.

```javascript
// Approach: Highest wall on both sides
function trap(height) {
    const n = height.length;
    const left = [...height], right = [...height];
    for (let i = 1; i < n; i++) left[i] = Math.max(left[i - 1], height[i]);
    for (let i = n - 2; i >= 0; i--) right[i] = Math.max(right[i + 1], height[i]);
    let water = 0;
    for (let i = 0; i < n; i++) water += Math.min(left[i], right[i]) - height[i];
    return water;
}

console.log(trap([4, 2, 0, 3, 2, 5]));  // 9
console.log(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]));  // 6

// Time Complexity: O(N) - three passes
// Space Complexity: O(N) - two arrays
```

```python
# Approach: Highest wall on both sides
def trap(height):
    n = len(height)
    left, right = height[:], height[:]
    for i in range(1, n):
        left[i] = max(left[i - 1], height[i])
    for i in range(n - 2, -1, -1):
        right[i] = max(right[i + 1], height[i])
    water = 0
    for i in range(n):
        water += min(left[i], right[i]) - height[i]
    return water

print(trap([4, 2, 0, 3, 2, 5]))  # 9
print(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]))  # 6

# Time Complexity: O(N) - three passes
# Space Complexity: O(N) - two arrays
```

<a id="2-two-pointers-q6-two-pointers"></a>

#### 2. Two pointers **T(N), S(1)**

Always work on the side with the lower wall. If the left wall is lower, then on the right there is something at least as high, so the left maximum alone decides the water here.

```javascript
// Approach: Two pointers
function trap(height) {
    let left = 0, right = height.length - 1;
    let maxLeft = 0, maxRight = 0, water = 0;
    while (left < right) {
        if (height[left] <= height[right]) {
            maxLeft = Math.max(maxLeft, height[left]);
            water += maxLeft - height[left];
            left++;
        } else {
            maxRight = Math.max(maxRight, height[right]);
            water += maxRight - height[right];
            right--;
        }
    }
    return water;
}

console.log(trap([4, 2, 0, 3, 2, 5]));  // 9
console.log(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]));  // 6

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - two positions and two heights
```

```python
# Approach: Two pointers
def trap(height):
    left, right = 0, len(height) - 1
    max_left = max_right = water = 0
    while left < right:
        if height[left] <= height[right]:
            max_left = max(max_left, height[left])
            water += max_left - height[left]
            left += 1
        else:
            max_right = max(max_right, height[right])
            water += max_right - height[right]
            right -= 1
    return water

print(trap([4, 2, 0, 3, 2, 5]))  # 9
print(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]))  # 6

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - two positions and two heights
```

> **Interactive animation:** `code 52-q3`

<a id="3-divide-and-conquer"></a>

## 3. Divide and Conquer

### Theory

Merge sort splits an array, sorts both halves and joins them. While it joins them, it can also count pairs.

1. **Merge**: split in half, sort both halves, merge them. Always `O(N log N)`, but needs extra memory.
2. **Count pairs `i < j` with a condition**: count them in the merge step, when both halves are sorted.

```javascript
function crossPairs(left, right) {
    // both sorted: count pairs with left item > right item
    let count = 0, i = 0;
    for (const y of right) {
        while (i < left.length && left[i] <= y) i++;
        count += left.length - i;
    }
    return count;
}

console.log(crossPairs([2, 5, 8], [1, 6]));  // 4
```

```python
def cross_pairs(left, right):
    # both sorted: count pairs with left item > right item
    count = i = 0
    for y in right:
        while i < len(left) and left[i] <= y:
            i += 1
        count += len(left) - i
    return count

print(cross_pairs([2, 5, 8], [1, 6]))  # 4
```

> **Interactive animation:** `code 17-c1`

> **Analogy** 📦
>
> **Picture it — two sorted queues**
>
> You count pairs where someone in the left queue is taller than someone in the right queue. If the first person on the left is taller than the first on the right, then everybody behind them on the left is taller too. One comparison counts many pairs.

> **Tip**
>
> Whenever you must count pairs in an unsorted array faster than `O(N^2)`, ask whether merge sort can count them for you.

> **Key idea**
>
> When both halves are sorted, one comparison counts many pairs at once.

### Questions

1. Count Inversions (Pro)

An inversion is a pair `i < j` with `nums[i] > nums[j]`. Return how many there are.

```text
[2, 3, 7, 1, 3, 5] -> 5
```

<a id="3-divide-and-conquer-q1-check-every-pair"></a>

#### 1. Check every pair **T(N^2), S(1)**

Two loops over all pairs.

```javascript
// Approach: Check every pair
function countInversions(nums) {
    let count = 0;
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] > nums[j]) count++;
        }
    }
    return count;
}

console.log(countInversions([2, 3, 7, 1, 3, 5]));  // 5
console.log(countInversions([5, 3, 2, 4, 1]));  // 8

// Time Complexity: O(N^2) - all pairs
// Space Complexity: O(1) - one counter
```

```python
# Approach: Check every pair
def count_inversions(nums):
    count = 0
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] > nums[j]:
                count += 1
    return count

print(count_inversions([2, 3, 7, 1, 3, 5]))  # 5
print(count_inversions([5, 3, 2, 4, 1]))  # 8

# Time Complexity: O(N^2) - all pairs
# Space Complexity: O(1) - one counter
```

<a id="3-divide-and-conquer-q1-count-while-merging"></a>

#### 2. Count while merging **T(N log N), S(N)**

Split the array. All inversions are inside the left half, inside the right half, or across. When you merge and the **right** item is smaller, it is smaller than all items that are left in the left half, because that half is sorted. So add all of them at once.

```javascript
// Approach: Count while merging
function countInversions(nums) {
    let count = 0;
    const sort = (a) => {
        if (a.length <= 1) return a;
        const mid = Math.floor(a.length / 2);
        const left = sort(a.slice(0, mid)), right = sort(a.slice(mid));
        const merged = [];
        let i = 0, j = 0;
        while (i < left.length || j < right.length) {
            if (j === right.length || (i < left.length && left[i] <= right[j])) {
                merged.push(left[i++]);
            } else {
                merged.push(right[j++]);
                count += left.length - i;
            }
        }
        return merged;
    };
    sort(nums);
    return count;
}

console.log(countInversions([2, 3, 7, 1, 3, 5]));  // 5
console.log(countInversions([5, 3, 2, 4, 1]));  // 8

// Time Complexity: O(N log N) - merge sort with one extra addition
// Space Complexity: O(N) - the merged arrays
```

```python
# Approach: Count while merging
def count_inversions(nums):
    count = 0

    def sort(a):
        nonlocal count
        if len(a) <= 1:
            return a
        mid = len(a) // 2
        left, right = sort(a[:mid]), sort(a[mid:])
        merged = []
        i = j = 0
        while i < len(left) or j < len(right):
            if j == len(right) or (i < len(left) and left[i] <= right[j]):
                merged.append(left[i])
                i += 1
            else:
                merged.append(right[j])
                j += 1
                count += len(left) - i
        return merged

    sort(nums)
    return count

print(count_inversions([2, 3, 7, 1, 3, 5]))  # 5
print(count_inversions([5, 3, 2, 4, 1]))  # 8

# Time Complexity: O(N log N) - merge sort with one extra addition
# Space Complexity: O(N) - the merged arrays
```

> **Interactive animation:** `code 17-q3`

2. Reverse Pairs (Pro)

Count the pairs `i < j` with `nums[i] > 2 * nums[j]`.

```text
[6, 4, 1, 2, 7] -> 3   (6,1), (6,2), (4,1)
```

<a id="3-divide-and-conquer-q2-count-before-merging"></a>

#### 1. Count before merging **T(N log N), S(N)**

The condition with the factor 2 does not fit into the merge step itself. So count in a separate scan first: both halves are sorted, and for each left item the pointer in the right half only moves forward. Then merge as usual.

```javascript
// Approach: Count before merging
function reversePairs(nums) {
    let count = 0;
    const sort = (a) => {
        if (a.length <= 1) return a;
        const mid = Math.floor(a.length / 2);
        const left = sort(a.slice(0, mid)), right = sort(a.slice(mid));
        let j = 0;
        for (const x of left) {
            while (j < right.length && x > 2 * right[j]) j++;
            count += j;
        }
        return left.concat(right).sort((p, q) => p - q);   // stands for the merge step
    };
    sort(nums);
    return count;
}

console.log(reversePairs([6, 4, 1, 2, 7]));  // 3
console.log(reversePairs([5, 4, 4, 3, 3]));  // 0

// Time Complexity: O(N log N) - a counting scan and a merge per level
// Space Complexity: O(N) - the merged arrays
```

```python
# Approach: Count before merging
def reverse_pairs(nums):
    count = 0

    def sort(a):
        nonlocal count
        if len(a) <= 1:
            return a
        mid = len(a) // 2
        left, right = sort(a[:mid]), sort(a[mid:])
        j = 0
        for x in left:
            while j < len(right) and x > 2 * right[j]:
                j += 1
            count += j
        return sorted(left + right)   # stands for the merge step

    sort(nums)
    return count

print(reverse_pairs([6, 4, 1, 2, 7]))  # 3
print(reverse_pairs([5, 4, 4, 3, 3]))  # 0

# Time Complexity: O(N log N) - a counting scan and a merge per level
# Space Complexity: O(N) - the merged arrays
```

> **Warning**
>
> Built-in sorting is used here for the merge to keep the code short. In an interview, write the linear merge from the last question, so that the total stays `O(N log N)`.

> **Interactive animation:** `code 17-q4`

<a id="unit-2"></a>

## Unit 2 — Hashing

Trade memory for speed: remember what you have seen, and look it up in one step.

---

<a id="4-hashing-prefix-sums"></a>

## 4. Hashing & Prefix Sums

### Theory

Hashing turns "have I seen this before?" from a search into a single step. That question hides in a large part of all array problems.

- **Insert** `O(1)` <!-- great -->
- **Lookup** `O(1)` <!-- great -->
- **Worst case** `O(N)` <!-- bad -->
- **Memory** `O(N)` <!-- ok -->

<a id="4-hashing-prefix-sums-basic-hashing"></a>

#### Basic Hashing

1. **A hash function** turns a key into a number, and the number modulo the table size gives a **bucket**.
2. **Collision**: two keys land in the same bucket. The table then keeps a short list there (chaining) or uses the next free place (open addressing).
3. **On average** each bucket has about one item, so lookup is `O(1)`. If all keys fall into one bucket, it becomes `O(N)`.
4. **When the table gets full**, it is doubled and all keys are placed again. This is rare, so insertion stays `O(1)` on average.
5. **Small numbers need no hash function.** An array with `count[value]` is a perfect hash table for them.

```text
table with 5 buckets, bucket = key % 5

bucket 0:  10 -> 25
bucket 1:
bucket 2:  7 -> 12        <- collision: 7 and 12 share a bucket
bucket 3:
bucket 4:  4
```

```javascript
function hashTable(keys, size) {
    const buckets = Array.from({ length: size }, () => []);
    for (const key of keys) {
        const b = key % size;
        if (!buckets[b].includes(key)) buckets[b].push(key);
    }
    return buckets;
}

console.log(JSON.stringify(hashTable([10, 7, 4, 12, 25], 5)));  // [[10,25],[],[7,12],[],[4]]
```

```python
def hash_table(keys, size):
    buckets = [[] for _ in range(size)]
    for key in keys:
        b = key % size
        if key not in buckets[b]:
            buckets[b].append(key)
    return buckets

print((hash_table([10, 7, 4, 12, 25], 5)))  # [[10, 25], [], [7, 12], [], [4]]
```

> **Interactive animation:** `code 18-c1`

<a id="4-hashing-prefix-sums-prefix-sums-with-a-map"></a>

#### Prefix sums with a map

This one pattern solves most questions about the sum of a subarray.

1. The sum of the part from `i + 1` to `j` is `prefix[j] - prefix[i]`.
2. So a part with sum `K` ends at `j` exactly when an **earlier** prefix equals `prefix[j] - K`.
3. Store the earlier prefixes in a map. For the **longest** part store the first position; for the **number** of parts store the count.
4. Start with the prefix `0` before the array. Without it you miss all parts that begin at index 0.

<a id="4-hashing-prefix-sums-which-set-or-map-to-build"></a>

#### Which set or map to build

1. **Value -> index** to find the partner of a number.
2. **Set of values** for consecutive numbers.
3. **Prefix -> first index** for the longest subarray.
4. **Prefix -> count** for the number of subarrays.
5. The same works with XOR, because `a ^ b ^ b = a`: XOR can be undone, just like addition.

```javascript
function prefixSums(nums) {
    const prefix = [0];
    for (const x of nums) prefix.push(prefix[prefix.length - 1] + x);
    return prefix;
}

console.log(prefixSums([3, 1, -2, 4]));  // [ 0, 3, 4, 2, 6 ]
```

```python
def prefix_sums(nums):
    prefix = [0]
    for x in nums:
        prefix.append(prefix[-1] + x)
    return prefix

print(prefix_sums([3, 1, -2, 4]))  # [0, 3, 4, 2, 6]
```

> **Interactive animation:** `code 19-c1`

> **Analogy** 🗂️
>
> **Picture it — a coat check**
>
> You hand in the coat and get number 42. Later nobody searches all the coats: number 42 leads straight to the hook. The hash function calculates the hook from the coat itself.

> **Tip**
>
> If your inner loop only searches for one specific value, replace it with a map or a set.

> **Warning**
>
> In JavaScript a plain object turns all keys into text, so `1` and `"1"` are the same key. Use `Map` and `Set`.

> **Warning**
>
> Look up first, store afterwards. With `K = 0`, storing first would count the empty subarray.

> **Interview**
>
> Say "O(1) on average" for a hash map. The worst case is `O(N)`, and interviewers like to hear that you know it.

### Questions

1. Two Sum (Basic)

Return the indexes of two items that add up to `target`. Exactly one pair exists.

```text
[2, 7, 11, 15], target 9 -> [0, 1]
```

<a id="4-hashing-prefix-sums-q1-try-every-pair"></a>

#### 1. Try every pair **T(N^2), S(1)**

Two loops over all pairs `i < j`. For each `i`, the inner loop searches for one specific number, `target - nums[i]`.

```javascript
// Approach: Try every pair
function twoSum(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) return [i, j];
        }
    }
    return [-1, -1];
}

console.log(twoSum([2, 7, 11, 15], 9));  // [ 0, 1 ]
console.log(twoSum([3, 8, 4, 7], 11));  // [ 0, 1 ]

// Time Complexity: O(N^2) - all pairs
// Space Complexity: O(1) - two indexes
```

```python
# Approach: Try every pair
def two_sum(nums, target):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                return [i, j]
    return [-1, -1]

print(two_sum([2, 7, 11, 15], 9))  # [0, 1]
print(two_sum([3, 8, 4, 7], 11))  # [0, 1]

# Time Complexity: O(N^2) - all pairs
# Space Complexity: O(1) - two indexes
```

<a id="4-hashing-prefix-sums-q1-remember-what-you-have-seen"></a>

#### 2. Remember what you have seen **T(N), S(N)**

Replace the inner search by a map lookup. For each item ask: have I already seen its partner? Look first and store afterwards, so an item is never paired with itself.

```javascript
// Approach: Remember what you have seen
function twoSum(nums, target) {
    const seen = new Map();
    for (let i = 0; i < nums.length; i++) {
        const need = target - nums[i];
        if (seen.has(need)) return [seen.get(need), i];
        seen.set(nums[i], i);
    }
    return [-1, -1];
}

console.log(twoSum([2, 7, 11, 15], 9));  // [ 0, 1 ]
console.log(twoSum([3, 8, 4, 7], 11));  // [ 0, 1 ]

// Time Complexity: O(N) - one pass
// Space Complexity: O(N) - one entry per item
```

```python
# Approach: Remember what you have seen
def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:
            return [seen[need], i]
        seen[x] = i
    return [-1, -1]

print(two_sum([2, 7, 11, 15], 9))  # [0, 1]
print(two_sum([3, 8, 4, 7], 11))  # [0, 1]

# Time Complexity: O(N) - one pass
# Space Complexity: O(N) - one entry per item
```

> **Interactive animation:** `code 16-q10`

2. Longest Consecutive Sequence in an Array (Core)

Return the length of the longest run of consecutive numbers. The order in the array does not matter.

```text
[100, 4, 200, 1, 3, 2] -> 4   (1, 2, 3, 4)
```

<a id="4-hashing-prefix-sums-q2-sort-first"></a>

#### 1. Sort first **T(N log N), S(1)**

After sorting, consecutive numbers stand together. Skip equal numbers, extend the run on `+1`, and restart otherwise.

```javascript
// Approach: Sort first
function longestConsecutive(nums) {
    nums.sort((a, b) => a - b);
    let best = 0, run = 0, last = null;
    for (const x of nums) {
        if (x === last) continue;
        run = last !== null && x === last + 1 ? run + 1 : 1;
        last = x;
        best = Math.max(best, run);
    }
    return best;
}

console.log(longestConsecutive([100, 4, 200, 1, 3, 2]));  // 4
console.log(longestConsecutive([]));  // 0

// Time Complexity: O(N log N) - sorting dominates
// Space Complexity: O(1) - sorting in place
```

```python
# Approach: Sort first
def longest_consecutive(nums):
    nums.sort()
    best, run, last = 0, 0, None
    for x in nums:
        if x == last:
            continue
        run = run + 1 if last is not None and x == last + 1 else 1
        last = x
        best = max(best, run)
    return best

print(longest_consecutive([100, 4, 200, 1, 3, 2]))  # 4
print(longest_consecutive([]))  # 0

# Time Complexity: O(N log N) - sorting dominates
# Space Complexity: O(1) - sorting in place
```

<a id="4-hashing-prefix-sums-q2-start-only-at-the-beginning-of-a-run"></a>

#### 2. Start only at the beginning of a run **T(N), S(N)**

Put all numbers in a set. A number `x` starts a run only if `x - 1` is missing. Count upwards from these starts only. The loop inside a loop looks quadratic, but each number belongs to one run and is counted once.

```javascript
// Approach: Start only at the beginning of a run
function longestConsecutive(nums) {
    const all = new Set(nums);
    let best = 0;
    for (const x of all) {
        if (all.has(x - 1)) continue;
        let end = x;
        while (all.has(end + 1)) end++;
        best = Math.max(best, end - x + 1);
    }
    return best;
}

console.log(longestConsecutive([100, 4, 200, 1, 3, 2]));  // 4
console.log(longestConsecutive([]));  // 0

// Time Complexity: O(N) - every number is visited at most twice
// Space Complexity: O(N) - the set
```

```python
# Approach: Start only at the beginning of a run
def longest_consecutive(nums):
    everything = set(nums)
    best = 0
    for x in everything:
        if x - 1 in everything:
            continue
        end = x
        while end + 1 in everything:
            end += 1
        best = max(best, end - x + 1)
    return best

print(longest_consecutive([100, 4, 200, 1, 3, 2]))  # 4
print(longest_consecutive([]))  # 0

# Time Complexity: O(N) - every number is visited at most twice
# Space Complexity: O(N) - the set
```

> **Interactive animation:** `code 19-q1`

3. Longest subarray with sum K (Core)

Return the length of the longest contiguous part with sum `k`. The numbers may be negative.

```text
[10, 5, 2, 7, 1, 9], k = 15 -> 4   (5 + 2 + 7 + 1)
```

<a id="4-hashing-prefix-sums-q3-all-subarrays"></a>

#### 1. All subarrays **T(N^2), S(1)**

Extend from every start and compare the sum each time.

```javascript
// Approach: All subarrays
function longestWithSum(nums, k) {
    let best = 0;
    for (let i = 0; i < nums.length; i++) {
        let sum = 0;
        for (let j = i; j < nums.length; j++) {
            sum += nums[j];
            if (sum === k) best = Math.max(best, j - i + 1);
        }
    }
    return best;
}

console.log(longestWithSum([10, 5, 2, 7, 1, 9], 15));  // 4
console.log(longestWithSum([-1, 1, 1], 1));  // 3

// Time Complexity: O(N^2) - every start with every end
// Space Complexity: O(1) - one sum
```

```python
# Approach: All subarrays
def longest_with_sum(nums, k):
    best = 0
    for i in range(len(nums)):
        total = 0
        for j in range(i, len(nums)):
            total += nums[j]
            if total == k:
                best = max(best, j - i + 1)
    return best

print(longest_with_sum([10, 5, 2, 7, 1, 9], 15))  # 4
print(longest_with_sum([-1, 1, 1], 1))  # 3

# Time Complexity: O(N^2) - every start with every end
# Space Complexity: O(1) - one sum
```

<a id="4-hashing-prefix-sums-q3-prefix-sum-and-first-position"></a>

#### 2. Prefix sum and first position **T(N), S(N)**

At position `i`, look for an earlier prefix `sum - k`. The earlier it is, the longer the part. So store only the **first** position of each prefix sum and never overwrite it.

```javascript
// Approach: Prefix sum and first position
function longestWithSum(nums, k) {
    const first = new Map([[0, -1]]);
    let sum = 0, best = 0;
    for (let i = 0; i < nums.length; i++) {
        sum += nums[i];
        if (first.has(sum - k)) best = Math.max(best, i - first.get(sum - k));
        if (!first.has(sum)) first.set(sum, i);
    }
    return best;
}

console.log(longestWithSum([10, 5, 2, 7, 1, 9], 15));  // 4
console.log(longestWithSum([-1, 1, 1], 1));  // 3

// Time Complexity: O(N) - one pass
// Space Complexity: O(N) - one entry per different prefix
```

```python
# Approach: Prefix sum and first position
def longest_with_sum(nums, k):
    first = {0: -1}
    total = best = 0
    for i in range(len(nums)):
        total += nums[i]
        if total - k in first:
            best = max(best, i - first[total - k])
        if total not in first:
            first[total] = i
    return best

print(longest_with_sum([10, 5, 2, 7, 1, 9], 15))  # 4
print(longest_with_sum([-1, 1, 1], 1))  # 3

# Time Complexity: O(N) - one pass
# Space Complexity: O(N) - one entry per different prefix
```

> **Interview**
>
> If all numbers are positive or zero, a sliding window solves it in `O(N)` time with `O(1)` memory. Ask about negative numbers before you choose.

> **Interactive animation:** `code 19-q2`

4. Count subarrays with given sum (Core)

Return how many contiguous parts have the sum `k`.

```text
[1, 1, 1], k = 2 -> 2      [3, -3, 1, 1], k = 1 -> 3
```

<a id="4-hashing-prefix-sums-q4-all-subarrays"></a>

#### 1. All subarrays **T(N^2), S(1)**

Extend from every start and count the hits.

```javascript
// Approach: All subarrays
function countWithSum(nums, k) {
    let count = 0;
    for (let i = 0; i < nums.length; i++) {
        let sum = 0;
        for (let j = i; j < nums.length; j++) {
            sum += nums[j];
            if (sum === k) count++;
        }
    }
    return count;
}

console.log(countWithSum([1, 1, 1], 2));  // 2
console.log(countWithSum([3, -3, 1, 1], 1));  // 3

// Time Complexity: O(N^2) - every start with every end
// Space Complexity: O(1) - one sum
```

```python
# Approach: All subarrays
def count_with_sum(nums, k):
    count = 0
    for i in range(len(nums)):
        total = 0
        for j in range(i, len(nums)):
            total += nums[j]
            if total == k:
                count += 1
    return count

print(count_with_sum([1, 1, 1], 2))  # 2
print(count_with_sum([3, -3, 1, 1], 1))  # 3

# Time Complexity: O(N^2) - every start with every end
# Space Complexity: O(1) - one sum
```

<a id="4-hashing-prefix-sums-q4-prefix-sum-and-count"></a>

#### 2. Prefix sum and count **T(N), S(N)**

Now every earlier prefix `sum - k` gives one more subarray, so store **how often** each prefix sum has appeared. Start with `{0: 1}` for the empty prefix.

```javascript
// Approach: Prefix sum and count
function countWithSum(nums, k) {
    const seen = new Map([[0, 1]]);
    let sum = 0, count = 0;
    for (const x of nums) {
        sum += x;
        count += seen.get(sum - k) ?? 0;
        seen.set(sum, (seen.get(sum) ?? 0) + 1);
    }
    return count;
}

console.log(countWithSum([1, 1, 1], 2));  // 2
console.log(countWithSum([3, -3, 1, 1], 1));  // 3

// Time Complexity: O(N) - one pass
// Space Complexity: O(N) - one entry per different prefix
```

```python
# Approach: Prefix sum and count
def count_with_sum(nums, k):
    seen = {0: 1}
    total = count = 0
    for x in nums:
        total += x
        count += seen.get(total - k, 0)
        seen[total] = seen.get(total, 0) + 1
    return count

print(count_with_sum([1, 1, 1], 2))  # 2
print(count_with_sum([3, -3, 1, 1], 1))  # 3

# Time Complexity: O(N) - one pass
# Space Complexity: O(N) - one entry per different prefix
```

> **Interactive animation:** `code 19-q4`

5. Count subarrays with given xor K (Pro)

Return how many contiguous parts have the XOR `k`.

```text
[4, 2, 2, 6, 4], k = 6 -> 4
```

<a id="4-hashing-prefix-sums-q5-prefix-xor-and-count"></a>

#### 1. Prefix XOR and count **T(N), S(N)**

Replace the sum by XOR. The part between two prefixes has the XOR `earlier ^ now`. We want this to be `k`, so `earlier = now ^ k`. Everything else stays the same.

```javascript
// Approach: Prefix XOR and count
function countWithXor(nums, k) {
    const seen = new Map([[0, 1]]);
    let xor = 0, count = 0;
    for (const x of nums) {
        xor ^= x;
        count += seen.get(xor ^ k) ?? 0;
        seen.set(xor, (seen.get(xor) ?? 0) + 1);
    }
    return count;
}

console.log(countWithXor([4, 2, 2, 6, 4], 6));  // 4
console.log(countWithXor([5, 6, 7, 8, 9], 5));  // 2

// Time Complexity: O(N) - one pass
// Space Complexity: O(N) - one entry per different prefix
```

```python
# Approach: Prefix XOR and count
def count_with_xor(nums, k):
    seen = {0: 1}
    xor = count = 0
    for x in nums:
        xor ^= x
        count += seen.get(xor ^ k, 0)
        seen[xor] = seen.get(xor, 0) + 1
    return count

print(count_with_xor([4, 2, 2, 6, 4], 6))  # 4
print(count_with_xor([5, 6, 7, 8, 9], 5))  # 2

# Time Complexity: O(N) - one pass
# Space Complexity: O(N) - one entry per different prefix
```

> **Interactive animation:** `code 19-q5`

<a id="unit-3"></a>

## Unit 3 — Binary Search

Halve an array, a matrix, a range of answers, or the cut between two arrays.

---

<a id="5-binary-search"></a>

## 5. Binary Search

### Theory

Binary search looks at the middle and throws half of the candidates away. You need order, or more exactly: a yes/no question whose answer changes only once.

- **Each step** `halves` <!-- great -->
- **Total** `O(log N)` <!-- great -->
- **Memory** `O(1)` <!-- great -->

1. **Search space**: `low` to `high`, both included. It always contains the answer if there is one.
2. **Middle**: `mid = low + floor((high - low) / 2)`. Written this way it cannot overflow in languages with fixed integers.
3. **Move past the middle**: `low = mid + 1` or `high = mid - 1`. If you keep `mid`, the loop may never end.
4. **End**: the loop stops when `low > high`. At that point `high` is the last "no" and `low` the first "yes".

<a id="5-binary-search-the-one-picture-to-remember"></a>

#### The one picture to remember

```text
question: nums[i] >= 5 ?

index    0  1  2  3  4  5
value    1  3  4  5  5  8
answer   no no no YES YES YES
                  ^
                  low ends here: the first yes
```

Every binary search is this picture with a different question.

```javascript
function firstYes(answers) {
    // answers look like [false, false, true, true]
    let low = 0, high = answers.length - 1;
    while (low <= high) {
        const mid = low + Math.floor((high - low) / 2);
        if (answers[mid]) high = mid - 1;
        else low = mid + 1;
    }
    return low;
}

console.log(firstYes([false, false, false, true, true]));  // 3
```

```python
def first_yes(answers):
    # answers look like [False, False, True, True]
    low, high = 0, len(answers) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if answers[mid]:
            high = mid - 1
        else:
            low = mid + 1
    return low

print(first_yes([False, False, False, True, True]))  # 3
```

> **Interactive animation:** `code 20-c1`

<a id="5-binary-search-the-right-question-for-each-array"></a>

#### The right question for each array

1. **Rotated arrays**: at least one half around the middle is sorted normally. Find out which one, and check whether the target lies in it.
2. **Minimum of a rotated array**: it is in the half that is **not** sorted, or it is the first item of the sorted half.
3. **Pairs**: when everything appears twice, the position of a pair (even, odd) tells you on which side the single item is.
4. **Peak**: you do not need a sorted array. It is enough that one side is guaranteed to contain a peak.
5. **Rows and columns sorted**: start in the top right corner. Everything left is smaller, everything below is larger, so each comparison removes a row or a column.
6. **Peak in a matrix**: binary search over columns, and take the largest item of the middle column.

```javascript
function sortedHalf(nums) {
    const mid = Math.floor((nums.length - 1) / 2);
    return nums[0] <= nums[mid] ? "left" : "right";
}

console.log(sortedHalf([4, 5, 6, 7, 0, 1]));  // left
console.log(sortedHalf([7, 0, 1, 2, 4, 5]));  // right
```

```python
def sorted_half(nums):
    mid = (len(nums) - 1) // 2
    return "left" if nums[0] <= nums[mid] else "right"

print(sorted_half([4, 5, 6, 7, 0, 1]))  # left
print(sorted_half([7, 0, 1, 2, 4, 5]))  # right
```

> **Interactive animation:** `code 21-c1`

> **Analogy** 📖
>
> **Picture it — guessing a number**
>
> "Think of a number from 1 to 100." You say 50, the other says "higher", and 50 numbers are gone at once. After 7 guesses you always have it.

> **Tip**
>
> Test every binary search with 1 and 2 items, and with a target smaller and larger than everything. Nearly all bugs show up there.

> **Tip**
>
> In a rotated array, first decide which half is sorted, and only then ask where the target is. Doing both at once leads to confusion.

> **Warning**
>
> Mixing the styles `low <= high` with `high = mid` creates an endless loop. Choose one style and stay with it.

> **Warning**
>
> Duplicates can hide the break: with `[3, 1, 3, 3, 3]` you cannot see which half is sorted. Then you can only drop one item from each side.

> **Key idea**
>
> Find a question that is "no" at first and "yes" from some point on. Then search for the first yes.

### Questions

1. Find peak element (Core)

A peak is larger than its neighbours. Neighbours are always different, and outside the array the values count as minus infinity. Return the index of any peak.

```text
[1, 2, 3, 1] -> 2
```

<a id="5-binary-search-q1-walk-uphill"></a>

#### 1. Walk uphill **T(log N), S(1)**

Compare the middle with its right neighbour. If the right one is larger, you are on a rising slope, and a peak must come on the right: either the slope turns, or it ends at the border, where the outside is lower. Otherwise the peak is at the middle or on the left.

```javascript
// Approach: Walk uphill
function findPeak(nums) {
    let low = 0, high = nums.length - 1;
    while (low < high) {
        const mid = Math.floor((low + high) / 2);
        if (nums[mid] < nums[mid + 1]) low = mid + 1;
        else high = mid;
    }
    return low;
}

console.log(findPeak([1, 2, 3, 1]));  // 2
console.log(findPeak([5, 4, 3]));  // 0

// Time Complexity: O(log N) - the space halves in every step
// Space Complexity: O(1) - two borders
```

```python
# Approach: Walk uphill
def find_peak(nums):
    low, high = 0, len(nums) - 1
    while low < high:
        mid = (low + high) // 2
        if nums[mid] < nums[mid + 1]:
            low = mid + 1
        else:
            high = mid
    return low

print(find_peak([1, 2, 3, 1]))  # 2
print(find_peak([5, 4, 3]))  # 0

# Time Complexity: O(log N) - the space halves in every step
# Space Complexity: O(1) - two borders
```

> **Interactive animation:** `code 23-q3`

2. Find minimum in Rotated Sorted Array (Core)

A sorted array with different values was rotated. Return its smallest item.

```text
[4, 5, 6, 7, 0, 1, 2] -> 0
```

<a id="5-binary-search-q2-take-the-first-item-of-the-sorted-half"></a>

#### 1. Take the first item of the sorted half **T(log N), S(1)**

In every step one half is sorted, and its smallest item is its first one. Compare it with the best value, and then this half is finished. Continue in the other half.

```javascript
// Approach: Take the first item of the sorted half
function findMin(nums) {
    let low = 0, high = nums.length - 1, best = Infinity;
    while (low <= high) {
        const mid = low + Math.floor((high - low) / 2);
        if (nums[low] <= nums[mid]) {
            best = Math.min(best, nums[low]);
            low = mid + 1;
        } else {
            best = Math.min(best, nums[mid]);
            high = mid - 1;
        }
    }
    return best;
}

console.log(findMin([4, 5, 6, 7, 0, 1, 2]));  // 0
console.log(findMin([1, 2, 3]));  // 1

// Time Complexity: O(log N) - the space halves in every step
// Space Complexity: O(1) - two borders and the best value
```

```python
# Approach: Take the first item of the sorted half
def find_min(nums):
    low, high, best = 0, len(nums) - 1, float("inf")
    while low <= high:
        mid = low + (high - low) // 2
        if nums[low] <= nums[mid]:
            best = min(best, nums[low])
            low = mid + 1
        else:
            best = min(best, nums[mid])
            high = mid - 1
    return best

print(find_min([4, 5, 6, 7, 0, 1, 2]))  # 0
print(find_min([1, 2, 3]))  # 1

# Time Complexity: O(log N) - the space halves in every step
# Space Complexity: O(1) - two borders and the best value
```

> **Interactive animation:** `code 21-q6`

3. Search in rotated sorted array-II (Core)

A sorted array, in which values may repeat, was rotated. Return whether `target` is in the array.

```text
[2, 5, 6, 0, 0, 1, 2], target 0 -> true
```

<a id="5-binary-search-q3-shrink-when-the-ends-are-equal"></a>

#### 1. Shrink when the ends are equal **T(log N), S(1)**

Compare `nums[low]` with `nums[mid]` to see which half is sorted, and check whether the target lies in it. Only one case needs care. If `nums[low]`, `nums[mid]` and `nums[high]` are all equal, you cannot see which half is sorted. The middle is not the target, so the two ends are not either: drop both and continue.

```javascript
// Approach: Shrink when the ends are equal
function existsRotated(nums, target) {
    let low = 0, high = nums.length - 1;
    while (low <= high) {
        const mid = low + Math.floor((high - low) / 2);
        if (nums[mid] === target) return true;
        if (nums[low] === nums[mid] && nums[mid] === nums[high]) {
            low++;
            high--;
        } else if (nums[low] <= nums[mid]) {
            if (nums[low] <= target && target < nums[mid]) high = mid - 1;
            else low = mid + 1;
        } else {
            if (nums[mid] < target && target <= nums[high]) low = mid + 1;
            else high = mid - 1;
        }
    }
    return false;
}

console.log(existsRotated([3, 1, 3, 3, 3], 1));  // true
console.log(existsRotated([2, 5, 6, 0, 0, 1, 2], 3));  // false

// Time Complexity: O(log N) - on average; O(N) if almost all items are equal
// Space Complexity: O(1) - two borders
```

```python
# Approach: Shrink when the ends are equal
def exists_rotated(nums, target):
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if nums[mid] == target:
            return True
        if nums[low] == nums[mid] == nums[high]:
            low += 1
            high -= 1
        elif nums[low] <= nums[mid]:
            if nums[low] <= target < nums[mid]:
                high = mid - 1
            else:
                low = mid + 1
        else:
            if nums[mid] < target <= nums[high]:
                low = mid + 1
            else:
                high = mid - 1
    return False

print(exists_rotated([3, 1, 3, 3, 3], 1))  # True
print(exists_rotated([2, 5, 6, 0, 0, 1, 2], 3))  # False

# Time Complexity: O(log N) - on average; O(N) if almost all items are equal
# Space Complexity: O(1) - two borders
```

> **Interactive animation:** `code 21-q5`

4. Single element in sorted array (Core)

Every item of the sorted array appears twice, except one. Return that one.

```text
[1, 1, 2, 3, 3, 4, 4] -> 2
```

<a id="5-binary-search-q4-xor-everything"></a>

#### 1. XOR everything **T(N), S(1)**

Pairs cancel. This works for any order, so it does not use that the array is sorted.

```javascript
// Approach: XOR everything
function singleElement(nums) {
    let xor = 0;
    for (const x of nums) xor ^= x;
    return xor;
}

console.log(singleElement([1, 1, 2, 3, 3, 4, 4]));  // 2
console.log(singleElement([5]));  // 5

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - one number
```

```python
# Approach: XOR everything
def single_element(nums):
    xor = 0
    for x in nums:
        xor ^= x
    return xor

print(single_element([1, 1, 2, 3, 3, 4, 4]))  # 2
print(single_element([5]))  # 5

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - one number
```

<a id="5-binary-search-q4-check-the-pair-position"></a>

#### 2. Check the pair position **T(log N), S(1)**

Before the single item, pairs sit at `(even, odd)`. After it, everything is shifted and pairs sit at `(odd, even)`. Move `mid` to an even index and look at its right neighbour. If they are equal, the order is still fine up to here, so the single item is on the right.

```javascript
// Approach: Check the pair position
function singleElement(nums) {
    let low = 0, high = nums.length - 1;
    while (low < high) {
        let mid = low + Math.floor((high - low) / 2);
        if (mid % 2 === 1) mid--;
        if (nums[mid] === nums[mid + 1]) low = mid + 2;
        else high = mid;
    }
    return nums[low];
}

console.log(singleElement([1, 1, 2, 3, 3, 4, 4]));  // 2
console.log(singleElement([5]));  // 5

// Time Complexity: O(log N) - the space halves in every step
// Space Complexity: O(1) - two borders
```

```python
# Approach: Check the pair position
def single_element(nums):
    low, high = 0, len(nums) - 1
    while low < high:
        mid = low + (high - low) // 2
        if mid % 2 == 1:
            mid -= 1
        if nums[mid] == nums[mid + 1]:
            low = mid + 2
        else:
            high = mid
    return nums[low]

print(single_element([1, 1, 2, 3, 3, 4, 4]))  # 2
print(single_element([5]))  # 5

# Time Complexity: O(log N) - the space halves in every step
# Space Complexity: O(1) - two borders
```

> **Interactive animation:** `code 21-q8`

5. Search in 2D matrix - II (Core)

Rows are sorted from left to right and columns from top to bottom, but a row may start with smaller numbers than the row above ends with. Return whether `target` is in the matrix.

```text
1 4 7
2 5 8     target 6 -> true
3 6 9
```

<a id="5-binary-search-q5-staircase-from-the-top-right"></a>

#### 1. Staircase from the top right **T(N + M), S(1)**

In the top right corner the item is the largest of its row and the smallest of its column. If it is too large, its whole column is too large. If it is too small, its whole row is too small.

```javascript
// Approach: Staircase from the top right
function searchSorted(matrix, target) {
    let r = 0, c = matrix[0].length - 1;
    while (r < matrix.length && c >= 0) {
        if (matrix[r][c] === target) return true;
        if (matrix[r][c] > target) c--;
        else r++;
    }
    return false;
}

console.log(searchSorted([[1, 4, 7], [2, 5, 8], [3, 6, 9]], 6));  // true
console.log(searchSorted([[1, 4], [2, 5]], 3));  // false

// Time Complexity: O(N + M) - every step removes a row or a column
// Space Complexity: O(1) - one position
```

```python
# Approach: Staircase from the top right
def search_sorted(matrix, target):
    r, c = 0, len(matrix[0]) - 1
    while r < len(matrix) and c >= 0:
        if matrix[r][c] == target:
            return True
        if matrix[r][c] > target:
            c -= 1
        else:
            r += 1
    return False

print(search_sorted([[1, 4, 7], [2, 5, 8], [3, 6, 9]], 6))  # True
print(search_sorted([[1, 4], [2, 5]], 3))  # False

# Time Complexity: O(N + M) - every step removes a row or a column
# Space Complexity: O(1) - one position
```

> **Interactive animation:** `code 24-q3`

6. Find Peak Element - II (Core)

A peak in a matrix is larger than its four neighbours. Neighbours are always different, and outside the matrix the values count as `-1`. Return the position of any peak.

```text
10 20 15
21 30 14    -> [1, 1]   (30)
 7 16 32
```

<a id="5-binary-search-q6-largest-item-of-the-middle-column"></a>

#### 1. Largest item of the middle column **T(N log M), S(1)**

Take the largest item of the middle column. It already beats its upper and lower neighbour. If the left neighbour is larger, there must be a peak in the left part, because the path uphill can never come back over this column. The same holds for the right.

```javascript
// Approach: Largest item of the middle column
function findPeakGrid(matrix) {
    let low = 0, high = matrix[0].length - 1;
    while (low <= high) {
        const c = Math.floor((low + high) / 2);
        let r = 0;
        for (let i = 1; i < matrix.length; i++) if (matrix[i][c] > matrix[r][c]) r = i;
        const left = c > 0 ? matrix[r][c - 1] : -1;
        const right = c < matrix[0].length - 1 ? matrix[r][c + 1] : -1;
        if (left > matrix[r][c]) high = c - 1;
        else if (right > matrix[r][c]) low = c + 1;
        else return [r, c];
    }
    return [-1, -1];
}

console.log(findPeakGrid([[10, 20, 15], [21, 30, 14], [7, 16, 32]]));  // [ 1, 1 ]
console.log(findPeakGrid([[1, 4], [3, 2]]));  // [ 1, 0 ]

// Time Complexity: O(N log M) - a column scan per step
// Space Complexity: O(1) - two borders
```

```python
# Approach: Largest item of the middle column
def find_peak_grid(matrix):
    low, high = 0, len(matrix[0]) - 1
    while low <= high:
        c = (low + high) // 2
        r = 0
        for i in range(1, len(matrix)):
            if matrix[i][c] > matrix[r][c]:
                r = i
        left = matrix[r][c - 1] if c > 0 else -1
        right = matrix[r][c + 1] if c < len(matrix[0]) - 1 else -1
        if left > matrix[r][c]:
            high = c - 1
        elif right > matrix[r][c]:
            low = c + 1
        else:
            return [r, c]
    return [-1, -1]

print(find_peak_grid([[10, 20, 15], [21, 30, 14], [7, 16, 32]]))  # [1, 1]
print(find_peak_grid([[1, 4], [3, 2]]))  # [1, 0]

# Time Complexity: O(N log M) - a column scan per step
# Space Complexity: O(1) - two borders
```

> **Interactive animation:** `code 24-q4`

<a id="6-search-on-answer"></a>

## 6. Search on Answer

### Theory

Here you do not search in an array. You search in the **range of possible answers**: guess an answer, check it with a simple loop, and halve the range.

1. **Recognise it**: "the smallest speed / capacity / number of days such that ... is possible".
2. **Range**: the smallest and the largest answer that could make sense.
3. **Check**: `isPossible(x)`, usually one greedy pass over the array.
4. **Monotone**: if `x` works, everything larger works too. Without this property binary search is wrong.

```text
Koko eats at speed s, 8 hours allowed

speed      1   2   3   4   5   6 ...
hours     27  15  10   8   8   6
possible   no  no  no YES YES YES
                       ^ the answer: the first yes
```

```javascript
function smallestSquareAtLeast(target) {
    let low = 0, high = target;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        const possible = mid * mid >= target;
        if (possible) high = mid - 1;
        else low = mid + 1;
    }
    return low;
}

console.log(smallestSquareAtLeast(20));  // 5
```

```python
def smallest_square_at_least(target):
    low, high = 0, target
    while low <= high:
        mid = (low + high) // 2
        possible = mid * mid >= target
        if possible:
            high = mid - 1
        else:
            low = mid + 1
    return low

print(smallest_square_at_least(20))  # 5
```

> **Interactive animation:** `code 22-c1`

<a id="6-search-on-answer-two-directions"></a>

#### Two directions

1. **Largest minimum** (Aggressive Cows): search the last yes.
2. **Smallest maximum** (books, painters, split array): search the first yes.
3. **Median**: search the value, and count with an upper bound in each row.

> **Analogy** 📖
>
> **Picture it — tuning a tap**
>
> You want the smallest opening that fills the bucket in time. You do not calculate it. You try half open, see that it is enough, try a quarter, see that it is too little, and so on.

> **Tip**
>
> Write the check function first and test it alone. The binary search around it is always the same six lines.

> **Tip**
>
> Before you code, name the two directions: "if the guess works, I try smaller or larger?" That decides everything else.

> **Warning**
>
> Choose the lower limit carefully. In "allocate books" it is the **largest single item**, because that item must fit somewhere.

> **Key idea**
>
> Smallest x that works: search the first yes. Largest x that works: search the last yes.

### Questions

1. Find Nth root of a number (Core)

Return the whole number `x` with `x^n = m`, or `-1` if there is none.

```text
n = 3, m = 27 -> 3      n = 4, m = 69 -> -1
```

<a id="6-search-on-answer-q1-search-the-base"></a>

#### 1. Search the base **T(N log M), S(1)**

Compare `mid^n` with `m`. Stop multiplying as soon as the product is larger than `m`: the result is already clear, and the number cannot overflow.

```javascript
// Approach: Search the base
function nthRoot(n, m) {
    let low = 1, high = m;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        let power = 1;
        for (let i = 0; i < n && power <= m; i++) power *= mid;
        if (power === m) return mid;
        if (power < m) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

console.log(nthRoot(3, 27));  // 3
console.log(nthRoot(4, 69));  // -1

// Time Complexity: O(N log M) - a power calculation in each step
// Space Complexity: O(1) - two borders
```

```python
# Approach: Search the base
def nth_root(n, m):
    low, high = 1, m
    while low <= high:
        mid = (low + high) // 2
        power = 1
        for _ in range(n):
            power *= mid
            if power > m:
                break
        if power == m:
            return mid
        if power < m:
            low = mid + 1
        else:
            high = mid - 1
    return -1

print(nth_root(3, 27))  # 3
print(nth_root(4, 69))  # -1

# Time Complexity: O(N log M) - a power calculation in each step
# Space Complexity: O(1) - two borders
```

> **Interactive animation:** `code 22-q2`

2. Koko eating bananas (Pro)

Koko eats `s` bananas per hour from one pile. If the pile has fewer, she waits until the hour is over. Return the smallest speed that finishes all piles in `h` hours.

```text
piles [3, 6, 7, 11], h = 8 -> 4
```

<a id="6-search-on-answer-q2-try-every-speed"></a>

#### 1. Try every speed **T(N * M), S(1)**

Start with speed 1 and calculate the hours. The first speed that is fast enough is the answer.

```javascript
// Approach: Try every speed
function minSpeed(piles, h) {
    for (let speed = 1; ; speed++) {
        let hours = 0;
        for (const p of piles) hours += Math.ceil(p / speed);
        if (hours <= h) return speed;
    }
}

console.log(minSpeed([3, 6, 7, 11], 8));  // 4
console.log(minSpeed([30, 11, 23, 4, 20], 5));  // 30

// Time Complexity: O(N * M) - one pass per speed, m is the largest pile
// Space Complexity: O(1) - two numbers
```

```python
# Approach: Try every speed
def min_speed(piles, h):
    speed = 1
    while True:
        hours = 0
        for p in piles:
            hours += (p + speed - 1) // speed
        if hours <= h:
            return speed
        speed += 1

print(min_speed([3, 6, 7, 11], 8))  # 4
print(min_speed([30, 11, 23, 4, 20], 5))  # 30

# Time Complexity: O(N * M) - one pass per speed, m is the largest pile
# Space Complexity: O(1) - two numbers
```

<a id="6-search-on-answer-q2-search-the-speed"></a>

#### 2. Search the speed **T(N log M), S(1)**

Faster eating never needs more hours. So the speeds are "too slow" at first and "fast enough" from some point on. A speed above the largest pile never helps, because each pile costs at least one hour.

```javascript
// Approach: Search the speed
function minSpeed(piles, h) {
    let low = 1, high = Math.max(...piles);
    while (low <= high) {
        const speed = Math.floor((low + high) / 2);
        let hours = 0;
        for (const p of piles) hours += Math.ceil(p / speed);
        if (hours <= h) high = speed - 1;
        else low = speed + 1;
    }
    return low;
}

console.log(minSpeed([3, 6, 7, 11], 8));  // 4
console.log(minSpeed([30, 11, 23, 4, 20], 5));  // 30

// Time Complexity: O(N log M) - one pass per guess, m is the largest pile
// Space Complexity: O(1) - two borders
```

```python
# Approach: Search the speed
def min_speed(piles, h):
    low, high = 1, max(piles)
    while low <= high:
        speed = (low + high) // 2
        hours = 0
        for p in piles:
            hours += (p + speed - 1) // speed
        if hours <= h:
            high = speed - 1
        else:
            low = speed + 1
    return low

print(min_speed([3, 6, 7, 11], 8))  # 4
print(min_speed([30, 11, 23, 4, 20], 5))  # 30

# Time Complexity: O(N log M) - one pass per guess, m is the largest pile
# Space Complexity: O(1) - two borders
```

> **Interactive animation:** `code 22-q4`

3. Aggressive Cows (Pro)

Place `k` cows in stalls at the given positions, so that the smallest distance between two cows is as large as possible. Return that distance.

```text
stalls [1, 2, 4, 8, 9], k = 3 -> 3   (1, 4, 8)
```

<a id="6-search-on-answer-q3-search-the-distance"></a>

#### 1. Search the distance **T(N log N + N log D), S(1)**

For a distance `d`, put the first cow in the first stall and each next cow in the first stall that is far enough. If `k` cows fit, try a larger distance. Search the **last** yes, so `high` holds the answer at the end.

```javascript
// Approach: Search the distance
function maxMinDistance(stalls, k) {
    stalls.sort((a, b) => a - b);
    let low = 1, high = stalls[stalls.length - 1] - stalls[0];
    while (low <= high) {
        const d = Math.floor((low + high) / 2);
        let cows = 1, last = stalls[0];
        for (const s of stalls) {
            if (s - last >= d) { cows++; last = s; }
        }
        if (cows >= k) low = d + 1;
        else high = d - 1;
    }
    return high;
}

console.log(maxMinDistance([1, 2, 8, 4, 9], 3));  // 3
console.log(maxMinDistance([0, 3, 4, 7, 10, 9], 4));  // 3

// Time Complexity: O(N log N + N log D) - sorting, then one pass per guess; d is the range of positions
// Space Complexity: O(1) - sorting in place
```

```python
# Approach: Search the distance
def max_min_distance(stalls, k):
    stalls.sort()
    low, high = 1, stalls[-1] - stalls[0]
    while low <= high:
        d = (low + high) // 2
        cows, last = 1, stalls[0]
        for s in stalls:
            if s - last >= d:
                cows += 1
                last = s
        if cows >= k:
            low = d + 1
        else:
            high = d - 1
    return high

print(max_min_distance([1, 2, 8, 4, 9], 3))  # 3
print(max_min_distance([0, 3, 4, 7, 10, 9], 4))  # 3

# Time Complexity: O(N log N + N log D) - sorting, then one pass per guess; d is the range of positions
# Space Complexity: O(1) - sorting in place
```

> **Interactive animation:** `code 23-q1`

4. Book Allocation Problem (Pro)

Give all books, in order, to `m` students. Each student gets at least one book. Return the smallest possible value of the most pages that one student has to read, or `-1` if there are fewer books than students.

```text
[12, 34, 67, 90], m = 2 -> 113   (12+34+67 | 90)
```

<a id="6-search-on-answer-q4-search-the-page-limit"></a>

#### 1. Search the page limit **T(N log S), S(1)**

Guess a page limit and count the students you need. If fewer students than `m` are needed, that is fine: you can always split a part further without raising the maximum.

```javascript
// Approach: Search the page limit
function minMaxPages(books, m) {
    if (m > books.length) return -1;
    let low = Math.max(...books), high = books.reduce((a, b) => a + b, 0);
    while (low <= high) {
        const limit = Math.floor((low + high) / 2);
        let students = 1, pages = 0;
        for (const b of books) {
            if (pages + b > limit) { students++; pages = 0; }
            pages += b;
        }
        if (students <= m) high = limit - 1;
        else low = limit + 1;
    }
    return low;
}

console.log(minMaxPages([12, 34, 67, 90], 2));  // 113
console.log(minMaxPages([10, 20], 3));  // -1

// Time Complexity: O(N log S) - one pass per guess, s is the sum of all pages
// Space Complexity: O(1) - two borders and two counters
```

```python
# Approach: Search the page limit
def min_max_pages(books, m):
    if m > len(books):
        return -1
    low, high = max(books), sum(books)
    while low <= high:
        limit = (low + high) // 2
        students, pages = 1, 0
        for b in books:
            if pages + b > limit:
                students += 1
                pages = 0
            pages += b
        if students <= m:
            high = limit - 1
        else:
            low = limit + 1
    return low

print(min_max_pages([12, 34, 67, 90], 2))  # 113
print(min_max_pages([10, 20], 3))  # -1

# Time Complexity: O(N log S) - one pass per guess, s is the sum of all pages
# Space Complexity: O(1) - two borders and two counters
```

> **Interactive animation:** `code 23-q2`

5. Matrix Median (Pro)

Each row is sorted, and the number of cells is odd. Return the median of all cells.

```text
1 4 9
2 5 6    -> 5     sorted: 1 2 3 4 5 6 7 8 9
3 7 8
```

<a id="6-search-on-answer-q5-search-the-value"></a>

#### 1. Search the value **T(N log M * log V), S(1)**

The median is the smallest value `v` for which more than half of the cells are `<= v`. Search `v` between the smallest and the largest item. To count the cells `<= v`, use an upper bound in each sorted row.

```javascript
// Approach: Search the value
function countAtMost(row, v) {
    let low = 0, high = row.length - 1;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        if (row[mid] <= v) low = mid + 1;
        else high = mid - 1;
    }
    return low;
}

function matrixMedian(matrix) {
    const m = matrix[0].length;
    const half = Math.floor((matrix.length * m) / 2);
    let low = Math.min(...matrix.map((row) => row[0]));
    let high = Math.max(...matrix.map((row) => row[m - 1]));
    while (low <= high) {
        const v = Math.floor((low + high) / 2);
        let count = 0;
        for (const row of matrix) count += countAtMost(row, v);
        if (count <= half) low = v + 1;
        else high = v - 1;
    }
    return low;
}

console.log(matrixMedian([[1, 4, 9], [2, 5, 6], [3, 7, 8]]));  // 5
console.log(matrixMedian([[1, 3, 5], [2, 6, 9], [3, 6, 9]]));  // 5

// Time Complexity: O(N log M * log V) - a count over all rows per guess, v is the range of values
// Space Complexity: O(1) - two borders
```

```python
# Approach: Search the value
def count_at_most(row, v):
    low, high = 0, len(row) - 1
    while low <= high:
        mid = (low + high) // 2
        if row[mid] <= v:
            low = mid + 1
        else:
            high = mid - 1
    return low

def matrix_median(matrix):
    m = len(matrix[0])
    half = len(matrix) * m // 2
    low = min(row[0] for row in matrix)
    high = max(row[-1] for row in matrix)
    while low <= high:
        v = (low + high) // 2
        count = 0
        for row in matrix:
            count += count_at_most(row, v)
        if count <= half:
            low = v + 1
        else:
            high = v - 1
    return low

print(matrix_median([[1, 4, 9], [2, 5, 6], [3, 7, 8]]))  # 5
print(matrix_median([[1, 3, 5], [2, 6, 9], [3, 6, 9]]))  # 5

# Time Complexity: O(N log M * log V) - a count over all rows per guess, v is the range of values
# Space Complexity: O(1) - two borders
```

> **Warning**
>
> The guess `v` does not have to be in the matrix. The first value that passes the check always is, because the count only changes at real items.

> **Interactive animation:** `code 24-q5`

<a id="7-partition-search"></a>

## 7. Partition Search

### Theory

Two sorted arrays, and a question about their common order. You do not merge them. You search for the right place to cut them.

1. **Two sorted arrays**: search how many items the left part takes from the shorter array.
2. **A cut is right** when the last item on the left of each array is not larger than the first item on the right of the other one.
3. **A cut is wrong** in one of two ways, and each tells you in which direction to continue. So this is a normal binary search.

```javascript
function leftPart(a, b, cutA, half) {
    const cutB = half - cutA;
    return [a.slice(0, cutA), b.slice(0, cutB)];
}

console.log(leftPart([1, 3, 8], [2, 7, 9, 11], 2, 4));  // [ [ 1, 3 ], [ 2, 7 ] ]
```

```python
def left_part(a, b, cut_a, half):
    cut_b = half - cut_a
    return [a[:cut_a], b[:cut_b]]

print(left_part([1, 3, 8], [2, 7, 9, 11], 2, 4))  # [[1, 3], [2, 7]]
```

> **Interactive animation:** `code 23-c1`

> **Analogy** 📖
>
> **Picture it — cutting two loaves**
>
> For the median of two sorted arrays, cut both loaves so that the left pieces together are half of the bread. The cut is right when every slice on the left is not larger than every slice on the right.

> **Warning**
>
> A cut may take nothing or everything from one array. Use minus infinity and infinity for the missing neighbours.

> **Key idea**
>
> Search the cut in the shorter array. The cut in the other array follows from it.

### Questions

1. Kth element of 2 sorted arrays (Pro)

Return the `k`-th smallest item of all items in two sorted arrays. `k` starts at 1.

```text
[2, 3, 6, 7, 9], [1, 4, 8, 10], k = 5 -> 6
```

<a id="7-partition-search-q1-search-the-cut"></a>

#### 1. Search the cut **T(log min(N, M)), S(1)**

Cut both arrays so that `k` items stand on the left: `cutA` from `a`, the rest from `b`. The cut is right if no item on the left is larger than an item on the right. The answer is the larger of the two last left items. The limits need care: take at least `k - m` items from `a` if `b` is too short, and never more than `k`.

```javascript
// Approach: Search the cut
function kthElement(a, b, k) {
    if (a.length > b.length) return kthElement(b, a, k);
    let low = Math.max(0, k - b.length), high = Math.min(k, a.length);
    while (low <= high) {
        const cutA = Math.floor((low + high) / 2), cutB = k - cutA;
        const leftA = cutA > 0 ? a[cutA - 1] : -Infinity;
        const leftB = cutB > 0 ? b[cutB - 1] : -Infinity;
        const rightA = cutA < a.length ? a[cutA] : Infinity;
        const rightB = cutB < b.length ? b[cutB] : Infinity;
        if (leftA > rightB) high = cutA - 1;
        else if (leftB > rightA) low = cutA + 1;
        else return Math.max(leftA, leftB);
    }
    return -1;
}

console.log(kthElement([2, 3, 6, 7, 9], [1, 4, 8, 10], 5));  // 6
console.log(kthElement([1], [2, 3], 3));  // 3

// Time Complexity: O(log min(N, M)) - binary search over the shorter array
// Space Complexity: O(1) - two borders
```

```python
# Approach: Search the cut
def kth_element(a, b, k):
    if len(a) > len(b):
        return kth_element(b, a, k)
    inf = float("inf")
    low, high = max(0, k - len(b)), min(k, len(a))
    while low <= high:
        cut_a = (low + high) // 2
        cut_b = k - cut_a
        left_a = a[cut_a - 1] if cut_a > 0 else -inf
        left_b = b[cut_b - 1] if cut_b > 0 else -inf
        right_a = a[cut_a] if cut_a < len(a) else inf
        right_b = b[cut_b] if cut_b < len(b) else inf
        if left_a > right_b:
            high = cut_a - 1
        elif left_b > right_a:
            low = cut_a + 1
        else:
            return max(left_a, left_b)
    return -1

print(kth_element([2, 3, 6, 7, 9], [1, 4, 8, 10], 5))  # 6
print(kth_element([1], [2, 3], 3))  # 3

# Time Complexity: O(log min(N, M)) - binary search over the shorter array
# Space Complexity: O(1) - two borders
```

> **Interactive animation:** `code 23-q5`

2. Median of 2 sorted arrays (Pro)

Return the median of all items of two sorted arrays.

```text
[1, 3], [2] -> 2      [1, 2], [3, 4] -> 2.5
```

<a id="7-partition-search-q2-merge-until-the-middle"></a>

#### 1. Merge until the middle **T(N + M), S(1)**

Walk through both arrays like in a merge, but only count. Keep the last two values: they are the two middle items when you arrive there.

```javascript
// Approach: Merge until the middle
function median(a, b) {
    const total = a.length + b.length, half = Math.floor(total / 2);
    let i = 0, j = 0, prev = 0, cur = 0;
    for (let step = 0; step <= half; step++) {
        prev = cur;
        if (j === b.length || (i < a.length && a[i] <= b[j])) cur = a[i++];
        else cur = b[j++];
    }
    return total % 2 === 1 ? cur : (prev + cur) / 2;
}

console.log(median([1, 3], [2]));  // 2
console.log(median([1, 2], [3, 4]));  // 2.5
console.log(median([1, 3, 8], [7, 9, 10, 11]));  // 8

// Time Complexity: O(N + M) - half of the items are visited
// Space Complexity: O(1) - the last two values
```

```python
# Approach: Merge until the middle
def median(a, b):
    total = len(a) + len(b)
    half = total // 2
    i = j = prev = cur = 0
    for _ in range(half + 1):
        prev = cur
        if j == len(b) or (i < len(a) and a[i] <= b[j]):
            cur = a[i]
            i += 1
        else:
            cur = b[j]
            j += 1
    return cur if total % 2 == 1 else (prev + cur) / 2

print(median([1, 3], [2]))  # 2
print(median([1, 2], [3, 4]))  # 2.5
print(median([1, 3, 8], [7, 9, 10, 11]))  # 8

# Time Complexity: O(N + M) - half of the items are visited
# Space Complexity: O(1) - the last two values
```

<a id="7-partition-search-q2-search-the-cut"></a>

#### 2. Search the cut **T(log min(N, M)), S(1)**

The left half has `half` items: `cutA` from the first array and the rest from the second. The cut is right if the last item left in each array is not larger than the first item right in the other array. If `leftA > rightB`, take fewer from `a`; otherwise take more. Missing neighbours count as minus or plus infinity.

```javascript
// Approach: Search the cut
function median(a, b) {
    if (a.length > b.length) return median(b, a);
    const total = a.length + b.length, half = Math.floor((total + 1) / 2);
    let low = 0, high = a.length;
    while (low <= high) {
        const cutA = Math.floor((low + high) / 2), cutB = half - cutA;
        const leftA = cutA > 0 ? a[cutA - 1] : -Infinity;
        const leftB = cutB > 0 ? b[cutB - 1] : -Infinity;
        const rightA = cutA < a.length ? a[cutA] : Infinity;
        const rightB = cutB < b.length ? b[cutB] : Infinity;
        if (leftA > rightB) high = cutA - 1;
        else if (leftB > rightA) low = cutA + 1;
        else {
            const left = Math.max(leftA, leftB);
            if (total % 2 === 1) return left;
            return (left + Math.min(rightA, rightB)) / 2;
        }
    }
    return -1;
}

console.log(median([1, 3], [2]));  // 2
console.log(median([1, 2], [3, 4]));  // 2.5
console.log(median([1, 3, 8], [7, 9, 10, 11]));  // 8

// Time Complexity: O(log min(N, M)) - binary search over the shorter array
// Space Complexity: O(1) - two borders
```

```python
# Approach: Search the cut
def median(a, b):
    if len(a) > len(b):
        return median(b, a)
    inf = float("inf")
    total = len(a) + len(b)
    half = (total + 1) // 2
    low, high = 0, len(a)
    while low <= high:
        cut_a = (low + high) // 2
        cut_b = half - cut_a
        left_a = a[cut_a - 1] if cut_a > 0 else -inf
        left_b = b[cut_b - 1] if cut_b > 0 else -inf
        right_a = a[cut_a] if cut_a < len(a) else inf
        right_b = b[cut_b] if cut_b < len(b) else inf
        if left_a > right_b:
            high = cut_a - 1
        elif left_b > right_a:
            low = cut_a + 1
        else:
            left = max(left_a, left_b)
            if total % 2 == 1:
                return left
            return (left + min(right_a, right_b)) / 2
    return -1

print(median([1, 3], [2]))  # 2
print(median([1, 2], [3, 4]))  # 2.5
print(median([1, 3, 8], [7, 9, 10, 11]))  # 8

# Time Complexity: O(log min(N, M)) - binary search over the shorter array
# Space Complexity: O(1) - two borders
```

> **Interactive animation:** `code 23-q4`

<a id="unit-4"></a>

## Unit 4 — Sliding Window and Two Pointers

Measure or count contiguous parts in linear time, with two borders that only move forward.

---

<a id="8-sliding-window"></a>

## 8. Sliding Window

### Theory

A window is a contiguous part of an array or string between two borders. Both borders only move forward, so all windows together cost linear time instead of quadratic.

- **All subarrays** `O(N^2)` <!-- bad -->
- **Sliding window** `O(N)` <!-- great -->
- **Extra memory** `small` <!-- good -->

<a id="8-sliding-window-the-four-window-patterns"></a>

#### The four window patterns

There are four patterns. Decide first which one you have, and then the code is almost fixed.

1. **Constant window**: the size `k` is given. Add the new item, remove the one that falls out.
2. **Longest valid window**: move the right border always. While the window is invalid, move the left border. Then measure.
3. **Shortest valid window**: move the right border until the window is valid. Then shrink from the left as long as it stays valid, and measure while shrinking.
4. **Number of windows with exactly k**: that is hard to do directly. Use `atMost(k) - atMost(k - 1)`.

```text
longest window with sum <= 14 in [2, 5, 1, 7, 10]

[2] 5  1  7  10     sum 2
[2  5] 1  7  10     sum 7
[2  5  1] 7  10     sum 8
[2  5  1  7] 10     sum 15  too large
 2 [5  1  7] 10     sum 13  length 3
```

```javascript
function longestAtMost(nums, limit) {
    let left = 0, sum = 0, best = 0;
    for (let right = 0; right < nums.length; right++) {
        sum += nums[right];
        while (sum > limit) sum -= nums[left++];
        best = Math.max(best, right - left + 1);
    }
    return best;
}

console.log(longestAtMost([2, 5, 1, 7, 10], 14));  // 3
```

```python
def longest_at_most(nums, limit):
    left = total = best = 0
    for right in range(len(nums)):
        total += nums[right]
        while total > limit:
            total -= nums[left]
            left += 1
        best = max(best, right - left + 1)
    return best

print(longest_at_most([2, 5, 1, 7, 10], 14))  # 3
```

> **Interactive animation:** `code 45-c1`

<a id="8-sliding-window-when-does-a-window-work"></a>

#### When does a window work?

1. Making the window longer must push the condition in **one** direction only, for example "the sum never gets smaller".
2. With negative numbers this breaks: a longer window may have a smaller sum. Then use prefix sums with a map.
3. The state of the window must be easy to update: a sum, a counter per letter, the number of different items.

<a id="8-sliding-window-a-hidden-window-of-constant-size"></a>

#### A hidden window of constant size

1. **Slide**: add one item, remove one item. The size never changes.
2. **Turn the question around**: the largest sum outside is the total minus the smallest sum inside.

<a id="8-sliding-window-state-and-condition-for-each-problem"></a>

#### State and condition for each problem

1. No repeated letters: last position of each letter.
2. At most `k` zeros: number of zeros.
3. At most `k` different items: counter map, use its size.
4. At most `k` replacements: `length - highest count <= k`.
5. Contains all letters of `t`: number of letters still missing.

> **Analogy** 🪟
>
> **Picture it — a caterpillar**
>
> The head moves forward and eats. When it is too full, the tail follows until it is comfortable again. Neither end ever goes back, so the caterpillar crosses the branch only once.

> **Tip**
>
> Say the condition as a sentence: "the window has at most two different fruits". The `while` loop is the opposite of this sentence.

> **Tip**
>
> Delete a key when its count is `0`. Only then the size of the map is the number of different items.

> **Warning**
>
> The loop inside the loop is not quadratic. `left` moves at most `N` times in the whole run.

> **Warning**
>
> For "shortest", start the answer with infinity and check at the end whether it was ever changed.

> **Key idea**
>
> Right border grows, left border repairs. Measure when the window is valid.

### Questions

1. Longest Substring Without Repeating Characters (Core)

Return the length of the longest substring in which no letter appears twice.

```text
"abcabcbb" -> 3   ("abc")
```

<a id="8-sliding-window-q1-jump-behind-the-last-position"></a>

#### 1. Jump behind the last position **T(N), S(K)**

Remember where each letter was seen last. If the new letter is already in the window, move the left border directly behind its old position. Never move the border back: an old position outside the window does not matter.

```javascript
// Approach: Jump behind the last position
function longestUnique(s) {
    const last = new Map();
    let left = 0, best = 0;
    for (let right = 0; right < s.length; right++) {
        const ch = s[right];
        if (last.has(ch)) left = Math.max(left, last.get(ch) + 1);
        last.set(ch, right);
        best = Math.max(best, right - left + 1);
    }
    return best;
}

console.log(longestUnique("abcabcbb"));  // 3
console.log(longestUnique("abba"));  // 2

// Time Complexity: O(N) - one pass
// Space Complexity: O(K) - last position of each different letter
```

```python
# Approach: Jump behind the last position
def longest_unique(s):
    last = {}
    left = best = 0
    for right in range(len(s)):
        ch = s[right]
        if ch in last:
            left = max(left, last[ch] + 1)
        last[ch] = right
        best = max(best, right - left + 1)
    return best

print(longest_unique("abcabcbb"))  # 3
print(longest_unique("abba"))  # 2

# Time Complexity: O(N) - one pass
# Space Complexity: O(K) - last position of each different letter
```

> **Interactive animation:** `code 47-q1`

2. Maximum Points You Can Obtain from Cards (Core)

Cards lie in a row. Take exactly `k` cards, each time from the left or the right end. Return the largest sum.

```text
[1, 2, 3, 4, 5, 6, 1], k = 3 -> 12   (1 + 6 + 5)
```

<a id="8-sliding-window-q2-exchange-left-cards-for-right-cards"></a>

#### 1. Exchange left cards for right cards **T(K), S(1)**

Start with the first `k` cards. Then give back the last of them and take one from the right end instead. After `k` such exchanges you have seen every possible split.

```javascript
// Approach: Exchange left cards for right cards
function maxScore(cards, k) {
    let sum = 0;
    for (let i = 0; i < k; i++) sum += cards[i];
    let best = sum;
    for (let i = 1; i <= k; i++) {
        sum += cards[cards.length - i] - cards[k - i];
        best = Math.max(best, sum);
    }
    return best;
}

console.log(maxScore([1, 2, 3, 4, 5, 6, 1], 3));  // 12
console.log(maxScore([2, 2, 2], 2));  // 4

// Time Complexity: O(K) - two short passes
// Space Complexity: O(1) - one sum
```

```python
# Approach: Exchange left cards for right cards
def max_score(cards, k):
    total = 0
    for i in range(k):
        total += cards[i]
    best = total
    for i in range(1, k + 1):
        total += cards[len(cards) - i] - cards[k - i]
        best = max(best, total)
    return best

print(max_score([1, 2, 3, 4, 5, 6, 1], 3))  # 12
print(max_score([2, 2, 2], 2))  # 4

# Time Complexity: O(K) - two short passes
# Space Complexity: O(1) - one sum
```

> **Interactive animation:** `code 46-q1`

3. Max Consecutive Ones III (Core)

You may flip at most `k` zeros to ones. Return the length of the longest run of ones.

```text
[1, 1, 0, 0, 1, 1, 1, 0], k = 1 -> 4
```

<a id="8-sliding-window-q3-at-most-k-zeros-in-the-window"></a>

#### 1. At most k zeros in the window **T(N), S(1)**

Do not flip anything. Ask instead: what is the longest window with at most `k` zeros? Count the zeros, and move the left border while there are too many.

```javascript
// Approach: At most k zeros in the window
function longestOnes(nums, k) {
    let left = 0, zeros = 0, best = 0;
    for (let right = 0; right < nums.length; right++) {
        if (nums[right] === 0) zeros++;
        while (zeros > k) {
            if (nums[left] === 0) zeros--;
            left++;
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}

console.log(longestOnes([1, 1, 0, 0, 1, 1, 1, 0], 1));  // 4
console.log(longestOnes([0, 0, 1], 0));  // 1

// Time Complexity: O(N) - both borders move at most n times
// Space Complexity: O(1) - one counter
```

```python
# Approach: At most k zeros in the window
def longest_ones(nums, k):
    left = zeros = best = 0
    for right in range(len(nums)):
        if nums[right] == 0:
            zeros += 1
        while zeros > k:
            if nums[left] == 0:
                zeros -= 1
            left += 1
        best = max(best, right - left + 1)
    return best

print(longest_ones([1, 1, 0, 0, 1, 1, 1, 0], 1))  # 4
print(longest_ones([0, 0, 1], 0))  # 1

# Time Complexity: O(N) - both borders move at most n times
# Space Complexity: O(1) - one counter
```

> **Interactive animation:** `code 47-q2`

4. Longest Repeating Character Replacement (Pro)

You may replace at most `k` letters. Return the length of the longest substring that can consist of one repeated letter.

```text
"AABABBA", k = 1 -> 4   ("AABA" -> "AAAA")
```

<a id="8-sliding-window-q4-keep-the-most-frequent-letter"></a>

#### 1. Keep the most frequent letter **T(N), S(1)**

In a window, keep the most frequent letter and replace all others. That costs `length - highest`. While it is more than `k`, move the left border. `highest` does not have to shrink again: only a window with a **higher** count can beat the best answer.

```javascript
// Approach: Keep the most frequent letter
function characterReplacement(s, k) {
    const count = new Map();
    let left = 0, highest = 0, best = 0;
    for (let right = 0; right < s.length; right++) {
        count.set(s[right], (count.get(s[right]) ?? 0) + 1);
        highest = Math.max(highest, count.get(s[right]));
        while (right - left + 1 - highest > k) {
            count.set(s[left], count.get(s[left]) - 1);
            left++;
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}

console.log(characterReplacement("AABABBA", 1));  // 4
console.log(characterReplacement("ABAB", 2));  // 4

// Time Complexity: O(N) - both borders move at most n times
// Space Complexity: O(1) - at most 26 counters
```

```python
# Approach: Keep the most frequent letter
def character_replacement(s, k):
    count = {}
    left = highest = best = 0
    for right in range(len(s)):
        count[s[right]] = count.get(s[right], 0) + 1
        highest = max(highest, count[s[right]])
        while right - left + 1 - highest > k:
            count[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best

print(character_replacement("AABABBA", 1))  # 4
print(character_replacement("ABAB", 2))  # 4

# Time Complexity: O(N) - both borders move at most n times
# Space Complexity: O(1) - at most 26 counters
```

> **Interactive animation:** `code 47-q5`

5. Longest Substring With At Most K Distinct Characters (Pro)

Return the length of the longest substring with at most `k` different letters.

```text
"aababbcaacc", k = 2 -> 6   ("aababb")
```

<a id="8-sliding-window-q5-counter-map-with-a-limit"></a>

#### 1. Counter map with a limit **T(N), S(K)**

Count the letters of the window in a map. While there are more than `k` different ones, remove letters from the left. The size of the map is the number of different letters in the window.

```javascript
// Approach: Counter map with a limit
function longestDistinct(s, k) {
    const count = new Map();
    let left = 0, best = 0;
    for (let right = 0; right < s.length; right++) {
        count.set(s[right], (count.get(s[right]) ?? 0) + 1);
        while (count.size > k) {
            const ch = s[left++];
            count.set(ch, count.get(ch) - 1);
            if (count.get(ch) === 0) count.delete(ch);
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}

console.log(longestDistinct("aababbcaacc", 2));  // 6
console.log(longestDistinct("abc", 1));  // 1

// Time Complexity: O(N) - both borders move at most n times
// Space Complexity: O(K) - at most k + 1 map entries
```

```python
# Approach: Counter map with a limit
def longest_distinct(s, k):
    count = {}
    left = best = 0
    for right in range(len(s)):
        count[s[right]] = count.get(s[right], 0) + 1
        while len(count) > k:
            ch = s[left]
            left += 1
            count[ch] -= 1
            if count[ch] == 0:
                del count[ch]
        best = max(best, right - left + 1)
    return best

print(longest_distinct("aababbcaacc", 2))  # 6
print(longest_distinct("abc", 1))  # 1

# Time Complexity: O(N) - both borders move at most n times
# Space Complexity: O(K) - at most k + 1 map entries
```

> **Interactive animation:** `code 47-q4`

6. Minimum Window Substring (Pro)

Return the shortest substring of `s` that contains all letters of `t`, including repeated ones. Return `""` if there is none.

```text
s = "ADOBECODEBANC", t = "ABC" -> "BANC"
```

<a id="8-sliding-window-q6-count-the-missing-letters"></a>

#### 1. Count the missing letters **T(N + M), S(K)**

`need` stores how many of each letter are still needed. It may become negative when the window has more than enough. `missing` counts the letters that are really missing. When it is `0`, the window is valid: measure it, then shrink from the left until a needed letter is lost.

```javascript
// Approach: Count the missing letters
function minWindow(s, t) {
    const need = new Map();
    for (const ch of t) need.set(ch, (need.get(ch) ?? 0) + 1);
    let missing = t.length, left = 0, start = 0, best = Infinity;
    for (let right = 0; right < s.length; right++) {
        const ch = s[right];
        if (need.has(ch)) {
            if (need.get(ch) > 0) missing--;
            need.set(ch, need.get(ch) - 1);
        }
        while (missing === 0) {
            if (right - left + 1 < best) { best = right - left + 1; start = left; }
            const out = s[left++];
            if (need.has(out)) {
                need.set(out, need.get(out) + 1);
                if (need.get(out) > 0) missing++;
            }
        }
    }
    return best === Infinity ? "" : s.slice(start, start + best);
}

console.log(minWindow("ADOBECODEBANC", "ABC"));  // BANC
console.log(minWindow("a", "aa") === "");  // true

// Time Complexity: O(N + M) - both borders move at most n times
// Space Complexity: O(K) - one counter per different letter of t
```

```python
# Approach: Count the missing letters
def min_window(s, t):
    need = {}
    for ch in t:
        need[ch] = need.get(ch, 0) + 1
    missing, left, start, best = len(t), 0, 0, float("inf")
    for right in range(len(s)):
        ch = s[right]
        if ch in need:
            if need[ch] > 0:
                missing -= 1
            need[ch] -= 1
        while missing == 0:
            if right - left + 1 < best:
                best = right - left + 1
                start = left
            out = s[left]
            left += 1
            if out in need:
                need[out] += 1
                if need[out] > 0:
                    missing += 1
    return "" if best == float("inf") else s[start:start + best]

print(min_window("ADOBECODEBANC", "ABC"))  # BANC
print(min_window("a", "aa") == "")  # True

# Time Complexity: O(N + M) - both borders move at most n times
# Space Complexity: O(K) - one counter per different letter of t
```

> **Interactive animation:** `code 47-q6`

<a id="9-counting-windows"></a>

## 9. Counting Windows

### Theory

Now you count windows instead of measuring them. Three ideas do the work.

1. **All windows that end here**: if the window from `left` to `right` is valid and every shorter one too, it adds `right - left + 1` windows.
2. **Exactly = at most minus at most**: `exactly(k) = atMost(k) - atMost(k - 1)`.
3. **Last positions**: for "contains all", the smallest last position decides how many starts are possible.

```text
windows ending at index 3, left border at 1

index    0  1  2  3
            [------]      three windows:
               [---]      [1..3], [2..3], [3..3]
                  []
```

```javascript
function windowsEndingHere(left, right) {
    const list = [];
    for (let start = left; start <= right; start++) list.push([start, right]);
    return list;
}

console.log(windowsEndingHere(1, 3));  // [ [ 1, 3 ], [ 2, 3 ], [ 3, 3 ] ]
```

```python
def windows_ending_here(left, right):
    result = []
    for start in range(left, right + 1):
        result.append([start, right])
    return result

print(windows_ending_here(1, 3))  # [[1, 3], [2, 3], [3, 3]]
```

> **Interactive animation:** `code 48-c1`

> **Analogy** 🪟
>
> **Picture it — counting people by age**
>
> It is hard to count everybody who is exactly 30 in a list that only says "at most". But "at most 30" minus "at most 29" gives the number at once.

> **Tip**
>
> If the question says "exactly k", write `atMost` first and test it alone.

> **Warning**
>
> `atMost(-1)` must return `0`. Handle it at the start, or the left border runs out of the array.

> **Key idea**
>
> Count all windows that end at each position, and turn "exactly" into "at most".

### Questions

1. Number of Substrings Containing All Three Characters (Core)

`s` contains only `a`, `b` and `c`. Return how many substrings contain each of them at least once.

```text
"abcabc" -> 10
```

<a id="9-counting-windows-q1-smallest-last-position"></a>

#### 1. Smallest last position **T(N), S(1)**

Fix the end. The substring must reach back to the **oldest** of the three last positions. Every start from index 0 up to there works, and that gives `min(last) + 1` substrings.

```javascript
// Approach: Smallest last position
function countAllThree(s) {
    const last = [-1, -1, -1];
    let count = 0;
    for (let i = 0; i < s.length; i++) {
        last[s.charCodeAt(i) - 97] = i;
        count += Math.min(...last) + 1;
    }
    return count;
}

console.log(countAllThree("abcabc"));  // 10
console.log(countAllThree("aaacb"));  // 3

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - three positions
```

```python
# Approach: Smallest last position
def count_all_three(s):
    last = [-1, -1, -1]
    count = 0
    for i in range(len(s)):
        last[ord(s[i]) - 97] = i
        count += min(last) + 1
    return count

print(count_all_three("abcabc"))  # 10
print(count_all_three("aaacb"))  # 3

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - three positions
```

> **Interactive animation:** `code 48-q1`

2. Binary Subarrays With Sum (Core)

`nums` contains only 0 and 1. Return how many subarrays have the sum `goal`.

```text
[1, 0, 1, 0, 1], goal = 2 -> 4
```

<a id="9-counting-windows-q2-at-most-goal-minus-at-most-goal-1"></a>

#### 1. At most goal minus at most goal - 1 **T(N), S(1)**

A window with the exact sum is hard to control, because zeros do not change the sum. "At most" is easy: shrink while the sum is too large, and add all windows that end here.

```javascript
// Approach: At most goal minus at most goal - 1
function countBinary(nums, goal) {
    const atMost = (limit) => {
        if (limit < 0) return 0;
        let left = 0, sum = 0, count = 0;
        for (let right = 0; right < nums.length; right++) {
            sum += nums[right];
            while (sum > limit) sum -= nums[left++];
            count += right - left + 1;
        }
        return count;
    };
    return atMost(goal) - atMost(goal - 1);
}

console.log(countBinary([1, 0, 1, 0, 1], 2));  // 4
console.log(countBinary([0, 0, 0, 0, 0], 0));  // 15

// Time Complexity: O(N) - two window passes
// Space Complexity: O(1) - two numbers
```

```python
# Approach: At most goal minus at most goal - 1
def count_binary(nums, goal):
    def at_most(limit):
        if limit < 0:
            return 0
        left = total = count = 0
        for right in range(len(nums)):
            total += nums[right]
            while total > limit:
                total -= nums[left]
                left += 1
            count += right - left + 1
        return count

    return at_most(goal) - at_most(goal - 1)

print(count_binary([1, 0, 1, 0, 1], 2))  # 4
print(count_binary([0, 0, 0, 0, 0], 0))  # 15

# Time Complexity: O(N) - two window passes
# Space Complexity: O(1) - two numbers
```

> **Interactive animation:** `code 48-q2`

3. Count number of Nice subarrays (Pro)

A subarray is nice if it has exactly `k` odd numbers. Return the number of nice subarrays.

```text
[1, 1, 2, 1, 1], k = 3 -> 2
```

<a id="9-counting-windows-q3-the-same-problem-with-odd-numbers"></a>

#### 1. The same problem with odd numbers **T(N), S(1)**

Replace each number by its remainder by 2. Then "exactly `k` odd numbers" is "sum exactly `k`" in a binary array.

```javascript
// Approach: The same problem with odd numbers
function niceSubarrays(nums, k) {
    const atMost = (limit) => {
        if (limit < 0) return 0;
        let left = 0, odd = 0, count = 0;
        for (let right = 0; right < nums.length; right++) {
            odd += nums[right] % 2;
            while (odd > limit) odd -= nums[left++] % 2;
            count += right - left + 1;
        }
        return count;
    };
    return atMost(k) - atMost(k - 1);
}

console.log(niceSubarrays([1, 1, 2, 1, 1], 3));  // 2
console.log(niceSubarrays([2, 4, 6], 1));  // 0

// Time Complexity: O(N) - two window passes
// Space Complexity: O(1) - two numbers
```

```python
# Approach: The same problem with odd numbers
def nice_subarrays(nums, k):
    def at_most(limit):
        if limit < 0:
            return 0
        left = odd = count = 0
        for right in range(len(nums)):
            odd += nums[right] % 2
            while odd > limit:
                odd -= nums[left] % 2
                left += 1
            count += right - left + 1
        return count

    return at_most(k) - at_most(k - 1)

print(nice_subarrays([1, 1, 2, 1, 1], 3))  # 2
print(nice_subarrays([2, 4, 6], 1))  # 0

# Time Complexity: O(N) - two window passes
# Space Complexity: O(1) - two numbers
```

> **Interactive animation:** `code 48-q3`

<a id="unit-5"></a>

## Unit 5 — Recursion and Backtracking

Choose, explore, undo: first on lists of items, then on boards and grids.

---

<a id="10-subsets-combinations"></a>

## 10. Subsets & Combinations

### Theory

Recursion means that a function calls itself with a smaller version of the same problem. It is the base for trees, graphs, backtracking and dynamic programming.

<a id="10-subsets-combinations-how-recursion-works"></a>

#### How recursion works

1. **Base case**: the smallest input, answered directly. Without it the calls never stop.
2. **Smaller problem**: each call must come closer to the base case.
3. **Combine**: use the answer of the smaller call to build your own.
4. **Trust the call.** Assume that the smaller call is right, and only check your own step. You do not need to follow every level in your head.
5. Every waiting call lives on the **call stack**. `N` nested calls use `O(N)` memory, and too many of them stop the program with a stack overflow.

```text
sum(3)
  3 + sum(2)
        2 + sum(1)
              1 + sum(0)
                    0          <- base case, now the answers travel back
              1 + 0 = 1
        2 + 1 = 3
  3 + 3 = 6
```

```javascript
function countdown(n) {
    if (n === 0) return ["go"];
    return [n, ...countdown(n - 1)];
}

console.log(countdown(3));  // [ 3, 2, 1, 'go' ]
```

```python
def countdown(n):
    if n == 0:
        return ["go"]
    return [n] + countdown(n - 1)

print(countdown(3))  # [3, 2, 1, 'go']
```

> **Interactive animation:** `code 12-c1`

<a id="10-subsets-combinations-take-or-skip"></a>

#### Take or skip

A subsequence keeps the order of the items but may leave some out. There are `2^n` of them, and one small recursion creates them all.

<a id="10-subsets-combinations-four-questions-one-function"></a>

#### Four questions, one function

The same "take or skip" function answers four different questions. Only the **return value** changes.

1. **All answers**: collect the path at the leaf. The function returns nothing.
2. **One answer**: return `true` when you find it, and stop every other branch with `if (go(...)) return true`.
3. **Does one exist?** Like "one answer", without storing the path.
4. **How many?** Return `1` for a hit and `0` for a miss, and return the sum of both branches.

```text
                       go(0)
               take a0 /   \ skip a0
                  go(1)     go(1)
                  /  \      /  \
               ...    ...  ...   ...      one level per item, 2^n leaves
```

```javascript
function count(nums, target) {
    const go = (i, sum) => {
        if (i === nums.length) return sum === target ? 1 : 0;
        return go(i + 1, sum + nums[i]) + go(i + 1, sum);
    };
    return go(0, 0);
}

console.log(count([1, 2, 1], 2));  // 2
```

```python
def count(nums, target):
    def go(i, total):
        if i == len(nums):
            return 1 if total == target else 0
        return go(i + 1, total + nums[i]) + go(i + 1, total)

    return go(0, 0)

print(count([1, 2, 1], 2))  # 2
```

> **Interactive animation:** `code 29-c1`

<a id="10-subsets-combinations-one-template-small-changes"></a>

#### One template, small changes

1. **Use again**: recurse with the **same** index `i`.
2. **Use once**: recurse with `i + 1`.
3. **Duplicates in the input**: sort, and skip an item if it equals the one before it **on the same level**.
4. **Fixed size**: stop when the path has `k` items.
5. **Prune early.** Do not start a branch that can never become valid.
6. **Choices** = the letters of that key, 3 or 4 of them.

```text
[1, 2, 2]: which 2 may start a branch?

level loop:   1        2        2
                       take     skip, same value on the same level
```

> **Analogy** 🪆
>
> **Picture it — packing a bag**
>
> You go through your things one by one. For each you decide: in or out. When the last thing is decided, the bag is one possible subset. Going back means changing the latest decision first.

> **Tip**
>
> After sorting, you can leave the loop with `break` as soon as an item is larger than the remaining sum. All later items are larger too.

> **Warning**
>
> The condition is `i > start`, not `i > 0`. With `i > 0` you forbid taking the second copy on a deeper level.

> **Warning**
>
> Every `push` before a recursive call needs a `pop` after it. A forgotten `pop` gives answers that are too long.

> **Key idea**
>
> All: collect. One: return true. Count: add both branches.

### Questions

1. Power Set (Core)

Return all subsets of `nums`. All items are different.

```text
[1, 2, 3] -> [], [3], [2], [2,3], [1], [1,3], [1,2], [1,2,3]
```

<a id="10-subsets-combinations-q1-skip-or-take"></a>

#### 1. Skip or take **T(N * 2^N), S(N)**

For every item there are exactly two choices: not in the subset, or in it. The call tree has one level per item, and each leaf is one subset. Copy the path at the leaf, because the same array is used again.

```javascript
// Approach: Skip or take
function subsets(nums) {
    const out = [], path = [];
    const go = (i) => {
        if (i === nums.length) { out.push([...path]); return; }
        go(i + 1);
        path.push(nums[i]);
        go(i + 1);
        path.pop();
    };
    go(0);
    return out;
}

console.log(JSON.stringify(subsets([1, 2, 3])));  // [[],[3],[2],[2,3],[1],[1,3],[1,2],[1,2,3]]

// Time Complexity: O(N * 2^N) - 2^n subsets, each copied in O(n)
// Space Complexity: O(N) - the call depth
```

```python
# Approach: Skip or take
def subsets(nums):
    out, path = [], []

    def go(i):
        if i == len(nums):
            out.append(path[:])
            return
        go(i + 1)
        path.append(nums[i])
        go(i + 1)
        path.pop()

    go(0)
    return out

print((subsets([1, 2, 3])))  # [[], [3], [2], [2, 3], [1], [1, 3], [1, 2], [1, 2, 3]]

# Time Complexity: O(N * 2^N) - 2^n subsets, each copied in O(n)
# Space Complexity: O(N) - the call depth
```

> **Interactive animation:** `code 28-q3`

2. Generate Parentheses (Core)

Return all balanced strings with `n` pairs of brackets.

```text
n = 3 -> ((())), (()()), (())(), ()(()), ()()()
```

<a id="10-subsets-combinations-q2-add-only-what-is-allowed"></a>

#### 1. Add only what is allowed **T(4^N / sqrt N), S(N)**

Do not create all `2^(2n)` strings and test them. Two rules keep every partial string valid: add `(` while some are left, and add `)` only if more are open than closed. Then every path ends in a correct answer.

```javascript
// Approach: Add only what is allowed
function generate(n) {
    const out = [];
    const go = (text, open, close) => {
        if (text.length === 2 * n) { out.push(text); return; }
        if (open < n) go(text + "(", open + 1, close);
        if (close < open) go(text + ")", open, close + 1);
    };
    go("", 0, 0);
    return out;
}

console.log(generate(3));  // [ '((()))', '(()())', '(())()', '()(())', '()()()' ]

// Time Complexity: O(4^N / sqrt N) - the number of valid strings, each of length 2n
// Space Complexity: O(N) - the call depth
```

```python
# Approach: Add only what is allowed
def generate(n):
    out = []

    def go(text, opened, closed):
        if len(text) == 2 * n:
            out.append(text)
            return
        if opened < n:
            go(text + "(", opened + 1, closed)
        if closed < opened:
            go(text + ")", opened, closed + 1)

    go("", 0, 0)
    return out

print(generate(3))  # ['((()))', '(()())', '(())()', '()(())', '()()()']

# Time Complexity: O(4^N / sqrt N) - the number of valid strings, each of length 2n
# Space Complexity: O(N) - the call depth
```

> **Interactive animation:** `code 28-q2`

3. Letter Combinations of a Phone Number (Pro)

Each digit from `2` to `9` stands for letters, as on an old phone. Return all words that the digits can mean. For an empty input return an empty list.

```text
"23" -> ad, ae, af, bd, be, bf, cd, ce, cf
```

<a id="10-subsets-combinations-q3-one-level-per-digit"></a>

#### 1. One level per digit **T(4^N * N), S(N)**

Take the letters of the current digit, add each one, and continue with the next digit. Strings are not changed in place, so there is nothing to undo.

```javascript
// Approach: One level per digit
function letterCombinations(digits) {
    if (digits === "") return [];
    const keys = ["", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"];
    const out = [];
    const go = (i, word) => {
        if (i === digits.length) { out.push(word); return; }
        for (const letter of keys[digits[i]]) go(i + 1, word + letter);
    };
    go(0, "");
    return out;
}

console.log(letterCombinations("23").join(" "));  // ad ae af bd be bf cd ce cf
console.log(letterCombinations("").length);  // 0

// Time Complexity: O(4^N * N) - at most four letters per digit
// Space Complexity: O(N) - the call depth
```

```python
# Approach: One level per digit
def letter_combinations(digits):
    if digits == "":
        return []
    keys = ["", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"]
    out = []

    def go(i, word):
        if i == len(digits):
            out.append(word)
            return
        for letter in keys[int(digits[i])]:
            go(i + 1, word + letter)

    go(0, "")
    return out

print(" ".join(letter_combinations("23")))  # ad ae af bd be bf cd ce cf
print(len(letter_combinations("")))  # 0

# Time Complexity: O(4^N * N) - at most four letters per digit
# Space Complexity: O(N) - the call depth
```

> **Interactive animation:** `code 31-q1`

4. Combination Sum (Core)

All candidates are different and positive. Return all combinations with the sum `target`. A candidate may be used any number of times.

```text
[2, 3, 6, 7], target 7 -> [2, 2, 3], [7]
```

<a id="10-subsets-combinations-q4-take-again-or-move-on"></a>

#### 1. Take again or move on **T(2^T), S(T)**

At index `i` there are two choices: use the candidate and stay at `i`, or leave it for good and go to `i + 1`. Because you never go back to an earlier index, the same combination cannot appear in another order.

```javascript
// Approach: Take again or move on
function combinationSum(candidates, target) {
    const out = [], path = [];
    const go = (i, rest) => {
        if (rest === 0) { out.push([...path]); return; }
        if (i === candidates.length || rest < 0) return;
        path.push(candidates[i]);
        go(i, rest - candidates[i]);
        path.pop();
        go(i + 1, rest);
    };
    go(0, target);
    return out;
}

console.log(JSON.stringify(combinationSum([2, 3, 6, 7], 7)));  // [[2,2,3],[7]]

// Time Complexity: O(2^T) - roughly; t is the target divided by the smallest candidate
// Space Complexity: O(T) - the call depth
```

```python
# Approach: Take again or move on
def combination_sum(candidates, target):
    out, path = [], []

    def go(i, rest):
        if rest == 0:
            out.append(path[:])
            return
        if i == len(candidates) or rest < 0:
            return
        path.append(candidates[i])
        go(i, rest - candidates[i])
        path.pop()
        go(i + 1, rest)

    go(0, target)
    return out

print((combination_sum([2, 3, 6, 7], 7)))  # [[2, 2, 3], [7]]

# Time Complexity: O(2^T) - roughly; t is the target divided by the smallest candidate
# Space Complexity: O(T) - the call depth
```

> **Interactive animation:** `code 30-q1`

5. Combination Sum II (Core)

The candidates may contain duplicates, and each one may be used once. Return all **different** combinations with the sum `target`.

```text
[2, 5, 2, 1, 2], target 5 -> [1, 2, 2], [5]
```

<a id="10-subsets-combinations-q5-choose-the-next-item-in-a-loop"></a>

#### 1. Choose the next item in a loop **T(N * 2^N), S(N)**

Each call chooses which item comes next. Sort first: equal items then stand together, and only the first of them may start a branch on this level. Leave the loop when an item is too large.

```javascript
// Approach: Choose the next item in a loop
function combinationSum2(candidates, target) {
    candidates.sort((a, b) => a - b);
    const out = [], path = [];
    const go = (start, rest) => {
        if (rest === 0) { out.push([...path]); return; }
        for (let i = start; i < candidates.length; i++) {
            if (i > start && candidates[i] === candidates[i - 1]) continue;
            if (candidates[i] > rest) break;
            path.push(candidates[i]);
            go(i + 1, rest - candidates[i]);
            path.pop();
        }
    };
    go(0, target);
    return out;
}

console.log(JSON.stringify(combinationSum2([2, 5, 2, 1, 2], 5)));  // [[1,2,2],[5]]

// Time Complexity: O(N * 2^N) - at most 2^n paths
// Space Complexity: O(N) - the call depth
```

```python
# Approach: Choose the next item in a loop
def combination_sum2(candidates, target):
    candidates.sort()
    out, path = [], []

    def go(start, rest):
        if rest == 0:
            out.append(path[:])
            return
        for i in range(start, len(candidates)):
            if i > start and candidates[i] == candidates[i - 1]:
                continue
            if candidates[i] > rest:
                break
            path.append(candidates[i])
            go(i + 1, rest - candidates[i])
            path.pop()

    go(0, target)
    return out

print(combination_sum2([2, 5, 2, 1, 2], 5))  # [[1, 2, 2], [5]]

# Time Complexity: O(N * 2^N) - at most 2^n paths
# Space Complexity: O(N) - the call depth
```

> **Interactive animation:** `code 30-q2`

6. Subsets II (Core)

`nums` may contain duplicates. Return all **different** subsets.

```text
[1, 2, 2] -> [], [1], [1, 2], [1, 2, 2], [2], [2, 2]
```

<a id="10-subsets-combinations-q6-every-node-is-an-answer"></a>

#### 1. Every node is an answer **T(N * 2^N), S(N)**

In the loop form, each call already holds a finished subset, so store the path at the **start** of every call. Sort, and skip equal items on the same level.

```javascript
// Approach: Every node is an answer
function subsetsWithDup(nums) {
    nums.sort((a, b) => a - b);
    const out = [], path = [];
    const go = (start) => {
        out.push([...path]);
        for (let i = start; i < nums.length; i++) {
            if (i > start && nums[i] === nums[i - 1]) continue;
            path.push(nums[i]);
            go(i + 1);
            path.pop();
        }
    };
    go(0);
    return out;
}

console.log(JSON.stringify(subsetsWithDup([1, 2, 2])));  // [[],[1],[1,2],[1,2,2],[2],[2,2]]
console.log(JSON.stringify(subsetsWithDup([1, 2])));  // [[],[1],[1,2],[2]]

// Time Complexity: O(N * 2^N) - at most 2^n subsets
// Space Complexity: O(N) - the call depth
```

```python
# Approach: Every node is an answer
def subsets_with_dup(nums):
    nums.sort()
    out, path = [], []

    def go(start):
        out.append(path[:])
        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue
            path.append(nums[i])
            go(i + 1)
            path.pop()

    go(0)
    return out

print((subsets_with_dup([1, 2, 2])))  # [[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]
print((subsets_with_dup([1, 2])))  # [[], [1], [1, 2], [2]]

# Time Complexity: O(N * 2^N) - at most 2^n subsets
# Space Complexity: O(N) - the call depth
```

> **Interactive animation:** `code 30-q4`

7. Palindrome partitioning (Pro)

Cut `s` into parts so that every part is a palindrome. Return all ways to do that.

```text
"aab" -> ["a","a","b"], ["aa","b"]
```

<a id="10-subsets-combinations-q7-choose-the-next-cut"></a>

#### 1. Choose the next cut **T(N * 2^N), S(N)**

From the current start, try every end. If the piece is a palindrome, keep it and solve the rest. A piece that is not a palindrome cuts off the whole branch.

```javascript
// Approach: Choose the next cut
function partition(s) {
    const out = [], path = [];
    const isPalindrome = (i, j) => { while (i < j) if (s[i++] !== s[j--]) return false; return true; };
    const go = (start) => {
        if (start === s.length) { out.push([...path]); return; }
        for (let end = start; end < s.length; end++) {
            if (!isPalindrome(start, end)) continue;
            path.push(s.slice(start, end + 1));
            go(end + 1);
            path.pop();
        }
    };
    go(0);
    return out;
}

console.log(JSON.stringify(partition("aab")));  // [["a","a","b"],["aa","b"]]

// Time Complexity: O(N * 2^N) - at most 2^(n - 1) ways to cut
// Space Complexity: O(N) - the call depth
```

```python
# Approach: Choose the next cut
def partition(s):
    out, path = [], []

    def go(start):
        if start == len(s):
            out.append(path[:])
            return
        for end in range(start, len(s)):
            piece = s[start:end + 1]
            if piece != piece[::-1]:
                continue
            path.append(piece)
            go(end + 1)
            path.pop()

    go(0)
    return out

print((partition("aab")))  # [['a', 'a', 'b'], ['aa', 'b']]

# Time Complexity: O(N * 2^N) - at most 2^(n - 1) ways to cut
# Space Complexity: O(N) - the call depth
```

> **Interactive animation:** `code 32-q1`

<a id="11-backtracking"></a>

## 11. Backtracking

### Theory

Backtracking on boards, grids and strings. The template stays the same; the skill is a fast check whether a choice is allowed.

1. **State**: the board, the grid or the current position in the string.
2. **Choices**: rows, directions, colours, digits, or cut positions.
3. **Check**: is this choice allowed right now? Make it `O(1)` with sets or counters if possible.
4. **Mark, recurse, unmark**: leave the state exactly as you found it.
5. **One answer or all**: return `true` to stop everything, or collect and continue.

```text
template

go(state):
    if finished: store the answer, return
    for each choice:
        if allowed:
            make the choice
            go(next state)
            undo the choice
```

```javascript
function attacks(queens, row, col) {
    // queens[r] is the column of the queen in row r
    for (let r = 0; r < row; r++) {
        const c = queens[r];
        if (c === col || Math.abs(c - col) === row - r) return true;
    }
    return false;
}

console.log(attacks([1, 3], 2, 0));  // false
console.log(attacks([1, 3], 2, 2));  // true
```

```python
def attacks(queens, row, col):
    # queens[r] is the column of the queen in row r
    for r in range(row):
        c = queens[r]
        if c == col or abs(c - col) == row - r:
            return True
    return False

print(attacks([1, 3], 2, 0))  # False
print(attacks([1, 3], 2, 2))  # True
```

> **Interactive animation:** `code 32-c1`

> **Analogy** 🪆
>
> **Picture it — a maze with chalk**
>
> You mark the squares you walk on. At a dead end you go back, and you wipe off the mark, because another route may need that square.

> **Tip**
>
> Check **before** you recurse, not at the start of the next call. It saves a whole level of calls.

> **Warning**
>
> If you return early after finding an answer, still undo your marks when the caller needs the original state.

> **Interview**
>
> Say the size of the search tree without pruning, then name what each check removes. For N queens, one queen per row already reduces `N^(2N)` to `N^N`.

### Questions

1. Word Search (Pro)

Return `true` if `word` can be built from neighbouring cells (up, down, left, right). A cell may be used once.

```text
A B C E
S F C S     "SEE" -> true      "ABCB" -> false
A D E E
```

<a id="11-backtracking-q1-walk-with-marks"></a>

#### 1. Walk with marks **T(N * M * 3^L), S(L)**

Start at every cell. If the cell fits the current letter, mark it with `#`, try the four neighbours for the next letter, and restore the letter afterwards. The mark prevents using a cell twice, without a second grid.

```javascript
// Approach: Walk with marks
function exist(board, word) {
    const go = (r, c, i) => {
        if (i === word.length) return true;
        if (board[r]?.[c] !== word[i]) return false;
        board[r][c] = "#";
        const found = go(r + 1, c, i + 1) || go(r - 1, c, i + 1)
            || go(r, c + 1, i + 1) || go(r, c - 1, i + 1);
        board[r][c] = word[i];
        return found;
    };
    for (let r = 0; r < board.length; r++) {
        for (let c = 0; c < board[0].length; c++) {
            if (go(r, c, 0)) return true;
        }
    }
    return false;
}

console.log(exist([["A", "B", "C", "E"], ["S", "F", "C", "S"], ["A", "D", "E", "E"]], "SEE"));  // true
console.log(exist([["A", "B", "C", "E"], ["S", "F", "C", "S"], ["A", "D", "E", "E"]], "ABCB"));  // false

// Time Complexity: O(N * M * 3^L) - from each cell at most 3 new directions, l is the word length
// Space Complexity: O(L) - the call depth
```

```python
# Approach: Walk with marks
def exist(board, word):
    def go(r, c, i):
        if i == len(word):
            return True
        if not (0 <= r < len(board) and 0 <= c < len(board[0])) or board[r][c] != word[i]:
            return False
        board[r][c] = "#"
        found = (go(r + 1, c, i + 1) or go(r - 1, c, i + 1)
                 or go(r, c + 1, i + 1) or go(r, c - 1, i + 1))
        board[r][c] = word[i]
        return found

    for r in range(len(board)):
        for c in range(len(board[0])):
            if go(r, c, 0):
                return True
    return False

print(exist([["A", "B", "C", "E"], ["S", "F", "C", "S"], ["A", "D", "E", "E"]], "SEE"))  # True
print(exist([["A", "B", "C", "E"], ["S", "F", "C", "S"], ["A", "D", "E", "E"]], "ABCB"))  # False

# Time Complexity: O(N * M * 3^L) - from each cell at most 3 new directions, l is the word length
# Space Complexity: O(L) - the call depth
```

> **Interactive animation:** `code 32-q2`

2. N Queen (Pro)

Place `n` queens on an `n` by `n` board so that no two share a row, a column or a diagonal. Return all boards.

```text
n = 4 -> 2 boards     .Q..  ..Q.
                      ...Q  Q...
                      Q...  ...Q
                      ..Q.  .Q..
```

<a id="11-backtracking-q2-one-queen-per-row-sets-for-the-rest"></a>

#### 1. One queen per row, sets for the rest **T(N!), S(N)**

Place one queen in each row, so rows are never a problem. On one diagonal `row - col` is constant, on the other `row + col`. Three sets answer "is this column or diagonal taken?" in one step.

```javascript
// Approach: One queen per row, sets for the rest
function solveQueens(n) {
    const boards = [], queens = [];
    const cols = new Set(), down = new Set(), up = new Set();
    const go = (row) => {
        if (row === n) {
            boards.push(queens.map((c) => ".".repeat(c) + "Q" + ".".repeat(n - c - 1)));
            return;
        }
        for (let col = 0; col < n; col++) {
            if (cols.has(col) || down.has(row - col) || up.has(row + col)) continue;
            queens.push(col); cols.add(col); down.add(row - col); up.add(row + col);
            go(row + 1);
            queens.pop(); cols.delete(col); down.delete(row - col); up.delete(row + col);
        }
    };
    go(0);
    return boards;
}

console.log(solveQueens(4));
// [
//   [ '.Q..', '...Q', 'Q...', '..Q.' ],
//   [ '..Q.', 'Q...', '...Q', '.Q..' ]
// ]
console.log(solveQueens(6).length);  // 4

// Time Complexity: O(N!) - at most n choices, then n - 1, and so on
// Space Complexity: O(N) - three sets and the call depth
```

```python
# Approach: One queen per row, sets for the rest
def solve_queens(n):
    boards, queens = [], []
    cols, down, up = set(), set(), set()

    def go(row):
        if row == n:
            boards.append(["." * c + "Q" + "." * (n - c - 1) for c in queens])
            return
        for col in range(n):
            if col in cols or row - col in down or row + col in up:
                continue
            queens.append(col)
            cols.add(col)
            down.add(row - col)
            up.add(row + col)
            go(row + 1)
            queens.pop()
            cols.remove(col)
            down.remove(row - col)
            up.remove(row + col)

    go(0)
    return boards

print(solve_queens(4))  # [['.Q..', '...Q', 'Q...', '..Q.'], ['..Q.', 'Q...', '...Q', '.Q..']]
print(len(solve_queens(6)))  # 4

# Time Complexity: O(N!) - at most n choices, then n - 1, and so on
# Space Complexity: O(N) - three sets and the call depth
```

> **Interactive animation:** `code 32-q3`

3. Sudoku Solver (Pro)

Fill the empty cells (`.`) of a 9 by 9 Sudoku. Each digit appears once in every row, column and 3 by 3 box. There is exactly one solution.

```text
box number of a cell = 3 * floor(r / 3) + floor(c / 3)
```

<a id="11-backtracking-q3-try-digits-stop-at-the-first-solution"></a>

#### 1. Try digits, stop at the first solution **T(9^E), S(E)**

Collect the empty cells and fill them one after another. Three tables of sets remember the digits used in each row, column and box, so each check takes one step. Return `true` as soon as all cells are filled, and the finished board stays as it is.

```javascript
// Approach: Try digits, stop at the first solution
const PUZZLE = [
    "53..7....", "6..195...", ".98....6.", "8...6...3", "4..8.3..1",
    "7...2...6", ".6....28.", "...419..5", "....8..79",
];

function solveSudoku(rows) {
    const board = rows.map((row) => [...row]);
    const make = () => Array.from({ length: 9 }, () => new Set());
    const inRow = make(), inCol = make(), inBox = make(), empty = [];
    const box = (r, c) => 3 * Math.floor(r / 3) + Math.floor(c / 3);
    for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) {
        const d = board[r][c];
        if (d === ".") empty.push([r, c]);
        else { inRow[r].add(d); inCol[c].add(d); inBox[box(r, c)].add(d); }
    }
    const go = (i) => {
        if (i === empty.length) return true;
        const [r, c] = empty[i], b = box(r, c);
        for (const d of "123456789") {
            if (inRow[r].has(d) || inCol[c].has(d) || inBox[b].has(d)) continue;
            board[r][c] = d; inRow[r].add(d); inCol[c].add(d); inBox[b].add(d);
            if (go(i + 1)) return true;
            board[r][c] = "."; inRow[r].delete(d); inCol[c].delete(d); inBox[b].delete(d);
        }
        return false;
    };
    go(0);
    return board.map((row) => row.join(""));
}

console.log(solveSudoku(PUZZLE)[0]);  // 534678912
console.log(solveSudoku(PUZZLE)[8]);  // 345286179

// Time Complexity: O(9^E) - nine choices per empty cell, e is the number of empty cells
// Space Complexity: O(E) - the call depth
```

```python
# Approach: Try digits, stop at the first solution
PUZZLE = [
    "53..7....", "6..195...", ".98....6.", "8...6...3", "4..8.3..1",
    "7...2...6", ".6....28.", "...419..5", "....8..79",
]

def solve_sudoku(rows):
    board = [list(row) for row in rows]
    in_row = [set() for _ in range(9)]
    in_col = [set() for _ in range(9)]
    in_box = [set() for _ in range(9)]
    empty = []
    for r in range(9):
        for c in range(9):
            d = board[r][c]
            if d == ".":
                empty.append((r, c))
            else:
                in_row[r].add(d)
                in_col[c].add(d)
                in_box[r // 3 * 3 + c // 3].add(d)

    def go(i):
        if i == len(empty):
            return True
        r, c = empty[i]
        b = r // 3 * 3 + c // 3
        for d in "123456789":
            if d in in_row[r] or d in in_col[c] or d in in_box[b]:
                continue
            board[r][c] = d
            in_row[r].add(d)
            in_col[c].add(d)
            in_box[b].add(d)
            if go(i + 1):
                return True
            board[r][c] = "."
            in_row[r].remove(d)
            in_col[c].remove(d)
            in_box[b].remove(d)
        return False

    go(0)
    return ["".join(row) for row in board]

print(solve_sudoku(PUZZLE)[0])  # 534678912
print(solve_sudoku(PUZZLE)[8])  # 345286179

# Time Complexity: O(9^E) - nine choices per empty cell, e is the number of empty cells
# Space Complexity: O(E) - the call depth
```

> **Interactive animation:** `code 32-q6`

<a id="unit-6"></a>

## Unit 6 — Linked List

Two pointers at different speeds, and links that you change in the right order.

---

<a id="12-fast-slow-pointers"></a>

## 12. Fast & Slow Pointers

### Theory

A linked list stores each value in its own node, and each node knows where the next one is. You lose access by index, but you gain cheap insertion and deletion.

- **Insert at head** `O(1)` <!-- great -->
- **Delete after a node** `O(1)` <!-- great -->
- **Search** `O(N)` <!-- ok -->
- **Access by index** `O(N)` <!-- bad -->

<a id="12-fast-slow-pointers-how-a-linked-list-is-built"></a>

#### How a linked list is built

1. A **node** has a value and a reference `next`. The last node points to `null`.
2. The list is known only by its **head**. If you lose the head, you lose the list.
3. Nodes can lie anywhere in memory, so there is no way to jump to item `k`. You must walk.
4. Changing the list means changing `next` references. The nodes themselves do not move.

```text
head
 |
[4 | o]--->[7 | o]--->[1 | o]---> null
```

```javascript
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

const head = toList([4, 7, 1]);
let node = head;
const seen = [];
while (node) {
    seen.push(node.val);
    node = node.next;
}
console.log(seen);  // [ 4, 7, 1 ]
```

```python
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def to_list(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

head = to_list([4, 7, 1])
node = head
seen = []
while node:
    seen.append(node.val)
    node = node.next
print(seen)  # [4, 7, 1]
```

> **Interactive animation:** `code 33-c1`

<a id="12-fast-slow-pointers-fast-and-slow-pointers"></a>

#### Fast and slow pointers

1. **Middle**: when `fast` is at the end, `slow` has done half the way.
2. **Loop**: in a loop `fast` catches up one node per step, so the two must meet.
3. **Start of the loop**: from the meeting point and from the head, walk at the same speed. They meet at the start.
4. **Length of the loop**: stay at the meeting point with one pointer and count one round with the other.
5. **Two pointers with a gap**: to find the n-th node from the end, start one pointer n steps earlier.

```javascript
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function middle(head) {
    let slow = head, fast = head;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow.val;
}

console.log(middle(toList([1, 2, 3, 4, 5])));  // 3
```

```python
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def to_list(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def middle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow.val

print(middle(to_list([1, 2, 3, 4, 5])))  # 3
```

> **Interactive animation:** `code 36-c1`

<a id="12-fast-slow-pointers-why-the-second-meeting-is-the-start"></a>

#### Why the second meeting is the start

1. Let the head be `L` steps before the loop, and the first meeting `d` steps after its start.
2. `slow` walked `L + d` steps, `fast` twice as many. The difference, `L + d`, is a number of full rounds.
3. So from the meeting point, `L` more steps end a full round, exactly at the start of the loop. From the head it is also `L` steps.

> **Analogy** 🚂
>
> **Picture it — a running track**
>
> Two runners start together, one twice as fast. On a straight road they never meet again. On a round track the fast one always comes from behind.

> **Tip**
>
> Decide which middle you need for an even length. Starting `fast` at `head` gives the second middle, starting it at `head.next` gives the first.

> **Warning**
>
> The order in the condition matters: test `fast` before `fast.next`.

> **Key idea**
>
> Half the speed gives half the way. In a loop, a different speed means a meeting.

### Questions

1. Find Middle of Linked List (Basic)

Return the list from its middle node on. With an even number of nodes, take the second middle.

```text
1 -> 2 -> 3 -> 4 -> 5   gives   3 -> 4 -> 5
```

<a id="12-fast-slow-pointers-q1-fast-and-slow"></a>

#### 1. Fast and slow **T(N), S(1)**

`fast` moves twice as far in the same time. When it cannot move any more, `slow` is in the middle.

```javascript
// Approach: Fast and slow
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function middleNode(head) {
    let slow = head, fast = head;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow;
}

console.log(toArray(middleNode(toList([1, 2, 3, 4, 5]))));  // [ 3, 4, 5 ]
console.log(toArray(middleNode(toList([1, 2, 3, 4]))));  // [ 3, 4 ]

// Time Complexity: O(N) - half a walk for slow
// Space Complexity: O(1) - two references
```

```python
# Approach: Fast and slow
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def to_list(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def middle_node(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow

print(to_array(middle_node(to_list([1, 2, 3, 4, 5]))))  # [3, 4, 5]
print(to_array(middle_node(to_list([1, 2, 3, 4]))))  # [3, 4]

# Time Complexity: O(N) - half a walk for slow
# Space Complexity: O(1) - two references
```

> **Interactive animation:** `code 36-q2`

2. Find the intersection point of Y LL (Core)

Two lists may join and share all nodes from there on. Return the first shared node, or `null`.

```text
4 -> 1 \
        8 -> 5      gives node 8
6 ----/
```

<a id="12-fast-slow-pointers-q2-remember-all-nodes-of-one-list"></a>

#### 1. Remember all nodes of one list **T(N + M), S(N)**

Put the **nodes** (not the values) of the first list in a set. The first node of the second list that is in the set is the answer.

```javascript
// Approach: Remember all nodes of one list
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function intersection(a, b) {
    const seen = new Set();
    for (let node = a; node; node = node.next) seen.add(node);
    for (let node = b; node; node = node.next) if (seen.has(node)) return node;
    return null;
}

const shared = toList([8, 5]);
const listA = new ListNode(4, new ListNode(1, shared)), listB = new ListNode(6, shared);
console.log(intersection(listA, listB).val);  // 8

// Time Complexity: O(N + M) - one walk each
// Space Complexity: O(N) - a set of nodes
```

```python
# Approach: Remember all nodes of one list
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def to_list(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def intersection(a, b):
    seen = set()
    node = a
    while node:
        seen.add(node)
        node = node.next
    node = b
    while node:
        if node in seen:
            return node
        node = node.next
    return None

shared = to_list([8, 5])
list_a = ListNode(4, ListNode(1, shared))
list_b = ListNode(6, shared)
print(intersection(list_a, list_b).val)  # 8

# Time Complexity: O(N + M) - one walk each
# Space Complexity: O(N) - a set of nodes
```

<a id="12-fast-slow-pointers-q2-switch-to-the-other-list"></a>

#### 2. Switch to the other list **T(N + M), S(1)**

Each pointer walks its own list and then the other one. Both walk `n + m` steps in total, so on the second list they arrive at the shared part at the same time. If there is no shared part, both reach `null` together.

```javascript
// Approach: Switch to the other list
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function intersection(a, b) {
    let p = a, q = b;
    while (p !== q) {
        p = p ? p.next : b;
        q = q ? q.next : a;
    }
    return p;
}

const shared = toList([8, 5]);
const listA = new ListNode(4, new ListNode(1, shared)), listB = new ListNode(6, shared);
console.log(intersection(listA, listB).val);  // 8

// Time Complexity: O(N + M) - each pointer walks both lists once
// Space Complexity: O(1) - two references
```

```python
# Approach: Switch to the other list
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def to_list(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def intersection(a, b):
    p, q = a, b
    while p is not q:
        p = p.next if p else b
        q = q.next if q else a
    return p

shared = to_list([8, 5])
list_a = ListNode(4, ListNode(1, shared))
list_b = ListNode(6, shared)
print(intersection(list_a, list_b).val)  # 8

# Time Complexity: O(N + M) - each pointer walks both lists once
# Space Complexity: O(1) - two references
```

> **Interactive animation:** `code 36-q5`

3. Check if LL is palindrome or not (Core)

Return `true` if the values read the same from both sides.

```text
1 -> 2 -> 2 -> 1   gives   true
```

<a id="12-fast-slow-pointers-q3-copy-to-an-array"></a>

#### 1. Copy to an array **T(N), S(N)**

An array can be read from both ends. This is the simple reference solution.

```javascript
// Approach: Copy to an array
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function isPalindromeList(head) {
    const values = [];
    for (let node = head; node; node = node.next) values.push(node.val);
    for (let i = 0, j = values.length - 1; i < j; i++, j--) {
        if (values[i] !== values[j]) return false;
    }
    return true;
}

console.log(isPalindromeList(toList([1, 2, 2, 1])));  // true
console.log(isPalindromeList(toList([1, 2, 3])));  // false

// Time Complexity: O(N) - one walk and one comparison
// Space Complexity: O(N) - all values
```

```python
# Approach: Copy to an array
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def to_list(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def is_palindrome_list(head):
    values = []
    node = head
    while node:
        values.append(node.val)
        node = node.next
    i, j = 0, len(values) - 1
    while i < j:
        if values[i] != values[j]:
            return False
        i += 1
        j -= 1
    return True

print(is_palindrome_list(to_list([1, 2, 2, 1])))  # True
print(is_palindrome_list(to_list([1, 2, 3])))  # False

# Time Complexity: O(N) - one walk and one comparison
# Space Complexity: O(N) - all values
```

<a id="12-fast-slow-pointers-q3-reverse-the-second-half"></a>

#### 2. Reverse the second half **T(N), S(1)**

Find the middle, reverse the second half, and compare both halves from their heads. The second half is never longer than the first one here, so it decides when to stop.

```javascript
// Approach: Reverse the second half
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function isPalindromeList(head) {
    let slow = head, fast = head;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    let prev = null;
    while (slow) {
        const next = slow.next;
        slow.next = prev;
        prev = slow;
        slow = next;
    }
    let left = head, right = prev;
    while (right) {
        if (left.val !== right.val) return false;
        left = left.next;
        right = right.next;
    }
    return true;
}

console.log(isPalindromeList(toList([1, 2, 2, 1])));  // true
console.log(isPalindromeList(toList([1, 2, 3])));  // false

// Time Complexity: O(N) - find the middle, reverse, compare
// Space Complexity: O(1) - a few references
```

```python
# Approach: Reverse the second half
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def to_list(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def is_palindrome_list(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    prev = None
    while slow:
        following = slow.next
        slow.next = prev
        prev = slow
        slow = following
    left, right = head, prev
    while right:
        if left.val != right.val:
            return False
        left = left.next
        right = right.next
    return True

print(is_palindrome_list(to_list([1, 2, 2, 1])))  # True
print(is_palindrome_list(to_list([1, 2, 3])))  # False

# Time Complexity: O(N) - find the middle, reverse, compare
# Space Complexity: O(1) - a few references
```

> **Interview**
>
> Mention that this changes the list. Reverse the second half again before you return if the caller still needs it.

> **Interactive animation:** `code 36-q4`

4. Detect a loop in LL (Core)

Return `true` if the list has a loop.

```text
1 -> 2 -> 3 -> 4
     ^_________|      gives true
```

<a id="12-fast-slow-pointers-q4-remember-the-visited-nodes"></a>

#### 1. Remember the visited nodes **T(N), S(N)**

If you arrive at a node that you already know, there is a loop.

```javascript
// Approach: Remember the visited nodes
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function hasLoop(head) {
    const seen = new Set();
    for (let node = head; node; node = node.next) {
        if (seen.has(node)) return true;
        seen.add(node);
    }
    return false;
}

const loop = toList([1, 2, 3, 4]);
loop.next.next.next.next = loop.next;
console.log(hasLoop(loop));  // true
console.log(hasLoop(toList([1, 2])));  // false

// Time Complexity: O(N) - one walk
// Space Complexity: O(N) - a set of nodes
```

```python
# Approach: Remember the visited nodes
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def to_list(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def has_loop(head):
    seen = set()
    node = head
    while node:
        if node in seen:
            return True
        seen.add(node)
        node = node.next
    return False

loop = to_list([1, 2, 3, 4])
loop.next.next.next.next = loop.next
print(has_loop(loop))  # True
print(has_loop(to_list([1, 2])))  # False

# Time Complexity: O(N) - one walk
# Space Complexity: O(N) - a set of nodes
```

<a id="12-fast-slow-pointers-q4-floyds-fast-and-slow-pointers"></a>

#### 2. Floyd's fast and slow pointers **T(N), S(1)**

Inside a loop the distance between the two shrinks by one node per step. So they cannot jump over each other, and they meet. Without a loop, `fast` reaches the end.

```javascript
// Approach: Floyd's fast and slow pointers
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function hasLoop(head) {
    let slow = head, fast = head;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow === fast) return true;
    }
    return false;
}

const loop = toList([1, 2, 3, 4]);
loop.next.next.next.next = loop.next;
console.log(hasLoop(loop));  // true
console.log(hasLoop(toList([1, 2])));  // false

// Time Complexity: O(N) - they meet within one round of the loop
// Space Complexity: O(1) - two references
```

```python
# Approach: Floyd's fast and slow pointers
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def to_list(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def has_loop(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False

loop = to_list([1, 2, 3, 4])
loop.next.next.next.next = loop.next
print(has_loop(loop))  # True
print(has_loop(to_list([1, 2])))  # False

# Time Complexity: O(N) - they meet within one round of the loop
# Space Complexity: O(1) - two references
```

> **Interactive animation:** `code 36-q6`

5. Remove Nth node from the back of the LL (Core)

Delete the `n`-th node counted from the end. `n` is valid.

```text
1 -> 2 -> 3 -> 4 -> 5, n = 2   gives   1 -> 2 -> 3 -> 5
```

<a id="12-fast-slow-pointers-q5-count-first"></a>

#### 1. Count first **T(N), S(1)**

Count the nodes. The node to delete is number `length - n` from the start, so stop one before it.

```javascript
// Approach: Count first
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function removeFromEnd(head, n) {
    let length = 0;
    for (let node = head; node; node = node.next) length++;
    const dummy = new ListNode(0, head);
    let prev = dummy;
    for (let i = 0; i < length - n; i++) prev = prev.next;
    prev.next = prev.next.next;
    return dummy.next;
}

console.log(toArray(removeFromEnd(toList([1, 2, 3, 4, 5]), 2)));  // [ 1, 2, 3, 5 ]
console.log(toArray(removeFromEnd(toList([1, 2]), 2)));  // [ 2 ]

// Time Complexity: O(N) - two walks
// Space Complexity: O(1) - one counter
```

```python
# Approach: Count first
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def to_list(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def remove_from_end(head, n):
    length = 0
    node = head
    while node:
        length += 1
        node = node.next
    dummy = ListNode(0, head)
    prev = dummy
    for _ in range(length - n):
        prev = prev.next
    prev.next = prev.next.next
    return dummy.next

print(to_array(remove_from_end(to_list([1, 2, 3, 4, 5]), 2)))  # [1, 2, 3, 5]
print(to_array(remove_from_end(to_list([1, 2]), 2)))  # [2]

# Time Complexity: O(N) - two walks
# Space Complexity: O(1) - one counter
```

<a id="12-fast-slow-pointers-q5-two-pointers-with-a-gap"></a>

#### 2. Two pointers with a gap **T(N), S(1)**

Send `fast` `n` steps ahead, then move both. When `fast` stands on the last node, `slow` stands directly before the node to delete. Starting at the dummy covers the case that the head is deleted.

```javascript
// Approach: Two pointers with a gap
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function removeFromEnd(head, n) {
    const dummy = new ListNode(0, head);
    let fast = dummy, slow = dummy;
    for (let i = 0; i < n; i++) fast = fast.next;
    while (fast.next) {
        fast = fast.next;
        slow = slow.next;
    }
    slow.next = slow.next.next;
    return dummy.next;
}

console.log(toArray(removeFromEnd(toList([1, 2, 3, 4, 5]), 2)));  // [ 1, 2, 3, 5 ]
console.log(toArray(removeFromEnd(toList([1, 2]), 2)));  // [ 2 ]

// Time Complexity: O(N) - one walk
// Space Complexity: O(1) - two references
```

```python
# Approach: Two pointers with a gap
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def to_list(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def remove_from_end(head, n):
    dummy = ListNode(0, head)
    fast = slow = dummy
    for _ in range(n):
        fast = fast.next
    while fast.next:
        fast = fast.next
        slow = slow.next
    slow.next = slow.next.next
    return dummy.next

print(to_array(remove_from_end(to_list([1, 2, 3, 4, 5]), 2)))  # [1, 2, 3, 5]
print(to_array(remove_from_end(to_list([1, 2]), 2)))  # [2]

# Time Complexity: O(N) - one walk
# Space Complexity: O(1) - two references
```

> **Interactive animation:** `code 35-q4`

6. Find the starting point in LL (Core)

Return the node where the loop begins, or `null` if there is no loop.

```text
1 -> 2 -> 3 -> 4 -> back to 2      gives node 2
```

<a id="12-fast-slow-pointers-q6-meet-then-walk-from-the-head"></a>

#### 1. Meet, then walk from the head **T(N), S(1)**

First let the pointers meet. Then move one of them back to the head, and let both walk **one** step at a time. The place where they meet again is the start of the loop. The theory part explains why.

```javascript
// Approach: Meet, then walk from the head
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function loopStart(head) {
    let slow = head, fast = head;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow === fast) {
            slow = head;
            while (slow !== fast) {
                slow = slow.next;
                fast = fast.next;
            }
            return slow;
        }
    }
    return null;
}

const loop = toList([1, 2, 3, 4]);
loop.next.next.next.next = loop.next;
console.log(loopStart(loop).val);  // 2
console.log(loopStart(toList([1, 2])));  // null

// Time Complexity: O(N) - at most two rounds
// Space Complexity: O(1) - two references
```

```python
# Approach: Meet, then walk from the head
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def to_list(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def loop_start(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            slow = head
            while slow is not fast:
                slow = slow.next
                fast = fast.next
            return slow
    return None

loop = to_list([1, 2, 3, 4])
loop.next.next.next.next = loop.next
print(loop_start(loop).val)  # 2
print(loop_start(to_list([1, 2])))  # None

# Time Complexity: O(N) - at most two rounds
# Space Complexity: O(1) - two references
```

> **Interactive animation:** `code 36-q7`

7. Length of loop in LL (Core)

Return the number of nodes in the loop, or `0` if there is no loop.

```text
1 -> 2 -> 3 -> 4 -> back to 2      gives 3
```

<a id="12-fast-slow-pointers-q7-meet-then-count-one-round"></a>

#### 1. Meet, then count one round **T(N), S(1)**

Any meeting point lies inside the loop. Stay there with one pointer and walk around with the other until it comes back.

```javascript
// Approach: Meet, then count one round
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function loopLength(head) {
    let slow = head, fast = head;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow === fast) {
            let count = 1;
            for (let node = slow.next; node !== slow; node = node.next) count++;
            return count;
        }
    }
    return 0;
}

const loop = toList([1, 2, 3, 4]);
loop.next.next.next.next = loop.next;
console.log(loopLength(loop));  // 3
console.log(loopLength(toList([1, 2])));  // 0

// Time Complexity: O(N) - at most two rounds
// Space Complexity: O(1) - two references and a counter
```

```python
# Approach: Meet, then count one round
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def to_list(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def loop_length(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            count = 1
            node = slow.next
            while node is not slow:
                count += 1
                node = node.next
            return count
    return 0

loop = to_list([1, 2, 3, 4])
loop.next.next.next.next = loop.next
print(loop_length(loop))  # 3
print(loop_length(to_list([1, 2])))  # 0

# Time Complexity: O(N) - at most two rounds
# Space Complexity: O(1) - two references and a counter
```

> **Interactive animation:** `code 36-q8`

<a id="13-reversal-rewiring"></a>

## 13. Reversal & Rewiring

### Theory

Most list problems change links, not values. A few tools solve them all, if you use them in the right order.

1. **Dummy node and tail**: build a new list by adding at the end.
2. **Several chains**: sort nodes into two or three lists and connect them at the end.
3. **Reverse the links**: `prev`, `cur` and `next`. You need three references, because one link is cut in every step.
4. **Work in groups**: first check that a full group exists, then change links.
5. **Merge step**: two sorted lists become one with a dummy node and a tail.
6. **Divide and conquer**: find the middle, cut, solve both halves, merge.
7. **Copies**: remember which new node belongs to which old node, with a map or by placing the copy next to the original.

```javascript
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function takeSmaller(a, b) {
    const order = [];
    while (a && b) {
        if (a.val <= b.val) { order.push(a.val); a = a.next; }
        else { order.push(b.val); b = b.next; }
    }
    return order;
}

console.log(takeSmaller(toList([1, 4, 6]), toList([2, 3, 9])));  // [ 1, 2, 3, 4, 6 ]
```

```python
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def to_list(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def take_smaller(a, b):
    order = []
    while a and b:
        if a.val <= b.val:
            order.append(a.val)
            a = a.next
        else:
            order.append(b.val)
            b = b.next
    return order

print(take_smaller(to_list([1, 4, 6]), to_list([2, 3, 9])))  # [1, 2, 3, 4, 6]
```

> **Interactive animation:** `code 37-c1`

> **Analogy** 🚂
>
> **Picture it — zipping a jacket**
>
> Merging two sorted lists is like closing a zip: at each step, the smaller tooth of the two sides goes in next, and the slider (the tail) moves up.

> **Tip**
>
> Write small helper functions such as `reverse`, `merge` and `middle`. Hard list problems are then only a few lines long.

> **Warning**
>
> When you cut a list in two, set the last link of the first part to `null` **before** you work on the parts.

> **Warning**
>
> After splitting a list into chains, set the end of the last chain to `null`. Otherwise an old link can create a loop.

> **Key idea**
>
> Hard list problems are easy list operations in the right order.

### Questions

1. Reverse a LL (Core)

Reverse the list and return the new head.

```text
1 -> 2 -> 3   gives   3 -> 2 -> 1
```

<a id="13-reversal-rewiring-q1-turn-the-links-one-by-one"></a>

#### 1. Turn the links one by one **T(N), S(1)**

The nodes before `cur` are already reversed, and `prev` is their head. Save the next node, turn the link of `cur` around, and move both references one step.

```javascript
// Approach: Turn the links one by one
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function reverseList(head) {
    let prev = null, cur = head;
    while (cur) {
        const next = cur.next;
        cur.next = prev;
        prev = cur;
        cur = next;
    }
    return prev;
}

console.log(toArray(reverseList(toList([1, 2, 3]))));  // [ 3, 2, 1 ]
console.log(toArray(reverseList(null)));  // []

// Time Complexity: O(N) - one walk
// Space Complexity: O(1) - three references
```

```python
# Approach: Turn the links one by one
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def to_list(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def reverse_list(head):
    prev, cur = None, head
    while cur:
        following = cur.next
        cur.next = prev
        prev = cur
        cur = following
    return prev

print(to_array(reverse_list(to_list([1, 2, 3]))))  # [3, 2, 1]
print(to_array(reverse_list(None)))  # []

# Time Complexity: O(N) - one walk
# Space Complexity: O(1) - three references
```

<a id="13-reversal-rewiring-q1-recursive"></a>

#### 2. Recursive **T(N), S(N)**

Let recursion reverse everything behind the head. Then `head.next` is the **last** node of the reversed part, so it must point back to the head. Cut the old link of the head.

```javascript
// Approach: Recursive
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function reverseList(head) {
    if (!head || !head.next) return head;
    const newHead = reverseList(head.next);
    head.next.next = head;
    head.next = null;
    return newHead;
}

console.log(toArray(reverseList(toList([1, 2, 3]))));  // [ 3, 2, 1 ]
console.log(toArray(reverseList(null)));  // []

// Time Complexity: O(N) - one call per node
// Space Complexity: O(N) - the call depth
```

```python
# Approach: Recursive
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def to_list(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def reverse_list(head):
    if not head or not head.next:
        return head
    new_head = reverse_list(head.next)
    head.next.next = head
    head.next = None
    return new_head

print(to_array(reverse_list(to_list([1, 2, 3]))))  # [3, 2, 1]
print(to_array(reverse_list(None)))  # []

# Time Complexity: O(N) - one call per node
# Space Complexity: O(N) - the call depth
```

> **Interactive animation:** `code 35-q5`

2. Merge two Sorted Lists (Basic)

Merge two sorted lists into one sorted list, using the existing nodes.

```text
1 -> 3 -> 5  and  2 -> 4   gives   1 -> 2 -> 3 -> 4 -> 5
```

<a id="13-reversal-rewiring-q2-dummy-node-and-tail"></a>

#### 1. Dummy node and tail **T(N + M), S(1)**

Always add the smaller front node behind the tail. When one list is empty, connect the whole rest of the other one with a single link.

```javascript
// Approach: Dummy node and tail
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function mergeLists(a, b) {
    const dummy = new ListNode(0);
    let tail = dummy;
    while (a && b) {
        if (a.val <= b.val) { tail.next = a; a = a.next; }
        else { tail.next = b; b = b.next; }
        tail = tail.next;
    }
    tail.next = a ?? b;
    return dummy.next;
}

console.log(toArray(mergeLists(toList([1, 3, 5]), toList([2, 4]))));  // [ 1, 2, 3, 4, 5 ]
console.log(toArray(mergeLists(null, toList([1]))));  // [ 1 ]

// Time Complexity: O(N + M) - every node is added once
// Space Complexity: O(1) - one dummy node
```

```python
# Approach: Dummy node and tail
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def to_list(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def merge_lists(a, b):
    dummy = ListNode(0)
    tail = dummy
    while a and b:
        if a.val <= b.val:
            tail.next = a
            a = a.next
        else:
            tail.next = b
            b = b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next

print(to_array(merge_lists(to_list([1, 3, 5]), to_list([2, 4]))))  # [1, 2, 3, 4, 5]
print(to_array(merge_lists(None, to_list([1]))))  # [1]

# Time Complexity: O(N + M) - every node is added once
# Space Complexity: O(1) - one dummy node
```

> **Interactive animation:** `code 37-q3`

3. Sort a Linked List of 0's 1's and 2's (Core)

The list contains only `0`, `1` and `2`. Sort it by moving links, without changing values.

```text
1 -> 0 -> 2 -> 1 -> 0   gives   0 -> 0 -> 1 -> 1 -> 2
```

<a id="13-reversal-rewiring-q3-three-chains"></a>

#### 1. Three chains **T(N), S(1)**

Add every node to the chain of its value. At the end connect zeros to ones and ones to twos. The dummy nodes make empty chains harmless, if you connect from back to front.

```javascript
// Approach: Three chains
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function sortList012(head) {
    const starts = [new ListNode(0), new ListNode(0), new ListNode(0)];
    const tails = [...starts];
    for (let node = head; node; node = node.next) {
        tails[node.val].next = node;
        tails[node.val] = node;
    }
    tails[2].next = null;
    tails[1].next = starts[2].next;
    tails[0].next = starts[1].next;
    return starts[0].next;
}

console.log(toArray(sortList012(toList([1, 0, 2, 1, 0]))));  // [ 0, 0, 1, 1, 2 ]
console.log(toArray(sortList012(toList([2, 0]))));  // [ 0, 2 ]

// Time Complexity: O(N) - one walk
// Space Complexity: O(1) - three dummy nodes
```

```python
# Approach: Three chains
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def to_list(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def sort_list012(head):
    starts = [ListNode(0), ListNode(0), ListNode(0)]
    tails = starts[:]
    node = head
    while node:
        tails[node.val].next = node
        tails[node.val] = node
        node = node.next
    tails[2].next = None
    tails[1].next = starts[2].next
    tails[0].next = starts[1].next
    return starts[0].next

print(to_array(sort_list012(to_list([1, 0, 2, 1, 0]))))  # [0, 0, 1, 1, 2]
print(to_array(sort_list012(to_list([2, 0]))))  # [0, 2]

# Time Complexity: O(N) - one walk
# Space Complexity: O(1) - three dummy nodes
```

> **Interactive animation:** `code 35-q3`

4. Add two numbers in Linked List (Core)

Two numbers are stored as lists with the digits in **reverse** order. Return their sum in the same form.

```text
2 -> 4 -> 3 (342)  +  5 -> 6 -> 4 (465)   gives   7 -> 0 -> 8 (807)
```

<a id="13-reversal-rewiring-q4-add-digit-by-digit-with-a-carry"></a>

#### 1. Add digit by digit with a carry **T(max(N, M)), S(1)**

The lowest digits come first, just as in adding on paper. Add both digits and the carry, store `sum % 10`, and take `sum / 10` along. Continue while there is a digit **or** a carry left.

```javascript
// Approach: Add digit by digit with a carry
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function addNumbers(a, b) {
    const dummy = new ListNode(0);
    let tail = dummy, carry = 0;
    while (a || b || carry) {
        const sum = (a?.val ?? 0) + (b?.val ?? 0) + carry;
        carry = Math.floor(sum / 10);
        tail.next = new ListNode(sum % 10);
        tail = tail.next;
        a = a?.next;
        b = b?.next;
    }
    return dummy.next;
}

console.log(toArray(addNumbers(toList([2, 4, 3]), toList([5, 6, 4]))));  // [ 7, 0, 8 ]
console.log(toArray(addNumbers(toList([9, 9]), toList([1]))));  // [ 0, 0, 1 ]

// Time Complexity: O(max(N, M)) - one step per digit
// Space Complexity: O(1) - a carry; the answer is not counted
```

```python
# Approach: Add digit by digit with a carry
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def to_list(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def add_numbers(a, b):
    dummy = ListNode(0)
    tail, carry = dummy, 0
    while a or b or carry:
        total = carry
        if a:
            total += a.val
            a = a.next
        if b:
            total += b.val
            b = b.next
        carry = total // 10
        tail.next = ListNode(total % 10)
        tail = tail.next
    return dummy.next

print(to_array(add_numbers(to_list([2, 4, 3]), to_list([5, 6, 4]))))  # [7, 0, 8]
print(to_array(add_numbers(to_list([9, 9]), to_list([1]))))  # [0, 0, 1]

# Time Complexity: O(max(N, M)) - one step per digit
# Space Complexity: O(1) - a carry; the answer is not counted
```

> **Interactive animation:** `code 35-q1`

5. Rotate a LL (Core)

Rotate the list to the right by `k` places. `k` may be larger than the length.

```text
1 -> 2 -> 3 -> 4 -> 5, k = 2   gives   4 -> 5 -> 1 -> 2 -> 3
```

<a id="13-reversal-rewiring-q5-close-the-ring-cut-it-elsewhere"></a>

#### 1. Close the ring, cut it elsewhere **T(N), S(1)**

Walk to the tail and count the nodes. Connect the tail to the head, and the list is a ring. The new tail is `n - k % n` steps from the start: cut behind it.

```javascript
// Approach: Close the ring, cut it elsewhere
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function rotateRight(head, k) {
    if (!head) return null;
    let tail = head, n = 1;
    while (tail.next) { tail = tail.next; n++; }
    tail.next = head;
    for (let i = 0; i < n - (k % n); i++) tail = tail.next;
    const newHead = tail.next;
    tail.next = null;
    return newHead;
}

console.log(toArray(rotateRight(toList([1, 2, 3, 4, 5]), 2)));  // [ 4, 5, 1, 2, 3 ]
console.log(toArray(rotateRight(toList([1, 2, 3]), 4)));  // [ 3, 1, 2 ]

// Time Complexity: O(N) - at most two walks
// Space Complexity: O(1) - two references
```

```python
# Approach: Close the ring, cut it elsewhere
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def to_list(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def rotate_right(head, k):
    if not head:
        return None
    tail, n = head, 1
    while tail.next:
        tail = tail.next
        n += 1
    tail.next = head
    for _ in range(n - k % n):
        tail = tail.next
    new_head = tail.next
    tail.next = None
    return new_head

print(to_array(rotate_right(to_list([1, 2, 3, 4, 5]), 2)))  # [4, 5, 1, 2, 3]
print(to_array(rotate_right(to_list([1, 2, 3]), 4)))  # [3, 1, 2]

# Time Complexity: O(N) - at most two walks
# Space Complexity: O(1) - two references
```

> **Interactive animation:** `code 37-q2`

6. Sort LL (Core)

Sort a linked list in increasing order.

```text
4 -> 2 -> 1 -> 3   gives   1 -> 2 -> 3 -> 4
```

<a id="13-reversal-rewiring-q6-copy-sort-write-back"></a>

#### 1. Copy, sort, write back **T(N log N), S(N)**

Easy and correct. It changes the values, not the links, and needs an array.

```javascript
// Approach: Copy, sort, write back
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function sortList(head) {
    const values = toArray(head).sort((a, b) => a - b);
    let i = 0;
    for (let node = head; node; node = node.next) node.val = values[i++];
    return head;
}

console.log(toArray(sortList(toList([4, 2, 1, 3]))));  // [ 1, 2, 3, 4 ]

// Time Complexity: O(N log N) - sorting dominates
// Space Complexity: O(N) - all values
```

```python
# Approach: Copy, sort, write back
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def to_list(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def sort_list(head):
    values = sorted(to_array(head))
    i, node = 0, head
    while node:
        node.val = values[i]
        i += 1
        node = node.next
    return head

print(to_array(sort_list(to_list([4, 2, 1, 3]))))  # [1, 2, 3, 4]

# Time Complexity: O(N log N) - sorting dominates
# Space Complexity: O(N) - all values
```

<a id="13-reversal-rewiring-q6-merge-sort"></a>

#### 2. Merge sort **T(N log N), S(log N)**

Merge sort fits lists well: merging needs only new links, no second array. Find the **first** middle (start `fast` one node ahead), cut there, sort both halves and merge them.

```javascript
// Approach: Merge sort
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function mergeLists(a, b) {
    const dummy = new ListNode(0);
    let tail = dummy;
    while (a && b) {
        if (a.val <= b.val) { tail.next = a; a = a.next; }
        else { tail.next = b; b = b.next; }
        tail = tail.next;
    }
    tail.next = a ?? b;
    return dummy.next;
}

function sortList(head) {
    if (!head || !head.next) return head;
    let slow = head, fast = head.next;
    while (fast && fast.next) { slow = slow.next; fast = fast.next.next; }
    const second = slow.next;
    slow.next = null;
    return mergeLists(sortList(head), sortList(second));
}

console.log(toArray(sortList(toList([4, 2, 1, 3]))));  // [ 1, 2, 3, 4 ]

// Time Complexity: O(N log N) - log n levels, each merges n nodes
// Space Complexity: O(log N) - the call depth
```

```python
# Approach: Merge sort
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def to_list(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def merge_lists(a, b):
    dummy = ListNode(0)
    tail = dummy
    while a and b:
        if a.val <= b.val:
            tail.next = a
            a = a.next
        else:
            tail.next = b
            b = b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next

def sort_list(head):
    if not head or not head.next:
        return head
    slow, fast = head, head.next
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    second = slow.next
    slow.next = None
    return merge_lists(sort_list(head), sort_list(second))

print(to_array(sort_list(to_list([4, 2, 1, 3]))))  # [1, 2, 3, 4]

# Time Complexity: O(N log N) - log n levels, each merges n nodes
# Space Complexity: O(log N) - the call depth
```

> **Interactive animation:** `code 37-q5`

7. Clone a LL with random and next pointer (Pro)

Every node has `next` and `random`, which points to any node or to `null`. Return a complete copy that shares no node with the original.

```text
7 -> 13 -> 11      random: 7 -> null, 13 -> 7, 11 -> 13
```

<a id="13-reversal-rewiring-q7-map-from-old-to-new"></a>

#### 1. Map from old to new **T(N), S(N)**

When you copy a node, the target of its `random` may not exist yet. So first create all copies and remember them in a map. In a second walk, translate both links through the map.

```javascript
// Approach: Map from old to new
class RandomNode {
    constructor(val) { this.val = val; this.next = null; this.random = null; }
}

function cloneList(head) {
    const copy = new Map([[null, null]]);
    for (let node = head; node; node = node.next) copy.set(node, new RandomNode(node.val));
    for (let node = head; node; node = node.next) {
        copy.get(node).next = copy.get(node.next);
        copy.get(node).random = copy.get(node.random);
    }
    return copy.get(head);
}

const [n1, n2, n3] = [7, 13, 11].map((v) => new RandomNode(v));
n1.next = n2; n2.next = n3; n2.random = n1; n3.random = n2;
const c = cloneList(n1);
console.log([c.val, c.next.val, c.next.random.val, c.next.next.random.val]);  // [ 7, 13, 7, 13 ]
console.log(c === n1, c.next.random === c);  // false true

// Time Complexity: O(N) - two walks
// Space Complexity: O(N) - one map entry per node
```

```python
# Approach: Map from old to new
class RandomNode:
    def __init__(self, val):
        self.val = val
        self.next = None
        self.random = None

def clone_list(head):
    copy = {None: None}
    node = head
    while node:
        copy[node] = RandomNode(node.val)
        node = node.next
    node = head
    while node:
        copy[node].next = copy[node.next]
        copy[node].random = copy[node.random]
        node = node.next
    return copy[head]

n1, n2, n3 = [RandomNode(v) for v in [7, 13, 11]]
n1.next, n2.next, n2.random, n3.random = n2, n3, n1, n2
c = clone_list(n1)
print([c.val, c.next.val, c.next.random.val, c.next.next.random.val])  # [7, 13, 7, 13]
print(c is n1, c.next.random is c)  # False True

# Time Complexity: O(N) - two walks
# Space Complexity: O(N) - one map entry per node
```

<a id="13-reversal-rewiring-q7-put-each-copy-next-to-its-original"></a>

#### 2. Put each copy next to its original **T(N), S(1)**

Insert every copy directly behind its original. Then the copy of `node.random` is simply `node.random.next`: the list itself is the map. In the last walk, separate the two lists and restore the original.

```javascript
// Approach: Put each copy next to its original
class RandomNode {
    constructor(val) { this.val = val; this.next = null; this.random = null; }
}

function cloneList(head) {
    if (!head) return null;
    for (let node = head; node; node = node.next.next) {
        const copy = new RandomNode(node.val);
        copy.next = node.next;
        node.next = copy;
    }
    for (let node = head; node; node = node.next.next) {
        if (node.random) node.next.random = node.random.next;
    }
    const newHead = head.next;
    for (let node = head; node; node = node.next) {
        const copy = node.next;
        node.next = copy.next;
        if (copy.next) copy.next = copy.next.next;
    }
    return newHead;
}

const [n1, n2, n3] = [7, 13, 11].map((v) => new RandomNode(v));
n1.next = n2; n2.next = n3; n2.random = n1; n3.random = n2;
const c = cloneList(n1);
console.log([c.val, c.next.val, c.next.random.val, c.next.next.random.val]);  // [ 7, 13, 7, 13 ]
console.log(c === n1, c.next.random === c);  // false true

// Time Complexity: O(N) - three walks
// Space Complexity: O(1) - only the copies
```

```python
# Approach: Put each copy next to its original
class RandomNode:
    def __init__(self, val):
        self.val = val
        self.next = None
        self.random = None

def clone_list(head):
    if not head:
        return None
    node = head
    while node:
        copy = RandomNode(node.val)
        copy.next = node.next
        node.next = copy
        node = copy.next
    node = head
    while node:
        if node.random:
            node.next.random = node.random.next
        node = node.next.next
    new_head = head.next
    node = head
    while node:
        copy = node.next
        node.next = copy.next
        if copy.next:
            copy.next = copy.next.next
        node = node.next
    return new_head

n1, n2, n3 = [RandomNode(v) for v in [7, 13, 11]]
n1.next, n2.next, n2.random, n3.random = n2, n3, n1, n2
c = clone_list(n1)
print([c.val, c.next.val, c.next.random.val, c.next.next.random.val])  # [7, 13, 7, 13]
print(c is n1, c.next.random is c)  # False True

# Time Complexity: O(N) - three walks
# Space Complexity: O(1) - only the copies
```

> **Interactive animation:** `code 37-q6`

8. Reverse LL in group of given size K (Pro)

Reverse the nodes in groups of `k`. A last group with fewer than `k` nodes stays as it is.

```text
1 -> 2 -> 3 -> 4 -> 5, k = 2   gives   2 -> 1 -> 4 -> 3 -> 5
```

<a id="13-reversal-rewiring-q8-check-reverse-connect"></a>

#### 1. Check, reverse, connect **T(N), S(1)**

Keep `before`, the last node of the finished part. Look for the `k`-th node after it; if it is missing, stop. Reverse the links inside the group, starting with `prev = next group`, so the group is connected to the rest immediately. The old first node of the group is now its last one.

```javascript
// Approach: Check, reverse, connect
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function reverseGroups(head, k) {
    const dummy = new ListNode(0, head);
    let before = dummy;
    while (true) {
        let kth = before;
        for (let i = 0; i < k && kth; i++) kth = kth.next;
        if (!kth) return dummy.next;
        const first = before.next, after = kth.next;
        let prev = after, cur = first;
        while (cur !== after) {
            const next = cur.next;
            cur.next = prev;
            prev = cur;
            cur = next;
        }
        before.next = kth;
        before = first;
    }
}

console.log(toArray(reverseGroups(toList([1, 2, 3, 4, 5]), 2)));  // [ 2, 1, 4, 3, 5 ]
console.log(toArray(reverseGroups(toList([1, 2, 3, 4, 5]), 3)));  // [ 3, 2, 1, 4, 5 ]

// Time Complexity: O(N) - every node is visited twice
// Space Complexity: O(1) - a few references
```

```python
# Approach: Check, reverse, connect
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def to_list(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def reverse_groups(head, k):
    dummy = ListNode(0, head)
    before = dummy
    while True:
        kth = before
        for _ in range(k):
            if not kth:
                break
            kth = kth.next
        if not kth:
            return dummy.next
        first, after = before.next, kth.next
        prev, cur = after, first
        while cur is not after:
            following = cur.next
            cur.next = prev
            prev = cur
            cur = following
        before.next = kth
        before = first

print(to_array(reverse_groups(to_list([1, 2, 3, 4, 5]), 2)))  # [2, 1, 4, 3, 5]
print(to_array(reverse_groups(to_list([1, 2, 3, 4, 5]), 3)))  # [3, 2, 1, 4, 5]

# Time Complexity: O(N) - every node is visited twice
# Space Complexity: O(1) - a few references
```

> **Interactive animation:** `code 37-q1`

9. Flattening of LL (Pro)

Every node has `next` to the right and `child` downwards. Each column is sorted. Flatten everything into one sorted list that uses only `child`.

```text
5 -> 10 -> 19
|     |     |        gives   5, 7, 8, 10, 19, 20, 22, 50
7    20    22
|           |
8          50
```

<a id="13-reversal-rewiring-q9-merge-the-columns-from-the-right"></a>

#### 1. Merge the columns from the right **T(N * M), S(N)**

Assume that everything to the right is already flat. Then only two sorted columns are left: your own and that result. Merge them with the known merge step, but along `child`.

```javascript
// Approach: Merge the columns from the right
class ColumnNode {
    constructor(val, child = null, next = null) { this.val = val; this.child = child; this.next = next; }
}
const column = (values) => values.reduceRight((child, v) => new ColumnNode(v, child), null);

function mergeColumns(a, b) {
    const dummy = new ColumnNode(0);
    let tail = dummy;
    while (a && b) {
        if (a.val <= b.val) { tail.child = a; a = a.child; }
        else { tail.child = b; b = b.child; }
        tail = tail.child;
    }
    tail.child = a ?? b;
    return dummy.child;
}

function flatten(head) {
    if (!head || !head.next) return head;
    const right = flatten(head.next);
    head.next = null;
    return mergeColumns(head, right);
}

const columns = [[5, 7, 8], [10, 20], [19, 22, 50]].map(column);
columns[0].next = columns[1];
columns[1].next = columns[2];
const flat = [];
for (let node = flatten(columns[0]); node; node = node.child) flat.push(node.val);
console.log(flat.join(" "));  // 5 7 8 10 19 20 22 50

// Time Complexity: O(N * M) - n columns, m nodes per column; every merge walks the collected list
// Space Complexity: O(N) - the call depth
```

```python
# Approach: Merge the columns from the right
class ColumnNode:
    def __init__(self, val, child=None, next=None):
        self.val = val
        self.child = child
        self.next = next

def column(values):
    child = None
    for v in reversed(values):
        child = ColumnNode(v, child)
    return child

def merge_columns(a, b):
    dummy = ColumnNode(0)
    tail = dummy
    while a and b:
        if a.val <= b.val:
            tail.child = a
            a = a.child
        else:
            tail.child = b
            b = b.child
        tail = tail.child
    tail.child = a or b
    return dummy.child

def flatten(head):
    if not head or not head.next:
        return head
    right = flatten(head.next)
    head.next = None
    return merge_columns(head, right)

columns = [column(v) for v in [[5, 7, 8], [10, 20], [19, 22, 50]]]
columns[0].next = columns[1]
columns[1].next = columns[2]
flat = []
node = flatten(columns[0])
while node:
    flat.append(str(node.val))
    node = node.child
print(" ".join(flat))  # 5 7 8 10 19 20 22 50

# Time Complexity: O(N * M) - n columns, m nodes per column; every merge walks the collected list
# Space Complexity: O(N) - the call depth
```

> **Interactive animation:** `code 37-q4`

<a id="unit-7"></a>

## Unit 7 — Stack and Queues

Find the nearest greater or smaller item, and design structures that answer every request quickly.

---

<a id="14-monotonic-stack-queue"></a>

## 14. Monotonic Stack / Queue

### Theory

A monotonic stack keeps its items in sorted order. Before a new item is pushed, all items that break the order are removed. Each removal answers a question about the removed item.

1. **Next greater**: keep a falling stack. The item that removes you is your next greater item.
2. **Next smaller**: keep a rising stack.
3. **Previous greater or smaller**: after the removals, the item below you in the stack is the answer.
4. **Why linear?** Every item is pushed once and popped at most once.

```text
next greater for [4, 5, 2, 10]      stack holds values that are still waiting

4        stack 4
5        removes 4 -> next greater of 4 is 5      stack 5
2        stack 5 2
10       removes 2 and 5 -> both get 10           stack 10
```

```javascript
function pops(nums) {
    const stack = [], log = [];
    for (const x of nums) {
        while (stack.length && stack[stack.length - 1] < x) log.push([stack.pop(), x]);
        stack.push(x);
    }
    return log;   // pairs: item, its next greater item
}

console.log(pops([4, 5, 2, 10]));  // [ [ 4, 5 ], [ 2, 10 ], [ 5, 10 ] ]
```

```python
def pops(nums):
    stack, log = [], []
    for x in nums:
        while stack and stack[-1] < x:
            log.append([stack.pop(), x])
        stack.append(x)
    return log   # pairs: item, its next greater item

print(pops([4, 5, 2, 10]))  # [[4, 5], [2, 10], [5, 10]]
```

> **Interactive animation:** `code 51-c1`

<a id="14-monotonic-stack-queue-where-it-hides"></a>

#### Where it hides

1. **Histogram and rectangles**: for each bar, the nearest smaller bar on both sides limits the width.
2. **Window maximum**: a double-ended queue that keeps only useful candidates.

> **Analogy** 🥞
>
> **Picture it — people in a line looking forward**
>
> A tall person hides all shorter people in front of them from those behind. When somebody tall arrives, the shorter ones who were waiting become unimportant: nobody will ever see them again.

> **Tip**
>
> Store **indexes** in the stack, not values. From an index you get the value and also the distance.

> **Warning**
>
> With equal values, decide between `<` and `<=`. In counting problems use a strict comparison on one side and a non-strict one on the other, or you count twice.

> **Warning**
>
> In the window maximum, store indexes. With values alone you cannot see whether the front item has left the window.

> **Key idea**
>
> If a newer item is better in every way, the older one can go. The one who removes you is your answer.

### Questions

1. Next Greater Element (Core)

For each item return the first larger item to its right, or `-1`.

```text
[1, 3, 2, 4] -> [3, 4, 4, -1]
```

<a id="14-monotonic-stack-queue-q1-look-to-the-right"></a>

#### 1. Look to the right **T(N^2), S(1)**

For each item walk to the right until something larger appears.

```javascript
// Approach: Look to the right
function nextGreater(nums) {
    const out = Array(nums.length).fill(-1);
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[j] > nums[i]) {
                out[i] = nums[j];
                break;
            }
        }
    }
    return out;
}

console.log(nextGreater([1, 3, 2, 4]));  // [ 3, 4, 4, -1 ]
console.log(nextGreater([6, 8, 0, 1, 3]));  // [ 8, -1, 1, 3, -1 ]

// Time Complexity: O(N^2) - every item scans the rest
// Space Complexity: O(1) - only the answer is stored
```

```python
# Approach: Look to the right
def next_greater(nums):
    out = [-1] * len(nums)
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[j] > nums[i]:
                out[i] = nums[j]
                break
    return out

print(next_greater([1, 3, 2, 4]))  # [3, 4, 4, -1]
print(next_greater([6, 8, 0, 1, 3]))  # [8, -1, 1, 3, -1]

# Time Complexity: O(N^2) - every item scans the rest
# Space Complexity: O(1) - only the answer is stored
```

<a id="14-monotonic-stack-queue-q1-falling-stack"></a>

#### 2. Falling stack **T(N), S(N)**

The stack holds the indexes of items that still wait for a larger one. A new item answers all smaller items at the top and removes them. Who is still waiting at the end keeps `-1`.

```javascript
// Approach: Falling stack
function nextGreater(nums) {
    const out = Array(nums.length).fill(-1);
    const stack = [];
    for (let i = 0; i < nums.length; i++) {
        while (stack.length && nums[stack[stack.length - 1]] < nums[i]) {
            out[stack.pop()] = nums[i];
        }
        stack.push(i);
    }
    return out;
}

console.log(nextGreater([1, 3, 2, 4]));  // [ 3, 4, 4, -1 ]
console.log(nextGreater([6, 8, 0, 1, 3]));  // [ 8, -1, 1, 3, -1 ]

// Time Complexity: O(N) - every item is pushed and popped at most once
// Space Complexity: O(N) - the stack
```

```python
# Approach: Falling stack
def next_greater(nums):
    out = [-1] * len(nums)
    stack = []
    for i in range(len(nums)):
        while stack and nums[stack[-1]] < nums[i]:
            out[stack.pop()] = nums[i]
        stack.append(i)
    return out

print(next_greater([1, 3, 2, 4]))  # [3, 4, 4, -1]
print(next_greater([6, 8, 0, 1, 3]))  # [8, -1, 1, 3, -1]

# Time Complexity: O(N) - every item is pushed and popped at most once
# Space Complexity: O(N) - the stack
```

> **Interactive animation:** `code 51-q1`

2. Next Greater Element - 2 (Core)

The array is circular: after the last item comes the first one again. Return the next larger item for each item, or `-1`.

```text
[3, 10, 4, 2, 1] -> [10, -1, 10, 3, 3]
```

<a id="14-monotonic-stack-queue-q2-walk-around-twice"></a>

#### 1. Walk around twice **T(N), S(N)**

Imagine the array written twice. In the second round nothing new is pushed; the items only answer those who are still waiting. The index is `i % n`.

```javascript
// Approach: Walk around twice
function nextGreaterCircular(nums) {
    const n = nums.length;
    const out = Array(n).fill(-1);
    const stack = [];
    for (let i = 0; i < 2 * n; i++) {
        const x = nums[i % n];
        while (stack.length && nums[stack[stack.length - 1]] < x) out[stack.pop()] = x;
        if (i < n) stack.push(i);
    }
    return out;
}

console.log(nextGreaterCircular([3, 10, 4, 2, 1]));  // [ 10, -1, 10, 3, 3 ]

// Time Complexity: O(N) - two rounds, each item is pushed once
// Space Complexity: O(N) - the stack
```

```python
# Approach: Walk around twice
def next_greater_circular(nums):
    n = len(nums)
    out = [-1] * n
    stack = []
    for i in range(2 * n):
        x = nums[i % n]
        while stack and nums[stack[-1]] < x:
            out[stack.pop()] = x
        if i < n:
            stack.append(i)
    return out

print(next_greater_circular([3, 10, 4, 2, 1]))  # [10, -1, 10, 3, 3]

# Time Complexity: O(N) - two rounds, each item is pushed once
# Space Complexity: O(N) - the stack
```

> **Interactive animation:** `code 51-q2`

3. Stock span problem (Core)

The span of a day is the number of days in a row, ending with this day, on which the price was at most today's price. Return the span for every day.

```text
[100, 80, 60, 70, 60, 75, 85] -> [1, 1, 1, 2, 1, 4, 6]
```

<a id="14-monotonic-stack-queue-q3-distance-to-the-previous-greater-price"></a>

#### 1. Distance to the previous greater price **T(N), S(N)**

The span ends directly after the last day with a **higher** price. Remove all days with a price that is not higher. The day that remains on top is the limit.

```javascript
// Approach: Distance to the previous greater price
function stockSpan(prices) {
    const stack = [], out = [];
    for (let i = 0; i < prices.length; i++) {
        while (stack.length && prices[stack[stack.length - 1]] <= prices[i]) stack.pop();
        const before = stack.length ? stack[stack.length - 1] : -1;
        out.push(i - before);
        stack.push(i);
    }
    return out;
}

console.log(stockSpan([100, 80, 60, 70, 60, 75, 85]));
// [
//   1, 1, 1, 2,
//   1, 4, 6
// ]

// Time Complexity: O(N) - every day is pushed and popped at most once
// Space Complexity: O(N) - the stack
```

```python
# Approach: Distance to the previous greater price
def stock_span(prices):
    stack, out = [], []
    for i in range(len(prices)):
        while stack and prices[stack[-1]] <= prices[i]:
            stack.pop()
        before = stack[-1] if stack else -1
        out.append(i - before)
        stack.append(i)
    return out

print(stock_span([100, 80, 60, 70, 60, 75, 85]))  # [1, 1, 1, 2, 1, 4, 6]

# Time Complexity: O(N) - every day is pushed and popped at most once
# Space Complexity: O(N) - the stack
```

> **Interactive animation:** `code 52-q6`

4. Sum of Subarray Minimums (Core)

Return the sum of the minimum of every subarray, modulo `10^9 + 7`.

```text
[3, 1, 2, 5] -> 18
```

<a id="14-monotonic-stack-queue-q4-all-subarrays"></a>

#### 1. All subarrays **T(N^2), S(1)**

Extend from every start and keep the minimum of the current part.

```javascript
// Approach: All subarrays
function sumOfMins(nums) {
    let total = 0;
    for (let i = 0; i < nums.length; i++) {
        let low = nums[i];
        for (let j = i; j < nums.length; j++) {
            low = Math.min(low, nums[j]);
            total += low;
        }
    }
    return total % 1000000007;
}

console.log(sumOfMins([3, 1, 2, 5]));  // 18
console.log(sumOfMins([2, 2, 2]));  // 12

// Time Complexity: O(N^2) - every start with every end
// Space Complexity: O(1) - one minimum
```

```python
# Approach: All subarrays
def sum_of_mins(nums):
    total = 0
    for i in range(len(nums)):
        low = nums[i]
        for j in range(i, len(nums)):
            low = min(low, nums[j])
            total += low
    return total % 1000000007

print(sum_of_mins([3, 1, 2, 5]))  # 18
print(sum_of_mins([2, 2, 2]))  # 12

# Time Complexity: O(N^2) - every start with every end
# Space Complexity: O(1) - one minimum
```

<a id="14-monotonic-stack-queue-q4-contribution-of-each-item"></a>

#### 2. Contribution of each item **T(N), S(N)**

Turn the question around: in how many subarrays is this item the minimum? It can extend to the left until a smaller item, and to the right until a smaller **or equal** item. With `a` choices on the left and `b` on the right, it is counted `a * b` times. When an item leaves the rising stack, both borders are known.

```javascript
// Approach: Contribution of each item
function sumOfMins(nums) {
    const n = nums.length, stack = [];
    let total = 0;
    for (let i = 0; i <= n; i++) {
        while (stack.length && (i === n || nums[stack[stack.length - 1]] >= nums[i])) {
            const mid = stack.pop();
            const before = stack.length ? stack[stack.length - 1] : -1;
            total += nums[mid] * (mid - before) * (i - mid);
        }
        stack.push(i);
    }
    return total % 1000000007;
}

console.log(sumOfMins([3, 1, 2, 5]));  // 18
console.log(sumOfMins([2, 2, 2]));  // 12

// Time Complexity: O(N) - every item is pushed and popped once
// Space Complexity: O(N) - the stack
```

```python
# Approach: Contribution of each item
def sum_of_mins(nums):
    n, stack, total = len(nums), [], 0
    for i in range(n + 1):
        while stack and (i == n or nums[stack[-1]] >= nums[i]):
            mid = stack.pop()
            before = stack[-1] if stack else -1
            total += nums[mid] * (mid - before) * (i - mid)
        stack.append(i)
    return total % 1000000007

print(sum_of_mins([3, 1, 2, 5]))  # 18
print(sum_of_mins([2, 2, 2]))  # 12

# Time Complexity: O(N) - every item is pushed and popped once
# Space Complexity: O(N) - the stack
```

> **Warning**
>
> In JavaScript, very large inputs can exceed the exact number range. Then take the remainder after every addition and multiply with `BigInt`.

> **Interactive animation:** `code 51-q4`

5. Sum of Subarray Ranges (Core)

The range of a subarray is its maximum minus its minimum. Return the sum over all subarrays.

```text
[1, 2, 3] -> 4      [1, 3, 3] -> 4
```

<a id="14-monotonic-stack-queue-q5-sum-of-maximums-minus-sum-of-minimums"></a>

#### 1. Sum of maximums minus sum of minimums **T(N), S(N)**

The sum of differences is the difference of the sums. You know how to sum the minimums. For the maximums, change the sign of all items: the maximum of `x` is minus the minimum of `-x`. So one function does both jobs.

```javascript
// Approach: Sum of maximums minus sum of minimums
function sumOfRanges(nums) {
    const sumOfMins = (a) => {
        const stack = [];
        let total = 0;
        for (let i = 0; i <= a.length; i++) {
            while (stack.length && (i === a.length || a[stack[stack.length - 1]] >= a[i])) {
                const mid = stack.pop();
                const before = stack.length ? stack[stack.length - 1] : -1;
                total += a[mid] * (mid - before) * (i - mid);
            }
            stack.push(i);
        }
        return total;
    };
    const sumMax = -sumOfMins(nums.map((x) => -x));
    return sumMax - sumOfMins(nums);
}

console.log(sumOfRanges([1, 2, 3]));  // 4
console.log(sumOfRanges([4, -2, -3, 4, 1]));  // 59

// Time Complexity: O(N) - two passes with a stack
// Space Complexity: O(N) - the stack
```

```python
# Approach: Sum of maximums minus sum of minimums
def sum_of_ranges(nums):
    def sum_of_mins(a):
        stack, total = [], 0
        for i in range(len(a) + 1):
            while stack and (i == len(a) or a[stack[-1]] >= a[i]):
                mid = stack.pop()
                before = stack[-1] if stack else -1
                total += a[mid] * (mid - before) * (i - mid)
            stack.append(i)
        return total

    sum_max = -sum_of_mins([-x for x in nums])
    return sum_max - sum_of_mins(nums)

print(sum_of_ranges([1, 2, 3]))  # 4
print(sum_of_ranges([4, -2, -3, 4, 1]))  # 59

# Time Complexity: O(N) - two passes with a stack
# Space Complexity: O(N) - the stack
```

> **Interactive animation:** `code 51-q5`

6. Remove K Digits (Core)

Remove `k` digits from the number `num` so that the rest, in the same order, is as small as possible. The answer has no leading zeros.

```text
"1432219", k = 3 -> "1219"      "10200", k = 1 -> "200"
```

<a id="14-monotonic-stack-queue-q6-rising-stack-of-digits"></a>

#### 1. Rising stack of digits **T(N), S(N)**

The front digits matter most. If a digit is larger than the one behind it, removing it makes the number smaller. So a new digit removes larger digits at the top while removals are left. If some removals remain, the digits are rising: cut them from the end.

```javascript
// Approach: Rising stack of digits
function removeDigits(num, k) {
    const stack = [];
    for (const d of num) {
        while (k > 0 && stack.length && stack[stack.length - 1] > d) {
            stack.pop();
            k--;
        }
        stack.push(d);
    }
    const kept = stack.slice(0, stack.length - k).join("");
    return kept.replace(/^0+/, "") || "0";
}

console.log(removeDigits("1432219", 3));  // 1219
console.log(removeDigits("10200", 1));  // 200
console.log(removeDigits("10", 2));  // 0

// Time Complexity: O(N) - every digit is pushed and popped at most once
// Space Complexity: O(N) - the stack
```

```python
# Approach: Rising stack of digits
def remove_digits(num, k):
    stack = []
    for d in num:
        while k > 0 and stack and stack[-1] > d:
            stack.pop()
            k -= 1
        stack.append(d)
    kept = "".join(stack[:len(stack) - k])
    return kept.lstrip("0") or "0"

print(remove_digits("1432219", 3))  # 1219
print(remove_digits("10200", 1))  # 200
print(remove_digits("10", 2))  # 0

# Time Complexity: O(N) - every digit is pushed and popped at most once
# Space Complexity: O(N) - the stack
```

> **Interactive animation:** `code 51-q6`

7. Sliding Window Maximum (Pro)

A window of size `k` moves over the array. Return the maximum of every window.

```text
[1, 3, -1, -3, 5, 3], k = 3 -> [3, 3, 5, 5]
```

<a id="14-monotonic-stack-queue-q7-scan-every-window"></a>

#### 1. Scan every window **T(N * K), S(1)**

Calculate the maximum again for each window.

```javascript
// Approach: Scan every window
function maxWindow(nums, k) {
    const out = [];
    for (let i = 0; i + k <= nums.length; i++) {
        let best = nums[i];
        for (let j = i; j < i + k; j++) best = Math.max(best, nums[j]);
        out.push(best);
    }
    return out;
}

console.log(maxWindow([1, 3, -1, -3, 5, 3], 3));  // [ 3, 3, 5, 5 ]

// Time Complexity: O(N * K) - n windows, k items each
// Space Complexity: O(1) - only the answer is stored
```

```python
# Approach: Scan every window
def max_window(nums, k):
    out = []
    for i in range(len(nums) - k + 1):
        best = nums[i]
        for j in range(i, i + k):
            best = max(best, nums[j])
        out.append(best)
    return out

print(max_window([1, 3, -1, -3, 5, 3], 3))  # [3, 3, 5, 5]

# Time Complexity: O(N * K) - n windows, k items each
# Space Complexity: O(1) - only the answer is stored
```

<a id="14-monotonic-stack-queue-q7-queue-of-candidates"></a>

#### 2. Queue of candidates **T(N), S(K)**

An item that is older **and** smaller than another one can never be the maximum again. So remove smaller items at the back before you add a new index. The queue is then falling, and its front is the maximum. Remove the front when it has left the window.

```javascript
// Approach: Queue of candidates
function maxWindow(nums, k) {
    const queue = [], out = [];
    for (let i = 0; i < nums.length; i++) {
        if (queue.length && queue[0] <= i - k) queue.shift();
        while (queue.length && nums[queue[queue.length - 1]] <= nums[i]) queue.pop();
        queue.push(i);
        if (i >= k - 1) out.push(nums[queue[0]]);
    }
    return out;
}

console.log(maxWindow([1, 3, -1, -3, 5, 3], 3));  // [ 3, 3, 5, 5 ]

// Time Complexity: O(N) - every index enters and leaves once
// Space Complexity: O(K) - at most k indexes
```

```python
# Approach: Queue of candidates
from collections import deque

def max_window(nums, k):
    queue, out = deque(), []
    for i in range(len(nums)):
        if queue and queue[0] <= i - k:
            queue.popleft()
        while queue and nums[queue[-1]] <= nums[i]:
            queue.pop()
        queue.append(i)
        if i >= k - 1:
            out.append(nums[queue[0]])
    return out

print(max_window([1, 3, -1, -3, 5, 3], 3))  # [3, 3, 5, 5]

# Time Complexity: O(N) - every index enters and leaves once
# Space Complexity: O(K) - at most k indexes
```

> **Interactive animation:** `code 52-q2`

8. Largest rectangle in a histogram (Pro)

The bars have width 1. Return the area of the largest rectangle that fits inside the histogram.

```text
[2, 1, 5, 6, 2, 3] -> 10   (5 and 6 with height 5)
```

<a id="14-monotonic-stack-queue-q8-rising-stack"></a>

#### 1. Rising stack **T(N), S(N)**

The largest rectangle has the full height of some bar. That bar can extend until a lower bar on each side. Keep a rising stack. When a lower bar arrives, it is the right limit for the bars that it removes, and the bar below in the stack is the left limit. A last bar of height `0` empties the stack.

```javascript
// Approach: Rising stack
function largestRectangle(heights) {
    const stack = [];
    let best = 0;
    for (let i = 0; i <= heights.length; i++) {
        const now = i === heights.length ? 0 : heights[i];
        while (stack.length && heights[stack[stack.length - 1]] >= now) {
            const height = heights[stack.pop()];
            const before = stack.length ? stack[stack.length - 1] : -1;
            best = Math.max(best, height * (i - before - 1));
        }
        stack.push(i);
    }
    return best;
}

console.log(largestRectangle([2, 1, 5, 6, 2, 3]));  // 10
console.log(largestRectangle([2, 4]));  // 4

// Time Complexity: O(N) - every bar is pushed and popped once
// Space Complexity: O(N) - the stack
```

```python
# Approach: Rising stack
def largest_rectangle(heights):
    stack, best = [], 0
    for i in range(len(heights) + 1):
        now = 0 if i == len(heights) else heights[i]
        while stack and heights[stack[-1]] >= now:
            height = heights[stack.pop()]
            before = stack[-1] if stack else -1
            best = max(best, height * (i - before - 1))
        stack.append(i)
    return best

print(largest_rectangle([2, 1, 5, 6, 2, 3]))  # 10
print(largest_rectangle([2, 4]))  # 4

# Time Complexity: O(N) - every bar is pushed and popped once
# Space Complexity: O(N) - the stack
```

> **Interactive animation:** `code 52-q4`

9. Maximum Rectangles (Pro)

The matrix contains `0` and `1`. Return the area of the largest rectangle that consists of ones only.

```text
1 0 1 0 0
1 0 1 1 1     -> 6
1 1 1 1 1
1 0 0 1 0
```

<a id="14-monotonic-stack-queue-q9-one-histogram-per-row"></a>

#### 1. One histogram per row **T(N * M), S(M)**

Look at each row as the ground. Above it stand columns of ones: the height grows by 1 for a one and falls to 0 for a zero. The answer is the largest rectangle over all these histograms.

```javascript
// Approach: One histogram per row
function maximalRectangle(matrix) {
    const heights = Array(matrix[0].length).fill(0);
    let best = 0;
    for (const row of matrix) {
        for (let c = 0; c < row.length; c++) heights[c] = row[c] === 1 ? heights[c] + 1 : 0;
        const stack = [];
        for (let i = 0; i <= heights.length; i++) {
            const now = i === heights.length ? 0 : heights[i];
            while (stack.length && heights[stack[stack.length - 1]] >= now) {
                const height = heights[stack.pop()];
                const before = stack.length ? stack[stack.length - 1] : -1;
                best = Math.max(best, height * (i - before - 1));
            }
            stack.push(i);
        }
    }
    return best;
}

console.log(maximalRectangle([[1, 0, 1, 0, 0], [1, 0, 1, 1, 1], [1, 1, 1, 1, 1], [1, 0, 0, 1, 0]]));  // 6

// Time Complexity: O(N * M) - a histogram pass for every row
// Space Complexity: O(M) - heights and stack
```

```python
# Approach: One histogram per row
def maximal_rectangle(matrix):
    heights, best = [0] * len(matrix[0]), 0
    for row in matrix:
        for c in range(len(row)):
            heights[c] = heights[c] + 1 if row[c] == 1 else 0
        stack = []
        for i in range(len(heights) + 1):
            now = 0 if i == len(heights) else heights[i]
            while stack and heights[stack[-1]] >= now:
                height = heights[stack.pop()]
                before = stack[-1] if stack else -1
                best = max(best, height * (i - before - 1))
            stack.append(i)
    return best

print(maximal_rectangle([[1, 0, 1, 0, 0], [1, 0, 1, 1, 1], [1, 1, 1, 1, 1], [1, 0, 0, 1, 0]]))  # 6

# Time Complexity: O(N * M) - a histogram pass for every row
# Space Complexity: O(M) - heights and stack
```

> **Interactive animation:** `code 52-q5`

<a id="15-data-structure-design"></a>

## 15. Data Structure Design

### Theory

Here you build a structure that answers several kinds of requests, each of them quickly.

1. **Extra information**: a min stack keeps, together with each item, what you need to know when that item is on top.
2. **Collisions**: a new item removes items from the top of a stack until one of them survives.
3. **Elimination**: if one comparison always rules out one candidate, `N - 1` comparisons are enough.
4. **Caches**: a map for the lookup plus a linked list for the order, so that every operation is `O(1)`.

```javascript
function useOrder(accesses, capacity) {
    let desk = [];
    for (const item of accesses) {
        desk = desk.filter((x) => x !== item);
        desk.push(item);
        if (desk.length > capacity) desk.shift();
    }
    return desk;   // oldest first
}

console.log(useOrder([1, 2, 3, 1, 4], 3));  // [ 3, 1, 4 ]
```

```python
def use_order(accesses, capacity):
    desk = []
    for item in accesses:
        desk = [x for x in desk if x != item]
        desk.append(item)
        if len(desk) > capacity:
            desk.pop(0)
    return desk   # oldest first

print(use_order([1, 2, 3, 1, 4], 3))  # [3, 1, 4]
```

> **Interactive animation:** `code 52-c1`

> **Analogy** 🥞
>
> **Picture it — a desk with little space**
>
> An LRU cache is your desk. What you just used lies on top. When the desk is full, the thing that you have not touched for the longest time goes back to the shelf.

> **Tip**
>
> For design questions, first list the operations and their target complexity. Then choose a structure for each one and connect them.

> **Key idea**
>
> Combine two structures so that each covers the weakness of the other.

### Questions

1. Implement Min Stack (Core)

Build a stack that also returns its smallest item. All operations take constant time.

```text
push -2, 0, -3: getMin -> -3, pop, top -> 0, getMin -> -2
```

<a id="15-data-structure-design-q1-store-the-minimum-with-every-item"></a>

#### 1. Store the minimum with every item **T(1), S(N)**

Below an item, the stack does not change as long as the item is there. So the minimum "from here down" can be stored together with the item. After a pop, the old minimum is simply on top again.

```javascript
// Approach: Store the minimum with every item
class MinStack {
    constructor() { this.stack = []; }
    push(x) {
        const low = this.stack.length ? Math.min(x, this.getMin()) : x;
        this.stack.push([x, low]);
    }
    pop() { this.stack.pop(); }
    top() { return this.stack[this.stack.length - 1][0]; }
    getMin() { return this.stack[this.stack.length - 1][1]; }
}

const s = new MinStack();
s.push(-2);
s.push(0);
s.push(-3);
const before = s.getMin();
s.pop();
console.log([before, s.top(), s.getMin()]);  // [ -3, 0, -2 ]

// Time Complexity: O(1) - per operation
// Space Complexity: O(N) - two numbers per item
```

```python
# Approach: Store the minimum with every item
class MinStack:
    def __init__(self):
        self.stack = []

    def push(self, x):
        low = min(x, self.get_min()) if self.stack else x
        self.stack.append([x, low])

    def pop(self):
        self.stack.pop()

    def top(self):
        return self.stack[-1][0]

    def get_min(self):
        return self.stack[-1][1]

s = MinStack()
s.push(-2)
s.push(0)
s.push(-3)
before = s.get_min()
s.pop()
print([before, s.top(), s.get_min()])  # [-3, 0, -2]

# Time Complexity: O(1) - per operation
# Space Complexity: O(N) - two numbers per item
```

> **Interactive animation:** `code 52-q1`

2. Asteroid Collision (Core)

Each number is an asteroid: the size is the absolute value, plus flies right, minus flies left, all at the same speed. When two meet, the smaller one explodes; equal ones both explode. Return what is left.

```text
[5, 10, -5] -> [5, 10]      [8, -8] -> []      [10, 2, -5] -> [10]
```

<a id="15-data-structure-design-q2-stack-of-survivors"></a>

#### 1. Stack of survivors **T(N), S(N)**

A collision happens only if the top flies right and the new one flies left. The new one destroys all smaller ones at the top. It stops when something larger or equal stands in its way, or when nothing flies towards it any more.

```javascript
// Approach: Stack of survivors
function asteroidCollision(asteroids) {
    const stack = [];
    for (const a of asteroids) {
        let alive = true;
        while (alive && a < 0 && stack.length && stack[stack.length - 1] > 0) {
            const top = stack[stack.length - 1];
            if (top <= -a) stack.pop();
            if (top >= -a) alive = false;
        }
        if (alive) stack.push(a);
    }
    return stack;
}

console.log(asteroidCollision([5, 10, -5]));  // [ 5, 10 ]
console.log(asteroidCollision([10, 2, -5]));  // [ 10 ]
console.log(asteroidCollision([8, -8]));  // []

// Time Complexity: O(N) - every asteroid is pushed and popped at most once
// Space Complexity: O(N) - the stack
```

```python
# Approach: Stack of survivors
def asteroid_collision(asteroids):
    stack = []
    for a in asteroids:
        alive = True
        while alive and a < 0 and stack and stack[-1] > 0:
            top = stack[-1]
            if top <= -a:
                stack.pop()
            if top >= -a:
                alive = False
        if alive:
            stack.append(a)
    return stack

print(asteroid_collision([5, 10, -5]))  # [5, 10]
print(asteroid_collision([10, 2, -5]))  # [10]
print(asteroid_collision([8, -8]))  # []

# Time Complexity: O(N) - every asteroid is pushed and popped at most once
# Space Complexity: O(N) - the stack
```

> **Interactive animation:** `code 51-q3`

3. Celebrity Problem (Core)

`knows[a][b]` is 1 if `a` knows `b`. A celebrity is known by everybody and knows nobody. Return the celebrity, or `-1`.

```text
0 1 1
0 0 0     -> 1
1 1 0
```

<a id="15-data-structure-design-q3-eliminate-then-check"></a>

#### 1. Eliminate, then check **T(N), S(1)**

One question rules out one person: if `a` knows `b`, then `a` is no celebrity; if not, then `b` is none. After one pass only one candidate is left. Check this one, because there may be no celebrity at all.

```javascript
// Approach: Eliminate, then check
function celebrity(knows) {
    let candidate = 0;
    for (let i = 1; i < knows.length; i++) {
        if (knows[candidate][i] === 1) candidate = i;
    }
    for (let i = 0; i < knows.length; i++) {
        if (i === candidate) continue;
        if (knows[candidate][i] === 1 || knows[i][candidate] === 0) return -1;
    }
    return candidate;
}

console.log(celebrity([[0, 1, 1], [0, 0, 0], [1, 1, 0]]));  // 1
console.log(celebrity([[0, 1], [1, 0]]));  // -1

// Time Complexity: O(N) - n comparisons and one check
// Space Complexity: O(1) - one candidate
```

```python
# Approach: Eliminate, then check
def celebrity(knows):
    candidate = 0
    for i in range(1, len(knows)):
        if knows[candidate][i] == 1:
            candidate = i
    for i in range(len(knows)):
        if i == candidate:
            continue
        if knows[candidate][i] == 1 or knows[i][candidate] == 0:
            return -1
    return candidate

print(celebrity([[0, 1, 1], [0, 0, 0], [1, 1, 0]]))  # 1
print(celebrity([[0, 1], [1, 0]]))  # -1

# Time Complexity: O(N) - n comparisons and one check
# Space Complexity: O(1) - one candidate
```

> **Interactive animation:** `code 52-q7`

4. LRU Cache (Pro)

Build a cache with a fixed capacity. `get(key)` returns the value or `-1`. `put(key, value)` stores it. When the cache is full, the key that was **used least recently** is removed. Both take constant time.

```text
capacity 2: put 1, put 2, get 1, put 3 removes key 2
```

<a id="15-data-structure-design-q4-map-plus-doubly-linked-list"></a>

#### 1. Map plus doubly linked list **T(1), S(N)**

The map finds the node of a key in one step. The list keeps the order: next to `head` the newest, next to `tail` the oldest. A doubly linked list can remove a node from the middle in one step. Every use moves the node to the front.

```javascript
// Approach: Map plus doubly linked list
class CacheNode {
    constructor(key, val) { this.key = key; this.value = val; this.prev = null; this.next = null; }
}

class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.nodes = new Map();
        this.head = new CacheNode(null, null);
        this.tail = new CacheNode(null, null);
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }
    remove(node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }
    addFront(node) {
        node.next = this.head.next;
        node.prev = this.head;
        node.next.prev = node;
        this.head.next = node;
    }
    get(key) {
        const node = this.nodes.get(key);
        if (!node) return -1;
        this.remove(node);
        this.addFront(node);
        return node.value;
    }
    put(key, val) {
        if (this.nodes.has(key)) this.remove(this.nodes.get(key));
        const node = new CacheNode(key, val);
        this.nodes.set(key, node);
        this.addFront(node);
        if (this.nodes.size > this.capacity) {
            const oldest = this.tail.prev;
            this.remove(oldest);
            this.nodes.delete(oldest.key);
        }
    }
}

const cache = new LRUCache(2);
cache.put(1, 10);
cache.put(2, 20);
const a = cache.get(1);
cache.put(3, 30);
console.log([a, cache.get(2), cache.get(3)]);  // [ 10, -1, 30 ]

// Time Complexity: O(1) - per operation
// Space Complexity: O(N) - one node per key
```

```python
# Approach: Map plus doubly linked list
class CacheNode:
    def __init__(self, key, value):
        self.key = key
        self.value = value
        self.prev = None
        self.next = None

class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.nodes = {}
        self.head = CacheNode(None, None)
        self.tail = CacheNode(None, None)
        self.head.next = self.tail
        self.tail.prev = self.head

    def remove(self, node):
        node.prev.next = node.next
        node.next.prev = node.prev

    def add_front(self, node):
        node.next = self.head.next
        node.prev = self.head
        node.next.prev = node
        self.head.next = node

    def get(self, key):
        node = self.nodes.get(key)
        if not node:
            return -1
        self.remove(node)
        self.add_front(node)
        return node.value

    def put(self, key, value):
        if key in self.nodes:
            self.remove(self.nodes[key])
        node = CacheNode(key, value)
        self.nodes[key] = node
        self.add_front(node)
        if len(self.nodes) > self.capacity:
            oldest = self.tail.prev
            self.remove(oldest)
            del self.nodes[oldest.key]

cache = LRUCache(2)
cache.put(1, 10)
cache.put(2, 20)
a = cache.get(1)
cache.put(3, 30)
print([a, cache.get(2), cache.get(3)])  # [10, -1, 30]

# Time Complexity: O(1) - per operation
# Space Complexity: O(N) - one node per key
```

> **Tip**
>
> A JavaScript `Map` remembers the order of insertion. Deleting and setting a key again moves it to the end, so a short version needs no list. In an interview, be ready to build the list yourself.

> **Interactive animation:** `code 52-q8`

5. LFU Cache (Pro)

Like the LRU cache, but when it is full, remove the key that was **used least often**. On a tie, remove the one among them that was used least recently. Both operations take constant time.

```text
capacity 2: put 1, put 2, get 1, put 3 removes key 2 (used once, key 1 twice)
```

<a id="15-data-structure-design-q5-one-ordered-group-per-frequency"></a>

#### 1. One ordered group per frequency **T(1), S(N)**

Keep the value and the number of uses for each key. For each frequency keep a group of keys in the order of use. A use moves the key to the next group. `minFreq` tells which group to remove from. It grows by one only if its group becomes empty, and a new key sets it back to 1.

```javascript
// Approach: One ordered group per frequency
class LFUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.values = new Map();
        this.freq = new Map();
        this.groups = new Map();
        this.minFreq = 0;
    }
    touch(key) {
        const f = this.freq.get(key) ?? 0;
        if (f > 0) {
            this.groups.get(f).delete(key);
            if (this.groups.get(f).size === 0 && this.minFreq === f) this.minFreq++;
        }
        this.freq.set(key, f + 1);
        if (!this.groups.has(f + 1)) this.groups.set(f + 1, new Set());
        this.groups.get(f + 1).add(key);
    }
    get(key) {
        if (!this.values.has(key)) return -1;
        this.touch(key);
        return this.values.get(key);
    }
    put(key, val) {
        if (this.capacity === 0) return;
        if (!this.values.has(key) && this.values.size === this.capacity) {
            const group = this.groups.get(this.minFreq);
            const oldest = group.values().next().value;
            group.delete(oldest);
            this.values.delete(oldest);
            this.freq.delete(oldest);
        }
        const isNew = !this.values.has(key);
        this.values.set(key, val);
        this.touch(key);
        if (isNew) this.minFreq = 1;
    }
}

const cache = new LFUCache(2);
cache.put(1, 10);
cache.put(2, 20);
const a = cache.get(1);
cache.put(3, 30);
console.log([a, cache.get(2), cache.get(3), cache.get(1)]);  // [ 10, -1, 30, 10 ]

// Time Complexity: O(1) - per operation
// Space Complexity: O(N) - one entry per key and group
```

```python
# Approach: One ordered group per frequency
from collections import OrderedDict

class LFUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.values = {}
        self.freq = {}
        self.groups = {}
        self.min_freq = 0

    def touch(self, key):
        f = self.freq.get(key, 0)
        if f > 0:
            del self.groups[f][key]
            if not self.groups[f] and self.min_freq == f:
                self.min_freq += 1
        self.freq[key] = f + 1
        self.groups.setdefault(f + 1, OrderedDict())[key] = True

    def get(self, key):
        if key not in self.values:
            return -1
        self.touch(key)
        return self.values[key]

    def put(self, key, value):
        if self.capacity == 0:
            return
        if key not in self.values and len(self.values) == self.capacity:
            oldest, _ = self.groups[self.min_freq].popitem(last=False)
            del self.values[oldest]
            del self.freq[oldest]
        is_new = key not in self.values
        self.values[key] = value
        self.touch(key)
        if is_new:
            self.min_freq = 1

cache = LFUCache(2)
cache.put(1, 10)
cache.put(2, 20)
a = cache.get(1)
cache.put(3, 30)
print([a, cache.get(2), cache.get(3), cache.get(1)])  # [10, -1, 30, 10]

# Time Complexity: O(1) - per operation
# Space Complexity: O(N) - one entry per key and group
```

> **Interactive animation:** `code 52-q9`

<a id="unit-8"></a>

## Unit 8 — Greedy Algorithms

Take the best choice now, and know why it can never hurt later.

---

<a id="16-greedy"></a>

## 16. Greedy

### Theory

A greedy algorithm takes the best choice at the moment and never goes back. It is short and fast, but only right if you can explain why the choice can never hurt.

1. **Sort or scan**: most greedy solutions sort first, then make one pass.
2. **Exchange argument**: take any best solution. If you can swap its first choice for the greedy one without making it worse, greedy is right.
3. **Counterexample first**: spend one minute looking for a small input that breaks the idea.

```javascript
function greedyCoins(coins, amount) {
    const used = [];
    for (const c of coins) {
        while (amount >= c) {
            amount -= c;
            used.push(c);
        }
    }
    return used;
}

console.log(greedyCoins([10, 5, 1], 17));  // [ 10, 5, 1, 1 ]
console.log(greedyCoins([4, 3, 1], 6));  // [ 4, 1, 1 ]
```

```python
def greedy_coins(coins, amount):
    used = []
    for c in coins:
        while amount >= c:
            amount -= c
            used.append(c)
    return used

print(greedy_coins([10, 5, 1], 17))  # [10, 5, 1, 1]
print(greedy_coins([4, 3, 1], 6))  # [4, 1, 1]
```

> **Interactive animation:** `code 42-c1`

<a id="16-greedy-ranges-and-two-passes"></a>

#### Ranges and two passes

The greedy idea is less visible here. Keep a **range of possibilities** instead of one value, or solve the problem from both sides and combine.

1. **Range of states**: if a symbol can mean several things, keep the smallest and the largest possible value.
2. **Two passes**: rules about the left and the right neighbour are easier one at a time.

```javascript
function possibleDepths(s) {
    const ranges = [];
    let low = 0, high = 0;
    for (const ch of s) {
        low += ch === "(" ? 1 : -1;
        high += ch === ")" ? -1 : 1;
        low = Math.max(low, 0);
        ranges.push([low, high]);
    }
    return ranges;
}

console.log(possibleDepths("(*)"));  // [ [ 1, 1 ], [ 0, 2 ], [ 0, 1 ] ]
```

```python
def possible_depths(s):
    ranges = []
    low = high = 0
    for ch in s:
        low += 1 if ch == "(" else -1
        high += -1 if ch == ")" else 1
        low = max(low, 0)
        ranges.append([low, high])
    return ranges

print(possible_depths("(*)"))  # [[1, 1], [0, 2], [0, 1]]
```

> **Interactive animation:** `code 44-c1`

> **Analogy** 🍪
>
> **Picture it — paying with coins**
>
> With 1, 5 and 10 you always take the largest coin that fits, and it works. With 1, 3 and 4 it fails: for 6 greedy takes 4 + 1 + 1, but 3 + 3 is better. The rule looks the same, the coins decide.

> **Tip**
>
> Say your sorting key out loud: "by end time", "by value per weight". If you cannot justify it, greedy is probably wrong and you need DP.

> **Tip**
>
> If a rule looks in two directions, write one loop per direction and take the maximum of both results.

> **Warning**
>
> A greedy solution that passes the examples proves nothing. The examples are often chosen so that wrong ideas pass.

> **Key idea**
>
> Best local choice, plus a reason why it is safe.

### Questions

1. Jump Game - I (Core)

`nums[i]` is the longest jump from index `i`. You start at index 0. Return whether you can reach the last index.

```text
[2, 3, 1, 1, 4] -> true      [3, 2, 1, 0, 4] -> false
```

<a id="16-greedy-q1-track-the-farthest-index"></a>

#### 1. Track the farthest index **T(N), S(1)**

You do not need the exact jumps. Keep the farthest index that is reachable so far. If the loop arrives at an index beyond it, there is a gap that nobody can cross.

```javascript
// Approach: Track the farthest index
function canJump(nums) {
    let farthest = 0;
    for (let i = 0; i < nums.length; i++) {
        if (i > farthest) return false;
        farthest = Math.max(farthest, i + nums[i]);
    }
    return true;
}

console.log(canJump([2, 3, 1, 1, 4]));  // true
console.log(canJump([3, 2, 1, 0, 4]));  // false

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - one number
```

```python
# Approach: Track the farthest index
def can_jump(nums):
    farthest = 0
    for i in range(len(nums)):
        if i > farthest:
            return False
        farthest = max(farthest, i + nums[i])
    return True

print(can_jump([2, 3, 1, 1, 4]))  # True
print(can_jump([3, 2, 1, 0, 4]))  # False

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - one number
```

> **Interactive animation:** `code 42-q4`

2. Valid Parenthesis Checker (Pro)

`s` contains `(`, `)` and `*`. A star can be `(`, `)` or empty. Return whether `s` can be balanced.

```text
"(*))" -> true      "(*()" -> true      ")*(" -> false
```

<a id="16-greedy-q2-range-of-open-brackets"></a>

#### 1. Range of open brackets **T(N), S(1)**

Trying all meanings of the stars is exponential. Instead keep the smallest and the largest number of brackets that may be open. If the largest falls below zero, there are too many `)`. The smallest is never below zero, because a star does not have to be `)`. At the end, zero must be possible.

```javascript
// Approach: Range of open brackets
function checkValidString(s) {
    let low = 0, high = 0;
    for (const ch of s) {
        if (ch === "(") { low++; high++; }
        else if (ch === ")") { low--; high--; }
        else { low--; high++; }
        if (high < 0) return false;
        low = Math.max(low, 0);
    }
    return low === 0;
}

console.log(checkValidString("(*))"));  // true
console.log(checkValidString("(*()"));  // true
console.log(checkValidString(")*("));  // false

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - two numbers
```

```python
# Approach: Range of open brackets
def check_valid_string(s):
    low = high = 0
    for ch in s:
        if ch == "(":
            low += 1
            high += 1
        elif ch == ")":
            low -= 1
            high -= 1
        else:
            low -= 1
            high += 1
        if high < 0:
            return False
        low = max(low, 0)
    return low == 0

print(check_valid_string("(*))"))  # True
print(check_valid_string("(*()"))  # True
print(check_valid_string(")*("))  # False

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - two numbers
```

> **Interactive animation:** `code 44-q1`

3. Candy (Pro)

Children stand in a row. Each gets at least one candy, and a child with a higher rating than a direct neighbour gets more candies than that neighbour. Return the smallest total.

```text
[1, 0, 2] -> 5   (2, 1, 2)      [1, 2, 2] -> 4   (1, 2, 1)
```

<a id="16-greedy-q3-two-passes"></a>

#### 1. Two passes **T(N), S(N)**

Look at one neighbour at a time. From left to right, a child with a higher rating than the left neighbour gets one more. From right to left, do the same for the right neighbour, but never reduce: take the larger of both needs.

```javascript
// Approach: Two passes
function candy(ratings) {
    const n = ratings.length;
    const give = Array(n).fill(1);
    for (let i = 1; i < n; i++) {
        if (ratings[i] > ratings[i - 1]) give[i] = give[i - 1] + 1;
    }
    for (let i = n - 2; i >= 0; i--) {
        if (ratings[i] > ratings[i + 1]) give[i] = Math.max(give[i], give[i + 1] + 1);
    }
    return give.reduce((a, b) => a + b, 0);
}

console.log(candy([1, 0, 2]));  // 5
console.log(candy([1, 2, 2]));  // 4
console.log(candy([1, 3, 4, 5, 2]));  // 11

// Time Complexity: O(N) - two passes
// Space Complexity: O(N) - one number per child
```

```python
# Approach: Two passes
def candy(ratings):
    n = len(ratings)
    give = [1] * n
    for i in range(1, n):
        if ratings[i] > ratings[i - 1]:
            give[i] = give[i - 1] + 1
    for i in range(n - 2, -1, -1):
        if ratings[i] > ratings[i + 1]:
            give[i] = max(give[i], give[i + 1] + 1)
    return sum(give)

print(candy([1, 0, 2]))  # 5
print(candy([1, 2, 2]))  # 4
print(candy([1, 3, 4, 5, 2]))  # 11

# Time Complexity: O(N) - two passes
# Space Complexity: O(N) - one number per child
```

> **Interactive animation:** `code 44-q2`

<a id="17-intervals-scheduling"></a>

## 17. Intervals & Scheduling

### Theory

Intervals on a time line. Everything depends on the sorting key: by **start** to merge, by **end** to choose as many as possible.

1. **Choose as many as possible** without overlap: sort by end. The one that ends first leaves the most room.
2. **Merge or insert**: sort by start, and compare with the last interval of the answer.
3. **How many at the same time?** Sort starts and ends separately, and sweep over the time line.
4. **Two intervals overlap** if each one starts before the other one ends.

```text
time    1  2  3  4  5  6  7  8
A       [-----]
B          [-----------]
C                [--]            sorted by end: A, C, B -> choose A, C
```

```javascript
function overlaps(a, b) {
    return a[0] < b[1] && b[0] < a[1];
}

console.log(overlaps([1, 3], [2, 6]));  // true
console.log(overlaps([1, 3], [3, 6]));  // false
```

```python
def overlaps(a, b):
    return a[0] < b[1] and b[0] < a[1]

print(overlaps([1, 3], [2, 6]))  # True
print(overlaps([1, 3], [3, 6]))  # False
```

> **Interactive animation:** `code 43-c1`

> **Analogy** 🍪
>
> **Picture it — one meeting room**
>
> Many people want the room. If you always give it to the meeting that ends first, the room is free again as early as possible. The length or the start of a meeting does not matter.

> **Tip**
>
> Draw the intervals as lines under each other. Four intervals are enough to see the right rule.

> **Warning**
>
> Clarify whether touching intervals such as `[1, 3]` and `[3, 6]` overlap. It changes `<` to `<=`, and the answer.

> **Key idea**
>
> Select: sort by end. Merge: sort by start. Count at the same time: sweep.

### Questions

1. N meetings in one room (Core)

There is one room. Return how many meetings can take place. A meeting must start **after** the last one has ended.

```text
start [1, 3, 0, 5, 8, 5], end [2, 4, 6, 7, 9, 9] -> 4
```

<a id="17-intervals-scheduling-q1-sort-by-end-time"></a>

#### 1. Sort by end time **T(N log N), S(N)**

The meeting that ends first is always a safe choice: any other first meeting blocks the room at least as long. Then take the next meeting that starts after the last end.

```javascript
// Approach: Sort by end time
function maxMeetings(start, end) {
    const meetings = start.map((s, i) => [s, end[i]]);
    meetings.sort((a, b) => a[1] - b[1]);
    let count = 0, free = -1;
    for (const [s, e] of meetings) {
        if (s > free) {
            count++;
            free = e;
        }
    }
    return count;
}

console.log(maxMeetings([1, 3, 0, 5, 8, 5], [2, 4, 6, 7, 9, 9]));  // 4

// Time Complexity: O(N log N) - sorting dominates
// Space Complexity: O(N) - the list of pairs
```

```python
# Approach: Sort by end time
def max_meetings(start, end):
    meetings = sorted(zip(start, end), key=lambda m: m[1])
    count, free = 0, -1
    for s, e in meetings:
        if s > free:
            count += 1
            free = e
    return count

print(max_meetings([1, 3, 0, 5, 8, 5], [2, 4, 6, 7, 9, 9]))  # 4

# Time Complexity: O(N log N) - sorting dominates
# Space Complexity: O(N) - the list of pairs
```

> **Interactive animation:** `code 43-q3`

2. Insert Interval (Core)

The intervals are sorted by start and do not overlap. Insert a new interval and merge where necessary.

```text
[1,3], [6,9] + [2,5] -> [1,5], [6,9]
```

<a id="17-intervals-scheduling-q2-before-overlapping-after"></a>

#### 1. Before, overlapping, after **T(N), S(1)**

Three phases. Copy all intervals that end before the new one starts. Merge all that overlap by growing the new interval. Then add it and copy the rest.

```javascript
// Approach: Before, overlapping, after
function insertInterval(intervals, added) {
    const out = [];
    let i = 0, [start, end] = added;
    while (i < intervals.length && intervals[i][1] < start) out.push(intervals[i++]);
    while (i < intervals.length && intervals[i][0] <= end) {
        start = Math.min(start, intervals[i][0]);
        end = Math.max(end, intervals[i][1]);
        i++;
    }
    out.push([start, end]);
    while (i < intervals.length) out.push(intervals[i++]);
    return out;
}

console.log(insertInterval([[1, 3], [6, 9]], [2, 5]));  // [ [ 1, 5 ], [ 6, 9 ] ]
console.log(insertInterval([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]));  // [ [ 1, 2 ], [ 3, 10 ], [ 12, 16 ] ]

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - only the answer is stored
```

```python
# Approach: Before, overlapping, after
def insert_interval(intervals, added):
    out = []
    i, (start, end) = 0, added
    while i < len(intervals) and intervals[i][1] < start:
        out.append(intervals[i])
        i += 1
    while i < len(intervals) and intervals[i][0] <= end:
        start = min(start, intervals[i][0])
        end = max(end, intervals[i][1])
        i += 1
    out.append([start, end])
    while i < len(intervals):
        out.append(intervals[i])
        i += 1
    return out

print(insert_interval([[1, 3], [6, 9]], [2, 5]))  # [[1, 5], [6, 9]]
print(insert_interval([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]))  # [[1, 2], [3, 10], [12, 16]]

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - only the answer is stored
```

> **Interactive animation:** `code 43-q5`

3. Non-overlapping Intervals (Core)

Return the smallest number of intervals to remove so that the rest do not overlap. Touching intervals are allowed.

```text
[1,2], [2,3], [3,4], [1,3] -> 1
```

<a id="17-intervals-scheduling-q3-keep-as-many-as-possible"></a>

#### 1. Keep as many as possible **T(N log N), S(1)**

Removing as few as possible means keeping as many as possible. That is the meeting problem again: sort by end, and keep every interval that starts at or after the last end.

```javascript
// Approach: Keep as many as possible
function minRemovals(intervals) {
    intervals.sort((a, b) => a[1] - b[1]);
    let kept = 0, lastEnd = -Infinity;
    for (const [s, e] of intervals) {
        if (s >= lastEnd) {
            kept++;
            lastEnd = e;
        }
    }
    return intervals.length - kept;
}

console.log(minRemovals([[1, 2], [2, 3], [3, 4], [1, 3]]));  // 1
console.log(minRemovals([[1, 2], [1, 2], [1, 2]]));  // 2

// Time Complexity: O(N log N) - sorting dominates
// Space Complexity: O(1) - sorting in place
```

```python
# Approach: Keep as many as possible
def min_removals(intervals):
    intervals.sort(key=lambda x: x[1])
    kept, last_end = 0, float("-inf")
    for s, e in intervals:
        if s >= last_end:
            kept += 1
            last_end = e
    return len(intervals) - kept

print(min_removals([[1, 2], [2, 3], [3, 4], [1, 3]]))  # 1
print(min_removals([[1, 2], [1, 2], [1, 2]]))  # 2

# Time Complexity: O(N log N) - sorting dominates
# Space Complexity: O(1) - sorting in place
```

> **Interactive animation:** `code 43-q4`

4. Minimum number of platforms required for a railway (Core)

Given arrival and departure times, return how many platforms the station needs so that no train waits. A train that arrives when another one leaves still needs its own platform.

```text
arrivals [900, 940, 950, 1100, 1500, 1800], departures [910, 1200, 1120, 1130, 1900, 2000] -> 3
```

<a id="17-intervals-scheduling-q4-count-overlaps-for-each-train"></a>

#### 1. Count overlaps for each train **T(N^2), S(1)**

For each arrival, count the trains in the station at that moment.

```javascript
// Approach: Count overlaps for each train
function minPlatforms(arrivals, departures) {
    let best = 0;
    for (const time of arrivals) {
        let inside = 0;
        for (let j = 0; j < arrivals.length; j++) {
            if (arrivals[j] <= time && departures[j] >= time) inside++;
        }
        best = Math.max(best, inside);
    }
    return best;
}

console.log(minPlatforms([900, 940, 950, 1100, 1500, 1800], [910, 1200, 1120, 1130, 1900, 2000]));  // 3

// Time Complexity: O(N^2) - every pair of trains
// Space Complexity: O(1) - two counters
```

```python
# Approach: Count overlaps for each train
def min_platforms(arrivals, departures):
    best = 0
    for time in arrivals:
        inside = 0
        for j in range(len(arrivals)):
            if arrivals[j] <= time and departures[j] >= time:
                inside += 1
        best = max(best, inside)
    return best

print(min_platforms([900, 940, 950, 1100, 1500, 1800], [910, 1200, 1120, 1130, 1900, 2000]))  # 3

# Time Complexity: O(N^2) - every pair of trains
# Space Complexity: O(1) - two counters
```

<a id="17-intervals-scheduling-q4-sweep-over-sorted-times"></a>

#### 2. Sweep over sorted times **T(N log N), S(1)**

Which train leaves does not matter, only that **some** train leaves. So sort arrivals and departures separately and walk through time: an arrival adds one, a departure removes one. The largest count is the answer.

```javascript
// Approach: Sweep over sorted times
function minPlatforms(arrivals, departures) {
    arrivals.sort((a, b) => a - b);
    departures.sort((a, b) => a - b);
    let i = 0, j = 0, now = 0, best = 0;
    while (i < arrivals.length) {
        if (arrivals[i] <= departures[j]) {
            now++;
            i++;
            best = Math.max(best, now);
        } else {
            now--;
            j++;
        }
    }
    return best;
}

console.log(minPlatforms([900, 940, 950, 1100, 1500, 1800], [910, 1200, 1120, 1130, 1900, 2000]));  // 3

// Time Complexity: O(N log N) - sorting dominates
// Space Complexity: O(1) - sorting in place
```

```python
# Approach: Sweep over sorted times
def min_platforms(arrivals, departures):
    arrivals.sort()
    departures.sort()
    i = j = now = best = 0
    while i < len(arrivals):
        if arrivals[i] <= departures[j]:
            now += 1
            i += 1
            best = max(best, now)
        else:
            now -= 1
            j += 1
    return best

print(min_platforms([900, 940, 950, 1100, 1500, 1800], [910, 1200, 1120, 1130, 1900, 2000]))  # 3

# Time Complexity: O(N log N) - sorting dominates
# Space Complexity: O(1) - sorting in place
```

> **Interactive animation:** `code 43-q7`

5. Job sequencing Problem (Core)

Each job takes one day, has a deadline and a profit that you get only if it is done in time. Return the number of jobs done and the largest profit.

```text
[deadline, profit]: [4,20], [1,10], [1,40], [1,30] -> [2, 60]
```

<a id="17-intervals-scheduling-q5-most-profit-first-latest-free-day"></a>

#### 1. Most profit first, latest free day **T(N log N + N * D), S(D)**

Take the jobs with the highest profit first. Put each one on the **latest** free day before its deadline: early days stay free for jobs that are more urgent.

```javascript
// Approach: Most profit first, latest free day
function jobSequencing(jobs) {
    jobs.sort((a, b) => b[1] - a[1]);
    const lastDay = Math.max(...jobs.map((j) => j[0]));
    const busy = Array(lastDay + 1).fill(false);
    let count = 0, profit = 0;
    for (const [deadline, gain] of jobs) {
        for (let day = deadline; day >= 1; day--) {
            if (busy[day]) continue;
            busy[day] = true;
            count++;
            profit += gain;
            break;
        }
    }
    return [count, profit];
}

console.log(jobSequencing([[4, 20], [1, 10], [1, 40], [1, 30]]));  // [ 2, 60 ]
console.log(jobSequencing([[2, 100], [1, 19], [2, 27], [1, 25], [3, 15]]));  // [ 3, 142 ]

// Time Complexity: O(N log N + N * D) - sorting, then a search for a free day; d is the largest deadline
// Space Complexity: O(D) - one flag per day
```

```python
# Approach: Most profit first, latest free day
def job_sequencing(jobs):
    jobs.sort(key=lambda j: -j[1])
    last_day = max(j[0] for j in jobs)
    busy = [False] * (last_day + 1)
    count = profit = 0
    for deadline, gain in jobs:
        for day in range(deadline, 0, -1):
            if busy[day]:
                continue
            busy[day] = True
            count += 1
            profit += gain
            break
    return [count, profit]

print(job_sequencing([[4, 20], [1, 10], [1, 40], [1, 30]]))  # [2, 60]
print(job_sequencing([[2, 100], [1, 19], [2, 27], [1, 25], [3, 15]]))  # [3, 142]

# Time Complexity: O(N log N + N * D) - sorting, then a search for a free day; d is the largest deadline
# Space Complexity: O(D) - one flag per day
```

> **Interview**
>
> The search for a free day can be made almost constant with a disjoint set, where `find(day)` returns the latest free day. You meet that structure in the graph unit.

> **Interactive animation:** `code 43-q2`

<a id="unit-9"></a>

## Unit 9 — Heaps

Always know the best item, while the data keeps changing.

---

<a id="18-heap-priority-queue"></a>

## 18. Heap / Priority Queue

### Theory

A heap always knows its smallest (or largest) item. It does not keep everything sorted, only as much order as that one question needs, and this makes it fast.

- **Look at the top** `O(1)` <!-- great -->
- **Insert** `O(log N)` <!-- great -->
- **Remove the top** `O(log N)` <!-- great -->
- **Build from N items** `O(N)` <!-- good -->

<a id="18-heap-priority-queue-how-a-heap-works"></a>

#### How a heap works

1. **Shape**: a complete binary tree. All levels are full, the last one from the left.
2. **Order**: in a min heap every parent is not larger than its children. In a max heap it is not smaller. Brothers have no order.
3. **Stored in an array**: because the shape has no gaps, no links are needed. Children of `i` are at `2i + 1` and `2i + 2`, the parent at `floor((i - 1) / 2)`.
4. **Insert**: put the item at the end and let it move **up** while it is better than its parent.
5. **Remove the top**: put the **last** item at the top and let it move **down**, always to the better child.
6. **Leaves** begin at index `floor(n / 2)`. They are heaps already, so building a heap starts just before them.

```text
          2                 index  0  1  2  3  4
        /   \               array  2  5  3  9  6
       5     3
      / \                   children of index 1 (value 5): index 3 and 4
     9   6
```

```javascript
function family(i) {
    return { parent: Math.floor((i - 1) / 2), left: 2 * i + 1, right: 2 * i + 2 };
}

const f = family(4);
console.log([f.parent, f.left, f.right]);  // [ 1, 9, 10 ]
```

```python
def family(i):
    return {"parent": (i - 1) // 2, "left": 2 * i + 1, "right": 2 * i + 2}

f = family(4)
print([f["parent"], f["left"], f["right"]])  # [1, 9, 10]
```

> **Interactive animation:** `code 61-c1`

<a id="18-heap-priority-queue-top-k-and-median"></a>

#### Top k and median

1. **Top k**: a heap with only `k` items. For the largest, use a **min** heap, so that the weakest is on top.
2. **Median**: two heaps, one for each half.

<a id="18-heap-priority-queue-which-heap"></a>

#### Which heap?

1. "The k **largest**" needs a **min** heap of size `k`.
2. "The k **smallest**" needs a **max** heap of size `k`.
3. The top must be the item that you want to throw out next.

```javascript
class Heap {
    constructor(less) { this.less = less; this.a = []; }
    get size() { return this.a.length; }
    peek() { return this.a[0]; }
    push(x) {
        const a = this.a;
        let i = a.push(x) - 1;
        for (let p = (i - 1) >> 1; i > 0 && this.less(a[i], a[p]); i = p, p = (i - 1) >> 1) [a[i], a[p]] = [a[p], a[i]];
    }
    pop() {
        const a = this.a, top = a[0], last = a.pop();
        if (a.length) {
            a[0] = last;
            for (let i = 0; ; ) {
                let c = 2 * i + 1;
                if (c + 1 < a.length && this.less(a[c + 1], a[c])) c++;
                if (c >= a.length || !this.less(a[c], a[i])) break;
                [a[i], a[c]] = [a[c], a[i]];
                i = c;
            }
        }
        return top;
    }
}

function topK(nums, k) {
    const heap = new Heap((a, b) => a < b);
    for (const x of nums) {
        heap.push(x);
        if (heap.size > k) heap.pop();
    }
    const out = [];
    while (heap.size) out.push(heap.pop());
    return out;
}

console.log(topK([4, 9, 1, 7, 5], 2));  // [ 7, 9 ]
```

```python
import heapq

def top_k(nums, k):
    heap = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)
    out = []
    while heap:
        out.append(heapq.heappop(heap))
    return out

print(top_k([4, 9, 1, 7, 5], 2))  # [7, 9]
```

> **Interactive animation:** `code 62-c1`

> **Analogy** ⛰️
>
> **Picture it — a hospital waiting room**
>
> The most urgent patient is always called next. The others are not in a perfect order, and nobody cares. A new urgent patient moves ahead of less urgent ones, step by step.

> **Tip**
>
> In an interview you may usually use a ready heap: `heapq` in Python. JavaScript has none, so practise writing a short one.

> **Warning**
>
> A heap is not a sorted array. You cannot search in it with binary search, and only the first item has a guaranteed place.

> **Key idea**
>
> Complete tree in an array. New items move up from the end, replacements move down from the top.

### Questions

1. Heapify Algorithm (Core)

`nums` is a valid min heap. Change the value at `index` to `value` and restore the heap.

```text
[1, 4, 5, 5, 7, 6], index 5, value 2 -> [1, 4, 2, 5, 7, 5]
```

<a id="18-heap-priority-queue-q1-move-up-or-down"></a>

#### 1. Move up or down **T(log N), S(1)**

If the value got smaller, only the parent can be a problem: move up. If it got larger, only the children can be: move down, always swapping with the **smaller** child.

```javascript
// Approach: Move up or down
function changeValue(nums, index, value) {
    const smaller = value < nums[index];
    nums[index] = value;
    let i = index;
    if (smaller) {
        while (i > 0) {
            const parent = (i - 1) >> 1;
            if (nums[parent] <= nums[i]) break;
            [nums[parent], nums[i]] = [nums[i], nums[parent]];
            i = parent;
        }
    } else {
        while (2 * i + 1 < nums.length) {
            let child = 2 * i + 1;
            if (child + 1 < nums.length && nums[child + 1] < nums[child]) child++;
            if (nums[i] <= nums[child]) break;
            [nums[child], nums[i]] = [nums[i], nums[child]];
            i = child;
        }
    }
    return nums;
}

console.log(changeValue([1, 4, 5, 5, 7, 6], 5, 2));  // [ 1, 4, 2, 5, 7, 5 ]
console.log(changeValue([1, 2, 3, 4], 0, 9));  // [ 2, 4, 3, 9 ]

// Time Complexity: O(log N) - at most one path in the tree
// Space Complexity: O(1) - in place
```

```python
# Approach: Move up or down
def change_value(nums, index, value):
    smaller = value < nums[index]
    nums[index] = value
    i = index
    if smaller:
        while i > 0:
            parent = (i - 1) >> 1
            if nums[parent] <= nums[i]:
                break
            nums[parent], nums[i] = nums[i], nums[parent]
            i = parent
    else:
        while 2 * i + 1 < len(nums):
            child = 2 * i + 1
            if child + 1 < len(nums) and nums[child + 1] < nums[child]:
                child += 1
            if nums[i] <= nums[child]:
                break
            nums[child], nums[i] = nums[i], nums[child]
            i = child
    return nums

print(change_value([1, 4, 5, 5, 7, 6], 5, 2))  # [1, 4, 2, 5, 7, 5]
print(change_value([1, 2, 3, 4], 0, 9))  # [2, 4, 3, 9]

# Time Complexity: O(log N) - at most one path in the tree
# Space Complexity: O(1) - in place
```

> **Interactive animation:** `code 61-q1`

2. Build heap from a given Array (Core)

Turn an array into a min heap, in place.

```text
[6, 5, 2, 7, 1, 7] -> [1, 5, 2, 7, 6, 7]
```

<a id="18-heap-priority-queue-q2-move-down-from-the-last-parent"></a>

#### 1. Move down from the last parent **T(N), S(1)**

Leaves are heaps already. Go from the last parent back to the root and let each node move down. When you treat a node, both subtrees are finished heaps. Inserting one by one would cost `O(N log N)`; this way half of the nodes do not move at all.

```javascript
// Approach: Move down from the last parent
function buildMinHeap(nums) {
    const n = nums.length;
    for (let start = Math.floor(n / 2) - 1; start >= 0; start--) {
        let i = start;
        while (2 * i + 1 < n) {
            let child = 2 * i + 1;
            if (child + 1 < n && nums[child + 1] < nums[child]) child++;
            if (nums[i] <= nums[child]) break;
            [nums[i], nums[child]] = [nums[child], nums[i]];
            i = child;
        }
    }
    return nums;
}

console.log(buildMinHeap([6, 5, 2, 7, 1, 7]));  // [ 1, 5, 2, 7, 6, 7 ]

// Time Complexity: O(N) - most nodes are near the bottom and move only a little
// Space Complexity: O(1) - in place
```

```python
# Approach: Move down from the last parent
def build_min_heap(nums):
    n = len(nums)
    for start in range(n // 2 - 1, -1, -1):
        i = start
        while 2 * i + 1 < n:
            child = 2 * i + 1
            if child + 1 < n and nums[child + 1] < nums[child]:
                child += 1
            if nums[i] <= nums[child]:
                break
            nums[i], nums[child] = nums[child], nums[i]
            i = child
    return nums

print(build_min_heap([6, 5, 2, 7, 1, 7]))  # [1, 5, 2, 7, 6, 7]

# Time Complexity: O(N) - most nodes are near the bottom and move only a little
# Space Complexity: O(1) - in place
```

> **Interactive animation:** `code 61-q2`

3. Implement Min Heap (Core)

Build a min heap with `push`, `pop` (remove and return the smallest), `peek` and `size`.

```text
push 5, 2, 8, 1: pop -> 1, 2, 5
```

<a id="18-heap-priority-queue-q3-up-after-push-down-after-pop"></a>

#### 1. Up after push, down after pop **T(log N), S(N)**

Both operations use one path of the tree. Keep the two movements as separate helper functions; every other heap function is built from them.

```javascript
// Approach: Up after push, down after pop
class MinHeap {
    constructor() { this.items = []; }
    get size() { return this.items.length; }
    peek() { return this.items[0]; }
    push(x) {
        this.items.push(x);
        this.up(this.items.length - 1);
    }
    pop() {
        const top = this.items[0], last = this.items.pop();
        if (this.items.length > 0) {
            this.items[0] = last;
            this.down(0);
        }
        return top;
    }
    up(i) {
        const a = this.items;
        while (i > 0) {
            const parent = (i - 1) >> 1;
            if (a[parent] <= a[i]) return;
            [a[parent], a[i]] = [a[i], a[parent]];
            i = parent;
        }
    }
    down(i) {
        const a = this.items;
        while (2 * i + 1 < a.length) {
            let child = 2 * i + 1;
            if (child + 1 < a.length && a[child + 1] < a[child]) child++;
            if (a[i] <= a[child]) return;
            [a[i], a[child]] = [a[child], a[i]];
            i = child;
        }
    }
}

const heap = new MinHeap();
for (const x of [5, 2, 8, 1]) heap.push(x);
console.log([heap.pop(), heap.pop(), heap.peek(), heap.size]);  // [ 1, 2, 5, 2 ]

// Time Complexity: O(log N) - per push and pop
// Space Complexity: O(N) - the array
```

```python
# Approach: Up after push, down after pop
class MinHeap:
    def __init__(self):
        self.items = []

    def size(self):
        return len(self.items)

    def peek(self):
        return self.items[0]

    def push(self, x):
        self.items.append(x)
        self.up(len(self.items) - 1)

    def pop(self):
        top, last = self.items[0], self.items.pop()
        if self.items:
            self.items[0] = last
            self.down(0)
        return top

    def up(self, i):
        a = self.items
        while i > 0:
            parent = (i - 1) >> 1
            if a[parent] <= a[i]:
                return
            a[parent], a[i] = a[i], a[parent]
            i = parent

    def down(self, i):
        a = self.items
        while 2 * i + 1 < len(a):
            child = 2 * i + 1
            if child + 1 < len(a) and a[child + 1] < a[child]:
                child += 1
            if a[i] <= a[child]:
                return
            a[i], a[child] = a[child], a[i]
            i = child

heap = MinHeap()
for x in [5, 2, 8, 1]:
    heap.push(x)
print([heap.pop(), heap.pop(), heap.peek(), heap.size()])  # [1, 2, 5, 2]

# Time Complexity: O(log N) - per push and pop
# Space Complexity: O(N) - the array
```

> **Interactive animation:** `code 61-q3`

4. K-th Largest element in an array (Pro)

Return the `k`-th largest item, without sorting the whole array.

```text
[3, 2, 1, 5, 6, 4], k = 2 -> 5
```

<a id="18-heap-priority-queue-q4-min-heap-with-k-items"></a>

#### 1. Min heap with k items **T(N log K), S(K)**

Keep only the `k` largest items seen so far, in a **min** heap. The smallest of them is on top: it is the first to leave when something larger arrives. At the end, the top is the `k`-th largest.

```javascript
// Approach: Min heap with k items
class Heap {
    constructor(less) { this.less = less; this.a = []; }
    get size() { return this.a.length; }
    peek() { return this.a[0]; }
    push(x) {
        const a = this.a;
        let i = a.push(x) - 1;
        for (let p = (i - 1) >> 1; i > 0 && this.less(a[i], a[p]); i = p, p = (i - 1) >> 1) [a[i], a[p]] = [a[p], a[i]];
    }
    pop() {
        const a = this.a, top = a[0], last = a.pop();
        if (a.length) {
            a[0] = last;
            for (let i = 0; ; ) {
                let c = 2 * i + 1;
                if (c + 1 < a.length && this.less(a[c + 1], a[c])) c++;
                if (c >= a.length || !this.less(a[c], a[i])) break;
                [a[i], a[c]] = [a[c], a[i]];
                i = c;
            }
        }
        return top;
    }
}

function kthLargest(nums, k) {
    const heap = new Heap((a, b) => a < b);
    for (const x of nums) {
        heap.push(x);
        if (heap.size > k) heap.pop();
    }
    return heap.peek();
}

console.log(kthLargest([3, 2, 1, 5, 6, 4], 2));  // 5
console.log(kthLargest([7, 7, 1], 2));  // 7

// Time Complexity: O(N log K) - every item enters the heap once
// Space Complexity: O(K) - the heap
```

```python
# Approach: Min heap with k items
import heapq

def kth_largest(nums, k):
    heap = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]

print(kth_largest([3, 2, 1, 5, 6, 4], 2))  # 5
print(kth_largest([7, 7, 1], 2))  # 7

# Time Complexity: O(N log K) - every item enters the heap once
# Space Complexity: O(K) - the heap
```

<a id="18-heap-priority-queue-q4-quickselect"></a>

#### 2. Quickselect **T(N), S(1)**

One partition step of quick sort puts the pivot in its final place. If that is index `k - 1` of the falling order, you are finished. Otherwise only **one** side can contain the answer, so continue there. The work is `N + N/2 + N/4 + ...`, which is linear.

```javascript
// Approach: Quickselect
function kthLargest(nums, k) {
    let low = 0, high = nums.length - 1;
    while (true) {
        const pivot = nums[high];
        let border = low;
        for (let j = low; j < high; j++) {
            if (nums[j] > pivot) {
                [nums[j], nums[border]] = [nums[border], nums[j]];
                border++;
            }
        }
        [nums[border], nums[high]] = [nums[high], nums[border]];
        if (border === k - 1) return nums[border];
        if (border < k - 1) low = border + 1;
        else high = border - 1;
    }
}

console.log(kthLargest([3, 2, 1, 5, 6, 4], 2));  // 5
console.log(kthLargest([7, 7, 1], 2));  // 7

// Time Complexity: O(N) - on average; O(N^2) in the worst case
// Space Complexity: O(1) - in place
```

```python
# Approach: Quickselect
def kth_largest(nums, k):
    low, high = 0, len(nums) - 1
    while True:
        pivot = nums[high]
        border = low
        for j in range(low, high):
            if nums[j] > pivot:
                nums[j], nums[border] = nums[border], nums[j]
                border += 1
        nums[border], nums[high] = nums[high], nums[border]
        if border == k - 1:
            return nums[border]
        if border < k - 1:
            low = border + 1
        else:
            high = border - 1

print(kth_largest([3, 2, 1, 5, 6, 4], 2))  # 5
print(kth_largest([7, 7, 1], 2))  # 7

# Time Complexity: O(N) - on average; O(N^2) in the worst case
# Space Complexity: O(1) - in place
```

> **Interactive animation:** `code 61-q8`

5. Find Median from Data Stream (Pro)

Numbers arrive one by one. Return the median of all numbers so far at any time.

```text
add 1, add 2 -> 1.5, add 3 -> 2
```

<a id="18-heap-priority-queue-q5-two-heaps"></a>

#### 1. Two heaps **T(log N), S(N)**

Divide the numbers into a smaller half in a **max** heap and a larger half in a **min** heap. The median is at the two tops. Push every number through both heaps, so that it lands on the right side, and let the lower half be equal in size or one larger.

```javascript
// Approach: Two heaps
class Heap {
    constructor(less) { this.less = less; this.a = []; }
    get size() { return this.a.length; }
    peek() { return this.a[0]; }
    push(x) {
        const a = this.a;
        let i = a.push(x) - 1;
        for (let p = (i - 1) >> 1; i > 0 && this.less(a[i], a[p]); i = p, p = (i - 1) >> 1) [a[i], a[p]] = [a[p], a[i]];
    }
    pop() {
        const a = this.a, top = a[0], last = a.pop();
        if (a.length) {
            a[0] = last;
            for (let i = 0; ; ) {
                let c = 2 * i + 1;
                if (c + 1 < a.length && this.less(a[c + 1], a[c])) c++;
                if (c >= a.length || !this.less(a[c], a[i])) break;
                [a[i], a[c]] = [a[c], a[i]];
                i = c;
            }
        }
        return top;
    }
}

class MedianFinder {
    constructor() {
        this.low = new Heap((a, b) => a > b);
        this.high = new Heap((a, b) => a < b);
    }
    addNum(x) {
        this.low.push(x);
        this.high.push(this.low.pop());
        if (this.high.size > this.low.size) this.low.push(this.high.pop());
    }
    findMedian() {
        if (this.low.size > this.high.size) return this.low.peek();
        return (this.low.peek() + this.high.peek()) / 2;
    }
}

const m = new MedianFinder();
m.addNum(1);
m.addNum(2);
const first = m.findMedian();
m.addNum(3);
console.log([first, m.findMedian()]);  // [ 1.5, 2 ]

// Time Complexity: O(log N) - per number; the median itself takes constant time
// Space Complexity: O(N) - both heaps
```

```python
# Approach: Two heaps
import heapq

class MedianFinder:
    def __init__(self):
        self.low = []    # max heap, stored as negative numbers
        self.high = []   # min heap

    def add_num(self, x):
        heapq.heappush(self.low, -x)
        heapq.heappush(self.high, -heapq.heappop(self.low))
        if len(self.high) > len(self.low):
            heapq.heappush(self.low, -heapq.heappop(self.high))

    def find_median(self):
        if len(self.low) > len(self.high):
            return -self.low[0]
        return (-self.low[0] + self.high[0]) / 2

m = MedianFinder()
m.add_num(1)
m.add_num(2)
first = m.find_median()
m.add_num(3)
print([first, m.find_median()])  # [1.5, 2]

# Time Complexity: O(log N) - per number; the median itself takes constant time
# Space Complexity: O(N) - both heaps
```

> **Interactive animation:** `code 62-q10`

<a id="unit-10"></a>

## Unit 10 — Binary Trees

Go through the tree row by row, or ask the children and combine their answers.

---

<a id="19-bfs"></a>

## 19. BFS

### Theory

A tree is a structure of nodes where each node has children. In a binary tree there are at most two: left and right. Nearly every tree problem is a traversal with a small extra.

- **Visit all nodes** `O(N)` <!-- good -->
- **Memory, recursion** `O(height)` <!-- ok -->
- **Memory, level order** `O(width)` <!-- ok -->

<a id="19-bfs-words-and-orders"></a>

#### Words and orders

1. **Root**: the top node. **Leaf**: a node without children. **Height**: the longest way from the root down to a leaf.
2. **Full**: every node has 0 or 2 children. **Complete**: all levels are filled, the last one from the left. **Perfect**: all levels are full.
3. **Balanced**: the heights of left and right differ by at most 1 at every node, so the height is `O(log N)`.
4. **Degenerate**: every node has one child. Such a tree is a linked list, and its height is `N`.
5. **Traversal order** says when the node itself is visited: before (pre), between (in) or after (post) its subtrees. Level order goes row by row.

```text
            1
          /   \
         2     3
        / \     \
       4   5     6

preorder    1 2 4 5 3 6      root, left, right
inorder     4 2 5 1 3 6      left, root, right
postorder   4 5 2 6 3 1      left, right, root
level       1 2 3 4 5 6      row by row
```

<a id="19-bfs-row-by-row"></a>

#### Row by row

1. **Queue**: take the node at the front, and add its children at the back.
2. **One row at a time**: the length of the queue at the start of a round is the number of nodes in this row.

<a id="19-bfs-coordinates-and-distances"></a>

#### Coordinates and distances

1. **Coordinates**: the root is at column 0. Left is `column - 1`, right is `column + 1`, and each level adds one row.
2. **Views**: for each column (top, bottom) or each row (left, right), only the first or the last node counts.
3. **Distances**: a node must know its parent. Store the parents in a map, then do a breadth first search in three directions.

```text
column   -2  -1   0   1   2

row 0             1
row 1         2       3
row 2     4       5       6         top view: 4 2 1 3 6
```

```javascript
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function columns(root) {
    const out = [];
    let queue = [[root, 0]];
    while (queue.length) {
        const next = [];
        for (const [node, col] of queue) {
            out.push([node.val, col]);
            if (node.left) next.push([node.left, col - 1]);
            if (node.right) next.push([node.right, col + 1]);
        }
        queue = next;
    }
    return out;
}

console.log(columns(toTree([1, 2, 3, 4])));  // [ [ 1, 0 ], [ 2, -1 ], [ 3, 1 ], [ 4, -2 ] ]
```

```python
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def columns(root):
    out = []
    queue = [[root, 0]]
    while queue:
        following = []
        for node, col in queue:
            out.append([node.val, col])
            if node.left:
                following.append([node.left, col - 1])
            if node.right:
                following.append([node.right, col + 1])
        queue = following
    return out

print(columns(to_tree([1, 2, 3, 4])))  # [[1, 0], [2, -1], [3, 1], [4, -2]]
```

> **Interactive animation:** `code 55-c1`

> **Analogy** 🌳
>
> **Picture it — photos of a building**
>
> The top view is a photo from a helicopter: for each column you see only the highest part. The right view is a photo from the street on the right: for each floor you see only the outermost window.

> **Tip**
>
> For views use level order. A depth first search can reach a lower node of a column first, and then the top view is wrong.

> **Key idea**
>
> Give the nodes coordinates, or give them a parent. Then it is a simple search.

### Questions

1. Level Order Traversal (Core)

Return the values row by row, each row as its own list.

```text
tree [1, 2, 3, 4, 5] -> [[1], [2, 3], [4, 5]]
```

<a id="19-bfs-q1-queue-one-row-at-a-time"></a>

#### 1. Queue, one row at a time **T(N), S(N)**

A queue gives back the nodes in the order in which they were found. At the start of a round it holds exactly one row. So take all of them, and collect their children as the next row.

```javascript
// Approach: Queue, one row at a time
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function levelOrder(root) {
    const rows = [];
    let queue = root ? [root] : [];
    while (queue.length) {
        const row = [], next = [];
        for (const node of queue) {
            row.push(node.val);
            if (node.left) next.push(node.left);
            if (node.right) next.push(node.right);
        }
        rows.push(row);
        queue = next;
    }
    return rows;
}

console.log(levelOrder(toTree([1, 2, 3, 4, 5])));  // [ [ 1 ], [ 2, 3 ], [ 4, 5 ] ]

// Time Complexity: O(N) - every node enters and leaves the queue once
// Space Complexity: O(N) - the widest row
```

```python
# Approach: Queue, one row at a time
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def level_order(root):
    rows = []
    queue = [root] if root else []
    while queue:
        row, following = [], []
        for node in queue:
            row.append(node.val)
            if node.left:
                following.append(node.left)
            if node.right:
                following.append(node.right)
        rows.append(row)
        queue = following
    return rows

print(level_order(to_tree([1, 2, 3, 4, 5])))  # [[1], [2, 3], [4, 5]]

# Time Complexity: O(N) - every node enters and leaves the queue once
# Space Complexity: O(N) - the widest row
```

> **Interactive animation:** `code 53-q4`

2. Maximum Width of BT (Pro)

The width of a row is the distance from its first to its last node, counting the empty places between them. Return the largest width.

```text
tree [1, 3, 2, 5, null, null, 9] -> 4   (5, empty, empty, 9)
```

<a id="19-bfs-q2-number-the-places"></a>

#### 1. Number the places **T(N), S(N)**

Give each node the index that it would have in a complete tree: children of `i` are `2i` and `2i + 1`. The width of a row is `last - first + 1`. Start each row again at index 0 by subtracting the first index, or the numbers explode in a deep tree.

```javascript
// Approach: Number the places
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function maxWidth(root) {
    let best = 0;
    let queue = root ? [[root, 0]] : [];
    while (queue.length) {
        const first = queue[0][1], last = queue[queue.length - 1][1];
        best = Math.max(best, last - first + 1);
        const next = [];
        for (const [node, i] of queue) {
            const place = i - first;
            if (node.left) next.push([node.left, 2 * place]);
            if (node.right) next.push([node.right, 2 * place + 1]);
        }
        queue = next;
    }
    return best;
}

console.log(maxWidth(toTree([1, 3, 2, 5, null, null, 9])));  // 4
console.log(maxWidth(toTree([1, 2])));  // 1

// Time Complexity: O(N) - every node is visited once
// Space Complexity: O(N) - the widest row
```

```python
# Approach: Number the places
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def max_width(root):
    best = 0
    queue = [(root, 0)] if root else []
    while queue:
        first, last = queue[0][1], queue[-1][1]
        best = max(best, last - first + 1)
        following = []
        for node, i in queue:
            place = i - first
            if node.left:
                following.append((node.left, 2 * place))
            if node.right:
                following.append((node.right, 2 * place + 1))
        queue = following
    return best

print(max_width(to_tree([1, 3, 2, 5, None, None, 9])))  # 4
print(max_width(to_tree([1, 2])))  # 1

# Time Complexity: O(N) - every node is visited once
# Space Complexity: O(N) - the widest row
```

> **Interactive animation:** `code 55-q9`

3. Right/Left View of BT (Core)

Return the last node of every row (right view). For the left view, take the first.

```text
tree [1, 2, 3, null, 5, null, 4] -> right [1, 3, 4], left [1, 2, 5]
```

<a id="19-bfs-q3-first-visit-of-each-row"></a>

#### 1. First visit of each row **T(N), S(H)**

Visit the wanted side first. The first node that reaches a new row is the one you see from that side. The length of the answer tells you which rows are already done.

```javascript
// Approach: First visit of each row
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function sideView(root, fromRight) {
    const out = [];
    const visit = (node, row) => {
        if (!node) return;
        if (row === out.length) out.push(node.val);
        visit(fromRight ? node.right : node.left, row + 1);
        visit(fromRight ? node.left : node.right, row + 1);
    };
    visit(root, 0);
    return out;
}

console.log(sideView(toTree([1, 2, 3, null, 5, null, 4]), true));  // [ 1, 3, 4 ]
console.log(sideView(toTree([1, 2, 3, null, 5, null, 4]), false));  // [ 1, 2, 5 ]

// Time Complexity: O(N) - every node is visited once
// Space Complexity: O(H) - the call depth
```

```python
# Approach: First visit of each row
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def side_view(root, from_right):
    out = []

    def visit(node, row):
        if not node:
            return
        if row == len(out):
            out.append(node.val)
        visit(node.right if from_right else node.left, row + 1)
        visit(node.left if from_right else node.right, row + 1)

    visit(root, 0)
    return out

print(side_view(to_tree([1, 2, 3, None, 5, None, 4]), True))  # [1, 3, 4]
print(side_view(to_tree([1, 2, 3, None, 5, None, 4]), False))  # [1, 2, 5]

# Time Complexity: O(N) - every node is visited once
# Space Complexity: O(H) - the call depth
```

> **Interactive animation:** `code 55-q6`

4. Top View of BT (Core)

Return the first node of every column, seen from above, from left to right.

```text
tree [1, 2, 3, 4, 5, null, 6] -> [4, 2, 1, 3, 6]
```

<a id="19-bfs-q4-first-node-per-column"></a>

#### 1. First node per column **T(N), S(N)**

Level order goes from top to bottom. So the first node that arrives in a column is the one you see from above. Later nodes are ignored.

```javascript
// Approach: First node per column
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function topView(root) {
    const seen = new Map();
    let queue = root ? [[root, 0]] : [];
    while (queue.length) {
        const next = [];
        for (const [node, col] of queue) {
            if (!seen.has(col)) seen.set(col, node.val);
            if (node.left) next.push([node.left, col - 1]);
            if (node.right) next.push([node.right, col + 1]);
        }
        queue = next;
    }
    return [...seen].sort((a, b) => a[0] - b[0]).map((e) => e[1]);
}

console.log(topView(toTree([1, 2, 3, 4, 5, null, 6])));  // [ 4, 2, 1, 3, 6 ]

// Time Complexity: O(N) - plus sorting the columns
// Space Complexity: O(N) - one map entry per column
```

```python
# Approach: First node per column
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def top_view(root):
    seen = {}
    queue = [(root, 0)] if root else []
    while queue:
        following = []
        for node, col in queue:
            if col not in seen:
                seen[col] = node.val
            if node.left:
                following.append((node.left, col - 1))
            if node.right:
                following.append((node.right, col + 1))
        queue = following
    return [seen[col] for col in sorted(seen)]

print(top_view(to_tree([1, 2, 3, 4, 5, None, 6])))  # [4, 2, 1, 3, 6]

# Time Complexity: O(N) - plus sorting the columns
# Space Complexity: O(N) - one map entry per column
```

> **Interactive animation:** `code 55-q4`

5. Print all nodes at a distance of K in BT (Pro)

Return the values of all nodes that are exactly `k` edges away from the node with value `target`, in sorted order.

```text
tree [3, 5, 1, 6, 2, 0, 8], target 5, k = 2 -> [1]      k = 1 -> [2, 3, 6]
```

<a id="19-bfs-q5-parents-then-search-in-rings"></a>

#### 1. Parents, then search in rings **T(N), S(N)**

From the target you may also go **up**, but a node does not know its parent. So first store the parent of every node. Then spread out from the target in three directions, ring by ring, and stop after `k` rings.

```javascript
// Approach: Parents, then search in rings
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function distanceK(root, target, k) {
    const parent = new Map();
    let start = null;
    const link = (node, from) => {
        if (!node) return;
        parent.set(node, from);
        if (node.val === target) start = node;
        link(node.left, node);
        link(node.right, node);
    };
    link(root, null);
    const seen = new Set([start]);
    let ring = [start];
    for (let d = 0; d < k; d++) {
        const next = [];
        for (const node of ring) {
            for (const n of [node.left, node.right, parent.get(node)]) {
                if (n && !seen.has(n)) { seen.add(n); next.push(n); }
            }
        }
        ring = next;
    }
    return ring.map((n) => n.val).sort((a, b) => a - b);
}

console.log(distanceK(toTree([3, 5, 1, 6, 2, 0, 8]), 5, 2));  // [ 1 ]
console.log(distanceK(toTree([3, 5, 1, 6, 2, 0, 8]), 5, 1));  // [ 2, 3, 6 ]

// Time Complexity: O(N) - every node is visited twice
// Space Complexity: O(N) - a parent for each node
```

```python
# Approach: Parents, then search in rings
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def distance_k(root, target, k):
    parent = {}
    start = None

    def link(node, came_from):
        nonlocal start
        if not node:
            return
        parent[node] = came_from
        if node.val == target:
            start = node
        link(node.left, node)
        link(node.right, node)

    link(root, None)
    seen, ring = {start}, [start]
    for _ in range(k):
        following = []
        for node in ring:
            for n in (node.left, node.right, parent[node]):
                if n and n not in seen:
                    seen.add(n)
                    following.append(n)
        ring = following
    return sorted(n.val for n in ring)

print(distance_k(to_tree([3, 5, 1, 6, 2, 0, 8]), 5, 2))  # [1]
print(distance_k(to_tree([3, 5, 1, 6, 2, 0, 8]), 5, 1))  # [2, 3, 6]

# Time Complexity: O(N) - every node is visited twice
# Space Complexity: O(N) - a parent for each node
```

> **Interactive animation:** `code 55-q10`

6. Minimum time taken to burn the BT from a given Node (Pro)

A fire starts at the node with value `target`. Every second it spreads to all neighbours: children and parent. Return the seconds until the whole tree burns.

```text
tree [1, 2, 3, 4, null, 5, 6, null, 7], target 1 -> 3
```

<a id="19-bfs-q6-count-the-rings"></a>

#### 1. Count the rings **T(N), S(N)**

The same search as before, without a limit. The number of rings that contain at least one new node is the burning time.

```javascript
// Approach: Count the rings
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function burnTime(root, target) {
    const parent = new Map();
    let start = null;
    const link = (node, from) => {
        if (!node) return;
        parent.set(node, from);
        if (node.val === target) start = node;
        link(node.left, node);
        link(node.right, node);
    };
    link(root, null);
    const burnt = new Set([start]);
    let ring = [start], seconds = -1;
    while (ring.length) {
        const next = [];
        for (const node of ring) {
            for (const n of [node.left, node.right, parent.get(node)]) {
                if (n && !burnt.has(n)) { burnt.add(n); next.push(n); }
            }
        }
        ring = next;
        seconds++;
    }
    return seconds;
}

console.log(burnTime(toTree([1, 2, 3, 4, null, 5, 6, null, 7]), 1));  // 3
console.log(burnTime(toTree([1, 2, 3, 4]), 4));  // 3

// Time Complexity: O(N) - every node is visited twice
// Space Complexity: O(N) - a parent for each node
```

```python
# Approach: Count the rings
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def burn_time(root, target):
    parent = {}
    start = None

    def link(node, came_from):
        nonlocal start
        if not node:
            return
        parent[node] = came_from
        if node.val == target:
            start = node
        link(node.left, node)
        link(node.right, node)

    link(root, None)
    burnt, ring, seconds = {start}, [start], -1
    while ring:
        following = []
        for node in ring:
            for n in (node.left, node.right, parent[node]):
                if n and n not in burnt:
                    burnt.add(n)
                    following.append(n)
        ring = following
        seconds += 1
    return seconds

print(burn_time(to_tree([1, 2, 3, 4, None, 5, 6, None, 7]), 1))  # 3
print(burn_time(to_tree([1, 2, 3, 4]), 4))  # 3

# Time Complexity: O(N) - every node is visited twice
# Space Complexity: O(N) - a parent for each node
```

> **Interactive animation:** `code 55-q11`

7. Vertical Order Traversal (Pro)

Return the values column by column, from left to right. Inside a column go from top to bottom; nodes in the same row and column are sorted by value.

```text
tree [1, 2, 3, 4, 6, 5, 7] -> [[4], [2], [1, 5, 6], [3], [7]]
```

<a id="19-bfs-q7-sort-by-column-row-value"></a>

#### 1. Sort by column, row, value **T(N log N), S(N)**

Collect a triple `[column, row, value]` for each node. Sorting by these three keys gives exactly the wanted order. Then group equal columns.

```javascript
// Approach: Sort by column, row, value
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function verticalOrder(root) {
    const entries = [];
    const visit = (node, row, col) => {
        if (!node) return;
        entries.push([col, row, node.val]);
        visit(node.left, row + 1, col - 1);
        visit(node.right, row + 1, col + 1);
    };
    visit(root, 0, 0);
    entries.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);
    const out = [];
    let last = null;
    for (const [col, , val] of entries) {
        if (col !== last) out.push([]);
        out[out.length - 1].push(val);
        last = col;
    }
    return out;
}

console.log(verticalOrder(toTree([1, 2, 3, 4, 6, 5, 7])));  // [ [ 4 ], [ 2 ], [ 1, 5, 6 ], [ 3 ], [ 7 ] ]

// Time Complexity: O(N log N) - sorting dominates
// Space Complexity: O(N) - one entry per node
```

```python
# Approach: Sort by column, row, value
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def vertical_order(root):
    entries = []

    def visit(node, row, col):
        if not node:
            return
        entries.append((col, row, node.val))
        visit(node.left, row + 1, col - 1)
        visit(node.right, row + 1, col + 1)

    visit(root, 0, 0)
    entries.sort()
    out, last = [], None
    for col, _, val in entries:
        if col != last:
            out.append([])
        out[-1].append(val)
        last = col
    return out

print(vertical_order(to_tree([1, 2, 3, 4, 6, 5, 7])))  # [[4], [2], [1, 5, 6], [3], [7]]

# Time Complexity: O(N log N) - sorting dominates
# Space Complexity: O(N) - one entry per node
```

> **Interactive animation:** `code 55-q3`

<a id="20-dfs-tree-dp"></a>

## 20. DFS / Tree DP

### Theory

The answer for a node comes from the answers of its two children. This is postorder thinking, and one function solves almost every question here.

1. **What does the function return?** Say it in one sentence, for example "the height of this subtree".
2. **Base case**: the empty tree. Height `0`, sum `0`, "equal" is true.
3. **Combine**: `1 + max(left, right)`, or a check of both.
4. **Two values**: sometimes the best answer passes **through** the node but cannot be extended upwards. Then return the part that can be extended, and update the best answer on the side.
5. **Paths**: carry the way from the root down, and undo on the way back.

```javascript
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function heights(root) {
    const report = [];
    const height = (node) => {
        if (!node) return 0;
        const h = 1 + Math.max(height(node.left), height(node.right));
        report.push([node.val, h]);
        return h;
    };
    height(root);
    return report;
}

console.log(heights(toTree([1, 2, 3, 4])));  // [ [ 4, 1 ], [ 2, 2 ], [ 3, 1 ], [ 1, 3 ] ]
```

```python
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def heights(root):
    report = []

    def height(node):
        if not node:
            return 0
        h = 1 + max(height(node.left), height(node.right))
        report.append([node.val, h])
        return h

    height(root)
    return report

print(heights(to_tree([1, 2, 3, 4])))  # [[4, 1], [2, 2], [3, 1], [1, 3]]
```

> **Interactive animation:** `code 54-c1`

<a id="20-dfs-tree-dp-building-a-tree"></a>

#### Building a tree

1. **Preorder**: the first value is the root.
2. **Inorder**: everything before the root belongs to the left subtree, everything after it to the right one.
3. **Look up** the position of the root in a map. Searching it each time makes the solution quadratic.
4. **Serialisation**: write a mark for missing nodes. Then one traversal is enough to rebuild the tree.

```text
preorder  [3 | 9 | 20 15 7]        root = 3
inorder   [9 | 3 | 15 20 7]        left part = 9, right part = 15 20 7
```

<a id="20-dfs-tree-dp-morris-a-traversal-in-constant-space"></a>

#### Morris: a traversal in constant space

A traversal needs a way back from the left subtree to the node. Recursion stores this way on the call stack. Morris traversal stores it in the tree itself, in links that are empty anyway.

1. **Predecessor**: the rightmost node of the left subtree. It is visited directly before the node, and its `right` link is empty.
2. **First arrival**: set `predecessor.right = node` as a way back (a **thread**), then go left.
3. **Second arrival**: the thread exists already, so the left side is finished. Remove the thread and go right.
4. **No left child**: visit the node and go right. This may be a thread that leads back up.

```text
        1                        1
       / \                      /^ \
      2   3     ->             2 |  3
     / \                      / \|
    4   5                    4   5      5.right leads back to 1
```

```javascript
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function predecessor(node) {
    let p = node.left;
    while (p.right && p.right !== node) p = p.right;
    return p.val;
}

console.log(predecessor(toTree([1, 2, 3, 4, 5])));  // 5
```

```python
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def predecessor(node):
    p = node.left
    while p.right and p.right is not node:
        p = p.right
    return p.val

print(predecessor(to_tree([1, 2, 3, 4, 5])))  # 5
```

> **Interactive animation:** `code 57-c1`

> **Analogy** 🌳
>
> **Picture it — reports in a company**
>
> Each manager asks two employees for their number, adds their own part and reports one number upwards. The boss does not need to know how the employees found theirs.

> **Tip**
>
> If your solution calls `height` for every node separately, it is `O(N^2)`. Calculate the height and the answer in the **same** traversal.

> **Warning**
>
> The path of the diameter or of the maximum sum does not have to pass through the root.

> **Warning**
>
> In the boundary traversal, a leaf must not appear twice: once as part of the left side and once as a leaf.

> **Key idea**
>
> Return what the parent needs. Keep the best answer outside.

### Questions

1. Print root to leaf path in BT (Core)

Return all paths from the root to a leaf.

```text
tree [1, 2, 3, 4, 5] -> [1, 2, 4], [1, 2, 5], [1, 3]
```

<a id="20-dfs-tree-dp-q1-carry-the-path"></a>

#### 1. Carry the path **T(N * H), S(H)**

Add the node to the path, visit the children, and remove the node on the way back. At a leaf, store a copy.

```javascript
// Approach: Carry the path
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function rootToLeaf(root) {
    const out = [], path = [];
    const visit = (node) => {
        if (!node) return;
        path.push(node.val);
        if (!node.left && !node.right) out.push([...path]);
        visit(node.left);
        visit(node.right);
        path.pop();
    };
    visit(root);
    return out;
}

console.log(rootToLeaf(toTree([1, 2, 3, 4, 5])));  // [ [ 1, 2, 4 ], [ 1, 2, 5 ], [ 1, 3 ] ]

// Time Complexity: O(N * H) - copying a path at each leaf
// Space Complexity: O(H) - the path and the call depth
```

```python
# Approach: Carry the path
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def root_to_leaf(root):
    out, path = [], []

    def visit(node):
        if not node:
            return
        path.append(node.val)
        if not node.left and not node.right:
            out.append(path[:])
        visit(node.left)
        visit(node.right)
        path.pop()

    visit(root)
    return out

print(root_to_leaf(to_tree([1, 2, 3, 4, 5])))  # [[1, 2, 4], [1, 2, 5], [1, 3]]

# Time Complexity: O(N * H) - copying a path at each leaf
# Space Complexity: O(H) - the path and the call depth
```

> **Interactive animation:** `code 55-q7`

2. Diameter of Binary Tree (Core)

Return the number of **edges** on the longest path between any two nodes.

```text
tree [1, 2, 3, 4, 5] -> 3   (4 - 2 - 1 - 3)
```

<a id="20-dfs-tree-dp-q2-height-on-the-way-up"></a>

#### 1. Height on the way up **T(N), S(H)**

Every path has a highest node. The longest path with this top is the left height plus the right height. So calculate the heights in postorder and compare this sum with the best at every node.

```javascript
// Approach: Height on the way up
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function diameter(root) {
    let best = 0;
    const height = (node) => {
        if (!node) return 0;
        const left = height(node.left);
        const right = height(node.right);
        best = Math.max(best, left + right);
        return 1 + Math.max(left, right);
    };
    height(root);
    return best;
}

console.log(diameter(toTree([1, 2, 3, 4, 5])));  // 3
console.log(diameter(toTree([1])));  // 0

// Time Complexity: O(N) - every node is visited once
// Space Complexity: O(H) - the call depth
```

```python
# Approach: Height on the way up
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def diameter(root):
    best = 0

    def height(node):
        nonlocal best
        if not node:
            return 0
        left = height(node.left)
        right = height(node.right)
        best = max(best, left + right)
        return 1 + max(left, right)

    height(root)
    return best

print(diameter(to_tree([1, 2, 3, 4, 5])))  # 3
print(diameter(to_tree([1])))  # 0

# Time Complexity: O(N) - every node is visited once
# Space Complexity: O(H) - the call depth
```

> **Interactive animation:** `code 54-q4`

3. Lowest Common Ancestor in BT (Pro)

Return the deepest node that has both `p` and `q` below it. A node counts as below itself.

```text
tree [3, 5, 1, 6, 2, 0, 8], p = 6, q = 2 -> 5      p = 5, q = 2 -> 5
```

<a id="20-dfs-tree-dp-q3-report-what-you-found"></a>

#### 1. Report what you found **T(N), S(H)**

Each call reports `p`, `q`, their meeting point, or nothing. If a node gets something from **both** sides, it is the meeting point. If only one side reports something, pass it on. When you find `p` or `q`, you can stop going down there: if the other one is below, this node is the answer anyway.

```javascript
// Approach: Report what you found
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function lca(root, p, q) {
    if (!root || root.val === p || root.val === q) return root;
    const left = lca(root.left, p, q);
    const right = lca(root.right, p, q);
    if (left && right) return root;
    return left ?? right;
}

console.log(lca(toTree([3, 5, 1, 6, 2, 0, 8]), 6, 2).val);  // 5
console.log(lca(toTree([3, 5, 1, 6, 2, 0, 8]), 5, 2).val);  // 5
console.log(lca(toTree([3, 5, 1, 6, 2, 0, 8]), 6, 8).val);  // 3

// Time Complexity: O(N) - every node is visited at most once
// Space Complexity: O(H) - the call depth
```

```python
# Approach: Report what you found
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def lca(root, p, q):
    if not root or root.val == p or root.val == q:
        return root
    left = lca(root.left, p, q)
    right = lca(root.right, p, q)
    if left and right:
        return root
    return left or right

print(lca(to_tree([3, 5, 1, 6, 2, 0, 8]), 6, 2).val)  # 5
print(lca(to_tree([3, 5, 1, 6, 2, 0, 8]), 5, 2).val)  # 5
print(lca(to_tree([3, 5, 1, 6, 2, 0, 8]), 6, 8).val)  # 3

# Time Complexity: O(N) - every node is visited at most once
# Space Complexity: O(H) - the call depth
```

> **Interactive animation:** `code 55-q8`

4. Boundary Traversal (Core)

Return the outline of the tree against the clock: root, left side, all leaves, right side from the bottom to the top.

```text
tree [1, 2, 3, 4, 5, 6, 7] -> [1, 2, 4, 5, 6, 7, 3]
```

<a id="20-dfs-tree-dp-q4-three-parts"></a>

#### 1. Three parts **T(N), S(H)**

Handle the parts separately. The left side goes down and prefers the left child; the right side prefers the right child and is reversed at the end. Both skip leaves, because the middle part collects every leaf exactly once.

```javascript
// Approach: Three parts
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function boundary(root) {
    if (!root) return [];
    const isLeaf = (n) => !n.left && !n.right;
    const out = isLeaf(root) ? [] : [root.val];
    for (let n = root.left; n; n = n.left ?? n.right) if (!isLeaf(n)) out.push(n.val);
    const leaves = (n) => {
        if (!n) return;
        if (isLeaf(n)) { out.push(n.val); return; }
        leaves(n.left);
        leaves(n.right);
    };
    leaves(root);
    const right = [];
    for (let n = root.right; n; n = n.right ?? n.left) if (!isLeaf(n)) right.push(n.val);
    return out.concat(right.reverse());
}

console.log(boundary(toTree([1, 2, 3, 4, 5, 6, 7])));
// [
//   1, 2, 4, 5,
//   6, 7, 3
// ]
console.log(boundary(toTree([1, null, 2])));  // [ 1, 2 ]

// Time Complexity: O(N) - two walks and one traversal
// Space Complexity: O(H) - the call depth
```

```python
# Approach: Three parts
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def boundary(root):
    if not root:
        return []

    def is_leaf(n):
        return not n.left and not n.right

    out = [] if is_leaf(root) else [root.val]
    n = root.left
    while n:
        if not is_leaf(n):
            out.append(n.val)
        n = n.left or n.right

    def leaves(n):
        if not n:
            return
        if is_leaf(n):
            out.append(n.val)
            return
        leaves(n.left)
        leaves(n.right)

    leaves(root)
    right = []
    n = root.right
    while n:
        if not is_leaf(n):
            right.append(n.val)
        n = n.right or n.left
    return out + right[::-1]

print(boundary(to_tree([1, 2, 3, 4, 5, 6, 7])))  # [1, 2, 4, 5, 6, 7, 3]
print(boundary(to_tree([1, None, 2])))  # [1, 2]

# Time Complexity: O(N) - two walks and one traversal
# Space Complexity: O(H) - the call depth
```

> **Interactive animation:** `code 55-q2`

5. Construct a BT from Preorder and Inorder (Core)

Rebuild the tree from its preorder and inorder lists.

```text
preorder [3, 9, 20, 15, 7], inorder [9, 3, 15, 20, 7] -> tree [3, 9, 20, null, null, 15, 7]
```

<a id="20-dfs-tree-dp-q5-take-roots-from-the-front"></a>

#### 1. Take roots from the front **T(N), S(N)**

Read the preorder list from left to right: each value is the root of the next subtree. The borders in the inorder list say which values belong to it. An empty range means "no node here". Build left before right, because preorder lists the left subtree first.

```javascript
// Approach: Take roots from the front
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function buildTree(preorder, inorder) {
    const at = new Map(inorder.map((v, i) => [v, i]));
    let next = 0;
    const build = (low, high) => {
        if (low > high) return null;
        const root = new TreeNode(preorder[next++]);
        const mid = at.get(root.val);
        root.left = build(low, mid - 1);
        root.right = build(mid + 1, high);
        return root;
    };
    return build(0, inorder.length - 1);
}

const tree = buildTree([3, 9, 20, 15, 7], [9, 3, 15, 20, 7]);
console.log([tree.val, tree.left.val, tree.right.val, tree.right.left.val, tree.right.right.val]);  // [ 3, 9, 20, 15, 7 ]

// Time Complexity: O(N) - one step per node
// Space Complexity: O(N) - the position map
```

```python
# Approach: Take roots from the front
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def build_tree(preorder, inorder):
    at = {v: i for i, v in enumerate(inorder)}
    position = 0

    def build(low, high):
        nonlocal position
        if low > high:
            return None
        root = TreeNode(preorder[position])
        position += 1
        mid = at[root.val]
        root.left = build(low, mid - 1)
        root.right = build(mid + 1, high)
        return root

    return build(0, len(inorder) - 1)

tree = build_tree([3, 9, 20, 15, 7], [9, 3, 15, 20, 7])
print([tree.val, tree.left.val, tree.right.val, tree.right.left.val, tree.right.right.val])  # [3, 9, 20, 15, 7]

# Time Complexity: O(N) - one step per node
# Space Complexity: O(N) - the position map
```

> **Interactive animation:** `code 56-q2`

6. Morris Inorder Traversal (Pro)

Return the inorder traversal without recursion and without a stack.

```text
tree [1, 2, 3, 4, 5] -> [4, 2, 5, 1, 3]
```

<a id="20-dfs-tree-dp-q6-visit-when-the-thread-is-removed"></a>

#### 1. Visit when the thread is removed **T(N), S(1)**

In inorder, the node comes **after** its left subtree. That is the second arrival, when the thread leads back to the node.

```javascript
// Approach: Visit when the thread is removed
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function morrisInorder(root) {
    const out = [];
    let node = root;
    while (node) {
        if (!node.left) {
            out.push(node.val);
            node = node.right;
            continue;
        }
        let pred = node.left;
        while (pred.right && pred.right !== node) pred = pred.right;
        if (!pred.right) {
            pred.right = node;
            node = node.left;
        } else {
            pred.right = null;
            out.push(node.val);
            node = node.right;
        }
    }
    return out;
}

console.log(morrisInorder(toTree([1, 2, 3, 4, 5])));  // [ 4, 2, 5, 1, 3 ]

// Time Complexity: O(N) - every edge is walked a constant number of times
// Space Complexity: O(1) - two references; the output is not counted
```

```python
# Approach: Visit when the thread is removed
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def morris_inorder(root):
    out = []
    node = root
    while node:
        if not node.left:
            out.append(node.val)
            node = node.right
            continue
        pred = node.left
        while pred.right and pred.right is not node:
            pred = pred.right
        if not pred.right:
            pred.right = node
            node = node.left
        else:
            pred.right = None
            out.append(node.val)
            node = node.right
    return out

print(morris_inorder(to_tree([1, 2, 3, 4, 5])))  # [4, 2, 5, 1, 3]

# Time Complexity: O(N) - every edge is walked a constant number of times
# Space Complexity: O(1) - two references; the output is not counted
```

> **Interactive animation:** `code 57-q1`

7. Maximum path sum (Pro)

A path connects any two nodes and uses each node once. Return the largest sum of a path. Values may be negative.

```text
tree [-10, 9, 20, null, null, 15, 7] -> 42   (15 + 20 + 7)
```

<a id="20-dfs-tree-dp-q7-best-arm-on-the-way-up"></a>

#### 1. Best arm on the way up **T(N), S(H)**

Like the diameter, with sums. Each node returns its best **arm**: its value plus the better of its two sides, because a path can go up only on one side. A side with a negative sum is worse than nothing, so use `0` instead.

```javascript
// Approach: Best arm on the way up
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function maxPathSum(root) {
    let best = -Infinity;
    const arm = (node) => {
        if (!node) return 0;
        const left = Math.max(0, arm(node.left));
        const right = Math.max(0, arm(node.right));
        best = Math.max(best, left + node.val + right);
        return node.val + Math.max(left, right);
    };
    arm(root);
    return best;
}

console.log(maxPathSum(toTree([-10, 9, 20, null, null, 15, 7])));  // 42
console.log(maxPathSum(toTree([-3])));  // -3

// Time Complexity: O(N) - every node is visited once
// Space Complexity: O(H) - the call depth
```

```python
# Approach: Best arm on the way up
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def max_path_sum(root):
    best = float("-inf")

    def arm(node):
        nonlocal best
        if not node:
            return 0
        left = max(0, arm(node.left))
        right = max(0, arm(node.right))
        best = max(best, left + node.val + right)
        return node.val + max(left, right)

    arm(root)
    return best

print(max_path_sum(to_tree([-10, 9, 20, None, None, 15, 7])))  # 42
print(max_path_sum(to_tree([-3])))  # -3

# Time Complexity: O(N) - every node is visited once
# Space Complexity: O(H) - the call depth
```

> **Interactive animation:** `code 54-q5`

8. Serialize and De-serialize BT (Pro)

Turn a tree into a text, and the text back into the same tree.

```text
tree [1, 2, 3, null, null, 4] -> "1 2 # # 3 4 # # #"
```

<a id="20-dfs-tree-dp-q8-preorder-with-marks"></a>

#### 1. Preorder with marks **T(N), S(N)**

Write the tree in preorder, with `#` for each missing node. The marks show exactly where a subtree ends, so no second list is needed. To read it back, take the next word: a `#` is an empty tree, anything else is a node followed by its left and right subtree.

```javascript
// Approach: Preorder with marks
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function serialize(node) {
    if (!node) return "#";
    return `${node.val} ${serialize(node.left)} ${serialize(node.right)}`;
}

function deserialize(text) {
    const words = text.split(" ");
    let i = 0;
    const read = () => {
        const word = words[i++];
        if (word === "#") return null;
        const node = new TreeNode(Number(word));
        node.left = read();
        node.right = read();
        return node;
    };
    return read();
}

const text = serialize(toTree([1, 2, 3, null, null, 4]));
console.log(text);  // 1 2 # # 3 4 # # #
console.log(serialize(deserialize(text)) === text);  // true

// Time Complexity: O(N) - every node is written and read once
// Space Complexity: O(N) - the text
```

```python
# Approach: Preorder with marks
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def serialize(node):
    if not node:
        return "#"
    return f"{node.val} {serialize(node.left)} {serialize(node.right)}"

def deserialize(text):
    words = text.split(" ")
    i = 0

    def read():
        nonlocal i
        word = words[i]
        i += 1
        if word == "#":
            return None
        node = TreeNode(int(word))
        node.left = read()
        node.right = read()
        return node

    return read()

text = serialize(to_tree([1, 2, 3, None, None, 4]))
print(text)  # 1 2 # # 3 4 # # #
print(serialize(deserialize(text)) == text)  # True

# Time Complexity: O(N) - every node is written and read once
# Space Complexity: O(N) - the text
```

> **Interactive animation:** `code 56-q4`

<a id="unit-11"></a>

## Unit 11 — Binary Search Trees

Smaller left, larger right: one comparison per level, and a sorted list hidden in the inorder walk.

---

<a id="21-inorder-traversal"></a>

## 21. Inorder Traversal

### Theory

A binary search tree keeps an order: everything on the left is smaller, everything on the right is larger. So every comparison tells you which side you can ignore.

- **Search, balanced** `O(log N)` <!-- great -->
- **Search, degenerate** `O(N)` <!-- bad -->
- **Sorted output** `O(N)` <!-- good -->

<a id="21-inorder-traversal-the-rule-of-a-bst"></a>

#### The rule of a BST

1. **The rule** holds for the whole subtree, not only for the direct children: all values on the left are smaller than the node, all on the right are larger.
2. **Inorder gives the sorted list.** This one fact solves half of the questions about BSTs.
3. **All operations cost the height.** Balanced trees have a height of about `log N`. If you insert sorted values, the tree becomes a list with height `N`.
4. **Self-balancing trees** (AVL, red-black) rotate nodes to keep the height small. The sorted maps in C++ and Java are built this way.

```text
          8
        /   \
       3     10
      / \      \
     1   6      14

search 6:  8 -> left, 3 -> right, 6 found: 3 steps instead of 6
inorder:   1 3 6 8 10 14
```

```javascript
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function pathTo(root, x) {
    const path = [];
    let node = root;
    while (node) {
        path.push(node.val);
        if (node.val === x) break;
        node = x < node.val ? node.left : node.right;
    }
    return path;
}

console.log(pathTo(toTree([8, 3, 10, 1, 6, null, 14]), 6));  // [ 8, 3, 6 ]
```

```python
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def path_to(root, x):
    path = []
    node = root
    while node:
        path.append(node.val)
        if node.val == x:
            break
        node = node.left if x < node.val else node.right
    return path

print(path_to(to_tree([8, 3, 10, 1, 6, None, 14]), 6))  # [8, 3, 6]
```

> **Interactive animation:** `code 58-c1`

<a id="21-inorder-traversal-working-with-the-order"></a>

#### Working with the order

1. **Insert**: walk as in a search. The place where you fall off the tree is the new place.
2. **Delete**: no child or one child is simple. With two children, connect the two subtrees at the neighbour in the sorted order.
3. **Check**: pass a **range** down. Each node must lie in it, and each step makes it smaller.
4. **Order questions** (k-th, next, previous): think of the inorder list.
5. **LCA**: the first node where the two values go different ways.

```javascript
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function ranges(root) {
    const out = [];
    const visit = (node, low, high) => {
        if (!node) return;
        out.push(`${low} < ${node.val} < ${high}`);
        visit(node.left, low, node.val);
        visit(node.right, node.val, high);
    };
    visit(root, 0, 100);
    return out;
}

console.log(ranges(toTree([50, 20, 70])).join("; "));  // 0 < 50 < 100; 0 < 20 < 50; 50 < 70 < 100
```

```python
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def ranges(root):
    out = []

    def visit(node, low, high):
        if not node:
            return
        out.append(f"{low} < {node.val} < {high}")
        visit(node.left, low, node.val)
        visit(node.right, node.val, high)

    visit(root, 0, 100)
    return out

print("; ".join(ranges(to_tree([50, 20, 70]))))  # 0 < 50 < 100; 0 < 20 < 50; 50 < 70 < 100
```

> **Interactive animation:** `code 59-c1`

<a id="21-inorder-traversal-the-tree-as-a-sorted-list"></a>

#### The tree as a sorted list

1. **Two iterators**: one forwards, one backwards. Together they are the two pointers of a sorted array.
2. **Swapped nodes**: in the sorted order, a swap creates one or two places where the order falls.
3. **BST inside a tree**: each subtree reports its size, smallest and largest value to its parent.

> **Analogy** 🧭
>
> **Picture it — signs at a crossroads**
>
> At every node there is a sign: "smaller numbers left, larger numbers right". You never have to try both ways, so you walk one path from the root to the goal.

> **Tip**
>
> Search in a BST needs no recursion and no stack. A simple loop with one variable is enough.

> **Tip**
>
> When you are stuck, write down the inorder list. Most BST questions are simple questions about a sorted list.

> **Warning**
>
> Do not say "BST search is O(log N)". It is `O(height)`, and only a balanced tree guarantees `O(log N)`.

> **Warning**
>
> Comparing a node only with its direct children is the classic wrong check. A deep node can break the rule for a node far above.

> **Key idea**
>
> One comparison, one side gone. And inorder is sorted.

### Questions

1. Insert a given node in BST (Core)

Insert the value `x` into the BST. It is not in the tree yet.

```text
tree [4, 2, 7], x = 5 -> 5 becomes the left child of 7
```

<a id="21-inorder-traversal-q1-walk-to-the-empty-place"></a>

#### 1. Walk to the empty place **T(H), S(1)**

Follow the signs until the next child is missing. Hang the new node there. No other node has to move.

```javascript
// Approach: Walk to the empty place
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

const sorted = (n) => (n ? [...sorted(n.left), n.val, ...sorted(n.right)] : []);

function insertBst(root, x) {
    const added = new TreeNode(x);
    if (!root) return added;
    let node = root;
    while (true) {
        if (x < node.val) {
            if (!node.left) { node.left = added; break; }
            node = node.left;
        } else {
            if (!node.right) { node.right = added; break; }
            node = node.right;
        }
    }
    return root;
}

console.log(sorted(insertBst(toTree([4, 2, 7, 1, 3]), 5)));  // [ 1, 2, 3, 4, 5, 7 ]

// Time Complexity: O(H) - one path from the root
// Space Complexity: O(1) - one reference
```

```python
# Approach: Walk to the empty place
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def sorted_values(n):
    return sorted_values(n.left) + [n.val] + sorted_values(n.right) if n else []

def insert_bst(root, x):
    added = TreeNode(x)
    if not root:
        return added
    node = root
    while True:
        if x < node.val:
            if not node.left:
                node.left = added
                break
            node = node.left
        else:
            if not node.right:
                node.right = added
                break
            node = node.right
    return root

print(sorted_values(insert_bst(to_tree([4, 2, 7, 1, 3]), 5)))  # [1, 2, 3, 4, 5, 7]

# Time Complexity: O(H) - one path from the root
# Space Complexity: O(1) - one reference
```

> **Interactive animation:** `code 59-q1`

2. LCA in BST (Core)

Return the lowest common ancestor of the values `p` and `q`.

```text
tree [5, 3, 6, 2, 4, null, 7], p = 2, q = 4 -> 3
```

<a id="21-inorder-traversal-q2-first-node-where-they-separate"></a>

#### 1. First node where they separate **T(H), S(1)**

If both values are smaller, the answer is on the left; if both are larger, on the right. At the first node where they go different ways, or where one of them is the node itself, you have found it.

```javascript
// Approach: First node where they separate
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function lcaBst(root, p, q) {
    let node = root;
    while (node) {
        if (p < node.val && q < node.val) node = node.left;
        else if (p > node.val && q > node.val) node = node.right;
        else return node.val;
    }
    return -1;
}

console.log(lcaBst(toTree([5, 3, 6, 2, 4, null, 7]), 2, 4));  // 3
console.log(lcaBst(toTree([5, 3, 6, 2, 4, null, 7]), 2, 7));  // 5

// Time Complexity: O(H) - one path from the root
// Space Complexity: O(1) - one reference
```

```python
# Approach: First node where they separate
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def lca_bst(root, p, q):
    node = root
    while node:
        if p < node.val and q < node.val:
            node = node.left
        elif p > node.val and q > node.val:
            node = node.right
        else:
            return node.val
    return -1

print(lca_bst(to_tree([5, 3, 6, 2, 4, None, 7]), 2, 4))  # 3
print(lca_bst(to_tree([5, 3, 6, 2, 4, None, 7]), 2, 7))  # 5

# Time Complexity: O(H) - one path from the root
# Space Complexity: O(1) - one reference
```

> **Interactive animation:** `code 59-q5`

3. Delete a node in BST (Core)

Delete the value `x` from the BST, if it exists.

```text
tree [5, 3, 6, 2, 4, null, 7], x = 3 -> inorder 2 4 5 6 7
```

<a id="21-inorder-traversal-q3-connect-the-two-subtrees"></a>

#### 1. Connect the two subtrees **T(H), S(H)**

Search the node. If one child is missing, the other one takes its place. With two children, take the left subtree as the replacement and hang the right subtree under its **largest** node: everything on the right is larger than everything on the left, so the rule holds.

```javascript
// Approach: Connect the two subtrees
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

const sorted = (n) => (n ? [...sorted(n.left), n.val, ...sorted(n.right)] : []);

function deleteBst(root, x) {
    if (!root) return null;
    if (x < root.val) {
        root.left = deleteBst(root.left, x);
    } else if (x > root.val) {
        root.right = deleteBst(root.right, x);
    } else {
        if (!root.left) return root.right;
        if (!root.right) return root.left;
        let largest = root.left;
        while (largest.right) largest = largest.right;
        largest.right = root.right;
        return root.left;
    }
    return root;
}

console.log(sorted(deleteBst(toTree([5, 3, 6, 2, 4, null, 7]), 3)));  // [ 2, 4, 5, 6, 7 ]
console.log(sorted(deleteBst(toTree([5, 3, 6]), 9)));  // [ 3, 5, 6 ]

// Time Complexity: O(H) - one path from the root
// Space Complexity: O(H) - the call depth
```

```python
# Approach: Connect the two subtrees
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def sorted_values(n):
    return sorted_values(n.left) + [n.val] + sorted_values(n.right) if n else []

def delete_bst(root, x):
    if not root:
        return None
    if x < root.val:
        root.left = delete_bst(root.left, x)
    elif x > root.val:
        root.right = delete_bst(root.right, x)
    else:
        if not root.left:
            return root.right
        if not root.right:
            return root.left
        largest = root.left
        while largest.right:
            largest = largest.right
        largest.right = root.right
        return root.left
    return root

print(sorted_values(delete_bst(to_tree([5, 3, 6, 2, 4, None, 7]), 3)))  # [2, 4, 5, 6, 7]
print(sorted_values(delete_bst(to_tree([5, 3, 6]), 9)))  # [3, 5, 6]

# Time Complexity: O(H) - one path from the root
# Space Complexity: O(H) - the call depth
```

> **Tip**
>
> Hanging a whole subtree under another one can make the tree higher. The other common way copies the inorder successor into the node and deletes the successor, which keeps the tree flatter.

> **Interactive animation:** `code 59-q2`

4. Inorder successor and predecessor in BST (Core)

Return the largest value smaller than `x` and the smallest value larger than `x`, with `-1` for a missing one.

```text
tree [5, 2, 10, 1, 4, 7, 12], x = 10 -> [7, 12]
```

<a id="21-inorder-traversal-q4-two-searches-that-remember-the-turn"></a>

#### 1. Two searches that remember the turn **T(H), S(1)**

For the predecessor, every smaller node is a candidate, and a better one can only be on its right. For the successor it is the mirror image. Do not stop at `x` itself.

```javascript
// Approach: Two searches that remember the turn
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function neighbours(root, x) {
    let before = -1, after = -1;
    for (let node = root; node; ) {
        if (node.val < x) { before = node.val; node = node.right; }
        else node = node.left;
    }
    for (let node = root; node; ) {
        if (node.val > x) { after = node.val; node = node.left; }
        else node = node.right;
    }
    return [before, after];
}

console.log(neighbours(toTree([5, 2, 10, 1, 4, 7, 12]), 10));  // [ 7, 12 ]
console.log(neighbours(toTree([5, 2, 10, 1, 4, 7, 12]), 12));  // [ 10, -1 ]

// Time Complexity: O(H) - two paths from the root
// Space Complexity: O(1) - two values
```

```python
# Approach: Two searches that remember the turn
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def neighbours(root, x):
    before = after = -1
    node = root
    while node:
        if node.val < x:
            before = node.val
            node = node.right
        else:
            node = node.left
    node = root
    while node:
        if node.val > x:
            after = node.val
            node = node.left
        else:
            node = node.right
    return [before, after]

print(neighbours(to_tree([5, 2, 10, 1, 4, 7, 12]), 10))  # [7, 12]
print(neighbours(to_tree([5, 2, 10, 1, 4, 7, 12]), 12))  # [10, -1]

# Time Complexity: O(H) - two paths from the root
# Space Complexity: O(1) - two values
```

> **Interactive animation:** `code 59-q7`

5. Kth Smallest and Largest element in BST (Core)

Return the `k`-th smallest and the `k`-th largest value.

```text
tree [3, 1, 4, null, 2], k = 1 -> [1, 4]
```

<a id="21-inorder-traversal-q5-inorder-with-a-counter"></a>

#### 1. Inorder with a counter **T(H + K), S(H)**

Inorder visits the values from small to large, so the `k`-th visited node is the answer. For the `k`-th largest, go right first. Stop as soon as the counter reaches zero.

```javascript
// Approach: Inorder with a counter
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function kthBoth(root, k) {
    const find = (fromLeft) => {
        let rest = k, answer = -1;
        const visit = (node) => {
            if (!node || rest === 0) return;
            visit(fromLeft ? node.left : node.right);
            if (rest === 0) return;
            rest--;
            if (rest === 0) { answer = node.val; return; }
            visit(fromLeft ? node.right : node.left);
        };
        visit(root);
        return answer;
    };
    return [find(true), find(false)];
}

console.log(kthBoth(toTree([3, 1, 4, null, 2]), 1));  // [ 1, 4 ]
console.log(kthBoth(toTree([5, 3, 6, 2, 4]), 3));  // [ 4, 4 ]

// Time Complexity: O(H + K) - the walk stops after k nodes
// Space Complexity: O(H) - the call depth
```

```python
# Approach: Inorder with a counter
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def kth_both(root, k):
    def find(from_left):
        rest, answer = k, -1

        def visit(node):
            nonlocal rest, answer
            if not node or rest == 0:
                return
            visit(node.left if from_left else node.right)
            if rest == 0:
                return
            rest -= 1
            if rest == 0:
                answer = node.val
                return
            visit(node.right if from_left else node.left)

        visit(root)
        return answer

    return [find(True), find(False)]

print(kth_both(to_tree([3, 1, 4, None, 2]), 1))  # [1, 4]
print(kth_both(to_tree([5, 3, 6, 2, 4]), 3))  # [4, 4]

# Time Complexity: O(H + K) - the walk stops after k nodes
# Space Complexity: O(H) - the call depth
```

> **Interactive animation:** `code 59-q3`

6. Check if a tree is a BST or not (Core)

Return `true` if the tree follows the BST rule.

```text
[2, 1, 3] -> true      [5, 1, 7, null, null, 4, 8] -> false   (4 is in the right part of 5)
```

<a id="21-inorder-traversal-q6-pass-the-allowed-range-down"></a>

#### 1. Pass the allowed range down **T(N), S(H)**

Every node has an allowed range. Going left, the node is the new upper limit; going right, the new lower limit. A value outside its range breaks the rule for some node above.

```javascript
// Approach: Pass the allowed range down
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function isBst(node, low = -Infinity, high = Infinity) {
    if (!node) return true;
    if (node.val <= low || node.val >= high) return false;
    return isBst(node.left, low, node.val) && isBst(node.right, node.val, high);
}

console.log(isBst(toTree([5, 1, 7, null, null, 4, 8])));  // false
console.log(isBst(toTree([2, 1, 3])));  // true

// Time Complexity: O(N) - every node is visited at most once
// Space Complexity: O(H) - the call depth
```

```python
# Approach: Pass the allowed range down
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def is_bst(node, low=float("-inf"), high=float("inf")):
    if not node:
        return True
    if node.val <= low or node.val >= high:
        return False
    return is_bst(node.left, low, node.val) and is_bst(node.right, node.val, high)

print(is_bst(to_tree([5, 1, 7, None, None, 4, 8])))  # False
print(is_bst(to_tree([2, 1, 3])))  # True

# Time Complexity: O(N) - every node is visited at most once
# Space Complexity: O(H) - the call depth
```

> **Interactive animation:** `code 59-q4`

7. Construct a BST from a preorder traversal (Core)

Build the BST that has the given preorder list.

```text
[8, 5, 1, 7, 10, 12] -> inorder 1 5 7 8 10 12, root 8
```

<a id="21-inorder-traversal-q7-upper-limit-for-each-subtree"></a>

#### 1. Upper limit for each subtree **T(N), S(H)**

Read the values in order. A subtree may use the next value only if it is below its upper limit. For the left subtree the limit is the node itself, for the right subtree it is the limit of the parent. A value that is too large belongs to somebody further up.

```javascript
// Approach: Upper limit for each subtree
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

const sorted = (n) => (n ? [...sorted(n.left), n.val, ...sorted(n.right)] : []);

function bstFromPreorder(preorder) {
    let next = 0;
    const build = (limit) => {
        if (next === preorder.length || preorder[next] > limit) return null;
        const root = new TreeNode(preorder[next++]);
        root.left = build(root.val);
        root.right = build(limit);
        return root;
    };
    return build(Infinity);
}

const tree = bstFromPreorder([8, 5, 1, 7, 10, 12]);
console.log(sorted(tree), tree.val, tree.left.val, tree.right.val);  // [ 1, 5, 7, 8, 10, 12 ] 8 5 10

// Time Complexity: O(N) - every value is used once
// Space Complexity: O(H) - the call depth
```

```python
# Approach: Upper limit for each subtree
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def sorted_values(n):
    return sorted_values(n.left) + [n.val] + sorted_values(n.right) if n else []

def bst_from_preorder(preorder):
    position = 0

    def build(limit):
        nonlocal position
        if position == len(preorder) or preorder[position] > limit:
            return None
        root = TreeNode(preorder[position])
        position += 1
        root.left = build(root.val)
        root.right = build(limit)
        return root

    return build(float("inf"))

tree = bst_from_preorder([8, 5, 1, 7, 10, 12])
print(sorted_values(tree), tree.val, tree.left.val, tree.right.val)  # [1, 5, 7, 8, 10, 12] 8 5 10

# Time Complexity: O(N) - every value is used once
# Space Complexity: O(H) - the call depth
```

> **Interactive animation:** `code 59-q6`

8. Two sum in BST (Core)

Return whether two different nodes add up to `target`.

```text
tree [5, 3, 6, 2, 4, null, 7], target 9 -> true
```

<a id="21-inorder-traversal-q8-set-of-seen-values"></a>

#### 1. Set of seen values **T(N), S(N)**

Walk through the tree in any order and look for the partner of each value. This works for every tree and does not use the order.

```javascript
// Approach: Set of seen values
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function findTarget(root, target) {
    const seen = new Set();
    const visit = (node) => {
        if (!node) return false;
        if (seen.has(target - node.val)) return true;
        seen.add(node.val);
        return visit(node.left) || visit(node.right);
    };
    return visit(root);
}

console.log(findTarget(toTree([5, 3, 6, 2, 4, null, 7]), 9));  // true
console.log(findTarget(toTree([5, 3, 6, 2, 4, null, 7]), 28));  // false

// Time Complexity: O(N) - every node is visited at most once
// Space Complexity: O(N) - the set
```

```python
# Approach: Set of seen values
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def find_target(root, target):
    seen = set()

    def visit(node):
        if not node:
            return False
        if target - node.val in seen:
            return True
        seen.add(node.val)
        return visit(node.left) or visit(node.right)

    return visit(root)

print(find_target(to_tree([5, 3, 6, 2, 4, None, 7]), 9))  # True
print(find_target(to_tree([5, 3, 6, 2, 4, None, 7]), 28))  # False

# Time Complexity: O(N) - every node is visited at most once
# Space Complexity: O(N) - the set
```

<a id="21-inorder-traversal-q8-two-iterators"></a>

#### 2. Two iterators **T(N), S(H)**

Use one stack for the smallest values and one for the largest. If the sum is too small, move the left iterator; if it is too large, the right one. This is the two pointer method, without an array.

```javascript
// Approach: Two iterators
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function findTarget(root, target) {
    const left = [], right = [];
    const pushLeft = (n) => { for (; n; n = n.left) left.push(n); };
    const pushRight = (n) => { for (; n; n = n.right) right.push(n); };
    pushLeft(root);
    pushRight(root);
    while (left[left.length - 1] !== right[right.length - 1]) {
        const a = left[left.length - 1], b = right[right.length - 1];
        if (a.val + b.val === target) return true;
        if (a.val + b.val < target) pushLeft(left.pop().right);
        else pushRight(right.pop().left);
    }
    return false;
}

console.log(findTarget(toTree([5, 3, 6, 2, 4, null, 7]), 9));  // true
console.log(findTarget(toTree([5, 3, 6, 2, 4, null, 7]), 28));  // false

// Time Complexity: O(N) - every node is passed at most once
// Space Complexity: O(H) - two stacks
```

```python
# Approach: Two iterators
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def find_target(root, target):
    left, right = [], []

    def push_left(n):
        while n:
            left.append(n)
            n = n.left

    def push_right(n):
        while n:
            right.append(n)
            n = n.right

    push_left(root)
    push_right(root)
    while left[-1] is not right[-1]:
        a, b = left[-1], right[-1]
        if a.val + b.val == target:
            return True
        if a.val + b.val < target:
            push_left(left.pop().right)
        else:
            push_right(right.pop().left)
    return False

print(find_target(to_tree([5, 3, 6, 2, 4, None, 7]), 9))  # True
print(find_target(to_tree([5, 3, 6, 2, 4, None, 7]), 28))  # False

# Time Complexity: O(N) - every node is passed at most once
# Space Complexity: O(H) - two stacks
```

> **Interactive animation:** `code 60-q2`

9. Correct BST with two nodes swapped (Pro)

The values of exactly two nodes were swapped by mistake. Repair the tree without changing its shape.

```text
inorder 3 2 1 -> 1 and 3 were swapped -> 1 2 3
```

<a id="21-inorder-traversal-q9-find-the-falls-in-the-sorted-order"></a>

#### 1. Find the falls in the sorted order **T(N), S(H)**

Inorder should always rise. A swap creates a fall, a place where a value is smaller than the one before it. The first wrong node is the **larger** one of the first fall. The second wrong node is the **smaller** one of the last fall. If the nodes were neighbours, both come from the same fall.

```javascript
// Approach: Find the falls in the sorted order
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

const sorted = (n) => (n ? [...sorted(n.left), n.val, ...sorted(n.right)] : []);

function recoverTree(root) {
    let first = null, second = null, before = null;
    const visit = (node) => {
        if (!node) return;
        visit(node.left);
        if (before && before.val > node.val) {
            first ??= before;
            second = node;
        }
        before = node;
        visit(node.right);
    };
    visit(root);
    [first.val, second.val] = [second.val, first.val];
    return root;
}

console.log(sorted(recoverTree(toTree([1, 3, null, null, 2]))));  // [ 1, 2, 3 ]
console.log(sorted(recoverTree(toTree([3, 1, 4, null, null, 2]))));  // [ 1, 2, 3, 4 ]

// Time Complexity: O(N) - one traversal
// Space Complexity: O(H) - the call depth
```

```python
# Approach: Find the falls in the sorted order
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def sorted_values(n):
    return sorted_values(n.left) + [n.val] + sorted_values(n.right) if n else []

def recover_tree(root):
    first = second = before = None

    def visit(node):
        nonlocal first, second, before
        if not node:
            return
        visit(node.left)
        if before and before.val > node.val:
            if not first:
                first = before
            second = node
        before = node
        visit(node.right)

    visit(root)
    first.val, second.val = second.val, first.val
    return root

print(sorted_values(recover_tree(to_tree([1, 3, None, None, 2]))))  # [1, 2, 3]
print(sorted_values(recover_tree(to_tree([3, 1, 4, None, None, 2]))))  # [1, 2, 3, 4]

# Time Complexity: O(N) - one traversal
# Space Complexity: O(H) - the call depth
```

> **Interactive animation:** `code 60-q3`

10. Largest BST in Binary Tree (Pro)

Return the number of nodes in the largest subtree that is a BST.

```text
tree [10, 5, 15, 1, 8, null, 7] -> 3   (5, 1, 8)
```

<a id="21-inorder-traversal-q10-report-size-and-range-upwards"></a>

#### 1. Report size and range upwards **T(N), S(H)**

Each subtree reports three things: the size of its largest BST, its smallest and its largest value. A node forms a larger BST if the largest value on the left is smaller and the smallest value on the right is larger. If not, report an impossible range, so that no ancestor can be a BST either.

```javascript
// Approach: Report size and range upwards
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function largestBst(root) {
    const report = (node) => {
        if (!node) return [0, Infinity, -Infinity];
        const [sizeL, minL, maxL] = report(node.left);
        const [sizeR, minR, maxR] = report(node.right);
        if (maxL < node.val && node.val < minR) {
            return [sizeL + sizeR + 1, Math.min(minL, node.val), Math.max(maxR, node.val)];
        }
        return [Math.max(sizeL, sizeR), -Infinity, Infinity];
    };
    return report(root)[0];
}

console.log(largestBst(toTree([10, 5, 15, 1, 8, null, 7])));  // 3
console.log(largestBst(toTree([2, 1, 3])));  // 3

// Time Complexity: O(N) - every node is visited once
// Space Complexity: O(H) - the call depth
```

```python
# Approach: Report size and range upwards
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def largest_bst(root):
    inf = float("inf")

    def report(node):
        if not node:
            return 0, inf, -inf
        size_l, min_l, max_l = report(node.left)
        size_r, min_r, max_r = report(node.right)
        if max_l < node.val < min_r:
            return size_l + size_r + 1, min(min_l, node.val), max(max_r, node.val)
        return max(size_l, size_r), -inf, inf

    return report(root)[0]

print(largest_bst(to_tree([10, 5, 15, 1, 8, None, 7])))  # 3
print(largest_bst(to_tree([2, 1, 3])))  # 3

# Time Complexity: O(N) - every node is visited once
# Space Complexity: O(H) - the call depth
```

> **Interactive animation:** `code 60-q4`

<a id="unit-12"></a>

## Unit 12 — Graphs

Walk through networks and grids, order tasks, find critical connections, shortest ways and growing groups.

---

<a id="22-bfs-dfs"></a>

## 22. BFS / DFS

### Theory

A graph is a set of points and the connections between them. Roads, friendships, web links and dependencies are all graphs, and two simple walks explore them all.

- **BFS and DFS** `O(V + E)` <!-- good -->
- **Adjacency list** `O(V + E) memory` <!-- good -->
- **Adjacency matrix** `O(V^2) memory` <!-- bad -->

<a id="22-bfs-dfs-words-about-graphs"></a>

#### Words about graphs

1. **Node** (vertex) and **edge**. In an undirected graph an edge works both ways, in a directed one only one way.
2. **Degree**: the number of edges at a node. All degrees together are `2E`, because each edge has two ends.
3. **Path**: a way over edges without visiting a node twice. **Cycle**: a way that ends where it started.
4. **Connected component**: a group of nodes that can all reach each other.
5. **Tree**: a connected graph without a cycle. It has exactly `V - 1` edges.
6. **Weights**: edges can have a cost, such as a distance or a price.

```text
edges: 0-1, 0-2, 1-2, 3-4

    0 --- 1          3 --- 4
     \   /
       2

adjacency list           adjacency matrix (first 3 nodes)
0: 1 2                      0 1 2
1: 0 2                   0  0 1 1
2: 0 1                   1  1 0 1
3: 4                     2  1 1 0
4: 3
```

1. **Adjacency list**: for each node the list of its neighbours. The normal choice.
2. **Adjacency matrix**: a table with 1 for an edge. Good for dense graphs and for the question "is there an edge?"
3. **Implicit graph**: a grid is a graph too. Cells are nodes, and neighbours are calculated instead of stored.

```javascript
function buildGraph(n, edges) {
    const graph = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) {
        graph[a].push(b);
        graph[b].push(a);
    }
    return graph;
}

console.log(buildGraph(5, [[0, 1], [0, 2], [1, 2], [3, 4]]));  // [ [ 1, 2 ], [ 0, 2 ], [ 0, 1 ], [ 4 ], [ 3 ] ]
```

```python
def build_graph(n, edges):
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    return graph

print(build_graph(5, [[0, 1], [0, 2], [1, 2], [3, 4]]))  # [[1, 2], [0, 2], [0, 1], [4], [3]]
```

> **Interactive animation:** `code 63-c1`

<a id="22-bfs-dfs-walking-on-a-grid"></a>

#### Walking on a grid

Most of these problems play on a grid. The code is always the same walk; what changes is where you start and what you count.

1. **Neighbours in a grid**: four moves in a small table, and one check for the border.
2. **Count areas**: start a walk at every cell that is not visited yet.
3. **Start from the border** to find what is connected with the outside. The rest is enclosed.
4. **Start from many cells at once** (multi-source BFS) for "distance to the nearest" and for things that spread.
5. **Mark in the grid itself** if you may change it. That saves the visited table.

```javascript
function neighbours(r, c, rows, cols) {
    const out = [];
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) out.push([nr, nc]);
    }
    return out;
}

console.log(neighbours(0, 0, 3, 3));  // [ [ 1, 0 ], [ 0, 1 ] ]
```

```python
def neighbours(r, c, rows, cols):
    out = []
    for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
        nr, nc = r + dr, c + dc
        if 0 <= nr < rows and 0 <= nc < cols:
            out.append([nr, nc])
    return out

print(neighbours(0, 0, 3, 3))  # [[1, 0], [0, 1]]
```

> **Interactive animation:** `code 64-c1`

<a id="22-bfs-dfs-cycles-and-two-colours"></a>

#### Cycles and two colours

1. **Undirected**: a visited neighbour that is not the node you came from closes a cycle.
2. **Bipartite**: two colours are enough, and no edge has the same colour at both ends. This is true exactly when there is no cycle of odd length.

> **Analogy** 🗺️
>
> **Picture it — a new city**
>
> BFS explores like a wave: first all streets around the hotel, then one block further. DFS follows one street as far as it goes, and returns to the last crossing when it ends.

> **Tip**
>
> Mark a node as visited when you **add** it to the queue, not when you take it out. Otherwise the same node is added many times.

> **Tip**
>
> Shortest distance or time: BFS. Only "is it connected?": BFS or DFS, whichever is shorter to write.

> **Warning**
>
> A graph may have several components. A walk from node 0 does not see all nodes, so start one from every node that is not visited yet.

> **Warning**
>
> Read the statement carefully: four directions or eight? With diagonals the number of islands changes.

> **Key idea**
>
> BFS: queue, wave by wave, shortest way in steps. DFS: stack or recursion, deep first.

### Questions

1. Flood fill algorithm (Core)

Starting at the cell `(sr, sc)`, change the colour of all connected cells with the **same** colour to `color`.

```text
1 1 1               2 2 2
1 1 0   start 1,1   2 2 0
1 0 1               2 0 1
```

<a id="22-bfs-dfs-q1-repaint-and-spread"></a>

#### 1. Repaint and spread **T(N * M), S(N * M)**

Remember the old colour, repaint the cell, and spread to neighbours that still have the old colour. If the new colour equals the old one, stop at once, or the walk never ends.

```javascript
// Approach: Repaint and spread
function floodFill(image, sr, sc, color) {
    const old = image[sr][sc];
    if (old === color) return image;
    const paint = (r, c) => {
        if (image[r]?.[c] !== old) return;
        image[r][c] = color;
        paint(r + 1, c);
        paint(r - 1, c);
        paint(r, c + 1);
        paint(r, c - 1);
    };
    paint(sr, sc);
    return image;
}

console.log(floodFill([[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2));  // [ [ 2, 2, 2 ], [ 2, 2, 0 ], [ 2, 0, 1 ] ]

// Time Complexity: O(N * M) - every cell is painted at most once
// Space Complexity: O(N * M) - the call stack in the worst case
```

```python
# Approach: Repaint and spread
def flood_fill(image, sr, sc, color):
    old = image[sr][sc]
    if old == color:
        return image

    def paint(r, c):
        if not (0 <= r < len(image) and 0 <= c < len(image[0])) or image[r][c] != old:
            return
        image[r][c] = color
        paint(r + 1, c)
        paint(r - 1, c)
        paint(r, c + 1)
        paint(r, c - 1)

    paint(sr, sc)
    return image

print(flood_fill([[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2))  # [[2, 2, 2], [2, 2, 0], [2, 0, 1]]

# Time Complexity: O(N * M) - every cell is painted at most once
# Space Complexity: O(N * M) - the call stack in the worst case
```

> **Interactive animation:** `code 64-q3`

2. Number of islands (Core)

The grid has land (`1`) and water (`0`). An island is a group of land cells that touch horizontally or vertically. Return the number of islands.

```text
1 1 0 0
0 1 0 1     -> 3
1 0 0 1
```

<a id="22-bfs-dfs-q2-sink-every-island-you-find"></a>

#### 1. Sink every island you find **T(N * M), S(N * M)**

Go over all cells. When you find land, count one island and turn the whole island into water, so that it is never counted again.

```javascript
// Approach: Sink every island you find
function numIslands(grid) {
    const sink = (r, c) => {
        if (grid[r]?.[c] !== 1) return;
        grid[r][c] = 0;
        sink(r + 1, c);
        sink(r - 1, c);
        sink(r, c + 1);
        sink(r, c - 1);
    };
    let count = 0;
    for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[0].length; c++) {
            if (grid[r][c] === 1) {
                count++;
                sink(r, c);
            }
        }
    }
    return count;
}

console.log(numIslands([[1, 1, 0, 0], [0, 1, 0, 1], [1, 0, 0, 1]]));  // 3

// Time Complexity: O(N * M) - every cell is visited a constant number of times
// Space Complexity: O(N * M) - the call stack in the worst case
```

```python
# Approach: Sink every island you find
def num_islands(grid):
    def sink(r, c):
        if not (0 <= r < len(grid) and 0 <= c < len(grid[0])) or grid[r][c] != 1:
            return
        grid[r][c] = 0
        sink(r + 1, c)
        sink(r - 1, c)
        sink(r, c + 1)
        sink(r, c - 1)

    count = 0
    for r in range(len(grid)):
        for c in range(len(grid[0])):
            if grid[r][c] == 1:
                count += 1
                sink(r, c)
    return count

print(num_islands([[1, 1, 0, 0], [0, 1, 0, 1], [1, 0, 0, 1]]))  # 3

# Time Complexity: O(N * M) - every cell is visited a constant number of times
# Space Complexity: O(N * M) - the call stack in the worst case
```

> **Interactive animation:** `code 64-q2`

3. Rotten Oranges (Core)

`2` is a rotten orange, `1` a fresh one, `0` an empty cell. Every minute, fresh oranges next to a rotten one become rotten. Return the minutes until no fresh orange is left, or `-1`.

```text
2 1 1
1 1 0     -> 4
0 1 1
```

<a id="22-bfs-dfs-q3-bfs-from-all-rotten-oranges"></a>

#### 1. BFS from all rotten oranges **T(N * M), S(N * M)**

All rotten oranges spread at the same time, so all of them start in the queue. Each round of the BFS is one minute. Count the fresh oranges: if some are left at the end, they can never be reached.

```javascript
// Approach: BFS from all rotten oranges
function orangesRotting(grid) {
    let queue = [], fresh = 0, minutes = 0;
    grid.forEach((row, r) => row.forEach((x, c) => {
        if (x === 2) queue.push([r, c]);
        if (x === 1) fresh++;
    }));
    while (queue.length && fresh > 0) {
        const next = [];
        for (const [r, c] of queue) {
            for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
                if (grid[nr]?.[nc] === 1) {
                    grid[nr][nc] = 2;
                    fresh--;
                    next.push([nr, nc]);
                }
            }
        }
        queue = next;
        minutes++;
    }
    return fresh === 0 ? minutes : -1;
}

console.log(orangesRotting([[2, 1, 1], [1, 1, 0], [0, 1, 1]]));  // 4
console.log(orangesRotting([[2, 0, 1]]));  // -1

// Time Complexity: O(N * M) - every cell enters the queue at most once
// Space Complexity: O(N * M) - the queue
```

```python
# Approach: BFS from all rotten oranges
def oranges_rotting(grid):
    queue, fresh, minutes = [], 0, 0
    for r, row in enumerate(grid):
        for c, x in enumerate(row):
            if x == 2:
                queue.append((r, c))
            if x == 1:
                fresh += 1
    while queue and fresh > 0:
        following = []
        for r, c in queue:
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= nr < len(grid) and 0 <= nc < len(grid[0]) and grid[nr][nc] == 1:
                    grid[nr][nc] = 2
                    fresh -= 1
                    following.append((nr, nc))
        queue = following
        minutes += 1
    return minutes if fresh == 0 else -1

print(oranges_rotting([[2, 1, 1], [1, 1, 0], [0, 1, 1]]))  # 4
print(oranges_rotting([[2, 0, 1]]))  # -1

# Time Complexity: O(N * M) - every cell enters the queue at most once
# Space Complexity: O(N * M) - the queue
```

> **Interactive animation:** `code 64-q5`

4. Distance of nearest cell having one (Core)

For each cell return the distance (steps up, down, left, right) to the nearest cell with a `1`.

```text
0 1 1 0      1 0 0 1
1 1 0 0  ->  0 0 1 1
0 0 1 1      1 1 0 0
```

<a id="22-bfs-dfs-q4-bfs-from-all-ones"></a>

#### 1. BFS from all ones **T(N * M), S(N * M)**

One BFS from each cell would be far too slow. Turn it around: start from all ones together with distance `0`. The wave reaches every cell first from its nearest one.

```javascript
// Approach: BFS from all ones
function nearestOne(grid) {
    const dist = grid.map((row) => row.map(() => -1));
    const queue = [];
    grid.forEach((row, r) => row.forEach((x, c) => {
        if (x === 1) { dist[r][c] = 0; queue.push([r, c]); }
    }));
    for (const [r, c] of queue) {
        for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
            if (dist[nr]?.[nc] === -1) {
                dist[nr][nc] = dist[r][c] + 1;
                queue.push([nr, nc]);
            }
        }
    }
    return dist;
}

console.log(nearestOne([[0, 1, 1, 0], [1, 1, 0, 0], [0, 0, 1, 1]]));  // [ [ 1, 0, 0, 1 ], [ 0, 0, 1, 1 ], [ 1, 1, 0, 0 ] ]

// Time Complexity: O(N * M) - every cell enters the queue once
// Space Complexity: O(N * M) - the queue and the distances
```

```python
# Approach: BFS from all ones
def nearest_one(grid):
    n, m = len(grid), len(grid[0])
    dist = [[-1] * m for _ in range(n)]
    queue = []
    for r in range(n):
        for c in range(m):
            if grid[r][c] == 1:
                dist[r][c] = 0
                queue.append((r, c))
    for r, c in queue:
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < n and 0 <= nc < m and dist[nr][nc] == -1:
                dist[nr][nc] = dist[r][c] + 1
                queue.append((nr, nc))
    return dist

print(nearest_one([[0, 1, 1, 0], [1, 1, 0, 0], [0, 0, 1, 1]]))  # [[1, 0, 0, 1], [0, 0, 1, 1], [1, 1, 0, 0]]

# Time Complexity: O(N * M) - every cell enters the queue once
# Space Complexity: O(N * M) - the queue and the distances
```

> **Interactive animation:** `code 64-q6`

5. Surrounded Regions (Core)

Change every area of `O` that is completely surrounded by `X` into `X`. An area that touches the border stays.

```text
X X X X      X X X X
X O O X  ->  X X X X
X X O X      X X X X
X O X X      X O X X
```

<a id="22-bfs-dfs-q5-save-the-areas-at-the-border"></a>

#### 1. Save the areas at the border **T(N * M), S(N * M)**

Only areas connected with the border survive. Mark them as safe, starting at the border. Then every `O` that is not safe becomes `X`, and the safe ones become `O` again.

```javascript
// Approach: Save the areas at the border
function solveRegions(rows) {
    const board = rows.map((row) => [...row]);
    const n = board.length, m = board[0].length;
    const save = (r, c) => {
        if (board[r]?.[c] !== "O") return;
        board[r][c] = "S";
        save(r + 1, c);
        save(r - 1, c);
        save(r, c + 1);
        save(r, c - 1);
    };
    for (let r = 0; r < n; r++) { save(r, 0); save(r, m - 1); }
    for (let c = 0; c < m; c++) { save(0, c); save(n - 1, c); }
    return board.map((row) => row.map((x) => (x === "S" ? "O" : "X")).join(""));
}

console.log(solveRegions(["XXXX", "XOOX", "XXOX", "XOXX"]).join(" "));  // XXXX XXXX XXXX XOXX

// Time Complexity: O(N * M) - every cell is visited a constant number of times
// Space Complexity: O(N * M) - the call stack in the worst case
```

```python
# Approach: Save the areas at the border
def solve_regions(rows):
    board = [list(row) for row in rows]
    n, m = len(board), len(board[0])

    def save(r, c):
        if not (0 <= r < n and 0 <= c < m) or board[r][c] != "O":
            return
        board[r][c] = "S"
        save(r + 1, c)
        save(r - 1, c)
        save(r, c + 1)
        save(r, c - 1)

    for r in range(n):
        save(r, 0)
        save(r, m - 1)
    for c in range(m):
        save(0, c)
        save(n - 1, c)
    return ["".join("O" if x == "S" else "X" for x in row) for row in board]

print(" ".join(solve_regions(["XXXX", "XOOX", "XXOX", "XOXX"])))  # XXXX XXXX XXXX XOXX

# Time Complexity: O(N * M) - every cell is visited a constant number of times
# Space Complexity: O(N * M) - the call stack in the worst case
```

> **Interactive animation:** `code 64-q7`

6. Number of distinct islands (Core)

Return the number of islands with different shapes. Two islands have the same shape if one can be moved onto the other without turning it.

```text
1 1 0 1 1
1 0 0 1 0     -> 2
0 0 0 0 0
1 1 0 0 0
```

<a id="22-bfs-dfs-q6-write-down-the-shape"></a>

#### 1. Write down the shape **T(N * M), S(N * M)**

Store every cell of an island **relative to its first cell**. The first cell is always found in the same way (top row, leftmost), so equal shapes give equal lists. A set removes duplicates.

```javascript
// Approach: Write down the shape
function distinctIslands(grid) {
    const shapes = new Set();
    const collect = (r, c, r0, c0, shape) => {
        if (grid[r]?.[c] !== 1) return;
        grid[r][c] = 0;
        shape.push(`${r - r0}:${c - c0}`);
        collect(r + 1, c, r0, c0, shape);
        collect(r - 1, c, r0, c0, shape);
        collect(r, c + 1, r0, c0, shape);
        collect(r, c - 1, r0, c0, shape);
    };
    for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[0].length; c++) {
            if (grid[r][c] !== 1) continue;
            const shape = [];
            collect(r, c, r, c, shape);
            shapes.add(shape.join(" "));
        }
    }
    return shapes.size;
}

console.log(distinctIslands([[1, 1, 0, 1, 1], [1, 0, 0, 1, 0], [0, 0, 0, 0, 0], [1, 1, 0, 0, 0]]));  // 2

// Time Complexity: O(N * M) - every cell is visited a constant number of times
// Space Complexity: O(N * M) - the stored shapes
```

```python
# Approach: Write down the shape
def distinct_islands(grid):
    shapes = set()

    def collect(r, c, r0, c0, shape):
        if not (0 <= r < len(grid) and 0 <= c < len(grid[0])) or grid[r][c] != 1:
            return
        grid[r][c] = 0
        shape.append((r - r0, c - c0))
        collect(r + 1, c, r0, c0, shape)
        collect(r - 1, c, r0, c0, shape)
        collect(r, c + 1, r0, c0, shape)
        collect(r, c - 1, r0, c0, shape)

    for r in range(len(grid)):
        for c in range(len(grid[0])):
            if grid[r][c] != 1:
                continue
            shape = []
            collect(r, c, r, c, shape)
            shapes.add(tuple(shape))
    return len(shapes)

print(distinct_islands([[1, 1, 0, 1, 1], [1, 0, 0, 1, 0], [0, 0, 0, 0, 0], [1, 1, 0, 0, 0]]))  # 2

# Time Complexity: O(N * M) - every cell is visited a constant number of times
# Space Complexity: O(N * M) - the stored shapes
```

> **Interactive animation:** `code 64-q8`

7. Detect a cycle in an undirected graph (Core)

Return `true` if the undirected graph has a cycle.

```text
n = 4, edges 0-1, 1-2, 2-0, 2-3 -> true      0-1, 1-2, 2-3 -> false
```

<a id="22-bfs-dfs-q7-dfs-with-the-parent"></a>

#### 1. DFS with the parent **T(V + E), S(V)**

Every edge appears in both lists. So the node you came from is always a visited neighbour, and that means nothing. Any **other** visited neighbour means a second way to it: a cycle.

```javascript
// Approach: DFS with the parent
function hasCycle(n, edges) {
    const graph = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) { graph[a].push(b); graph[b].push(a); }
    const seen = new Set();
    const visit = (node, parent) => {
        seen.add(node);
        for (const v of graph[node]) {
            if (v === parent) continue;
            if (seen.has(v) || visit(v, node)) return true;
        }
        return false;
    };
    for (let start = 0; start < n; start++) {
        if (!seen.has(start) && visit(start, -1)) return true;
    }
    return false;
}

console.log(hasCycle(4, [[0, 1], [1, 2], [2, 0], [2, 3]]));  // true
console.log(hasCycle(4, [[0, 1], [1, 2], [2, 3]]));  // false

// Time Complexity: O(V + E) - every node once, every edge twice
// Space Complexity: O(V) - the marks and the call stack
```

```python
# Approach: DFS with the parent
def has_cycle(n, edges):
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    seen = set()

    def visit(node, parent):
        seen.add(node)
        for v in graph[node]:
            if v == parent:
                continue
            if v in seen or visit(v, node):
                return True
        return False

    for start in range(n):
        if start not in seen and visit(start, -1):
            return True
    return False

print(has_cycle(4, [[0, 1], [1, 2], [2, 0], [2, 3]]))  # True
print(has_cycle(4, [[0, 1], [1, 2], [2, 3]]))  # False

# Time Complexity: O(V + E) - every node once, every edge twice
# Space Complexity: O(V) - the marks and the call stack
```

> **Interactive animation:** `code 65-q1`

8. Bipartite graph (Core)

Return `true` if the nodes can be divided into two groups so that every edge goes from one group to the other.

```text
square 0-1-2-3-0 -> true      triangle 0-1-2-0 -> false
```

<a id="22-bfs-dfs-q8-two-colours"></a>

#### 1. Two colours **T(V + E), S(V)**

Give the start colour 0, its neighbours colour 1, their neighbours colour 0, and so on. There is never a choice. If an edge connects two nodes of the same colour, it is impossible.

```javascript
// Approach: Two colours
function isBipartite(graph) {
    const colour = Array(graph.length).fill(-1);
    for (let start = 0; start < graph.length; start++) {
        if (colour[start] !== -1) continue;
        colour[start] = 0;
        const queue = [start];
        for (const node of queue) {
            for (const v of graph[node]) {
                if (colour[v] === colour[node]) return false;
                if (colour[v] === -1) {
                    colour[v] = 1 - colour[node];
                    queue.push(v);
                }
            }
        }
    }
    return true;
}

console.log(isBipartite([[1, 3], [0, 2], [1, 3], [0, 2]]));  // true
console.log(isBipartite([[1, 2], [0, 2], [0, 1]]));  // false

// Time Complexity: O(V + E) - every node once, every edge twice
// Space Complexity: O(V) - the colours and the queue
```

```python
# Approach: Two colours
def is_bipartite(graph):
    colour = [-1] * len(graph)
    for start in range(len(graph)):
        if colour[start] != -1:
            continue
        colour[start] = 0
        queue = [start]
        for node in queue:
            for v in graph[node]:
                if colour[v] == colour[node]:
                    return False
                if colour[v] == -1:
                    colour[v] = 1 - colour[node]
                    queue.append(v)
    return True

print(is_bipartite([[1, 3], [0, 2], [1, 3], [0, 2]]))  # True
print(is_bipartite([[1, 2], [0, 2], [0, 1]]))  # False

# Time Complexity: O(V + E) - every node once, every edge twice
# Space Complexity: O(V) - the colours and the queue
```

> **Interactive animation:** `code 65-q2`

<a id="23-ordering-connectivity"></a>

## 23. Ordering & Connectivity

### Theory

Cycles decide whether an order is possible: an order of tasks exists exactly when no task waits for itself.

1. **Directed**: a visited neighbour is only a cycle if it is still **on the current path**.
2. **Topological order**: every arrow points forward. It exists exactly when there is no directed cycle.
3. **Kahn's algorithm**: repeat "take a node without incoming arrows and remove it".

```text
directed graph, not a cycle       directed cycle

0 -> 1                            0 -> 1
|    |                            ^    |
v    v                            |    v
2 -> 3                            3 <- 2

3 is reached twice, but the paths do not go in a circle
```

```javascript
function inDegrees(n, edges) {
    const degree = Array(n).fill(0);
    for (const [, to] of edges) degree[to]++;
    return degree;
}

console.log(inDegrees(4, [[0, 1], [0, 2], [1, 3], [2, 3]]));  // [ 0, 1, 1, 2 ]
```

```python
def in_degrees(n, edges):
    degree = [0] * n
    for _, to in edges:
        degree[to] += 1
    return degree

print(in_degrees(4, [[0, 1], [0, 2], [1, 3], [2, 3]]))  # [0, 1, 1, 2]
```

> **Interactive animation:** `code 65-c1`

<a id="23-ordering-connectivity-weak-and-strong-places-of-a-network"></a>

#### Weak and strong places of a network

Three algorithms that find the weak and the strong places of a network with depth first search alone.

1. **Strongly connected component** (directed): a group in which every node reaches every other one.
2. **Bridge** (undirected): an edge whose removal splits the graph.
3. **Articulation point** (undirected): a node whose removal splits the graph.
4. **Time and low**: `time[v]` is the moment of the first visit. `low[v]` is the earliest moment that you can reach from the subtree of `v` over **one** extra edge.
5. If a child cannot get back above its parent, the connection between them is critical.

```text
low values show a way around

0 --- 1             edge 1-3 is a bridge:
 \   /  \           from 3 there is no way back to 1 or 0
   2     3          0, 1, 2 have a way around, so no bridge there
```

```javascript
function visitTimes(graph) {
    const time = Array(graph.length).fill(-1);
    let clock = 0;
    const visit = (node) => {
        time[node] = clock++;
        for (const v of graph[node]) if (time[v] === -1) visit(v);
    };
    visit(0);
    return time;
}

console.log(visitTimes([[1, 2], [0, 2, 3], [0, 1], [1]]));  // [ 0, 1, 2, 3 ]
```

```python
def visit_times(graph):
    time = [-1] * len(graph)
    clock = 0

    def visit(node):
        nonlocal clock
        time[node] = clock
        clock += 1
        for v in graph[node]:
            if time[v] == -1:
                visit(v)

    visit(0)
    return time

print(visit_times([[1, 2], [0, 2, 3], [0, 1], [1]]))  # [0, 1, 2, 3]
```

> **Interactive animation:** `code 70-c1`

> **Analogy** 🗺️
>
> **Picture it — getting dressed**
>
> Socks come before shoes, trousers before the belt. Kahn's algorithm asks again and again: "What can I put on right now?" If things are left but nothing is possible, the rules contradict each other: that is a cycle.

> **Tip**
>
> Kahn's algorithm solves three problems at once: the order, the cycle check, and "is the order possible?"

> **Tip**
>
> The difference in one line: a bridge needs `low[child] > time[node]`, an articulation point `low[child] >= time[node]`.

> **Warning**
>
> In a directed graph, one set of visited nodes is not enough. You need a second mark for "on the current path".

> **Warning**
>
> The root of the DFS is a special case for articulation points: it is one exactly if it has two or more children in the DFS tree.

> **Key idea**
>
> Undirected: remember the parent. Directed: remember the path, or count incoming edges.

### Questions

1. Detect a cycle in a directed graph (Core)

Return `true` if the directed graph has a cycle.

```text
0->1, 1->2, 2->0 -> true      0->1, 0->2, 1->2 -> false
```

<a id="23-ordering-connectivity-q1-dfs-with-three-states"></a>

#### 1. DFS with three states **T(V + E), S(V)**

State 0 is new, state 1 is on the current path, state 2 is finished. Meeting a node in state 1 closes a circle. Meeting one in state 2 is harmless: everything behind it is already checked.

```javascript
// Approach: DFS with three states
function hasDirectedCycle(n, edges) {
    const graph = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) graph[a].push(b);
    const state = Array(n).fill(0);
    const visit = (node) => {
        state[node] = 1;
        for (const v of graph[node]) {
            if (state[v] === 1) return true;
            if (state[v] === 0 && visit(v)) return true;
        }
        state[node] = 2;
        return false;
    };
    for (let v = 0; v < n; v++) if (state[v] === 0 && visit(v)) return true;
    return false;
}

console.log(hasDirectedCycle(3, [[0, 1], [1, 2], [2, 0]]));  // true
console.log(hasDirectedCycle(3, [[0, 1], [0, 2], [1, 2]]));  // false

// Time Complexity: O(V + E) - every node and edge once
// Space Complexity: O(V) - the states and the call stack
```

```python
# Approach: DFS with three states
def has_directed_cycle(n, edges):
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
    state = [0] * n

    def visit(node):
        state[node] = 1
        for v in graph[node]:
            if state[v] == 1:
                return True
            if state[v] == 0 and visit(v):
                return True
        state[node] = 2
        return False

    for v in range(n):
        if state[v] == 0 and visit(v):
            return True
    return False

print(has_directed_cycle(3, [[0, 1], [1, 2], [2, 0]]))  # True
print(has_directed_cycle(3, [[0, 1], [0, 2], [1, 2]]))  # False

# Time Complexity: O(V + E) - every node and edge once
# Space Complexity: O(V) - the states and the call stack
```

> **Tip**
>
> With Kahn's algorithm: if the order contains fewer than `n` nodes, there is a cycle.

> **Interactive animation:** `code 65-q4`

2. Topological sort or Kahn's algorithm (Core)

Return an order of the nodes in which every edge `a -> b` has `a` before `b`. The graph has no cycle.

```text
edges 5->0, 5->2, 4->0, 4->1, 2->3, 3->1 -> for example [4, 5, 0, 2, 3, 1]
```

<a id="23-ordering-connectivity-q2-kahn-remove-nodes-without-incoming-edges"></a>

#### 1. Kahn: remove nodes without incoming edges **T(V + E), S(V)**

A node without incoming edges depends on nothing, so it may come next. Taking it "removes" its outgoing edges. Each neighbour that loses its last incoming edge is now free and joins the queue.

```javascript
// Approach: Kahn: remove nodes without incoming edges
function topoSort(n, edges) {
    const graph = Array.from({ length: n }, () => []);
    const degree = Array(n).fill(0);
    for (const [a, b] of edges) { graph[a].push(b); degree[b]++; }
    const queue = [];
    for (let v = 0; v < n; v++) if (degree[v] === 0) queue.push(v);
    for (const node of queue) {
        for (const v of graph[node]) {
            degree[v]--;
            if (degree[v] === 0) queue.push(v);
        }
    }
    return queue;
}

console.log(topoSort(6, [[5, 0], [5, 2], [4, 0], [4, 1], [2, 3], [3, 1]]));  // [ 4, 5, 0, 2, 3, 1 ]

// Time Complexity: O(V + E) - every node and edge once
// Space Complexity: O(V) - the degrees and the queue
```

```python
# Approach: Kahn: remove nodes without incoming edges
def topo_sort(n, edges):
    graph = [[] for _ in range(n)]
    degree = [0] * n
    for a, b in edges:
        graph[a].append(b)
        degree[b] += 1
    queue = [v for v in range(n) if degree[v] == 0]
    for node in queue:
        for v in graph[node]:
            degree[v] -= 1
            if degree[v] == 0:
                queue.append(v)
    return queue

print(topo_sort(6, [[5, 0], [5, 2], [4, 0], [4, 1], [2, 3], [3, 1]]))  # [4, 5, 0, 2, 3, 1]

# Time Complexity: O(V + E) - every node and edge once
# Space Complexity: O(V) - the degrees and the queue
```

<a id="23-ordering-connectivity-q2-dfs-finished-nodes-in-reverse"></a>

#### 2. DFS, finished nodes in reverse **T(V + E), S(V)**

A node is finished when everything behind it is finished. So write each node down at the end of its call. Read backwards, every node stands before the nodes that it points to. The order can differ from Kahn's, and both are right.

```javascript
// Approach: DFS, finished nodes in reverse
function topoSort(n, edges) {
    const graph = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) graph[a].push(b);
    const seen = new Set(), finished = [];
    const visit = (node) => {
        seen.add(node);
        for (const v of graph[node]) if (!seen.has(v)) visit(v);
        finished.push(node);
    };
    for (let v = n - 1; v >= 0; v--) if (!seen.has(v)) visit(v);
    return finished.reverse();
}

console.log(topoSort(6, [[5, 0], [5, 2], [4, 0], [4, 1], [2, 3], [3, 1]]));  // [ 4, 5, 2, 3, 1, 0 ]

// Time Complexity: O(V + E) - every node and edge once
// Space Complexity: O(V) - the marks and the call stack
```

```python
# Approach: DFS, finished nodes in reverse
def topo_sort(n, edges):
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
    seen, finished = set(), []

    def visit(node):
        seen.add(node)
        for v in graph[node]:
            if v not in seen:
                visit(v)
        finished.append(node)

    for v in range(n - 1, -1, -1):
        if v not in seen:
            visit(v)
    return finished[::-1]

print(topo_sort(6, [[5, 0], [5, 2], [4, 0], [4, 1], [2, 3], [3, 1]]))  # [4, 5, 2, 3, 1, 0]

# Time Complexity: O(V + E) - every node and edge once
# Space Complexity: O(V) - the marks and the call stack
```

> **Interactive animation:** `code 65-q3`

3. Course Schedule II (Pro)

There are `n` courses. The pair `[a, b]` means: to take `a` you must finish `b` first. Return an order in which all courses can be taken, or an empty list if it is impossible.

```text
n = 4, [[1,0],[2,0],[3,1],[3,2]] -> [0, 1, 2, 3]
```

<a id="23-ordering-connectivity-q3-the-queue-is-the-answer"></a>

#### 1. The queue is the answer **T(V + E), S(V + E)**

The same algorithm. The queue contains the courses in exactly the order in which they became possible.

```javascript
// Approach: The queue is the answer
function findOrder(n, pairs) {
    const graph = Array.from({ length: n }, () => []);
    const degree = Array(n).fill(0);
    for (const [a, b] of pairs) { graph[b].push(a); degree[a]++; }
    const order = [];
    for (let v = 0; v < n; v++) if (degree[v] === 0) order.push(v);
    for (const course of order) {
        for (const v of graph[course]) {
            degree[v]--;
            if (degree[v] === 0) order.push(v);
        }
    }
    return order.length === n ? order : [];
}

console.log(findOrder(4, [[1, 0], [2, 0], [3, 1], [3, 2]]));  // [ 0, 1, 2, 3 ]
console.log(findOrder(2, [[1, 0], [0, 1]]));  // []

// Time Complexity: O(V + E) - every course and pair once
// Space Complexity: O(V + E) - the graph and the queue
```

```python
# Approach: The queue is the answer
def find_order(n, pairs):
    graph = [[] for _ in range(n)]
    degree = [0] * n
    for a, b in pairs:
        graph[b].append(a)
        degree[a] += 1
    order = [v for v in range(n) if degree[v] == 0]
    for course in order:
        for v in graph[course]:
            degree[v] -= 1
            if degree[v] == 0:
                order.append(v)
    return order if len(order) == n else []

print(find_order(4, [[1, 0], [2, 0], [3, 1], [3, 2]]))  # [0, 1, 2, 3]
print(find_order(2, [[1, 0], [0, 1]]))  # []

# Time Complexity: O(V + E) - every course and pair once
# Space Complexity: O(V + E) - the graph and the queue
```

> **Interactive animation:** `code 66-q3`

4. Alien Dictionary (Pro)

The words are sorted by the rules of an unknown alphabet. Return the letters in a possible order, or `""` if the words contradict each other.

```text
["baa", "abcd", "abca", "cab", "cad"] -> "bdac"
```

<a id="23-ordering-connectivity-q4-compare-neighbours-then-sort-topologically"></a>

#### 1. Compare neighbours, then sort topologically **T(L), S(K)**

Two neighbouring words tell you one thing: at the **first** place where they differ, the letter of the first word comes before the other one. That is an edge. Then sort the letters topologically. If a longer word stands before its own prefix, the input is impossible.

```javascript
// Approach: Compare neighbours, then sort topologically
function alienOrder(words) {
    const graph = new Map(), degree = new Map();
    for (const w of words) for (const ch of w) { graph.set(ch, new Set()); degree.set(ch, 0); }
    for (let i = 1; i < words.length; i++) {
        const a = words[i - 1], b = words[i];
        let k = 0;
        while (k < a.length && k < b.length && a[k] === b[k]) k++;
        if (k === b.length && a.length > b.length) return "";
        if (k < a.length && k < b.length && !graph.get(a[k]).has(b[k])) {
            graph.get(a[k]).add(b[k]);
            degree.set(b[k], degree.get(b[k]) + 1);
        }
    }
    const order = [...degree.keys()].filter((ch) => degree.get(ch) === 0);
    for (const ch of order) {
        for (const v of graph.get(ch)) {
            degree.set(v, degree.get(v) - 1);
            if (degree.get(v) === 0) order.push(v);
        }
    }
    return order.length === degree.size ? order.join("") : "";
}

console.log(alienOrder(["baa", "abcd", "abca", "cab", "cad"]));  // bdac
console.log(alienOrder(["z", "x", "z"]) === "");  // true

// Time Complexity: O(L) - l is the total length of all words
// Space Complexity: O(K) - k letters, at most 26
```

```python
# Approach: Compare neighbours, then sort topologically
def alien_order(words):
    graph, degree = {}, {}
    for w in words:
        for ch in w:
            graph[ch] = []
            degree[ch] = 0
    for i in range(1, len(words)):
        a, b = words[i - 1], words[i]
        k = 0
        while k < len(a) and k < len(b) and a[k] == b[k]:
            k += 1
        if k == len(b) and len(a) > len(b):
            return ""
        if k < len(a) and k < len(b) and b[k] not in graph[a[k]]:
            graph[a[k]].append(b[k])
            degree[b[k]] += 1
    order = [ch for ch in degree if degree[ch] == 0]
    for ch in order:
        for v in graph[ch]:
            degree[v] -= 1
            if degree[v] == 0:
                order.append(v)
    return "".join(order) if len(order) == len(degree) else ""

print(alien_order(["baa", "abcd", "abca", "cab", "cad"]))  # bdac
print(alien_order(["z", "x", "z"]) == "")  # True

# Time Complexity: O(L) - l is the total length of all words
# Space Complexity: O(K) - k letters, at most 26
```

> **Interactive animation:** `code 66-q4`

5. Kosaraju's algorithm (Pro)

Return the number of strongly connected components of a directed graph.

```text
0->2, 2->1, 1->0, 0->3, 3->4 -> 3   ({0, 1, 2}, {3}, {4})
```

<a id="23-ordering-connectivity-q5-two-dfs-runs"></a>

#### 1. Two DFS runs **T(V + E), S(V + E)**

1. Run a DFS and write down the nodes in the order in which they **finish**.
2. Turn all edges around. The components stay the same, but the ways **between** them now go in the other direction.
3. Take the nodes from the last finished to the first. Each DFS in the reversed graph is trapped inside one component.

```javascript
// Approach: Two DFS runs
function countScc(n, edges) {
    const graph = Array.from({ length: n }, () => []), back = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) { graph[a].push(b); back[b].push(a); }
    const walk = (adj, node, seen, finished) => {
        seen.add(node);
        for (const v of adj[node]) if (!seen.has(v)) walk(adj, v, seen, finished);
        finished.push(node);
    };
    const seen = new Set(), order = [];
    for (let v = 0; v < n; v++) if (!seen.has(v)) walk(graph, v, seen, order);
    const done = new Set();
    let count = 0;
    for (const v of order.reverse()) {
        if (done.has(v)) continue;
        walk(back, v, done, []);
        count++;
    }
    return count;
}

console.log(countScc(5, [[0, 2], [2, 1], [1, 0], [0, 3], [3, 4]]));  // 3

// Time Complexity: O(V + E) - two runs and the reversed graph
// Space Complexity: O(V + E) - the reversed graph and the order
```

```python
# Approach: Two DFS runs
def count_scc(n, edges):
    graph = [[] for _ in range(n)]
    back = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        back[b].append(a)

    def walk(adj, node, seen, finished):
        seen.add(node)
        for v in adj[node]:
            if v not in seen:
                walk(adj, v, seen, finished)
        finished.append(node)

    seen, order = set(), []
    for v in range(n):
        if v not in seen:
            walk(graph, v, seen, order)
    done, count = set(), 0
    for v in reversed(order):
        if v in done:
            continue
        walk(back, v, done, [])
        count += 1
    return count

print(count_scc(5, [[0, 2], [2, 1], [1, 0], [0, 3], [3, 4]]))  # 3

# Time Complexity: O(V + E) - two runs and the reversed graph
# Space Complexity: O(V + E) - the reversed graph and the order
```

> **Interactive animation:** `code 70-q1`

6. Bridges in graph (Pro)

Return all edges whose removal splits the connected, undirected graph.

```text
0-1, 1-2, 2-0, 1-3 -> [[1, 3]]
```

<a id="23-ordering-connectivity-q6-tarjan-with-time-and-low"></a>

#### 1. Tarjan with time and low **T(V + E), S(V + E)**

Give each node a time when you visit it. For a visited neighbour, `low` can take its time: that is a way around. After returning from a child, take over its `low`. If `low[child] > time[node]`, the child has no other way back, and the edge is a bridge. Ignore the edge to the parent.

```javascript
// Approach: Tarjan with time and low
function findBridges(n, edges) {
    const graph = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) { graph[a].push(b); graph[b].push(a); }
    const time = Array(n).fill(-1), low = Array(n).fill(0), out = [];
    let clock = 0;
    const visit = (node, parent) => {
        time[node] = low[node] = clock++;
        for (const v of graph[node]) {
            if (v === parent) continue;
            if (time[v] === -1) {
                visit(v, node);
                low[node] = Math.min(low[node], low[v]);
                if (low[v] > time[node]) out.push([node, v]);
            } else {
                low[node] = Math.min(low[node], time[v]);
            }
        }
    };
    visit(0, -1);
    return out;
}

console.log(findBridges(4, [[0, 1], [1, 2], [2, 0], [1, 3]]));  // [ [ 1, 3 ] ]
console.log(findBridges(3, [[0, 1], [1, 2]]));  // [ [ 1, 2 ], [ 0, 1 ] ]

// Time Complexity: O(V + E) - one DFS
// Space Complexity: O(V + E) - times, low values and the graph
```

```python
# Approach: Tarjan with time and low
def find_bridges(n, edges):
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    time, low, out = [-1] * n, [0] * n, []
    clock = 0

    def visit(node, parent):
        nonlocal clock
        time[node] = low[node] = clock
        clock += 1
        for v in graph[node]:
            if v == parent:
                continue
            if time[v] == -1:
                visit(v, node)
                low[node] = min(low[node], low[v])
                if low[v] > time[node]:
                    out.append([node, v])
            else:
                low[node] = min(low[node], time[v])

    visit(0, -1)
    return out

print(find_bridges(4, [[0, 1], [1, 2], [2, 0], [1, 3]]))  # [[1, 3]]
print(find_bridges(3, [[0, 1], [1, 2]]))  # [[1, 2], [0, 1]]

# Time Complexity: O(V + E) - one DFS
# Space Complexity: O(V + E) - times, low values and the graph
```

> **Interactive animation:** `code 70-q2`

7. Articulation point in graph (Pro)

Return all nodes whose removal splits the undirected graph, in sorted order, or `[-1]` if there are none.

```text
0-1, 1-4, 4-2, 2-3, 4-3 -> [1, 4]
```

<a id="23-ordering-connectivity-q7-tarjan-with-and-a-rule-for-the-root"></a>

#### 1. Tarjan with >= and a rule for the root **T(V + E), S(V + E)**

If a child cannot get **above** the node, it depends on it: `low[child] >= time[node]`. Equal counts here too, because a way back to the node itself does not help when the node is gone. The root has nothing above it, so it counts only if it has at least two DFS children.

```javascript
// Approach: Tarjan with >= and a rule for the root
function articulationPoints(n, edges) {
    const graph = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) { graph[a].push(b); graph[b].push(a); }
    const time = Array(n).fill(-1), low = Array(n).fill(0), points = new Set();
    let clock = 0;
    const visit = (node, parent) => {
        time[node] = low[node] = clock++;
        let children = 0;
        for (const v of graph[node]) {
            if (v === parent) continue;
            if (time[v] === -1) {
                children++;
                visit(v, node);
                low[node] = Math.min(low[node], low[v]);
                if (parent !== -1 && low[v] >= time[node]) points.add(node);
            } else {
                low[node] = Math.min(low[node], time[v]);
            }
        }
        if (parent === -1 && children > 1) points.add(node);
    };
    for (let v = 0; v < n; v++) if (time[v] === -1) visit(v, -1);
    return points.size ? [...points].sort((a, b) => a - b) : [-1];
}

console.log(articulationPoints(5, [[0, 1], [1, 4], [4, 2], [2, 3], [4, 3]]));  // [ 1, 4 ]
console.log(articulationPoints(3, [[0, 1], [1, 2], [2, 0]]));  // [ -1 ]

// Time Complexity: O(V + E) - one DFS
// Space Complexity: O(V + E) - times, low values and the graph
```

```python
# Approach: Tarjan with >= and a rule for the root
def articulation_points(n, edges):
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    time, low, points = [-1] * n, [0] * n, set()
    clock = 0

    def visit(node, parent):
        nonlocal clock
        time[node] = low[node] = clock
        clock += 1
        children = 0
        for v in graph[node]:
            if v == parent:
                continue
            if time[v] == -1:
                children += 1
                visit(v, node)
                low[node] = min(low[node], low[v])
                if parent != -1 and low[v] >= time[node]:
                    points.add(node)
            else:
                low[node] = min(low[node], time[v])
        if parent == -1 and children > 1:
            points.add(node)

    for v in range(n):
        if time[v] == -1:
            visit(v, -1)
    return sorted(points) if points else [-1]

print(articulation_points(5, [[0, 1], [1, 4], [4, 2], [2, 3], [4, 3]]))  # [1, 4]
print(articulation_points(3, [[0, 1], [1, 2], [2, 0]]))  # [-1]

# Time Complexity: O(V + E) - one DFS
# Space Complexity: O(V + E) - times, low values and the graph
```

> **Interactive animation:** `code 70-q3`

<a id="24-shortest-path"></a>

## 24. Shortest Path

### Theory

"Shortest" has several meanings, and each has its own algorithm. The type of the weights decides which one you need.

- **BFS, equal weights** `O(V + E)` <!-- great -->
- **Dijkstra** `O(E log V)` <!-- good -->
- **Bellman-Ford** `O(V * E)` <!-- bad -->
- **Floyd-Warshall** `O(V^3)` <!-- bad -->

1. **All edges cost the same**: BFS.
2. **Weights of zero or more**: Dijkstra. Always continue with the closest node that is not finished.
3. **Negative weights**: Bellman-Ford. Relax all edges `V - 1` times. If something still improves, there is a negative cycle.
4. **Between all pairs**: Floyd-Warshall. Allow one more node as a stop in each round.
5. **Another meaning of cost**: the largest edge on the way, or the highest cell. Dijkstra still works, as long as the cost never gets smaller along a path.

<a id="24-shortest-path-why-dijkstra-is-right"></a>

#### Why Dijkstra is right

1. The heap gives the node with the smallest distance so far.
2. Every other way to this node must go over a node that is even farther away.
3. With weights of zero or more, a longer way can never become shorter again. So the distance is final.
4. A negative edge destroys exactly this argument.

```javascript
class Heap {
    constructor(less) { this.less = less; this.a = []; }
    get size() { return this.a.length; }
    peek() { return this.a[0]; }
    push(x) {
        const a = this.a;
        let i = a.push(x) - 1;
        for (let p = (i - 1) >> 1; i > 0 && this.less(a[i], a[p]); i = p, p = (i - 1) >> 1) [a[i], a[p]] = [a[p], a[i]];
    }
    pop() {
        const a = this.a, top = a[0], last = a.pop();
        if (a.length) {
            a[0] = last;
            for (let i = 0; ; ) {
                let c = 2 * i + 1;
                if (c + 1 < a.length && this.less(a[c + 1], a[c])) c++;
                if (c >= a.length || !this.less(a[c], a[i])) break;
                [a[i], a[c]] = [a[c], a[i]];
                i = c;
            }
        }
        return top;
    }
}

function firstFinished(graph, start) {
    const dist = Array(graph.length).fill(Infinity), order = [];
    dist[start] = 0;
    const heap = new Heap((a, b) => a[0] < b[0]);
    heap.push([0, start]);
    while (heap.size) {
        const [d, node] = heap.pop();
        if (d > dist[node]) continue;
        order.push([node, d]);
        for (const [v, w] of graph[node]) {
            if (d + w < dist[v]) { dist[v] = d + w; heap.push([d + w, v]); }
        }
    }
    return order;   // nodes in the order in which they become final
}

console.log(firstFinished([[[1, 4], [2, 1]], [[3, 1]], [[1, 2], [3, 5]], []], 0));  // [ [ 0, 0 ], [ 2, 1 ], [ 1, 3 ], [ 3, 4 ] ]
```

```python
import heapq

def first_finished(graph, start):
    dist, order = [float("inf")] * len(graph), []
    dist[start] = 0
    heap = [(0, start)]
    while heap:
        d, node = heapq.heappop(heap)
        if d > dist[node]:
            continue
        order.append([node, d])
        for v, w in graph[node]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(heap, (d + w, v))
    return order   # nodes in the order in which they become final

print(first_finished([[[1, 4], [2, 1]], [[3, 1]], [[1, 2], [3, 5]], []], 0))  # [[0, 0], [2, 1], [1, 3], [3, 4]]
```

> **Interactive animation:** `code 67-c1`

<a id="24-shortest-path-when-the-graph-is-hidden"></a>

#### When the graph is hidden

1. **Find the nodes and edges first.** Write one sentence: "There is an edge from a to b if ..."
2. **Fewest steps, every step costs the same**: BFS.
3. **Weights in a graph without cycles**: relax the edges in topological order. That is linear and allows negative weights.
4. **All shortest ways**: BFS for the distances, then walk back only along edges that lose exactly one step.

```javascript
function oneLetterApart(words) {
    const edges = [];
    for (let i = 0; i < words.length; i++) {
        for (let j = i + 1; j < words.length; j++) {
            let diff = 0;
            for (let k = 0; k < words[i].length; k++) if (words[i][k] !== words[j][k]) diff++;
            if (diff === 1) edges.push([words[i], words[j]]);
        }
    }
    return edges;
}

console.log(oneLetterApart(["hot", "dot", "dog"]));  // [ [ 'hot', 'dot' ], [ 'dot', 'dog' ] ]
```

```python
def one_letter_apart(words):
    edges = []
    for i in range(len(words)):
        for j in range(i + 1, len(words)):
            diff = 0
            for k in range(len(words[i])):
                if words[i][k] != words[j][k]:
                    diff += 1
            if diff == 1:
                edges.append([words[i], words[j]])
    return edges

print(one_letter_apart(["hot", "dot", "dog"]))  # [['hot', 'dot'], ['dot', 'dog']]
```

> **Interactive animation:** `code 66-c1`

> **Analogy** 🗺️
>
> **Picture it — ink on paper**
>
> Drop ink on a network of straws of different lengths. The ink reaches the nearest end first, then the next one. The moment at which it arrives at a point is the shortest distance. Dijkstra follows the ink.

> **Tip**
>
> Old entries stay in the heap. The line "if the distance is larger than the stored one, skip" removes them, and it saves a lot of work.

> **Warning**
>
> Do not use Dijkstra with negative weights, not even with a single one.

> **Warning**
>
> With 5,000 words, comparing all pairs is slow. Generate the neighbours instead: change each letter to all 26 others and look the result up in a set.

> **Key idea**
>
> Look at the weights first: equal, positive, negative, or all pairs.

### Questions

1. Shortest path in undirected graph with unit weights (Core)

Every edge has the length 1. Return the distance from node 0 to every node, or `-1`.

```text
edges 0-1, 0-3, 3-4, 4-5, 5-6, 1-2, 2-6 -> [0, 1, 2, 1, 2, 3, 3]
```

<a id="24-shortest-path-q1-plain-bfs"></a>

#### 1. Plain BFS **T(V + E), S(V)**

BFS visits the nodes in the order of their distance. So the first time you reach a node is already the shortest way, and no distance is ever corrected.

```javascript
// Approach: Plain BFS
function unitDistances(n, edges) {
    const graph = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) { graph[a].push(b); graph[b].push(a); }
    const dist = Array(n).fill(-1);
    dist[0] = 0;
    const queue = [0];
    for (const node of queue) {
        for (const v of graph[node]) {
            if (dist[v] === -1) {
                dist[v] = dist[node] + 1;
                queue.push(v);
            }
        }
    }
    return dist;
}

console.log(unitDistances(7, [[0, 1], [0, 3], [3, 4], [4, 5], [5, 6], [1, 2], [2, 6]]));
// [
//   0, 1, 2, 1,
//   2, 3, 3
// ]

// Time Complexity: O(V + E) - every node and edge once
// Space Complexity: O(V) - the distances and the queue
```

```python
# Approach: Plain BFS
def unit_distances(n, edges):
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    dist = [-1] * n
    dist[0] = 0
    queue = [0]
    for node in queue:
        for v in graph[node]:
            if dist[v] == -1:
                dist[v] = dist[node] + 1
                queue.append(v)
    return dist

print(unit_distances(7, [[0, 1], [0, 3], [3, 4], [4, 5], [5, 6], [1, 2], [2, 6]]))  # [0, 1, 2, 1, 2, 3, 3]

# Time Complexity: O(V + E) - every node and edge once
# Space Complexity: O(V) - the distances and the queue
```

> **Interactive animation:** `code 66-q6`

2. Shortest path in DAG (Core)

The directed graph has weights and no cycle. Return the shortest distance from node 0 to every node, or `-1`.

```text
0->1 (2), 0->4 (1), 4->5 (4), 4->2 (2), 1->2 (3), 2->3 (6), 5->3 (1) -> [0, 2, 3, 6, 1, 5]
```

<a id="24-shortest-path-q2-relax-in-topological-order"></a>

#### 1. Relax in topological order **T(V + E), S(V + E)**

In topological order, all ways into a node are finished before the node itself is used. So each edge must be tried only once. "Relax" means: if the way over this node is shorter, store it.

```javascript
// Approach: Relax in topological order
function dagDistances(n, edges) {
    const graph = Array.from({ length: n }, () => []);
    const degree = Array(n).fill(0);
    for (const [a, b, w] of edges) { graph[a].push([b, w]); degree[b]++; }
    const order = [];
    for (let v = 0; v < n; v++) if (degree[v] === 0) order.push(v);
    for (const node of order) for (const [v] of graph[node]) if (--degree[v] === 0) order.push(v);
    const dist = Array(n).fill(Infinity);
    dist[0] = 0;
    for (const node of order) {
        for (const [v, w] of graph[node]) {
            if (dist[node] + w < dist[v]) dist[v] = dist[node] + w;
        }
    }
    return dist.map((d) => (d === Infinity ? -1 : d));
}

console.log(dagDistances(6, [[0, 1, 2], [0, 4, 1], [4, 5, 4], [4, 2, 2], [1, 2, 3], [2, 3, 6], [5, 3, 1]]));  // [ 0, 2, 3, 6, 1, 5 ]

// Time Complexity: O(V + E) - every node and edge a constant number of times
// Space Complexity: O(V + E) - the graph, the order and the distances
```

```python
# Approach: Relax in topological order
def dag_distances(n, edges):
    graph = [[] for _ in range(n)]
    degree = [0] * n
    for a, b, w in edges:
        graph[a].append((b, w))
        degree[b] += 1
    order = [v for v in range(n) if degree[v] == 0]
    for node in order:
        for v, _ in graph[node]:
            degree[v] -= 1
            if degree[v] == 0:
                order.append(v)
    dist = [float("inf")] * n
    dist[0] = 0
    for node in order:
        for v, w in graph[node]:
            if dist[node] + w < dist[v]:
                dist[v] = dist[node] + w
    return [-1 if d == float("inf") else d for d in dist]

print(dag_distances(6, [[0, 1, 2], [0, 4, 1], [4, 5, 4], [4, 2, 2], [1, 2, 3], [2, 3, 6], [5, 3, 1]]))  # [0, 2, 3, 6, 1, 5]

# Time Complexity: O(V + E) - every node and edge a constant number of times
# Space Complexity: O(V + E) - the graph, the order and the distances
```

> **Interactive animation:** `code 66-q5`

3. Dijkstra's algorithm (Core)

`graph[u]` lists pairs `[v, weight]`. Return the shortest distance from `start` to every node.

```text
0-1 (1), 0-2 (6), 1-2 (3), start 2 -> [4, 3, 0]
```

<a id="24-shortest-path-q3-heap-of-the-closest-nodes"></a>

#### 1. Heap of the closest nodes **T(E log V), S(V + E)**

Take the closest entry from the heap. For each neighbour, check whether the way over this node is shorter. If yes, store the better distance and push it.

```javascript
// Approach: Heap of the closest nodes
class Heap {
    constructor(less) { this.less = less; this.a = []; }
    get size() { return this.a.length; }
    peek() { return this.a[0]; }
    push(x) {
        const a = this.a;
        let i = a.push(x) - 1;
        for (let p = (i - 1) >> 1; i > 0 && this.less(a[i], a[p]); i = p, p = (i - 1) >> 1) [a[i], a[p]] = [a[p], a[i]];
    }
    pop() {
        const a = this.a, top = a[0], last = a.pop();
        if (a.length) {
            a[0] = last;
            for (let i = 0; ; ) {
                let c = 2 * i + 1;
                if (c + 1 < a.length && this.less(a[c + 1], a[c])) c++;
                if (c >= a.length || !this.less(a[c], a[i])) break;
                [a[i], a[c]] = [a[c], a[i]];
                i = c;
            }
        }
        return top;
    }
}

function dijkstra(graph, start) {
    const dist = Array(graph.length).fill(Infinity);
    dist[start] = 0;
    const heap = new Heap((a, b) => a[0] < b[0]);
    heap.push([0, start]);
    while (heap.size) {
        const [d, node] = heap.pop();
        if (d > dist[node]) continue;
        for (const [v, w] of graph[node]) {
            if (d + w < dist[v]) {
                dist[v] = d + w;
                heap.push([dist[v], v]);
            }
        }
    }
    return dist;
}

console.log(dijkstra([[[1, 1], [2, 6]], [[0, 1], [2, 3]], [[0, 6], [1, 3]]], 2));  // [ 4, 3, 0 ]

// Time Complexity: O(E log V) - every edge may push one entry
// Space Complexity: O(V + E) - distances and heap
```

```python
# Approach: Heap of the closest nodes
import heapq

def dijkstra(graph, start):
    dist = [float("inf")] * len(graph)
    dist[start] = 0
    heap = [(0, start)]
    while heap:
        d, node = heapq.heappop(heap)
        if d > dist[node]:
            continue
        for v, w in graph[node]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(heap, (dist[v], v))
    return dist

print(dijkstra([[[1, 1], [2, 6]], [[0, 1], [2, 3]], [[0, 6], [1, 3]]], 2))  # [4, 3, 0]

# Time Complexity: O(E log V) - every edge may push one entry
# Space Complexity: O(V + E) - distances and heap
```

> **Interactive animation:** `code 67-q1`

4. Path with minimum effort (Core)

Go from the top left to the bottom right corner. The effort of a path is the **largest** height difference between two cells next to each other on it. Return the smallest possible effort.

```text
1 2 2
3 8 2     -> 2   (1, 3, 5, 3, 5)
5 3 5
```

<a id="24-shortest-path-q4-dijkstra-with-largest-instead-of-sum"></a>

#### 1. Dijkstra with "largest" instead of "sum" **T(N * M log(N * M)), S(N * M)**

The cost of a path is `max(cost so far, new difference)`. This value never gets smaller along a path, so the argument of Dijkstra still holds. Only one line is different.

```javascript
// Approach: Dijkstra with "largest" instead of "sum"
class Heap {
    constructor(less) { this.less = less; this.a = []; }
    get size() { return this.a.length; }
    peek() { return this.a[0]; }
    push(x) {
        const a = this.a;
        let i = a.push(x) - 1;
        for (let p = (i - 1) >> 1; i > 0 && this.less(a[i], a[p]); i = p, p = (i - 1) >> 1) [a[i], a[p]] = [a[p], a[i]];
    }
    pop() {
        const a = this.a, top = a[0], last = a.pop();
        if (a.length) {
            a[0] = last;
            for (let i = 0; ; ) {
                let c = 2 * i + 1;
                if (c + 1 < a.length && this.less(a[c + 1], a[c])) c++;
                if (c >= a.length || !this.less(a[c], a[i])) break;
                [a[i], a[c]] = [a[c], a[i]];
                i = c;
            }
        }
        return top;
    }
}

function minEffort(heights) {
    const n = heights.length, m = heights[0].length;
    const effort = heights.map((row) => row.map(() => Infinity));
    effort[0][0] = 0;
    const heap = new Heap((a, b) => a[0] < b[0]);
    heap.push([0, 0, 0]);
    while (heap.size) {
        const [e, r, c] = heap.pop();
        if (r === n - 1 && c === m - 1) return e;
        if (e > effort[r][c]) continue;
        for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
            if (nr < 0 || nc < 0 || nr === n || nc === m) continue;
            const cost = Math.max(e, Math.abs(heights[r][c] - heights[nr][nc]));
            if (cost < effort[nr][nc]) {
                effort[nr][nc] = cost;
                heap.push([cost, nr, nc]);
            }
        }
    }
    return 0;
}

console.log(minEffort([[1, 2, 2], [3, 8, 2], [5, 3, 5]]));  // 2

// Time Complexity: O(N * M log(N * M)) - every cell may push four entries
// Space Complexity: O(N * M) - the efforts and the heap
```

```python
# Approach: Dijkstra with "largest" instead of "sum"
import heapq

def min_effort(heights):
    n, m = len(heights), len(heights[0])
    effort = [[float("inf")] * m for _ in range(n)]
    effort[0][0] = 0
    heap = [(0, 0, 0)]
    while heap:
        e, r, c = heapq.heappop(heap)
        if r == n - 1 and c == m - 1:
            return e
        if e > effort[r][c]:
            continue
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if nr < 0 or nc < 0 or nr == n or nc == m:
                continue
            cost = max(e, abs(heights[r][c] - heights[nr][nc]))
            if cost < effort[nr][nc]:
                effort[nr][nc] = cost
                heapq.heappush(heap, (cost, nr, nc))
    return 0

print(min_effort([[1, 2, 2], [3, 8, 2], [5, 3, 5]]))  # 2

# Time Complexity: O(N * M log(N * M)) - every cell may push four entries
# Space Complexity: O(N * M) - the efforts and the heap
```

> **Interactive animation:** `code 67-q4`

5. Cheapest flight within K stops (Pro)

`flights[i] = [from, to, price]`. Return the cheapest price from `src` to `dst` with at most `k` stops, or `-1`.

```text
0->1 (100), 1->2 (100), 2->0 (100), 1->3 (600), 2->3 (200), 0 to 3, k = 1 -> 700
```

<a id="24-shortest-path-q5-one-round-per-flight"></a>

#### 1. One round per flight **T(K * E), S(V)**

Dijkstra is not safe here: a cheaper way may have too many stops. Instead work in rounds. After round `r` the list holds the best prices with at most `r` flights. Use a **copy** of the last round for reading, or one round would use several flights.

```javascript
// Approach: One round per flight
function cheapest(n, flights, src, dst, k) {
    let price = Array(n).fill(Infinity);
    price[src] = 0;
    for (let round = 0; round <= k; round++) {
        const next = [...price];
        for (const [from, to, cost] of flights) {
            if (price[from] + cost < next[to]) next[to] = price[from] + cost;
        }
        price = next;
    }
    return price[dst] === Infinity ? -1 : price[dst];
}

const flights = [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]];
console.log(cheapest(4, flights, 0, 3, 1));  // 700
console.log(cheapest(4, flights, 0, 3, 2));  // 400
console.log(cheapest(4, flights, 0, 3, 0));  // -1

// Time Complexity: O(K * E) - k + 1 rounds over all flights
// Space Complexity: O(V) - two price lists
```

```python
# Approach: One round per flight
def cheapest(n, flights, src, dst, k):
    price = [float("inf")] * n
    price[src] = 0
    for _ in range(k + 1):
        following = price[:]
        for start, to, cost in flights:
            if price[start] + cost < following[to]:
                following[to] = price[start] + cost
        price = following
    return -1 if price[dst] == float("inf") else price[dst]

flights = [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]]
print(cheapest(4, flights, 0, 3, 1))  # 700
print(cheapest(4, flights, 0, 3, 2))  # 400
print(cheapest(4, flights, 0, 3, 0))  # -1

# Time Complexity: O(K * E) - k + 1 rounds over all flights
# Space Complexity: O(V) - two price lists
```

> **Interactive animation:** `code 67-q5`

6. Bellman ford algorithm (Pro)

The directed graph may have negative weights. Return the shortest distances from `src`, or `[-1]` if a negative cycle can be reached.

```text
3->2 (6), 5->3 (1), 0->1 (5), 1->5 (-3), 1->2 (-2), 3->4 (-2), 2->4 (3), src 0 -> [0, 5, 3, 3, 1, 2]
```

<a id="24-shortest-path-q6-relax-all-edges-v-1-times"></a>

#### 1. Relax all edges V - 1 times **T(V * E), S(V)**

A shortest path has at most `V - 1` edges. After round `r`, all paths with up to `r` edges are considered. So `V - 1` rounds are enough. If one more round still improves something, you can go around a cycle and get cheaper forever.

```javascript
// Approach: Relax all edges V - 1 times
function bellmanFord(n, edges, src) {
    const dist = Array(n).fill(Infinity);
    dist[src] = 0;
    for (let round = 1; round <= n; round++) {
        let changed = false;
        for (const [a, b, w] of edges) {
            if (dist[a] + w < dist[b]) {
                dist[b] = dist[a] + w;
                changed = true;
            }
        }
        if (!changed) return dist;
    }
    return [-1];
}

console.log(bellmanFord(6, [[3, 2, 6], [5, 3, 1], [0, 1, 5], [1, 5, -3], [1, 2, -2], [3, 4, -2], [2, 4, 3]], 0));  // [ 0, 5, 3, 3, 1, 2 ]
console.log(bellmanFord(2, [[0, 1, -1], [1, 0, -1]], 0));  // [ -1 ]

// Time Complexity: O(V * E) - v rounds over all edges
// Space Complexity: O(V) - the distances
```

```python
# Approach: Relax all edges V - 1 times
def bellman_ford(n, edges, src):
    dist = [float("inf")] * n
    dist[src] = 0
    for _ in range(n):
        changed = False
        for a, b, w in edges:
            if dist[a] + w < dist[b]:
                dist[b] = dist[a] + w
                changed = True
        if not changed:
            return dist
    return [-1]

print(bellman_ford(6, [[3, 2, 6], [5, 3, 1], [0, 1, 5], [1, 5, -3], [1, 2, -2], [3, 4, -2], [2, 4, 3]], 0))  # [0, 5, 3, 3, 1, 2]
print(bellman_ford(2, [[0, 1, -1], [1, 0, -1]], 0))  # [-1]

# Time Complexity: O(V * E) - v rounds over all edges
# Space Complexity: O(V) - the distances
```

> **Interactive animation:** `code 67-q8`

7. Floyd warshall algorithm (Pro)

`matrix[i][j]` is the weight of the edge from `i` to `j`, or `-1` if there is none. Change it into the matrix of the shortest distances.

```text
 0  1 43        0 1 7
 1  0  6   ->   1 0 6
-1 -1  0       -1 -1 0
```

<a id="24-shortest-path-q7-allow-one-more-stop-per-round"></a>

#### 1. Allow one more stop per round **T(V^3), S(1)**

In round `k`, ways may also use node `k` as a stop. For each pair, compare the known way with the way over `k`. `k` must be the **outer** loop: the ways to `k` and from `k` must be finished for all earlier stops.

```javascript
// Approach: Allow one more stop per round
function floydWarshall(matrix) {
    const n = matrix.length;
    const dist = matrix.map((row) => row.map((w) => (w === -1 ? Infinity : w)));
    for (let k = 0; k < n; k++) {
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                const over = dist[i][k] + dist[k][j];
                if (over < dist[i][j]) dist[i][j] = over;
            }
        }
    }
    return dist.map((row) => row.map((d) => (d === Infinity ? -1 : d)));
}

console.log(floydWarshall([[0, 1, 43], [1, 0, 6], [-1, -1, 0]]));  // [ [ 0, 1, 7 ], [ 1, 0, 6 ], [ -1, -1, 0 ] ]

// Time Complexity: O(V^3) - three nested loops
// Space Complexity: O(1) - in place
```

```python
# Approach: Allow one more stop per round
def floyd_warshall(matrix):
    n, inf = len(matrix), float("inf")
    dist = [[inf if w == -1 else w for w in row] for row in matrix]
    for k in range(n):
        for i in range(n):
            for j in range(n):
                over = dist[i][k] + dist[k][j]
                if over < dist[i][j]:
                    dist[i][j] = over
    return [[-1 if d == inf else d for d in row] for row in dist]

print(floyd_warshall([[0, 1, 43], [1, 0, 6], [-1, -1, 0]]))  # [[0, 1, 7], [1, 0, 6], [-1, -1, 0]]

# Time Complexity: O(V^3) - three nested loops
# Space Complexity: O(1) - in place
```

> **Tip**
>
> A negative number on the diagonal at the end means that the node lies on a negative cycle.

> **Interactive animation:** `code 67-q9`

8. Word ladder I (Pro)

Change `begin` into `end`, one letter at a time. Every word in between must be in the list. Return the number of words in the shortest chain, including both ends, or `0`.

```text
hit -> cog with [hot, dot, dog, lot, log, cog] -> 5   (hit hot dot dog cog)
```

<a id="24-shortest-path-q8-bfs-over-words"></a>

#### 1. BFS over words **T(N * L * 26), S(N * L)**

Words are nodes, one changed letter is an edge. BFS finds the shortest chain. To find the neighbours, change each letter to all others and look in the set. Remove a word from the set when you use it: that is the visited mark.

```javascript
// Approach: BFS over words
function ladderLength(begin, end, words) {
    const left = new Set(words);
    const queue = [[begin, 1]];
    for (const [word, steps] of queue) {
        if (word === end) return steps;
        for (let i = 0; i < word.length; i++) {
            for (const ch of "abcdefghijklmnopqrstuvwxyz") {
                const next = word.slice(0, i) + ch + word.slice(i + 1);
                if (left.has(next)) {
                    left.delete(next);
                    queue.push([next, steps + 1]);
                }
            }
        }
    }
    return 0;
}

console.log(ladderLength("hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]));  // 5
console.log(ladderLength("hit", "cog", ["hot", "dot"]));  // 0

// Time Complexity: O(N * L * 26) - n words of length l, 26 changes for each letter
// Space Complexity: O(N * L) - the set and the queue
```

```python
# Approach: BFS over words
def ladder_length(begin, end, words):
    left = set(words)
    left.discard(begin)
    queue = [(begin, 1)]
    for word, steps in queue:
        if word == end:
            return steps
        for i in range(len(word)):
            for ch in "abcdefghijklmnopqrstuvwxyz":
                changed = word[:i] + ch + word[i + 1:]
                if changed in left:
                    left.remove(changed)
                    queue.append((changed, steps + 1))
    return 0

print(ladder_length("hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]))  # 5
print(ladder_length("hit", "cog", ["hot", "dot"]))  # 0

# Time Complexity: O(N * L * 26) - n words of length l, 26 changes for each letter
# Space Complexity: O(N * L) - the set and the queue
```

> **Interactive animation:** `code 66-q7`

9. Word ladder II (Pro)

Return **all** shortest chains from `begin` to `end`.

```text
hit -> cog -> [hit, hot, dot, dog, cog] and [hit, hot, lot, log, cog]
```

<a id="24-shortest-path-q9-bfs-for-the-steps-dfs-backwards"></a>

#### 1. BFS for the steps, DFS backwards **T(N * L * 26 + A), S(N * L)**

First store for each word its distance from `begin`. Then go backwards from `end`: a neighbour is on a shortest chain exactly if its distance is one smaller. Walking backwards avoids all dead ends, because every step leads to the start.

```javascript
// Approach: BFS for the steps, DFS backwards
function findLadders(begin, end, words) {
    const all = new Set(words), dist = new Map([[begin, 0]]);
    const neighbours = (word) => {
        const out = [];
        for (let i = 0; i < word.length; i++) {
            for (const ch of "abcdefghijklmnopqrstuvwxyz") {
                const next = word.slice(0, i) + ch + word.slice(i + 1);
                if (next !== word && (all.has(next) || next === begin)) out.push(next);
            }
        }
        return out;
    };
    const queue = [begin];
    for (const word of queue) {
        for (const next of neighbours(word)) {
            if (!dist.has(next)) { dist.set(next, dist.get(word) + 1); queue.push(next); }
        }
    }
    const out = [];
    const back = (word, path) => {
        if (word === begin) { out.push([...path].reverse()); return; }
        for (const before of neighbours(word)) {
            if (dist.get(before) === dist.get(word) - 1) back(before, [...path, before]);
        }
    };
    if (dist.has(end)) back(end, [end]);
    return out;
}

for (const chain of findLadders("hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"])) console.log(chain.join(" "));
// hit hot dot dog cog
// hit hot lot log cog

// Time Complexity: O(N * L * 26 + A) - the BFS, plus a for the size of the answer
// Space Complexity: O(N * L) - the distance of each word
```

```python
# Approach: BFS for the steps, DFS backwards
def find_ladders(begin, end, words):
    everything, dist = set(words), {begin: 0}

    def neighbours(word):
        out = []
        for i in range(len(word)):
            for ch in "abcdefghijklmnopqrstuvwxyz":
                changed = word[:i] + ch + word[i + 1:]
                if changed != word and (changed in everything or changed == begin):
                    out.append(changed)
        return out

    queue = [begin]
    for word in queue:
        for following in neighbours(word):
            if following not in dist:
                dist[following] = dist[word] + 1
                queue.append(following)
    out = []

    def back(word, path):
        if word == begin:
            out.append(path[::-1])
            return
        for before in neighbours(word):
            if dist.get(before) == dist[word] - 1:
                back(before, path + [before])

    if end in dist:
        back(end, [end])
    return out

for chain in find_ladders("hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]):
    print(" ".join(chain))
# hit hot dot dog cog
# hit hot lot log cog



# Time Complexity: O(N * L * 26 + A) - the BFS, plus a for the size of the answer
# Space Complexity: O(N * L) - the distance of each word
```

> **Interactive animation:** `code 66-q8`

<a id="25-dsu-mst"></a>

## 25. DSU / MST

### Theory

Questions about groups that grow. A disjoint set joins groups while you read the input, and it always knows how many there are and how large they are.

1. **Number of groups**: start with `n` and subtract 1 for each successful `union`.
2. **Size of a group**: stored at the leader.
3. **Things that are not numbers**: give each cell, email or row an index first. The cell `(r, c)` becomes `r * columns + c`.
4. **Choose the right things to connect.** Sometimes the nodes are not the obvious objects, but the rows and columns.

```javascript
class DisjointSet {
    constructor(n) { this.parent = Array.from({ length: n }, (_, i) => i); this.size = Array(n).fill(1); }
    find(x) { return this.parent[x] === x ? x : (this.parent[x] = this.find(this.parent[x])); }
    union(a, b) {
        a = this.find(a); b = this.find(b);
        if (a === b) return false;
        if (this.size[a] < this.size[b]) [a, b] = [b, a];
        this.parent[b] = a; this.size[a] += this.size[b];
        return true;
    }
}

function groupsOverTime(n, pairs) {
    const ds = new DisjointSet(n), counts = [];
    let groups = n;
    for (const [a, b] of pairs) {
        if (ds.union(a, b)) groups--;
        counts.push(groups);
    }
    return counts;
}

console.log(groupsOverTime(5, [[0, 1], [2, 3], [0, 1], [1, 2]]));  // [ 4, 3, 3, 2 ]
```

```python
class DisjointSet:
    def __init__(self, n):
        self.parent = list(range(n))
        self.size = [1] * n

    def find(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a, b):
        a, b = self.find(a), self.find(b)
        if a == b:
            return False
        if self.size[a] < self.size[b]:
            a, b = b, a
        self.parent[b] = a
        self.size[a] += self.size[b]
        return True

def groups_over_time(n, pairs):
    ds, counts = DisjointSet(n), []
    groups = n
    for a, b in pairs:
        if ds.union(a, b):
            groups -= 1
        counts.append(groups)
    return counts

print(groups_over_time(5, [[0, 1], [2, 3], [0, 1], [1, 2]]))  # [4, 3, 3, 2]
```

> **Interactive animation:** `code 69-c1`

<a id="25-dsu-mst-how-a-disjoint-set-works"></a>

#### How a disjoint set works

1. **Parent**: every item points to a parent. An item that points to itself is the **leader** of its group.
2. **Find**: walk up to the leader. On the way back, let every visited item point directly to the leader (path compression).
3. **Union**: find both leaders. If they differ, hang the smaller group under the larger one.
4. **Cost**: with both tricks each operation is almost `O(1)`.

<a id="25-dsu-mst-minimum-spanning-trees"></a>

#### Minimum spanning trees

1. A **spanning tree** contains all `V` nodes, exactly `V - 1` edges, and no cycle.
2. The **minimum spanning tree** (MST) is the one with the smallest total weight. There may be several with the same weight.
3. **Cut rule**: divide the nodes into two groups in any way. The cheapest edge between the groups belongs to some MST. Both algorithms use this rule.
4. **Prim** grows one tree. It always adds the cheapest edge that leads to a new node, with a heap.
5. **Kruskal** sorts all edges and takes each one that does not close a cycle. A disjoint set answers the cycle question.

```text
edges: 0-1 (2), 0-3 (6), 1-2 (3), 1-3 (8), 1-4 (5), 2-4 (7)

    0 --2-- 1 --3-- 2
    |       |
    6       5             MST: 2 + 3 + 5 + 6 = 16
    |       |
    3       4
```

> **Analogy** 🗺️
>
> **Picture it — friends of friends**
>
> When two people become friends, their whole groups become one group. You do not have to tell everybody. It is enough that one leader accepts the other as the new leader.

> **Tip**
>
> If edges only get **added**, use a disjoint set. If you need paths or distances, use BFS or DFS.

> **Warning**
>
> Compare leaders with `find(a) === find(b)`. Comparing `parent[a]` directly is wrong, because the parent may not be the leader.

> **Warning**
>
> An MST gives the smallest total weight, not the shortest way between two nodes. Dijkstra and MST are different questions.

> **Key idea**
>
> Give everything an index, join the groups, count or measure the leaders.

### Questions

1. Disjoint Set (Core)

Build a structure with `union(a, b)`, which joins two groups, and `find(x)`, which returns the leader of a group.

```text
union 0-1, union 2-3, same(1, 2) -> false, union 1-3, same(0, 2) -> true
```

<a id="25-dsu-mst-q1-union-by-size-and-path-compression"></a>

#### 1. Union by size and path compression **T(1), S(N)**

Each group is a tree, and the root is its leader. Two improvements keep the trees flat: hang the **smaller** tree under the larger one, and during `find` hang every visited node directly under the leader.

```javascript
// Approach: Union by size and path compression
class DisjointSets {
    constructor(n) {
        this.parent = Array.from({ length: n }, (_, i) => i);
        this.size = Array(n).fill(1);
    }
    find(x) {
        if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]);
        return this.parent[x];
    }
    union(a, b) {
        let big = this.find(a), small = this.find(b);
        if (big === small) return false;
        if (this.size[big] < this.size[small]) [big, small] = [small, big];
        this.parent[small] = big;
        this.size[big] += this.size[small];
        return true;
    }
    same(a, b) { return this.find(a) === this.find(b); }
}

const ds = new DisjointSets(4);
ds.union(0, 1);
ds.union(2, 3);
const before = ds.same(1, 2);
ds.union(1, 3);
console.log([before, ds.same(0, 2), ds.union(0, 3)]);  // [ false, true, false ]

// Time Complexity: O(1) - per operation, almost constant on average
// Space Complexity: O(N) - parent and size of each node
```

```python
# Approach: Union by size and path compression
class DisjointSets:
    def __init__(self, n):
        self.parent = list(range(n))
        self.size = [1] * n

    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]

    def union(self, a, b):
        big, small = self.find(a), self.find(b)
        if big == small:
            return False
        if self.size[big] < self.size[small]:
            big, small = small, big
        self.parent[small] = big
        self.size[big] += self.size[small]
        return True

    def same(self, a, b):
        return self.find(a) == self.find(b)

ds = DisjointSets(4)
ds.union(0, 1)
ds.union(2, 3)
before = ds.same(1, 2)
ds.union(1, 3)
print([before, ds.same(0, 2), ds.union(0, 3)])  # [False, True, False]

# Time Complexity: O(1) - per operation, almost constant on average
# Space Complexity: O(N) - parent and size of each node
```

> **Interactive animation:** `code 68-q1`

2. Find the MST weight (Core)

Return the total weight of a minimum spanning tree of a connected, undirected graph.

```text
n = 5: 0-1 (2), 0-3 (6), 1-2 (3), 1-3 (8), 1-4 (5), 2-4 (7) -> 16
```

<a id="25-dsu-mst-q2-prim-grow-one-tree"></a>

#### 1. Prim: grow one tree **T(E log V), S(V + E)**

Start at node 0. The heap holds all edges that leave the tree. Take the cheapest. If it leads to a new node, add its weight and push the edges of this node.

```javascript
// Approach: Prim: grow one tree
class Heap {
    constructor(less) { this.less = less; this.a = []; }
    get size() { return this.a.length; }
    peek() { return this.a[0]; }
    push(x) {
        const a = this.a;
        let i = a.push(x) - 1;
        for (let p = (i - 1) >> 1; i > 0 && this.less(a[i], a[p]); i = p, p = (i - 1) >> 1) [a[i], a[p]] = [a[p], a[i]];
    }
    pop() {
        const a = this.a, top = a[0], last = a.pop();
        if (a.length) {
            a[0] = last;
            for (let i = 0; ; ) {
                let c = 2 * i + 1;
                if (c + 1 < a.length && this.less(a[c + 1], a[c])) c++;
                if (c >= a.length || !this.less(a[c], a[i])) break;
                [a[i], a[c]] = [a[c], a[i]];
                i = c;
            }
        }
        return top;
    }
}

function mstWeight(n, edges) {
    const graph = Array.from({ length: n }, () => []);
    for (const [a, b, w] of edges) { graph[a].push([b, w]); graph[b].push([a, w]); }
    const inTree = Array(n).fill(false);
    const heap = new Heap((a, b) => a[0] < b[0]);
    heap.push([0, 0]);
    let total = 0;
    while (heap.size) {
        const [w, node] = heap.pop();
        if (inTree[node]) continue;
        inTree[node] = true;
        total += w;
        for (const [v, weight] of graph[node]) {
            if (!inTree[v]) heap.push([weight, v]);
        }
    }
    return total;
}

console.log(mstWeight(5, [[0, 1, 2], [0, 3, 6], [1, 2, 3], [1, 3, 8], [1, 4, 5], [2, 4, 7]]));  // 16

// Time Complexity: O(E log V) - every edge may enter the heap
// Space Complexity: O(V + E) - the graph, the marks and the heap
```

```python
# Approach: Prim: grow one tree
import heapq

def mst_weight(n, edges):
    graph = [[] for _ in range(n)]
    for a, b, w in edges:
        graph[a].append((b, w))
        graph[b].append((a, w))
    in_tree = [False] * n
    heap = [(0, 0)]
    total = 0
    while heap:
        w, node = heapq.heappop(heap)
        if in_tree[node]:
            continue
        in_tree[node] = True
        total += w
        for v, weight in graph[node]:
            if not in_tree[v]:
                heapq.heappush(heap, (weight, v))
    return total

print(mst_weight(5, [[0, 1, 2], [0, 3, 6], [1, 2, 3], [1, 3, 8], [1, 4, 5], [2, 4, 7]]))  # 16

# Time Complexity: O(E log V) - every edge may enter the heap
# Space Complexity: O(V + E) - the graph, the marks and the heap
```

<a id="25-dsu-mst-q2-kruskal-cheapest-edges-first"></a>

#### 2. Kruskal: cheapest edges first **T(E log E), S(V)**

Sort the edges by weight. Take an edge if its ends are in different groups, and join the groups. If they are in the same group, the edge would close a cycle.

```javascript
// Approach: Kruskal: cheapest edges first
class DisjointSet {
    constructor(n) { this.parent = Array.from({ length: n }, (_, i) => i); this.size = Array(n).fill(1); }
    find(x) { return this.parent[x] === x ? x : (this.parent[x] = this.find(this.parent[x])); }
    union(a, b) {
        a = this.find(a); b = this.find(b);
        if (a === b) return false;
        if (this.size[a] < this.size[b]) [a, b] = [b, a];
        this.parent[b] = a; this.size[a] += this.size[b];
        return true;
    }
}

function mstWeight(n, edges) {
    const groups = new DisjointSet(n);
    edges.sort((a, b) => a[2] - b[2]);
    let total = 0;
    for (const [a, b, w] of edges) {
        if (groups.union(a, b)) total += w;
    }
    return total;
}

console.log(mstWeight(5, [[0, 1, 2], [0, 3, 6], [1, 2, 3], [1, 3, 8], [1, 4, 5], [2, 4, 7]]));  // 16

// Time Complexity: O(E log E) - sorting dominates
// Space Complexity: O(V) - the disjoint set
```

```python
# Approach: Kruskal: cheapest edges first
class DisjointSet:
    def __init__(self, n):
        self.parent = list(range(n))
        self.size = [1] * n

    def find(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a, b):
        a, b = self.find(a), self.find(b)
        if a == b:
            return False
        if self.size[a] < self.size[b]:
            a, b = b, a
        self.parent[b] = a
        self.size[a] += self.size[b]
        return True

def mst_weight(n, edges):
    groups = DisjointSet(n)
    edges.sort(key=lambda e: e[2])
    total = 0
    for a, b, w in edges:
        if groups.union(a, b):
            total += w
    return total

print(mst_weight(5, [[0, 1, 2], [0, 3, 6], [1, 2, 3], [1, 3, 8], [1, 4, 5], [2, 4, 7]]))  # 16

# Time Complexity: O(E log E) - sorting dominates
# Space Complexity: O(V) - the disjoint set
```

> **Interactive animation:** `code 68-q2`

3. Number of operations to make network connected (Core)

There are `n` computers with cables. In one operation you may take a cable and connect two other computers with it. Return the fewest operations to connect all, or `-1`.

```text
n = 4, cables 0-1, 0-2, 1-2 -> 1      n = 6, 0-1, 0-2, 0-3, 1-2 -> -1
```

<a id="25-dsu-mst-q3-count-the-groups"></a>

#### 1. Count the groups **T(E), S(V)**

Connecting `g` groups takes `g - 1` cables. There are enough cables exactly when there are at least `n - 1` of them in total: every cable that is not needed inside a group can be moved.

```javascript
// Approach: Count the groups
class DisjointSet {
    constructor(n) { this.parent = Array.from({ length: n }, (_, i) => i); this.size = Array(n).fill(1); }
    find(x) { return this.parent[x] === x ? x : (this.parent[x] = this.find(this.parent[x])); }
    union(a, b) {
        a = this.find(a); b = this.find(b);
        if (a === b) return false;
        if (this.size[a] < this.size[b]) [a, b] = [b, a];
        this.parent[b] = a; this.size[a] += this.size[b];
        return true;
    }
}

function makeConnected(n, cables) {
    if (cables.length < n - 1) return -1;
    const ds = new DisjointSet(n);
    let groups = n;
    for (const [a, b] of cables) {
        if (ds.union(a, b)) groups--;
    }
    return groups - 1;
}

console.log(makeConnected(4, [[0, 1], [0, 2], [1, 2]]));  // 1
console.log(makeConnected(6, [[0, 1], [0, 2], [0, 3], [1, 2]]));  // -1

// Time Complexity: O(E) - almost constant time per cable
// Space Complexity: O(V) - the disjoint set
```

```python
# Approach: Count the groups
class DisjointSet:
    def __init__(self, n):
        self.parent = list(range(n))
        self.size = [1] * n

    def find(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a, b):
        a, b = self.find(a), self.find(b)
        if a == b:
            return False
        if self.size[a] < self.size[b]:
            a, b = b, a
        self.parent[b] = a
        self.size[a] += self.size[b]
        return True

def make_connected(n, cables):
    if len(cables) < n - 1:
        return -1
    ds = DisjointSet(n)
    groups = n
    for a, b in cables:
        if ds.union(a, b):
            groups -= 1
    return groups - 1

print(make_connected(4, [[0, 1], [0, 2], [1, 2]]))  # 1
print(make_connected(6, [[0, 1], [0, 2], [0, 3], [1, 2]]))  # -1

# Time Complexity: O(E) - almost constant time per cable
# Space Complexity: O(V) - the disjoint set
```

> **Interactive animation:** `code 69-q1`

4. Number of islands II (Pro)

The grid starts with water only. Cells become land one after another. Return the number of islands after each step.

```text
3 x 3, cells (0,0), (0,1), (1,2), (2,1), (1,1) -> [1, 1, 2, 3, 1]
```

<a id="25-dsu-mst-q4-join-the-new-cell-with-its-neighbours"></a>

#### 1. Join the new cell with its neighbours **T(N * M + Q), S(N * M)**

A new land cell is first an island of its own: plus one. For each neighbour that is land, a successful `union` means that two islands became one: minus one. Ignore a cell that is land already.

```javascript
// Approach: Join the new cell with its neighbours
class DisjointSet {
    constructor(n) { this.parent = Array.from({ length: n }, (_, i) => i); this.size = Array(n).fill(1); }
    find(x) { return this.parent[x] === x ? x : (this.parent[x] = this.find(this.parent[x])); }
    union(a, b) {
        a = this.find(a); b = this.find(b);
        if (a === b) return false;
        if (this.size[a] < this.size[b]) [a, b] = [b, a];
        this.parent[b] = a; this.size[a] += this.size[b];
        return true;
    }
}

function islandsOverTime(n, m, cells) {
    const ds = new DisjointSet(n * m);
    const land = Array(n * m).fill(false);
    const out = [];
    let count = 0;
    for (const [r, c] of cells) {
        const id = r * m + c;
        if (!land[id]) {
            land[id] = true;
            count++;
            for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
                if (nr < 0 || nc < 0 || nr === n || nc === m) continue;
                if (land[nr * m + nc] && ds.union(id, nr * m + nc)) count--;
            }
        }
        out.push(count);
    }
    return out;
}

console.log(islandsOverTime(3, 3, [[0, 0], [0, 1], [1, 2], [2, 1], [1, 1]]));  // [ 1, 1, 2, 3, 1 ]

// Time Complexity: O(N * M + Q) - almost constant time per new cell
// Space Complexity: O(N * M) - the disjoint set and the marks
```

```python
# Approach: Join the new cell with its neighbours
class DisjointSet:
    def __init__(self, n):
        self.parent = list(range(n))
        self.size = [1] * n

    def find(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a, b):
        a, b = self.find(a), self.find(b)
        if a == b:
            return False
        if self.size[a] < self.size[b]:
            a, b = b, a
        self.parent[b] = a
        self.size[a] += self.size[b]
        return True

def islands_over_time(n, m, cells):
    ds = DisjointSet(n * m)
    land = [False] * (n * m)
    out, count = [], 0
    for r, c in cells:
        cell = r * m + c
        if not land[cell]:
            land[cell] = True
            count += 1
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if nr < 0 or nc < 0 or nr == n or nc == m:
                    continue
                if land[nr * m + nc] and ds.union(cell, nr * m + nc):
                    count -= 1
        out.append(count)
    return out

print(islands_over_time(3, 3, [[0, 0], [0, 1], [1, 2], [2, 1], [1, 1]]))  # [1, 1, 2, 3, 1]

# Time Complexity: O(N * M + Q) - almost constant time per new cell
# Space Complexity: O(N * M) - the disjoint set and the marks
```

> **Interactive animation:** `code 69-q3`

5. Making a large island (Pro)

You may change at most one `0` to `1` in the `n` by `n` grid. Return the size of the largest possible island.

```text
1 0
0 1     -> 3
```

<a id="25-dsu-mst-q5-sizes-first-then-try-each-zero"></a>

#### 1. Sizes first, then try each zero **T(N^2), S(N^2)**

Join all land cells, so that every island knows its size. Then try each zero: the new island is `1` plus the sizes of the **different** islands around it. Two neighbours may belong to the same island, so collect the leaders in a set.

```javascript
// Approach: Sizes first, then try each zero
class DisjointSet {
    constructor(n) { this.parent = Array.from({ length: n }, (_, i) => i); this.size = Array(n).fill(1); }
    find(x) { return this.parent[x] === x ? x : (this.parent[x] = this.find(this.parent[x])); }
    union(a, b) {
        a = this.find(a); b = this.find(b);
        if (a === b) return false;
        if (this.size[a] < this.size[b]) [a, b] = [b, a];
        this.parent[b] = a; this.size[a] += this.size[b];
        return true;
    }
}

function largestIsland(grid) {
    const n = grid.length, ds = new DisjointSet(n * n);
    const near = (r, c) => [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]].filter(([a, b]) => grid[a]?.[b] === 1);
    for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 1) for (const [a, b] of near(r, c)) ds.union(r * n + c, a * n + b);
        }
    }
    let best = 0;
    for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 1) {
                best = Math.max(best, ds.size[ds.find(r * n + c)]);
            } else {
                const leaders = new Set(near(r, c).map(([a, b]) => ds.find(a * n + b)));
                let total = 1;
                for (const l of leaders) total += ds.size[l];
                best = Math.max(best, total);
            }
        }
    }
    return best;
}

console.log(largestIsland([[1, 0], [0, 1]]));  // 3
console.log(largestIsland([[1, 1], [1, 1]]));  // 4

// Time Complexity: O(N^2) - two passes over the grid
// Space Complexity: O(N^2) - the disjoint set
```

```python
# Approach: Sizes first, then try each zero
class DisjointSet:
    def __init__(self, n):
        self.parent = list(range(n))
        self.size = [1] * n

    def find(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a, b):
        a, b = self.find(a), self.find(b)
        if a == b:
            return False
        if self.size[a] < self.size[b]:
            a, b = b, a
        self.parent[b] = a
        self.size[a] += self.size[b]
        return True

def largest_island(grid):
    n = len(grid)
    ds = DisjointSet(n * n)

    def near(r, c):
        out = []
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= a < n and 0 <= b < n and grid[a][b] == 1:
                out.append((a, b))
        return out

    for r in range(n):
        for c in range(n):
            if grid[r][c] == 1:
                for a, b in near(r, c):
                    ds.union(r * n + c, a * n + b)
    best = 0
    for r in range(n):
        for c in range(n):
            if grid[r][c] == 1:
                best = max(best, ds.size[ds.find(r * n + c)])
            else:
                leaders = {ds.find(a * n + b) for a, b in near(r, c)}
                total = 1
                for leader in leaders:
                    total += ds.size[leader]
                best = max(best, total)
    return best

print(largest_island([[1, 0], [0, 1]]))  # 3
print(largest_island([[1, 1], [1, 1]]))  # 4

# Time Complexity: O(N^2) - two passes over the grid
# Space Complexity: O(N^2) - the disjoint set
```

> **Interactive animation:** `code 69-q4`

<a id="unit-13"></a>

## Unit 13 — Dynamic Programming

Recursion that never solves the same problem twice: states, items, sequences and ranges.

---

<a id="26-state-transition-dp"></a>

## 26. State Transition DP

### Theory

Dynamic programming (DP) is recursion that never solves the same problem twice. If you can write the recursion, you already have most of the solution.

- **Plain recursion** `O(2^N)` <!-- bad -->
- **With memory** `states times choices` <!-- good -->
- **Table** `same time, no call stack` <!-- great -->

<a id="26-state-transition-dp-when-and-how"></a>

#### When and how

1. **When?** The question asks for the number of ways, the best value, or whether something is possible, **and** the same smaller problems return.
2. **State**: the smallest set of values that describes a subproblem, for example the index, or the index and the remaining sum.
3. **Transition**: how the answer of a state comes from smaller states. Usually "try all choices, take the best or add them".
4. **Base case**: the states with an obvious answer.
5. **Complexity** = number of states times the work per state.

<a id="26-state-transition-dp-the-four-steps"></a>

#### The four steps

1. **Recursion**: write the function with all choices.
2. **Memoization**: store each answer in a table and look there first. This is top-down.
3. **Tabulation**: fill the table with loops, from the base case on. This is bottom-up.
4. **Less memory**: keep only the rows or values that the next step needs.

```text
fib(5) without memory: 15 calls            with memory: every value once

            5                              0 1 2 3 4 5
        4       3                          0 1 1 2 3 5
      3   2   2   1                              ^ ^ ^
     2 1 1 0 1 0                           each cell = sum of the two before it
```

```javascript
function fib(n) {
    const memo = new Map();
    const f = (i) => {
        if (i < 2) return i;
        if (memo.has(i)) return memo.get(i);
        const value = f(i - 1) + f(i - 2);
        memo.set(i, value);
        return value;
    };
    return f(n);
}

console.log(fib(6));  // 8
```

```python
def fib(n):
    memo = {}

    def f(i):
        if i < 2:
            return i
        if i in memo:
            return memo[i]
        value = f(i - 1) + f(i - 2)
        memo[i] = value
        return value

    return f(n)

print(fib(6))  # 8
```

> **Interactive animation:** `code 71-c1`

<a id="26-state-transition-dp-one-index"></a>

#### One index

1. **Arrive from behind**: `dp[i]` depends on `dp[i - 1]`, `dp[i - 2]`, and so on.
2. **Take or skip**: take the item and jump over its neighbour, or skip it.
3. **Only the last values matter**, so two variables can replace the whole table.
4. **Circle**: break it into two straight problems, one without the first item and one without the last.

<a id="26-state-transition-dp-the-last-choice-belongs-to-the-state"></a>

#### The last choice belongs to the state

Sometimes the index alone does not describe the situation. If the next choice depends on the last one, the last choice belongs into the state.

1. **State**: day **and** the activity of that day.
2. **Transition**: for each activity, take the best of the other activities of the day before.
3. **Memory**: a day needs only the day before, so one row is enough.

```javascript
function bestExcept(row) {
    return row.map((_, skip) => Math.max(...row.filter((_, i) => i !== skip)));
}

console.log(bestExcept([10, 40, 70]));  // [ 70, 70, 40 ]
```

```python
def best_except(row):
    return [max(x for i, x in enumerate(row) if i != skip) for skip in range(len(row))]

print(best_except([10, 40, 70]))  # [70, 70, 40]
```

> **Interactive animation:** `code 73-c1`

<a id="26-state-transition-dp-grids"></a>

#### Grids

1. **Ways**: add the cells above and to the left.
2. **Obstacles**: a blocked cell has `0` ways or infinite cost.

```text
number of ways, 3 x 3

1  1  1
1  2  3       2 = 1 + 1,  3 = 1 + 2,  6 = 3 + 3
1  3  6
```

<a id="26-state-transition-dp-stocks-two-states-per-day"></a>

#### Stocks: two states per day

1. **States**: `hold` = most money while you own a share, `free` = most money while you own none.
2. **Transitions**: buy (`free -> hold`, minus the price), sell (`hold -> free`, plus the price), or do nothing.
3. **Limits** become an extra part of the state: the number of trades left, or a day of rest.

```text
          buy: - price
   free  -------------->  hold
    ^  \                  /  |
    |   \  nothing       /   | nothing
    |    ------          -----
    +--------------------+
          sell: + price
```

```javascript
function dailyStates(prices) {
    let free = 0, hold = -Infinity;
    const log = [];
    for (const p of prices) {
        [free, hold] = [Math.max(free, hold + p), Math.max(hold, free - p)];
        log.push([free, hold]);
    }
    return log;
}

console.log(dailyStates([5, 1, 4]));  // [ [ 0, -5 ], [ 0, -1 ], [ 3, -1 ] ]
```

```python
def daily_states(prices):
    free, hold = 0, float("-inf")
    log = []
    for p in prices:
        free, hold = max(free, hold + p), max(hold, free - p)
        log.append([free, hold])
    return log

print(daily_states([5, 1, 4]))  # [[0, -5], [0, -1], [3, -1]]
```

> **Interactive animation:** `code 75-c1`

> **Analogy** 🧮
>
> **Picture it — a notebook on your desk**
>
> Somebody asks you "what is 37 * 24?" You calculate and write the result down. When the same question comes again, you only look. DP is nothing more than this notebook.

> **Tip**
>
> Say the state in one sentence: "`dp[i]` is the best value for the first `i` items." If you cannot say it, do not start to code.

> **Warning**
>
> If the state misses something that influences the future, the answers are wrong. In stock problems, for example, you must also know whether you own a share.

> **Warning**
>
> Start `hold` with minus infinity. Starting with `0` would mean that you own a share that you never paid for.

> **Interview**
>
> Show the recursion first, name the repeated subproblems, add the memory, and then offer the table with less memory. This path is worth more than a perfect final formula.

> **Key idea**
>
> State, choices, base case. Then store the answers.

### Questions

1. Frog jump with K distances (Core)

A frog wants to get from the first stone to the last one. One jump goes up to `k` stones far and costs the difference of the two heights. Return the smallest total cost.

```text
[10, 5, 20, 0, 15], k = 2 -> 15      [15, 4, 1, 14, 15], k = 3 -> 2
```

<a id="26-state-transition-dp-q1-look-back-at-k-stones"></a>

#### 1. Look back at k stones **T(N * K), S(N)**

The last jump came from one of the `k` stones before. Try all of them in an inner loop and keep the cheapest. The table must keep the last `k` values.

```javascript
// Approach: Look back at k stones
function frogJumpK(heights, k) {
    const dp = [0];
    for (let i = 1; i < heights.length; i++) {
        let best = Infinity;
        for (let j = Math.max(0, i - k); j < i; j++) {
            best = Math.min(best, dp[j] + Math.abs(heights[i] - heights[j]));
        }
        dp.push(best);
    }
    return dp[dp.length - 1];
}

console.log(frogJumpK([10, 5, 20, 0, 15], 2));  // 15
console.log(frogJumpK([15, 4, 1, 14, 15], 3));  // 2

// Time Complexity: O(N * K) - k options per stone
// Space Complexity: O(N) - the table
```

```python
# Approach: Look back at k stones
def frog_jump_k(heights, k):
    dp = [0]
    for i in range(1, len(heights)):
        best = float("inf")
        for j in range(max(0, i - k), i):
            best = min(best, dp[j] + abs(heights[i] - heights[j]))
        dp.append(best)
    return dp[-1]

print(frog_jump_k([10, 5, 20, 0, 15], 2))  # 15
print(frog_jump_k([15, 4, 1, 14, 15], 3))  # 2

# Time Complexity: O(N * K) - k options per stone
# Space Complexity: O(N) - the table
```

> **Interactive animation:** `code 72-q3`

2. House robber (Core)

The houses stand in a **circle**, so the first and the last one are neighbours. No two neighbours may be robbed. Return the largest amount.

```text
[2, 1, 4, 9] -> 10   (1 + 9)      [1, 5, 2, 1, 6] -> 11
```

<a id="26-state-transition-dp-q2-two-straight-streets"></a>

#### 1. Two straight streets **T(N), S(1)**

The first and the last house cannot both be robbed. So the best plan leaves out at least one of them. On a straight street each house has two choices: skip it and keep the best so far, or rob it and add the best up to two houses before. Solve this twice, once without the last house and once without the first, and take the larger result. A single house is a special case.

```javascript
// Approach: Two straight streets
function robCircle(money) {
    if (money.length === 1) return money[0];
    const robLine = (from, to) => {
        let two = 0, one = 0;
        for (let i = from; i <= to; i++) {
            [two, one] = [one, Math.max(one, two + money[i])];
        }
        return one;
    };
    return Math.max(robLine(0, money.length - 2), robLine(1, money.length - 1));
}

console.log(robCircle([2, 1, 4, 9]));  // 10
console.log(robCircle([1, 5, 2, 1, 6]));  // 11
console.log(robCircle([5]));  // 5

// Time Complexity: O(N) - two passes
// Space Complexity: O(1) - two numbers
```

```python
# Approach: Two straight streets
def rob_circle(money):
    if len(money) == 1:
        return money[0]

    def rob_line(start, end):
        two = one = 0
        for i in range(start, end + 1):
            two, one = one, max(one, two + money[i])
        return one

    return max(rob_line(0, len(money) - 2), rob_line(1, len(money) - 1))

print(rob_circle([2, 1, 4, 9]))  # 10
print(rob_circle([1, 5, 2, 1, 6]))  # 11
print(rob_circle([5]))  # 5

# Time Complexity: O(N) - two passes
# Space Complexity: O(1) - two numbers
```

> **Interactive animation:** `code 72-q5`

3. Ninja's training (Core)

On each day a ninja does one of three activities with different points, but never the same one on two days in a row. Return the largest total.

```text
day 1 [10, 40, 70], day 2 [20, 50, 80], day 3 [30, 60, 90] -> 210   (70 + 50 + 90)
```

<a id="26-state-transition-dp-q3-recursion-with-memory"></a>

#### 1. Recursion with memory **T(N), S(N)**

`best(day, last)` is the best total up to this day, if activity `last` was done on the **next** day. Try all other activities.

```javascript
// Approach: Recursion with memory
function ninjaTraining(points) {
    const memo = new Map();
    const best = (day, last) => {
        if (day < 0) return 0;
        const key = day * 4 + last;
        if (memo.has(key)) return memo.get(key);
        let top = 0;
        for (let task = 0; task < 3; task++) {
            if (task !== last) top = Math.max(top, points[day][task] + best(day - 1, task));
        }
        memo.set(key, top);
        return top;
    };
    return best(points.length - 1, 3);
}

console.log(ninjaTraining([[10, 40, 70], [20, 50, 80], [30, 60, 90]]));  // 210
console.log(ninjaTraining([[70, 40, 10], [180, 20, 5], [200, 60, 30]]));  // 290

// Time Complexity: O(N) - n days, 3 activities, 3 choices
// Space Complexity: O(N) - the memory and the call stack
```

```python
# Approach: Recursion with memory
def ninja_training(points):
    memo = {}

    def best(day, last):
        if day < 0:
            return 0
        key = day * 4 + last
        if key in memo:
            return memo[key]
        top = 0
        for task in range(3):
            if task != last:
                top = max(top, points[day][task] + best(day - 1, task))
        memo[key] = top
        return top

    return best(len(points) - 1, 3)

print(ninja_training([[10, 40, 70], [20, 50, 80], [30, 60, 90]]))  # 210
print(ninja_training([[70, 40, 10], [180, 20, 5], [200, 60, 30]]))  # 290

# Time Complexity: O(N) - n days, 3 activities, 3 choices
# Space Complexity: O(N) - the memory and the call stack
```

<a id="26-state-transition-dp-q3-one-row-per-day"></a>

#### 2. One row per day **T(N), S(1)**

`row[t]` is the best total if today's activity is `t`. The next row comes from it.

```javascript
// Approach: One row per day
function ninjaTraining(points) {
    let row = [0, 0, 0];
    for (const [a, b, c] of points) {
        row = [
            a + Math.max(row[1], row[2]),
            b + Math.max(row[0], row[2]),
            c + Math.max(row[0], row[1]),
        ];
    }
    return Math.max(...row);
}

console.log(ninjaTraining([[10, 40, 70], [20, 50, 80], [30, 60, 90]]));  // 210
console.log(ninjaTraining([[70, 40, 10], [180, 20, 5], [200, 60, 30]]));  // 290

// Time Complexity: O(N) - 9 steps per day
// Space Complexity: O(1) - three numbers
```

```python
# Approach: One row per day
def ninja_training(points):
    row = [0, 0, 0]
    for a, b, c in points:
        row = [
            a + max(row[1], row[2]),
            b + max(row[0], row[2]),
            c + max(row[0], row[1]),
        ]
    return max(row)

print(ninja_training([[10, 40, 70], [20, 50, 80], [30, 60, 90]]))  # 210
print(ninja_training([[70, 40, 10], [180, 20, 5], [200, 60, 30]]))  # 290

# Time Complexity: O(N) - 9 steps per day
# Space Complexity: O(1) - three numbers
```

> **Interactive animation:** `code 73-q1`

4. Unique paths II (Pro)

A robot starts in the top left corner and moves only right or down. Cells with `1` are blocked. Return the number of paths to the bottom right corner.

```text
0 0 0
0 1 0     -> 2
0 0 0
```

<a id="26-state-transition-dp-q4-blocked-cells-have-zero-ways"></a>

#### 1. Blocked cells have zero ways **T(M * N), S(N)**

Each cell gets the ways from above plus the ways from the left. A blocked cell gets `0`, and the zeros spread by themselves. Start the row with one way "above" the first cell.

```javascript
// Approach: Blocked cells have zero ways
function uniquePathsWithWalls(grid) {
    const n = grid[0].length;
    const row = Array(n).fill(0);
    row[0] = 1;
    for (const line of grid) {
        for (let c = 0; c < n; c++) {
            if (line[c] === 1) row[c] = 0;
            else if (c > 0) row[c] += row[c - 1];
        }
    }
    return row[n - 1];
}

console.log(uniquePathsWithWalls([[0, 0, 0], [0, 1, 0], [0, 0, 0]]));  // 2
console.log(uniquePathsWithWalls([[1, 0]]));  // 0

// Time Complexity: O(M * N) - one step per cell
// Space Complexity: O(N) - one row
```

```python
# Approach: Blocked cells have zero ways
def unique_paths_with_walls(grid):
    n = len(grid[0])
    row = [0] * n
    row[0] = 1
    for line in grid:
        for c in range(n):
            if line[c] == 1:
                row[c] = 0
            elif c > 0:
                row[c] += row[c - 1]
    return row[-1]

print(unique_paths_with_walls([[0, 0, 0], [0, 1, 0], [0, 0, 0]]))  # 2
print(unique_paths_with_walls([[1, 0]]))  # 0

# Time Complexity: O(M * N) - one step per cell
# Space Complexity: O(N) - one row
```

> **Interactive animation:** `code 74-q2`

5. Best time to buy and sell stock III (Pro)

`prices[i]` is the price of a share on day `i`. You may buy and sell at most **twice**, and own at most one share at a time. Return the largest profit.

```text
[4, 2, 7, 1, 11, 5] -> 15   (2 -> 7, 1 -> 11)
```

<a id="26-state-transition-dp-q5-four-states"></a>

#### 1. Four states **T(N), S(1)**

Write out the way through two trades: first bought, first sold, second bought, second sold. Each state is the best amount of money at this point. The second purchase starts with the money of the first sale.

```javascript
// Approach: Four states
function maxProfitTwo(prices) {
    let buy1 = -Infinity, sell1 = 0, buy2 = -Infinity, sell2 = 0;
    for (const p of prices) {
        buy1 = Math.max(buy1, -p);
        sell1 = Math.max(sell1, buy1 + p);
        buy2 = Math.max(buy2, sell1 - p);
        sell2 = Math.max(sell2, buy2 + p);
    }
    return sell2;
}

console.log(maxProfitTwo([4, 2, 7, 1, 11, 5]));  // 15
console.log(maxProfitTwo([1, 3, 2, 8, 4, 9]));  // 12

// Time Complexity: O(N) - four updates per day
// Space Complexity: O(1) - four numbers
```

```python
# Approach: Four states
def max_profit_two(prices):
    buy1 = buy2 = float("-inf")
    sell1 = sell2 = 0
    for p in prices:
        buy1 = max(buy1, -p)
        sell1 = max(sell1, buy1 + p)
        buy2 = max(buy2, sell1 - p)
        sell2 = max(sell2, buy2 + p)
    return sell2

print(max_profit_two([4, 2, 7, 1, 11, 5]))  # 15
print(max_profit_two([1, 3, 2, 8, 4, 9]))  # 12

# Time Complexity: O(N) - four updates per day
# Space Complexity: O(1) - four numbers
```

> **Interactive animation:** `code 75-q3`

6. Best time to buy and sell stock IV (Pro)

You may make at most `k` trades.

```text
[9, 2, 6, 4, 7, 3], k = 2 -> 7      [3, 2, 6, 5, 0, 3], k = 2 -> 7
```

<a id="26-state-transition-dp-q6-a-pair-of-states-per-trade"></a>

#### 1. A pair of states per trade **T(N * K), S(K)**

The four variables of the last problem become two arrays. `hold[t]` and `free[t]` are the best amounts during and after trade number `t`. A purchase for trade `t` uses the money after trade `t - 1`.

```javascript
// Approach: A pair of states per trade
function maxProfitK(prices, k) {
    const hold = Array(k + 1).fill(-Infinity), free = Array(k + 1).fill(0);
    for (const p of prices) {
        for (let t = 1; t <= k; t++) {
            hold[t] = Math.max(hold[t], free[t - 1] - p);
            free[t] = Math.max(free[t], hold[t] + p);
        }
    }
    return free[k];
}

console.log(maxProfitK([9, 2, 6, 4, 7, 3], 2));  // 7
console.log(maxProfitK([3, 2, 6, 5, 0, 3], 2));  // 7

// Time Complexity: O(N * K) - k updates per day
// Space Complexity: O(K) - two arrays
```

```python
# Approach: A pair of states per trade
def max_profit_k(prices, k):
    hold, free = [float("-inf")] * (k + 1), [0] * (k + 1)
    for p in prices:
        for t in range(1, k + 1):
            hold[t] = max(hold[t], free[t - 1] - p)
            free[t] = max(free[t], hold[t] + p)
    return free[k]

print(max_profit_k([9, 2, 6, 4, 7, 3], 2))  # 7
print(max_profit_k([3, 2, 6, 5, 0, 3], 2))  # 7

# Time Complexity: O(N * K) - k updates per day
# Space Complexity: O(K) - two arrays
```

> **Interactive animation:** `code 75-q4`

<a id="27-knapsack-dp"></a>

## 27. Knapsack DP

### Theory

The knapsack family. All problems here ask: which items do I take so that a sum is reached? The state is the index and the remaining sum.

1. **Take or skip**: `f(i, rest) = f(i - 1, rest)` combined with `f(i - 1, rest - item)`.
2. **Combine** with OR (possible?), plus (how many ways?), or max and min (best value?).
3. **Each item once** (0/1): with one row, go through the sums from **right to left**.
4. **Items without limit**: go from **left to right**, so that an item can be used again.
5. **Translate the story**: partition, difference and target sum all become "subset with sum X".

<a id="27-knapsack-dp-the-translation"></a>

#### The translation

1. Two parts with difference `d` and total `S`: the smaller part has the sum `(S - d) / 2`.
2. Signs `+` and `-` with result `t`: the negative part has the sum `(S - t) / 2`.
3. Two equal parts: `d = 0`, so the sum is `S / 2`.

```javascript
function reachableSums(nums, limit) {
    const can = Array(limit + 1).fill(false);
    can[0] = true;
    for (const x of nums) {
        for (let s = limit; s >= x; s--) if (can[s - x]) can[s] = true;
    }
    return can.map((ok, s) => (ok ? s : -1)).filter((s) => s >= 0);
}

console.log(reachableSums([2, 3, 7], 10));
// [
//   0, 2,  3, 5,
//   7, 9, 10
// ]
```

```python
def reachable_sums(nums, limit):
    can = [False] * (limit + 1)
    can[0] = True
    for x in nums:
        for s in range(limit, x - 1, -1):
            if can[s - x]:
                can[s] = True
    return [s for s, ok in enumerate(can) if ok]

print(reachable_sums([2, 3, 7], 10))  # [0, 2, 3, 5, 7, 9, 10]
```

> **Interactive animation:** `code 76-c1`

> **Analogy** 🧮
>
> **Picture it — a row of buckets**
>
> Bucket `s` says whether the sum `s` is possible. A new item with value 3 connects each bucket with the one three places to the left. If you go from right to left, the item is used once. From left to right, the bucket you read may already contain the item.

> **Tip**
>
> Remember the direction with one word: **once, backwards**. Without limit, forwards.

> **Warning**
>
> The time is `O(N * sum)`. If the sum can be a billion, this method is not possible, although `N` is small.

> **Key idea**
>
> Same table for all. OR, plus, max or min decides what it means.

### Questions

1. 0 and 1 Knapsack (Core)

Each item has a weight and a value and can be taken once. Return the largest value for the given capacity.

```text
weights [1, 2, 4, 5], values [5, 4, 8, 6], capacity 5 -> 13
```

<a id="27-knapsack-dp-q1-recursion-with-memory"></a>

#### 1. Recursion with memory **T(N * W), S(N * W)**

Skip the item, or take it if it fits, and take the larger value.

```javascript
// Approach: Recursion with memory
function knapsack(weights, values, capacity) {
    const memo = new Map();
    const best = (i, room) => {
        if (i < 0) return 0;
        const key = `${i},${room}`;
        if (memo.has(key)) return memo.get(key);
        let top = best(i - 1, room);
        if (weights[i] <= room) top = Math.max(top, values[i] + best(i - 1, room - weights[i]));
        memo.set(key, top);
        return top;
    };
    return best(weights.length - 1, capacity);
}

console.log(knapsack([1, 2, 4, 5], [5, 4, 8, 6], 5));  // 13

// Time Complexity: O(N * W) - n items times w capacities
// Space Complexity: O(N * W) - the memory and the call stack
```

```python
# Approach: Recursion with memory
def knapsack(weights, values, capacity):
    memo = {}

    def best(i, room):
        if i < 0:
            return 0
        key = (i, room)
        if key in memo:
            return memo[key]
        top = best(i - 1, room)
        if weights[i] <= room:
            top = max(top, values[i] + best(i - 1, room - weights[i]))
        memo[key] = top
        return top

    return best(len(weights) - 1, capacity)

print(knapsack([1, 2, 4, 5], [5, 4, 8, 6], 5))  # 13

# Time Complexity: O(N * W) - n items times w capacities
# Space Complexity: O(N * W) - the memory and the call stack
```

<a id="27-knapsack-dp-q1-one-row-from-right-to-left"></a>

#### 2. One row, from right to left **T(N * W), S(W)**

`best[w]` is the largest value for capacity `w`. Backwards means: each item is used at most once.

```javascript
// Approach: One row, from right to left
function knapsack(weights, values, capacity) {
    const best = Array(capacity + 1).fill(0);
    for (let i = 0; i < weights.length; i++) {
        for (let w = capacity; w >= weights[i]; w--) {
            best[w] = Math.max(best[w], values[i] + best[w - weights[i]]);
        }
    }
    return best[capacity];
}

console.log(knapsack([1, 2, 4, 5], [5, 4, 8, 6], 5));  // 13

// Time Complexity: O(N * W) - one step per item and capacity
// Space Complexity: O(W) - one row
```

```python
# Approach: One row, from right to left
def knapsack(weights, values, capacity):
    best = [0] * (capacity + 1)
    for i in range(len(weights)):
        for w in range(capacity, weights[i] - 1, -1):
            best[w] = max(best[w], values[i] + best[w - weights[i]])
    return best[capacity]

print(knapsack([1, 2, 4, 5], [5, 4, 8, 6], 5))  # 13

# Time Complexity: O(N * W) - one step per item and capacity
# Space Complexity: O(W) - one row
```

> **Interactive animation:** `code 76-q6`

2. Partition a set into two subsets with minimum absolute sum difference (Pro)

Divide `nums` (all positive) into two parts so that the difference of the sums is as small as possible. Return this difference.

```text
[1, 7, 14, 5] -> 1   (14 and 1 + 7 + 5)
```

<a id="27-knapsack-dp-q2-best-reachable-sum-below-the-half"></a>

#### 1. Best reachable sum below the half **T(N * S), S(S)**

If one part has the sum `s`, the difference is `total - 2 * s`. So find the largest possible `s` that is not above half of the total. The table of reachable sums tells you.

```javascript
// Approach: Best reachable sum below the half
function minDifference(nums) {
    const total = nums.reduce((a, b) => a + b, 0);
    const half = Math.floor(total / 2);
    const can = Array(half + 1).fill(false);
    can[0] = true;
    for (const x of nums) {
        for (let s = half; s >= x; s--) can[s] = can[s] || can[s - x];
    }
    let s = half;
    while (!can[s]) s--;
    return total - 2 * s;
}

console.log(minDifference([1, 7, 14, 5]));  // 1
console.log(minDifference([3, 1, 5, 2, 8]));  // 1

// Time Complexity: O(N * S) - s is half of the total
// Space Complexity: O(S) - one row
```

```python
# Approach: Best reachable sum below the half
def min_difference(nums):
    total = sum(nums)
    half = total // 2
    can = [False] * (half + 1)
    can[0] = True
    for x in nums:
        for s in range(half, x - 1, -1):
            can[s] = can[s] or can[s - x]
    s = half
    while not can[s]:
        s -= 1
    return total - 2 * s

print(min_difference([1, 7, 14, 5]))  # 1
print(min_difference([3, 1, 5, 2, 8]))  # 1

# Time Complexity: O(N * S) - s is half of the total
# Space Complexity: O(S) - one row
```

> **Interactive animation:** `code 76-q3`

3. Target sum (Core)

Put `+` or `-` in front of every number. Return the number of ways to get `target`.

```text
[1, 2, 7, 1, 5], target 4 -> 2
```

<a id="27-knapsack-dp-q3-try-both-signs-with-memory"></a>

#### 1. Try both signs with memory **T(N * S), S(N * S)**

Each number has two choices. The state is the index and the sum so far, which may be negative.

```javascript
// Approach: Try both signs with memory
function targetSum(nums, target) {
    const memo = new Map();
    const f = (i, sum) => {
        if (i === nums.length) return sum === target ? 1 : 0;
        const key = `${i},${sum}`;
        if (!memo.has(key)) memo.set(key, f(i + 1, sum + nums[i]) + f(i + 1, sum - nums[i]));
        return memo.get(key);
    };
    return f(0, 0);
}

console.log(targetSum([1, 2, 7, 1, 5], 4));  // 2
console.log(targetSum([1], 2));  // 0

// Time Complexity: O(N * S) - n indexes times the possible sums
// Space Complexity: O(N * S) - the memory and the call stack
```

```python
# Approach: Try both signs with memory
def target_sum(nums, target):
    memo = {}

    def f(i, total):
        if i == len(nums):
            return 1 if total == target else 0
        key = (i, total)
        if key not in memo:
            memo[key] = f(i + 1, total + nums[i]) + f(i + 1, total - nums[i])
        return memo[key]

    return f(0, 0)

print(target_sum([1, 2, 7, 1, 5], 4))  # 2
print(target_sum([1], 2))  # 0

# Time Complexity: O(N * S) - n indexes times the possible sums
# Space Complexity: O(N * S) - the memory and the call stack
```

<a id="27-knapsack-dp-q3-translate-into-a-subset-sum"></a>

#### 2. Translate into a subset sum **T(N * S), S(S)**

The positive part minus the negative part is `target`. Together both parts are `total`. So count the subsets with the sum `(total - target) / 2`.

```javascript
// Approach: Translate into a subset sum
function targetSum(nums, target) {
    const total = nums.reduce((a, b) => a + b, 0);
    const rest = total - target;
    if (rest < 0 || rest % 2 !== 0) return 0;
    const ways = Array(rest / 2 + 1).fill(0);
    ways[0] = 1;
    for (const x of nums) {
        for (let s = rest / 2; s >= x; s--) ways[s] += ways[s - x];
    }
    return ways[rest / 2];
}

console.log(targetSum([1, 2, 7, 1, 5], 4));  // 2
console.log(targetSum([1], 2));  // 0

// Time Complexity: O(N * S) - s is the sum of the negative part
// Space Complexity: O(S) - one row
```

```python
# Approach: Translate into a subset sum
def target_sum(nums, target):
    total = sum(nums)
    rest = total - target
    if rest < 0 or rest % 2 != 0:
        return 0
    half = rest // 2
    ways = [0] * (half + 1)
    ways[0] = 1
    for x in nums:
        for s in range(half, x - 1, -1):
            ways[s] += ways[s - x]
    return ways[half]

print(target_sum([1, 2, 7, 1, 5], 4))  # 2
print(target_sum([1], 2))  # 0

# Time Complexity: O(N * S) - s is the sum of the negative part
# Space Complexity: O(S) - one row
```

> **Interactive animation:** `code 76-q8`

4. Coin change II (Pro)

There is an unlimited number of each coin. Return the number of **combinations** that make `amount`. The order does not matter.

```text
coins [1, 2, 5], amount 5 -> 4   (5, 2+2+1, 2+1+1+1, 1+1+1+1+1)
```

<a id="27-knapsack-dp-q4-coins-outside-amounts-inside"></a>

#### 1. Coins outside, amounts inside **T(N * A), S(A)**

Handle one coin after another. So every combination is counted in the fixed order of the coins, and `1 + 2` and `2 + 1` are the same. If you swap the two loops, you count ordered sequences, which is another problem.

```javascript
// Approach: Coins outside, amounts inside
function countChange(coins, amount) {
    const ways = Array(amount + 1).fill(0);
    ways[0] = 1;
    for (const coin of coins) {
        for (let a = coin; a <= amount; a++) {
            ways[a] += ways[a - coin];
        }
    }
    return ways[amount];
}

console.log(countChange([1, 2, 5], 5));  // 4
console.log(countChange([2], 3));  // 0

// Time Complexity: O(N * A) - every coin for every amount
// Space Complexity: O(A) - one row
```

```python
# Approach: Coins outside, amounts inside
def count_change(coins, amount):
    ways = [0] * (amount + 1)
    ways[0] = 1
    for coin in coins:
        for a in range(coin, amount + 1):
            ways[a] += ways[a - coin]
    return ways[amount]

print(count_change([1, 2, 5], 5))  # 4
print(count_change([2], 3))  # 0

# Time Complexity: O(N * A) - every coin for every amount
# Space Complexity: O(A) - one row
```

> **Interactive animation:** `code 76-q9`

<a id="28-sequence-dp"></a>

## 28. Sequence DP

### Theory

Two strings, two indexes. The table has one row for each letter of the first string and one column for each letter of the second, and each cell compares the last two letters.

1. **State**: `dp[i][j]` = answer for the first `i` letters of `a` and the first `j` letters of `b`.
2. **Letters are equal**: use the diagonal cell `dp[i - 1][j - 1]`.
3. **Letters are different**: drop one letter, from the cell above or from the left.
4. **Row 0 and column 0** stand for an empty string. They hold the base cases.
5. **One string only?** Compare it with its own reverse, or use a start and an end as the state.

<a id="28-sequence-dp-one-table-many-problems"></a>

#### One table, many problems

1. Longest common subsequence (LCS): the longest palindromic subsequence is the LCS with the reversed string.
2. Fewest insertions for a palindrome: `n - palindrome`.
3. From `a` to `b` with insertions and deletions: `n + m - 2 * LCS`.
4. Shortest string that contains both: length `n + m - LCS`.

```text
        ""  a  c  e
   ""    0  0  0  0
   a     0  1  1  1
   b     0  1  1  1
   c     0  1  2  2       LCS("abcde", "ace") = 3
   d     0  1  2  2
   e     0  1  2  3
```

```javascript
function lcsTable(a, b) {
    const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            if (a[i - 1] === b[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;
            else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
        }
    }
    return dp;
}

console.log(lcsTable("abc", "ac"));  // [ [ 0, 0, 0 ], [ 0, 1, 1 ], [ 0, 1, 1 ], [ 0, 1, 2 ] ]
```

```python
def lcs_table(a, b):
    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp

print(lcs_table("abc", "ac"))  # [[0, 0, 0], [0, 1, 1], [0, 1, 1], [0, 1, 2]]
```

> **Interactive animation:** `code 78-c1`

<a id="28-sequence-dp-growing-subsequences"></a>

#### Growing subsequences

1. **State**: `dp[i]` = length of the longest chain ending at `i`.
2. **Transition**: look at every earlier item `j` that may stand before `i`, and take `dp[j] + 1`.
3. **Answer**: the largest value in `dp`, not the last one.

```text
nums   10  9  2  5  3  7
dp      1  1  1  2  2  3        7 can follow 5 (2 + 1) or 3 (2 + 1)
```

```javascript
function chainLengths(nums) {
    const dp = [];
    for (let i = 0; i < nums.length; i++) {
        let best = 1;
        for (let j = 0; j < i; j++) if (nums[j] < nums[i]) best = Math.max(best, dp[j] + 1);
        dp.push(best);
    }
    return dp;
}

console.log(chainLengths([10, 9, 2, 5, 3, 7]));  // [ 1, 1, 1, 2, 2, 3 ]
```

```python
def chain_lengths(nums):
    dp = []
    for i in range(len(nums)):
        best = 1
        for j in range(i):
            if nums[j] < nums[i]:
                best = max(best, dp[j] + 1)
        dp.append(best)
    return dp

print(chain_lengths([10, 9, 2, 5, 3, 7]))  # [1, 1, 1, 2, 2, 3]
```

> **Interactive animation:** `code 77-c1`

> **Analogy** 🧮
>
> **Picture it — two people reading lists aloud**
>
> Both have a list and want to find common items in the same order. If the current items are equal, both cross them out. If not, one of them moves on, and you must try both possibilities, because you do not know which one is better.

> **Tip**
>
> Draw the table for two words with three letters and fill it by hand. After that the formula is easy to remember.

> **Warning**
>
> Row `i` belongs to the letter `a[i - 1]`. Mixing up `i` and `i - 1` is the most common mistake here.

> **Warning**
>
> The array of pile tops is **not** a valid subsequence. Only its length is right.

> **Key idea**
>
> Equal: diagonal. Different: up or left. Then ask how your problem changes these two lines.

### Questions

1. Longest common subsequence (Core)

Return the length of the longest sequence of letters that appears in both strings in the same order.

```text
"abcde", "ace" -> 3
```

<a id="28-sequence-dp-q1-recursion-with-memory"></a>

#### 1. Recursion with memory **T(N * M), S(N * M)**

Compare the last letters. If they are equal, they belong to the answer, and both strings get shorter. If not, drop one letter from either string and take the better result.

```javascript
// Approach: Recursion with memory
function lcs(a, b) {
    const memo = new Map();
    const f = (i, j) => {
        if (i < 0 || j < 0) return 0;
        const key = `${i},${j}`;
        if (memo.has(key)) return memo.get(key);
        let best;
        if (a[i] === b[j]) best = 1 + f(i - 1, j - 1);
        else best = Math.max(f(i - 1, j), f(i, j - 1));
        memo.set(key, best);
        return best;
    };
    return f(a.length - 1, b.length - 1);
}

console.log(lcs("abcde", "ace"));  // 3
console.log(lcs("abc", "xyz"));  // 0

// Time Complexity: O(N * M) - one calculation per pair of positions
// Space Complexity: O(N * M) - the memory and the call stack
```

```python
# Approach: Recursion with memory
def lcs(a, b):
    memo = {}

    def f(i, j):
        if i < 0 or j < 0:
            return 0
        key = (i, j)
        if key in memo:
            return memo[key]
        if a[i] == b[j]:
            best = 1 + f(i - 1, j - 1)
        else:
            best = max(f(i - 1, j), f(i, j - 1))
        memo[key] = best
        return best

    return f(len(a) - 1, len(b) - 1)

print(lcs("abcde", "ace"))  # 3
print(lcs("abc", "xyz"))  # 0

# Time Complexity: O(N * M) - one calculation per pair of positions
# Space Complexity: O(N * M) - the memory and the call stack
```

<a id="28-sequence-dp-q1-table-with-two-rows"></a>

#### 2. Table with two rows **T(N * M), S(M)**

A row needs only the row above. Keep these two.

```javascript
// Approach: Table with two rows
function lcs(a, b) {
    let above = Array(b.length + 1).fill(0);
    for (let i = 1; i <= a.length; i++) {
        const row = [0];
        for (let j = 1; j <= b.length; j++) {
            if (a[i - 1] === b[j - 1]) row.push(above[j - 1] + 1);
            else row.push(Math.max(above[j], row[j - 1]));
        }
        above = row;
    }
    return above[b.length];
}

console.log(lcs("abcde", "ace"));  // 3
console.log(lcs("abc", "xyz"));  // 0

// Time Complexity: O(N * M) - one step per cell
// Space Complexity: O(M) - two rows
```

```python
# Approach: Table with two rows
def lcs(a, b):
    above = [0] * (len(b) + 1)
    for i in range(1, len(a) + 1):
        row = [0]
        for j in range(1, len(b) + 1):
            if a[i - 1] == b[j - 1]:
                row.append(above[j - 1] + 1)
            else:
                row.append(max(above[j], row[j - 1]))
        above = row
    return above[-1]

print(lcs("abcde", "ace"))  # 3
print(lcs("abc", "xyz"))  # 0

# Time Complexity: O(N * M) - one step per cell
# Space Complexity: O(M) - two rows
```

> **Interactive animation:** `code 78-q1`

2. Longest common substring (Core)

Return the length of the longest **contiguous** part that appears in both strings.

```text
"abcde", "abfce" -> 2   (ab)      "abcdxyz", "xyzabcd" -> 4
```

<a id="28-sequence-dp-q2-common-ending-at-this-cell"></a>

#### 1. Common ending at this cell **T(N * M), S(M)**

Now a gap is not allowed. So the cell means "length of the common part that **ends** here". Different letters set it to `0`. The answer is the largest cell, not the last one.

```javascript
// Approach: Common ending at this cell
function longestCommonSubstring(a, b) {
    let above = Array(b.length + 1).fill(0), best = 0;
    for (let i = 1; i <= a.length; i++) {
        const row = [0];
        for (let j = 1; j <= b.length; j++) {
            row.push(a[i - 1] === b[j - 1] ? above[j - 1] + 1 : 0);
            best = Math.max(best, row[j]);
        }
        above = row;
    }
    return best;
}

console.log(longestCommonSubstring("abcde", "abfce"));  // 2
console.log(longestCommonSubstring("abcdxyz", "xyzabcd"));  // 4

// Time Complexity: O(N * M) - one step per cell
// Space Complexity: O(M) - two rows
```

```python
# Approach: Common ending at this cell
def longest_common_substring(a, b):
    above, best = [0] * (len(b) + 1), 0
    for i in range(1, len(a) + 1):
        row = [0]
        for j in range(1, len(b) + 1):
            row.append(above[j - 1] + 1 if a[i - 1] == b[j - 1] else 0)
            best = max(best, row[j])
        above = row
    return best

print(longest_common_substring("abcde", "abfce"))  # 2
print(longest_common_substring("abcdxyz", "xyzabcd"))  # 4

# Time Complexity: O(N * M) - one step per cell
# Space Complexity: O(M) - two rows
```

> **Interactive animation:** `code 78-q2`

3. Longest palindromic subsequence (Core)

Return the length of the longest subsequence of `s` that is a palindrome.

```text
"eeeme" -> 4   (eeee)      "annb" -> 2
```

<a id="28-sequence-dp-q3-lcs-with-the-reversed-string"></a>

#### 1. LCS with the reversed string **T(N^2), S(N)**

A palindrome reads the same backwards. So it appears in `s` and in the reverse of `s`. The longest common subsequence of both is the answer.

```javascript
// Approach: LCS with the reversed string
function longestPalSubseq(s) {
    const t = [...s].reverse().join("");
    let above = Array(s.length + 1).fill(0);
    for (let i = 1; i <= s.length; i++) {
        const row = [0];
        for (let j = 1; j <= s.length; j++) {
            if (s[i - 1] === t[j - 1]) row.push(above[j - 1] + 1);
            else row.push(Math.max(above[j], row[j - 1]));
        }
        above = row;
    }
    return above[s.length];
}

console.log(longestPalSubseq("eeeme"));  // 4
console.log(longestPalSubseq("annb"));  // 2

// Time Complexity: O(N^2) - an LCS table of n by n
// Space Complexity: O(N) - two rows
```

```python
# Approach: LCS with the reversed string
def longest_pal_subseq(s):
    t = s[::-1]
    above = [0] * (len(s) + 1)
    for i in range(1, len(s) + 1):
        row = [0]
        for j in range(1, len(s) + 1):
            if s[i - 1] == t[j - 1]:
                row.append(above[j - 1] + 1)
            else:
                row.append(max(above[j], row[j - 1]))
        above = row
    return above[-1]

print(longest_pal_subseq("eeeme"))  # 4
print(longest_pal_subseq("annb"))  # 2

# Time Complexity: O(N^2) - an LCS table of n by n
# Space Complexity: O(N) - two rows
```

> **Interactive animation:** `code 78-q3`

4. Longest Increasing Subsequence (Core)

Return the length of the longest strictly increasing subsequence.

```text
[10, 9, 2, 5, 3, 7, 101, 18] -> 4   (2, 3, 7, 18)
```

<a id="28-sequence-dp-q4-compare-with-all-earlier-items"></a>

#### 1. Compare with all earlier items **T(N^2), S(N)**

For each item look at all smaller items before it. The longest of their chains grows by one.

```javascript
// Approach: Compare with all earlier items
function lis(nums) {
    const dp = Array(nums.length).fill(1);
    for (let i = 0; i < nums.length; i++) {
        for (let j = 0; j < i; j++) {
            if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
        }
    }
    return Math.max(...dp);
}

console.log(lis([10, 9, 2, 5, 3, 7, 101, 18]));  // 4
console.log(lis([7, 7, 7]));  // 1

// Time Complexity: O(N^2) - every pair of items
// Space Complexity: O(N) - the table
```

```python
# Approach: Compare with all earlier items
def lis(nums):
    dp = [1] * len(nums)
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)

print(lis([10, 9, 2, 5, 3, 7, 101, 18]))  # 4
print(lis([7, 7, 7]))  # 1

# Time Complexity: O(N^2) - every pair of items
# Space Complexity: O(N) - the table
```

<a id="28-sequence-dp-q4-smallest-last-value-and-binary-search"></a>

#### 2. Smallest last value and binary search **T(N log N), S(N)**

`tails[k]` is the smallest possible last value of a chain with `k + 1` items. A small last value is good, because more numbers can follow. A new item replaces the first value that is not smaller. If there is none, the longest chain grows.

```javascript
// Approach: Smallest last value and binary search
function lis(nums) {
    const tails = [];
    for (const x of nums) {
        let low = 0, high = tails.length;
        while (low < high) {
            const mid = (low + high) >> 1;
            if (tails[mid] < x) low = mid + 1;
            else high = mid;
        }
        tails[low] = x;
    }
    return tails.length;
}

console.log(lis([10, 9, 2, 5, 3, 7, 101, 18]));  // 4
console.log(lis([7, 7, 7]));  // 1

// Time Complexity: O(N log N) - one binary search per item
// Space Complexity: O(N) - the array of last values
```

```python
# Approach: Smallest last value and binary search
def lis(nums):
    tails = []
    for x in nums:
        low, high = 0, len(tails)
        while low < high:
            mid = (low + high) >> 1
            if tails[mid] < x:
                low = mid + 1
            else:
                high = mid
        if low == len(tails):
            tails.append(x)
        else:
            tails[low] = x
    return len(tails)

print(lis([10, 9, 2, 5, 3, 7, 101, 18]))  # 4
print(lis([7, 7, 7]))  # 1

# Time Complexity: O(N log N) - one binary search per item
# Space Complexity: O(N) - the array of last values
```

> **Interactive animation:** `code 77-q1`

5. Number of Longest Increasing Subsequences (Core)

Return how many longest increasing subsequences there are.

```text
[1, 3, 5, 4, 7] -> 2   (1 3 5 7 and 1 3 4 7)      [2, 2, 2] -> 3
```

<a id="28-sequence-dp-q5-length-and-count-together"></a>

#### 1. Length and count together **T(N^2), S(N)**

Keep two values for each item: the length of its longest chain and the number of ways to build it. A **longer** chain replaces the count, an **equally long** one adds to it.

```javascript
// Approach: Length and count together
function countLis(nums) {
    const n = nums.length;
    const length = Array(n).fill(1), ways = Array(n).fill(1);
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < i; j++) {
            if (nums[j] >= nums[i]) continue;
            if (length[j] + 1 > length[i]) {
                length[i] = length[j] + 1;
                ways[i] = ways[j];
            } else if (length[j] + 1 === length[i]) {
                ways[i] += ways[j];
            }
        }
    }
    const longest = Math.max(...length);
    let total = 0;
    for (let i = 0; i < n; i++) if (length[i] === longest) total += ways[i];
    return total;
}

console.log(countLis([1, 3, 5, 4, 7]));  // 2
console.log(countLis([2, 2, 2]));  // 3

// Time Complexity: O(N^2) - every pair of items
// Space Complexity: O(N) - two tables
```

```python
# Approach: Length and count together
def count_lis(nums):
    n = len(nums)
    length, ways = [1] * n, [1] * n
    for i in range(n):
        for j in range(i):
            if nums[j] >= nums[i]:
                continue
            if length[j] + 1 > length[i]:
                length[i] = length[j] + 1
                ways[i] = ways[j]
            elif length[j] + 1 == length[i]:
                ways[i] += ways[j]
    longest = max(length)
    total = 0
    for i in range(n):
        if length[i] == longest:
            total += ways[i]
    return total

print(count_lis([1, 3, 5, 4, 7]))  # 2
print(count_lis([2, 2, 2]))  # 3

# Time Complexity: O(N^2) - every pair of items
# Space Complexity: O(N) - two tables
```

> **Interactive animation:** `code 77-q6`

6. Edit distance (Pro)

Change `a` into `b`. In one step insert, delete or replace a letter. Return the fewest steps.

```text
"horse", "ros" -> 3   (horse -> rorse -> rose -> ros)
```

<a id="28-sequence-dp-q6-three-operations-three-neighbours"></a>

#### 1. Three operations, three neighbours **T(N * M), S(M)**

Equal letters cost nothing: take the diagonal cell. Otherwise pay 1 plus the cheapest of the three neighbours: diagonal = replace, above = delete, left = insert. To reach an empty string, delete everything, so the borders are `0, 1, 2, ...`.

```javascript
// Approach: Three operations, three neighbours
function editDistance(a, b) {
    let above = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
        const row = [i];
        for (let j = 1; j <= b.length; j++) {
            if (a[i - 1] === b[j - 1]) row.push(above[j - 1]);
            else row.push(1 + Math.min(above[j - 1], above[j], row[j - 1]));
        }
        above = row;
    }
    return above[b.length];
}

console.log(editDistance("horse", "ros"));  // 3
console.log(editDistance("", "abc"));  // 3

// Time Complexity: O(N * M) - one step per cell
// Space Complexity: O(M) - two rows
```

```python
# Approach: Three operations, three neighbours
def edit_distance(a, b):
    above = list(range(len(b) + 1))
    for i in range(1, len(a) + 1):
        row = [i]
        for j in range(1, len(b) + 1):
            if a[i - 1] == b[j - 1]:
                row.append(above[j - 1])
            else:
                row.append(1 + min(above[j - 1], above[j], row[j - 1]))
        above = row
    return above[-1]

print(edit_distance("horse", "ros"))  # 3
print(edit_distance("", "abc"))  # 3

# Time Complexity: O(N * M) - one step per cell
# Space Complexity: O(M) - two rows
```

> **Interactive animation:** `code 78-q8`

7. Wildcard matching (Pro)

In `pattern`, `?` stands for exactly one letter and `*` for any number of letters, also none. Return whether it matches the whole string.

```text
"xaylmz", "x?y*z" -> true      "abc", "a?" -> false
```

<a id="28-sequence-dp-q7-a-star-has-two-options"></a>

#### 1. A star has two options **T(N * M), S(M)**

A letter or `?` uses one letter of each: diagonal. A `*` either stands for nothing (left cell) or for one more letter (cell above). In the first row only a pattern that begins with stars matches the empty string.

```javascript
// Approach: A star has two options
function wildcard(s, pattern) {
    let above = [true];
    for (let j = 1; j <= pattern.length; j++) above.push(above[j - 1] && pattern[j - 1] === "*");
    for (let i = 1; i <= s.length; i++) {
        const row = [false];
        for (let j = 1; j <= pattern.length; j++) {
            const p = pattern[j - 1];
            if (p === "*") row.push(row[j - 1] || above[j]);
            else row.push(above[j - 1] && (p === "?" || p === s[i - 1]));
        }
        above = row;
    }
    return above[pattern.length];
}

console.log(wildcard("xaylmz", "x?y*z"));  // true
console.log(wildcard("abc", "a?"));  // false
console.log(wildcard("", "**"));  // true

// Time Complexity: O(N * M) - one step per cell
// Space Complexity: O(M) - two rows
```

```python
# Approach: A star has two options
def wildcard(s, pattern):
    above = [True]
    for j in range(1, len(pattern) + 1):
        above.append(above[j - 1] and pattern[j - 1] == "*")
    for i in range(1, len(s) + 1):
        row = [False]
        for j in range(1, len(pattern) + 1):
            p = pattern[j - 1]
            if p == "*":
                row.append(row[j - 1] or above[j])
            else:
                row.append(above[j - 1] and (p == "?" or p == s[i - 1]))
        above = row
    return above[-1]

print(wildcard("xaylmz", "x?y*z"))  # True
print(wildcard("abc", "a?"))  # False
print(wildcard("", "**"))  # True

# Time Complexity: O(N * M) - one step per cell
# Space Complexity: O(M) - two rows
```

> **Interactive animation:** `code 78-q9`

<a id="29-partition-dp"></a>

## 29. Partition DP

### Theory

The state is a **range** from `i` to `j`. You choose a place to divide it, solve both sides, and pay for joining them.

- **Number of ranges** `O(N^2)` <!-- ok -->
- **Divisions per range** `O(N)` <!-- ok -->
- **Total** `O(N^3)` <!-- bad -->

1. **State**: the range `(i, j)`.
2. **Choice**: every possible division point `k` inside.
3. **Order**: small ranges before large ones. Loop over the length, or let `i` go backwards and `j` forwards.
4. **First or last?** If the first choice makes the two sides depend on each other, choose the **last** action instead. That is the trick of "Burst balloons".
5. **Partition from the front**: if only the first cut matters, one index is enough: `f(i) = best over the end of the first part`.

```text
range of 4 matrices, three possible last multiplications

(A)(B C D)      (A B)(C D)      (A B C)(D)
```

```javascript
function splits(i, j) {
    const out = [];
    for (let k = i; k < j; k++) out.push([[i, k], [k + 1, j]]);
    return out;
}

console.log(JSON.stringify(splits(1, 4)));  // [[[1,1],[2,4]],[[1,2],[3,4]],[[1,3],[4,4]]]
```

```python
def splits(i, j):
    out = []
    for k in range(i, j):
        out.append([[i, k], [k + 1, j]])
    return out

print((splits(1, 4)))  # [[[1, 1], [2, 4]], [[1, 2], [3, 4]], [[1, 3], [4, 4]]]
```

> **Interactive animation:** `code 79-c1`

> **Analogy** 🧮
>
> **Picture it — planning a tournament from the final**
>
> Do not ask who plays first, ask who plays in the final. The final divides all players into two halves that never meet before. So both halves can be planned separately.

> **Tip**
>
> Ask: "If I do this step last, are both sides independent?" If yes, you have found the recursion.

> **Warning**
>
> In the table version, a range may only use shorter ranges. A wrong loop order reads cells that are still empty.

> **Key idea**
>
> Range, division point, cost of joining. Small ranges first.

### Questions

1. Matrix chain multiplication (Pro)

Matrix `i` has the size `size[i - 1] x size[i]`. Multiplying an `a x b` by a `b x c` matrix costs `a * b * c`. Return the smallest total cost of multiplying all matrices.

```text
size [10, 20, 30, 40, 50] -> 38000
```

<a id="29-partition-dp-q1-recursion-with-memory"></a>

#### 1. Recursion with memory **T(N^3), S(N^2)**

Think of the **last** multiplication. It joins the product of `i..k` with the product of `k + 1..j`. These have the sizes `size[i-1] x size[k]` and `size[k] x size[j]`. Try every `k`.

```javascript
// Approach: Recursion with memory
function matrixChain(size) {
    const memo = new Map();
    const cost = (i, j) => {
        if (i === j) return 0;
        const key = `${i},${j}`;
        if (memo.has(key)) return memo.get(key);
        let best = Infinity;
        for (let k = i; k < j; k++) {
            const join = size[i - 1] * size[k] * size[j];
            best = Math.min(best, cost(i, k) + cost(k + 1, j) + join);
        }
        memo.set(key, best);
        return best;
    };
    return cost(1, size.length - 1);
}

console.log(matrixChain([10, 20, 30, 40, 50]));  // 38000
console.log(matrixChain([10, 20, 30]));  // 6000

// Time Complexity: O(N^3) - n^2 ranges with up to n division points
// Space Complexity: O(N^2) - the memory and the call stack
```

```python
# Approach: Recursion with memory
def matrix_chain(size):
    memo = {}

    def cost(i, j):
        if i == j:
            return 0
        key = (i, j)
        if key in memo:
            return memo[key]
        best = float("inf")
        for k in range(i, j):
            join = size[i - 1] * size[k] * size[j]
            best = min(best, cost(i, k) + cost(k + 1, j) + join)
        memo[key] = best
        return best

    return cost(1, len(size) - 1)

print(matrix_chain([10, 20, 30, 40, 50]))  # 38000
print(matrix_chain([10, 20, 30]))  # 6000

# Time Complexity: O(N^3) - n^2 ranges with up to n division points
# Space Complexity: O(N^2) - the memory and the call stack
```

<a id="29-partition-dp-q1-table-small-ranges-first"></a>

#### 2. Table, small ranges first **T(N^3), S(N^2)**

Let `i` go from the end to the front and `j` from `i + 1` on. Then both parts of every division are finished.

```javascript
// Approach: Table, small ranges first
function matrixChain(size) {
    const n = size.length;
    const dp = Array.from({ length: n }, () => Array(n).fill(0));
    for (let i = n - 2; i >= 1; i--) {
        for (let j = i + 1; j < n; j++) {
            dp[i][j] = Infinity;
            for (let k = i; k < j; k++) {
                const join = size[i - 1] * size[k] * size[j];
                dp[i][j] = Math.min(dp[i][j], dp[i][k] + dp[k + 1][j] + join);
            }
        }
    }
    return dp[1][n - 1];
}

console.log(matrixChain([10, 20, 30, 40, 50]));  // 38000
console.log(matrixChain([10, 20, 30]));  // 6000

// Time Complexity: O(N^3) - three nested loops
// Space Complexity: O(N^2) - the table
```

```python
# Approach: Table, small ranges first
def matrix_chain(size):
    n = len(size)
    dp = [[0] * n for _ in range(n)]
    for i in range(n - 2, 0, -1):
        for j in range(i + 1, n):
            dp[i][j] = float("inf")
            for k in range(i, j):
                join = size[i - 1] * size[k] * size[j]
                dp[i][j] = min(dp[i][j], dp[i][k] + dp[k + 1][j] + join)
    return dp[1][n - 1]

print(matrix_chain([10, 20, 30, 40, 50]))  # 38000
print(matrix_chain([10, 20, 30]))  # 6000

# Time Complexity: O(N^3) - three nested loops
# Space Complexity: O(N^2) - the table
```

> **Interactive animation:** `code 79-q1`

2. Palindrome partitioning II (Pro)

Return the fewest cuts that divide `s` into palindromes.

```text
"aab" -> 1   (aa | b)      "abcbd" -> 2
```

<a id="29-partition-dp-q2-fewest-parts-from-each-position"></a>

#### 1. Fewest parts from each position **T(N^2), S(N^2)**

`parts[i]` is the smallest number of parts for the text from `i` on. Try every first part that is a palindrome. A table answers "is `i..j` a palindrome?" in one step: the outer letters are equal and the inside is a palindrome. The number of cuts is the number of parts minus 1.

```javascript
// Approach: Fewest parts from each position
function minCuts(s) {
    const n = s.length;
    const pal = Array.from({ length: n }, () => Array(n).fill(false));
    const parts = Array(n + 1).fill(Infinity);
    parts[n] = 0;
    for (let i = n - 1; i >= 0; i--) {
        for (let j = i; j < n; j++) {
            pal[i][j] = s[i] === s[j] && (j - i < 2 || pal[i + 1][j - 1]);
            if (pal[i][j]) parts[i] = Math.min(parts[i], 1 + parts[j + 1]);
        }
    }
    return parts[0] - 1;
}

console.log(minCuts("aab"));  // 1
console.log(minCuts("abcbd"));  // 2
console.log(minCuts("aba"));  // 0

// Time Complexity: O(N^2) - every pair of positions
// Space Complexity: O(N^2) - the palindrome table
```

```python
# Approach: Fewest parts from each position
def min_cuts(s):
    n = len(s)
    pal = [[False] * n for _ in range(n)]
    parts = [float("inf")] * (n + 1)
    parts[n] = 0
    for i in range(n - 1, -1, -1):
        for j in range(i, n):
            pal[i][j] = s[i] == s[j] and (j - i < 2 or pal[i + 1][j - 1])
            if pal[i][j]:
                parts[i] = min(parts[i], 1 + parts[j + 1])
    return parts[0] - 1

print(min_cuts("aab"))  # 1
print(min_cuts("abcbd"))  # 2
print(min_cuts("aba"))  # 0

# Time Complexity: O(N^2) - every pair of positions
# Space Complexity: O(N^2) - the palindrome table
```

> **Interactive animation:** `code 79-q3`

<a id="unit-14"></a>

## Unit 14 — Tries

A tree of letters or bits, where every search costs only the length of the word.

---

<a id="30-trie"></a>

## 30. Trie

### Theory

A trie (say "try") is a tree of letters. Words with the same beginning share the same path, so every search costs only the length of the word, no matter how many words there are.

- **Insert and search** `O(length)` <!-- great -->
- **Prefix search** `O(length)` <!-- great -->
- **Memory** `O(total letters)` <!-- ok -->

<a id="30-trie-numbers-in-a-trie"></a>

#### Numbers in a trie

Numbers can be stored in a trie too: write each number in binary and treat the bits as letters. For this you need three things.

1. **Read bit i**: `(x >> i) & 1`. Go from the highest bit to the lowest, because high bits matter most.
2. **Fixed length**: use the same number of bits for all numbers, for example 31. Leading zeros are part of the path.
3. **XOR**: `a ^ b` has a 1 where the bits are different. To make it large, choose the **opposite** bit at each level whenever that child exists.

```text
numbers with 3 bits:  5 = 101,  2 = 010

            root
           /    \
          0      1
          1      0
          0      1
          2      5
```

```javascript
function bits(x, length) {
    const out = [];
    for (let i = length - 1; i >= 0; i--) out.push((x >> i) & 1);
    return out;
}

console.log(bits(5, 4));  // [ 0, 1, 0, 1 ]
```

```python
def bits(x, length):
    out = []
    for i in range(length - 1, -1, -1):
        out.append((x >> i) & 1)
    return out

print(bits(5, 4))  # [0, 1, 0, 1]
```

> **Interactive animation:** `code 80-c1`

<a id="30-trie-how-a-node-looks"></a>

#### How a node looks

1. A map (or an array of 26 places) from letter to child.
2. A flag `end`: a word ends here. Without it you could not tell the word `app` from the beginning of `apple`.
3. Optional counters: how many words pass through, and how many end here.

<a id="30-trie-what-the-problems-ask"></a>

#### What the problems ask

1. **All prefixes exist**: on the way down, every node must be the end of a word.
2. **Different substrings**: insert all suffixes. Every **new** node is one new substring.
3. **Maximum XOR**: store all numbers bit by bit. For a number, try the opposite bit at every level.
4. **Queries with a limit**: sort the queries, and insert numbers only up to the limit (offline processing).

```text
maximum XOR for 5 (101) with 2 (010) and 7 (111) in the trie

bit 2: 5 has 1, want 0 -> exists (2)
bit 1: 5 has 0, want 1 -> exists
bit 0: 5 has 1, want 0 -> exists        101 ^ 010 = 111 = 7
```

```javascript
function bestPartner(x, numbers) {
    let best = 0;
    for (const y of numbers) best = Math.max(best, x ^ y);
    return best;   // the simple way: try all
}

console.log(bestPartner(5, [2, 7, 4]));  // 7
```

```python
def best_partner(x, numbers):
    best = 0
    for y in numbers:
        best = max(best, x ^ y)
    return best   # the simple way: try all

print(best_partner(5, [2, 7, 4]))  # 7
```

> **Interactive animation:** `code 81-c1`

> **Analogy** 🌲
>
> **Picture it — a phone menu**
>
> "Press 2 for ..., then press 3 for ..." All callers who begin with 2 share the first menu. You never hear the options of the other branches.

> **Tip**
>
> Every trie operation is the same walk from the root. Only what happens at a missing child and at the end is different.

> **Tip**
>
> Greedy is right for XOR, because one high bit is worth more than all lower bits together: `8 > 4 + 2 + 1`.

> **Warning**
>
> Reaching the last letter is not enough for `search`. Check the `end` flag, or you accept prefixes as words.

> **Warning**
>
> A trie with 31 levels per number needs a lot of memory. For `10^5` numbers that can be three million nodes.

> **Key idea**
>
> One node per letter, shared beginnings, a flag for the end.

### Questions

1. Trie Implementation and Advanced Operations (Core)

Words may be inserted several times. Build `insert`, `countWordsEqualTo(word)`, `countWordsStartingWith(prefix)` and `erase(word)`. A word that is erased always exists.

```text
insert apple, apple, app: equal apple -> 2, prefix app -> 3, erase apple: prefix app -> 2
```

<a id="30-trie-q1-two-counters-per-node"></a>

#### 1. Two counters per node **T(L), S(L)**

`passing` counts the words that go through a node, `ending` the words that end there. Inserting adds 1 along the path, erasing subtracts 1 along the same path. The nodes can stay.

```javascript
// Approach: Two counters per node
class TrieNode {
    constructor() { this.children = new Map(); this.passing = 0; this.ending = 0; }
}

class CountingTrie {
    constructor() { this.root = new TrieNode(); }
    insert(word) {
        let node = this.root;
        for (const ch of word) {
            if (!node.children.has(ch)) node.children.set(ch, new TrieNode());
            node = node.children.get(ch);
            node.passing++;
        }
        node.ending++;
    }
    walk(text) {
        let node = this.root;
        for (const ch of text) {
            node = node.children.get(ch);
            if (!node) return null;
        }
        return node;
    }
    countWordsEqualTo(word) { return this.walk(word)?.ending ?? 0; }
    countWordsStartingWith(prefix) { return this.walk(prefix)?.passing ?? 0; }
    erase(word) {
        let node = this.root;
        for (const ch of word) {
            node = node.children.get(ch);
            node.passing--;
        }
        node.ending--;
    }
}

const trie = new CountingTrie();
for (const w of ["apple", "apple", "app"]) trie.insert(w);
const before = [trie.countWordsEqualTo("apple"), trie.countWordsStartingWith("app")];
trie.erase("apple");
console.log([...before, trie.countWordsEqualTo("apple"), trie.countWordsStartingWith("app")]);  // [ 2, 3, 1, 2 ]

// Time Complexity: O(L) - per operation, l is the word length
// Space Complexity: O(L) - per inserted word
```

```python
# Approach: Two counters per node
class TrieNode:
    def __init__(self):
        self.children = {}
        self.passing = 0
        self.ending = 0

class CountingTrie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
            node.passing += 1
        node.ending += 1

    def walk(self, text):
        node = self.root
        for ch in text:
            node = node.children.get(ch)
            if not node:
                return None
        return node

    def count_words_equal_to(self, word):
        node = self.walk(word)
        return node.ending if node else 0

    def count_words_starting_with(self, prefix):
        node = self.walk(prefix)
        return node.passing if node else 0

    def erase(self, word):
        node = self.root
        for ch in word:
            node = node.children[ch]
            node.passing -= 1
        node.ending -= 1

trie = CountingTrie()
for w in ["apple", "apple", "app"]:
    trie.insert(w)
before = [trie.count_words_equal_to("apple"), trie.count_words_starting_with("app")]
trie.erase("apple")
print(before + [trie.count_words_equal_to("apple"), trie.count_words_starting_with("app")])  # [2, 3, 1, 2]

# Time Complexity: O(L) - per operation, l is the word length
# Space Complexity: O(L) - per inserted word
```

> **Interactive animation:** `code 80-q2`

2. Longest Word with All Prefixes (Core)

Return the longest word whose prefixes are all in the list too. On a tie return the alphabetically smallest, and return `"None"` if there is none.

```text
[n, ni, nin, ninj, ninja, ninga] -> ninja
```

<a id="30-trie-q2-trie-every-node-must-be-an-end"></a>

#### 1. Trie, every node must be an end **T(L), S(L)**

Insert all words. Then walk along each word and check that a word ends at **every** letter. The first letter where that is not true rules the word out.

```javascript
// Approach: Trie, every node must be an end
function completeWord(words) {
    const root = { children: new Map(), end: false };
    for (const word of words) {
        let node = root;
        for (const ch of word) {
            if (!node.children.has(ch)) node.children.set(ch, { children: new Map(), end: false });
            node = node.children.get(ch);
        }
        node.end = true;
    }
    let best = "";
    for (const word of words) {
        let node = root, complete = true;
        for (const ch of word) {
            node = node.children.get(ch);
            if (!node.end) { complete = false; break; }
        }
        if (complete && (word.length > best.length || (word.length === best.length && word < best))) best = word;
    }
    return best || "None";
}

console.log(completeWord(["n", "ni", "nin", "ninj", "ninja", "ninga"]));  // ninja
console.log(completeWord(["ab", "bc"]));  // None

// Time Complexity: O(L) - l is the total length of all words
// Space Complexity: O(L) - the trie
```

```python
# Approach: Trie, every node must be an end
class TrieNode:
    def __init__(self):
        self.children = {}
        self.end = False

def complete_word(words):
    root = TrieNode()
    for word in words:
        node = root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.end = True
    best = ""
    for word in words:
        node, complete = root, True
        for ch in word:
            node = node.children[ch]
            if not node.end:
                complete = False
                break
        if complete and (len(word) > len(best) or (len(word) == len(best) and word < best)):
            best = word
    return best or "None"

print(complete_word(["n", "ni", "nin", "ninj", "ninja", "ninga"]))  # ninja
print(complete_word(["ab", "bc"]))  # None

# Time Complexity: O(L) - l is the total length of all words
# Space Complexity: O(L) - the trie
```

> **Interactive animation:** `code 81-q1`

3. Number of distinct substrings in a string (Pro)

Return how many different substrings `s` has, including the empty one.

```text
"aba" -> 6   ("", a, b, ab, ba, aba)
```

<a id="30-trie-q3-set-of-all-substrings"></a>

#### 1. Set of all substrings **T(N^3), S(N^3)**

Collect all substrings in a set. For a long string this needs far too much memory.

```javascript
// Approach: Set of all substrings
function distinctSubstrings(s) {
    const seen = new Set([""]);
    for (let i = 0; i < s.length; i++) {
        for (let j = i + 1; j <= s.length; j++) seen.add(s.slice(i, j));
    }
    return seen.size;
}

console.log(distinctSubstrings("aba"));  // 6
console.log(distinctSubstrings("aaa"));  // 4

// Time Complexity: O(N^3) - n^2 substrings, each copied
// Space Complexity: O(N^3) - all different substrings
```

```python
# Approach: Set of all substrings
def distinct_substrings(s):
    seen = {""}
    for i in range(len(s)):
        for j in range(i + 1, len(s) + 1):
            seen.add(s[i:j])
    return len(seen)

print(distinct_substrings("aba"))  # 6
print(distinct_substrings("aaa"))  # 4

# Time Complexity: O(N^3) - n^2 substrings, each copied
# Space Complexity: O(N^3) - all different substrings
```

<a id="30-trie-q3-trie-of-all-suffixes"></a>

#### 2. Trie of all suffixes **T(N^2), S(N^2)**

Every substring is the beginning of some suffix. So put all suffixes into a trie. Each node stands for exactly one different substring: count the nodes when they are created. The root is the empty string.

```javascript
// Approach: Trie of all suffixes
function distinctSubstrings(s) {
    const root = { children: new Map() };
    let count = 1;
    for (let i = 0; i < s.length; i++) {
        let node = root;
        for (let j = i; j < s.length; j++) {
            if (!node.children.has(s[j])) {
                node.children.set(s[j], { children: new Map() });
                count++;
            }
            node = node.children.get(s[j]);
        }
    }
    return count;
}

console.log(distinctSubstrings("aba"));  // 6
console.log(distinctSubstrings("aaa"));  // 4

// Time Complexity: O(N^2) - n suffixes, one step per letter
// Space Complexity: O(N^2) - one node per different substring
```

```python
# Approach: Trie of all suffixes
class TrieNode:
    def __init__(self):
        self.children = {}

def distinct_substrings(s):
    root = TrieNode()
    count = 1
    for i in range(len(s)):
        node = root
        for j in range(i, len(s)):
            if s[j] not in node.children:
                node.children[s[j]] = TrieNode()
                count += 1
            node = node.children[s[j]]
    return count

print(distinct_substrings("aba"))  # 6
print(distinct_substrings("aaa"))  # 4

# Time Complexity: O(N^2) - n suffixes, one step per letter
# Space Complexity: O(N^2) - one node per different substring
```

> **Interactive animation:** `code 81-q2`

4. Maximum XOR of two numbers in an array (Core)

Return the largest XOR of two numbers in the array.

```text
[3, 9, 10, 5, 1] -> 15   (10 ^ 5)
```

<a id="30-trie-q4-trie-of-bits"></a>

#### 1. Trie of bits **T(31 * N), S(31 * N)**

Insert every number from its highest bit to its lowest. Then look for the best partner of each number: at every level take the opposite bit if that child exists. Then this bit of the XOR is 1.

```javascript
// Approach: Trie of bits
function maxXor(nums, bits = 31) {
    const root = { children: new Map() };
    for (const x of nums) {
        let node = root;
        for (let i = bits - 1; i >= 0; i--) {
            const bit = (x >> i) & 1;
            if (!node.children.has(bit)) node.children.set(bit, { children: new Map() });
            node = node.children.get(bit);
        }
    }
    let best = 0;
    for (const x of nums) {
        let node = root, xor = 0;
        for (let i = bits - 1; i >= 0; i--) {
            const bit = (x >> i) & 1;
            if (node.children.has(1 - bit)) {
                xor |= 1 << i;
                node = node.children.get(1 - bit);
            } else {
                node = node.children.get(bit);
            }
        }
        best = Math.max(best, xor);
    }
    return best;
}

console.log(maxXor([3, 9, 10, 5, 1]));  // 15
console.log(maxXor([26, 49, 30, 15, 69]));  // 116

// Time Complexity: O(31 * N) - 31 steps per number for inserting and for searching
// Space Complexity: O(31 * N) - the trie
```

```python
# Approach: Trie of bits
class TrieNode:
    def __init__(self):
        self.children = {}

def max_xor(nums, bits=31):
    root = TrieNode()
    for x in nums:
        node = root
        for i in range(bits - 1, -1, -1):
            bit = (x >> i) & 1
            if bit not in node.children:
                node.children[bit] = TrieNode()
            node = node.children[bit]
    best = 0
    for x in nums:
        node, xor = root, 0
        for i in range(bits - 1, -1, -1):
            bit = (x >> i) & 1
            if 1 - bit in node.children:
                xor |= 1 << i
                node = node.children[1 - bit]
            else:
                node = node.children[bit]
        best = max(best, xor)
    return best

print(max_xor([3, 9, 10, 5, 1]))  # 15
print(max_xor([26, 49, 30, 15, 69]))  # 116

# Time Complexity: O(31 * N) - 31 steps per number for inserting and for searching
# Space Complexity: O(31 * N) - the trie
```

> **Interactive animation:** `code 81-q3`

5. Maximum Xor with an element from an array (Pro)

For each query `[x, m]` return the largest XOR of `x` with a number of the array that is at most `m`, or `-1`.

```text
nums [4, 9, 2, 5, 0, 1], queries [3, 0], [3, 10], [7, 5], [7, 9] -> [3, 10, 7, 14]
```

<a id="30-trie-q5-sort-the-queries-by-their-limit"></a>

#### 1. Sort the queries by their limit **T(N log N + Q log Q + 31 * (N + Q)), S(31 * N)**

A trie cannot ignore numbers that are too large. So change the order of the work: answer the query with the smallest limit first, and insert only numbers up to this limit. For the next query you just add some more. Remember the original place of each query.

```javascript
// Approach: Sort the queries by their limit
function maxXorQueries(nums, queries, bits = 30) {
    nums.sort((a, b) => a - b);
    const order = queries.map((q, i) => [...q, i]).sort((a, b) => a[1] - b[1]);
    const root = { children: new Map() }, out = Array(queries.length).fill(-1);
    let next = 0;
    for (const [x, m, place] of order) {
        while (next < nums.length && nums[next] <= m) {
            let node = root;
            for (let i = bits - 1; i >= 0; i--) {
                const bit = (nums[next] >> i) & 1;
                if (!node.children.has(bit)) node.children.set(bit, { children: new Map() });
                node = node.children.get(bit);
            }
            next++;
        }
        if (next === 0) continue;
        let node = root, xor = 0;
        for (let i = bits - 1; i >= 0; i--) {
            const want = 1 - ((x >> i) & 1);
            if (node.children.has(want)) xor |= 1 << i;
            node = node.children.get(want) ?? node.children.get(1 - want);
        }
        out[place] = xor;
    }
    return out;
}

console.log(maxXorQueries([4, 9, 2, 5, 0, 1], [[3, 0], [3, 10], [7, 5], [7, 9]]));  // [ 3, 10, 7, 14 ]
console.log(maxXorQueries([5], [[1, 2]]));  // [ -1 ]

// Time Complexity: O(N log N + Q log Q + 31 * (N + Q)) - sorting both lists, then 31 steps per number and query
// Space Complexity: O(31 * N) - the trie and the answers
```

```python
# Approach: Sort the queries by their limit
class TrieNode:
    def __init__(self):
        self.children = {}

def max_xor_queries(nums, queries, bits=30):
    nums.sort()
    order = sorted((m, x, i) for i, (x, m) in enumerate(queries))
    root, out = TrieNode(), [-1] * len(queries)
    position = 0
    for m, x, place in order:
        while position < len(nums) and nums[position] <= m:
            node = root
            for i in range(bits - 1, -1, -1):
                bit = (nums[position] >> i) & 1
                if bit not in node.children:
                    node.children[bit] = TrieNode()
                node = node.children[bit]
            position += 1
        if position == 0:
            continue
        node, xor = root, 0
        for i in range(bits - 1, -1, -1):
            want = 1 - ((x >> i) & 1)
            if want in node.children:
                xor |= 1 << i
                node = node.children[want]
            else:
                node = node.children[1 - want]
        out[place] = xor
    return out

print(max_xor_queries([4, 9, 2, 5, 0, 1], [[3, 0], [3, 10], [7, 5], [7, 9]]))  # [3, 10, 7, 14]
print(max_xor_queries([5], [[1, 2]]))  # [-1]

# Time Complexity: O(N log N + Q log Q + 31 * (N + Q)) - sorting both lists, then 31 steps per number and query
# Space Complexity: O(31 * N) - the trie and the answers
```

> **Interactive animation:** `code 81-q4`

<a id="unit-15"></a>

## Unit 15 — Strings

Find a pattern in a text without comparing the same letters again.

---

<a id="31-string-matching"></a>

## 31. String Matching

### Theory

Find a pattern in a text without comparing the same letters again and again. The simple search needs `N * M` steps; all methods here need about `N + M`.

- **Simple search** `O(N * M)` <!-- bad -->
- **Rabin-Karp** `O(N + M)` <!-- good -->
- **KMP and Z** `O(N + M)` <!-- great -->

<a id="31-string-matching-hashing-in-strings"></a>

#### Hashing in strings

1. **Turn a string into a number**: `hash = s[0] * p^(m-1) + s[1] * p^(m-2) + ... + s[m-1]`, modulo a large prime. This is like reading digits in base `p`.
2. **Compare numbers instead of strings.** Different hashes mean different strings, for sure.
3. **Collision**: equal hashes can happen for different strings. So check the letters once more, or use two different hashes.
4. **Rolling**: when the window moves by one, remove the first letter and add the new one in one step.
5. **Prefix hashes**: with `h[i]` for the first `i` letters, the hash of any substring is `h[r] - h[l] * p^(r-l)`.

```text
base 10, digits as letters, window of length 3 in 31415

314 -> 314
 141 -> (314 - 3 * 100) * 10 + 1 = 141
  415 -> (141 - 1 * 100) * 10 + 5 = 415
```

```javascript
function rollingValues(digits, m) {
    const high = 10 ** (m - 1), out = [];
    let value = 0;
    for (let i = 0; i < digits.length; i++) {
        if (i >= m) value -= Number(digits[i - m]) * high;
        value = value * 10 + Number(digits[i]);
        if (i >= m - 1) out.push(value);
    }
    return out;
}

console.log(rollingValues("31415", 3));  // [ 314, 141, 415 ]
```

```python
def rolling_values(digits, m):
    high, out = 10 ** (m - 1), []
    value = 0
    for i in range(len(digits)):
        if i >= m:
            value -= int(digits[i - m]) * high
        value = value * 10 + int(digits[i])
        if i >= m - 1:
            out.append(value)
    return out

print(rolling_values("31415", 3))  # [314, 141, 415]
```

> **Interactive animation:** `code 83-c1`

<a id="31-string-matching-lps-and-z-two-ways-to-remember"></a>

#### LPS and Z: two ways to remember

1. **LPS array** (for KMP): `lps[i]` is the length of the longest part that is a real prefix **and** a suffix of the first `i + 1` letters. After a mismatch it tells how much is still matched.
2. **Z array**: `z[i]` is how many letters from position `i` on agree with the beginning of the string.

```text
index   0 1 2 3 4 5 6
s       a a b a a b x
lps     0 1 0 1 2 3 0
z       0 1 0 3 1 0 0
```

> **Analogy** 🔍
>
> **Picture it — singing along**
>
> You know a song and compare it with what you hear. When one word is wrong, you do not start the whole song again. You notice that the last words you heard are also the beginning of the song, and continue from there.

> **Tip**
>
> Many tasks become easy with a trick: build a new string such as `pattern + "#" + text` and calculate LPS or Z once.

> **Warning**
>
> The separator `#` must not appear in either string.

> **Key idea**
>
> Hash: compare numbers. LPS: how much stays after a mismatch. Z: how much agrees with the beginning.

### Questions

1. Rabin Karp Algorithm (Pro)

Return all positions at which `pattern` begins in `text`.

```text
text "ababcabcababc", pattern "abc" -> [2, 5, 10]
```

<a id="31-string-matching-q1-rolling-hash"></a>

#### 1. Rolling hash **T(N + M), S(1)**

Calculate the hash of the pattern and of the first window. Move the window and update its hash in one step. Only if the hashes are equal, compare the letters. The modulus is chosen so that all products stay exact in JavaScript.

```javascript
// Approach: Rolling hash
function rabinKarp(text, pattern) {
    const P = 31, MOD = 1000003, m = pattern.length;
    const code = (ch) => ch.charCodeAt(0) - 96;
    let high = 1, want = 0, have = 0;
    for (let i = 1; i < m; i++) high = (high * P) % MOD;
    for (const ch of pattern) want = (want * P + code(ch)) % MOD;
    const out = [];
    for (let i = 0; i < text.length; i++) {
        if (i >= m) have = (have - ((code(text[i - m]) * high) % MOD) + MOD) % MOD;
        have = (have * P + code(text[i])) % MOD;
        const start = i - m + 1;
        if (start >= 0 && have === want && text.slice(start, i + 1) === pattern) out.push(start);
    }
    return out;
}

console.log(rabinKarp("ababcabcababc", "abc"));  // [ 2, 5, 10 ]
console.log(rabinKarp("aaaa", "aa"));  // [ 0, 1, 2 ]

// Time Complexity: O(N + M) - on average; O(N * M) if many hashes collide
// Space Complexity: O(1) - a few numbers
```

```python
# Approach: Rolling hash
def rabin_karp(text, pattern):
    P, MOD, m = 31, 1000003, len(pattern)
    high = 1
    for _ in range(1, m):
        high = high * P % MOD
    want = have = 0
    for ch in pattern:
        want = (want * P + ord(ch) - 96) % MOD
    out = []
    for i in range(len(text)):
        if i >= m:
            have = (have - (ord(text[i - m]) - 96) * high) % MOD
        have = (have * P + ord(text[i]) - 96) % MOD
        start = i - m + 1
        if start >= 0 and have == want and text[start:i + 1] == pattern:
            out.append(start)
    return out

print(rabin_karp("ababcabcababc", "abc"))  # [2, 5, 10]
print(rabin_karp("aaaa", "aa"))  # [0, 1, 2]

# Time Complexity: O(N + M) - on average; O(N * M) if many hashes collide
# Space Complexity: O(1) - a few numbers
```

> **Interactive animation:** `code 83-q1`

2. Z function (Pro)

Return all positions at which `pattern` begins in `text`, using the Z array.

```text
text "xabcabcy", pattern "abc" -> [1, 4]
```

<a id="31-string-matching-q2-z-array-of-pattern-text"></a>

#### 1. Z array of pattern # text **T(N + M), S(N + M)**

Calculate `z` for `pattern + "#" + text`. Wherever `z` equals the length of the pattern, there is a match. Keep the window `[left, right)` that agrees with the beginning and reaches farthest. Inside this window, copy the value from the matching place at the beginning, and compare letters only beyond `right`.

```javascript
// Approach: Z array of pattern # text
function zSearch(text, pattern) {
    const s = pattern + "#" + text;
    const z = Array(s.length).fill(0), out = [];
    let left = 0, right = 0;
    for (let i = 1; i < s.length; i++) {
        if (i < right) z[i] = Math.min(right - i, z[i - left]);
        while (i + z[i] < s.length && s[z[i]] === s[i + z[i]]) z[i]++;
        if (i + z[i] > right) {
            left = i;
            right = i + z[i];
        }
        if (z[i] === pattern.length) out.push(i - pattern.length - 1);
    }
    return out;
}

console.log(zSearch("xabcabcy", "abc"));  // [ 1, 4 ]
console.log(zSearch("aaaa", "aa"));  // [ 0, 1, 2 ]

// Time Complexity: O(N + M) - the window only moves forward
// Space Complexity: O(N + M) - the Z array
```

```python
# Approach: Z array of pattern # text
def z_search(text, pattern):
    s = pattern + "#" + text
    z, out = [0] * len(s), []
    left = right = 0
    for i in range(1, len(s)):
        if i < right:
            z[i] = min(right - i, z[i - left])
        while i + z[i] < len(s) and s[z[i]] == s[i + z[i]]:
            z[i] += 1
        if i + z[i] > right:
            left = i
            right = i + z[i]
        if z[i] == len(pattern):
            out.append(i - len(pattern) - 1)
    return out

print(z_search("xabcabcy", "abc"))  # [1, 4]
print(z_search("aaaa", "aa"))  # [0, 1, 2]

# Time Complexity: O(N + M) - the window only moves forward
# Space Complexity: O(N + M) - the Z array
```

> **Interactive animation:** `code 83-q2`

3. KMP Algorithm or LPS array (Pro)

Return all positions at which `pattern` begins in `text`, using the LPS array.

```text
text "abcabcabd", pattern "abcabd" -> [3]
```

<a id="31-string-matching-q3-never-go-back-in-the-text"></a>

#### 1. Never go back in the text **T(N + M), S(M)**

First build the LPS array of the pattern. Then read the text once. `matched` is the number of pattern letters that agree. After a mismatch, set it to `lps[matched - 1]` and try again: that beginning of the pattern is known to stand here already.

```javascript
// Approach: Never go back in the text
function buildLps(p) {
    const lps = [0];
    let len = 0;
    for (let i = 1; i < p.length; i++) {
        while (len > 0 && p[i] !== p[len]) len = lps[len - 1];
        if (p[i] === p[len]) len++;
        lps.push(len);
    }
    return lps;
}

function kmp(text, pattern) {
    const lps = buildLps(pattern), out = [];
    let matched = 0;
    for (let i = 0; i < text.length; i++) {
        while (matched > 0 && text[i] !== pattern[matched]) matched = lps[matched - 1];
        if (text[i] === pattern[matched]) matched++;
        if (matched === pattern.length) {
            out.push(i - matched + 1);
            matched = lps[matched - 1];
        }
    }
    return out;
}

console.log(kmp("abcabcabd", "abcabd"));  // [ 3 ]
console.log(kmp("aaaa", "aa"));  // [ 0, 1, 2 ]

// Time Complexity: O(N + M) - every letter of the text is read once
// Space Complexity: O(M) - the LPS array
```

```python
# Approach: Never go back in the text
def build_lps(p):
    lps, length = [0], 0
    for i in range(1, len(p)):
        while length > 0 and p[i] != p[length]:
            length = lps[length - 1]
        if p[i] == p[length]:
            length += 1
        lps.append(length)
    return lps

def kmp(text, pattern):
    lps, out = build_lps(pattern), []
    matched = 0
    for i in range(len(text)):
        while matched > 0 and text[i] != pattern[matched]:
            matched = lps[matched - 1]
        if text[i] == pattern[matched]:
            matched += 1
        if matched == len(pattern):
            out.append(i - matched + 1)
            matched = lps[matched - 1]
    return out

print(kmp("abcabcabd", "abcabd"))  # [3]
print(kmp("aaaa", "aa"))  # [0, 1, 2]

# Time Complexity: O(N + M) - every letter of the text is read once
# Space Complexity: O(M) - the LPS array
```

> **Interactive animation:** `code 83-q3`

4. Shortest Palindrome (Pro)

Add letters only **in front of** `s` so that it becomes a palindrome. Return the shortest result.

```text
"aacecaaa" -> "aaacecaaa"      "abcd" -> "dcbabcd"
```

<a id="31-string-matching-q4-longest-palindromic-prefix-with-lps"></a>

#### 1. Longest palindromic prefix with LPS **T(N), S(N)**

Only the part behind the longest palindromic **prefix** must be mirrored to the front. To find this prefix, build `s + "#" + reversed(s)`. A prefix of `s` that is also a suffix of the reversed string is a palindrome. The last LPS value is its length.

```javascript
// Approach: Longest palindromic prefix with LPS
function shortestPalindrome(s) {
    const reversed = [...s].reverse().join("");
    const joined = s + "#" + reversed;
    const lps = [0];
    let len = 0;
    for (let i = 1; i < joined.length; i++) {
        while (len > 0 && joined[i] !== joined[len]) len = lps[len - 1];
        if (joined[i] === joined[len]) len++;
        lps.push(len);
    }
    return reversed.slice(0, s.length - len) + s;
}

console.log(shortestPalindrome("aacecaaa"));  // aaacecaaa
console.log(shortestPalindrome("abcd"));  // dcbabcd

// Time Complexity: O(N) - one LPS array of length 2n + 1
// Space Complexity: O(N) - the joined string and the array
```

```python
# Approach: Longest palindromic prefix with LPS
def shortest_palindrome(s):
    reversed_s = s[::-1]
    joined = s + "#" + reversed_s
    lps, length = [0], 0
    for i in range(1, len(joined)):
        while length > 0 and joined[i] != joined[length]:
            length = lps[length - 1]
        if joined[i] == joined[length]:
            length += 1
        lps.append(length)
    return reversed_s[:len(s) - length] + s

print(shortest_palindrome("aacecaaa"))  # aaacecaaa
print(shortest_palindrome("abcd"))  # dcbabcd

# Time Complexity: O(N) - one LPS array of length 2n + 1
# Space Complexity: O(N) - the joined string and the array
```

> **Interactive animation:** `code 83-q4`

<a id="unit-16"></a>

## Unit 16 — Bit Manipulation

Let equal things cancel, split by one bit, or use a number as a set.

---

<a id="32-bit-manipulation"></a>

## 32. Bit Manipulation

### Theory

Computers store numbers as bits. If you work on the bits directly, many questions about parity, powers of two and pairs take only one step.

<a id="32-bit-manipulation-bits-and-tricks"></a>

#### Bits and tricks

1. The bit at position `i` (counted from the right, starting with 0) has the value `2^i`. So `13 = 1101 = 8 + 4 + 1`.
2. **AND** `&`: 1 if both are 1. Use it to test or clear bits.
3. **OR** `|`: 1 if at least one is 1. Use it to set bits.
4. **XOR** `^`: 1 if they are different. Use it to flip bits and to cancel pairs.
5. **NOT** `~`: flips all bits. **Shift** `<<` and `>>`: multiply and divide by 2.
6. **Negative numbers** use the two's complement: `-x = ~x + 1`.

```text
         i-th bit of n
test     (n >> i) & 1
set      n | (1 << i)
clear    n & ~(1 << i)
flip     n ^ (1 << i)

lowest set bit      n & -n          12 (1100) -> 4 (0100)
remove lowest bit   n & (n - 1)     12 (1100) -> 8 (1000)
```

```javascript
function tricks(n) {
    return [n & 1, n & -n, n & (n - 1), n ^ n, n ^ 0];
}

console.log(tricks(12));  // [ 0, 4, 8, 0, 12 ]

function toBinary(n) {
    let bits = "";
    while (n > 0) {
        bits = (n & 1) + bits;
        n >>= 1;
    }
    return bits || "0";
}

console.log(toBinary(13));  // 1101
```

```python
def tricks(n):
    return [n & 1, n & -n, n & (n - 1), n ^ n, n ^ 0]

print(tricks(12))  # [0, 4, 8, 0, 12]

def to_binary(n):
    bits = ""
    while n > 0:
        bits = str(n & 1) + bits
        n >>= 1
    return bits or "0"

print(to_binary(13))  # 1101
```

> **Interactive animation:** `code 39-c1`

<a id="32-bit-manipulation-cancel-split-or-count"></a>

#### Cancel, split or count

1. **Everything twice, one single**: XOR of all items.
2. **Two singles**: their XOR has at least one set bit. Use this bit to split all numbers into two groups.
3. **Everything three times**: count each bit modulo 3.
4. **Subsets as numbers**: from `0` to `2^n - 1`, bit `i` says whether item `i` is in the subset.
5. **Repeating and missing**: two unknown numbers need two equations.

```javascript
function xorSteps(nums) {
    const steps = [];
    let xor = 0;
    for (const x of nums) {
        xor ^= x;
        steps.push(xor);
    }
    return steps;
}

console.log(xorSteps([4, 1, 4, 1, 7]));  // [ 4, 5, 1, 0, 7 ]
```

```python
def xor_steps(nums):
    steps = []
    xor = 0
    for x in nums:
        xor ^= x
        steps.append(xor)
    return steps

print(xor_steps([4, 1, 4, 1, 7]))  # [4, 5, 1, 0, 7]
```

> **Interactive animation:** `code 41-c1`

> **Analogy** 💡
>
> **Picture it — a row of light switches**
>
> A number is a row of switches. AND with a mask looks at some switches, OR turns some on, and XOR presses some of them. Pressing the same switch twice changes nothing: that is why pairs cancel.

> **Tip**
>
> Learn `x ^ x = 0`, `x ^ 0 = x` and `n & (n - 1)` by heart. These three solve most bit questions.

> **Warning**
>
> Comparison operators bind stronger than bit operators in JavaScript: write `(n & 1) === 0` with brackets. Bit operations there also work on 32 bits only.

> **Warning**
>
> In JavaScript, `>>` keeps the sign. For 32-bit patterns use `>>>`, which fills with zeros.

> **Key idea**
>
> AND tests, OR sets, XOR flips and cancels.

### Questions

1. Power Set Bit Manipulation (Core)

Return all subsets of `nums`, using bit masks instead of recursion.

```text
[1, 2, 3], mask 5 (101) -> [1, 3]
```

<a id="32-bit-manipulation-q1-one-mask-per-subset"></a>

#### 1. One mask per subset **T(N * 2^N), S(1)**

Every number from `0` to `2^n - 1` is one combination of "in" and "out". Bit `i` belongs to item `i`.

```javascript
// Approach: One mask per subset
function subsets(nums) {
    const out = [];
    for (let mask = 0; mask < 1 << nums.length; mask++) {
        const subset = [];
        for (let i = 0; i < nums.length; i++) {
            if (mask & (1 << i)) subset.push(nums[i]);
        }
        out.push(subset);
    }
    return out;
}

console.log(JSON.stringify(subsets([1, 2, 3])));  // [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]

// Time Complexity: O(N * 2^N) - 2^n masks, n bits each
// Space Complexity: O(1) - only the answer is stored
```

```python
# Approach: One mask per subset
def subsets(nums):
    out = []
    for mask in range(1 << len(nums)):
        subset = []
        for i in range(len(nums)):
            if mask & (1 << i):
                subset.append(nums[i])
        out.append(subset)
    return out

print((subsets([1, 2, 3])))  # [[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]

# Time Complexity: O(N * 2^N) - 2^n masks, n bits each
# Space Complexity: O(1) - only the answer is stored
```

> **Interactive animation:** `code 41-q6`

2. Single Number - II (Core)

Every number appears three times, except one that appears once. Return that one.

```text
[2, 2, 3, 2] -> 3
```

<a id="32-bit-manipulation-q2-count-each-bit-modulo-3"></a>

#### 1. Count each bit modulo 3 **T(32 * N), S(1)**

Look at one bit position at a time. The numbers that appear three times add 0 or 3 to the count. So the remainder by 3 is the bit of the single number. The code below handles numbers from 0 on; for negative numbers the highest bit needs extra care.

```javascript
// Approach: Count each bit modulo 3
function singleNumber(nums, bits = 31) {
    let answer = 0;
    for (let i = 0; i < bits; i++) {
        let count = 0;
        for (const x of nums) count += (x >> i) & 1;
        if (count % 3 === 1) answer |= 1 << i;
    }
    return answer;
}

console.log(singleNumber([2, 2, 3, 2]));  // 3
console.log(singleNumber([5, 0, 5, 5, 0, 0, 99]));  // 99

// Time Complexity: O(32 * N) - one pass per bit position
// Space Complexity: O(1) - two numbers
```

```python
# Approach: Count each bit modulo 3
def single_number(nums, bits=31):
    answer = 0
    for i in range(bits):
        count = 0
        for x in nums:
            count += (x >> i) & 1
        if count % 3 == 1:
            answer |= 1 << i
    return answer

print(single_number([2, 2, 3, 2]))  # 3
print(single_number([5, 0, 5, 5, 0, 0, 99]))  # 99

# Time Complexity: O(32 * N) - one pass per bit position
# Space Complexity: O(1) - two numbers
```

<a id="32-bit-manipulation-q2-two-buckets"></a>

#### 2. Two buckets **T(N), S(1)**

`ones` holds the bits seen once so far, `twos` the bits seen twice. A new number goes into `ones` unless it is already in `twos`, and then into `twos` unless it is in `ones`. The third time it is in neither: it has disappeared.

```javascript
// Approach: Two buckets
function singleNumber(nums) {
    let ones = 0, twos = 0;
    for (const x of nums) {
        ones = (ones ^ x) & ~twos;
        twos = (twos ^ x) & ~ones;
    }
    return ones;
}

console.log(singleNumber([2, 2, 3, 2]));  // 3
console.log(singleNumber([5, 0, 5, 5, 0, 0, 99]));  // 99

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - two numbers
```

```python
# Approach: Two buckets
def single_number(nums):
    ones = twos = 0
    for x in nums:
        ones = (ones ^ x) & ~twos
        twos = (twos ^ x) & ~ones
    return ones

print(single_number([2, 2, 3, 2]))  # 3
print(single_number([5, 0, 5, 5, 0, 0, 99]))  # 99

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - two numbers
```

> **Interactive animation:** `code 41-q3`

3. Single Number - III (Pro)

Every number appears twice, except **two** numbers that appear once. Return both, the smaller one first.

```text
[1, 2, 1, 3, 2, 5] -> [3, 5]
```

<a id="32-bit-manipulation-q3-split-by-a-bit-that-differs"></a>

#### 1. Split by a bit that differs **T(N), S(1)**

The XOR of everything is `a ^ b`. It is not zero, so take its lowest set bit: at this position `a` and `b` differ. Put all numbers into two groups by this bit. Equal numbers land in the same group and cancel, and `a` and `b` are in different groups.

```javascript
// Approach: Split by a bit that differs
function twoSingles(nums) {
    let xor = 0;
    for (const x of nums) xor ^= x;
    const bit = xor & -xor;
    let a = 0, b = 0;
    for (const x of nums) {
        if (x & bit) a ^= x;
        else b ^= x;
    }
    return a < b ? [a, b] : [b, a];
}

console.log(twoSingles([1, 2, 1, 3, 2, 5]));  // [ 3, 5 ]

// Time Complexity: O(N) - two passes
// Space Complexity: O(1) - three numbers
```

```python
# Approach: Split by a bit that differs
def two_singles(nums):
    xor = 0
    for x in nums:
        xor ^= x
    bit = xor & -xor
    a = b = 0
    for x in nums:
        if x & bit:
            a ^= x
        else:
            b ^= x
    return [a, b] if a < b else [b, a]

print(two_singles([1, 2, 1, 3, 2, 5]))  # [3, 5]

# Time Complexity: O(N) - two passes
# Space Complexity: O(1) - three numbers
```

> **Interactive animation:** `code 41-q4`

4. Find the repeating and missing number (Core)

`nums` should contain `1` to `n` once each, but one number appears twice and one is missing. Return `[repeating, missing]`.

```text
[3, 5, 4, 1, 1] -> [1, 2]
```

<a id="32-bit-manipulation-q4-count-array"></a>

#### 1. Count array **T(N), S(N)**

Count each number. The counter `2` is the repeating one, the counter `0` is the missing one.

```javascript
// Approach: Count array
function repeatAndMissing(nums) {
    const count = Array(nums.length + 1).fill(0);
    for (const x of nums) count[x]++;
    let repeating = -1, missing = -1;
    for (let v = 1; v <= nums.length; v++) {
        if (count[v] === 2) repeating = v;
        if (count[v] === 0) missing = v;
    }
    return [repeating, missing];
}

console.log(repeatAndMissing([3, 5, 4, 1, 1]));  // [ 1, 2 ]

// Time Complexity: O(N) - two passes
// Space Complexity: O(N) - one counter per number
```

```python
# Approach: Count array
def repeat_and_missing(nums):
    count = [0] * (len(nums) + 1)
    for x in nums:
        count[x] += 1
    repeating = missing = -1
    for v in range(1, len(nums) + 1):
        if count[v] == 2:
            repeating = v
        if count[v] == 0:
            missing = v
    return [repeating, missing]

print(repeat_and_missing([3, 5, 4, 1, 1]))  # [1, 2]

# Time Complexity: O(N) - two passes
# Space Complexity: O(N) - one counter per number
```

<a id="32-bit-manipulation-q4-two-equations"></a>

#### 2. Two equations **T(N), S(1)**

Call the repeating number `x` and the missing one `y`. The sum of the array minus the expected sum is `x - y`. The sum of the squares minus the expected one is `x^2 - y^2`, which equals `(x - y)(x + y)`. Divide to get `x + y`, then solve.

```javascript
// Approach: Two equations
function repeatAndMissing(nums) {
    let diff = 0, squares = 0;
    for (let i = 0; i < nums.length; i++) {
        const expected = i + 1;
        diff += nums[i] - expected;                      // x - y
        squares += nums[i] ** 2 - expected ** 2;         // x^2 - y^2
    }
    const sum = squares / diff;                          // x + y
    const x = (diff + sum) / 2;
    return [x, sum - x];
}

console.log(repeatAndMissing([3, 5, 4, 1, 1]));  // [ 1, 2 ]

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - two sums
```

```python
# Approach: Two equations
def repeat_and_missing(nums):
    diff = squares = 0
    for i, value in enumerate(nums):
        expected = i + 1
        diff += value - expected                      # x - y
        squares += value ** 2 - expected ** 2         # x^2 - y^2
    total = squares // diff                           # x + y
    x = (diff + total) // 2
    return [x, total - x]

print(repeat_and_missing([3, 5, 4, 1, 1]))  # [1, 2]

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - two sums
```

> **Interactive animation:** `code 17-q2`

<a id="unit-17"></a>

## Unit 17 — Mathematics

Learn about many numbers at once instead of testing them one by one.

---

<a id="33-number-theory"></a>

## 33. Number Theory

### Theory

To know about **many** numbers, do not test them one by one. Go through the multiples of each prime and let it mark all numbers at once.

- **Test one number** `O(sqrt N)` <!-- good -->
- **Sieve up to N** `O(N log log N)` <!-- great -->
- **Factorise with a prepared table** `O(log N)` <!-- great -->

1. **Sieve**: start with all numbers as "prime". For each prime `p`, cross out `p * p, p * p + p, ...`.
2. **Why from `p * p`?** Smaller multiples have a smaller prime factor and are already crossed out.
3. **Why only up to the square root?** A number `<= N` that is not prime has a prime factor `<= sqrt(N)`.
4. **Smallest prime factor (SPF)**: instead of a flag, store the first prime that hits a number. Then any number can be divided into its prime factors in a few steps.
5. **Range queries**: with prefix sums over the flags, "how many primes from L to R?" is one subtraction.

```text
sieve up to 20

 2  3  4  5  6  7  8  9 10 11 12 13 14 15 16 17 18 19 20
 2  3  .  5  .  7  .  9  . 11  . 13  . 15  . 17  . 19  .     after p = 2
 2  3  .  5  .  7  .  .  . 11  . 13  .  .  . 17  . 19  .     after p = 3
p = 5: 5 * 5 = 25 > 20, finished
```

```javascript
function crossedOutBy(n) {
    const by = Array(n + 1).fill(0);
    for (let p = 2; p * p <= n; p++) {
        if (by[p] !== 0) continue;
        for (let m = p * p; m <= n; m += p) if (by[m] === 0) by[m] = p;
    }
    return by.slice(2);   // 0 means: never crossed out, so prime
}

console.log(crossedOutBy(12));
// [
//   0, 0, 2, 0, 2,
//   0, 2, 3, 2, 0,
//   2
// ]
```

```python
def crossed_out_by(n):
    by = [0] * (n + 1)
    p = 2
    while p * p <= n:
        if by[p] == 0:
            for m in range(p * p, n + 1, p):
                if by[m] == 0:
                    by[m] = p
        p += 1
    return by[2:]   # 0 means: never crossed out, so prime

print(crossed_out_by(12))  # [0, 0, 2, 0, 2, 0, 2, 3, 2, 0, 2]
```

> **Interactive animation:** `code 84-c1`

> **Analogy** 🔢
>
> **Picture it — lockers in a hallway**
>
> One person closes every second locker, the next one every third, and so on. Nobody asks a locker whether it is prime. The lockers that nobody closed are the primes.

> **Tip**
>
> Prepare the sieve **once**, for the largest number in all queries. Then answer every query from the table.

> **Warning**
>
> `0` and `1` are not prime. Forgetting them makes every count wrong by one or two.

> **Interview**
>
> `O(N log log N)` comes from the sum `N/2 + N/3 + N/5 + ...` over the primes. In practice it is nearly linear.

> **Key idea**
>
> Mark multiples from `p * p`, stop at the square root, prepare once and answer often.

### Questions

1. Print all primes till N (Core)

Return all primes from 2 to `n`.

```text
n = 20 -> [2, 3, 5, 7, 11, 13, 17, 19]
```

<a id="33-number-theory-q1-test-each-number"></a>

#### 1. Test each number **T(N * sqrt N), S(1)**

Check every number up to its square root. This is fine for small `n`.

```javascript
// Approach: Test each number
function primesUpTo(n) {
    const out = [];
    for (let x = 2; x <= n; x++) {
        let prime = true;
        for (let d = 2; d * d <= x; d++) {
            if (x % d === 0) { prime = false; break; }
        }
        if (prime) out.push(x);
    }
    return out;
}

console.log(primesUpTo(20));
// [
//    2,  3,  5,  7,
//   11, 13, 17, 19
// ]
console.log(primesUpTo(1));  // []

// Time Complexity: O(N * sqrt N) - a square root test per number
// Space Complexity: O(1) - only the answer is stored
```

```python
# Approach: Test each number
def primes_up_to(n):
    out = []
    for x in range(2, n + 1):
        prime = True
        d = 2
        while d * d <= x:
            if x % d == 0:
                prime = False
                break
            d += 1
        if prime:
            out.append(x)
    return out

print(primes_up_to(20))  # [2, 3, 5, 7, 11, 13, 17, 19]
print(primes_up_to(1))  # []

# Time Complexity: O(N * sqrt N) - a square root test per number
# Space Complexity: O(1) - only the answer is stored
```

<a id="33-number-theory-q1-sieve-of-eratosthenes"></a>

#### 2. Sieve of Eratosthenes **T(N log log N), S(N)**

Mark all multiples of each prime, starting at its square. What is never marked is prime.

```javascript
// Approach: Sieve of Eratosthenes
function primesUpTo(n) {
    const prime = Array(n + 1).fill(true);
    for (let p = 2; p * p <= n; p++) {
        if (!prime[p]) continue;
        for (let m = p * p; m <= n; m += p) prime[m] = false;
    }
    const out = [];
    for (let x = 2; x <= n; x++) if (prime[x]) out.push(x);
    return out;
}

console.log(primesUpTo(20));
// [
//    2,  3,  5,  7,
//   11, 13, 17, 19
// ]
console.log(primesUpTo(1));  // []

// Time Complexity: O(N log log N) - each prime marks its multiples
// Space Complexity: O(N) - one flag per number
```

```python
# Approach: Sieve of Eratosthenes
def primes_up_to(n):
    prime = [True] * (n + 1)
    p = 2
    while p * p <= n:
        if prime[p]:
            for m in range(p * p, n + 1, p):
                prime[m] = False
        p += 1
    out = []
    for x in range(2, n + 1):
        if prime[x]:
            out.append(x)
    return out

print(primes_up_to(20))  # [2, 3, 5, 7, 11, 13, 17, 19]
print(primes_up_to(1))  # []

# Time Complexity: O(N log log N) - each prime marks its multiples
# Space Complexity: O(N) - one flag per number
```

> **Interactive animation:** `code 84-q1`
