# Data Structures & Algorithms — Complete Topic Index

This document catalogs all Data Structures, Algorithms, and Problem-Solving Techniques covered across the DSA courses in this repository, combined with additional topics and patterns, plus an **Extra** section for important topics not yet present in the repo.

**Repository DSA Courses Indexed:**
1. [DSA Course](projects/techtoday/study/dsa/dsa-course.md) (Basic & Advanced)
2. [DSA My Course](projects/techtoday/study/dsa/dsa-my-course.md) (Units 1–5)
3. [DSA My Advanced Course](projects/techtoday/study/dsa/dsa-my-advanced-course.md) (Units 1–5)
4. [Recursion Course](projects/techtoday/study/dsa/recursion/recursion-course.md) (Units 1–8)

---

# Part 1: Data Structures

## 1. Linear Data Structures
1. **Arrays**
   1. 1D Arrays & Dynamic Arrays (Amortized O(1) Resizing)
   2. Subarrays (Total subarrays = `n * (n + 1) / 2`; Length = `end - start + 1`)
   3. 2D Arrays / Matrices & Grids
   4. Difference Arrays (O(1) Range Updates)
2. **Strings**
   1. Immutable vs Mutable String Construction (Avoiding O(N^2) Concatenation)
   2. Character Frequency Arrays & Maps
   3. Palindromes & Substrings
3. **Linked Lists**
   1. Singly Linked List (Traversal, In-Place Reversal, Merging, Partitioning, Rotation)
   2. Doubly Linked List & Multilevel Doubly Linked List Flattening
   3. Circular Linked List & Deep Copy with Random Pointer
   4. LRU Cache (Doubly Linked List + Hash Map in O(1))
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
   1. Internal Implementation using Array of Linked Lists (Separate Chaining)
   2. Collision Resolution (Separate Chaining & Open Addressing)
   3. Hashing Functions, Load Factor & Rehashing

## 3. Hierarchical & Tree Data Structures
1. **Binary Trees**
   1. Tree Terminology, Structure & Properties (Depth, Height, Balance, Diameter)
   2. Full, Complete & Perfect Binary Trees
2. **Binary Search Trees (BST)**
   1. Insertion, Search, Deletion & Validation
   2. Kth Smallest / Largest Element & BST-to-Sorted-DLL Conversion
3. **Balanced BSTs, Multiway Trees & Ordered Collections**
   1. AVL Tree (Height-Balanced BST with Rotations)
   2. Red-Black Tree
   3. Multiway Search Trees, B-Trees & B+ Trees
   4. TreeSet & TreeMap (Ordered Set / Map Wrappers)
4. **Heaps & Priority Queues**
   1. Min-Heap & Max-Heap
   2. O(N) Build-Heap (Bottom-Up Heapify)
   3. Top K Elements Pattern (Kth Largest, Top K Frequent, K Closest Points)
   4. Two-Heap Pattern (Streaming Median)
5. **Advanced Trees & Range Query Structures**
   1. Trie (Prefix Tree, Autocomplete, Search Suggestions, TrieSet & TrieMap)
   2. Bitwise Trie (Maximum XOR of Two Numbers)
   3. Segment Tree (Iterative & Recursive, Mutable Range Queries)
   4. Fenwick Tree / Binary Indexed Tree (BIT)

## 4. Graph & Set-Partition Data Structures
1. **Disjoint Set Union (DSU / Union-Find)**
   1. Path Compression & Union by Rank / Size
2. **Graphs**
   1. Adjacency List (Unweighted & Weighted)
   2. Adjacency Matrix
   3. Implicit Graphs (2D Grids)
   4. Graph Types (Directed, Undirected, Weighted, DAG, Bipartite Graphs)

## 5. Custom & Composite Design Data Structures
1. **Cache & History Structures**
   1. LRU Cache (Doubly Linked List + Hash Map in O(1))
   2. LFU Cache (Frequency Buckets + Doubly Linked List + Hash Map in O(1))
   3. Snapshot Array (Versioned Array with Binary Search)
2. **Composite System Structures**
   1. Design Circular Queue & Design Circular Deque
   2. Binary Search Tree Iterator
   3. Design Twitter (Hash Map + Linked List + Heap)

---

# Part 2: Algorithms & Techniques (Patterns)

## 1. Foundations & Complexity Analysis
1. **Time & Space Complexity Analysis**
   1. Big-O, Best / Average / Worst Case & Amortized Analysis
   2. Solving Recurrences & The Master Theorem
   3. Memory Layout, Call Stack Frames & Stack Limits

