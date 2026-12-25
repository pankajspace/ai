# Data Structures & Algorithms — Complete Topic Roadmap

This document organizes all Data Structures and Algorithms from the repository's DSA courses, your provided topic/pattern lists, and a small set of simple foundational additions (marked **`(Extra)`**) in a progressive learning order from basics to advanced, with **Data Structures** and **Algorithms** kept strictly separate.

**Repository DSA Courses Indexed:**
1. [DSA Course](projects/techtoday/study/dsa/dsa-course.md) (Basic & Advanced)
2. [DSA My Course](projects/techtoday/study/dsa/dsa-my-course.md) (Units 1–5)
3. [DSA My Advanced Course](projects/techtoday/study/dsa/dsa-my-advanced-course.md) (Units 1–5)
4. [Recursion Course](projects/techtoday/study/dsa/recursion/recursion-course.md) (Units 1–8)

---

# Part 1: Data Structures

## 1. Basic Linear Data Structures
1. **Arrays**
   1. 1D Static & Dynamic Arrays (Amortized `O(1)` Resizing)
   2. Subarrays (Total subarrays = `n * (n + 1) / 2`; Length = `end - start + 1`)
   3. 2D Arrays / Matrices & Grids
   4. Sparse Matrix — Storing only non-zero `(row, col) -> value` entries **(Extra)**
   5. Difference Arrays (`O(1)` Batch Range Updates)
2. **Strings**
   1. Immutable vs Mutable String Construction (Avoiding `O(N^2)` Concatenation)
   2. Character Frequency Arrays & Maps
   3. Substrings & Palindromes
3. **Linked Lists**
   1. Singly Linked List (Traversal, In-Place Reversal, Merging, Partitioning, Rotation)
   2. Doubly Linked List & Multilevel Doubly Linked List Flattening
   3. Circular Linked List & Deep Copy with Random Pointer
4. **Stacks**
   1. Stack Implementation using Dynamic Array
   2. Stack Implementation using Linked List
   3. Min Stack
   4. Monotonic Stack (Increasing & Decreasing)
   5. Expression Evaluation using Stacks (Infix, Postfix / Reverse Polish Notation, Basic Calculator)
   6. Explicit Call Stack Simulation
5. **Queues & Deques**
   1. Simple Queue (Implementation using Arrays & Linked List)
   2. Circular Queue (Fixed-Size Ring Buffer)
   3. Double-Ended Queue (Deque) & Circular Deque
   4. Deque Implementation using Doubly Linked List
   5. Monotonic Queue / Monotonic Deque (Increasing & Decreasing)

## 2. Hash-Based Data Structures
1. **Hash Set (`Set`)**
   1. Constant-Time Membership & Deduplication
2. **Hash Map (`Map`)**
   1. Hash Functions, Load Factor & Rehashing
   2. Collision Resolution (Separate Chaining & Open Addressing)
   3. Internal Implementation using Array of Linked Lists (Separate Chaining)
3. **Ordered Hash Map (`LinkedHashMap`)**
   1. Hash Map preserving insertion or access order **(Extra)**

## 3. Trees & Heaps
1. **General & Binary Trees**
   1. N-ary Tree / Generic Tree (File Systems, DOM Trees) **(Extra)**
   2. Binary Tree Structure & Properties (Depth, Height, Balance, Diameter)
   3. Full, Complete & Perfect Binary Trees
2. **Binary Search Trees (BST)**
   1. Search, Insertion, Deletion & Validation
   2. Kth Smallest / Largest Element & BST-to-Sorted-DLL Conversion
3. **Balanced BSTs, Multiway Trees & Ordered Collections**
   1. AVL Tree (Height-Balanced BST with Rotations)
   2. Red-Black Tree
   3. Multiway Search Trees, B-Trees & B+ Trees
   4. TreeSet & TreeMap (Ordered Set / Map Wrappers)
4. **Heaps & Priority Queues**
   1. Min-Heap & Max-Heap
   2. `O(N)` Bottom-Up Build-Heap (Heapify)

## 4. Specialized Trees & Range Query Structures
1. **Tries (Prefix Trees)**
   1. Standard Trie (Prefix Lookup, Autocomplete, Search Suggestions, TrieSet & TrieMap)
   2. Bitwise Trie (Maximum XOR of Two Numbers)
