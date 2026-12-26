<!--
Source: dsa-75-course.html
Title: DSA 75 Course | TechToday
Description: All 75 problems of Striver’s 75 in the same order: arrays and hashing, binary search, sliding window, linked lists, stacks and heaps, greedy, trees, backtracking, tries, graphs, dynamic programming, string matching and primes.
Theme-color: #0b0d10
Stylesheets: dsa-study.css, ../../site-header.css
Scripts: dsa-a2z-walk.js, dsa-study.js
Body-class: is-all is-a2z is-dsa75
Back-href: dsa-courses.html
Back-label: DSA Courses
Footer: DSA 75 Course
-->

Navigation: [TechToday](../../index.html) · [← DSA Courses](dsa-courses.html)

<a id="dsa-75-course"></a>

# DSA 75

Follow Striver’s 75 in the same order and with the same sections: the shortest list that still covers every important interview pattern. Open any topic, solution or animation: every solution is written in JavaScript and Python, and every animation replays a real run of that code line by line.

<a id="table-of-contents"></a>

## Table of Contents

1. [Arrays and Hashing](#1-arrays-and-hashing)
2. [Binary Search and Search on Answer](#2-binary-search-and-search-on-answer)
3. [Sliding Window and Two Pointers](#3-sliding-window-and-two-pointers)
4. [Linked Lists](#4-linked-lists)
5. [Stacks, Queues, Heaps and Caches](#5-stacks-queues-heaps-and-caches)
6. [Greedy and Intervals](#6-greedy-and-intervals)
7. [Binary Trees and BST](#7-binary-trees-and-bst)
8. [Recursion, Backtracking and Tries](#8-recursion-backtracking-and-tries)
9. [Graphs, Shortest Paths and DSU](#9-graphs-shortest-paths-and-dsu)
10. [Dynamic Programming](#10-dynamic-programming)
11. [String Matching](#11-string-matching)
12. [Number Theory](#12-number-theory)

---

<a id="1-arrays-and-hashing"></a>

## 1. Arrays and Hashing

### Theory

Most array questions have a quadratic solution that looks at every pair or every subarray. Each idea below removes the inner loop.

1. **Drop what cannot help**: a negative running sum never helps the next subarray (Kadane).
2. **Products**: a negative number turns the smallest product into the largest, so keep both.
3. **More than n / 3**: at most two values can do that, so vote with two candidates.
4. **Fix one, search the rest**: 3 Sum and 4 Sum fix numbers until a two pointer search is left.
5. **Count pairs `i < j` with a condition**: count them in the merge step, when both halves are sorted.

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

<a id="1-arrays-and-hashing-how-to-choose"></a>

#### How to choose

1. The question says "pair with sum": hash map if unsorted, two pointers if sorted.
2. The question says "subarray": think of a running value and of when to restart it.
3. The question says "in place": think of swapping, reversing, or using the array itself as memory.

<a id="1-arrays-and-hashing-prefix-sums-with-a-map"></a>

#### Prefix sums with a map

This one pattern solves most questions about the sum of a subarray.

1. The sum of the part from `i + 1` to `j` is `prefix[j] - prefix[i]`.
2. So a part with sum `K` ends at `j` exactly when an **earlier** prefix equals `prefix[j] - K`.
3. Store the earlier prefixes in a map. For the **longest** part store the first position; for the **number** of parts store the count.
4. Start with the prefix `0` before the array. Without it you miss all parts that begin at index 0.

<a id="1-arrays-and-hashing-which-set-or-map-to-build"></a>

#### Which set or map to build

1. **Set of values** for consecutive numbers.
2. **Prefix -> count** for the number of subarrays.
3. The same works with XOR, because `a ^ b ^ b = a`: XOR can be undone, just like addition.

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
> **Picture it — a mountain path**
>
> Write down your height at every step. If you want a part of the path that climbs exactly 100 metres, look for an earlier note that is 100 metres lower than now. You do not need to walk again.

> **Tip**
>
> Say the brute force first and its complexity. Then name the repeated work. The optimal solution always removes exactly that.

> **Warning**
>
> Look up first, store afterwards. With `K = 0`, storing first would count the empty subarray.

> **Warning**
>
> In voting with two candidates, check the candidates **before** the empty slots. Otherwise the same value can fill both slots.

### Questions

1. Kadane's Algorithm (Core)

Return the largest sum of a contiguous, non-empty part of `nums`.

```text
[-2, 1, -3, 4, -1, 2, 1, -5, 4] -> 6   from [4, -1, 2, 1]
```

<a id="1-arrays-and-hashing-q1-all-subarrays"></a>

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

<a id="1-arrays-and-hashing-q1-drop-a-negative-sum"></a>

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

2. 3 Sum (Core)

Return all different triplets that add up to `0`.

```text
[-1, 0, 1, 2, -1, -4] -> [[-1, -1, 2], [-1, 0, 1]]
```

<a id="1-arrays-and-hashing-q2-fix-one-search-a-pair-with-a-set"></a>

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

<a id="1-arrays-and-hashing-q2-fix-one-two-pointers"></a>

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

3. Longest Consecutive Sequence in an Array (Core)

Return the length of the longest run of consecutive numbers. The order in the array does not matter.

```text
[100, 4, 200, 1, 3, 2] -> 4   (1, 2, 3, 4)
```

<a id="1-arrays-and-hashing-q3-sort-first"></a>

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

<a id="1-arrays-and-hashing-q3-start-only-at-the-beginning-of-a-run"></a>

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

4. Count subarrays with given sum (Core)

Return how many contiguous parts have the sum `k`.

```text
[1, 1, 1], k = 2 -> 2      [3, -3, 1, 1], k = 1 -> 3
```

<a id="1-arrays-and-hashing-q4-all-subarrays"></a>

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

<a id="1-arrays-and-hashing-q4-prefix-sum-and-count"></a>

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

5. Majority Element-II (Core)

Return all items that appear **more than** `n / 3` times.

```text
[3, 2, 3, 1, 3, 2, 2] -> [3, 2]
```

<a id="1-arrays-and-hashing-q5-count-in-a-map"></a>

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

<a id="1-arrays-and-hashing-q5-voting-with-two-candidates"></a>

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

6. Next Permutation (Core)

Change `nums` to the next larger order of its items, as in a dictionary. If it is already the largest, return the smallest order.

```text
[1, 3, 2] -> [2, 1, 3]      [3, 2, 1] -> [1, 2, 3]
```

<a id="1-arrays-and-hashing-q6-find-the-dip-swap-reverse"></a>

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

7. Maximum Product Subarray in an Array (Core)

Return the largest product of a contiguous, non-empty part of `nums`.

```text
[2, 3, -2, 4] -> 6      [-2, 3, -4] -> 24
```

<a id="1-arrays-and-hashing-q7-keep-the-largest-and-the-smallest"></a>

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

<a id="1-arrays-and-hashing-q7-products-from-both-sides"></a>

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

8. Count subarrays with given xor K (Pro)

Return how many contiguous parts have the XOR `k`.

```text
[4, 2, 2, 6, 4], k = 6 -> 4
```

<a id="1-arrays-and-hashing-q8-prefix-xor-and-count"></a>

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

9. Count Inversions (Pro)

An inversion is a pair `i < j` with `nums[i] > nums[j]`. Return how many there are.

```text
[2, 3, 7, 1, 3, 5] -> 5
```

<a id="1-arrays-and-hashing-q9-check-every-pair"></a>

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

<a id="1-arrays-and-hashing-q9-count-while-merging"></a>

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

<a id="2-binary-search-and-search-on-answer"></a>

## 2. Binary Search and Search on Answer

### Theory

Binary search looks at the middle and throws half of the candidates away. You need order, or more exactly: a yes/no question whose answer changes only once.

- **Each step** `halves` <!-- great -->
- **Total** `O(log N)` <!-- great -->
- **Memory** `O(1)` <!-- great -->

1. **Search space**: `low` to `high`, both included. It always contains the answer if there is one.
2. **Middle**: `mid = low + floor((high - low) / 2)`. Written this way it cannot overflow in languages with fixed integers.
3. **Move past the middle**: `low = mid + 1` or `high = mid - 1`. If you keep `mid`, the loop may never end.
4. **End**: the loop stops when `low > high`. At that point `high` is the last "no" and `low` the first "yes".

<a id="2-binary-search-and-search-on-answer-the-one-picture-to-remember"></a>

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

<a id="2-binary-search-and-search-on-answer-rotated-arrays"></a>

#### Rotated arrays

1. **Rotated arrays**: at least one half around the middle is sorted normally. Find out which one, and check whether the target lies in it.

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

<a id="2-binary-search-and-search-on-answer-search-on-the-answer"></a>

#### Search on the answer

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

<a id="2-binary-search-and-search-on-answer-which-yes-and-where-to-cut"></a>

#### Which yes, and where to cut

1. **Largest minimum** (Aggressive Cows): search the last yes.
2. **Smallest maximum** (books, painters, split array): search the first yes.
3. **Two sorted arrays**: search how many items the left part takes from the shorter array.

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

> **Key idea**
>
> Largest minimum: last yes. Smallest maximum: first yes. Two arrays: search the cut.

### Questions

1. Search in rotated sorted array-I (Core)

A sorted array with different values was rotated. Return the index of `target`, or `-1`.

```text
[4, 5, 6, 7, 0, 1, 2], target 0 -> 4
```

<a id="2-binary-search-and-search-on-answer-q1-find-the-sorted-half"></a>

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

2. Koko eating bananas (Pro)

Koko eats `s` bananas per hour from one pile. If the pile has fewer, she waits until the hour is over. Return the smallest speed that finishes all piles in `h` hours.

```text
piles [3, 6, 7, 11], h = 8 -> 4
```

<a id="2-binary-search-and-search-on-answer-q2-try-every-speed"></a>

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

<a id="2-binary-search-and-search-on-answer-q2-search-the-speed"></a>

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

<a id="2-binary-search-and-search-on-answer-q3-search-the-distance"></a>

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

4. Split array - largest sum (Pro)

Split `nums` into `k` contiguous, non-empty parts so that the largest sum of a part is as small as possible. Return that sum.

```text
[7, 2, 5, 10, 8], k = 2 -> 18   (7+2+5 | 10+8)
```

<a id="2-binary-search-and-search-on-answer-q4-search-the-largest-sum"></a>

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

5. Median of 2 sorted arrays (Pro)

Return the median of all items of two sorted arrays.

```text
[1, 3], [2] -> 2      [1, 2], [3, 4] -> 2.5
```

<a id="2-binary-search-and-search-on-answer-q5-merge-until-the-middle"></a>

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

<a id="2-binary-search-and-search-on-answer-q5-search-the-cut"></a>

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

<a id="3-sliding-window-and-two-pointers"></a>

## 3. Sliding Window and Two Pointers

### Theory

A window is a contiguous part of an array or string between two borders. Both borders only move forward, so all windows together cost linear time instead of quadratic.

- **All subarrays** `O(N^2)` <!-- bad -->
- **Sliding window** `O(N)` <!-- great -->
- **Extra memory** `small` <!-- good -->

<a id="3-sliding-window-and-two-pointers-the-four-window-patterns"></a>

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

<a id="3-sliding-window-and-two-pointers-when-does-a-window-work"></a>

#### When does a window work?

1. Making the window longer must push the condition in **one** direction only, for example "the sum never gets smaller".
2. With negative numbers this breaks: a longer window may have a smaller sum. Then use prefix sums with a map.
3. The state of the window must be easy to update: a sum, a counter per letter, the number of different items.

<a id="3-sliding-window-and-two-pointers-state-and-condition-for-each-problem"></a>

#### State and condition for each problem

1. No repeated letters: last position of each letter.
2. At most `k` zeros: number of zeros.
3. At most `k` different items: counter map, use its size.
4. At most `k` replacements: `length - highest count <= k`.
5. Contains all letters of `t`: number of letters still missing.

<a id="3-sliding-window-and-two-pointers-counting-windows"></a>

#### Counting windows

1. **All windows that end here**: if the window from `left` to `right` is valid and every shorter one too, it adds `right - left + 1` windows.
2. **Exactly = at most minus at most**: `exactly(k) = atMost(k) - atMost(k - 1)`.

```text
windows ending at index 3, left border at 1

index    0  1  2  3
            [------]      three windows:
               [---]      [1..3], [2..3], [3..3]
                  []
```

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
> `atMost(-1)` must return `0`. Handle it at the start, or the left border runs out of the array.

> **Key idea**
>
> Right border grows, left border repairs. Measure when the window is valid.

### Questions

1. Longest Substring Without Repeating Characters (Core)

Return the length of the longest substring in which no letter appears twice.

```text
"abcabcbb" -> 3   ("abc")
```

<a id="3-sliding-window-and-two-pointers-q1-jump-behind-the-last-position"></a>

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

2. Longest Substring With At Most K Distinct Characters (Pro)

Return the length of the longest substring with at most `k` different letters.

```text
"aababbcaacc", k = 2 -> 6   ("aababb")
```

<a id="3-sliding-window-and-two-pointers-q2-counter-map-with-a-limit"></a>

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

3. Longest Repeating Character Replacement (Pro)

You may replace at most `k` letters. Return the length of the longest substring that can consist of one repeated letter.

```text
"AABABBA", k = 1 -> 4   ("AABA" -> "AAAA")
```

<a id="3-sliding-window-and-two-pointers-q3-keep-the-most-frequent-letter"></a>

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

4. Binary Subarrays With Sum (Core)

`nums` contains only 0 and 1. Return how many subarrays have the sum `goal`.

```text
[1, 0, 1, 0, 1], goal = 2 -> 4
```

<a id="3-sliding-window-and-two-pointers-q4-at-most-goal-minus-at-most-goal-1"></a>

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

5. Minimum Window Substring (Pro)

Return the shortest substring of `s` that contains all letters of `t`, including repeated ones. Return `""` if there is none.

```text
s = "ADOBECODEBANC", t = "ABC" -> "BANC"
```

<a id="3-sliding-window-and-two-pointers-q5-count-the-missing-letters"></a>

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

<a id="4-linked-lists"></a>

## 4. Linked Lists

### Theory

A linked list stores each value in its own node, and each node knows where the next one is. You lose access by index, but you gain cheap insertion and deletion.

- **Insert at head** `O(1)` <!-- great -->
- **Delete after a node** `O(1)` <!-- great -->
- **Search** `O(N)` <!-- ok -->
- **Access by index** `O(N)` <!-- bad -->

<a id="4-linked-lists-how-a-linked-list-is-built"></a>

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

<a id="4-linked-lists-the-tools"></a>

#### The tools

1. **Dummy node and tail**: build a new list by adding at the end.
2. **Two pointers with a gap**: to find the n-th node from the end, start one pointer n steps earlier.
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

function nthFromEnd(head, n) {
    let fast = head, slow = head;
    for (let i = 0; i < n; i++) fast = fast.next;
    while (fast) {
        fast = fast.next;
        slow = slow.next;
    }
    return slow.val;
}

console.log(nthFromEnd(toList([1, 2, 3, 4, 5]), 2));  // 4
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

def nth_from_end(head, n):
    fast = slow = head
    for _ in range(n):
        fast = fast.next
    while fast:
        fast = fast.next
        slow = slow.next
    return slow.val

print(nth_from_end(to_list([1, 2, 3, 4, 5]), 2))  # 4
```

> **Interactive animation:** `code 35-c1`

<a id="4-linked-lists-fast-and-slow-pointers"></a>

#### Fast and slow pointers

1. **Loop**: in a loop `fast` catches up one node per step, so the two must meet.
2. **Start of the loop**: from the meeting point and from the head, walk at the same speed. They meet at the start.

<a id="4-linked-lists-why-the-second-meeting-is-the-start"></a>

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
> Write small helper functions such as `reverse`, `merge` and `middle`. Hard list problems are then only a few lines long.

> **Key idea**
>
> Hard list problems are easy list operations in the right order.

### Questions

1. Remove Nth node from the back of the LL (Core)

Delete the `n`-th node counted from the end. `n` is valid.

```text
1 -> 2 -> 3 -> 4 -> 5, n = 2   gives   1 -> 2 -> 3 -> 5
```

<a id="4-linked-lists-q1-count-first"></a>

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

<a id="4-linked-lists-q1-two-pointers-with-a-gap"></a>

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

2. Find the starting point in LL (Core)

Return the node where the loop begins, or `null` if there is no loop.

```text
1 -> 2 -> 3 -> 4 -> back to 2      gives node 2
```

<a id="4-linked-lists-q2-meet-then-walk-from-the-head"></a>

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

3. Add two numbers in Linked List (Core)

Two numbers are stored as lists with the digits in **reverse** order. Return their sum in the same form.

```text
2 -> 4 -> 3 (342)  +  5 -> 6 -> 4 (465)   gives   7 -> 0 -> 8 (807)
```

<a id="4-linked-lists-q3-add-digit-by-digit-with-a-carry"></a>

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

4. Clone a LL with random and next pointer (Pro)

Every node has `next` and `random`, which points to any node or to `null`. Return a complete copy that shares no node with the original.

```text
7 -> 13 -> 11      random: 7 -> null, 13 -> 7, 11 -> 13
```

<a id="4-linked-lists-q4-map-from-old-to-new"></a>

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

<a id="4-linked-lists-q4-put-each-copy-next-to-its-original"></a>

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

5. Flattening of LL (Pro)

Every node has `next` to the right and `child` downwards. Each column is sorted. Flatten everything into one sorted list that uses only `child`.

```text
5 -> 10 -> 19
|     |     |        gives   5, 7, 8, 10, 19, 20, 22, 50
7    20    22
|           |
8          50
```

<a id="4-linked-lists-q5-merge-the-columns-from-the-right"></a>

#### 1. Merge the columns from the right **T(N * M), S(N)**

Assume that everything to the right is already flat. Then only two sorted columns are left: your own and that result. Merge them like two sorted lists: always take the smaller front node, and move along `child`.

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

6. Reverse LL in group of given size K (Pro)

Reverse the nodes in groups of `k`. A last group with fewer than `k` nodes stays as it is.

```text
1 -> 2 -> 3 -> 4 -> 5, k = 2   gives   2 -> 1 -> 4 -> 3 -> 5
```

<a id="4-linked-lists-q6-check-reverse-connect"></a>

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

<a id="5-stacks-queues-heaps-and-caches"></a>

## 5. Stacks, Queues, Heaps and Caches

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

<a id="5-stacks-queues-heaps-and-caches-where-it-hides"></a>

#### Where it hides

1. **Histogram and rectangles**: for each bar, the nearest smaller bar on both sides limits the width.
2. **Rain water**: the water above a place depends on the highest wall on each side.
3. **Window maximum**: a double-ended queue that keeps only useful candidates.

<a id="5-stacks-queues-heaps-and-caches-caches"></a>

#### Caches

1. **Caches**: a map for the lookup plus a linked list for the order, so that every operation is `O(1)`.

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

<a id="5-stacks-queues-heaps-and-caches-heaps-for-the-best-k-items"></a>

#### Heaps for the best k items

Use a heap when you need the best item again and again while the data changes. If you need it only once, one pass or one sort is simpler.

1. **Top k**: a heap with only `k` items. For the largest, use a **min** heap, so that the weakest is on top.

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

<a id="5-stacks-queues-heaps-and-caches-which-heap"></a>

#### Which heap?

1. "The k **largest**" needs a **min** heap of size `k`.
2. "The k **smallest**" needs a **max** heap of size `k`.
3. The top must be the item that you want to throw out next.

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

1. K-th Largest element in an array (Pro)

Return the `k`-th largest item, without sorting the whole array.

```text
[3, 2, 1, 5, 6, 4], k = 2 -> 5
```

<a id="5-stacks-queues-heaps-and-caches-q1-min-heap-with-k-items"></a>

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

<a id="5-stacks-queues-heaps-and-caches-q1-quickselect"></a>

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

2. Asteroid Collision (Core)

Each number is an asteroid: the size is the absolute value, plus flies right, minus flies left, all at the same speed. When two meet, the smaller one explodes; equal ones both explode. Return what is left.

```text
[5, 10, -5] -> [5, 10]      [8, -8] -> []      [10, 2, -5] -> [10]
```

<a id="5-stacks-queues-heaps-and-caches-q2-stack-of-survivors"></a>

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

3. Sum of Subarray Minimums (Core)

Return the sum of the minimum of every subarray, modulo `10^9 + 7`.

```text
[3, 1, 2, 5] -> 18
```

<a id="5-stacks-queues-heaps-and-caches-q3-all-subarrays"></a>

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

<a id="5-stacks-queues-heaps-and-caches-q3-contribution-of-each-item"></a>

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

4. LRU Cache (Pro)

Build a cache with a fixed capacity. `get(key)` returns the value or `-1`. `put(key, value)` stores it. When the cache is full, the key that was **used least recently** is removed. Both take constant time.

```text
capacity 2: put 1, put 2, get 1, put 3 removes key 2
```

<a id="5-stacks-queues-heaps-and-caches-q4-map-plus-doubly-linked-list"></a>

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

5. Sliding Window Maximum (Pro)

A window of size `k` moves over the array. Return the maximum of every window.

```text
[1, 3, -1, -3, 5, 3], k = 3 -> [3, 3, 5, 5]
```

<a id="5-stacks-queues-heaps-and-caches-q5-scan-every-window"></a>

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

<a id="5-stacks-queues-heaps-and-caches-q5-queue-of-candidates"></a>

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

6. Trapping Rainwater (Pro)

The numbers are heights of walls of width 1. Return how much water stays between them after rain.

```text
[4, 2, 0, 3, 2, 5] -> 9
```

<a id="5-stacks-queues-heaps-and-caches-q6-highest-wall-on-both-sides"></a>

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

<a id="5-stacks-queues-heaps-and-caches-q6-two-pointers"></a>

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

7. Largest rectangle in a histogram (Pro)

The bars have width 1. Return the area of the largest rectangle that fits inside the histogram.

```text
[2, 1, 5, 6, 2, 3] -> 10   (5 and 6 with height 5)
```

<a id="5-stacks-queues-heaps-and-caches-q7-rising-stack"></a>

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

8. LFU Cache (Pro)

Like the LRU cache, but when it is full, remove the key that was **used least often**. On a tie, remove the one among them that was used least recently. Both operations take constant time.

```text
capacity 2: put 1, put 2, get 1, put 3 removes key 2 (used once, key 1 twice)
```

<a id="5-stacks-queues-heaps-and-caches-q8-one-ordered-group-per-frequency"></a>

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

<a id="6-greedy-and-intervals"></a>

## 6. Greedy and Intervals

### Theory

A greedy algorithm takes the best choice at the moment and never goes back. It is short and fast, but only right if you can explain why the choice can never hurt.

1. **Sort or scan**: most greedy solutions sort first, then make one pass.
2. **Exchange argument**: take any best solution. If you can swap its first choice for the greedy one without making it worse, greedy is right.
3. **Counterexample first**: spend one minute looking for a small input that breaks the idea.

<a id="6-greedy-and-intervals-intervals"></a>

#### Intervals

Intervals on a time line. Everything depends on the sorting key: by **start** to merge, by **end** to choose as many as possible.

1. **Choose as many as possible** without overlap: sort by end. The one that ends first leaves the most room.
2. **Two intervals overlap** if each one starts before the other one ends.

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

<a id="6-greedy-and-intervals-rules-in-two-directions"></a>

#### Rules in two directions

1. **Two passes**: rules about the left and the right neighbour are easier one at a time.

> **Analogy** 🍪
>
> **Picture it — one meeting room**
>
> Many people want the room. If you always give it to the meeting that ends first, the room is free again as early as possible. The length or the start of a meeting does not matter.

> **Tip**
>
> If a rule looks in two directions, write one loop per direction and take the maximum of both results.

> **Warning**
>
> Clarify whether touching intervals such as `[1, 3]` and `[3, 6]` overlap. It changes `<` to `<=`, and the answer.

> **Key idea**
>
> Best local choice, plus a reason why it is safe.

### Questions

1. Non-overlapping Intervals (Core)

Return the smallest number of intervals to remove so that the rest do not overlap. Touching intervals are allowed.

```text
[1,2], [2,3], [3,4], [1,3] -> 1
```

<a id="6-greedy-and-intervals-q1-keep-as-many-as-possible"></a>

#### 1. Keep as many as possible **T(N log N), S(1)**

Removing as few as possible means keeping as many as possible. The interval that ends first leaves the most room for the others. So sort by end, and keep every interval that starts at or after the last end.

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

2. Candy (Pro)

Children stand in a row. Each gets at least one candy, and a child with a higher rating than a direct neighbour gets more candies than that neighbour. Return the smallest total.

```text
[1, 0, 2] -> 5   (2, 1, 2)      [1, 2, 2] -> 4   (1, 2, 1)
```

<a id="6-greedy-and-intervals-q2-two-passes"></a>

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

<a id="7-binary-trees-and-bst"></a>

## 7. Binary Trees and BST

### Theory

A tree is a structure of nodes where each node has children. In a binary tree there are at most two: left and right. Nearly every tree problem is a traversal with a small extra.

- **Visit all nodes** `O(N)` <!-- good -->
- **Memory, recursion** `O(height)` <!-- ok -->
- **Memory, level order** `O(width)` <!-- ok -->

<a id="7-binary-trees-and-bst-words-and-orders"></a>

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

<a id="7-binary-trees-and-bst-answers-from-below"></a>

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

<a id="7-binary-trees-and-bst-coordinates-and-distances"></a>

#### Coordinates and distances

1. **Coordinates**: the root is at column 0. Left is `column - 1`, right is `column + 1`, and each level adds one row.
2. **Distances**: a node must know its parent. Store the parents in a map, then do a breadth first search in three directions.

<a id="7-binary-trees-and-bst-building-a-tree"></a>

#### Building a tree

1. **Preorder**: the first value is the root.
2. **Inorder**: everything before the root belongs to the left subtree, everything after it to the right one.
3. **Look up** the position of the root in a map. Searching it each time makes the solution quadratic.
4. **Serialisation**: write a mark for missing nodes. Then one traversal is enough to rebuild the tree.

```text
preorder  [3 | 9 | 20 15 7]        root = 3
inorder   [9 | 3 | 15 20 7]        left part = 9, right part = 15 20 7
```

<a id="7-binary-trees-and-bst-binary-search-trees"></a>

#### Binary search trees

A binary search tree keeps an order: everything on the left is smaller, everything on the right is larger. So every comparison tells you which side you can ignore.

1. **Check**: pass a **range** down. Each node must lie in it, and each step makes it smaller.
2. **Swapped nodes**: in the sorted order, a swap creates one or two places where the order falls.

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
> Comparing a node only with its direct children is the classic wrong check. A deep node can break the rule for a node far above.

> **Key idea**
>
> Return what the parent needs. Keep the best answer outside.

### Questions

1. Diameter of Binary Tree (Core)

Return the number of **edges** on the longest path between any two nodes.

```text
tree [1, 2, 3, 4, 5] -> 3   (4 - 2 - 1 - 3)
```

<a id="7-binary-trees-and-bst-q1-height-on-the-way-up"></a>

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

2. Lowest Common Ancestor in BT (Pro)

Return the deepest node that has both `p` and `q` below it. A node counts as below itself.

```text
tree [3, 5, 1, 6, 2, 0, 8], p = 6, q = 2 -> 5      p = 5, q = 2 -> 5
```

<a id="7-binary-trees-and-bst-q2-report-what-you-found"></a>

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

3. Check if a tree is a BST or not (Core)

Return `true` if the tree follows the BST rule.

```text
[2, 1, 3] -> true      [5, 1, 7, null, null, 4, 8] -> false   (4 is in the right part of 5)
```

<a id="7-binary-trees-and-bst-q3-pass-the-allowed-range-down"></a>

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

4. Construct a BT from Preorder and Inorder (Core)

Rebuild the tree from its preorder and inorder lists.

```text
preorder [3, 9, 20, 15, 7], inorder [9, 3, 15, 20, 7] -> tree [3, 9, 20, null, null, 15, 7]
```

<a id="7-binary-trees-and-bst-q4-take-roots-from-the-front"></a>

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

5. Correct BST with two nodes swapped (Pro)

The values of exactly two nodes were swapped by mistake. Repair the tree without changing its shape.

```text
inorder 3 2 1 -> 1 and 3 were swapped -> 1 2 3
```

<a id="7-binary-trees-and-bst-q5-find-the-falls-in-the-sorted-order"></a>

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

6. Maximum path sum (Pro)

A path connects any two nodes and uses each node once. Return the largest sum of a path. Values may be negative.

```text
tree [-10, 9, 20, null, null, 15, 7] -> 42   (15 + 20 + 7)
```

<a id="7-binary-trees-and-bst-q6-best-arm-on-the-way-up"></a>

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

7. Vertical Order Traversal (Pro)

Return the values column by column, from left to right. Inside a column go from top to bottom; nodes in the same row and column are sorted by value.

```text
tree [1, 2, 3, 4, 6, 5, 7] -> [[4], [2], [1, 5, 6], [3], [7]]
```

<a id="7-binary-trees-and-bst-q7-sort-by-column-row-value"></a>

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

8. Minimum time taken to burn the BT from a given Node (Pro)

A fire starts at the node with value `target`. Every second it spreads to all neighbours: children and parent. Return the seconds until the whole tree burns.

```text
tree [1, 2, 3, 4, null, 5, 6, null, 7], target 1 -> 3
```

<a id="7-binary-trees-and-bst-q8-count-the-rings"></a>

#### 1. Count the rings **T(N), S(N)**

The fire also goes up, so store the parent of every node in a map. Then search from the target in rings: children and parent of the last ring. The number of rings that contain at least one new node is the burning time.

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

9. Serialize and De-serialize BT (Pro)

Turn a tree into a text, and the text back into the same tree.

```text
tree [1, 2, 3, null, null, 4] -> "1 2 # # 3 4 # # #"
```

<a id="7-binary-trees-and-bst-q9-preorder-with-marks"></a>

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

<a id="8-recursion-backtracking-and-tries"></a>

## 8. Recursion, Backtracking and Tries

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

<a id="8-recursion-backtracking-and-tries-combinations-may-an-item-be-used-again"></a>

#### Combinations: may an item be used again?

1. **Use again**: recurse with the **same** index `i`.
2. **Use once**: recurse with `i + 1`.

<a id="8-recursion-backtracking-and-tries-tries"></a>

#### Tries

A trie (say "try") is a tree of letters. Words with the same beginning share the same path, so every search costs only the length of the word, no matter how many words there are.

<a id="8-recursion-backtracking-and-tries-how-a-node-looks"></a>

#### How a node looks

1. A map (or an array of 26 places) from letter to child.
2. A flag `end`: a word ends here. Without it you could not tell the word `app` from the beginning of `apple`.
3. Optional counters: how many words pass through, and how many end here.

<a id="8-recursion-backtracking-and-tries-numbers-in-a-trie"></a>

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

<a id="8-recursion-backtracking-and-tries-maximum-xor"></a>

#### Maximum XOR

1. **Maximum XOR**: store all numbers bit by bit. For a number, try the opposite bit at every level.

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

> **Analogy** 🪆
>
> **Picture it — a maze with chalk**
>
> You mark the squares you walk on. At a dead end you go back, and you wipe off the mark, because another route may need that square.

> **Tip**
>
> Check **before** you recurse, not at the start of the next call. It saves a whole level of calls.

> **Tip**
>
> Greedy is right for XOR, because one high bit is worth more than all lower bits together: `8 > 4 + 2 + 1`.

> **Warning**
>
> If you return early after finding an answer, still undo your marks when the caller needs the original state.

> **Warning**
>
> Reaching the last letter is not enough for `search`. Check the `end` flag, or you accept prefixes as words.

> **Interview**
>
> Say the size of the search tree without pruning, then name what each check removes. For N queens, one queen per row already reduces `N^(2N)` to `N^N`.

### Questions

1. Combination Sum (Core)

All candidates are different and positive. Return all combinations with the sum `target`. A candidate may be used any number of times.

```text
[2, 3, 6, 7], target 7 -> [2, 2, 3], [7]
```

<a id="8-recursion-backtracking-and-tries-q1-take-again-or-move-on"></a>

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

2. Palindrome partitioning (Pro)

Cut `s` into parts so that every part is a palindrome. Return all ways to do that.

```text
"aab" -> ["a","a","b"], ["aa","b"]
```

<a id="8-recursion-backtracking-and-tries-q2-choose-the-next-cut"></a>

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

3. Word Search (Pro)

Return `true` if `word` can be built from neighbouring cells (up, down, left, right). A cell may be used once.

```text
A B C E
S F C S     "SEE" -> true      "ABCB" -> false
A D E E
```

<a id="8-recursion-backtracking-and-tries-q3-walk-with-marks"></a>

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

4. Maximum XOR of two numbers in an array (Core)

Return the largest XOR of two numbers in the array.

```text
[3, 9, 10, 5, 1] -> 15   (10 ^ 5)
```

<a id="8-recursion-backtracking-and-tries-q4-trie-of-bits"></a>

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

5. Trie Implementation and Advanced Operations (Core)

Words may be inserted several times. Build `insert`, `countWordsEqualTo(word)`, `countWordsStartingWith(prefix)` and `erase(word)`. A word that is erased always exists.

```text
insert apple, apple, app: equal apple -> 2, prefix app -> 3, erase apple: prefix app -> 2
```

<a id="8-recursion-backtracking-and-tries-q5-two-counters-per-node"></a>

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

6. N Queen (Pro)

Place `n` queens on an `n` by `n` board so that no two share a row, a column or a diagonal. Return all boards.

```text
n = 4 -> 2 boards     .Q..  ..Q.
                      ...Q  Q...
                      Q...  ...Q
                      ..Q.  .Q..
```

<a id="8-recursion-backtracking-and-tries-q6-one-queen-per-row-sets-for-the-rest"></a>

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

7. Sudoku Solver (Pro)

Fill the empty cells (`.`) of a 9 by 9 Sudoku. Each digit appears once in every row, column and 3 by 3 box. There is exactly one solution.

```text
box number of a cell = 3 * floor(r / 3) + floor(c / 3)
```

<a id="8-recursion-backtracking-and-tries-q7-try-digits-stop-at-the-first-solution"></a>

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

<a id="9-graphs-shortest-paths-and-dsu"></a>

## 9. Graphs, Shortest Paths and DSU

### Theory

A graph is a set of points and the connections between them. Roads, friendships, web links and dependencies are all graphs, and two simple walks explore them all.

- **BFS and DFS** `O(V + E)` <!-- good -->
- **Adjacency list** `O(V + E) memory` <!-- good -->
- **Adjacency matrix** `O(V^2) memory` <!-- bad -->

<a id="9-graphs-shortest-paths-and-dsu-words-about-graphs"></a>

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

<a id="9-graphs-shortest-paths-and-dsu-walking-on-a-grid"></a>

#### Walking on a grid

1. **Neighbours in a grid**: four moves in a small table, and one check for the border.
2. **Count areas**: start a walk at every cell that is not visited yet.
3. **Start from many cells at once** (multi-source BFS) for "distance to the nearest" and for things that spread.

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

<a id="9-graphs-shortest-paths-and-dsu-colours-and-order"></a>

#### Colours and order

1. **Bipartite**: two colours are enough, and no edge has the same colour at both ends. This is true exactly when there is no cycle of odd length.
2. **Topological order**: every arrow points forward. It exists exactly when there is no directed cycle.
3. **Kahn's algorithm**: repeat "take a node without incoming arrows and remove it".

<a id="9-graphs-shortest-paths-and-dsu-shortest-paths"></a>

#### Shortest paths

"Shortest" has several meanings, and each has its own algorithm. The type of the weights decides which one you need.

- **BFS, equal weights** `O(V + E)` <!-- great -->
- **Dijkstra** `O(E log V)` <!-- good -->
- **Bellman-Ford** `O(V * E)` <!-- bad -->
- **Floyd-Warshall** `O(V^3)` <!-- bad -->

1. **All edges cost the same**: BFS.
2. **Weights of zero or more**: Dijkstra. Always continue with the closest node that is not finished.
3. **Negative weights**: Bellman-Ford. Relax all edges `V - 1` times. If something still improves, there is a negative cycle.
4. **All shortest ways**: BFS for the distances, then walk back only along edges that lose exactly one step.

<a id="9-graphs-shortest-paths-and-dsu-why-dijkstra-is-right"></a>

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

<a id="9-graphs-shortest-paths-and-dsu-how-a-disjoint-set-works"></a>

#### How a disjoint set works

1. **Parent**: every item points to a parent. An item that points to itself is the **leader** of its group.
2. **Find**: walk up to the leader. On the way back, let every visited item point directly to the leader (path compression).
3. **Union**: find both leaders. If they differ, hang the smaller group under the larger one.
4. **Cost**: with both tricks each operation is almost `O(1)`.

<a id="9-graphs-shortest-paths-and-dsu-minimum-spanning-trees"></a>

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

<a id="9-graphs-shortest-paths-and-dsu-bridges"></a>

#### Bridges

1. **Bridge** (undirected): an edge whose removal splits the graph.
2. **Time and low**: `time[v]` is the moment of the first visit. `low[v]` is the earliest moment that you can reach from the subtree of `v` over **one** extra edge.
3. If a child cannot get back above its parent, the connection between them is critical.

```text
low values show a way around

0 --- 1             edge 1-3 is a bridge:
 \   /  \           from 3 there is no way back to 1 or 0
   2     3          0, 1, 2 have a way around, so no bridge there
```

> **Analogy** 🗺️
>
> **Picture it — a new city**
>
> BFS explores like a wave: first all streets around the hotel, then one block further. DFS follows one street as far as it goes, and returns to the last crossing when it ends.

> **Tip**
>
> Mark a node as visited when you **add** it to the queue, not when you take it out. Otherwise the same node is added many times.

> **Warning**
>
> A graph may have several components. A walk from node 0 does not see all nodes, so start one from every node that is not visited yet.

> **Warning**
>
> Do not use Dijkstra with negative weights, not even with a single one.

> **Key idea**
>
> BFS: queue, wave by wave, shortest way in steps. DFS: stack or recursion, deep first.

### Questions

1. Number of islands (Core)

The grid has land (`1`) and water (`0`). An island is a group of land cells that touch horizontally or vertically. Return the number of islands.

```text
1 1 0 0
0 1 0 1     -> 3
1 0 0 1
```

<a id="9-graphs-shortest-paths-and-dsu-q1-sink-every-island-you-find"></a>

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

2. Rotten Oranges (Core)

`2` is a rotten orange, `1` a fresh one, `0` an empty cell. Every minute, fresh oranges next to a rotten one become rotten. Return the minutes until no fresh orange is left, or `-1`.

```text
2 1 1
1 1 0     -> 4
0 1 1
```

<a id="9-graphs-shortest-paths-and-dsu-q2-bfs-from-all-rotten-oranges"></a>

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

3. Bipartite graph (Core)

Return `true` if the nodes can be divided into two groups so that every edge goes from one group to the other.

```text
square 0-1-2-3-0 -> true      triangle 0-1-2-0 -> false
```

<a id="9-graphs-shortest-paths-and-dsu-q3-two-colours"></a>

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

4. Course Schedule II (Pro)

There are `n` courses. The pair `[a, b]` means: to take `a` you must finish `b` first. Return an order in which all courses can be taken, or an empty list if it is impossible.

```text
n = 4, [[1,0],[2,0],[3,1],[3,2]] -> [0, 1, 2, 3]
```

<a id="9-graphs-shortest-paths-and-dsu-q4-the-queue-is-the-answer"></a>

#### 1. The queue is the answer **T(V + E), S(V + E)**

There is an edge `b -> a` if `b` must come before `a`. Count the incoming edges, take every course that has none, and remove its edges. The queue contains the courses in exactly the order in which they became possible.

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

5. Dijkstra's algorithm (Core)

`graph[u]` lists pairs `[v, weight]`. Return the shortest distance from `start` to every node.

```text
0-1 (1), 0-2 (6), 1-2 (3), start 2 -> [4, 3, 0]
```

<a id="9-graphs-shortest-paths-and-dsu-q5-heap-of-the-closest-nodes"></a>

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

6. Accounts merge (Core)

Each account is a name followed by emails. Two accounts belong to the same person if they share an email. Merge them, with the emails sorted.

```text
[John, a, b], [John, c], [John, b, d], [Mary, e] -> [John, a, b, d], [John, c], [Mary, e]
```

<a id="9-graphs-shortest-paths-and-dsu-q6-join-accounts-over-shared-emails"></a>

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

7. Shortest Distance in a Binary Maze (Core)

Return the number of cells on the shortest way from the top left to the bottom right corner over cells with `0`. You may move in **eight** directions. Return `-1` if there is none.

```text
0 0 0
1 1 0     -> 4
1 1 0
```

<a id="9-graphs-shortest-paths-and-dsu-q7-bfs-with-eight-directions"></a>

#### 1. BFS with eight directions **T(N * M), S(N * M)**

Every step costs the same, so BFS is enough and no heap is needed. Block a cell when you add it to the queue. Do not forget that the start itself may be blocked.

```javascript
// Approach: BFS with eight directions
function shortestMaze(grid) {
    const n = grid.length;
    if (grid[0][0] === 1) return -1;
    const queue = [[0, 0, 1]];
    grid[0][0] = 1;
    for (const [r, c, steps] of queue) {
        if (r === n - 1 && c === n - 1) return steps;
        for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
                if (grid[r + dr]?.[c + dc] !== 0) continue;
                grid[r + dr][c + dc] = 1;
                queue.push([r + dr, c + dc, steps + 1]);
            }
        }
    }
    return -1;
}

console.log(shortestMaze([[0, 0, 0], [1, 1, 0], [1, 1, 0]]));  // 4
console.log(shortestMaze([[1, 0], [0, 0]]));  // -1

// Time Complexity: O(N * M) - every cell enters the queue at most once
// Space Complexity: O(N * M) - the queue
```

```python
# Approach: BFS with eight directions
def shortest_maze(grid):
    n = len(grid)
    if grid[0][0] == 1:
        return -1
    queue = [(0, 0, 1)]
    grid[0][0] = 1
    for r, c, steps in queue:
        if r == n - 1 and c == n - 1:
            return steps
        for dr in (-1, 0, 1):
            for dc in (-1, 0, 1):
                nr, nc = r + dr, c + dc
                if not (0 <= nr < n and 0 <= nc < n) or grid[nr][nc] != 0:
                    continue
                grid[nr][nc] = 1
                queue.append((nr, nc, steps + 1))
    return -1

print(shortest_maze([[0, 0, 0], [1, 1, 0], [1, 1, 0]]))  # 4
print(shortest_maze([[1, 0], [0, 0]]))  # -1

# Time Complexity: O(N * M) - every cell enters the queue at most once
# Space Complexity: O(N * M) - the queue
```

> **Interactive animation:** `code 67-q3`

8. Cheapest flight within K stops (Pro)

`flights[i] = [from, to, price]`. Return the cheapest price from `src` to `dst` with at most `k` stops, or `-1`.

```text
0->1 (100), 1->2 (100), 2->0 (100), 1->3 (600), 2->3 (200), 0 to 3, k = 1 -> 700
```

<a id="9-graphs-shortest-paths-and-dsu-q8-one-round-per-flight"></a>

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

9. Find the MST weight (Core)

Return the total weight of a minimum spanning tree of a connected, undirected graph.

```text
n = 5: 0-1 (2), 0-3 (6), 1-2 (3), 1-3 (8), 1-4 (5), 2-4 (7) -> 16
```

<a id="9-graphs-shortest-paths-and-dsu-q9-prim-grow-one-tree"></a>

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

<a id="9-graphs-shortest-paths-and-dsu-q9-kruskal-cheapest-edges-first"></a>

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

10. Making a large island (Pro)

You may change at most one `0` to `1` in the `n` by `n` grid. Return the size of the largest possible island.

```text
1 0
0 1     -> 3
```

<a id="9-graphs-shortest-paths-and-dsu-q10-sizes-first-then-try-each-zero"></a>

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

11. Bridges in graph (Pro)

Return all edges whose removal splits the connected, undirected graph.

```text
0-1, 1-2, 2-0, 1-3 -> [[1, 3]]
```

<a id="9-graphs-shortest-paths-and-dsu-q11-tarjan-with-time-and-low"></a>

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

12. Word ladder II (Pro)

Change `begin` into `end`, one letter at a time. Every word on the way must be in the list. Return **all** shortest chains.

```text
hit -> cog -> [hit, hot, dot, dog, cog] and [hit, hot, lot, log, cog]
```

<a id="9-graphs-shortest-paths-and-dsu-q12-bfs-for-the-steps-dfs-backwards"></a>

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

<a id="10-dynamic-programming"></a>

## 10. Dynamic Programming

### Theory

Dynamic programming (DP) is recursion that never solves the same problem twice. If you can write the recursion, you already have most of the solution.

- **Plain recursion** `O(2^N)` <!-- bad -->
- **With memory** `states times choices` <!-- good -->
- **Table** `same time, no call stack` <!-- great -->

<a id="10-dynamic-programming-when-and-how"></a>

#### When and how

1. **When?** The question asks for the number of ways, the best value, or whether something is possible, **and** the same smaller problems return.
2. **State**: the smallest set of values that describes a subproblem, for example the index, or the index and the remaining sum.
3. **Transition**: how the answer of a state comes from smaller states. Usually "try all choices, take the best or add them".
4. **Base case**: the states with an obvious answer.
5. **Complexity** = number of states times the work per state.

<a id="10-dynamic-programming-the-four-steps"></a>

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

<a id="10-dynamic-programming-one-index"></a>

#### One index

1. **Take or skip**: take the item and jump over its neighbour, or skip it.
2. **Circle**: break it into two straight problems, one without the first item and one without the last.

<a id="10-dynamic-programming-items-and-sums"></a>

#### Items and sums

1. **Take or skip**: `f(i, rest) = f(i - 1, rest)` combined with `f(i - 1, rest - item)`.
2. **Each item once** (0/1): with one row, go through the sums from **right to left**.
3. **Items without limit**: go from **left to right**, so that an item can be used again.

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

<a id="10-dynamic-programming-growing-subsequences"></a>

#### Growing subsequences

1. **State**: `dp[i]` = length of the longest chain ending at `i`.
2. **Transition**: look at every earlier item `j` that may stand before `i`, and take `dp[j] + 1`.
3. **Answer**: the largest value in `dp`, not the last one.

```text
nums   10  9  2  5  3  7
dp      1  1  1  2  2  3        7 can follow 5 (2 + 1) or 3 (2 + 1)
```

<a id="10-dynamic-programming-two-strings"></a>

#### Two strings

1. **State**: `dp[i][j]` = answer for the first `i` letters of `a` and the first `j` letters of `b`.
2. **Letters are equal**: use the diagonal cell `dp[i - 1][j - 1]`.
3. **Letters are different**: drop one letter, from the cell above or from the left.
4. **Row 0 and column 0** stand for an empty string. They hold the base cases.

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

<a id="10-dynamic-programming-stocks-two-states-per-day"></a>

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

<a id="10-dynamic-programming-two-walkers-on-a-grid"></a>

#### Two walkers on a grid

1. **Two walkers at the same time**: they are always in the same row, so the state is `(row, column 1, column 2)`.

<a id="10-dynamic-programming-ranges"></a>

#### Ranges

1. **State**: the range `(i, j)`.
2. **Choice**: every possible division point `k` inside.
3. **Order**: small ranges before large ones. Loop over the length, or let `i` go backwards and `j` forwards.
4. **First or last?** If the first choice makes the two sides depend on each other, choose the **last** action instead. That is the trick of "Burst balloons".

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

1. House robber (Core)

The houses stand in a **circle**, so the first and the last one are neighbours. No two neighbours may be robbed. Return the largest amount.

```text
[2, 1, 4, 9] -> 10   (1 + 9)      [1, 5, 2, 1, 6] -> 11
```

<a id="10-dynamic-programming-q1-two-straight-streets"></a>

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

2. Longest Increasing Subsequence (Core)

Return the length of the longest strictly increasing subsequence.

```text
[10, 9, 2, 5, 3, 7, 101, 18] -> 4   (2, 3, 7, 18)
```

<a id="10-dynamic-programming-q2-compare-with-all-earlier-items"></a>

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

<a id="10-dynamic-programming-q2-smallest-last-value-and-binary-search"></a>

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

3. 0 and 1 Knapsack (Core)

Each item has a weight and a value and can be taken once. Return the largest value for the given capacity.

```text
weights [1, 2, 4, 5], values [5, 4, 8, 6], capacity 5 -> 13
```

<a id="10-dynamic-programming-q3-recursion-with-memory"></a>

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

<a id="10-dynamic-programming-q3-one-row-from-right-to-left"></a>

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

4. Minimum coins (Core)

There is an unlimited number of each coin. Return the fewest coins that make `amount`, or `-1`.

```text
coins [1, 2, 5], amount 11 -> 3   (5 + 5 + 1)
```

<a id="10-dynamic-programming-q4-fewest-coins-for-every-amount"></a>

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

5. Longest common subsequence (Core)

Return the length of the longest sequence of letters that appears in both strings in the same order.

```text
"abcde", "ace" -> 3
```

<a id="10-dynamic-programming-q5-recursion-with-memory"></a>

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

<a id="10-dynamic-programming-q5-table-with-two-rows"></a>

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

6. Edit distance (Pro)

Change `a` into `b`. In one step insert, delete or replace a letter. Return the fewest steps.

```text
"horse", "ros" -> 3   (horse -> rorse -> rose -> ros)
```

<a id="10-dynamic-programming-q6-three-operations-three-neighbours"></a>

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

7. Best time to buy and sell stock III (Pro)

`prices[i]` is the price of a share on day `i`. You may buy and sell at most **twice**, and own at most one share at a time. Return the largest profit.

```text
[4, 2, 7, 1, 11, 5] -> 15   (2 -> 7, 1 -> 11)
```

<a id="10-dynamic-programming-q7-four-states"></a>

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

8. Distinct subsequences (Pro)

Return how many times `t` appears as a subsequence of `s`.

```text
s = "babgbag", t = "bag" -> 5
```

<a id="10-dynamic-programming-q8-use-the-letter-or-skip-it"></a>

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

9. Cherry pickup II (Pro)

Two robots start in the top left and top right corner. In each step both go one row down, to the column below or one column to the left or right. They collect the cherries of their cells; a shared cell counts once. Return the most cherries.

```text
3 1 1
2 5 1     -> 24   (left 3+2+5+2 = 12, right 1+5+5+1 = 12)
1 5 5
2 1 1
```

<a id="10-dynamic-programming-q9-state-with-both-columns"></a>

#### 1. State with both columns **T(N * M^2), S(M^2)**

Moving the robots one after another is wrong, because they compete for the same cells. Move them together: they are always in the same row, so the state is the pair of columns. For each pair, try all nine combinations of moves.

```javascript
// Approach: State with both columns
function cherryPickup(grid) {
    const m = grid[0].length;
    let best = new Map([[`0,${m - 1}`, grid[0][0] + grid[0][m - 1]]]);
    for (let r = 1; r < grid.length; r++) {
        const next = new Map();
        for (const [key, sum] of best) {
            const [a, b] = key.split(",").map(Number);
            for (const x of [a - 1, a, a + 1]) {
                for (const y of [b - 1, b, b + 1]) {
                    if (x < 0 || y < 0 || x >= m || y >= m) continue;
                    const got = sum + grid[r][x] + (x === y ? 0 : grid[r][y]);
                    next.set(`${x},${y}`, Math.max(next.get(`${x},${y}`) ?? 0, got));
                }
            }
        }
        best = next;
    }
    return Math.max(...best.values());
}

console.log(cherryPickup([[3, 1, 1], [2, 5, 1], [1, 5, 5], [2, 1, 1]]));  // 24

// Time Complexity: O(N * M^2) - nine moves for each pair of columns
// Space Complexity: O(M^2) - one table for the current row
```

```python
# Approach: State with both columns
def cherry_pickup(grid):
    m = len(grid[0])
    best = {(0, m - 1): grid[0][0] + grid[0][m - 1]}
    for r in range(1, len(grid)):
        following = {}
        for (a, b), total in best.items():
            for x in (a - 1, a, a + 1):
                for y in (b - 1, b, b + 1):
                    if x < 0 or y < 0 or x >= m or y >= m:
                        continue
                    got = total + grid[r][x] + (0 if x == y else grid[r][y])
                    following[(x, y)] = max(following.get((x, y), 0), got)
        best = following
    return max(best.values())

print(cherry_pickup([[3, 1, 1], [2, 5, 1], [1, 5, 5], [2, 1, 1]]))  # 24

# Time Complexity: O(N * M^2) - nine moves for each pair of columns
# Space Complexity: O(M^2) - one table for the current row
```

> **Interactive animation:** `code 74-q5`

10. Burst balloons (Pro)

Bursting balloon `i` brings `left * nums[i] * right` coins, where left and right are its neighbours at that moment (or 1). Return the most coins.

```text
[3, 1, 5, 8] -> 167
```

<a id="10-dynamic-programming-q10-which-balloon-bursts-last"></a>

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

<a id="11-string-matching"></a>

## 11. String Matching

### Theory

Find a pattern in a text without comparing the same letters again and again. The simple search needs `N * M` steps; all methods here need about `N + M`.

- **Simple search** `O(N * M)` <!-- bad -->
- **Rabin-Karp** `O(N + M)` <!-- good -->
- **KMP and Z** `O(N + M)` <!-- great -->

<a id="11-string-matching-hashing-in-strings"></a>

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

<a id="11-string-matching-lps-and-z-two-ways-to-remember"></a>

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

<a id="11-string-matching-q1-longest-palindromic-prefix-with-lps"></a>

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

<a id="12-number-theory"></a>

## 12. Number Theory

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

1. Count primes in range L to R (Pro)

For each query `[l, r]` return how many primes lie between `l` and `r`, both included.

```text
[2, 5] -> 3      [4, 7] -> 2      [8, 10] -> 0
```

<a id="12-number-theory-q1-sieve-and-prefix-sums"></a>

#### 1. Sieve and prefix sums **T(N log log N + Q), S(N)**

Run the sieve once. Then let `count[x]` be the number of primes up to `x`. The answer for a range is `count[r] - count[l - 1]`: everything up to `r`, without what comes before `l`.

```javascript
// Approach: Sieve and prefix sums
function primesInRanges(queries) {
    const n = Math.max(...queries.map((q) => q[1]));
    const prime = Array(n + 1).fill(true);
    prime[0] = prime[1] = false;
    for (let p = 2; p * p <= n; p++) {
        if (!prime[p]) continue;
        for (let m = p * p; m <= n; m += p) prime[m] = false;
    }
    const count = [0];
    for (let x = 1; x <= n; x++) count.push(count[x - 1] + (prime[x] ? 1 : 0));
    return queries.map(([l, r]) => count[r] - count[l - 1]);
}

console.log(primesInRanges([[2, 5], [4, 7], [8, 10]]));  // [ 3, 2, 0 ]

// Time Complexity: O(N log log N + Q) - one sieve, then constant time per query; n is the largest r
// Space Complexity: O(N) - one counter per number
```

```python
# Approach: Sieve and prefix sums
def primes_in_ranges(queries):
    n = max(q[1] for q in queries)
    prime = [True] * (n + 1)
    prime[0] = prime[1] = False
    p = 2
    while p * p <= n:
        if prime[p]:
            for m in range(p * p, n + 1, p):
                prime[m] = False
        p += 1
    count = [0]
    for x in range(1, n + 1):
        count.append(count[x - 1] + (1 if prime[x] else 0))
    return [count[r] - count[l - 1] for l, r in queries]

print(primes_in_ranges([[2, 5], [4, 7], [8, 10]]))  # [3, 2, 0]

# Time Complexity: O(N log log N + Q) - one sieve, then constant time per query; n is the largest r
# Space Complexity: O(N) - one counter per number
```

> **Interactive animation:** `code 84-q3`