## 2. Array, Subarray & Sequence Techniques
1. **Subarrays**
   1. Printing & Enumerating Subarrays
   2. Carry Forward Technique (On-the-Fly Running Accumulation)
   3. Contribution Technique (Counting Element Contributions Across Subarrays)
2. **Prefix Sums & Difference Arrays**
   1. 1D Prefix Sums & Subarray Sum Counting
   2. 2D Prefix Sums (Submatrix Queries)
   3. Difference Arrays for Batch Range Updates
3. **Sliding Window**
   1. Sliding Window — Fixed Size (Length == K)
   2. Sliding Window — Variable / Dynamic Size (Shrink & Expand)
4. **Pointer Techniques**
   1. Two Pointers (Converging & Same-Direction)
   2. Fast and Slow Pointers (Floyd's Cycle Detection & Linked List Midpoint)
   3. Three Pointers (Dutch National Flag / 3-Way Partitioning)
5. **Intervals & Sweep Line**
   1. Merging Overlapping Intervals & Interval Insertion
   2. Interval Scheduling & Peak Concurrency (Sweep Line)
6. **Kadane's Algorithm & Variants**
   1. Classic Maximum Sum Contiguous Subarray (Extend or Restart)
   2. Value-Transformation Kadane's (e.g., Flip Binary String: `0 -> +1`, `1 -> -1`)
   3. Condition-Based Restart Kadane's (Longest Negative Subarray, Max Sum of Strictly Increasing / Decreasing Subarray)
   4. Min/Max Tracking Kadane's (Maximum Product Subarray)
7. **Majority Element & Voting Algorithms**
   1. Boyer-Moore Voting Algorithm

## 3. Searching & Sorting Algorithms
1. **Searching & Binary Search**
   1. Linear Search
   2. Binary Search on Array (Exact Match, Lower Bound & Upper Bound)
   3. Search in Rotated Sorted Array
   4. Binary Search on Answer (Monotonic Predicate / Optimization)
2. **Comparison-Based Sorting**
   1. Bubble Sort
   2. Selection Sort
   3. Insertion Sort
   4. Merge Sort (and Counting Inversions)
   5. Quick Sort (Lomuto & Hoare Partitioning)
   6. Heap Sort
   7. Custom Sort / Comparator-Based Sorting
3. **Non-Comparison & In-Place Index Sorting**
   1. Counting Sort
   2. Radix Sort (LSD)
   3. Bucket Sort
   4. Cyclic Sort (In-Place Index Placement for `1..N` / `0..N` Missing & Duplicate Problems)

## 4. String Algorithms
1. **Substring & Pattern Matching**
   1. Knuth-Morris-Pratt (KMP) Algorithm (LPS / Failure Table)
   2. Rabin-Karp Algorithm (Rolling Hash)
2. **Palindrome Algorithms**
   1. Expand Around Center
   2. Manacher's Algorithm (Linear-Time Longest Palindromic Substring)

## 5. Recursion, Backtracking & Divide and Conquer
1. **Recursion Fundamentals & Advanced Mechanics**
   1. Linear Recursion (Pre-Work vs Post-Work) & Binary Branching
   2. Parameterized (Top-Down) vs Functional (Bottom-Up) Recursion
   3. Recursion on Arrays, Strings, Linked Lists & Binary Trees
   4. Multi-Value Returns & Tree Rerooting
   5. Recursive Descent Parsing & AST Evaluation
   6. Mutual, Indirect & Structural Recursion
   7. Tail Recursion, Tail Call Optimization (TCO), Continuation-Passing Style (CPS) & Trampolines
   8. Systematic Recursion-to-Iteration Conversion (Explicit Frame Stack)
   9. Functional Recursion (Folds / Catamorphisms, Unfolds / Anamorphisms & Fixed-Point / Z-Combinators)
2. **Backtracking**
   1. Choose–Explore–Unchoose Decision Tree Pattern
   2. Subsets (Include / Exclude) & Duplicate Handling
   3. Combinations & Target-Sum Patterns
   4. Permutations (Visited Array vs In-Place Swapping)
   5. String Partitioning & Valid Structure Generation (Valid Parentheses)
   6. Constraint Satisfaction (N-Queens & Sudoku)
   7. Grid & Matrix DFS Backtracking
3. **Divide & Conquer**
   1. Merge Sort & Inversion Counting
   2. Quickselect (Kth Smallest Element in Average O(N))
   3. Binary Exponentiation
   4. Balanced Halving (O(log N) Stack Depth)

## 6. Greedy Algorithms & Dynamic Programming
1. **Greedy Algorithms**
   1. Activity Selection / Interval Scheduling (Sort by End Time)
   2. Huffman Coding (Optimal Prefix-Free Codes)
   3. Jump Game, Gas Station & Minimum Platforms
   4. Fractional Knapsack
   5. Heap-Assisted Greedy Optimization (Task Scheduler, Refueling Stops)
2. **Dynamic Programming (DP)**
   1. Top-Down Memoization vs Bottom-Up Tabulation & Minimal State Design
   2. 1D DP (Climbing Stairs, House Robber, Coin Change)
   3. 2D DP & DP on Grids (Unique Paths, Min Path Sum, Triangle, Cherry Pickup, Dungeon Game, Catalan Numbers)
   4. Knapsack Variations (0/1 Knapsack, Unbounded Knapsack, Space-Optimized Knapsack)
   5. Subsequences (Longest Increasing Subsequence / Patience Sorting, Russian Doll Envelopes)
   6. Partition / Interval DP (Burst Balloons, Minimum Cost to Cut a Stick, Palindrome Partitioning II)
   7. DP on Strings (Longest Common Subsequence, Edit Distance / Levenshtein, Word Break, Wildcard Matching, Distinct Subsequences)
   8. DP on Trees
   9. DP on Graphs
   10. Digit DP
   11. Bitmask DP
   12. Game Theory Recursion (Minimax & Alpha-Beta Pruning)

## 7. Tree & Graph Algorithms
1. **Tree Algorithms**
   1. Depth-First Traversals (Preorder, Inorder, Postorder — Recursive & Iterative)
   2. Breadth-First / Level-Order Traversal (Right Side View, Zigzag Level Order)
   3. Morris Inorder Traversal (O(1) Auxiliary Space)
   4. Binary Tree Construction (Preorder + Inorder, Inorder + Postorder, Sorted Array to BST) & Serialization / Deserialization
   5. Height, Width, Diameter, Root-to-Leaf Paths & Maximum Path Sum
   6. Ancestors & Lowest Common Ancestor (LCA) in Binary Trees & BSTs
2. **Graph Traversals & Connectivity**
   1. Breadth-First Search (BFS) & Multi-Source BFS
   2. Depth-First Search (DFS — Recursive & Iterative)
   3. Connected Components & Flood Fill
   4. Cycle Detection (Undirected & Directed Graphs, 3-Color DFS)
   5. Bipartite Graph Verification (2-Coloring) & General Graph Coloring (M-Coloring)
   6. Topological Sort (Kahn's BFS Algorithm & DFS Post-Order)
3. **Shortest Path Algorithms**
   1. Unweighted Shortest Path (BFS)
   2. Dijkstra's Algorithm (Priority Queue)
   3. Bellman-Ford Algorithm (Negative Edge Weights & Negative Cycle Detection)
   4. Floyd-Warshall Algorithm (All-Pairs Shortest Paths)
4. **Minimum Spanning Tree (MST)**
   1. Kruskal's Algorithm (Edge Sorting + Union-Find)
   2. Prim's Algorithm (Priority Queue)
5. **Network Flow**
   1. Ford-Fulkerson Method
   2. Edmonds-Karp Algorithm

## 8. Bit Manipulation & Mathematics
1. **Bit Manipulation**
   1. Bitwise Operators & Bit Idioms (Set, Clear, Toggle, Check Bit)
   2. XOR Properties (Single Number, Missing Number)
   3. Population Count (Brian Kernighan's Algorithm) & Counting Bits
   4. Bitmask Subset Enumeration
2. **Math & Number Theory**
   1. Modular Arithmetic
   2. GCD & LCM (Euclidean Algorithm)
   3. Exponentiation (Binary & Modular Exponentiation)
   4. Prime Numbers & Prime Factorization
   5. Sieve of Eratosthenes & Sieve of Divisors
   6. Combinatorics, Permutations & Factorials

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

---

# Part 3: Extra Topics (Not Currently Present in This Repo)

## 1. Extra Data Structures
1. **Skip List** — Probabilistic multi-level linked list supporting O(log N) search, insert, and delete.
2. **Sparse Table** — Static range query structure answering idempotent queries (RMQ, GCD) in O(1) time after O(N log N) preprocessing.
3. **Advanced Segment Trees** — Lazy Propagation Segment Tree (range updates), Persistent Segment Tree (versioned history), and Dynamic / Implicit Segment Tree.
4. **Treap & Splay Tree** — Randomized BST+Heap hybrid (Treap) and self-adjusting BST with amortized O(log N) access (Splay Tree).
5. **Rope Data Structure** — Balanced tree of string chunks for fast concatenation, splitting, and editing of very large strings.
6. **Suffix Structures** — Suffix Tree, Suffix Array, and Suffix Automaton for advanced substring queries.
7. **Compressed Tries** — Radix Tree (Patricia Trie) and Ternary Search Tree (TST).
8. **Probabilistic Data Structures** — Bloom Filter (approximate membership), Count-Min Sketch (frequency estimation), and HyperLogLog (cardinality estimation).
9. **Spatial Data Structures** — KD-Tree, Quadtree, Octree, and R-Tree for nearest-neighbor and geometric range queries.
10. **Advanced Heaps** — Fibonacci Heap, Binomial Heap, and Pairing Heap (O(1) amortized decrease-key / merge).
11. **Dynamic Trees** — Link-Cut Tree and Euler Tour Tree for dynamic forest connectivity and path queries.
12. **Wavelet Tree** — Compact structure for range quantile (kth smallest in subarray) and range frequency queries.

## 2. Extra Algorithms & Techniques
1. **Advanced String Algorithms**
   1. Z-Algorithm (Linear-Time Pattern Matching & Prefix-Substring Matching)
   2. Aho-Corasick Algorithm (Multi-Pattern Dictionary Matching Automaton)
   3. Boyer-Moore String Search Algorithm (Bad-Character & Good-Suffix Heuristics)
   4. Suffix Array Construction & Kasai's LCP Array Algorithm
2. **Advanced Graph Algorithms**
   1. Strongly Connected Components (Tarjan's & Kosaraju's Algorithms)
   2. Bridges & Articulation Points (Tarjan's Low-Link Algorithm)
   3. Eulerian Path & Circuit (Hierholzer's Algorithm)
   4. Hamiltonian Path & Traveling Salesperson Problem (Held-Karp DP)
   5. 2-SAT (Boolean Satisfiability via Implication Graph SCCs)
   6. A* Search, Bidirectional BFS & 0-1 BFS (Deque Shortest Path)
   7. Johnson's Algorithm (All-Pairs Shortest Paths on Sparse Graphs with Negative Weights)
   8. Dinic's Algorithm & Min-Cost Max-Flow (MCMF)
   9. Maximum Bipartite Matching (Hopcroft-Karp & Hungarian / Kuhn-Munkres Algorithm)
3. **Advanced Tree Algorithms**
   1. Binary Lifting (O(log N) LCA & Kth Ancestor Queries)
   2. Euler Tour Technique (Flattening Trees for Subtree Range Queries)
   3. Heavy-Light Decomposition (HLD) for Path Queries & Updates
   4. Centroid Decomposition (Divide & Conquer on Trees)
   5. Small-to-Large Merging (DSU on Tree / Sack)
4. **Offline & Square-Root Query Techniques**
   1. Square Root Decomposition (Block Decomposition)
   2. Mo's Algorithm (Offline Range Query Reordering)
   3. Coordinate Compression
5. **Dynamic Programming Optimizations**
   1. Convex Hull Trick (CHT) & Li Chao Tree
   2. Divide & Conquer DP Optimization
   3. Knuth's DP Optimization
   4. Monotonic Queue / Sliding Window DP Optimization
   5. Sum Over Subsets (SOS) DP & Broken Profile DP
6. **Advanced Math, Number Theory & Linear Algebra**
   1. Extended Euclidean Algorithm & Modular Multiplicative Inverse
   2. Chinese Remainder Theorem (CRT)
   3. Matrix Exponentiation (Solving Linear Recurrences in O(k^3 log N))
   4. Fast Fourier Transform (FFT) & Number Theoretic Transform (NTT) for Polynomial Multiplication
   5. Inclusion-Exclusion Principle & Möbius Inversion
   6. Lucas's Theorem (Large Combinations Modulo Prime)
   7. Miller-Rabin Primality Test & Pollard's Rho Integer Factorization
   8. Gaussian Elimination & XOR Linear Basis
7. **Computational Geometry**
   1. Orientation, Cross Product & Line Segment Intersection
   2. Convex Hull (Graham Scan & Andrew's Monotone Chain)
   3. Closest Pair of Points (Divide & Conquer)
   4. Rotating Calipers & Shoelace Polygon Area Formula
8. **Combinatorial Game Theory**
   1. Nim Game & Sprague-Grundy Theorem (Grundy Numbers / Nimbers)
9. **Randomized & Streaming Algorithms**
   1. Fisher-Yates Shuffle
   2. Reservoir Sampling
   3. Monte Carlo vs Las Vegas Algorithms
10. **Additional Searching & Sorting Algorithms**
    1. Ternary Search (Unimodal Functions)
    2. Exponential Search & Interpolation Search
    3. External Merge Sort (K-Way Disk Sort), Timsort, Introsort & Shell Sort
