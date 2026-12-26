<!--
Source: dsa-150-course.html
Title: DSA 150 Course | TechToday
Description: All 150 problems of Striver’s 150 in the same order, grouped by pattern: arrays, hashing, sliding window, binary search, strings, stacks, linked lists, trees, BSTs, heaps, backtracking, greedy, graphs, dynamic programming, tries, bits and maths.
Theme-color: #0b0d10
Stylesheets: dsa-study.css, ../../site-header.css
Scripts: dsa-a2z-walk.js, dsa-study.js
Body-class: is-all is-a2z is-dsa150
Back-href: dsa-courses.html
Back-label: DSA Courses
Footer: DSA 150 Course
-->

Navigation: [TechToday](../../index.html) · [← DSA Courses](dsa-courses.html)

<a id="dsa-150-course"></a>

# DSA 150

Follow Striver’s 150 in the same order and with the same sections: every topic is one pattern, from a first linear scan to partition DP. Open any topic, solution or animation: every solution is written in JavaScript and Python, and every animation replays a real run of that code line by line.

<a id="table-of-contents"></a>

## Table of Contents

*Unit 1 — Arrays*

1. [Arrays: Linear Scan and State Tracking](#1-arrays-linear-scan-and-state-tracking)
2. [Two Pointer and In-place Manipulation](#2-two-pointer-and-in-place-manipulation)
3. [Divide and Conquer / Merge Sort](#3-divide-and-conquer-merge-sort)

*Unit 2 — Hashing*

4. [Hash Sets and Prefix Hashing](#4-hash-sets-and-prefix-hashing)

*Unit 3 — Sliding Window and Two Pointers*

5. [Counting Windows and Exact Counts](#5-counting-windows-and-exact-counts)
6. [Sliding Window Optimization](#6-sliding-window-optimization)

*Unit 4 — Binary Search*

7. [Sorted, Rotated and Matrix Search](#7-sorted-rotated-and-matrix-search)
8. [Search on Answer](#8-search-on-answer)
9. [Partition Search on Sorted Arrays](#9-partition-search-on-sorted-arrays)

*Unit 5 — Strings*

10. [Strings: Linear Scan and State Tracking](#10-strings-linear-scan-and-state-tracking)
11. [String Matching / Rolling Hash](#11-string-matching-rolling-hash)

*Unit 6 — Stack and Queues*

12. [Stack, Queue and Data Structure Design](#12-stack-queue-and-data-structure-design)
13. [Monotonic Stack / Queue](#13-monotonic-stack-queue)

*Unit 7 — Linked List*

14. [Pointer Traversal and Cycle Detection](#14-pointer-traversal-and-cycle-detection)
15. [In-place Reversal, Rewiring and Merging](#15-in-place-reversal-rewiring-and-merging)

*Unit 8 — Binary Trees*

16. [Tree DFS, Construction and Tree DP](#16-tree-dfs-construction-and-tree-dp)
17. [BFS / Views and Tree Transformations](#17-bfs-views-and-tree-transformations)

*Unit 9 — Binary Search Trees*

18. [BST Ordering and Inorder](#18-bst-ordering-and-inorder)

*Unit 10 — Heaps*

19. [Heap and Priority Queue](#19-heap-and-priority-queue)

*Unit 11 — Recursion and Backtracking*

20. [Subsets, Combinations and Partitioning](#20-subsets-combinations-and-partitioning)
21. [Constraint Satisfaction and Grid Search](#21-constraint-satisfaction-and-grid-search)

*Unit 12 — Greedy Algorithms*

22. [Intervals / Scheduling](#22-intervals-scheduling)
23. [Greedy Choice and Feasibility](#23-greedy-choice-and-feasibility)

*Unit 13 — Graphs*

24. [Graph DFS / BFS and Grid Traversal](#24-graph-dfs-bfs-and-grid-traversal)
25. [Graph Ordering and Structural Properties](#25-graph-ordering-and-structural-properties)
26. [Disjoint Set Union and MST](#26-disjoint-set-union-and-mst)
27. [Shortest Path](#27-shortest-path)

*Unit 14 — Dynamic Programming*

28. [Linear, Grid and Multi-State DP](#28-linear-grid-and-multi-state-dp)
29. [Knapsack / Subset DP](#29-knapsack-subset-dp)
30. [LIS, Sequence and String DP](#30-lis-sequence-and-string-dp)
31. [Interval / Partition DP](#31-interval-partition-dp)

*Unit 15 — Tries*

32. [Prefix Matching and Bitwise Trie](#32-prefix-matching-and-bitwise-trie)

*Unit 16 — Bit Manipulation*

33. [Bitwise XOR and Bitmask Enumeration](#33-bitwise-xor-and-bitmask-enumeration)

*Unit 17 — Mathematics*

34. [Number Theory](#34-number-theory)

---

<a id="unit-1"></a>

## Unit 1 — Arrays

One pass with the right memory, two pointers that work in place, and merge sort as a counting tool.

---

<a id="1-arrays-linear-scan-and-state-tracking"></a>

## 1. Arrays: Linear Scan and State Tracking

### Theory

Go through the array once and carry a small piece of information from item to item. The whole difficulty is choosing what to remember.

1. **Decide what to remember**: a sum, a count, the previous item, or two positions.
2. **Choose its start value**: `0` for sums and counts, the first item for comparisons.
3. **Update it in the loop**, then return it.

<a id="1-arrays-linear-scan-and-state-tracking-what-to-carry"></a>

#### What to carry

1. **Reader and writer**: the reader looks at every item, the writer marks where the next good item goes. The writer is never ahead of the reader, so nothing is lost.
2. **Missing value**: compare what you have with what you should have, with a sum or with XOR.
3. **Cancel pairs**: the majority survives when different items remove each other.
4. **Drop what cannot help**: a negative running sum never helps the next subarray (Kadane).
5. **Products**: a negative number turns the smallest product into the largest, so keep both.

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

> **Key idea**
>
> One pass, one remembered value. Say in one sentence what the variable means after `i` items, and the loop is correct.

### Questions

1. Move Zeros to End (Basic)

Move all zeros to the end and keep the order of the other items. Work in place.

```text
[0, 1, 0, 3, 12] -> [1, 3, 12, 0, 0]
```

<a id="1-arrays-linear-scan-and-state-tracking-q1-reader-and-writer"></a>

#### 1. Reader and writer **T(N), S(1)**

`write` is the first place that does not hold a kept item yet. When the reader finds a non-zero item, swap it to that place. Everything between the two indexes is zero, so the swap moves a zero to the right.

```javascript
// Approach: Reader and writer
function moveZeros(nums) {
    let write = 0;
    for (let read = 0; read < nums.length; read++) {
        if (nums[read] !== 0) {
            [nums[write], nums[read]] = [nums[read], nums[write]];
            write++;
        }
    }
    return nums;
}

console.log(moveZeros([0, 1, 0, 3, 12]));  // [ 1, 3, 12, 0, 0 ]

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - two indexes
```

```python
# Approach: Reader and writer
def move_zeros(nums):
    write = 0
    for read in range(len(nums)):
        if nums[read] != 0:
            nums[write], nums[read] = nums[read], nums[write]
            write += 1
    return nums

print(move_zeros([0, 1, 0, 3, 12]))  # [1, 3, 12, 0, 0]

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - two indexes
```

> **Interactive animation:** `code 15-q1`

2. Remove duplicates from sorted array (Basic)

`nums` is sorted. Keep each value once at the front of the array and return how many different values there are.

```text
[1, 1, 2, 2, 3] -> 3, and the array starts with 1, 2, 3
```

<a id="1-arrays-linear-scan-and-state-tracking-q2-reader-and-writer"></a>

#### 1. Reader and writer **T(N), S(1)**

Because of the order, equal values are neighbours. An item is new exactly when it differs from the **last kept** item. Then it gets the next free place.

```javascript
// Approach: Reader and writer
function removeDuplicates(nums) {
    if (nums.length === 0) return 0;
    let last = 0;
    for (let read = 1; read < nums.length; read++) {
        if (nums[read] !== nums[last]) {
            last++;
            nums[last] = nums[read];
        }
    }
    return last + 1;
}

console.log(removeDuplicates([1, 1, 2, 2, 3]));  // 3
console.log(removeDuplicates([]));  // 0

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - two indexes
```

```python
# Approach: Reader and writer
def remove_duplicates(nums):
    if not nums:
        return 0
    last = 0
    for read in range(1, len(nums)):
        if nums[read] != nums[last]:
            last += 1
            nums[last] = nums[read]
    return last + 1

print(remove_duplicates([1, 1, 2, 2, 3]))  # 3
print(remove_duplicates([]))  # 0

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - two indexes
```

> **Interactive animation:** `code 15-q2`

3. Find missing number (Basic)

`nums` has `n` different numbers from the range `0` to `n`. Exactly one number of the range is missing. Return it.

```text
[3, 0, 1] -> 2
```

<a id="1-arrays-linear-scan-and-state-tracking-q3-compare-the-sums"></a>

#### 1. Compare the sums **T(N), S(1)**

The full range has the sum `n(n + 1) / 2`. Subtract what you have, and the missing number remains.

```javascript
// Approach: Compare the sums
function missingNumber(nums) {
    const n = nums.length;
    let missing = (n * (n + 1)) / 2;
    for (const x of nums) missing -= x;
    return missing;
}

console.log(missingNumber([3, 0, 1]));  // 2
console.log(missingNumber([0, 1]));  // 2

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - one sum
```

```python
# Approach: Compare the sums
def missing_number(nums):
    n = len(nums)
    missing = n * (n + 1) // 2
    for x in nums:
        missing -= x
    return missing

print(missing_number([3, 0, 1]))  # 2
print(missing_number([0, 1]))  # 2

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - one sum
```

<a id="1-arrays-linear-scan-and-state-tracking-q3-cancel-with-xor"></a>

#### 2. Cancel with XOR **T(N), S(1)**

`x ^ x = 0`, so equal numbers cancel in any order. XOR all indexes, `n`, and all values: every number appears twice, except the missing one. There is no large sum, so nothing can overflow.

```javascript
// Approach: Cancel with XOR
function missingNumber(nums) {
    let xor = nums.length;
    for (let i = 0; i < nums.length; i++) xor ^= i ^ nums[i];
    return xor;
}

console.log(missingNumber([3, 0, 1]));  // 2
console.log(missingNumber([0, 1]));  // 2

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - one number
```

```python
# Approach: Cancel with XOR
def missing_number(nums):
    xor = len(nums)
    for i in range(len(nums)):
        xor ^= i ^ nums[i]
    return xor

print(missing_number([3, 0, 1]))  # 2
print(missing_number([0, 1]))  # 2

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - one number
```

> **Interactive animation:** `code 15-q3`

4. Majority Element-I (Core)

Return the item that appears **more than** `n / 2` times. It always exists.

```text
[2, 2, 1, 1, 1, 2, 2] -> 2
```

<a id="1-arrays-linear-scan-and-state-tracking-q4-count-in-a-map"></a>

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

<a id="1-arrays-linear-scan-and-state-tracking-q4-moores-voting"></a>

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

5. Kadane's Algorithm (Core)

Return the largest sum of a contiguous, non-empty part of `nums`.

```text
[-2, 1, -3, 4, -1, 2, 1, -5, 4] -> 6   from [4, -1, 2, 1]
```

<a id="1-arrays-linear-scan-and-state-tracking-q5-all-subarrays"></a>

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

<a id="1-arrays-linear-scan-and-state-tracking-q5-drop-a-negative-sum"></a>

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

6. Maximum Product Subarray in an Array (Core)

Return the largest product of a contiguous, non-empty part of `nums`.

```text
[2, 3, -2, 4] -> 6      [-2, 3, -4] -> 24
```

<a id="1-arrays-linear-scan-and-state-tracking-q6-keep-the-largest-and-the-smallest"></a>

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

<a id="1-arrays-linear-scan-and-state-tracking-q6-products-from-both-sides"></a>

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

<a id="2-two-pointer-and-in-place-manipulation"></a>

## 2. Two Pointer and In-place Manipulation

### Theory

Two or more positions move through the same array, string or matrix, and each one has a clear job. So the work is done in place, usually in one pass.

1. **Mirror questions** (reverse, palindrome): two pointers from the ends.
2. **Reader and writer**: the reader looks at every item, the writer marks where the next good item goes. The writer is never ahead of the reader, so nothing is lost.
3. **Fix one, search the rest**: 3 Sum and 4 Sum fix numbers until a two pointer search is left.
4. **Matrix as layers**: spiral and rotation work ring by ring, or as transpose plus reverse.
5. **Rain water**: the water above a place depends on the highest wall on each side.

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

<a id="2-two-pointer-and-in-place-manipulation-how-to-choose"></a>

#### How to choose

1. The question says "pair with sum": hash map if unsorted, two pointers if sorted.
2. The question says "subarray": think of a running value and of when to restart it.
3. The question says "in place": think of swapping, reversing, or using the array itself as memory.

```text
transpose, then reverse each row = rotate by 90 degrees

1 2 3        1 4 7        7 4 1
4 5 6   ->   2 5 8   ->   8 5 2
7 8 9        3 6 9        9 6 3
```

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

1. Palindrome Check (Core)

Return `true` if the string reads the same from both sides.

```text
"racecar" -> true      "apple" -> false
```

<a id="2-two-pointer-and-in-place-manipulation-q1-compare-with-the-reversed-string"></a>

#### 1. Compare with the reversed string **T(N), S(N)**

The definition as code. It always reads the whole string, even if the first and last letters already differ.

```javascript
// Approach: Compare with the reversed string
function isPalindrome(s) {
    return s === [...s].reverse().join("");
}

console.log(isPalindrome("racecar"));  // true
console.log(isPalindrome("apple"));  // false

// Time Complexity: O(N) - building and comparing are one pass each
// Space Complexity: O(N) - the reversed copy
```

```python
# Approach: Compare with the reversed string
def is_palindrome(s):
    return s == s[::-1]

print(is_palindrome("racecar"))  # True
print(is_palindrome("apple"))  # False

# Time Complexity: O(N) - building and comparing are one pass each
# Space Complexity: O(N) - the reversed copy
```

<a id="2-two-pointer-and-in-place-manipulation-q1-two-pointers"></a>

#### 2. Two pointers **T(N), S(1)**

Compare the outer pair. If it differs, you are done. If not, the question is the same for the inner part.

```javascript
// Approach: Two pointers
function isPalindrome(s) {
    let left = 0, right = s.length - 1;
    while (left < right) {
        if (s[left] !== s[right]) return false;
        left++;
        right--;
    }
    return true;
}

console.log(isPalindrome("racecar"));  // true
console.log(isPalindrome("apple"));  // false

// Time Complexity: O(N) - at most n / 2 comparisons
// Space Complexity: O(1) - two positions
```

```python
# Approach: Two pointers
def is_palindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1
    return True

print(is_palindrome("racecar"))  # True
print(is_palindrome("apple"))  # False

# Time Complexity: O(N) - at most n / 2 comparisons
# Space Complexity: O(1) - two positions
```

> **Interactive animation:** `code 11-q2`

2. Sort an array of 0's 1's and 2's (Core)

Sort an array that contains only `0`, `1` and `2`, in place.

```text
[2, 0, 2, 1, 1, 0] -> [0, 0, 1, 1, 2, 2]
```

<a id="2-two-pointer-and-in-place-manipulation-q2-count-and-rewrite"></a>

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

<a id="2-two-pointer-and-in-place-manipulation-q2-dutch-national-flag"></a>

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

3. Rearrange array elements by sign (Core)

`nums` has as many positive as negative numbers. Rearrange it so that signs alternate, starting with a positive number. Keep the order inside each sign.

```text
[3, 1, -2, -5, 2, -4] -> [3, -2, 1, -5, 2, -4]
```

<a id="2-two-pointer-and-in-place-manipulation-q3-two-write-positions"></a>

#### 1. Two write positions **T(N), S(N)**

Positive numbers belong on the even places, negative ones on the odd places. Keep the next free place for each sign and jump by 2 after using it.

```javascript
// Approach: Two write positions
function rearrange(nums) {
    const out = Array(nums.length).fill(0);
    let pos = 0, neg = 1;
    for (const x of nums) {
        if (x > 0) {
            out[pos] = x;
            pos += 2;
        } else {
            out[neg] = x;
            neg += 2;
        }
    }
    return out;
}

console.log(rearrange([3, 1, -2, -5, 2, -4]));  // [ 3, -2, 1, -5, 2, -4 ]

// Time Complexity: O(N) - one pass
// Space Complexity: O(N) - the answer array
```

```python
# Approach: Two write positions
def rearrange(nums):
    out = [0] * len(nums)
    pos, neg = 0, 1
    for x in nums:
        if x > 0:
            out[pos] = x
            pos += 2
        else:
            out[neg] = x
            neg += 2
    return out

print(rearrange([3, 1, -2, -5, 2, -4]))  # [3, -2, 1, -5, 2, -4]

# Time Complexity: O(N) - one pass
# Space Complexity: O(N) - the answer array
```

> **Interactive animation:** `code 16-q3`

4. Print the matrix in spiral manner (Core)

Return all items of the matrix in spiral order: along the top, down the right, back along the bottom, up the left, then inwards.

```text
1 2 3
4 5 6    ->  [1, 2, 3, 6, 9, 8, 7, 4, 5]
7 8 9
```

<a id="2-two-pointer-and-in-place-manipulation-q4-four-shrinking-borders"></a>

#### 1. Four shrinking borders **T(N * M), S(1)**

Keep the borders of the part that is not visited yet. Walk along one side, then move that border inwards. Before the bottom row and the left column, check that such a row or column still exists.

```javascript
// Approach: Four shrinking borders
function spiral(matrix) {
    const out = [];
    let top = 0, bottom = matrix.length - 1;
    let left = 0, right = matrix[0].length - 1;
    while (top <= bottom && left <= right) {
        for (let c = left; c <= right; c++) out.push(matrix[top][c]);
        top++;
        for (let r = top; r <= bottom; r++) out.push(matrix[r][right]);
        right--;
        if (top <= bottom) {
            for (let c = right; c >= left; c--) out.push(matrix[bottom][c]);
            bottom--;
        }
        if (left <= right) {
            for (let r = bottom; r >= top; r--) out.push(matrix[r][left]);
            left++;
        }
    }
    return out;
}

console.log(spiral([[1, 2, 3], [4, 5, 6], [7, 8, 9]]));
// [
//   1, 2, 3, 6, 9,
//   8, 7, 4, 5
// ]
console.log(spiral([[1, 2, 3]]));  // [ 1, 2, 3 ]

// Time Complexity: O(N * M) - every cell is visited once
// Space Complexity: O(1) - four borders
```

```python
# Approach: Four shrinking borders
def spiral(matrix):
    out = []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    while top <= bottom and left <= right:
        for c in range(left, right + 1):
            out.append(matrix[top][c])
        top += 1
        for r in range(top, bottom + 1):
            out.append(matrix[r][right])
        right -= 1
        if top <= bottom:
            for c in range(right, left - 1, -1):
                out.append(matrix[bottom][c])
            bottom -= 1
        if left <= right:
            for r in range(bottom, top - 1, -1):
                out.append(matrix[r][left])
            left += 1
    return out

print(spiral([[1, 2, 3], [4, 5, 6], [7, 8, 9]]))  # [1, 2, 3, 6, 9, 8, 7, 4, 5]
print(spiral([[1, 2, 3]]))  # [1, 2, 3]

# Time Complexity: O(N * M) - every cell is visited once
# Space Complexity: O(1) - four borders
```

> **Interactive animation:** `code 16-q4`

5. Rotate matrix by 90 degrees (Core)

Rotate the square matrix clockwise, in place.

```text
1 2 3      7 4 1
4 5 6  ->  8 5 2
7 8 9      9 6 3
```

<a id="2-two-pointer-and-in-place-manipulation-q5-write-into-a-new-matrix"></a>

#### 1. Write into a new matrix **T(N^2), S(N^2)**

Row `r` becomes the column `n - 1 - r`. So the cell `(r, c)` moves to `(c, n - 1 - r)`.

```javascript
// Approach: Write into a new matrix
function rotate(matrix) {
    const n = matrix.length;
    const out = matrix.map((row) => [...row]);
    for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) out[c][n - 1 - r] = matrix[r][c];
    }
    return out;
}

console.log(JSON.stringify(rotate([[1, 2, 3], [4, 5, 6], [7, 8, 9]])));  // [[7,4,1],[8,5,2],[9,6,3]]

// Time Complexity: O(N^2) - every cell once
// Space Complexity: O(N^2) - a second matrix
```

```python
# Approach: Write into a new matrix
def rotate(matrix):
    n = len(matrix)
    out = [row[:] for row in matrix]
    for r in range(n):
        for c in range(n):
            out[c][n - 1 - r] = matrix[r][c]
    return out

print((rotate([[1, 2, 3], [4, 5, 6], [7, 8, 9]])))  # [[7, 4, 1], [8, 5, 2], [9, 6, 3]]

# Time Complexity: O(N^2) - every cell once
# Space Complexity: O(N^2) - a second matrix
```

<a id="2-two-pointer-and-in-place-manipulation-q5-transpose-then-reverse-rows"></a>

#### 2. Transpose, then reverse rows **T(N^2), S(1)**

Split the move `(r, c) -> (c, n - 1 - r)` into two simple ones. The transpose swaps `r` and `c`, and reversing each row turns the column around. In the transpose, visit only the cells above the diagonal, otherwise every swap is undone.

```javascript
// Approach: Transpose, then reverse rows
function rotate(matrix) {
    const n = matrix.length;
    for (let r = 0; r < n; r++) {
        for (let c = r + 1; c < n; c++) {
            [matrix[r][c], matrix[c][r]] = [matrix[c][r], matrix[r][c]];
        }
    }
    for (const row of matrix) row.reverse();
    return matrix;
}

console.log(JSON.stringify(rotate([[1, 2, 3], [4, 5, 6], [7, 8, 9]])));  // [[7,4,1],[8,5,2],[9,6,3]]

// Time Complexity: O(N^2) - every cell moves twice
// Space Complexity: O(1) - in place
```

```python
# Approach: Transpose, then reverse rows
def rotate(matrix):
    n = len(matrix)
    for r in range(n):
        for c in range(r + 1, n):
            matrix[r][c], matrix[c][r] = matrix[c][r], matrix[r][c]
    for row in matrix:
        row.reverse()
    return matrix

print((rotate([[1, 2, 3], [4, 5, 6], [7, 8, 9]])))  # [[7, 4, 1], [8, 5, 2], [9, 6, 3]]

# Time Complexity: O(N^2) - every cell moves twice
# Space Complexity: O(1) - in place
```

> **Tip**
>
> For a rotation to the left, reverse the rows first and transpose afterwards.

> **Interactive animation:** `code 16-q8`

6. 3 Sum (Core)

Return all different triplets that add up to `0`.

```text
[-1, 0, 1, 2, -1, -4] -> [[-1, -1, 2], [-1, 0, 1]]
```

<a id="2-two-pointer-and-in-place-manipulation-q6-fix-one-search-a-pair-with-a-set"></a>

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

<a id="2-two-pointer-and-in-place-manipulation-q6-fix-one-two-pointers"></a>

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

7. Trapping Rainwater (Pro)

The numbers are heights of walls of width 1. Return how much water stays between them after rain.

```text
[4, 2, 0, 3, 2, 5] -> 9
```

<a id="2-two-pointer-and-in-place-manipulation-q7-highest-wall-on-both-sides"></a>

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

<a id="2-two-pointer-and-in-place-manipulation-q7-two-pointers"></a>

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

<a id="3-divide-and-conquer-merge-sort"></a>

## 3. Divide and Conquer / Merge Sort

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

<a id="3-divide-and-conquer-merge-sort-q1-check-every-pair"></a>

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

<a id="3-divide-and-conquer-merge-sort-q1-count-while-merging"></a>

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

<a id="3-divide-and-conquer-merge-sort-q2-count-before-merging"></a>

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

<a id="4-hash-sets-and-prefix-hashing"></a>

## 4. Hash Sets and Prefix Hashing

### Theory

Hashing turns "have I seen this before?" from a search into a single step. That question hides in a large part of all array problems.

- **Insert** `O(1)` <!-- great -->
- **Lookup** `O(1)` <!-- great -->
- **Worst case** `O(N)` <!-- bad -->
- **Memory** `O(N)` <!-- ok -->

<a id="4-hash-sets-and-prefix-hashing-basic-hashing"></a>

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

<a id="4-hash-sets-and-prefix-hashing-prefix-sums-with-a-map"></a>

#### Prefix sums with a map

This one pattern solves most questions about the sum of a subarray.

1. The sum of the part from `i + 1` to `j` is `prefix[j] - prefix[i]`.
2. So a part with sum `K` ends at `j` exactly when an **earlier** prefix equals `prefix[j] - K`.
3. Store the earlier prefixes in a map. For the **longest** part store the first position; for the **number** of parts store the count.
4. Start with the prefix `0` before the array. Without it you miss all parts that begin at index 0.

<a id="4-hash-sets-and-prefix-hashing-which-set-or-map-to-build"></a>

#### Which set or map to build

1. **Same letters questions** (anagram, frequency): count the letters, ignore the order.
2. **Set of values** for consecutive numbers.
3. **Prefix -> first index** for the longest subarray.
4. **Prefix -> count** for the number of subarrays.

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

<a id="4-hash-sets-and-prefix-hashing-q1-try-every-pair"></a>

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

<a id="4-hash-sets-and-prefix-hashing-q1-remember-what-you-have-seen"></a>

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

2. Valid Anagram (Basic)

Return `true` if `t` uses exactly the same letters as `s`, each the same number of times.

```text
"listen", "silent" -> true      "rat", "car" -> false
```

<a id="4-hash-sets-and-prefix-hashing-q2-sort-both-strings"></a>

#### 1. Sort both strings **T(N log N), S(N)**

Sorting removes the order. Two anagrams become the same string.

```javascript
// Approach: Sort both strings
function isAnagram(s, t) {
    const normal = (w) => [...w].sort().join("");
    return normal(s) === normal(t);
}

console.log(isAnagram("silent", "listen"));  // true
console.log(isAnagram("rat", "car"));  // false

// Time Complexity: O(N log N) - sorting dominates
// Space Complexity: O(N) - sorted copies
```

```python
# Approach: Sort both strings
def is_anagram(s, t):
    return sorted(s) == sorted(t)

print(is_anagram("silent", "listen"))  # True
print(is_anagram("rat", "car"))  # False

# Time Complexity: O(N log N) - sorting dominates
# Space Complexity: O(N) - sorted copies
```

<a id="4-hash-sets-and-prefix-hashing-q2-count-up-and-down"></a>

#### 2. Count up and down **T(N), S(1)**

Add one for each letter of `s`, subtract one for each letter of `t`. If a counter would fall below zero, `t` has a letter too many. Since the lengths are equal, nothing can be left over at the end.

```javascript
// Approach: Count up and down
function isAnagram(s, t) {
    if (s.length !== t.length) return false;
    const count = new Map();
    for (const ch of s) count.set(ch, (count.get(ch) ?? 0) + 1);
    for (const ch of t) {
        const left = count.get(ch) ?? 0;
        if (left === 0) return false;
        count.set(ch, left - 1);
    }
    return true;
}

console.log(isAnagram("silent", "listen"));  // true
console.log(isAnagram("rat", "car"));  // false

// Time Complexity: O(N) - one pass over each string
// Space Complexity: O(1) - at most 26 counters
```

```python
# Approach: Count up and down
def is_anagram(s, t):
    if len(s) != len(t):
        return False
    count = {}
    for ch in s:
        count[ch] = count.get(ch, 0) + 1
    for ch in t:
        left = count.get(ch, 0)
        if left == 0:
            return False
        count[ch] = left - 1
    return True

print(is_anagram("silent", "listen"))  # True
print(is_anagram("rat", "car"))  # False

# Time Complexity: O(N) - one pass over each string
# Space Complexity: O(1) - at most 26 counters
```

> **Interactive animation:** `code 11-q7`

3. Sort Characters by Frequency (Core)

Return the different characters of `s`, the most frequent first. Characters with the same frequency are in alphabetical order.

```text
"tree" -> ["e", "r", "t"]
```

<a id="4-hash-sets-and-prefix-hashing-q3-count-then-sort-the-characters"></a>

#### 1. Count, then sort the characters **T(N + K log K), S(K)**

Count in one pass. Then sort only the different characters with a rule of two parts: higher count first, and on a tie the smaller letter first.

```javascript
// Approach: Count, then sort the characters
function byFrequency(s) {
    const count = new Map();
    for (const ch of s) count.set(ch, (count.get(ch) ?? 0) + 1);
    const chars = [...count.keys()];
    chars.sort((a, b) => count.get(b) - count.get(a) || (a < b ? -1 : 1));
    return chars;
}

console.log(byFrequency("tree"));  // [ 'e', 'r', 't' ]
console.log(byFrequency("raaaajj"));  // [ 'a', 'j', 'r' ]

// Time Complexity: O(N + K log K) - k is the number of different characters
// Space Complexity: O(K) - one entry per character
```

```python
# Approach: Count, then sort the characters
def by_frequency(s):
    count = {}
    for ch in s:
        count[ch] = count.get(ch, 0) + 1
    chars = list(count)
    chars.sort(key=lambda ch: (-count[ch], ch))
    return chars

print(by_frequency("tree"))  # ['e', 'r', 't']
print(by_frequency("raaaajj"))  # ['a', 'j', 'r']

# Time Complexity: O(N + K log K) - k is the number of different characters
# Space Complexity: O(K) - one entry per character
```

> **Tip**
>
> The LeetCode version wants the string itself: repeat each character `count` times and join, which gives `eert`.

> **Interactive animation:** `code 11-q8`

4. Longest Consecutive Sequence in an Array (Core)

Return the length of the longest run of consecutive numbers. The order in the array does not matter.

```text
[100, 4, 200, 1, 3, 2] -> 4   (1, 2, 3, 4)
```

<a id="4-hash-sets-and-prefix-hashing-q4-sort-first"></a>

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

<a id="4-hash-sets-and-prefix-hashing-q4-start-only-at-the-beginning-of-a-run"></a>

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

5. Longest subarray with sum K (Core)

Return the length of the longest contiguous part with sum `k`. The numbers may be negative.

```text
[10, 5, 2, 7, 1, 9], k = 15 -> 4   (5 + 2 + 7 + 1)
```

<a id="4-hash-sets-and-prefix-hashing-q5-all-subarrays"></a>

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

<a id="4-hash-sets-and-prefix-hashing-q5-prefix-sum-and-first-position"></a>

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

6. Count subarrays with given sum (Core)

Return how many contiguous parts have the sum `k`.

```text
[1, 1, 1], k = 2 -> 2      [3, -3, 1, 1], k = 1 -> 3
```

<a id="4-hash-sets-and-prefix-hashing-q6-all-subarrays"></a>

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

<a id="4-hash-sets-and-prefix-hashing-q6-prefix-sum-and-count"></a>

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

<a id="unit-3"></a>

## Unit 3 — Sliding Window and Two Pointers

Count or measure contiguous parts in linear time, with two borders that only move forward.

---

<a id="5-counting-windows-and-exact-counts"></a>

## 5. Counting Windows and Exact Counts

### Theory

Now you count windows instead of measuring them. Three ideas do the work.

1. **All windows that end here**: if the window from `left` to `right` is valid and every shorter one too, it adds `right - left + 1` windows.
2. **Exactly = at most minus at most**: `exactly(k) = atMost(k) - atMost(k - 1)`.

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

1. Binary Subarrays With Sum (Core)

`nums` contains only 0 and 1. Return how many subarrays have the sum `goal`.

```text
[1, 0, 1, 0, 1], goal = 2 -> 4
```

<a id="5-counting-windows-and-exact-counts-q1-at-most-goal-minus-at-most-goal-1"></a>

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

<a id="6-sliding-window-optimization"></a>

## 6. Sliding Window Optimization

### Theory

A window is a contiguous part of an array or string between two borders. Both borders only move forward, so all windows together cost linear time instead of quadratic.

- **All subarrays** `O(N^2)` <!-- bad -->
- **Sliding window** `O(N)` <!-- great -->
- **Extra memory** `small` <!-- good -->

<a id="6-sliding-window-optimization-the-four-window-patterns"></a>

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

<a id="6-sliding-window-optimization-when-does-a-window-work"></a>

#### When does a window work?

1. Making the window longer must push the condition in **one** direction only, for example "the sum never gets smaller".
2. With negative numbers this breaks: a longer window may have a smaller sum. Then use prefix sums with a map.
3. The state of the window must be easy to update: a sum, a counter per letter, the number of different items.

<a id="6-sliding-window-optimization-a-hidden-window-of-constant-size"></a>

#### A hidden window of constant size

1. **Slide**: add one item, remove one item. The size never changes.
2. **Turn the question around**: the largest sum outside is the total minus the smallest sum inside.

<a id="6-sliding-window-optimization-state-and-condition-for-each-problem"></a>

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

<a id="6-sliding-window-optimization-q1-jump-behind-the-last-position"></a>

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

<a id="6-sliding-window-optimization-q2-exchange-left-cards-for-right-cards"></a>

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

<a id="6-sliding-window-optimization-q3-at-most-k-zeros-in-the-window"></a>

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

4. Fruit Into Baskets (Core)

Trees stand in a row, each with one type of fruit. You have two baskets, each for one type. Start anywhere, take one fruit from every tree going right, and stop when a third type appears. Return the largest number of fruits.

```text
[1, 2, 3, 2, 2] -> 4   (2, 3, 2, 2)
```

<a id="6-sliding-window-optimization-q4-at-most-two-different-types"></a>

#### 1. At most two different types **T(N), S(1)**

Without the story: the longest window with at most two different numbers. Count the types in the window, and remove from the left while there are three.

```javascript
// Approach: At most two different types
function totalFruit(fruits) {
    const count = new Map();
    let left = 0, best = 0;
    for (let right = 0; right < fruits.length; right++) {
        count.set(fruits[right], (count.get(fruits[right]) ?? 0) + 1);
        while (count.size > 2) {
            const f = fruits[left++];
            count.set(f, count.get(f) - 1);
            if (count.get(f) === 0) count.delete(f);
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}

console.log(totalFruit([1, 2, 3, 2, 2]));  // 4
console.log(totalFruit([1, 2, 1]));  // 3

// Time Complexity: O(N) - both borders move at most n times
// Space Complexity: O(1) - at most three map entries
```

```python
# Approach: At most two different types
def total_fruit(fruits):
    count = {}
    left = best = 0
    for right in range(len(fruits)):
        count[fruits[right]] = count.get(fruits[right], 0) + 1
        while len(count) > 2:
            f = fruits[left]
            left += 1
            count[f] -= 1
            if count[f] == 0:
                del count[f]
        best = max(best, right - left + 1)
    return best

print(total_fruit([1, 2, 3, 2, 2]))  # 4
print(total_fruit([1, 2, 1]))  # 3

# Time Complexity: O(N) - both borders move at most n times
# Space Complexity: O(1) - at most three map entries
```

> **Interactive animation:** `code 47-q3`

5. Longest Repeating Character Replacement (Pro)

You may replace at most `k` letters. Return the length of the longest substring that can consist of one repeated letter.

```text
"AABABBA", k = 1 -> 4   ("AABA" -> "AAAA")
```

<a id="6-sliding-window-optimization-q5-keep-the-most-frequent-letter"></a>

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

6. Longest Substring With At Most K Distinct Characters (Pro)

Return the length of the longest substring with at most `k` different letters.

```text
"aababbcaacc", k = 2 -> 6   ("aababb")
```

<a id="6-sliding-window-optimization-q6-counter-map-with-a-limit"></a>

#### 1. Counter map with a limit **T(N), S(K)**

The fruit problem with `k` instead of 2. The size of the map is the number of different letters in the window.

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

7. Minimum Window Substring (Pro)

Return the shortest substring of `s` that contains all letters of `t`, including repeated ones. Return `""` if there is none.

```text
s = "ADOBECODEBANC", t = "ABC" -> "BANC"
```

<a id="6-sliding-window-optimization-q7-count-the-missing-letters"></a>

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

<a id="unit-4"></a>

## Unit 4 — Binary Search

Halve a sorted array, a matrix, a range of answers, or the cut between two arrays.

---

<a id="7-sorted-rotated-and-matrix-search"></a>

## 7. Sorted, Rotated and Matrix Search

### Theory

Binary search looks at the middle and throws half of the candidates away. You need order, or more exactly: a yes/no question whose answer changes only once.

- **Each step** `halves` <!-- great -->
- **Total** `O(log N)` <!-- great -->
- **Memory** `O(1)` <!-- great -->

1. **Search space**: `low` to `high`, both included. It always contains the answer if there is one.
2. **Middle**: `mid = low + floor((high - low) / 2)`. Written this way it cannot overflow in languages with fixed integers.
3. **Move past the middle**: `low = mid + 1` or `high = mid - 1`. If you keep `mid`, the loop may never end.
4. **End**: the loop stops when `low > high`. At that point `high` is the last "no" and `low` the first "yes".

<a id="7-sorted-rotated-and-matrix-search-the-one-picture-to-remember"></a>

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

<a id="7-sorted-rotated-and-matrix-search-the-right-question-for-each-array"></a>

#### The right question for each array

1. **Bounds**: insert position, floor, ceil, first, last and count are all lower or upper bound.
2. **Rotated arrays**: at least one half around the middle is sorted normally. Find out which one, and check whether the target lies in it.
3. **Pairs**: when everything appears twice, the position of a pair (even, odd) tells you on which side the single item is.
4. **Fully sorted** (each row continues the last one): treat it as one array. Index `i` is the cell `(i / m, i % m)`.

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

> **Key idea**
>
> Find a question that is "no" at first and "yes" from some point on. Then search for the first yes.

### Questions

1. Search X in sorted array (Basic)

Return the index of `target` in the sorted array, or `-1`.

```text
[-1, 0, 3, 5, 9, 12], target 9 -> 4
```

<a id="7-sorted-rotated-and-matrix-search-q1-iterative"></a>

#### 1. Iterative **T(log N), S(1)**

Compare with the middle. If the target is larger, everything up to the middle is too small. If it is smaller, everything from the middle on is too large.

```javascript
// Approach: Iterative
function search(nums, target) {
    let low = 0, high = nums.length - 1;
    while (low <= high) {
        const mid = low + Math.floor((high - low) / 2);
        if (nums[mid] === target) return mid;
        if (nums[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

console.log(search([-1, 0, 3, 5, 9, 12], 9));  // 4
console.log(search([-1, 0, 3, 5, 9, 12], 2));  // -1

// Time Complexity: O(log N) - the space halves in every step
// Space Complexity: O(1) - two borders
```

```python
# Approach: Iterative
def search(nums, target):
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

print(search([-1, 0, 3, 5, 9, 12], 9))  # 4
print(search([-1, 0, 3, 5, 9, 12], 2))  # -1

# Time Complexity: O(log N) - the space halves in every step
# Space Complexity: O(1) - two borders
```

<a id="7-sorted-rotated-and-matrix-search-q1-recursive"></a>

#### 2. Recursive **T(log N), S(log N)**

The borders become parameters. An empty space is the base case.

```javascript
// Approach: Recursive
function search(nums, target, low = 0, high = nums.length - 1) {
    if (low > high) return -1;
    const mid = low + Math.floor((high - low) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) return search(nums, target, mid + 1, high);
    return search(nums, target, low, mid - 1);
}

console.log(search([-1, 0, 3, 5, 9, 12], 9));  // 4
console.log(search([-1, 0, 3, 5, 9, 12], 2));  // -1

// Time Complexity: O(log N) - the space halves in every call
// Space Complexity: O(log N) - one waiting call per step
```

```python
# Approach: Recursive
def search(nums, target, low=0, high=None):
    if high is None:
        high = len(nums) - 1
    if low > high:
        return -1
    mid = low + (high - low) // 2
    if nums[mid] == target:
        return mid
    if nums[mid] < target:
        return search(nums, target, mid + 1, high)
    return search(nums, target, low, mid - 1)

print(search([-1, 0, 3, 5, 9, 12], 9))  # 4
print(search([-1, 0, 3, 5, 9, 12], 2))  # -1

# Time Complexity: O(log N) - the space halves in every call
# Space Complexity: O(log N) - one waiting call per step
```

> **Interactive animation:** `code 20-q1`

2. Search insert position (Basic)

Return the index of `target`, or the index where it must be inserted to keep the order.

```text
[1, 3, 5, 6], target 5 -> 2      target 2 -> 1      target 7 -> 4
```

<a id="7-sorted-rotated-and-matrix-search-q2-this-is-the-lower-bound"></a>

#### 1. This is the lower bound **T(log N), S(1)**

The insert position is the first item that is not smaller than the target. When the loop ends, `low` points exactly there, so no extra variable is needed.

```javascript
// Approach: This is the lower bound
function searchInsert(nums, target) {
    let low = 0, high = nums.length - 1;
    while (low <= high) {
        const mid = low + Math.floor((high - low) / 2);
        if (nums[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return low;
}

console.log(searchInsert([1, 3, 5, 6], 5));  // 2
console.log(searchInsert([1, 3, 5, 6], 2));  // 1
console.log(searchInsert([1, 3, 5, 6], 7));  // 4

// Time Complexity: O(log N) - the space halves in every step
// Space Complexity: O(1) - two borders
```

```python
# Approach: This is the lower bound
def search_insert(nums, target):
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if nums[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return low

print(search_insert([1, 3, 5, 6], 5))  # 2
print(search_insert([1, 3, 5, 6], 2))  # 1
print(search_insert([1, 3, 5, 6], 7))  # 4

# Time Complexity: O(log N) - the space halves in every step
# Space Complexity: O(1) - two borders
```

> **Interactive animation:** `code 21-q1`

3. First and last occurrence (Core)

Return the first and the last index of `target` in the sorted array, or `[-1, -1]`.

```text
[5, 7, 7, 8, 8, 8, 10], target 8 -> [3, 5]
```

<a id="7-sorted-rotated-and-matrix-search-q3-two-searches-that-do-not-stop"></a>

#### 1. Two searches that do not stop **T(log N), S(1)**

When you find the target, do not stop. For the first index continue on the left, for the last one on the right. Always remember the last hit.

```javascript
// Approach: Two searches that do not stop
function firstAndLast(nums, target) {
    const find = (goLeft) => {
        let low = 0, high = nums.length - 1, hit = -1;
        while (low <= high) {
            const mid = low + Math.floor((high - low) / 2);
            if (nums[mid] === target) {
                hit = mid;
                if (goLeft) high = mid - 1;
                else low = mid + 1;
            } else if (nums[mid] < target) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return hit;
    };
    return [find(true), find(false)];
}

console.log(firstAndLast([5, 7, 7, 8, 8, 8, 10], 8));  // [ 3, 5 ]
console.log(firstAndLast([5, 7, 7, 8], 6));  // [ -1, -1 ]

// Time Complexity: O(log N) - two binary searches
// Space Complexity: O(1) - two borders
```

```python
# Approach: Two searches that do not stop
def first_and_last(nums, target):
    def find(go_left):
        low, high, hit = 0, len(nums) - 1, -1
        while low <= high:
            mid = low + (high - low) // 2
            if nums[mid] == target:
                hit = mid
                if go_left:
                    high = mid - 1
                else:
                    low = mid + 1
            elif nums[mid] < target:
                low = mid + 1
            else:
                high = mid - 1
        return hit

    return [find(True), find(False)]

print(first_and_last([5, 7, 7, 8, 8, 8, 10], 8))  # [3, 5]
print(first_and_last([5, 7, 7, 8], 6))  # [-1, -1]

# Time Complexity: O(log N) - two binary searches
# Space Complexity: O(1) - two borders
```

> **Interactive animation:** `code 21-q3`

4. Search in rotated sorted array-I (Core)

A sorted array with different values was rotated. Return the index of `target`, or `-1`.

```text
[4, 5, 6, 7, 0, 1, 2], target 0 -> 4
```

<a id="7-sorted-rotated-and-matrix-search-q4-find-the-sorted-half"></a>

#### 1. Find the sorted half **T(log N), S(1)**

Compare `nums[low]` with `nums[mid]` to see which half is sorted. In a sorted half you can check with two comparisons whether the target is inside. If yes, go there; if no, go to the other half.

```javascript
// Approach: Find the sorted half
function searchRotated(nums, target) {
    let low = 0, high = nums.length - 1;
    while (low <= high) {
        const mid = low + Math.floor((high - low) / 2);
        if (nums[mid] === target) return mid;
        if (nums[low] <= nums[mid]) {
            // left half is sorted
            if (nums[low] <= target && target < nums[mid]) high = mid - 1;
            else low = mid + 1;
        } else {
            // right half is sorted
            if (nums[mid] < target && target <= nums[high]) low = mid + 1;
            else high = mid - 1;
        }
    }
    return -1;
}

console.log(searchRotated([4, 5, 6, 7, 0, 1, 2], 0));  // 4
console.log(searchRotated([4, 5, 6, 7, 0, 1, 2], 3));  // -1

// Time Complexity: O(log N) - the space halves in every step
// Space Complexity: O(1) - two borders
```

```python
# Approach: Find the sorted half
def search_rotated(nums, target):
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if nums[mid] == target:
            return mid
        if nums[low] <= nums[mid]:
            # left half is sorted
            if nums[low] <= target < nums[mid]:
                high = mid - 1
            else:
                low = mid + 1
        else:
            # right half is sorted
            if nums[mid] < target <= nums[high]:
                low = mid + 1
            else:
                high = mid - 1
    return -1

print(search_rotated([4, 5, 6, 7, 0, 1, 2], 0))  # 4
print(search_rotated([4, 5, 6, 7, 0, 1, 2], 3))  # -1

# Time Complexity: O(log N) - the space halves in every step
# Space Complexity: O(1) - two borders
```

> **Interactive animation:** `code 21-q4`

5. Search in a 2D Matrix (Core)

Each row is sorted, and its first item is larger than the last item of the row above. Return whether `target` is in the matrix.

```text
1  3  5  7
10 11 16 20     target 3 -> true
23 30 34 60
```

<a id="7-sorted-rotated-and-matrix-search-q5-one-binary-search-over-all-cells"></a>

#### 1. One binary search over all cells **T(log(N * M)), S(1)**

Do not copy the matrix. Search over the indexes `0` to `n * m - 1` and turn each middle index into a row and a column.

```javascript
// Approach: One binary search over all cells
function searchMatrix(matrix, target) {
    const m = matrix[0].length;
    let low = 0, high = matrix.length * m - 1;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        const r = Math.floor(mid / m), c = mid % m;
        if (matrix[r][c] === target) return true;
        if (matrix[r][c] < target) low = mid + 1;
        else high = mid - 1;
    }
    return false;
}

console.log(searchMatrix([[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 3));  // true
console.log(searchMatrix([[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 13));  // false

// Time Complexity: O(log(N * M)) - the cells form one sorted list
// Space Complexity: O(1) - two borders
```

```python
# Approach: One binary search over all cells
def search_matrix(matrix, target):
    m = len(matrix[0])
    low, high = 0, len(matrix) * m - 1
    while low <= high:
        mid = (low + high) // 2
        r, c = mid // m, mid % m
        if matrix[r][c] == target:
            return True
        if matrix[r][c] < target:
            low = mid + 1
        else:
            high = mid - 1
    return False

print(search_matrix([[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 3))  # True
print(search_matrix([[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 13))  # False

# Time Complexity: O(log(N * M)) - the cells form one sorted list
# Space Complexity: O(1) - two borders
```

> **Interactive animation:** `code 24-q2`

6. Single element in sorted array (Core)

Every item of the sorted array appears twice, except one. Return that one.

```text
[1, 1, 2, 3, 3, 4, 4] -> 2
```

<a id="7-sorted-rotated-and-matrix-search-q6-xor-everything"></a>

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

<a id="7-sorted-rotated-and-matrix-search-q6-check-the-pair-position"></a>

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

<a id="8-search-on-answer"></a>

## 8. Search on Answer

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

<a id="8-search-on-answer-two-special-cases"></a>

#### Two special cases

1. **Smallest maximum** (books, painters, split array): search the first yes.
2. **Peak**: you do not need a sorted array. It is enough that one side is guaranteed to contain a peak.

> **Analogy** 📖
>
> **Picture it — tuning a tap**
>
> You want the smallest opening that fills the bucket in time. You do not calculate it. You try half open, see that it is enough, try a quarter, see that it is too little, and so on.

> **Tip**
>
> Write the check function first and test it alone. The binary search around it is always the same six lines.

> **Warning**
>
> Choose the lower limit carefully. In "split array" it is the **largest single item**, because that item must fit somewhere.

> **Key idea**
>
> Smallest x that works: search the first yes. Largest x that works: search the last yes.

### Questions

1. Find peak element (Core)

A peak is larger than its neighbours. Neighbours are always different, and outside the array the values count as minus infinity. Return the index of any peak.

```text
[1, 2, 3, 1] -> 2
```

<a id="8-search-on-answer-q1-walk-uphill"></a>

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

2. Find the smallest divisor (Core)

Divide each item by a divisor `d` and round **up**. Return the smallest `d` so that the sum of the results is at most `limit`.

```text
[1, 2, 5, 9], limit 6 -> 5   (1 + 1 + 1 + 2 = 5)
```

<a id="8-search-on-answer-q2-search-the-divisor"></a>

#### 1. Search the divisor **T(N log M), S(1)**

A larger divisor makes the sum smaller, so the check is monotone. The range goes from `1` to the largest item: with that divisor every result is `1`.

```javascript
// Approach: Search the divisor
function smallestDivisor(nums, limit) {
    let low = 1, high = Math.max(...nums);
    while (low <= high) {
        const d = Math.floor((low + high) / 2);
        let sum = 0;
        for (const x of nums) sum += Math.ceil(x / d);
        if (sum <= limit) high = d - 1;
        else low = d + 1;
    }
    return low;
}

console.log(smallestDivisor([1, 2, 5, 9], 6));  // 5
console.log(smallestDivisor([44, 22, 33, 11, 1], 5));  // 44

// Time Complexity: O(N log M) - one pass per guess, m is the largest item
// Space Complexity: O(1) - two borders
```

```python
# Approach: Search the divisor
def smallest_divisor(nums, limit):
    low, high = 1, max(nums)
    while low <= high:
        d = (low + high) // 2
        total = 0
        for x in nums:
            total += (x + d - 1) // d
        if total <= limit:
            high = d - 1
        else:
            low = d + 1
    return low

print(smallest_divisor([1, 2, 5, 9], 6))  # 5
print(smallest_divisor([44, 22, 33, 11, 1], 5))  # 44

# Time Complexity: O(N log M) - one pass per guess, m is the largest item
# Space Complexity: O(1) - two borders
```

> **Interactive animation:** `code 22-q3`

3. Minimum days to make M bouquets (Pro)

Flower `i` blooms on day `bloom[i]`. A bouquet needs `k` **neighbouring** flowers that bloom. Return the first day on which you can make `m` bouquets, or `-1`.

```text
bloom [1, 10, 3, 10, 2], m = 3, k = 1 -> 3
```

<a id="8-search-on-answer-q3-search-the-day"></a>

#### 1. Search the day **T(N log D), S(1)**

For a given day, count flowers in a row and take a bouquet whenever `k` are together. Later days only add flowers, so the check is monotone. If there are fewer than `m * k` flowers, no day can work.

```javascript
// Approach: Search the day
function minDays(bloom, m, k) {
    if (m * k > bloom.length) return -1;
    let low = Math.min(...bloom), high = Math.max(...bloom);
    while (low <= high) {
        const day = Math.floor((low + high) / 2);
        let bouquets = 0, row = 0;
        for (const b of bloom) {
            row = b <= day ? row + 1 : 0;
            if (row === k) { bouquets++; row = 0; }
        }
        if (bouquets >= m) high = day - 1;
        else low = day + 1;
    }
    return low;
}

console.log(minDays([1, 10, 3, 10, 2], 3, 1));  // 3
console.log(minDays([1, 10, 3, 10, 2], 3, 2));  // -1
console.log(minDays([7, 7, 7, 7, 12, 7, 7], 2, 3));  // 12

// Time Complexity: O(N log D) - one pass per guess, d is the largest day
// Space Complexity: O(1) - two borders and two counters
```

```python
# Approach: Search the day
def min_days(bloom, m, k):
    if m * k > len(bloom):
        return -1
    low, high = min(bloom), max(bloom)
    while low <= high:
        day = (low + high) // 2
        bouquets = row = 0
        for b in bloom:
            row = row + 1 if b <= day else 0
            if row == k:
                bouquets += 1
                row = 0
        if bouquets >= m:
            high = day - 1
        else:
            low = day + 1
    return low

print(min_days([1, 10, 3, 10, 2], 3, 1))  # 3
print(min_days([1, 10, 3, 10, 2], 3, 2))  # -1
print(min_days([7, 7, 7, 7, 12, 7, 7], 2, 3))  # 12

# Time Complexity: O(N log D) - one pass per guess, d is the largest day
# Space Complexity: O(1) - two borders and two counters
```

> **Interactive animation:** `code 22-q5`

4. Split array - largest sum (Pro)

Split `nums` into `k` contiguous, non-empty parts so that the largest sum of a part is as small as possible. Return that sum.

```text
[7, 2, 5, 10, 8], k = 2 -> 18   (7+2+5 | 10+8)
```

<a id="8-search-on-answer-q4-search-the-largest-sum"></a>

#### 1. Search the largest sum **T(N log S), S(1)**

Guess a limit, fill parts greedily, count them. If at most `k` parts are needed, the limit is possible, so try a smaller one.

```javascript
// Approach: Search the largest sum
function splitArray(nums, k) {
    let low = Math.max(...nums), high = nums.reduce((a, b) => a + b, 0);
    while (low <= high) {
        const limit = Math.floor((low + high) / 2);
        let parts = 1, sum = 0;
        for (const x of nums) {
            if (sum + x > limit) { parts++; sum = 0; }
            sum += x;
        }
        if (parts <= k) high = limit - 1;
        else low = limit + 1;
    }
    return low;
}

console.log(splitArray([7, 2, 5, 10, 8], 2));  // 18
console.log(splitArray([1, 2, 3, 4, 5], 3));  // 6

// Time Complexity: O(N log S) - one pass per guess, s is the total sum
// Space Complexity: O(1) - two borders and two counters
```

```python
# Approach: Search the largest sum
def split_array(nums, k):
    low, high = max(nums), sum(nums)
    while low <= high:
        limit = (low + high) // 2
        parts, total = 1, 0
        for x in nums:
            if total + x > limit:
                parts += 1
                total = 0
            total += x
        if parts <= k:
            high = limit - 1
        else:
            low = limit + 1
    return low

print(split_array([7, 2, 5, 10, 8], 2))  # 18
print(split_array([1, 2, 3, 4, 5], 3))  # 6

# Time Complexity: O(N log S) - one pass per guess, s is the total sum
# Space Complexity: O(1) - two borders and two counters
```

> **Interactive animation:** `code 23-q7`

<a id="9-partition-search-on-sorted-arrays"></a>

## 9. Partition Search on Sorted Arrays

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

1. Median of 2 sorted arrays (Pro)

Return the median of all items of two sorted arrays.

```text
[1, 3], [2] -> 2      [1, 2], [3, 4] -> 2.5
```

<a id="9-partition-search-on-sorted-arrays-q1-merge-until-the-middle"></a>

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

<a id="9-partition-search-on-sorted-arrays-q1-search-the-cut"></a>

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

<a id="unit-5"></a>

## Unit 5 — Strings

Clear passes over the text, and one pattern matching algorithm that never compares a letter twice.

---

<a id="10-strings-linear-scan-and-state-tracking"></a>

## 10. Strings: Linear Scan and State Tracking

### Theory

String problems that need no heavy algorithm, only a clear plan.

1. **Common part questions**: compare position by position and stop at the first difference.
2. **Words**: skip spaces, collect one word, repeat. Working from the back gives the reversed order directly.
3. **Brackets**: remove everything that is already balanced. What is left always looks like `}}}{{{`.
4. **Runs**: count equal neighbours and write "how many, which one".

```javascript
function runs(s) {
    const out = [];
    let i = 0;
    while (i < s.length) {
        let j = i;
        while (j < s.length && s[j] === s[i]) j++;
        out.push([s[i], j - i]);
        i = j;
    }
    return out;
}

console.log(runs("aabccc"));  // [ [ 'a', 2 ], [ 'b', 1 ], [ 'c', 3 ] ]
```

```python
def runs(s):
    out = []
    i = 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]:
            j += 1
        out.append([s[i], j - i])
        i = j
    return out

print(runs("aabccc"))  # [['a', 2], ['b', 1], ['c', 3]]
```

> **Interactive animation:** `code 82-c1`

> **Analogy** 🔍
>
> **Picture it — unpacking and packing boxes**
>
> To turn the order of a row of boxes around, take the last box first and put it at the front of the new row. You never open a box: the letters inside a word stay as they are.

> **Tip**
>
> The pattern "set `j = i`, move `j` while the item belongs to the group, then `i = j`" works for words, runs and intervals.

> **Warning**
>
> Adding to a string in a loop can copy the whole string each time, which is `O(N^2)`. Collect parts in an array and join them once.

> **Key idea**
>
> Skip, collect, jump behind the group.

### Questions

1. Longest Common Prefix (Core)

Return the longest prefix that all words share.

```text
["flower", "flow", "flight"] -> "fl"
```

<a id="10-strings-linear-scan-and-state-tracking-q1-compare-column-by-column"></a>

#### 1. Compare column by column **T(N * M), S(1)**

Write the words under each other. Walk through the columns from the left and stop at the first column that is not the same everywhere, or where a word has ended.

```javascript
// Approach: Compare column by column
function commonPrefix(words) {
    const first = words[0];
    for (let col = 0; col < first.length; col++) {
        for (const word of words) {
            if (word[col] !== first[col]) return first.slice(0, col);
        }
    }
    return first;
}

console.log(commonPrefix(["flower", "flow", "flight"]));  // fl
console.log(commonPrefix(["dog", "cat"]) === "");  // true

// Time Complexity: O(N * M) - n words, m letters of the shortest word
// Space Complexity: O(1) - only positions
```

```python
# Approach: Compare column by column
def common_prefix(words):
    first = words[0]
    for col in range(len(first)):
        for word in words:
            if col >= len(word) or word[col] != first[col]:
                return first[:col]
    return first

print(common_prefix(["flower", "flow", "flight"]))  # fl
print(common_prefix(["dog", "cat"]) == "")  # True

# Time Complexity: O(N * M) - n words, m letters of the shortest word
# Space Complexity: O(1) - only positions
```

<a id="10-strings-linear-scan-and-state-tracking-q1-sort-and-compare-the-ends"></a>

#### 2. Sort and compare the ends **T(N log N * M), S(N)**

After sorting, words with the same start stand together. So the first and the last word differ the most, and their common prefix is shared by everything between them.

```javascript
// Approach: Sort and compare the ends
function commonPrefix(words) {
    const sorted = [...words].sort();
    const a = sorted[0], b = sorted[sorted.length - 1];
    let k = 0;
    while (k < a.length && a[k] === b[k]) k++;
    return a.slice(0, k);
}

console.log(commonPrefix(["flower", "flow", "flight"]));  // fl
console.log(commonPrefix(["dog", "cat"]) === "");  // true

// Time Complexity: O(N log N * M) - sorting compares words of length m
// Space Complexity: O(N) - a sorted copy
```

```python
# Approach: Sort and compare the ends
def common_prefix(words):
    ordered = sorted(words)
    a, b = ordered[0], ordered[-1]
    k = 0
    while k < len(a) and k < len(b) and a[k] == b[k]:
        k += 1
    return a[:k]

print(common_prefix(["flower", "flow", "flight"]))  # fl
print(common_prefix(["dog", "cat"]) == "")  # True

# Time Complexity: O(N log N * M) - sorting compares words of length m
# Space Complexity: O(N) - a sorted copy
```

> **Interactive animation:** `code 11-q4`

2. Count and say (Core)

The first term is `"1"`. Each next term describes the one before it: `"21"` is "one 2, one 1", so the next is `"1211"`. Return term number `n`.

```text
1, 11, 21, 1211, 111221, ...      n = 4 -> 1211
```

<a id="10-strings-linear-scan-and-state-tracking-q2-describe-the-runs"></a>

#### 1. Describe the runs **T(total length), S(length)**

Start with `"1"` and repeat `n - 1` times: go over the runs of equal digits and write the count, then the digit.

```javascript
// Approach: Describe the runs
function countAndSay(n) {
    let term = "1";
    for (let step = 1; step < n; step++) {
        let next = "", i = 0;
        while (i < term.length) {
            let j = i;
            while (j < term.length && term[j] === term[i]) j++;
            next += `${j - i}${term[i]}`;
            i = j;
        }
        term = next;
    }
    return term;
}

console.log(countAndSay(4));  // 1211
console.log(countAndSay(6));  // 312211

// Time Complexity: O(total length) - every term is read once
// Space Complexity: O(length) - the current term
```

```python
# Approach: Describe the runs
def count_and_say(n):
    term = "1"
    for _ in range(1, n):
        following, i = "", 0
        while i < len(term):
            j = i
            while j < len(term) and term[j] == term[i]:
                j += 1
            following += str(j - i) + term[i]
            i = j
        term = following
    return term

print(count_and_say(4))  # 1211
print(count_and_say(6))  # 312211

# Time Complexity: O(total length) - every term is read once
# Space Complexity: O(length) - the current term
```

> **Interactive animation:** `code 82-q3`

3. Reverse every word in a string (Core)

Return the words of `s` in reverse order, joined by single spaces. The input may have extra spaces.

```text
"welcome to the jungle" -> "jungle the to welcome"      "  amazing coding   skills " -> "skills coding amazing"
```

<a id="10-strings-linear-scan-and-state-tracking-q3-split-and-reverse"></a>

#### 1. Split and reverse **T(N), S(N)**

Split at the spaces, drop the empty parts, reverse the list and join it.

```javascript
// Approach: Split and reverse
function reverseWords(s) {
    const words = s.split(" ").filter((w) => w !== "");
    return words.reverse().join(" ");
}

console.log(reverseWords("welcome to the jungle"));  // jungle the to welcome
console.log(reverseWords("  amazing coding   skills "));  // skills coding amazing

// Time Complexity: O(N) - one pass to split and one to join
// Space Complexity: O(N) - the list of words
```

```python
# Approach: Split and reverse
def reverse_words(s):
    words = [w for w in s.split(" ") if w != ""]
    return " ".join(words[::-1])

print(reverse_words("welcome to the jungle"))  # jungle the to welcome
print(reverse_words("  amazing coding   skills "))  # skills coding amazing

# Time Complexity: O(N) - one pass to split and one to join
# Space Complexity: O(N) - the list of words
```

<a id="10-strings-linear-scan-and-state-tracking-q3-scan-from-the-back"></a>

#### 2. Scan from the back **T(N), S(N)**

Go from right to left. Skip spaces, then find the start of the word and add it to the answer. This shows the logic without library functions.

```javascript
// Approach: Scan from the back
function reverseWords(s) {
    const out = [];
    let i = s.length - 1;
    while (i >= 0) {
        while (i >= 0 && s[i] === " ") i--;
        if (i < 0) break;
        const end = i;
        while (i >= 0 && s[i] !== " ") i--;
        out.push(s.slice(i + 1, end + 1));
    }
    return out.join(" ");
}

console.log(reverseWords("welcome to the jungle"));  // jungle the to welcome
console.log(reverseWords("  amazing coding   skills "));  // skills coding amazing

// Time Complexity: O(N) - one pass
// Space Complexity: O(N) - only the answer
```

```python
# Approach: Scan from the back
def reverse_words(s):
    out = []
    i = len(s) - 1
    while i >= 0:
        while i >= 0 and s[i] == " ":
            i -= 1
        if i < 0:
            break
        end = i
        while i >= 0 and s[i] != " ":
            i -= 1
        out.append(s[i + 1:end + 1])
    return " ".join(out)

print(reverse_words("welcome to the jungle"))  # jungle the to welcome
print(reverse_words("  amazing coding   skills "))  # skills coding amazing

# Time Complexity: O(N) - one pass
# Space Complexity: O(N) - only the answer
```

> **Interactive animation:** `code 82-q1`

4. Minimum number of bracket reversals to make an expression balanced (Core)

`s` contains only `{` and `}`. In one step turn one bracket around. Return the fewest steps to balance `s`, or `-1`.

```text
"}{{}}{{{" -> 3      "{{{" -> -1
```

<a id="10-strings-linear-scan-and-state-tracking-q4-count-what-stays-unbalanced"></a>

#### 1. Count what stays unbalanced **T(N), S(1)**

With an odd length it is impossible. Otherwise cancel all balanced pairs. The rest is `close` times `}` and then `open` times `{`. Two equal brackets next to each other need one turn: `}}` becomes `{}`. If both counts are odd, the pair `}{` in the middle needs two turns. So the answer is `ceil(close / 2) + ceil(open / 2)`.

```javascript
// Approach: Count what stays unbalanced
function minReversals(s) {
    if (s.length % 2 === 1) return -1;
    let open = 0, close = 0;
    for (const ch of s) {
        if (ch === "{") open++;
        else if (open > 0) open--;
        else close++;
    }
    return Math.ceil(open / 2) + Math.ceil(close / 2);
}

console.log(minReversals("}{{}}{{{"));  // 3
console.log(minReversals("{{{"));  // -1
console.log(minReversals("}{"));  // 2

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - two counters
```

```python
# Approach: Count what stays unbalanced
def min_reversals(s):
    if len(s) % 2 == 1:
        return -1
    opened = closed = 0
    for ch in s:
        if ch == "{":
            opened += 1
        elif opened > 0:
            opened -= 1
        else:
            closed += 1
    return (opened + 1) // 2 + (closed + 1) // 2

print(min_reversals("}{{}}{{{"))  # 3
print(min_reversals("{{{"))  # -1
print(min_reversals("}{"))  # 2

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - two counters
```

> **Interactive animation:** `code 82-q2`

<a id="11-string-matching-rolling-hash"></a>

## 11. String Matching / Rolling Hash

### Theory

Find a pattern in a text without comparing the same letters again and again. The simple search needs `N * M` steps; all methods here need about `N + M`.

- **Simple search** `O(N * M)` <!-- bad -->
- **Rabin-Karp** `O(N + M)` <!-- good -->
- **KMP and Z** `O(N + M)` <!-- great -->

<a id="11-string-matching-rolling-hash-hashing-in-strings"></a>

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

<a id="11-string-matching-rolling-hash-lps-and-z-two-ways-to-remember"></a>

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

1. Shortest Palindrome (Pro)

Add letters only **in front of** `s` so that it becomes a palindrome. Return the shortest result.

```text
"aacecaaa" -> "aaacecaaa"      "abcd" -> "dcbabcd"
```

<a id="11-string-matching-rolling-hash-q1-longest-palindromic-prefix-with-lps"></a>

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

<a id="unit-6"></a>

## Unit 6 — Stack and Queues

Newest first, oldest first, and the monotonic versions that find the nearest greater or smaller item.

---

<a id="12-stack-queue-and-data-structure-design"></a>

## 12. Stack, Queue and Data Structure Design

### Theory

A stack gives back the newest item first, a queue the oldest item first. Both are simple ideas, and you can build each of them from almost any other structure.

- **push / pop** `O(1)` <!-- great -->
- **enqueue / dequeue** `O(1)` <!-- great -->
- **peek** `O(1)` <!-- great -->
- **search** `O(N)` <!-- bad -->

<a id="12-stack-queue-and-data-structure-design-implementation-using-different-ds"></a>

#### Implementation using different DS

1. **Stack (LIFO)**: push and pop at the same end. Used for undo, brackets, and function calls.
2. **Queue (FIFO)**: add at the back, remove at the front. Used for waiting lines and breadth first search.
3. **With an array**: a stack needs one index. A queue needs two indexes and must wrap around, or it runs out of space although places are free at the front.
4. **With a linked list**: no fixed size. A stack works at the head. A queue removes at the head and adds at the tail.
5. **One from the other**: a stack from one queue by rotating, a queue from two stacks by pouring.

```text
stack                       queue in a circular array of size 5

push ->  | 3 | -> pop        index   0   1   2   3   4
         | 2 |                     [ 6 |   | 3 | 4 | 5 ]
         | 1 |                           ^   ^
                                      back   front
```

```javascript
const stack = [];
stack.push(1); stack.push(2); stack.push(3);
const fromStack = [stack.pop(), stack.pop()];
const queue = [];
queue.push(1); queue.push(2); queue.push(3);
const fromQueue = [queue.shift(), queue.shift()];
console.log([fromStack, fromQueue]);  // [ [ 3, 2 ], [ 1, 2 ] ]
```

```python
from collections import deque
stack = []
stack.append(1)
stack.append(2)
stack.append(3)
from_stack = [stack.pop(), stack.pop()]
queue = deque()
queue.append(1)
queue.append(2)
queue.append(3)
from_queue = [queue.popleft(), queue.popleft()]
print([from_stack, from_queue])  # [[3, 2], [1, 2]]
```

> **Interactive animation:** `code 49-c1`

<a id="12-stack-queue-and-data-structure-design-building-on-them"></a>

#### Building on them

1. **Several kinds of brackets**: push each opening bracket. A closing one must match the bracket on top.
2. **Extra information**: a min stack keeps, together with each item, what you need to know when that item is on top.
3. **Collisions**: a new item removes items from the top until one of them survives.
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
> **Picture it — plates and a ticket line**
>
> A stack is a pile of plates: you put one on top and take the top one. A queue is the line at a ticket window: who came first is served first.

> **Tip**
>
> Decide what the empty case returns before you write code.

> **Tip**
>
> For design questions, first list the operations and their target complexity. Then choose a structure for each one and connect them.

> **Warning**
>
> `array.shift()` in JavaScript and `list.pop(0)` in Python move all other items. For a queue in a big loop, use an index, a linked list, or a `deque`.

> **Key idea**
>
> Stack: one open end. Queue: in at the back, out at the front.

### Questions

1. Balanced Parentheses (Core)

`s` contains `()[]{}`. Return whether every bracket is closed by the same kind in the right order.

```text
"{[()]}" -> true      "([)]" -> false
```

<a id="12-stack-queue-and-data-structure-design-q1-stack-of-open-brackets"></a>

#### 1. Stack of open brackets **T(N), S(N)**

The bracket opened **last** must be closed **first**: that is a stack. Push every open bracket. A closing one must match the top. At the end nothing may be left.

```javascript
// Approach: Stack of open brackets
function isBalanced(s) {
    const partner = { ")": "(", "]": "[", "}": "{" };
    const stack = [];
    for (const ch of s) {
        if (!(ch in partner)) stack.push(ch);
        else if (stack.pop() !== partner[ch]) return false;
    }
    return stack.length === 0;
}

console.log(isBalanced("{[()]}"));  // true
console.log(isBalanced("([)]"));  // false
console.log(isBalanced("(("));  // false

// Time Complexity: O(N) - one pass
// Space Complexity: O(N) - at most all brackets
```

```python
# Approach: Stack of open brackets
def is_balanced(s):
    partner = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch not in partner:
            stack.append(ch)
        elif not stack or stack.pop() != partner[ch]:
            return False
    return not stack

print(is_balanced("{[()]}"))  # True
print(is_balanced("([)]"))  # False
print(is_balanced("(("))  # False

# Time Complexity: O(N) - one pass
# Space Complexity: O(N) - at most all brackets
```

> **Interactive animation:** `code 49-q7`

2. Implement Queue using Stack (Core)

Build a queue from two stacks.

```text
push 1, push 2, pop -> 1, push 3, pop -> 2
```

<a id="12-stack-queue-and-data-structure-design-q2-pour-only-when-needed"></a>

#### 1. Pour only when needed **T(1), S(N)**

New items go to the stack `input`. To remove, take from the stack `output`. If `output` is empty, pour everything from `input` into it: pouring turns the order around, so the oldest item is on top. Never pour while `output` still has items.

```javascript
// Approach: Pour only when needed
class StackQueue {
    constructor() { this.input = []; this.output = []; }
    push(x) { this.input.push(x); }
    pop() {
        this.pour();
        return this.output.length ? this.output.pop() : -1;
    }
    peek() {
        this.pour();
        return this.output.length ? this.output[this.output.length - 1] : -1;
    }
    pour() {
        if (this.output.length > 0) return;
        while (this.input.length > 0) this.output.push(this.input.pop());
    }
}

const q = new StackQueue();
q.push(1);
q.push(2);
const first = q.pop();
q.push(3);
console.log([first, q.peek(), q.pop(), q.pop(), q.pop()]);  // [ 1, 2, 2, 3, -1 ]

// Time Complexity: O(1) - per operation on average: every item is moved once
// Space Complexity: O(N) - two stacks
```

```python
# Approach: Pour only when needed
class StackQueue:
    def __init__(self):
        self.input = []
        self.output = []

    def push(self, x):
        self.input.append(x)

    def pop(self):
        self.pour()
        return self.output.pop() if self.output else -1

    def peek(self):
        self.pour()
        return self.output[-1] if self.output else -1

    def pour(self):
        if self.output:
            return
        while self.input:
            self.output.append(self.input.pop())

q = StackQueue()
q.push(1)
q.push(2)
first = q.pop()
q.push(3)
print([first, q.peek(), q.pop(), q.pop(), q.pop()])  # [1, 2, 2, 3, -1]

# Time Complexity: O(1) - per operation on average: every item is moved once
# Space Complexity: O(N) - two stacks
```

> **Interactive animation:** `code 49-q4`

3. Implement Min Stack (Core)

Build a stack that also returns its smallest item. All operations take constant time.

```text
push -2, 0, -3: getMin -> -3, pop, top -> 0, getMin -> -2
```

<a id="12-stack-queue-and-data-structure-design-q3-store-the-minimum-with-every-item"></a>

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

4. LRU Cache (Pro)

Build a cache with a fixed capacity. `get(key)` returns the value or `-1`. `put(key, value)` stores it. When the cache is full, the key that was **used least recently** is removed. Both take constant time.

```text
capacity 2: put 1, put 2, get 1, put 3 removes key 2
```

<a id="12-stack-queue-and-data-structure-design-q4-map-plus-doubly-linked-list"></a>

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

5. Asteroid Collision (Core)

Each number is an asteroid: the size is the absolute value, plus flies right, minus flies left, all at the same speed. When two meet, the smaller one explodes; equal ones both explode. Return what is left.

```text
[5, 10, -5] -> [5, 10]      [8, -8] -> []      [10, 2, -5] -> [10]
```

<a id="12-stack-queue-and-data-structure-design-q5-stack-of-survivors"></a>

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

6. LFU Cache (Pro)

Like the LRU cache, but when it is full, remove the key that was **used least often**. On a tie, remove the one among them that was used least recently. Both operations take constant time.

```text
capacity 2: put 1, put 2, get 1, put 3 removes key 2 (used once, key 1 twice)
```

<a id="12-stack-queue-and-data-structure-design-q6-one-ordered-group-per-frequency"></a>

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

<a id="13-monotonic-stack-queue"></a>

## 13. Monotonic Stack / Queue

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

<a id="13-monotonic-stack-queue-where-it-hides"></a>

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

1. Next Greater Element - 2 (Core)

The array is circular: after the last item comes the first one again. Return the next larger item for each item, or `-1`.

```text
[3, 10, 4, 2, 1] -> [10, -1, 10, 3, 3]
```

<a id="13-monotonic-stack-queue-q1-walk-around-twice"></a>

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

2. Sliding Window Maximum (Pro)

A window of size `k` moves over the array. Return the maximum of every window.

```text
[1, 3, -1, -3, 5, 3], k = 3 -> [3, 3, 5, 5]
```

<a id="13-monotonic-stack-queue-q2-scan-every-window"></a>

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

<a id="13-monotonic-stack-queue-q2-queue-of-candidates"></a>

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

3. Largest rectangle in a histogram (Pro)

The bars have width 1. Return the area of the largest rectangle that fits inside the histogram.

```text
[2, 1, 5, 6, 2, 3] -> 10   (5 and 6 with height 5)
```

<a id="13-monotonic-stack-queue-q3-rising-stack"></a>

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

4. Maximum Rectangles (Pro)

The matrix contains `0` and `1`. Return the area of the largest rectangle that consists of ones only.

```text
1 0 1 0 0
1 0 1 1 1     -> 6
1 1 1 1 1
1 0 0 1 0
```

<a id="13-monotonic-stack-queue-q4-one-histogram-per-row"></a>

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

<a id="unit-7"></a>

## Unit 7 — Linked List

Two pointers at different speeds, and links that you change in the right order.

---

<a id="14-pointer-traversal-and-cycle-detection"></a>

## 14. Pointer Traversal and Cycle Detection

### Theory

A linked list stores each value in its own node, and each node knows where the next one is. You lose access by index, but you gain cheap insertion and deletion.

- **Insert at head** `O(1)` <!-- great -->
- **Delete after a node** `O(1)` <!-- great -->
- **Search** `O(N)` <!-- ok -->
- **Access by index** `O(N)` <!-- bad -->

<a id="14-pointer-traversal-and-cycle-detection-how-a-linked-list-is-built"></a>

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

<a id="14-pointer-traversal-and-cycle-detection-fast-and-slow-pointers"></a>

#### Fast and slow pointers

1. **Middle**: when `fast` is at the end, `slow` has done half the way.
2. **Loop**: in a loop `fast` catches up one node per step, so the two must meet.
3. **Two pointers with a gap**: to find the n-th node from the end, start one pointer n steps earlier.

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

<a id="14-pointer-traversal-and-cycle-detection-q1-fast-and-slow"></a>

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

2. Detect a loop in LL (Core)

Return `true` if the list has a loop.

```text
1 -> 2 -> 3 -> 4
     ^_________|      gives true
```

<a id="14-pointer-traversal-and-cycle-detection-q2-remember-the-visited-nodes"></a>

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

<a id="14-pointer-traversal-and-cycle-detection-q2-floyds-fast-and-slow-pointers"></a>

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

3. Delete the middle node in LL (Core)

Delete the middle node. With an even number of nodes, delete the second middle.

```text
1 -> 2 -> 3 -> 4 -> 5   gives   1 -> 2 -> 4 -> 5
```

<a id="14-pointer-traversal-and-cycle-detection-q3-start-fast-two-steps-ahead"></a>

#### 1. Start fast two steps ahead **T(N), S(1)**

You need the node **before** the middle. If `fast` starts two nodes ahead, `slow` ends exactly one node earlier.

```javascript
// Approach: Start fast two steps ahead
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function deleteMiddle(head) {
    if (!head || !head.next) return null;
    let slow = head, fast = head.next.next;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    slow.next = slow.next.next;
    return head;
}

console.log(toArray(deleteMiddle(toList([1, 2, 3, 4, 5]))));  // [ 1, 2, 4, 5 ]
console.log(toArray(deleteMiddle(toList([1, 2]))));  // [ 1 ]

// Time Complexity: O(N) - half a walk for slow
// Space Complexity: O(1) - two references
```

```python
# Approach: Start fast two steps ahead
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

def delete_middle(head):
    if not head or not head.next:
        return None
    slow, fast = head, head.next.next
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    slow.next = slow.next.next
    return head

print(to_array(delete_middle(to_list([1, 2, 3, 4, 5]))))  # [1, 2, 4, 5]
print(to_array(delete_middle(to_list([1, 2]))))  # [1]

# Time Complexity: O(N) - half a walk for slow
# Space Complexity: O(1) - two references
```

> **Interactive animation:** `code 36-q3`

4. Remove Nth node from the back of the LL (Core)

Delete the `n`-th node counted from the end. `n` is valid.

```text
1 -> 2 -> 3 -> 4 -> 5, n = 2   gives   1 -> 2 -> 3 -> 5
```

<a id="14-pointer-traversal-and-cycle-detection-q4-count-first"></a>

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

<a id="14-pointer-traversal-and-cycle-detection-q4-two-pointers-with-a-gap"></a>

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

<a id="15-in-place-reversal-rewiring-and-merging"></a>

## 15. In-place Reversal, Rewiring and Merging

### Theory

Most list problems change links, not values. A few tools solve them all, if you use them in the right order.

1. **Dummy node and tail**: build a new list by adding at the end.
2. **Several chains**: sort nodes into two or three lists and connect them at the end.
3. **Reverse the links**: `prev`, `cur` and `next`. You need three references, because one link is cut in every step.
4. **Work in groups**: first check that a full group exists, then change links.
5. **Merge step**: two sorted lists become one with a dummy node and a tail.
6. **Copies**: remember which new node belongs to which old node, with a map or by placing the copy next to the original.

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

<a id="15-in-place-reversal-rewiring-and-merging-q1-turn-the-links-one-by-one"></a>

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

<a id="15-in-place-reversal-rewiring-and-merging-q1-recursive"></a>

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

<a id="15-in-place-reversal-rewiring-and-merging-q2-dummy-node-and-tail"></a>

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

3. Add two numbers in Linked List (Core)

Two numbers are stored as lists with the digits in **reverse** order. Return their sum in the same form.

```text
2 -> 4 -> 3 (342)  +  5 -> 6 -> 4 (465)   gives   7 -> 0 -> 8 (807)
```

<a id="15-in-place-reversal-rewiring-and-merging-q3-add-digit-by-digit-with-a-carry"></a>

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

4. Add one to a number represented by LL (Core)

The digits of a number are stored in normal order, highest first. Add 1 and return the head.

```text
1 -> 2 -> 9   gives   1 -> 3 -> 0
```

<a id="15-in-place-reversal-rewiring-and-merging-q4-reverse-add-reverse"></a>

#### 1. Reverse, add, reverse **T(N), S(1)**

The carry moves from the last digit to the first, but the list only goes forward. So reverse it, add, and reverse it back.

```javascript
// Approach: Reverse, add, reverse
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function addOne(head) {
    const reverse = (node) => {
        let prev = null;
        while (node) [node.next, prev, node] = [prev, node, node.next];
        return prev;
    };
    const last = reverse(head);
    let node = last;
    while (node.val === 9 && node.next) {
        node.val = 0;
        node = node.next;
    }
    if (node.val === 9) {
        node.val = 0;
        node.next = new ListNode(1);
    } else {
        node.val++;
    }
    return reverse(last);
}

console.log(toArray(addOne(toList([1, 2, 9]))));  // [ 1, 3, 0 ]
console.log(toArray(addOne(toList([9, 9]))));  // [ 1, 0, 0 ]

// Time Complexity: O(N) - three walks
// Space Complexity: O(1) - a few references
```

```python
# Approach: Reverse, add, reverse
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

def add_one(head):
    def reverse(node):
        prev = None
        while node:
            following = node.next
            node.next = prev
            prev = node
            node = following
        return prev

    last = reverse(head)
    node = last
    while node.val == 9 and node.next:
        node.val = 0
        node = node.next
    if node.val == 9:
        node.val = 0
        node.next = ListNode(1)
    else:
        node.val += 1
    return reverse(last)

print(to_array(add_one(to_list([1, 2, 9]))))  # [1, 3, 0]
print(to_array(add_one(to_list([9, 9]))))  # [1, 0, 0]

# Time Complexity: O(N) - three walks
# Space Complexity: O(1) - a few references
```

<a id="15-in-place-reversal-rewiring-and-merging-q4-find-the-last-digit-that-is-not-9"></a>

#### 2. Find the last digit that is not 9 **T(N), S(1)**

Only the nines at the end change, together with the digit before them. Remember the last node that is not `9`. Add 1 there and set everything behind it to `0`. If all digits are nines, put a new `1` in front.

```javascript
// Approach: Find the last digit that is not 9
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function addOne(head) {
    const dummy = new ListNode(0, head);
    let grow = dummy;
    for (let node = head; node; node = node.next) {
        if (node.val !== 9) grow = node;
    }
    grow.val++;
    for (let node = grow.next; node; node = node.next) node.val = 0;
    return dummy.val === 1 ? dummy : head;
}

console.log(toArray(addOne(toList([1, 2, 9]))));  // [ 1, 3, 0 ]
console.log(toArray(addOne(toList([9, 9]))));  // [ 1, 0, 0 ]

// Time Complexity: O(N) - two short walks
// Space Complexity: O(1) - one reference
```

```python
# Approach: Find the last digit that is not 9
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

def add_one(head):
    dummy = ListNode(0, head)
    grow = dummy
    node = head
    while node:
        if node.val != 9:
            grow = node
        node = node.next
    grow.val += 1
    node = grow.next
    while node:
        node.val = 0
        node = node.next
    return dummy if dummy.val == 1 else head

print(to_array(add_one(to_list([1, 2, 9]))))  # [1, 3, 0]
print(to_array(add_one(to_list([9, 9]))))  # [1, 0, 0]

# Time Complexity: O(N) - two short walks
# Space Complexity: O(1) - one reference
```

> **Interactive animation:** `code 36-q1`

5. Segregate odd and even nodes in Linked List (Core)

Put all nodes at odd **positions** first, then all nodes at even positions. Keep the order inside each group.

```text
1 -> 2 -> 3 -> 4 -> 5   gives   1 -> 3 -> 5 -> 2 -> 4
```

<a id="15-in-place-reversal-rewiring-and-merging-q5-two-chains"></a>

#### 1. Two chains **T(N), S(1)**

Let `odd` and `even` each jump over the other's node. Remember the first even node, because at the end the odd chain must be connected to it.

```javascript
// Approach: Two chains
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function oddEven(head) {
    if (!head) return null;
    let odd = head, even = head.next;
    const evenHead = even;
    while (even && even.next) {
        odd.next = even.next;
        odd = odd.next;
        even.next = odd.next;
        even = even.next;
    }
    odd.next = evenHead;
    return head;
}

console.log(toArray(oddEven(toList([1, 2, 3, 4, 5]))));  // [ 1, 3, 5, 2, 4 ]

// Time Complexity: O(N) - one walk
// Space Complexity: O(1) - three references
```

```python
# Approach: Two chains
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

def odd_even(head):
    if not head:
        return None
    odd, even = head, head.next
    even_head = even
    while even and even.next:
        odd.next = even.next
        odd = odd.next
        even.next = odd.next
        even = even.next
    odd.next = even_head
    return head

print(to_array(odd_even(to_list([1, 2, 3, 4, 5]))))  # [1, 3, 5, 2, 4]

# Time Complexity: O(N) - one walk
# Space Complexity: O(1) - three references
```

> **Interactive animation:** `code 35-q2`

6. Clone a LL with random and next pointer (Pro)

Every node has `next` and `random`, which points to any node or to `null`. Return a complete copy that shares no node with the original.

```text
7 -> 13 -> 11      random: 7 -> null, 13 -> 7, 11 -> 13
```

<a id="15-in-place-reversal-rewiring-and-merging-q6-map-from-old-to-new"></a>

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

<a id="15-in-place-reversal-rewiring-and-merging-q6-put-each-copy-next-to-its-original"></a>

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

7. Reverse LL in group of given size K (Pro)

Reverse the nodes in groups of `k`. A last group with fewer than `k` nodes stays as it is.

```text
1 -> 2 -> 3 -> 4 -> 5, k = 2   gives   2 -> 1 -> 4 -> 3 -> 5
```

<a id="15-in-place-reversal-rewiring-and-merging-q7-check-reverse-connect"></a>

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

<a id="unit-8"></a>

## Unit 8 — Binary Trees

Ask the children, combine their answers, or go through the tree row by row.

---

<a id="16-tree-dfs-construction-and-tree-dp"></a>

## 16. Tree DFS, Construction and Tree DP

### Theory

A tree is a structure of nodes where each node has children. In a binary tree there are at most two: left and right. Nearly every tree problem is a traversal with a small extra.

- **Visit all nodes** `O(N)` <!-- good -->
- **Memory, recursion** `O(height)` <!-- ok -->
- **Memory, level order** `O(width)` <!-- ok -->

<a id="16-tree-dfs-construction-and-tree-dp-words-and-orders"></a>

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

<a id="16-tree-dfs-construction-and-tree-dp-answers-from-below"></a>

#### Answers from below

The answer for a node comes from the answers of its two children. This is postorder thinking, and one function solves almost every question here.

1. **What does the function return?** Say it in one sentence, for example "the height of this subtree".
2. **Base case**: the empty tree. Height `0`, sum `0`, "equal" is true.
3. **Combine**: `1 + max(left, right)`, or a check of both.
4. **Two values**: sometimes the best answer passes **through** the node but cannot be extended upwards. Then return the part that can be extended, and update the best answer on the side.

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

<a id="16-tree-dfs-construction-and-tree-dp-building-a-tree"></a>

#### Building a tree

1. **Preorder**: the first value is the root.
2. **Inorder**: everything before the root belongs to the left subtree, everything after it to the right one.
3. **Look up** the position of the root in a map. Searching it each time makes the solution quadratic.
4. **Serialisation**: write a mark for missing nodes. Then one traversal is enough to rebuild the tree.

```text
preorder  [3 | 9 | 20 15 7]        root = 3
inorder   [9 | 3 | 15 20 7]        left part = 9, right part = 15 20 7
```

> **Analogy** 🌳
>
> **Picture it — visiting a museum with side rooms**
>
> In preorder you read the sign of a room before you enter its side rooms. In postorder you read it when you leave, so you already know what was inside. That is why sizes, heights and sums are calculated in postorder.

> **Tip**
>
> In this course a tree is written as an array in level order. The children of index `i` are at `2i + 1` and `2i + 2`, and `null` marks a missing node.

> **Tip**
>
> If your solution calls `height` for every node separately, it is `O(N^2)`. Calculate the height and the answer in the **same** traversal.

> **Warning**
>
> The recursion depth equals the height. In a degenerate tree with 100,000 nodes, a simple recursion overflows the stack.

> **Warning**
>
> The path of the diameter or of the maximum sum does not have to pass through the root.

> **Key idea**
>
> Return what the parent needs. Keep the best answer outside.

### Questions

1. Inorder Traversal (Basic)

Return the values in the order left, root, right.

```text
    1
   / \
  2   3      -> [4, 2, 5, 1, 3]
 / \
4   5
```

<a id="16-tree-dfs-construction-and-tree-dp-q1-recursive"></a>

#### 1. Recursive **T(N), S(H)**

The function visits the left subtree completely, then the node, then the right subtree.

```javascript
// Approach: Recursive
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function inorder(root) {
    const out = [];
    const visit = (node) => {
        if (!node) return;
        visit(node.left);
        out.push(node.val);
        visit(node.right);
    };
    visit(root);
    return out;
}

console.log(inorder(toTree([1, 2, 3, 4, 5])));  // [ 4, 2, 5, 1, 3 ]

// Time Complexity: O(N) - every node is visited once
// Space Complexity: O(H) - h is the height
```

```python
# Approach: Recursive
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def inorder(root):
    out = []

    def visit(node):
        if not node:
            return
        visit(node.left)
        out.append(node.val)
        visit(node.right)

    visit(root)
    return out

print(inorder(to_tree([1, 2, 3, 4, 5])))  # [4, 2, 5, 1, 3]

# Time Complexity: O(N) - every node is visited once
# Space Complexity: O(H) - h is the height
```

<a id="16-tree-dfs-construction-and-tree-dp-q1-own-stack"></a>

#### 2. Own stack **T(N), S(H)**

Go left as far as possible and remember the way in a stack. When there is nothing on the left, take the last node, visit it, and continue in its right subtree.

```javascript
// Approach: Own stack
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function inorder(root) {
    const out = [], stack = [];
    let node = root;
    while (node || stack.length) {
        while (node) {
            stack.push(node);
            node = node.left;
        }
        node = stack.pop();
        out.push(node.val);
        node = node.right;
    }
    return out;
}

console.log(inorder(toTree([1, 2, 3, 4, 5])));  // [ 4, 2, 5, 1, 3 ]

// Time Complexity: O(N) - every node is pushed and popped once
// Space Complexity: O(H) - the stack
```

```python
# Approach: Own stack
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def inorder(root):
    out, stack = [], []
    node = root
    while node or stack:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        out.append(node.val)
        node = node.right
    return out

print(inorder(to_tree([1, 2, 3, 4, 5])))  # [4, 2, 5, 1, 3]

# Time Complexity: O(N) - every node is pushed and popped once
# Space Complexity: O(H) - the stack
```

> **Interactive animation:** `code 53-q1`

2. Maximum Depth in BT (Core)

Return the number of nodes on the longest way from the root to a leaf.

```text
tree [3, 9, 20, null, null, 15, 7] -> 3
```

<a id="16-tree-dfs-construction-and-tree-dp-q2-one-more-than-the-deeper-child"></a>

#### 1. One more than the deeper child **T(N), S(H)**

The depth of a tree is 1 for the root plus the depth of the deeper subtree. The empty tree has depth 0.

```javascript
// Approach: One more than the deeper child
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function maxDepth(root) {
    if (!root) return 0;
    const left = maxDepth(root.left);
    const right = maxDepth(root.right);
    return 1 + Math.max(left, right);
}

console.log(maxDepth(toTree([3, 9, 20, null, null, 15, 7])));  // 3
console.log(maxDepth(null));  // 0

// Time Complexity: O(N) - every node is visited once
// Space Complexity: O(H) - the call depth
```

```python
# Approach: One more than the deeper child
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def max_depth(root):
    if not root:
        return 0
    left = max_depth(root.left)
    right = max_depth(root.right)
    return 1 + max(left, right)

print(max_depth(to_tree([3, 9, 20, None, None, 15, 7])))  # 3
print(max_depth(None))  # 0

# Time Complexity: O(N) - every node is visited once
# Space Complexity: O(H) - the call depth
```

> **Interactive animation:** `code 54-q1`

3. Check for balanced binary tree (Core)

Return `true` if at every node the heights of the two subtrees differ by at most 1.

```text
[3, 9, 20, null, null, 15, 7] -> true      [1, 2, null, 3] -> false
```

<a id="16-tree-dfs-construction-and-tree-dp-q3-height-with-an-alarm-value"></a>

#### 1. Height with an alarm value **T(N), S(H)**

Return the height, but use `-1` as an alarm: "something below me is not balanced". An alarm goes straight up to the root. So the height and the check need only one traversal.

```javascript
// Approach: Height with an alarm value
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function isBalanced(root) {
    const height = (node) => {
        if (!node) return 0;
        const left = height(node.left);
        if (left === -1) return -1;
        const right = height(node.right);
        if (right === -1 || Math.abs(left - right) > 1) return -1;
        return 1 + Math.max(left, right);
    };
    return height(root) !== -1;
}

console.log(isBalanced(toTree([3, 9, 20, null, null, 15, 7])));  // true
console.log(isBalanced(toTree([1, 2, null, 3])));  // false

// Time Complexity: O(N) - every node is visited once
// Space Complexity: O(H) - the call depth
```

```python
# Approach: Height with an alarm value
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def is_balanced(root):
    def height(node):
        if not node:
            return 0
        left = height(node.left)
        if left == -1:
            return -1
        right = height(node.right)
        if right == -1 or abs(left - right) > 1:
            return -1
        return 1 + max(left, right)

    return height(root) != -1

print(is_balanced(to_tree([3, 9, 20, None, None, 15, 7])))  # True
print(is_balanced(to_tree([1, 2, None, 3])))  # False

# Time Complexity: O(N) - every node is visited once
# Space Complexity: O(H) - the call depth
```

> **Interactive animation:** `code 54-q3`

4. Diameter of Binary Tree (Core)

Return the number of **edges** on the longest path between any two nodes.

```text
tree [1, 2, 3, 4, 5] -> 3   (4 - 2 - 1 - 3)
```

<a id="16-tree-dfs-construction-and-tree-dp-q4-height-on-the-way-up"></a>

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

5. Lowest Common Ancestor in BT (Pro)

Return the deepest node that has both `p` and `q` below it. A node counts as below itself.

```text
tree [3, 5, 1, 6, 2, 0, 8], p = 6, q = 2 -> 5      p = 5, q = 2 -> 5
```

<a id="16-tree-dfs-construction-and-tree-dp-q5-report-what-you-found"></a>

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

6. Construct a BT from Preorder and Inorder (Core)

Rebuild the tree from its preorder and inorder lists.

```text
preorder [3, 9, 20, 15, 7], inorder [9, 3, 15, 20, 7] -> tree [3, 9, 20, null, null, 15, 7]
```

<a id="16-tree-dfs-construction-and-tree-dp-q6-take-roots-from-the-front"></a>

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

7. Maximum path sum (Pro)

A path connects any two nodes and uses each node once. Return the largest sum of a path. Values may be negative.

```text
tree [-10, 9, 20, null, null, 15, 7] -> 42   (15 + 20 + 7)
```

<a id="16-tree-dfs-construction-and-tree-dp-q7-best-arm-on-the-way-up"></a>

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

<a id="16-tree-dfs-construction-and-tree-dp-q8-preorder-with-marks"></a>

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

<a id="17-bfs-views-and-tree-transformations"></a>

## 17. BFS / Views and Tree Transformations

### Theory

Level order goes through a tree row by row, with a queue. The views and the zig zag order are the same walk with a small extra.

1. **Queue**: take the node at the front, and add its children at the back.
2. **One row at a time**: the length of the queue at the start of a round is the number of nodes in this row.
3. **Zig zag**: turn the order of every second row around.
4. **Left and right view**: only the first or the last node of each row counts.

> **Analogy** 🌳
>
> **Picture it — photos of a building**
>
> The top view is a photo from a helicopter: for each column you see only the highest part. The right view is a photo from the street on the right: for each floor you see only the outermost window.

> **Tip**
>
> Read the length of the queue **before** the inner loop. It changes while you add the children.

> **Key idea**
>
> One round of the outer loop is one row of the tree.

### Questions

1. Level Order Traversal (Core)

Return the values row by row, each row as its own list.

```text
tree [1, 2, 3, 4, 5] -> [[1], [2, 3], [4, 5]]
```

<a id="17-bfs-views-and-tree-transformations-q1-queue-one-row-at-a-time"></a>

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

2. Right/Left View of BT (Core)

Return the last node of every row (right view). For the left view, take the first.

```text
tree [1, 2, 3, null, 5, null, 4] -> right [1, 3, 4], left [1, 2, 5]
```

<a id="17-bfs-views-and-tree-transformations-q2-first-visit-of-each-row"></a>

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

3. Zig Zag or Spiral Traversal (Core)

Return the rows of the tree, alternating between left to right and right to left.

```text
tree [3, 9, 20, null, null, 15, 7] -> [[3], [20, 9], [15, 7]]
```

<a id="17-bfs-views-and-tree-transformations-q3-level-order-reverse-every-second-row"></a>

#### 1. Level order, reverse every second row **T(N), S(N)**

Collect the rows as usual, and turn every second one around. The queue itself always goes from left to right.

```javascript
// Approach: Level order, reverse every second row
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function zigzag(root) {
    const rows = [];
    let queue = root ? [root] : [];
    while (queue.length) {
        const row = [], next = [];
        for (const node of queue) {
            row.push(node.val);
            if (node.left) next.push(node.left);
            if (node.right) next.push(node.right);
        }
        if (rows.length % 2 === 1) row.reverse();
        rows.push(row);
        queue = next;
    }
    return rows;
}

console.log(zigzag(toTree([3, 9, 20, null, null, 15, 7])));  // [ [ 3 ], [ 20, 9 ], [ 15, 7 ] ]

// Time Complexity: O(N) - every node is visited once
// Space Complexity: O(N) - the widest row
```

```python
# Approach: Level order, reverse every second row
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def zigzag(root):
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
        if len(rows) % 2 == 1:
            row.reverse()
        rows.append(row)
        queue = following
    return rows

print(zigzag(to_tree([3, 9, 20, None, None, 15, 7])))  # [[3], [20, 9], [15, 7]]

# Time Complexity: O(N) - every node is visited once
# Space Complexity: O(N) - the widest row
```

> **Interactive animation:** `code 55-q1`

<a id="unit-9"></a>

## Unit 9 — Binary Search Trees

Smaller left, larger right: one comparison per level, and a sorted list hidden in the inorder walk.

---

<a id="18-bst-ordering-and-inorder"></a>

## 18. BST Ordering and Inorder

### Theory

A binary search tree keeps an order: everything on the left is smaller, everything on the right is larger. So every comparison tells you which side you can ignore.

- **Search, balanced** `O(log N)` <!-- great -->
- **Search, degenerate** `O(N)` <!-- bad -->
- **Sorted output** `O(N)` <!-- good -->

<a id="18-bst-ordering-and-inorder-the-rule-of-a-bst"></a>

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

<a id="18-bst-ordering-and-inorder-working-with-the-order"></a>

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

1. Search in BST (Basic)

Return the node with the value `x`, or `null`.

```text
tree [4, 2, 7, 1, 3], x = 2 -> node 2 with children 1 and 3
```

<a id="18-bst-ordering-and-inorder-q1-follow-the-signs"></a>

#### 1. Follow the signs **T(H), S(1)**

Go left if `x` is smaller, right if it is larger, until you find it or fall off the tree.

```javascript
// Approach: Follow the signs
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function searchBst(root, x) {
    let node = root;
    while (node && node.val !== x) {
        node = x < node.val ? node.left : node.right;
    }
    return node;
}

console.log(searchBst(toTree([4, 2, 7, 1, 3]), 2).left.val);  // 1
console.log(searchBst(toTree([4, 2, 7, 1, 3]), 5));  // null

// Time Complexity: O(H) - one path from the root
// Space Complexity: O(1) - one reference
```

```python
# Approach: Follow the signs
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def search_bst(root, x):
    node = root
    while node and node.val != x:
        node = node.left if x < node.val else node.right
    return node

print(search_bst(to_tree([4, 2, 7, 1, 3]), 2).left.val)  # 1
print(search_bst(to_tree([4, 2, 7, 1, 3]), 5))  # None

# Time Complexity: O(H) - one path from the root
# Space Complexity: O(1) - one reference
```

> **Interactive animation:** `code 58-q1`

2. Insert a given node in BST (Core)

Insert the value `x` into the BST. It is not in the tree yet.

```text
tree [4, 2, 7], x = 5 -> 5 becomes the left child of 7
```

<a id="18-bst-ordering-and-inorder-q2-walk-to-the-empty-place"></a>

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

3. Delete a node in BST (Core)

Delete the value `x` from the BST, if it exists.

```text
tree [5, 3, 6, 2, 4, null, 7], x = 3 -> inorder 2 4 5 6 7
```

<a id="18-bst-ordering-and-inorder-q3-connect-the-two-subtrees"></a>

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

4. Check if a tree is a BST or not (Core)

Return `true` if the tree follows the BST rule.

```text
[2, 1, 3] -> true      [5, 1, 7, null, null, 4, 8] -> false   (4 is in the right part of 5)
```

<a id="18-bst-ordering-and-inorder-q4-pass-the-allowed-range-down"></a>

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

5. Kth Smallest and Largest element in BST (Core)

Return the `k`-th smallest and the `k`-th largest value.

```text
tree [3, 1, 4, null, 2], k = 1 -> [1, 4]
```

<a id="18-bst-ordering-and-inorder-q5-inorder-with-a-counter"></a>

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

6. LCA in BST (Core)

Return the lowest common ancestor of the values `p` and `q`.

```text
tree [5, 3, 6, 2, 4, null, 7], p = 2, q = 4 -> 3
```

<a id="18-bst-ordering-and-inorder-q6-first-node-where-they-separate"></a>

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

<a id="unit-10"></a>

## Unit 10 — Heaps

Always know the best item, while the data keeps changing.

---

<a id="19-heap-and-priority-queue"></a>

## 19. Heap and Priority Queue

### Theory

A heap always knows its smallest (or largest) item. It does not keep everything sorted, only as much order as that one question needs, and this makes it fast.

- **Look at the top** `O(1)` <!-- great -->
- **Insert** `O(log N)` <!-- great -->
- **Remove the top** `O(log N)` <!-- great -->
- **Build from N items** `O(N)` <!-- good -->

<a id="19-heap-and-priority-queue-how-a-heap-works"></a>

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

<a id="19-heap-and-priority-queue-top-k"></a>

#### Top k

1. **Top k**: a heap with only `k` items. For the largest, use a **min** heap, so that the weakest is on top.

<a id="19-heap-and-priority-queue-which-heap"></a>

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

1. Kth largest element in a stream of running integers (Pro)

Numbers arrive one by one. After each one, return the `k`-th largest number so far.

```text
k = 3, start [1, 2, 3, 4], add 5 -> 3, add 2 -> 3, add 7 -> 4
```

<a id="19-heap-and-priority-queue-q1-min-heap-of-size-k"></a>

#### 1. Min heap of size k **T(log K), S(K)**

The `k` largest numbers are enough: a number that has left the heap can never come back, because `k` larger ones exist. The top is the answer.

```javascript
// Approach: Min heap of size k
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

class KthLargest {
    constructor(k, nums) {
        this.k = k;
        this.heap = new Heap((a, b) => a < b);
        for (const x of nums) this.add(x);
    }
    add(x) {
        this.heap.push(x);
        if (this.heap.size > this.k) this.heap.pop();
        return this.heap.peek();
    }
}

const stream = new KthLargest(3, [1, 2, 3, 4]);
console.log([stream.add(5), stream.add(2), stream.add(7)]);  // [ 3, 3, 4 ]

// Time Complexity: O(log K) - per number
// Space Complexity: O(K) - the heap
```

```python
# Approach: Min heap of size k
import heapq

class KthLargest:
    def __init__(self, k, nums):
        self.k = k
        self.heap = []
        for x in nums:
            self.add(x)

    def add(self, x):
        heapq.heappush(self.heap, x)
        if len(self.heap) > self.k:
            heapq.heappop(self.heap)
        return self.heap[0]

stream = KthLargest(3, [1, 2, 3, 4])
print([stream.add(5), stream.add(2), stream.add(7)])  # [3, 3, 4]

# Time Complexity: O(log K) - per number
# Space Complexity: O(K) - the heap
```

> **Interactive animation:** `code 62-q1`

2. Heapify Algorithm (Core)

`nums` is a valid min heap. Change the value at `index` to `value` and restore the heap.

```text
[1, 4, 5, 5, 7, 6], index 5, value 2 -> [1, 4, 2, 5, 7, 5]
```

<a id="19-heap-and-priority-queue-q2-move-up-or-down"></a>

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

3. Build heap from a given Array (Core)

Turn an array into a min heap, in place.

```text
[6, 5, 2, 7, 1, 7] -> [1, 5, 2, 7, 6, 7]
```

<a id="19-heap-and-priority-queue-q3-move-down-from-the-last-parent"></a>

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

4. Implement Max Heap (Core)

Build a max heap: the largest item is always on top.

```text
push 5, 2, 8, 1: pop -> 8, 5, 2
```

<a id="19-heap-and-priority-queue-q4-turn-the-comparisons-around"></a>

#### 1. Turn the comparisons around **T(log N), S(N)**

Compared with a min heap, only two comparisons change: the parent must be **larger**, and on the way down you take the **larger** child. The shape and the index formulas stay the same.

```javascript
// Approach: Turn the comparisons around
class MaxHeap {
    constructor() { this.items = []; }
    push(x) {
        const a = this.items;
        let i = a.push(x) - 1;
        while (i > 0) {
            const parent = (i - 1) >> 1;
            if (a[parent] >= a[i]) return;
            [a[parent], a[i]] = [a[i], a[parent]];
            i = parent;
        }
    }
    pop() {
        const a = this.items;
        const top = a[0], last = a.pop();
        if (a.length === 0) return top;
        a[0] = last;
        let i = 0;
        while (2 * i + 1 < a.length) {
            let child = 2 * i + 1;
            if (child + 1 < a.length && a[child + 1] > a[child]) child++;
            if (a[i] >= a[child]) break;
            [a[i], a[child]] = [a[child], a[i]];
            i = child;
        }
        return top;
    }
}

const heap = new MaxHeap();
for (const x of [5, 2, 8, 1]) heap.push(x);
console.log([heap.pop(), heap.pop(), heap.pop(), heap.pop()]);  // [ 8, 5, 2, 1 ]

// Time Complexity: O(log N) - per push and pop
// Space Complexity: O(N) - the array
```

```python
# Approach: Turn the comparisons around
class MaxHeap:
    def __init__(self):
        self.items = []

    def push(self, x):
        a = self.items
        a.append(x)
        i = len(a) - 1
        while i > 0:
            parent = (i - 1) >> 1
            if a[parent] >= a[i]:
                return
            a[parent], a[i] = a[i], a[parent]
            i = parent

    def pop(self):
        a = self.items
        top, last = a[0], a.pop()
        if not a:
            return top
        a[0] = last
        i = 0
        while 2 * i + 1 < len(a):
            child = 2 * i + 1
            if child + 1 < len(a) and a[child + 1] > a[child]:
                child += 1
            if a[i] >= a[child]:
                break
            a[i], a[child] = a[child], a[i]
            i = child
        return top

heap = MaxHeap()
for x in [5, 2, 8, 1]:
    heap.push(x)
print([heap.pop(), heap.pop(), heap.pop(), heap.pop()])  # [8, 5, 2, 1]

# Time Complexity: O(log N) - per push and pop
# Space Complexity: O(N) - the array
```

> **Interactive animation:** `code 61-q4`

5. K-th Largest element in an array (Pro)

Return the `k`-th largest item, without sorting the whole array.

```text
[3, 2, 1, 5, 6, 4], k = 2 -> 5
```

<a id="19-heap-and-priority-queue-q5-min-heap-with-k-items"></a>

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

<a id="19-heap-and-priority-queue-q5-quickselect"></a>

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

6. Heap Sort (Pro)

Sort the array in increasing order with a heap, in place.

```text
[4, 1, 3, 9, 7] -> [1, 3, 4, 7, 9]
```

<a id="19-heap-and-priority-queue-q6-max-heap-then-move-the-top-to-the-end"></a>

#### 1. Max heap, then move the top to the end **T(N log N), S(1)**

Build a **max** heap. The largest item is at index 0, and its final place is the end. Swap them, make the heap one item smaller, and let the new top move down. The sorted part grows from the back.

```javascript
// Approach: Max heap, then move the top to the end
function heapSort(nums) {
    const down = (i, size) => {
        while (2 * i + 1 < size) {
            let child = 2 * i + 1;
            if (child + 1 < size && nums[child + 1] > nums[child]) child++;
            if (nums[i] >= nums[child]) return;
            [nums[i], nums[child]] = [nums[child], nums[i]];
            i = child;
        }
    };
    for (let i = Math.floor(nums.length / 2) - 1; i >= 0; i--) down(i, nums.length);
    for (let end = nums.length - 1; end > 0; end--) {
        [nums[0], nums[end]] = [nums[end], nums[0]];
        down(0, end);
    }
    return nums;
}

console.log(heapSort([4, 1, 3, 9, 7]));  // [ 1, 3, 4, 7, 9 ]

// Time Complexity: O(N log N) - n removals, each costs log n
// Space Complexity: O(1) - in place
```

```python
# Approach: Max heap, then move the top to the end
def heap_sort(nums):
    def down(i, size):
        while 2 * i + 1 < size:
            child = 2 * i + 1
            if child + 1 < size and nums[child + 1] > nums[child]:
                child += 1
            if nums[i] >= nums[child]:
                return
            nums[i], nums[child] = nums[child], nums[i]
            i = child

    for i in range(len(nums) // 2 - 1, -1, -1):
        down(i, len(nums))
    for end in range(len(nums) - 1, 0, -1):
        nums[0], nums[end] = nums[end], nums[0]
        down(0, end)
    return nums

print(heap_sort([4, 1, 3, 9, 7]))  # [1, 3, 4, 7, 9]

# Time Complexity: O(N log N) - n removals, each costs log n
# Space Complexity: O(1) - in place
```

> **Interactive animation:** `code 61-q7`

<a id="unit-11"></a>

## Unit 11 — Recursion and Backtracking

Choose, explore, undo: first on lists of items, then on boards and grids.

---

<a id="20-subsets-combinations-and-partitioning"></a>

## 20. Subsets, Combinations and Partitioning

### Theory

Recursion means that a function calls itself with a smaller version of the same problem. It is the base for trees, graphs, backtracking and dynamic programming.

<a id="20-subsets-combinations-and-partitioning-how-recursion-works"></a>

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

<a id="20-subsets-combinations-and-partitioning-take-or-skip"></a>

#### Take or skip

A subsequence keeps the order of the items but may leave some out. There are `2^n` of them, and one small recursion creates them all.

<a id="20-subsets-combinations-and-partitioning-four-questions-one-function"></a>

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

<a id="20-subsets-combinations-and-partitioning-one-template-small-changes"></a>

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

1. Subsets I (Core)

Return the **sums** of all subsets of `nums`, in any order. Here they are sorted.

```text
[2, 3] -> [0, 2, 3, 5]      [5, 2, 1] -> [0, 1, 2, 3, 5, 6, 7, 8]
```

<a id="20-subsets-combinations-and-partitioning-q1-take-or-skip-carry-only-the-sum"></a>

#### 1. Take or skip, carry only the sum **T(2^N), S(N)**

You do not need the subset itself, so the path disappears. The sum travels down as a parameter, and every leaf adds one number.

```javascript
// Approach: Take or skip, carry only the sum
function subsetSums(nums) {
    const out = [];
    const go = (i, sum) => {
        if (i === nums.length) { out.push(sum); return; }
        go(i + 1, sum + nums[i]);
        go(i + 1, sum);
    };
    go(0, 0);
    return out.sort((a, b) => a - b);
}

console.log(subsetSums([2, 3]));  // [ 0, 2, 3, 5 ]
console.log(subsetSums([5, 2, 1]));
// [
//   0, 1, 2, 3,
//   5, 6, 7, 8
// ]

// Time Complexity: O(2^N) - one leaf per subset; sorting the output costs more
// Space Complexity: O(N) - the call depth
```

```python
# Approach: Take or skip, carry only the sum
def subset_sums(nums):
    out = []

    def go(i, total):
        if i == len(nums):
            out.append(total)
            return
        go(i + 1, total + nums[i])
        go(i + 1, total)

    go(0, 0)
    return sorted(out)

print(subset_sums([2, 3]))  # [0, 2, 3, 5]
print(subset_sums([5, 2, 1]))  # [0, 1, 2, 3, 5, 6, 7, 8]

# Time Complexity: O(2^N) - one leaf per subset; sorting the output costs more
# Space Complexity: O(N) - the call depth
```

> **Interactive animation:** `code 30-q3`

2. Generate Parentheses (Core)

Return all balanced strings with `n` pairs of brackets.

```text
n = 3 -> ((())), (()()), (())(), ()(()), ()()()
```

<a id="20-subsets-combinations-and-partitioning-q2-add-only-what-is-allowed"></a>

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

<a id="20-subsets-combinations-and-partitioning-q3-one-level-per-digit"></a>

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

<a id="20-subsets-combinations-and-partitioning-q4-take-again-or-move-on"></a>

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

5. Check if there exists a subsequence with sum K (Core)

Return `true` if some subsequence of `nums` has the sum `k`. All numbers are positive.

```text
[4, 3, 9, 2], k = 11 -> true   (9 + 2)
```

<a id="20-subsets-combinations-and-partitioning-q5-take-or-skip-stop-at-the-first-hit"></a>

#### 1. Take or skip, stop at the first hit **T(2^N), S(N)**

The `||` does the work: if the first branch returns `true`, the second one is never started. Stop a branch when the remaining sum is negative.

```javascript
// Approach: Take or skip, stop at the first hit
function hasSum(nums, k, i = 0) {
    if (k === 0) return true;
    if (i === nums.length || k < 0) return false;
    return hasSum(nums, k - nums[i], i + 1) || hasSum(nums, k, i + 1);
}

console.log(hasSum([4, 3, 9, 2], 11));  // true
console.log(hasSum([4, 3, 9, 2], 10));  // false

// Time Complexity: O(2^N) - two choices per item
// Space Complexity: O(N) - the call depth
```

```python
# Approach: Take or skip, stop at the first hit
def has_sum(nums, k, i=0):
    if k == 0:
        return True
    if i == len(nums) or k < 0:
        return False
    return has_sum(nums, k - nums[i], i + 1) or has_sum(nums, k, i + 1)

print(has_sum([4, 3, 9, 2], 11))  # True
print(has_sum([4, 3, 9, 2], 10))  # False

# Time Complexity: O(2^N) - two choices per item
# Space Complexity: O(N) - the call depth
```

> **Interactive animation:** `code 29-q1`

6. Combination Sum III (Pro)

Use `k` different digits from `1` to `9` with the sum `n`. Return all combinations.

```text
k = 3, n = 9 -> [1, 2, 6], [1, 3, 5], [2, 3, 4]
```

<a id="20-subsets-combinations-and-partitioning-q6-loop-over-the-next-digit"></a>

#### 1. Loop over the next digit **T(C(9, K) * K), S(K)**

The digits are the candidates, already sorted and different. There are two limits now: the number of digits and the sum. A branch is an answer only if both are used up at the same time.

```javascript
// Approach: Loop over the next digit
function combinationSum3(k, n) {
    const out = [], path = [];
    const go = (start, rest) => {
        if (path.length === k) {
            if (rest === 0) out.push([...path]);
            return;
        }
        for (let d = start; d <= 9 && d <= rest; d++) {
            path.push(d);
            go(d + 1, rest - d);
            path.pop();
        }
    };
    go(1, n);
    return out;
}

console.log(JSON.stringify(combinationSum3(3, 9)));  // [[1,2,6],[1,3,5],[2,3,4]]
console.log(JSON.stringify(combinationSum3(4, 1)));  // []

// Time Complexity: O(C(9, K) * K) - combinations of k digits
// Space Complexity: O(K) - the call depth
```

```python
# Approach: Loop over the next digit
def combination_sum3(k, n):
    out, path = [], []

    def go(start, rest):
        if len(path) == k:
            if rest == 0:
                out.append(path[:])
            return
        for d in range(start, 10):
            if d > rest:
                break
            path.append(d)
            go(d + 1, rest - d)
            path.pop()

    go(1, n)
    return out

print(combination_sum3(3, 9))  # [[1, 2, 6], [1, 3, 5], [2, 3, 4]]
print(combination_sum3(4, 1))  # []

# Time Complexity: O(C(9, K) * K) - combinations of k digits
# Space Complexity: O(K) - the call depth
```

> **Interactive animation:** `code 30-q5`

7. Subsets II (Core)

`nums` may contain duplicates. Return all **different** subsets.

```text
[1, 2, 2] -> [], [1], [1, 2], [1, 2, 2], [2], [2, 2]
```

<a id="20-subsets-combinations-and-partitioning-q7-every-node-is-an-answer"></a>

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

8. Palindrome partitioning (Pro)

Cut `s` into parts so that every part is a palindrome. Return all ways to do that.

```text
"aab" -> ["a","a","b"], ["aa","b"]
```

<a id="20-subsets-combinations-and-partitioning-q8-choose-the-next-cut"></a>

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

<a id="21-constraint-satisfaction-and-grid-search"></a>

## 21. Constraint Satisfaction and Grid Search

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

<a id="21-constraint-satisfaction-and-grid-search-q1-walk-with-marks"></a>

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

<a id="21-constraint-satisfaction-and-grid-search-q2-one-queen-per-row-sets-for-the-rest"></a>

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

<a id="21-constraint-satisfaction-and-grid-search-q3-try-digits-stop-at-the-first-solution"></a>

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

<a id="unit-12"></a>

## Unit 12 — Greedy Algorithms

Take the best choice now, and know why it can never hurt later.

---

<a id="22-intervals-scheduling"></a>

## 22. Intervals / Scheduling

### Theory

Intervals on a time line. Everything depends on the sorting key: by **start** to merge, by **end** to choose as many as possible.

1. **Choose as many as possible** without overlap: sort by end. The one that ends first leaves the most room.
2. **Merge or insert**: sort by start, and compare with the last interval of the answer.
3. **Two intervals overlap** if each one starts before the other one ends.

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
> Select: sort by end. Merge or insert: sort by start.

### Questions

1. N meetings in one room (Core)

There is one room. Return how many meetings can take place. A meeting must start **after** the last one has ended.

```text
start [1, 3, 0, 5, 8, 5], end [2, 4, 6, 7, 9, 9] -> 4
```

<a id="22-intervals-scheduling-q1-sort-by-end-time"></a>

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

<a id="22-intervals-scheduling-q2-before-overlapping-after"></a>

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

<a id="22-intervals-scheduling-q3-keep-as-many-as-possible"></a>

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

<a id="23-greedy-choice-and-feasibility"></a>

## 23. Greedy Choice and Feasibility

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

<a id="23-greedy-choice-and-feasibility-ranges-and-two-passes"></a>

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

<a id="23-greedy-choice-and-feasibility-q1-track-the-farthest-index"></a>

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

<a id="23-greedy-choice-and-feasibility-q2-range-of-open-brackets"></a>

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

<a id="23-greedy-choice-and-feasibility-q3-two-passes"></a>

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

<a id="unit-13"></a>

## Unit 13 — Graphs

Walk through networks and grids, order tasks, join groups, and find the shortest way.

---

<a id="24-graph-dfs-bfs-and-grid-traversal"></a>

## 24. Graph DFS / BFS and Grid Traversal

### Theory

A graph is a set of points and the connections between them. Roads, friendships, web links and dependencies are all graphs, and two simple walks explore them all.

- **BFS and DFS** `O(V + E)` <!-- good -->
- **Adjacency list** `O(V + E) memory` <!-- good -->
- **Adjacency matrix** `O(V^2) memory` <!-- bad -->

<a id="24-graph-dfs-bfs-and-grid-traversal-words-about-graphs"></a>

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

<a id="24-graph-dfs-bfs-and-grid-traversal-walking-on-a-grid"></a>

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

<a id="24-graph-dfs-bfs-and-grid-traversal-q1-repaint-and-spread"></a>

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

2. Number of provinces (Core)

`matrix[i][j]` is 1 if the cities `i` and `j` are connected directly. A province is a group of cities that are connected directly or over others. Return the number of provinces.

```text
1 1 0
1 1 0     -> 2
0 0 1
```

<a id="24-graph-dfs-bfs-and-grid-traversal-q2-dfs-on-the-matrix"></a>

#### 1. DFS on the matrix **T(V^2), S(V)**

Start a walk at every city that is not visited yet, and count the walks. The neighbours of a city are the ones in its row.

```javascript
// Approach: DFS on the matrix
function countProvinces(matrix) {
    const seen = new Set();
    const visit = (city) => {
        seen.add(city);
        for (let v = 0; v < matrix.length; v++) {
            if (matrix[city][v] === 1 && !seen.has(v)) visit(v);
        }
    };
    let count = 0;
    for (let city = 0; city < matrix.length; city++) {
        if (seen.has(city)) continue;
        count++;
        visit(city);
    }
    return count;
}

console.log(countProvinces([[1, 1, 0], [1, 1, 0], [0, 0, 1]]));  // 2

// Time Complexity: O(V^2) - every cell of the matrix is read once
// Space Complexity: O(V) - the marks and the call stack
```

```python
# Approach: DFS on the matrix
def count_provinces(matrix):
    seen = set()

    def visit(city):
        seen.add(city)
        for v in range(len(matrix)):
            if matrix[city][v] == 1 and v not in seen:
                visit(v)

    count = 0
    for city in range(len(matrix)):
        if city in seen:
            continue
        count += 1
        visit(city)
    return count

print(count_provinces([[1, 1, 0], [1, 1, 0], [0, 0, 1]]))  # 2

# Time Complexity: O(V^2) - every cell of the matrix is read once
# Space Complexity: O(V) - the marks and the call stack
```

> **Interactive animation:** `code 64-q1`

3. Number of islands (Core)

The grid has land (`1`) and water (`0`). An island is a group of land cells that touch horizontally or vertically. Return the number of islands.

```text
1 1 0 0
0 1 0 1     -> 3
1 0 0 1
```

<a id="24-graph-dfs-bfs-and-grid-traversal-q3-sink-every-island-you-find"></a>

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

4. Number of enclaves (Core)

Return the number of land cells from which you cannot leave the grid by walking over land.

```text
0 0 0 0
1 0 1 0     -> 3
0 1 1 0
0 0 0 0
```

<a id="24-graph-dfs-bfs-and-grid-traversal-q4-sink-everything-at-the-border"></a>

#### 1. Sink everything at the border **T(N * M), S(N * M)**

Turn the question around: land that **can** reach the border is connected with a land cell on the border. Sink all of it, starting at the border cells. The land that is left is enclosed, so count it.

```javascript
// Approach: Sink everything at the border
function numEnclaves(grid) {
    const n = grid.length, m = grid[0].length;
    const sink = (r, c) => {
        if (grid[r]?.[c] !== 1) return;
        grid[r][c] = 0;
        sink(r + 1, c);
        sink(r - 1, c);
        sink(r, c + 1);
        sink(r, c - 1);
    };
    for (let r = 0; r < n; r++) { sink(r, 0); sink(r, m - 1); }
    for (let c = 0; c < m; c++) { sink(0, c); sink(n - 1, c); }
    let count = 0;
    for (const row of grid) for (const x of row) count += x;
    return count;
}

console.log(numEnclaves([[0, 0, 0, 0], [1, 0, 1, 0], [0, 1, 1, 0], [0, 0, 0, 0]]));  // 3

// Time Complexity: O(N * M) - every cell is visited a constant number of times
// Space Complexity: O(N * M) - the call stack in the worst case
```

```python
# Approach: Sink everything at the border
def num_enclaves(grid):
    n, m = len(grid), len(grid[0])

    def sink(r, c):
        if not (0 <= r < n and 0 <= c < m) or grid[r][c] != 1:
            return
        grid[r][c] = 0
        sink(r + 1, c)
        sink(r - 1, c)
        sink(r, c + 1)
        sink(r, c - 1)

    for r in range(n):
        sink(r, 0)
        sink(r, m - 1)
    for c in range(m):
        sink(0, c)
        sink(n - 1, c)
    count = 0
    for row in grid:
        for x in row:
            count += x
    return count

print(num_enclaves([[0, 0, 0, 0], [1, 0, 1, 0], [0, 1, 1, 0], [0, 0, 0, 0]]))  # 3

# Time Complexity: O(N * M) - every cell is visited a constant number of times
# Space Complexity: O(N * M) - the call stack in the worst case
```

> **Interactive animation:** `code 64-q4`

5. Rotten Oranges (Core)

`2` is a rotten orange, `1` a fresh one, `0` an empty cell. Every minute, fresh oranges next to a rotten one become rotten. Return the minutes until no fresh orange is left, or `-1`.

```text
2 1 1
1 1 0     -> 4
0 1 1
```

<a id="24-graph-dfs-bfs-and-grid-traversal-q5-bfs-from-all-rotten-oranges"></a>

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

6. Surrounded Regions (Core)

Change every area of `O` that is completely surrounded by `X` into `X`. An area that touches the border stays.

```text
X X X X      X X X X
X O O X  ->  X X X X
X X O X      X X X X
X O X X      X O X X
```

<a id="24-graph-dfs-bfs-and-grid-traversal-q6-save-the-areas-at-the-border"></a>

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

<a id="25-graph-ordering-and-structural-properties"></a>

## 25. Graph Ordering and Structural Properties

### Theory

Cycles decide whether an order is possible. The test is different for undirected and directed graphs, and mixing them up is the most common mistake here.

1. **Undirected**: a visited neighbour that is not the node you came from closes a cycle.
2. **Directed**: a visited neighbour is only a cycle if it is still **on the current path**.
3. **Bipartite**: two colours are enough, and no edge has the same colour at both ends. This is true exactly when there is no cycle of odd length.
4. **Topological order**: every arrow points forward. It exists exactly when there is no directed cycle.
5. **Kahn's algorithm**: repeat "take a node without incoming arrows and remove it".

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
> Decide the direction of the edges carefully. "To take A you need B first" is the edge `B -> A`.

> **Warning**
>
> In a directed graph, one set of visited nodes is not enough. You need a second mark for "on the current path".

> **Key idea**
>
> Undirected: remember the parent. Directed: remember the path, or count incoming edges.

### Questions

1. Detect a cycle in an undirected graph (Core)

Return `true` if the undirected graph has a cycle.

```text
n = 4, edges 0-1, 1-2, 2-0, 2-3 -> true      0-1, 1-2, 2-3 -> false
```

<a id="25-graph-ordering-and-structural-properties-q1-dfs-with-the-parent"></a>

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

2. Bipartite graph (Core)

Return `true` if the nodes can be divided into two groups so that every edge goes from one group to the other.

```text
square 0-1-2-3-0 -> true      triangle 0-1-2-0 -> false
```

<a id="25-graph-ordering-and-structural-properties-q2-two-colours"></a>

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

3. Course Schedule I (Pro)

There are `n` courses. The pair `[a, b]` means: to take `a` you must finish `b` first. Return whether you can finish all courses.

```text
n = 2, [[1, 0]] -> true      [[1, 0], [0, 1]] -> false
```

<a id="25-graph-ordering-and-structural-properties-q3-kahn-and-count"></a>

#### 1. Kahn, and count **T(V + E), S(V + E)**

The edge is `b -> a`. Take courses without open requirements. If you can take all of them, there is no cycle.

```javascript
// Approach: Kahn, and count
function canFinish(n, pairs) {
    const graph = Array.from({ length: n }, () => []);
    const degree = Array(n).fill(0);
    for (const [a, b] of pairs) { graph[b].push(a); degree[a]++; }
    const queue = [];
    for (let v = 0; v < n; v++) if (degree[v] === 0) queue.push(v);
    for (const course of queue) {
        for (const v of graph[course]) {
            if (--degree[v] === 0) queue.push(v);
        }
    }
    return queue.length === n;
}

console.log(canFinish(4, [[1, 0], [2, 1], [3, 2]]));  // true
console.log(canFinish(2, [[1, 0], [0, 1]]));  // false

// Time Complexity: O(V + E) - every course and pair once
// Space Complexity: O(V + E) - the graph and the queue
```

```python
# Approach: Kahn, and count
def can_finish(n, pairs):
    graph = [[] for _ in range(n)]
    degree = [0] * n
    for a, b in pairs:
        graph[b].append(a)
        degree[a] += 1
    queue = [v for v in range(n) if degree[v] == 0]
    for course in queue:
        for v in graph[course]:
            degree[v] -= 1
            if degree[v] == 0:
                queue.append(v)
    return len(queue) == n

print(can_finish(4, [[1, 0], [2, 1], [3, 2]]))  # True
print(can_finish(2, [[1, 0], [0, 1]]))  # False

# Time Complexity: O(V + E) - every course and pair once
# Space Complexity: O(V + E) - the graph and the queue
```

> **Interactive animation:** `code 66-q2`

4. Course Schedule II (Pro)

Return an order in which all courses can be taken, or an empty list if it is impossible.

```text
n = 4, [[1,0],[2,0],[3,1],[3,2]] -> [0, 1, 2, 3]
```

<a id="25-graph-ordering-and-structural-properties-q4-the-queue-is-the-answer"></a>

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

5. Find eventual safe states (Pro)

A node is safe if every path from it ends in a node without outgoing edges. Return all safe nodes in sorted order.

```text
graph 0:[1,2], 1:[2,3], 2:[5], 3:[0], 4:[5], 5:[], 6:[] -> [2, 4, 5, 6]
```

<a id="25-graph-ordering-and-structural-properties-q5-unsafe-means-a-cycle-can-be-reached"></a>

#### 1. Unsafe means a cycle can be reached **T(V + E), S(V)**

A path never ends only if it runs into a cycle. So give each node a state: 0 is new, 1 is on the current path, 2 is finished. Nodes that lead to a cycle stay in state 1; finished nodes with state 2 are safe.

```javascript
// Approach: Unsafe means a cycle can be reached
function safeNodes(graph) {
    const state = Array(graph.length).fill(0);
    const isSafe = (node) => {
        if (state[node] !== 0) return state[node] === 2;
        state[node] = 1;
        for (const v of graph[node]) {
            if (!isSafe(v)) return false;
        }
        state[node] = 2;
        return true;
    };
    const out = [];
    for (let v = 0; v < graph.length; v++) if (isSafe(v)) out.push(v);
    return out;
}

console.log(safeNodes([[1, 2], [2, 3], [5], [0], [5], [], []]));  // [ 2, 4, 5, 6 ]

// Time Complexity: O(V + E) - every node and edge once
// Space Complexity: O(V) - the states and the call stack
```

```python
# Approach: Unsafe means a cycle can be reached
def safe_nodes(graph):
    state = [0] * len(graph)

    def is_safe(node):
        if state[node] != 0:
            return state[node] == 2
        state[node] = 1
        for v in graph[node]:
            if not is_safe(v):
                return False
        state[node] = 2
        return True

    out = []
    for v in range(len(graph)):
        if is_safe(v):
            out.append(v)
    return out

print(safe_nodes([[1, 2], [2, 3], [5], [0], [5], [], []]))  # [2, 4, 5, 6]

# Time Complexity: O(V + E) - every node and edge once
# Space Complexity: O(V) - the states and the call stack
```

> **Interactive animation:** `code 66-q1`

<a id="26-disjoint-set-union-and-mst"></a>

## 26. Disjoint Set Union and MST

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

<a id="26-disjoint-set-union-and-mst-how-a-disjoint-set-works"></a>

#### How a disjoint set works

1. **Parent**: every item points to a parent. An item that points to itself is the **leader** of its group.
2. **Find**: walk up to the leader. On the way back, let every visited item point directly to the leader (path compression).
3. **Union**: find both leaders. If they differ, hang the smaller group under the larger one.
4. **Cost**: with both tricks each operation is almost `O(1)`.

<a id="26-disjoint-set-union-and-mst-minimum-spanning-trees"></a>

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

1. Connected Components (Core)

Return the number of connected components in an undirected graph.

```text
n = 5, edges 0-1, 1-2, 3-4 -> 2
```

<a id="26-disjoint-set-union-and-mst-q1-one-walk-per-component"></a>

#### 1. One walk per component **T(V + E), S(V)**

One walk marks a whole component. So count how often you have to **start** a new walk.

```javascript
// Approach: One walk per component
function countComponents(n, edges) {
    const graph = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) { graph[a].push(b); graph[b].push(a); }
    const seen = new Set();
    let count = 0;
    for (let start = 0; start < n; start++) {
        if (seen.has(start)) continue;
        count++;
        const stack = [start];
        seen.add(start);
        while (stack.length) {
            const node = stack.pop();
            for (const v of graph[node]) {
                if (!seen.has(v)) { seen.add(v); stack.push(v); }
            }
        }
    }
    return count;
}

console.log(countComponents(5, [[0, 1], [1, 2], [3, 4]]));  // 2
console.log(countComponents(3, []));  // 3

// Time Complexity: O(V + E) - every node and edge is visited once
// Space Complexity: O(V) - the marks and the stack
```

```python
# Approach: One walk per component
def count_components(n, edges):
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    seen, count = set(), 0
    for start in range(n):
        if start in seen:
            continue
        count += 1
        stack = [start]
        seen.add(start)
        while stack:
            node = stack.pop()
            for v in graph[node]:
                if v not in seen:
                    seen.add(v)
                    stack.append(v)
    return count

print(count_components(5, [[0, 1], [1, 2], [3, 4]]))  # 2
print(count_components(3, []))  # 3

# Time Complexity: O(V + E) - every node and edge is visited once
# Space Complexity: O(V) - the marks and the stack
```

> **Interactive animation:** `code 63-q2`

2. Accounts merge (Core)

Each account is a name followed by emails. Two accounts belong to the same person if they share an email. Merge them, with the emails sorted.

```text
[John, a, b], [John, c], [John, b, d], [Mary, e] -> [John, a, b, d], [John, c], [Mary, e]
```

<a id="26-disjoint-set-union-and-mst-q2-join-accounts-over-shared-emails"></a>

#### 1. Join accounts over shared emails **T(L log L), S(L)**

Give each account an index. Remember which account had an email first. If the email appears again, join the two accounts. At the end put every email into the list of its leader. The name alone says nothing, because different people can have the same name.

```javascript
// Approach: Join accounts over shared emails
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

function accountsMerge(accounts) {
    const ds = new DisjointSet(accounts.length);
    const owner = new Map();
    accounts.forEach(([, ...emails], i) => {
        for (const email of emails) {
            if (owner.has(email)) ds.union(i, owner.get(email));
            else owner.set(email, i);
        }
    });
    const merged = new Map();
    for (const [email, i] of owner) {
        const leader = ds.find(i);
        if (!merged.has(leader)) merged.set(leader, []);
        merged.get(leader).push(email);
    }
    return [...merged].map(([i, emails]) => [accounts[i][0], ...emails.sort()]);
}

for (const row of accountsMerge([["John", "a", "b"], ["John", "c"], ["John", "b", "d"], ["Mary", "e"]])) console.log(row.join(" "));
// John a b d
// John c
// Mary e

// Time Complexity: O(L log L) - sorting the emails; l is the total number of emails
// Space Complexity: O(L) - the owner of each email
```

```python
# Approach: Join accounts over shared emails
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

def accounts_merge(accounts):
    ds = DisjointSet(len(accounts))
    owner = {}
    for i, account in enumerate(accounts):
        for email in account[1:]:
            if email in owner:
                ds.union(i, owner[email])
            else:
                owner[email] = i
    merged = {}
    for email, i in owner.items():
        leader = ds.find(i)
        merged.setdefault(leader, []).append(email)
    return [[accounts[i][0]] + sorted(emails) for i, emails in merged.items()]

for row in accounts_merge([["John", "a", "b"], ["John", "c"], ["John", "b", "d"], ["Mary", "e"]]):
    print(" ".join(row))
# John a b d
# John c
# Mary e



# Time Complexity: O(L log L) - sorting the emails; l is the total number of emails
# Space Complexity: O(L) - the owner of each email
```

> **Interactive animation:** `code 69-q2`

3. Most stones removed with same row or column (Pro)

A stone can be removed if another stone, still there, is in the same row or column. Return the largest number of stones that can be removed.

```text
(0,0), (0,1), (1,0), (1,2), (2,1), (2,2) -> 5      (0,0), (1,1) -> 0
```

<a id="26-disjoint-set-union-and-mst-q3-one-stone-stays-per-group"></a>

#### 1. One stone stays per group **T(N), S(N)**

Stones in the same row or column belong to one group. From each group you can remove all stones but one, if you start at the outside. So the answer is `stones - groups`. Connect **rows and columns**: each stone joins its row with its column, so no pairs of stones must be compared.

```javascript
// Approach: One stone stays per group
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

function removeStones(stones) {
    const rows = Math.max(...stones.map((s) => s[0])) + 1;
    const cols = Math.max(...stones.map((s) => s[1])) + 1;
    const ds = new DisjointSet(rows + cols);
    for (const [r, c] of stones) ds.union(r, rows + c);
    const groups = new Set();
    for (const [r] of stones) groups.add(ds.find(r));
    return stones.length - groups.size;
}

console.log(removeStones([[0, 0], [0, 1], [1, 0], [1, 2], [2, 1], [2, 2]]));  // 5
console.log(removeStones([[0, 0], [1, 1]]));  // 0

// Time Complexity: O(N) - almost constant time per stone
// Space Complexity: O(N) - the disjoint set
```

```python
# Approach: One stone stays per group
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

def remove_stones(stones):
    rows = max(s[0] for s in stones) + 1
    cols = max(s[1] for s in stones) + 1
    ds = DisjointSet(rows + cols)
    for r, c in stones:
        ds.union(r, rows + c)
    groups = set()
    for r, _ in stones:
        groups.add(ds.find(r))
    return len(stones) - len(groups)

print(remove_stones([[0, 0], [0, 1], [1, 0], [1, 2], [2, 1], [2, 2]]))  # 5
print(remove_stones([[0, 0], [1, 1]]))  # 0

# Time Complexity: O(N) - almost constant time per stone
# Space Complexity: O(N) - the disjoint set
```

> **Interactive animation:** `code 69-q5`

4. Making a large island (Pro)

You may change at most one `0` to `1` in the `n` by `n` grid. Return the size of the largest possible island.

```text
1 0
0 1     -> 3
```

<a id="26-disjoint-set-union-and-mst-q4-sizes-first-then-try-each-zero"></a>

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

<a id="27-shortest-path"></a>

## 27. Shortest Path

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

<a id="27-shortest-path-why-dijkstra-is-right"></a>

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

<a id="27-shortest-path-when-the-graph-is-hidden"></a>

#### When the graph is hidden

1. **Find the nodes and edges first.** Write one sentence: "There is an edge from a to b if ..."
2. **Fewest steps, every step costs the same**: BFS.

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

1. Dijkstra's algorithm (Core)

`graph[u]` lists pairs `[v, weight]`. Return the shortest distance from `start` to every node.

```text
0-1 (1), 0-2 (6), 1-2 (3), start 2 -> [4, 3, 0]
```

<a id="27-shortest-path-q1-heap-of-the-closest-nodes"></a>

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

2. Word ladder I (Pro)

Change `begin` into `end`, one letter at a time. Every word in between must be in the list. Return the number of words in the shortest chain, including both ends, or `0`.

```text
hit -> cog with [hot, dot, dog, lot, log, cog] -> 5   (hit hot dot dog cog)
```

<a id="27-shortest-path-q2-bfs-over-words"></a>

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

<a id="unit-14"></a>

## Unit 14 — Dynamic Programming

Recursion that never solves the same problem twice: lines, grids, items, sequences and ranges.

---

<a id="28-linear-grid-and-multi-state-dp"></a>

## 28. Linear, Grid and Multi-State DP

### Theory

Dynamic programming (DP) is recursion that never solves the same problem twice. If you can write the recursion, you already have most of the solution.

- **Plain recursion** `O(2^N)` <!-- bad -->
- **With memory** `states times choices` <!-- good -->
- **Table** `same time, no call stack` <!-- great -->

<a id="28-linear-grid-and-multi-state-dp-when-and-how"></a>

#### When and how

1. **When?** The question asks for the number of ways, the best value, or whether something is possible, **and** the same smaller problems return.
2. **State**: the smallest set of values that describes a subproblem, for example the index, or the index and the remaining sum.
3. **Transition**: how the answer of a state comes from smaller states. Usually "try all choices, take the best or add them".
4. **Base case**: the states with an obvious answer.
5. **Complexity** = number of states times the work per state.

<a id="28-linear-grid-and-multi-state-dp-the-four-steps"></a>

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

<a id="28-linear-grid-and-multi-state-dp-one-index"></a>

#### One index

1. **Arrive from behind**: `dp[i]` depends on `dp[i - 1]`, `dp[i - 2]`, and so on.
2. **Take or skip**: take the item and jump over its neighbour, or skip it.
3. **Only the last values matter**, so two variables can replace the whole table.
4. **Circle**: break it into two straight problems, one without the first item and one without the last.

<a id="28-linear-grid-and-multi-state-dp-grids"></a>

#### Grids

1. **Ways**: add the cells above and to the left.
2. **Cheapest path**: own value plus the smallest value of the possible predecessors.
3. **Variable end**: if the path may end anywhere in the last row, take the best of that row.

```text
number of ways, 3 x 3

1  1  1
1  2  3       2 = 1 + 1,  3 = 1 + 2,  6 = 3 + 3
1  3  6
```

```javascript
function waysTable(rows, cols) {
    const dp = Array.from({ length: rows }, () => Array(cols).fill(1));
    for (let r = 1; r < rows; r++) {
        for (let c = 1; c < cols; c++) dp[r][c] = dp[r - 1][c] + dp[r][c - 1];
    }
    return dp;
}

console.log(waysTable(3, 3));  // [ [ 1, 1, 1 ], [ 1, 2, 3 ], [ 1, 3, 6 ] ]
```

```python
def ways_table(rows, cols):
    dp = [[1] * cols for _ in range(rows)]
    for r in range(1, rows):
        for c in range(1, cols):
            dp[r][c] = dp[r - 1][c] + dp[r][c - 1]
    return dp

print(ways_table(3, 3))  # [[1, 1, 1], [1, 2, 3], [1, 3, 6]]
```

> **Interactive animation:** `code 74-c1`

<a id="28-linear-grid-and-multi-state-dp-stocks-two-states-per-day"></a>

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

1. Climbing stairs (Core)

You climb 1 or 2 steps at a time. Return the number of ways to reach step `n`.

```text
n = 3 -> 3   (1+1+1, 1+2, 2+1)
```

<a id="28-linear-grid-and-multi-state-dp-q1-recursion-with-memory"></a>

#### 1. Recursion with memory **T(N), S(N)**

You arrive at step `n` either from `n - 1` or from `n - 2`. So the ways add up. Without memory the same steps are calculated again and again.

```javascript
// Approach: Recursion with memory
function climb(n) {
    const memo = new Map();
    const ways = (i) => {
        if (i <= 1) return 1;
        if (!memo.has(i)) memo.set(i, ways(i - 1) + ways(i - 2));
        return memo.get(i);
    };
    return ways(n);
}

console.log(climb(5));  // 8
console.log(climb(3));  // 3

// Time Complexity: O(N) - one calculation per step
// Space Complexity: O(N) - the memory and the call stack
```

```python
# Approach: Recursion with memory
def climb(n):
    memo = {}

    def ways(i):
        if i <= 1:
            return 1
        if i not in memo:
            memo[i] = ways(i - 1) + ways(i - 2)
        return memo[i]

    return ways(n)

print(climb(5))  # 8
print(climb(3))  # 3

# Time Complexity: O(N) - one calculation per step
# Space Complexity: O(N) - the memory and the call stack
```

<a id="28-linear-grid-and-multi-state-dp-q1-two-variables"></a>

#### 2. Two variables **T(N), S(1)**

Each value needs only the two before it. Move this pair forward.

```javascript
// Approach: Two variables
function climb(n) {
    let before = 1, now = 1;
    for (let i = 2; i <= n; i++) {
        [before, now] = [now, before + now];
    }
    return now;
}

console.log(climb(5));  // 8
console.log(climb(3));  // 3

// Time Complexity: O(N) - one addition per step
// Space Complexity: O(1) - two numbers
```

```python
# Approach: Two variables
def climb(n):
    before = now = 1
    for _ in range(2, n + 1):
        before, now = now, before + now
    return now

print(climb(5))  # 8
print(climb(3))  # 3

# Time Complexity: O(N) - one addition per step
# Space Complexity: O(1) - two numbers
```

> **Interactive animation:** `code 72-q1`

2. Best time to buy and sell stock (Core)

Buy once and sell once later. Return the largest profit, or `0`.

```text
[10, 7, 5, 8, 11, 9] -> 6   (buy at 5, sell at 11)
```

<a id="28-linear-grid-and-multi-state-dp-q2-cheapest-price-so-far"></a>

#### 1. Cheapest price so far **T(N), S(1)**

If you sell today, the best day to buy was the cheapest day before. Keep this price and compare the profit of every day.

```javascript
// Approach: Cheapest price so far
function maxProfit(prices) {
    let cheapest = Infinity, best = 0;
    for (const p of prices) {
        cheapest = Math.min(cheapest, p);
        best = Math.max(best, p - cheapest);
    }
    return best;
}

console.log(maxProfit([10, 7, 5, 8, 11, 9]));  // 6
console.log(maxProfit([5, 4, 3]));  // 0

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - two numbers
```

```python
# Approach: Cheapest price so far
def max_profit(prices):
    cheapest, best = float("inf"), 0
    for p in prices:
        cheapest = min(cheapest, p)
        best = max(best, p - cheapest)
    return best

print(max_profit([10, 7, 5, 8, 11, 9]))  # 6
print(max_profit([5, 4, 3]))  # 0

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - two numbers
```

> **Interactive animation:** `code 75-q1`

3. House robber (Core)

The houses stand in a **circle**, so the first and the last one are neighbours. No two neighbours may be robbed. Return the largest amount.

```text
[2, 1, 4, 9] -> 10   (1 + 9)      [1, 5, 2, 1, 6] -> 11
```

<a id="28-linear-grid-and-multi-state-dp-q3-two-straight-streets"></a>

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

4. Maximum sum of non adjacent elements (Core)

Choose items so that no two are neighbours. Return the largest sum.

```text
[2, 1, 4, 9] -> 11   (2 + 9)
```

<a id="28-linear-grid-and-multi-state-dp-q4-take-or-skip-with-memory"></a>

#### 1. Take or skip with memory **T(N), S(N)**

For item `i` there are two choices. Take it: then `i - 1` is forbidden, so add the best for `i - 2`. Skip it: keep the best for `i - 1`.

```javascript
// Approach: Take or skip with memory
function maxNonAdjacent(nums) {
    const memo = new Map();
    const best = (i) => {
        if (i < 0) return 0;
        if (memo.has(i)) return memo.get(i);
        const take = nums[i] + best(i - 2);
        const skip = best(i - 1);
        memo.set(i, Math.max(take, skip));
        return memo.get(i);
    };
    return best(nums.length - 1);
}

console.log(maxNonAdjacent([2, 1, 4, 9]));  // 11
console.log(maxNonAdjacent([1, 2, 3, 1]));  // 4

// Time Complexity: O(N) - one calculation per index
// Space Complexity: O(N) - the memory and the call stack
```

```python
# Approach: Take or skip with memory
def max_non_adjacent(nums):
    memo = {}

    def best(i):
        if i < 0:
            return 0
        if i in memo:
            return memo[i]
        take = nums[i] + best(i - 2)
        skip = best(i - 1)
        memo[i] = max(take, skip)
        return memo[i]

    return best(len(nums) - 1)

print(max_non_adjacent([2, 1, 4, 9]))  # 11
print(max_non_adjacent([1, 2, 3, 1]))  # 4

# Time Complexity: O(N) - one calculation per index
# Space Complexity: O(N) - the memory and the call stack
```

<a id="28-linear-grid-and-multi-state-dp-q4-two-variables"></a>

#### 2. Two variables **T(N), S(1)**

`two` is the best up to the item before the last, `one` the best up to the last item.

```javascript
// Approach: Two variables
function maxNonAdjacent(nums) {
    let two = 0, one = 0;
    for (const x of nums) {
        [two, one] = [one, Math.max(one, two + x)];
    }
    return one;
}

console.log(maxNonAdjacent([2, 1, 4, 9]));  // 11
console.log(maxNonAdjacent([1, 2, 3, 1]));  // 4

// Time Complexity: O(N) - one step per item
// Space Complexity: O(1) - two numbers
```

```python
# Approach: Two variables
def max_non_adjacent(nums):
    two = one = 0
    for x in nums:
        two, one = one, max(one, two + x)
    return one

print(max_non_adjacent([2, 1, 4, 9]))  # 11
print(max_non_adjacent([1, 2, 3, 1]))  # 4

# Time Complexity: O(N) - one step per item
# Space Complexity: O(1) - two numbers
```

> **Interactive animation:** `code 72-q4`

5. Best time to buy and sell stock II (Core)

You may trade as often as you like, but own at most one share at a time.

```text
[9, 2, 6, 4, 7, 3] -> 7   (2 -> 6, 4 -> 7)
```

<a id="28-linear-grid-and-multi-state-dp-q5-two-states"></a>

#### 1. Two states **T(N), S(1)**

Update both states for each day. Both new values use the values of the day before, so change them together.

```javascript
// Approach: Two states
function maxProfitMany(prices) {
    let free = 0, hold = -Infinity;
    for (const p of prices) {
        [free, hold] = [Math.max(free, hold + p), Math.max(hold, free - p)];
    }
    return free;
}

console.log(maxProfitMany([9, 2, 6, 4, 7, 3]));  // 7
console.log(maxProfitMany([5, 4, 3]));  // 0

// Time Complexity: O(N) - one step per day
// Space Complexity: O(1) - two numbers
```

```python
# Approach: Two states
def max_profit_many(prices):
    free, hold = 0, float("-inf")
    for p in prices:
        free, hold = max(free, hold + p), max(hold, free - p)
    return free

print(max_profit_many([9, 2, 6, 4, 7, 3]))  # 7
print(max_profit_many([5, 4, 3]))  # 0

# Time Complexity: O(N) - one step per day
# Space Complexity: O(1) - two numbers
```

<a id="28-linear-grid-and-multi-state-dp-q5-add-every-rise"></a>

#### 2. Add every rise **T(N), S(1)**

A long rise is the sum of its daily rises. So add every positive difference between two days. This is greedy, and it works only because the number of trades is not limited.

```javascript
// Approach: Add every rise
function maxProfitMany(prices) {
    let profit = 0;
    for (let i = 1; i < prices.length; i++) {
        if (prices[i] > prices[i - 1]) profit += prices[i] - prices[i - 1];
    }
    return profit;
}

console.log(maxProfitMany([9, 2, 6, 4, 7, 3]));  // 7
console.log(maxProfitMany([5, 4, 3]));  // 0

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - one number
```

```python
# Approach: Add every rise
def max_profit_many(prices):
    profit = 0
    for i in range(1, len(prices)):
        if prices[i] > prices[i - 1]:
            profit += prices[i] - prices[i - 1]
    return profit

print(max_profit_many([9, 2, 6, 4, 7, 3]))  # 7
print(max_profit_many([5, 4, 3]))  # 0

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - one number
```

> **Interactive animation:** `code 75-q2`

6. Best time to buy and sell stock III (Pro)

You may make at most **two** trades.

```text
[4, 2, 7, 1, 11, 5] -> 15   (2 -> 7, 1 -> 11)
```

<a id="28-linear-grid-and-multi-state-dp-q6-four-states"></a>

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

7. Minimum coins (Core)

There is an unlimited number of each coin. Return the fewest coins that make `amount`, or `-1`.

```text
coins [1, 2, 5], amount 11 -> 3   (5 + 5 + 1)
```

<a id="28-linear-grid-and-multi-state-dp-q7-fewest-coins-for-every-amount"></a>

#### 1. Fewest coins for every amount **T(N * A), S(A)**

To make `a`, the last coin is one of the given ones. So `need[a] = 1 + min(need[a - coin])`. Going forwards allows using a coin again. Always taking the largest coin is wrong: with `[1, 3, 4]` and 6 it gives 3 coins instead of 2.

```javascript
// Approach: Fewest coins for every amount
function minCoins(coins, amount) {
    const need = Array(amount + 1).fill(Infinity);
    need[0] = 0;
    for (const coin of coins) {
        for (let a = coin; a <= amount; a++) {
            need[a] = Math.min(need[a], need[a - coin] + 1);
        }
    }
    return need[amount] === Infinity ? -1 : need[amount];
}

console.log(minCoins([1, 2, 5], 11));  // 3
console.log(minCoins([1, 3, 4], 6));  // 2
console.log(minCoins([2], 3));  // -1

// Time Complexity: O(N * A) - every coin for every amount
// Space Complexity: O(A) - one row
```

```python
# Approach: Fewest coins for every amount
def min_coins(coins, amount):
    need = [float("inf")] * (amount + 1)
    need[0] = 0
    for coin in coins:
        for a in range(coin, amount + 1):
            need[a] = min(need[a], need[a - coin] + 1)
    return -1 if need[amount] == float("inf") else need[amount]

print(min_coins([1, 2, 5], 11))  # 3
print(min_coins([1, 3, 4], 6))  # 2
print(min_coins([2], 3))  # -1

# Time Complexity: O(N * A) - every coin for every amount
# Space Complexity: O(A) - one row
```

> **Interactive animation:** `code 76-q7`

8. Grid unique paths (Core)

A robot starts in the top left corner and moves only right or down. Return the number of paths to the bottom right corner of an `m` by `n` grid.

```text
m = 3, n = 3 -> 6      m = 3, n = 7 -> 28
```

<a id="28-linear-grid-and-multi-state-dp-q8-one-row-of-the-table"></a>

#### 1. One row of the table **T(M * N), S(N)**

Each cell gets the ways from above plus the ways from the left. In the first row and column there is only one way.

```javascript
// Approach: One row of the table
function uniquePaths(m, n) {
    const row = Array(n).fill(1);
    for (let r = 1; r < m; r++) {
        for (let c = 1; c < n; c++) row[c] += row[c - 1];
    }
    return row[n - 1];
}

console.log(uniquePaths(3, 3));  // 6
console.log(uniquePaths(3, 7));  // 28

// Time Complexity: O(M * N) - one addition per cell
// Space Complexity: O(N) - one row
```

```python
# Approach: One row of the table
def unique_paths(m, n):
    row = [1] * n
    for _ in range(1, m):
        for c in range(1, n):
            row[c] += row[c - 1]
    return row[-1]

print(unique_paths(3, 3))  # 6
print(unique_paths(3, 7))  # 28

# Time Complexity: O(M * N) - one addition per cell
# Space Complexity: O(N) - one row
```

<a id="28-linear-grid-and-multi-state-dp-q8-combinations"></a>

#### 2. Combinations **T(min(M, N)), S(1)**

Every path has `m + n - 2` moves, and `m - 1` of them go down. So the answer is the number of ways to choose these moves.

```javascript
// Approach: Combinations
function uniquePaths(m, n) {
    const total = m + n - 2;
    const pick = Math.min(m, n) - 1;
    let ways = 1;
    for (let i = 1; i <= pick; i++) {
        ways = (ways * (total - pick + i)) / i;
    }
    return ways;
}

console.log(uniquePaths(3, 3));  // 6
console.log(uniquePaths(3, 7));  // 28

// Time Complexity: O(min(M, N)) - one multiplication per step
// Space Complexity: O(1) - one number
```

```python
# Approach: Combinations
def unique_paths(m, n):
    total = m + n - 2
    pick = min(m, n) - 1
    ways = 1
    for i in range(1, pick + 1):
        ways = ways * (total - pick + i) // i
    return ways

print(unique_paths(3, 3))  # 6
print(unique_paths(3, 7))  # 28

# Time Complexity: O(min(M, N)) - one multiplication per step
# Space Complexity: O(1) - one number
```

> **Interactive animation:** `code 74-q1`

9. Minimum Falling Path Sum (Core)

Start at any cell in the first row and go down. Each step goes to the cell below, or diagonally below to the left or right. Return the smallest sum.

```text
2 1 3
6 5 4     -> 13   (1 + 5 + 7 or 1 + 4 + 8)
7 8 9
```

<a id="28-linear-grid-and-multi-state-dp-q9-best-of-the-three-cells-above"></a>

#### 1. Best of the three cells above **T(N * M), S(M)**

The cheapest way to a cell comes from one of up to three cells above it. The path may end anywhere, so take the smallest value of the last row.

```javascript
// Approach: Best of the three cells above
function minFallingPath(matrix) {
    let row = matrix[0];
    for (let r = 1; r < matrix.length; r++) {
        const next = [];
        for (let c = 0; c < row.length; c++) {
            const above = Math.min(row[c], row[c - 1] ?? Infinity, row[c + 1] ?? Infinity);
            next.push(matrix[r][c] + above);
        }
        row = next;
    }
    return Math.min(...row);
}

console.log(minFallingPath([[2, 1, 3], [6, 5, 4], [7, 8, 9]]));  // 13

// Time Complexity: O(N * M) - three options per cell
// Space Complexity: O(M) - one row
```

```python
# Approach: Best of the three cells above
def min_falling_path(matrix):
    row = matrix[0]
    for r in range(1, len(matrix)):
        following = []
        for c in range(len(row)):
            above = row[c]
            if c > 0:
                above = min(above, row[c - 1])
            if c + 1 < len(row):
                above = min(above, row[c + 1])
            following.append(matrix[r][c] + above)
        row = following
    return min(row)

print(min_falling_path([[2, 1, 3], [6, 5, 4], [7, 8, 9]]))  # 13

# Time Complexity: O(N * M) - three options per cell
# Space Complexity: O(M) - one row
```

> **Interactive animation:** `code 74-q3`

10. Triangle (Core)

From the top of the triangle go down to one of the two neighbours below. Return the smallest path sum.

```text
   2
  3 4
 6 5 7      -> 11   (2 + 3 + 5 + 1)
4 1 8 3
```

<a id="28-linear-grid-and-multi-state-dp-q10-work-from-the-bottom-to-the-top"></a>

#### 1. Work from the bottom to the top **T(N^2), S(N)**

From above, the path could end at many places. From below there is only one end: the top. Each number adds the smaller of its two neighbours below. The last value left is the answer, and no border needs a special case.

```javascript
// Approach: Work from the bottom to the top
function minTriangle(triangle) {
    const row = [...triangle[triangle.length - 1]];
    for (let r = triangle.length - 2; r >= 0; r--) {
        for (let c = 0; c <= r; c++) {
            row[c] = triangle[r][c] + Math.min(row[c], row[c + 1]);
        }
    }
    return row[0];
}

console.log(minTriangle([[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]));  // 11

// Time Complexity: O(N^2) - one step per number
// Space Complexity: O(N) - one row
```

```python
# Approach: Work from the bottom to the top
def min_triangle(triangle):
    row = triangle[-1][:]
    for r in range(len(triangle) - 2, -1, -1):
        for c in range(r + 1):
            row[c] = triangle[r][c] + min(row[c], row[c + 1])
    return row[0]

print(min_triangle([[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]))  # 11

# Time Complexity: O(N^2) - one step per number
# Space Complexity: O(N) - one row
```

> **Interactive animation:** `code 74-q4`

<a id="29-knapsack-subset-dp"></a>

## 29. Knapsack / Subset DP

### Theory

The knapsack family. All problems here ask: which items do I take so that a sum is reached? The state is the index and the remaining sum.

1. **Take or skip**: `f(i, rest) = f(i - 1, rest)` combined with `f(i - 1, rest - item)`.
2. **Combine** with OR (possible?), plus (how many ways?), or max and min (best value?).
3. **Each item once** (0/1): with one row, go through the sums from **right to left**.
4. **Items without limit**: go from **left to right**, so that an item can be used again.
5. **Translate the story**: partition, difference and target sum all become "subset with sum X".

<a id="29-knapsack-subset-dp-the-translation"></a>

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

1. Subset sum equals to target (Core)

Return `true` if some subset of `nums` has the sum `target`. All numbers are positive.

```text
[1, 2, 7, 3], target 6 -> true   (1 + 2 + 3)
```

<a id="29-knapsack-subset-dp-q1-recursion-with-memory"></a>

#### 1. Recursion with memory **T(N * K), S(N * K)**

`f(i, rest)` asks whether the first `i + 1` items can make `rest`. Try without the item, then with it.

```javascript
// Approach: Recursion with memory
function subsetSum(nums, target) {
    const memo = new Map();
    const f = (i, rest) => {
        if (rest === 0) return true;
        if (i < 0 || rest < 0) return false;
        const key = `${i},${rest}`;
        if (!memo.has(key)) memo.set(key, f(i - 1, rest) || f(i - 1, rest - nums[i]));
        return memo.get(key);
    };
    return f(nums.length - 1, target);
}

console.log(subsetSum([1, 2, 7, 3], 6));  // true
console.log(subsetSum([2, 3, 5], 6));  // false

// Time Complexity: O(N * K) - n indexes times k sums
// Space Complexity: O(N * K) - the memory and the call stack
```

```python
# Approach: Recursion with memory
def subset_sum(nums, target):
    memo = {}

    def f(i, rest):
        if rest == 0:
            return True
        if i < 0 or rest < 0:
            return False
        key = (i, rest)
        if key not in memo:
            memo[key] = f(i - 1, rest) or f(i - 1, rest - nums[i])
        return memo[key]

    return f(len(nums) - 1, target)

print(subset_sum([1, 2, 7, 3], 6))  # True
print(subset_sum([2, 3, 5], 6))  # False

# Time Complexity: O(N * K) - n indexes times k sums
# Space Complexity: O(N * K) - the memory and the call stack
```

<a id="29-knapsack-subset-dp-q1-one-row-from-right-to-left"></a>

#### 2. One row, from right to left **T(N * K), S(K)**

`can[s]` says whether `s` is possible with the items so far. Go backwards, so that `can[s - x]` still belongs to the row without the current item.

```javascript
// Approach: One row, from right to left
function subsetSum(nums, target) {
    const can = Array(target + 1).fill(false);
    can[0] = true;
    for (const x of nums) {
        for (let s = target; s >= x; s--) {
            can[s] = can[s] || can[s - x];
        }
    }
    return can[target];
}

console.log(subsetSum([1, 2, 7, 3], 6));  // true
console.log(subsetSum([2, 3, 5], 6));  // false

// Time Complexity: O(N * K) - one step per item and sum
// Space Complexity: O(K) - one row
```

```python
# Approach: One row, from right to left
def subset_sum(nums, target):
    can = [False] * (target + 1)
    can[0] = True
    for x in nums:
        for s in range(target, x - 1, -1):
            can[s] = can[s] or can[s - x]
    return can[target]

print(subset_sum([1, 2, 7, 3], 6))  # True
print(subset_sum([2, 3, 5], 6))  # False

# Time Complexity: O(N * K) - one step per item and sum
# Space Complexity: O(K) - one row
```

> **Interactive animation:** `code 76-q1`

2. Partition equal subset sum (Core)

Return `true` if `nums` can be divided into two parts with the same sum.

```text
[1, 5, 11, 5] -> true   (11 and 1 + 5 + 5)      [1, 2, 3, 5] -> false
```

<a id="29-knapsack-subset-dp-q2-subset-with-half-the-sum"></a>

#### 1. Subset with half the sum **T(N * S), S(S)**

If one part has half of the total, the rest has the other half. So an odd total is impossible, and otherwise this is the subset problem with the target `total / 2`.

```javascript
// Approach: Subset with half the sum
function canPartition(nums) {
    const total = nums.reduce((a, b) => a + b, 0);
    if (total % 2 === 1) return false;
    const half = total / 2;
    const can = Array(half + 1).fill(false);
    can[0] = true;
    for (const x of nums) {
        for (let s = half; s >= x; s--) can[s] = can[s] || can[s - x];
    }
    return can[half];
}

console.log(canPartition([1, 5, 11, 5]));  // true
console.log(canPartition([1, 2, 3, 5]));  // false

// Time Complexity: O(N * S) - s is half of the total
// Space Complexity: O(S) - one row
```

```python
# Approach: Subset with half the sum
def can_partition(nums):
    total = sum(nums)
    if total % 2 == 1:
        return False
    half = total // 2
    can = [False] * (half + 1)
    can[0] = True
    for x in nums:
        for s in range(half, x - 1, -1):
            can[s] = can[s] or can[s - x]
    return can[half]

print(can_partition([1, 5, 11, 5]))  # True
print(can_partition([1, 2, 3, 5]))  # False

# Time Complexity: O(N * S) - s is half of the total
# Space Complexity: O(S) - one row
```

> **Interactive animation:** `code 76-q2`

3. Target sum (Core)

Put `+` or `-` in front of every number. Return the number of ways to get `target`.

```text
[1, 2, 7, 1, 5], target 4 -> 2
```

<a id="29-knapsack-subset-dp-q3-try-both-signs-with-memory"></a>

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

<a id="29-knapsack-subset-dp-q3-translate-into-a-subset-sum"></a>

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

<a id="30-lis-sequence-and-string-dp"></a>

## 30. LIS, Sequence and String DP

### Theory

Two strings, two indexes. The table has one row for each letter of the first string and one column for each letter of the second, and each cell compares the last two letters.

1. **State**: `dp[i][j]` = answer for the first `i` letters of `a` and the first `j` letters of `b`.
2. **Letters are equal**: use the diagonal cell `dp[i - 1][j - 1]`.
3. **Letters are different**: drop one letter, from the cell above or from the left.
4. **Row 0 and column 0** stand for an empty string. They hold the base cases.
5. **One string only?** Compare it with its own reverse, or use a start and an end as the state.

<a id="30-lis-sequence-and-string-dp-growing-subsequences"></a>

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

1. Longest Increasing Subsequence (Core)

Return the length of the longest strictly increasing subsequence.

```text
[10, 9, 2, 5, 3, 7, 101, 18] -> 4   (2, 3, 7, 18)
```

<a id="30-lis-sequence-and-string-dp-q1-compare-with-all-earlier-items"></a>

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

<a id="30-lis-sequence-and-string-dp-q1-smallest-last-value-and-binary-search"></a>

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

2. Longest common subsequence (Core)

Return the length of the longest sequence of letters that appears in both strings in the same order.

```text
"abcde", "ace" -> 3
```

<a id="30-lis-sequence-and-string-dp-q2-recursion-with-memory"></a>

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

<a id="30-lis-sequence-and-string-dp-q2-table-with-two-rows"></a>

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

3. Edit distance (Pro)

Change `a` into `b`. In one step insert, delete or replace a letter. Return the fewest steps.

```text
"horse", "ros" -> 3   (horse -> rorse -> rose -> ros)
```

<a id="30-lis-sequence-and-string-dp-q3-three-operations-three-neighbours"></a>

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

4. Distinct subsequences (Pro)

Return how many times `t` appears as a subsequence of `s`.

```text
s = "babgbag", t = "bag" -> 5
```

<a id="30-lis-sequence-and-string-dp-q4-use-the-letter-or-skip-it"></a>

#### 1. Use the letter or skip it **T(N * M), S(M)**

`ways[j]` is the number of ways to build the first `j` letters of `t`. If the new letter of `s` equals `t[j - 1]`, every way to build `j - 1` letters gives one more way. Skipping the letter keeps the old count. Go backwards, so that a letter of `s` is used once.

```javascript
// Approach: Use the letter or skip it
function countDistinct(s, t) {
    const ways = Array(t.length + 1).fill(0);
    ways[0] = 1;
    for (const ch of s) {
        for (let j = t.length; j >= 1; j--) {
            if (t[j - 1] === ch) ways[j] += ways[j - 1];
        }
    }
    return ways[t.length];
}

console.log(countDistinct("babgbag", "bag"));  // 5
console.log(countDistinct("rabbbit", "rabbit"));  // 3

// Time Complexity: O(N * M) - one step per cell
// Space Complexity: O(M) - one row
```

```python
# Approach: Use the letter or skip it
def count_distinct(s, t):
    ways = [0] * (len(t) + 1)
    ways[0] = 1
    for ch in s:
        for j in range(len(t), 0, -1):
            if t[j - 1] == ch:
                ways[j] += ways[j - 1]
    return ways[-1]

print(count_distinct("babgbag", "bag"))  # 5
print(count_distinct("rabbbit", "rabbit"))  # 3

# Time Complexity: O(N * M) - one step per cell
# Space Complexity: O(M) - one row
```

> **Interactive animation:** `code 78-q7`

5. Wildcard matching (Pro)

In `pattern`, `?` stands for exactly one letter and `*` for any number of letters, also none. Return whether it matches the whole string.

```text
"xaylmz", "x?y*z" -> true      "abc", "a?" -> false
```

<a id="30-lis-sequence-and-string-dp-q5-a-star-has-two-options"></a>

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

<a id="31-interval-partition-dp"></a>

## 31. Interval / Partition DP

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

1. Palindrome partitioning II (Pro)

Return the fewest cuts that divide `s` into palindromes.

```text
"aab" -> 1   (aa | b)      "abcbd" -> 2
```

<a id="31-interval-partition-dp-q1-fewest-parts-from-each-position"></a>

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

2. Burst balloons (Pro)

Bursting balloon `i` brings `left * nums[i] * right` coins, where left and right are its neighbours at that moment (or 1). Return the most coins.

```text
[3, 1, 5, 8] -> 167
```

<a id="31-interval-partition-dp-q2-which-balloon-bursts-last"></a>

#### 1. Which balloon bursts last? **T(N^3), S(N^2)**

If you choose the first balloon to burst, the two sides become neighbours and depend on each other. Choose the **last** one in a range instead. Until then it separates the two sides, and when it bursts, its neighbours are the balloons just outside the range. Put a `1` at both ends.

```javascript
// Approach: Which balloon bursts last?
function maxCoins(nums) {
    const a = [1, ...nums, 1];
    const n = a.length;
    const dp = Array.from({ length: n }, () => Array(n).fill(0));
    for (let i = n - 2; i >= 1; i--) {
        for (let j = i; j <= n - 2; j++) {
            for (let last = i; last <= j; last++) {
                const coins = a[i - 1] * a[last] * a[j + 1];
                dp[i][j] = Math.max(dp[i][j], dp[i][last - 1] + coins + dp[last + 1][j]);
            }
        }
    }
    return dp[1][n - 2];
}

console.log(maxCoins([3, 1, 5, 8]));  // 167
console.log(maxCoins([1, 5]));  // 10

// Time Complexity: O(N^3) - n^2 ranges with up to n choices
// Space Complexity: O(N^2) - the table
```

```python
# Approach: Which balloon bursts last?
def max_coins(nums):
    a = [1] + nums + [1]
    n = len(a)
    dp = [[0] * n for _ in range(n)]
    for i in range(n - 2, 0, -1):
        for j in range(i, n - 1):
            for last in range(i, j + 1):
                coins = a[i - 1] * a[last] * a[j + 1]
                dp[i][j] = max(dp[i][j], dp[i][last - 1] + coins + dp[last + 1][j])
    return dp[1][n - 2]

print(max_coins([3, 1, 5, 8]))  # 167
print(max_coins([1, 5]))  # 10

# Time Complexity: O(N^3) - n^2 ranges with up to n choices
# Space Complexity: O(N^2) - the table
```

> **Interactive animation:** `code 79-q2`

<a id="unit-15"></a>

## Unit 15 — Tries

A tree of letters or bits, where every search costs only the length of the word.

---

<a id="32-prefix-matching-and-bitwise-trie"></a>

## 32. Prefix Matching and Bitwise Trie

### Theory

A trie (say "try") is a tree of letters. Words with the same beginning share the same path, so every search costs only the length of the word, no matter how many words there are.

- **Insert and search** `O(length)` <!-- great -->
- **Prefix search** `O(length)` <!-- great -->
- **Memory** `O(total letters)` <!-- ok -->

<a id="32-prefix-matching-and-bitwise-trie-numbers-in-a-trie"></a>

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

<a id="32-prefix-matching-and-bitwise-trie-how-a-node-looks"></a>

#### How a node looks

1. A map (or an array of 26 places) from letter to child.
2. A flag `end`: a word ends here. Without it you could not tell the word `app` from the beginning of `apple`.
3. Optional counters: how many words pass through, and how many end here.

<a id="32-prefix-matching-and-bitwise-trie-words-with-all-prefixes"></a>

#### Words with all prefixes

1. **All prefixes exist**: on the way down, every node must be the end of a word.

> **Analogy** 🌲
>
> **Picture it — a phone menu**
>
> "Press 2 for ..., then press 3 for ..." All callers who begin with 2 share the first menu. You never hear the options of the other branches.

> **Tip**
>
> Every trie operation is the same walk from the root. Only what happens at a missing child and at the end is different.

> **Warning**
>
> Reaching the last letter is not enough for `search`. Check the `end` flag, or you accept prefixes as words.

> **Key idea**
>
> One node per letter, shared beginnings, a flag for the end.

### Questions

1. Trie Implementation and Operations (Core)

Build a trie with `insert(word)`, `search(word)` and `startsWith(prefix)`.

```text
insert "apple": search "app" -> false, startsWith "app" -> true, insert "app": search "app" -> true
```

<a id="32-prefix-matching-and-bitwise-trie-q1-children-in-a-map"></a>

#### 1. Children in a map **T(L), S(L)**

`insert` creates missing children on the way and marks the end. `search` and `startsWith` share a helper that walks down and returns the last node, or nothing.

```javascript
// Approach: Children in a map
class TrieNode {
    constructor() { this.children = new Map(); this.end = false; }
}

class Trie {
    constructor() { this.root = new TrieNode(); }
    insert(word) {
        let node = this.root;
        for (const ch of word) {
            if (!node.children.has(ch)) node.children.set(ch, new TrieNode());
            node = node.children.get(ch);
        }
        node.end = true;
    }
    walk(text) {
        let node = this.root;
        for (const ch of text) {
            node = node.children.get(ch);
            if (!node) return null;
        }
        return node;
    }
    search(word) { return this.walk(word)?.end === true; }
    startsWith(prefix) { return this.walk(prefix) !== null; }
}

const trie = new Trie();
trie.insert("apple");
const first = trie.search("app");
const prefix = trie.startsWith("app");
trie.insert("app");
console.log([first, prefix, trie.search("app"), trie.startsWith("b")]);  // [ false, true, true, false ]

// Time Complexity: O(L) - per operation, l is the word length
// Space Complexity: O(L) - per inserted word
```

```python
# Approach: Children in a map
class TrieNode:
    def __init__(self):
        self.children = {}
        self.end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.end = True

    def walk(self, text):
        node = self.root
        for ch in text:
            node = node.children.get(ch)
            if not node:
                return None
        return node

    def search(self, word):
        node = self.walk(word)
        return node is not None and node.end

    def starts_with(self, prefix):
        return self.walk(prefix) is not None

trie = Trie()
trie.insert("apple")
first = trie.search("app")
prefix = trie.starts_with("app")
trie.insert("app")
print([first, prefix, trie.search("app"), trie.starts_with("b")])  # [False, True, True, False]

# Time Complexity: O(L) - per operation, l is the word length
# Space Complexity: O(L) - per inserted word
```

> **Interactive animation:** `code 80-q1`

2. Trie Implementation and Advanced Operations (Core)

Words may be inserted several times. Build `insert`, `countWordsEqualTo(word)`, `countWordsStartingWith(prefix)` and `erase(word)`. A word that is erased always exists.

```text
insert apple, apple, app: equal apple -> 2, prefix app -> 3, erase apple: prefix app -> 2
```

<a id="32-prefix-matching-and-bitwise-trie-q2-two-counters-per-node"></a>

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

3. Longest Word with All Prefixes (Core)

Return the longest word whose prefixes are all in the list too. On a tie return the alphabetically smallest, and return `"None"` if there is none.

```text
[n, ni, nin, ninj, ninja, ninga] -> ninja
```

<a id="32-prefix-matching-and-bitwise-trie-q3-trie-every-node-must-be-an-end"></a>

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

<a id="unit-16"></a>

## Unit 16 — Bit Manipulation

Let equal things cancel, and look at the bits that remain.

---

<a id="33-bitwise-xor-and-bitmask-enumeration"></a>

## 33. Bitwise XOR and Bitmask Enumeration

### Theory

Computers store numbers as bits. If you work on the bits directly, many questions about parity, powers of two and pairs take only one step.

<a id="33-bitwise-xor-and-bitmask-enumeration-bits-and-tricks"></a>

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

<a id="33-bitwise-xor-and-bitmask-enumeration-cancel-or-count"></a>

#### Cancel or count

1. **Difference of two numbers** in bits: `a ^ b` has a 1 exactly where they differ.
2. **Everything twice, one single**: XOR of all items.
3. **Everything three times**: count each bit modulo 3.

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

> **Tip**
>
> The words "every element appears twice" almost always mean XOR.

> **Warning**
>
> Comparison operators bind stronger than bit operators in JavaScript: write `(n & 1) === 0` with brackets. Bit operations there also work on 32 bits only.

> **Key idea**
>
> AND tests, OR sets, XOR flips and cancels.

### Questions

1. Minimum Bit Flips to Convert Number (Basic)

Return how many bits of `start` must be flipped to get `goal`.

```text
10 (1010) -> 7 (0111): 3 flips
```

<a id="33-bitwise-xor-and-bitmask-enumeration-q1-count-the-different-bits"></a>

#### 1. Count the different bits **T(log N), S(1)**

`start ^ goal` has a 1 at every position where the numbers differ. The answer is the number of its set bits.

```javascript
// Approach: Count the different bits
function minFlips(start, goal) {
    let diff = start ^ goal, count = 0;
    while (diff > 0) {
        diff &= diff - 1;
        count++;
    }
    return count;
}

console.log(minFlips(10, 7));  // 3
console.log(minFlips(3, 3));  // 0

// Time Complexity: O(log N) - one step per set bit of the difference
// Space Complexity: O(1) - one counter
```

```python
# Approach: Count the different bits
def min_flips(start, goal):
    diff, count = start ^ goal, 0
    while diff > 0:
        diff &= diff - 1
        count += 1
    return count

print(min_flips(10, 7))  # 3
print(min_flips(3, 3))  # 0

# Time Complexity: O(log N) - one step per set bit of the difference
# Space Complexity: O(1) - one counter
```

> **Interactive animation:** `code 41-q1`

2. Single Number - I (Basic)

Every number appears twice, except one. Return that one.

```text
[4, 1, 2, 1, 2] -> 4
```

<a id="33-bitwise-xor-and-bitmask-enumeration-q2-xor-of-everything"></a>

#### 1. XOR of everything **T(N), S(1)**

Pairs cancel, whatever the order. Only the single number is left.

```javascript
// Approach: XOR of everything
function singleNumber(nums) {
    let xor = 0;
    for (const x of nums) xor ^= x;
    return xor;
}

console.log(singleNumber([4, 1, 2, 1, 2]));  // 4

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - one number
```

```python
# Approach: XOR of everything
def single_number(nums):
    xor = 0
    for x in nums:
        xor ^= x
    return xor

print(single_number([4, 1, 2, 1, 2]))  # 4

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - one number
```

> **Interactive animation:** `code 41-q2`

3. Single Number - II (Core)

Every number appears three times, except one that appears once. Return that one.

```text
[2, 2, 3, 2] -> 3
```

<a id="33-bitwise-xor-and-bitmask-enumeration-q3-count-each-bit-modulo-3"></a>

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

<a id="33-bitwise-xor-and-bitmask-enumeration-q3-two-buckets"></a>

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

<a id="unit-17"></a>

## Unit 17 — Mathematics

One idea that turns many steps into a few.

---

<a id="34-number-theory"></a>

## 34. Number Theory

### Theory

Multiplying `x` by itself `n` times takes `n` steps. If you halve the power each time, about `log n` steps are enough.

1. **Halve instead of reduce by one.** `x^n` needs only `log n` steps, because `x^n = (x^2)^(n/2)`.
2. **Odd power**: take one factor out first, `x^n = x * x^(n - 1)`. The rest is even and can be halved.
3. **Negative power**: `x^(-n) = 1 / x^n`. Turn it into a positive power at the start.

```text
2^10 = (2 * 2)^5   = 4^5
4^5  = 4 * 4^4
4^4  = (4 * 4)^2   = 16^2
16^2 = (16 * 16)^1 = 256

result: 4 * 256 = 1024, after 4 multiplications instead of 9
```

> **Analogy** 🪆
>
> **Picture it — folding paper**
>
> To get 1024 layers you do not add sheets one by one. You fold ten times, and each fold doubles the layers. Fast power is the same: square instead of multiplying.

> **Warning**
>
> The smallest 32-bit number has no positive partner: `-(-2^31)` does not fit into 32 bits. JavaScript and Python are safe here, Java and C++ need a wider type.

> **Key idea**
>
> Even: square the base and halve the power. Odd: take one factor out.

### Questions

1. Pow(x,n) (Core)

Return `x` to the power of `n`. `n` may be negative.

```text
x = 2, n = 10 -> 1024      x = 2, n = -2 -> 0.25
```

<a id="34-number-theory-q1-multiply-n-times"></a>

#### 1. Multiply n times **T(N), S(1)**

Multiply step by step, and take `1 / result` for a negative `n`. With `n` up to two billion this is far too slow.

```javascript
// Approach: Multiply n times
function power(x, n) {
    let result = 1;
    for (let i = 0; i < Math.abs(n); i++) result *= x;
    return n < 0 ? 1 / result : result;
}

console.log(power(2, 10));  // 1024
console.log(power(2, -2));  // 0.25

// Time Complexity: O(N) - n multiplications
// Space Complexity: O(1) - one product
```

```python
# Approach: Multiply n times
def power(x, n):
    result = 1
    for _ in range(abs(n)):
        result *= x
    return 1 / result if n < 0 else result

print(power(2, 10))  # 1024
print(power(2, -2))  # 0.25

# Time Complexity: O(N) - n multiplications
# Space Complexity: O(1) - one product
```

<a id="34-number-theory-q1-square-and-halve"></a>

#### 2. Square and halve **T(log N), S(log N)**

If `n` is even, `x^n = (x * x)^(n / 2)`. If it is odd, take one `x` out first, and the rest is even. For a negative `n`, calculate the positive power and turn it over.

```javascript
// Approach: Square and halve
function power(x, n) {
    if (n < 0) return 1 / power(x, -n);
    if (n === 0) return 1;
    if (n % 2 === 0) return power(x * x, n / 2);
    return x * power(x, n - 1);
}

console.log(power(2, 10));  // 1024
console.log(power(2, -2));  // 0.25

// Time Complexity: O(log N) - n halves in every call
// Space Complexity: O(log N) - one waiting call per halving
```

```python
# Approach: Square and halve
def power(x, n):
    if n < 0:
        return 1 / power(x, -n)
    if n == 0:
        return 1
    if n % 2 == 0:
        return power(x * x, n // 2)
    return x * power(x, n - 1)

print(power(2, 10))  # 1024
print(power(2, -2))  # 0.25

# Time Complexity: O(log N) - n halves in every call
# Space Complexity: O(log N) - one waiting call per halving
```

> **Interactive animation:** `code 28-q1`