2. **Range Query Trees**
   1. Fenwick Tree / Binary Indexed Tree (BIT)
   2. Segment Tree (Recursive & Iterative, Mutable Range Queries)

## 5. Graphs & Set-Partition Structures
1. **Disjoint Set Union (DSU / Union-Find)**
   1. Path Compression & Union by Rank / Size
2. **Graphs**
   1. Graph Types (Directed, Undirected, Weighted, Unweighted, DAG, Bipartite)
   2. Adjacency List (Weighted & Unweighted)
   3. Adjacency Matrix
   4. Edge List — `(u, v, weight)` tuple list **(Extra)**
   5. Implicit Graphs (2D Grids)

## 6. Composite & Design Data Structures
1. **Caching & Versioning**
   1. LRU Cache (Doubly Linked List + Hash Map in `O(1)`)
   2. LFU Cache (Frequency Buckets + Doubly Linked List + Hash Map in `O(1)`)
   3. Snapshot Array (Versioned Array with Binary Search)
2. **Custom System & Iterator Designs**
   1. Design Circular Queue & Design Circular Deque
   2. Binary Search Tree Iterator
   3. Design Twitter (Hash Map + Linked List + Heap)

---

# Part 2: Algorithms & Techniques (Patterns)

## 1. Foundations: Complexity, Math & Bit Manipulation
1. **Complexity Analysis & Memory Fundamentals**
   1. Time & Space Complexity (Big-O, Best / Average / Worst Case, Amortized Analysis)
   2. Solving Recurrences & The Master Theorem
   3. Memory Layout, Call Stack Frames & Stack Limits
2. **Math & Number Theory**
   1. Modular Arithmetic
   2. GCD & LCM (Euclidean Algorithm)
   3. Binary & Modular Exponentiation
   4. Prime Numbers & Prime Factorization
   5. Sieve of Eratosthenes & Sieve of Divisors
   6. Combinatorics, Permutations & Factorials
3. **Bit Manipulation**
   1. Bitwise Operators & Idioms (Set, Clear, Toggle, Check Bit)
   2. XOR Properties (Single Number, Missing Number)
   3. Population Count (Brian Kernighan's Algorithm) & Counting Bits
   4. Bitmask Subset Enumeration

## 2. Core Array, Matrix & Sequence Patterns
1. **Subarrays & Running Accumulation**
   1. Printing & Enumerating Subarrays
   2. Carry Forward Technique (On-the-Fly Running Accumulation)
   3. Contribution Technique (Counting Element Contributions Across Subarrays)
2. **Prefix Sums & Difference Arrays**
   1. 1D Prefix Sums & Subarray Sum Counting
   2. 2D Prefix Sums (Submatrix Queries)
   3. Difference Arrays for Batch Range Updates
3. **Pointer Techniques**
   1. Two Pointers (Converging & Same-Direction)
   2. Fast and Slow Pointers (Floyd's Cycle Detection & Midpoint)
   3. Three Pointers (Dutch National Flag / 3-Way Partitioning)
4. **Sliding Window**
   1. Sliding Window — Fixed Size (Length == K)
   2. Sliding Window — Variable / Dynamic Size (Expand & Shrink)
5. **Kadane's Algorithm & Variants**
   1. Classic Maximum Sum Contiguous Subarray (Extend or Restart)
   2. Value-Transformation Kadane's (e.g., Flip Binary String: `0 -> +1`, `1 -> -1`)
   3. Condition-Based Restart Kadane's (Longest Negative, Strictly Increasing / Decreasing Subarray)
   4. Min/Max Tracking Kadane's (Maximum Product Subarray)
6. **Voting, In-Place & Shuffling Tricks**
   1. Boyer-Moore Voting Algorithm (Majority Element)
   2. In-Place Index Marking / Sign-Flipping (`O(1)` Space Visited Tracking) **(Extra)**
   3. Fisher-Yates Shuffle (`O(N)` Uniform In-Place Shuffling) **(Extra)**
7. **Matrix & Interval Techniques**
   1. Matrix Transformations (Transpose, 90° Rotation, Spiral Traversal) **(Extra)**
   2. Intervals & Sweep Line (Merging, Insertion, Scheduling, Peak Concurrency)

## 3. Searching & Sorting Algorithms
1. **Searching Algorithms**
   1. Linear Search
   2. Jump Search & Interpolation Search **(Extra)**
   3. Binary Search on Array (Exact Match, Lower Bound, Upper Bound, Rotated Sorted Array)
   4. Binary Search on Answer (Monotonic Predicate Optimization)
2. **Comparison-Based Sorting**
   1. Bubble Sort
   2. Selection Sort
   3. Insertion Sort
   4. Shell Sort (Gap-Based Insertion Sort) **(Extra)**
   5. Merge Sort (and Counting Inversions)
   6. Quick Sort (Lomuto & Hoare Partitioning)
   7. Heap Sort
   8. Timsort & Introsort (Built-In Hybrid Sorts in Python, Java & C++) **(Extra)**
   9. Custom Sort / Comparator-Based Sorting
3. **Non-Comparison & In-Place Index Sorting**
   1. Counting Sort
   2. Radix Sort (LSD)
   3. Bucket Sort
   4. Cyclic Sort (In-Place Index Placement for `1..N` / `0..N`)

## 4. String Algorithms
1. **Palindrome Algorithms**
   1. Expand Around Center
   2. Manacher's Algorithm (Linear-Time Longest Palindromic Substring)
2. **Substring & Pattern Matching**
   1. Rabin-Karp Algorithm (Rolling Hash)
   2. Knuth-Morris-Pratt (KMP) Algorithm (LPS / Failure Table)

## 5. Recursion, Divide & Conquer, Backtracking & Greedy
1. **Recursion & Runtime Mechanics**
   1. Linear Recursion (Pre-Work vs Post-Work) & Binary Branching
   2. Parameterized (Top-Down) vs Functional (Bottom-Up) Recursion
   3. Recursion on Arrays, Strings, Linked Lists & Binary Trees
   4. Multi-Value Returns & Tree Rerooting
   5. Recursive Descent Parsing & AST Evaluation
   6. Mutual, Indirect & Structural Recursion
   7. Tail Recursion, Tail Call Optimization (TCO), Continuation-Passing Style (CPS) & Trampolines
   8. Systematic Recursion-to-Iteration Conversion (Explicit Frame Stack)
   9. Functional Recursion (Folds / Catamorphisms, Unfolds / Anamorphisms & Fixed-Point / Z-Combinators)
2. **Divide & Conquer**
   1. Merge Sort & Inversion Counting
   2. Quickselect (Kth Smallest Element in Average `O(N)`)
   3. Binary Exponentiation
   4. Balanced Halving (`O(log N)` Stack Depth)
3. **Backtracking**
   1. Choose–Explore–Unchoose Decision Tree Pattern
   2. Subsets (Include / Exclude) & Duplicate Handling
   3. Combinations & Target-Sum Patterns
   4. Permutations (Visited Array vs In-Place Swapping)
   5. String Partitioning & Valid Structure Generation (Valid Parentheses)
   6. Constraint Satisfaction (N-Queens & Sudoku)
   7. Grid & Matrix DFS Backtracking
4. **Greedy & Heap-Based Patterns**
   1. Activity Selection / Interval Scheduling (Sort by End Time)
   2. Huffman Coding (Optimal Prefix-Free Codes)
   3. Fractional Knapsack
   4. Jump Game, Gas Station & Minimum Platforms
   5. Heap Patterns (Top K Elements, Two-Heap Streaming Median, Heap-Assisted Greedy)

## 6. Tree Algorithms
1. **Tree Traversals**
   1. Depth-First Traversals (Preorder, Inorder, Postorder — Recursive & Iterative)
   2. Breadth-First / Level-Order Traversal (Right Side View, Zigzag Level Order)
   3. Morris Inorder Traversal (`O(1)` Auxiliary Space)
2. **Tree Metrics & Paths**
   1. Height, Width & Diameter
   2. Root-to-Leaf Paths & Binary Tree Maximum Path Sum
3. **Construction, Serialization & Ancestors**
   1. Binary Tree Construction (Preorder + Inorder, Inorder + Postorder, Sorted Array to BST)
   2. Serialization & Deserialization of Binary Trees
   3. Ancestors & Lowest Common Ancestor (LCA) in Binary Trees & BSTs

## 7. Graph Algorithms
1. **Graph Traversals & Connectivity**
   1. Breadth-First Search (BFS) & Multi-Source BFS
   2. 0-1 BFS (Deque) & Bidirectional BFS **(Extra)**
   3. Depth-First Search (DFS — Recursive & Iterative)
   4. Connected Components & Flood Fill
2. **Cycles, Coloring & Ordering**
   1. Cycle Detection (Undirected & Directed Graphs, 3-Color DFS)
   2. Bipartite Graph Verification (2-Coloring) & General Graph Coloring (M-Coloring)
   3. Topological Sort (Kahn's BFS Algorithm & DFS Post-Order)
3. **Shortest Path Algorithms**
   1. Unweighted Shortest Path (BFS)
   2. Dijkstra's Algorithm (Priority Queue)
   3. Bellman-Ford Algorithm (Negative Weights & Negative Cycle Detection)
   4. Floyd-Warshall Algorithm (All-Pairs Shortest Paths)
4. **Minimum Spanning Tree (MST)**
   1. Kruskal's Algorithm (Edge Sorting + Union-Find)
   2. Prim's Algorithm (Priority Queue)
5. **Network Flow**
   1. Ford-Fulkerson Method
   2. Edmonds-Karp Algorithm

## 8. Dynamic Programming & Game Theory
1. **DP Foundations**
   1. Top-Down Memoization vs Bottom-Up Tabulation
   2. Minimal State Design & Space Optimization
2. **1D DP & Subsequences**
   1. 1D Linear DP (Climbing Stairs, House Robber, Coin Change)
   2. Longest Increasing Subsequence (LIS / Patience Sorting) & Russian Doll Envelopes
3. **2D DP & Grids**
   1. DP on Grids (Unique Paths, Min Path Sum, Triangle, Cherry Pickup, Dungeon Game)
   2. Catalan Numbers
4. **Knapsack Variations**
   1. 0/1 Knapsack & Space-Optimized Knapsack
   2. Unbounded Knapsack
5. **DP on Strings & Partition DP**
   1. DP on Strings (LCS, Edit Distance / Levenshtein, Word Break, Wildcard Matching, Distinct Subsequences)
   2. Partition / Interval DP (Burst Balloons, Minimum Cost to Cut a Stick, Palindrome Partitioning II)
6. **Advanced DP & Game Theory**
   1. DP on Trees
   2. DP on Graphs
   3. Digit DP
   4. Bitmask DP
   5. Game Theory Recursion (Minimax & Alpha-Beta Pruning)

## 9. Multi-Approach Technique Comparisons
1. **Maximum Subarray Sum**
   1. Positive/Negative numbers, Length == K: Sliding Window Fixed Size — `O(N)` time, `O(1)` space
   2. Positive numbers only, Sum <= K: Sliding Window Variable Size — `O(N)` time, `O(1)` space
   3. Positive/Negative numbers, Unconstrained Sum: Kadane's Algorithm — `O(N)` time, `O(1)` space
   4. Positive/Negative numbers, Sum <= K: Prefix Sum + Balanced BST (AVL/TreeSet) or Merge Sort — `O(N log N)` time
2. **Check Pair with Given Sum (Sorted Array, Distinct Elements)**
   1. Brute Force — `O(N^2)` time, `O(1)` space
   2. Binary Search — `O(N log N)` time, `O(1)` space
   3. Hash Set — `O(N)` time, `O(N)` space
   4. Two Pointers — `O(N)` time, `O(1)` space
3. **Generate / Print Valid Parentheses**
   1. Recursive Proactive Backtracking — `O(2^N)` time, `O(N)` space
   2. Recursive Reactive Backtracking — `O(2^N)` time, `O(N)` space
   3. Iterative Approach using Stack — `O(2^N)` time, `O(N)` space
   4. Dynamic Programming — `O(2^N)` time, `O(N)` space
4. **Find Minimum Possible Largest Element After B Operations**
   1. Min-Heap / Max-Heap + Greedy — `O(B log N)` time, `O(N)` space
   2. Binary Search on Answer + Greedy — `O(N log M)` time, `O(1)` space
