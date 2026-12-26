<!--
Source: dsa-a2z-course.html
Title: DSA A2Z Course | TechToday
Description: All 495 items of the A2Z DSA sheet in order: programming basics, patterns, sorting, arrays, hashing, binary search, strings, recursion, linked lists, bits, greedy, sliding window, stacks, trees, heaps, graphs, dynamic programming, tries and number theory.
Theme-color: #0b0d10
Stylesheets: dsa-study.css, ../../site-header.css
Scripts: dsa-a2z-walk.js, dsa-study.js
Body-class: is-all is-a2z
Back-href: dsa-courses.html
Back-label: DSA Courses
Footer: DSA A2Z Course
-->

Navigation: [TechToday](../../index.html) · [← DSA Courses](dsa-courses.html)

<a id="dsa-a2z-course"></a>

# DSA A2Z

Follow Striver’s A2Z DSA Sheet from the first loop to graphs, dynamic programming and number theory, in the same order and with the same units. Open any topic, solution or animation: every solution is written in JavaScript and Python, and every animation replays a real run of that code line by line.

<a id="table-of-contents"></a>

## Table of Contents

*Unit 1 — Beginner Problems*

1. [Fundamentals of Programming](#1-fundamentals-of-programming)
2. [Language Basics](#2-language-basics)
3. [Logic Building (Patterns)](#3-logic-building-patterns)
4. [Patterns](#4-patterns)
5. [Time Complexity](#5-time-complexity)
6. [Standard Libraries & Collections](#6-standard-libraries-collections)
7. [Concept Basics](#7-concept-basics)
8. [Basic Maths](#8-basic-maths)
9. [Basic Arrays](#9-basic-arrays)
10. [Basic Hashing](#10-basic-hashing)
11. [Basic Strings](#11-basic-strings)
12. [Basic Recursion](#12-basic-recursion)

*Unit 2 — Sorting*

13. [Algorithms](#13-algorithms)

*Unit 3 — Arrays*

14. [Arrays: Fundamentals](#14-arrays-fundamentals)
15. [Arrays: Logic Building](#15-arrays-logic-building)
16. [FAQs(Medium)](#16-faqs-medium)
17. [FAQs(Hard)](#17-faqs-hard)

*Unit 4 — Hashing*

18. [Hashing: Theory](#18-hashing-theory)
19. [Hashing: FAQs](#19-hashing-faqs)

*Unit 5 — Binary Search*

20. [Binary Search: Fundamentals](#20-binary-search-fundamentals)
21. [Binary Search: Logic Building](#21-binary-search-logic-building)
22. [On answers](#22-on-answers)
23. [Binary Search: FAQs](#23-binary-search-faqs)
24. [2D Arrays](#24-2d-arrays)

*Unit 6 — Strings (Basic and Medium)*

25. [Parentheses](#25-parentheses)
26. [String Conversions](#26-string-conversions)
27. [Substring Problems](#27-substring-problems)

*Unit 7 — Recursion*

28. [Implementation Problems](#28-implementation-problems)
29. [Subsequence Pattern Problems](#29-subsequence-pattern-problems)
30. [Recursion: FAQs (Medium)](#30-recursion-faqs-medium)
31. [Recursion: Hard](#31-recursion-hard)
32. [Recursion: FAQs (Hard)](#32-recursion-faqs-hard)

*Unit 8 — Linked-List*

33. [Fundamentals (Single LL)](#33-fundamentals-single-ll)
34. [Fundamentals (Doubly LL)](#34-fundamentals-doubly-ll)
35. [Linked-List: Logic Building](#35-linked-list-logic-building)
36. [Linked-List: FAQs (Medium)](#36-linked-list-faqs-medium)
37. [Linked-List: FAQs (Hard)](#37-linked-list-faqs-hard)
38. [FAQS (DLL)](#38-faqs-dll)

*Unit 9 — Bit Manipulation*

39. [Bit Manipulation: Theory](#39-bit-manipulation-theory)
40. [Bit Fundamentals](#40-bit-fundamentals)
41. [Bit Manipulation: Problems](#41-bit-manipulation-problems)

*Unit 10 — Greedy Algorithms*

42. [Easy](#42-easy)
43. [Scheduling and Interval Problems](#43-scheduling-and-interval-problems)
44. [Greedy Algorithms: Hard](#44-greedy-algorithms-hard)

*Unit 11 — Sliding Window / 2 Pointer*

45. [Pattern and Template](#45-pattern-and-template)
46. [Constant Window](#46-constant-window)
47. [Longest and Smallest Window Problems](#47-longest-and-smallest-window-problems)
48. [Counting Subarrays / Substrings Problems](#48-counting-subarrays-substrings-problems)

*Unit 12 — Stack / Queues*

49. [Implementation](#49-implementation)
50. [Prefix, Infix and Postfix Conversions](#50-prefix-infix-and-postfix-conversions)
51. [Monotonic Stack](#51-monotonic-stack)
52. [Stack / Queues: FAQs](#52-stack-queues-faqs)

*Unit 13 — Binary Trees*

53. [Theory/Traversals](#53-theory-traversals)
54. [Binary Trees: Medium Problems](#54-binary-trees-medium-problems)
55. [Binary Trees: FAQs](#55-binary-trees-faqs)
56. [Construction Problems](#56-construction-problems)
57. [Traversal in Constant Space](#57-traversal-in-constant-space)

*Unit 14 — Binary Search Trees*

58. [Theory and Basics](#58-theory-and-basics)
59. [Medium](#59-medium)
60. [Binary Search Trees: FAQs](#60-binary-search-trees-faqs)

*Unit 15 — Heaps*

61. [Theory and Implementation](#61-theory-and-implementation)
62. [Heaps: FAQs](#62-heaps-faqs)

---

<a id="unit-1"></a>

## Unit 1 — Beginner Problems

Think in steps, learn one language well, then practise loops, digits, small arrays, counting and first recursion.

---

<a id="1-fundamentals-of-programming"></a>

## 1. Fundamentals of Programming

### Theory

Before any algorithm, you need a way of working: understand the problem, plan the steps, check the plan by hand, and only then write code. This topic builds that habit.

1. **Input, process, output.** Every program takes something in, changes it, and gives something back.
2. **Sequence, choice, repetition.** Every program you will ever write is built from only these three.
3. **Plan before typing.** A mistake on paper costs seconds; the same mistake in code costs an hour.
4. **Small examples first.** If you cannot solve `[3, 1, 2]` by hand, you cannot explain it to a computer.

<a id="1-fundamentals-of-programming-breaking-the-myth"></a>

#### Breaking The Myth

Most fears about programming come from ideas that are simply not true.

1. **"You must be good at maths."** Most problems need counting, comparing and careful steps. The rest is learned on the way.
2. **"Good programmers write it right the first time."** They write a simple version, test it, and improve it.
3. **"You must remember everything."** You must recognise patterns. Exact names can be looked up.
4. **"I am too slow for this."** Speed comes from having seen a pattern before, so it grows with practice.
5. **"Watching solutions is practice."** Only writing your own attempt, even a wrong one, builds the skill.

<a id="1-fundamentals-of-programming-programming-and-what-are-computers"></a>

#### Programming and What Are Computers?

A computer is a very fast, very literal worker. It follows instructions exactly and never guesses what you meant.

1. **Memory** holds values while the program runs. A variable is a named box in memory.
2. **The processor** reads one instruction at a time: add, compare, copy, jump.
3. **Storage** keeps data after the power goes off, but is much slower than memory.
4. **A programming language** lets you write for people. A compiler or interpreter turns it into processor instructions.
5. **Speed has a limit.** Plan with about `10^8` simple steps per second. This one number decides which algorithms are fast enough.

```text
your code  ->  compiler / interpreter  ->  machine instructions  ->  processor
                                                                       |
                                              variables live here -> memory
```

<a id="1-fundamentals-of-programming-how-to-think-like-a-programmer"></a>

#### How to Think Like a Programmer

Use the same six steps for every problem in this course.

1. **Restate** the problem in one sentence of your own. Name the input and the output.
2. **Work a small example by hand** and watch what you actually do.
3. **Write those actions down** as numbered steps. This is already the algorithm.
4. **Start with the simple solution**, even if it is slow. It gives correct answers to compare with.
5. **Find the repeated work.** Ask what you calculate more than once, and store it.
6. **Test the edges**: empty input, one item, all equal, already sorted, negative numbers.

> **Analogy** 🧱
>
> **Picture it — a recipe for someone who has never cooked**
>
> "Add some salt" is not an instruction for a computer. "Add 5 grams, stir 10 times" is. When your steps are so exact that nobody can misread them, you have an algorithm.

<a id="1-fundamentals-of-programming-flowcharts-and-pseudocode"></a>

#### Flowcharts and Pseudocode

Both describe a plan without the rules of a language. Use a flowchart to see the paths, and pseudocode to get close to real code.

1. **Oval**: start or end.
2. **Parallelogram**: input or output.
3. **Rectangle**: a calculation.
4. **Diamond**: a yes/no question with two exits.
5. **An arrow back up**: a loop. Always check that something inside changes the answer of its diamond.

```text
Pseudocode: largest of three numbers

READ a, b, c
largest = a
IF b > largest THEN largest = b
IF c > largest THEN largest = c
PRINT largest
```

<a id="1-fundamentals-of-programming-flowchart-problem-solving"></a>

#### Flowchart Problem-Solving

Take one problem all the way: is a year a leap year? The rule has three questions, and their order matters.

```text
        ( start: year )
               |
     < divisible by 400? > -- yes --> [ leap ]
               | no
     < divisible by 100? > -- yes --> [ not leap ]
               | no
     < divisible by 4? >   -- yes --> [ leap ]
               | no
          [ not leap ]
```

Each diamond becomes one `if`. Ask the most special question first, so that later questions can rely on it.

```javascript
function isLeapYear(year) {
    if (year % 400 === 0) return true;
    if (year % 100 === 0) return false;
    return year % 4 === 0;
}

console.log(isLeapYear(1900));  // false
console.log(isLeapYear(2000));  // true
console.log(isLeapYear(2024));  // true
```

```python
def is_leap_year(year):
    if year % 400 == 0:
        return True
    if year % 100 == 0:
        return False
    return year % 4 == 0

print(is_leap_year(1900))  # False
print(is_leap_year(2000))  # True
print(is_leap_year(2024))  # True
```

> **Interactive animation:** `code 1-c1`

<a id="1-fundamentals-of-programming-dry-runs-edge-cases-and-debugging"></a>

#### Dry Runs, Edge Cases and Debugging

A dry run means playing the computer: write every variable in a column and follow the code line by line.

```text
largest of [4, 9, 2]

step        i   value   largest
start       -     -        4
loop        1     9        9     (9 > 4, so it changes)
loop        2     2        9     (2 > 9 is false)
answer                     9
```

1. **Dry run the smallest interesting input**, usually three items.
2. **List the edge cases before running**: empty, one item, duplicates, negative values, the largest allowed size.
3. **Debug by halving.** Print a value in the middle. If it is right, the bug is later; if it is wrong, the bug is earlier.
4. **Change one thing at a time**, otherwise you will not know what fixed it.
5. **Read the error message from the top.** It names the line and the reason.

> **Warning**
>
> The most common bug in this whole course is being off by one: starting at `1` instead of `0`, or using `<=` instead of `<`. Check the first and the last pass of every loop by hand.

<a id="1-fundamentals-of-programming-programming-languages-and-choosing-a-path"></a>

#### Programming Languages and Choosing a Path

The algorithms do not depend on the language. Choose one, stay with it, and use it for every problem.

1. **C++**: the fastest, with a rich library (the STL). The usual choice for competitive programming.
2. **Java**: strict types and clear structure, common in large companies.
3. **Python**: the shortest code, so you can focus on the idea. Slower, but accepted in most interviews.
4. **JavaScript**: the natural choice if you build for the web. It has maps, sets and sorting, but no built-in heap.

> **Tip**
>
> Pick the language you already use at work or in your studies. Changing language in the middle costs far more time than any language saves.

> **Key idea**
>
> Understand, plan, dry run, code, test the edges. If you skip the plan, you pay for it in debugging.

---

<a id="2-language-basics"></a>

## 2. Language Basics

### Theory

The sheet starts with the basics of three languages. You need only **one** of them to follow the course. Learn the same nine things in it: input and output, data types, `if`, `switch`, arrays and strings, `for`, `while`, functions, and how values are passed to functions.

> **Tip**
>
> Read the section of your own language carefully and skip the other two. All algorithm problems later in this course are solved in JavaScript and Python.

<a id="2-language-basics-learn-c"></a>

#### Learn C++

C++ is compiled: a compiler turns the whole program into machine code before it runs. Every variable has a fixed type.

1. `int` holds about `2 * 10^9`. Use `long long` for anything larger, such as sums.
2. `cin` reads, `cout` prints. Use `"\n"` instead of `endl` in loops, because `endl` is slow.
3. A parameter is a **copy** unless you add `&`. With `&` the function works on the original.

```cpp
#include <iostream>
#include <string>
#include <vector>
using namespace std;

// copy: the caller does not see the change
void addOneToCopy(int x) { x++; }
// reference: the caller sees the change
void addOneToOriginal(int& x) { x++; }

string grade(int marks) {
    if (marks >= 80) return "A";
    else if (marks >= 50) return "B";
    return "C";
}

int main() {
    int age = 21;
    long long big = 3000000000LL;
    double price = 9.5;
    char letter = 'k';
    string name = "Asha";
    cout << age << " " << big << " " << price << " " << letter << " " << name << "\n";  // 21 3000000000 9.5 k Asha
    cout << grade(65) << "\n";  // B

    int day = 2;
    switch (day) {
        case 1: cout << "Monday" << "\n"; break;
        case 2: cout << "Tuesday" << "\n"; break;  // Tuesday
        default: cout << "Another day" << "\n";
    }

    vector<int> marks = {70, 85, 90};
    int total = 0;
    for (int i = 0; i < (int)marks.size(); i++) total += marks[i];
    cout << total << "\n";  // 245

    int n = 3;
    while (n > 0) n--;
    cout << n << "\n";  // 0

    int a = 5, b = 5;
    addOneToCopy(a);
    addOneToOriginal(b);
    cout << a << " " << b << "\n";  // 5 6
}
```

> **Warning**
>
> A `switch` case without `break` continues into the next case. An `int` that grows past its limit wraps around silently and gives a wrong, often negative, result.

<a id="2-language-basics-learn-java"></a>

#### Learn Java

Java is compiled to bytecode that runs on a virtual machine. All code lives inside classes, and a program starts in `main`.

1. Whole numbers are `int` or `long`. Write `3_000_000_000L` for a `long` value.
2. Compare text with `.equals()`. The operator `==` compares whether two variables point to the same object.
3. Java always passes a **copy of the value**. For an array or object that value is a reference, so the function can change its contents.

```java
public class Main {
    static void addOne(int x) { x++; }
    static void changeFirst(int[] values) { values[0] = 99; }

    static String grade(int marks) {
        if (marks >= 80) return "A";
        else if (marks >= 50) return "B";
        return "C";
    }

    public static void main(String[] args) {
        int age = 21;
        long big = 3_000_000_000L;
        double price = 9.5;
        char letter = 'k';
        String name = "Asha";
        System.out.println(age + " " + big + " " + price + " " + letter + " " + name);  // 21 3000000000 9.5 k Asha
        System.out.println(grade(65));  // B

        int day = 2;
        switch (day) {
            case 1: System.out.println("Monday"); break;
            case 2: System.out.println("Tuesday"); break;  // Tuesday
            default: System.out.println("Another day");
        }

        int[] marks = {70, 85, 90};
        int total = 0;
        for (int i = 0; i < marks.length; i++) total += marks[i];
        System.out.println(total);  // 245

        int n = 3;
        while (n > 0) n--;
        System.out.println(n);  // 0

        int a = 5;
        addOne(a);
        changeFirst(marks);
        System.out.println(a + " " + marks[0]);  // 5 99
        System.out.println("hi".equals("h" + "i"));  // true
    }
}
```

> **Warning**
>
> An array has `.length`, a `String` has `.length()`, and a list has `.size()`. Mixing them up is the most common compile error for beginners.

<a id="2-language-basics-learn-python"></a>

#### Learn Python

Python is interpreted and decides types while running. Indentation is part of the language: it marks which lines belong together.

1. Whole numbers never overflow. `/` gives a decimal number, `//` rounds down.
2. `range(a, b)` includes `a` and stops **before** `b`.
3. A function receives a reference to the object. Changing a list inside is visible outside; assigning a new value to the name is not.

```python
def add_one(x):
    x += 1              # only the local name changes

def change_first(values):
    values[0] = 99      # the list itself changes

def grade(marks):
    if marks >= 80:
        return "A"
    elif marks >= 50:
        return "B"
    return "C"

age, big, price, name = 21, 3_000_000_000, 9.5, "Asha"
print(age, big, price, name)  # 21 3000000000 9.5 Asha
print(grade(65))  # B
print(7 / 2, 7 // 2, 7 % 2)  # 3.5 3 1

day = 2
match day:
    case 1: print("Monday")
    case 2: print("Tuesday")  # Tuesday
    case _: print("Another day")

marks = [70, 85, 90]
total = 0
for m in marks:
    total += m
print(total)  # 245

n = 3
while n > 0:
    n -= 1
print(n)  # 0

a = 5
add_one(a)
change_first(marks)
print(a, marks[0])  # 5 99
```

> **Warning**
>
> `-7 // 2` is `-4` in Python, because `//` rounds towards minus infinity. C++, Java and JavaScript's `Math.trunc` give `-3`.

> **Key idea**
>
> Input, types, `if`, `switch`, arrays, loops, functions, passing values. When you can write these nine without looking them up, you are ready for the next topic.

---

<a id="3-logic-building-patterns"></a>

## 3. Logic Building (Patterns)

### Theory

Pattern problems are the best training for nested loops. You learn to connect **row number** with **what to print**, and that skill returns in every matrix and DP problem.

1. **The outer loop is the row.** It runs once per line.
2. **The inner loop is the column.** It prints the symbols of that line.
3. **Find the formula.** Write the count of symbols for row `0, 1, 2` and read off the rule in terms of `i` and `n`.
4. **Print a line break after each row**, outside the inner loop.

> **Analogy** 🧱
>
> **Picture it — a cinema**
>
> The outer loop walks from row to row. The inner loop walks along the seats of one row. Before entering a row you must know one thing: how many seats it has.

<a id="3-logic-building-patterns-easy-and-medium"></a>

#### Easy and Medium

For most patterns a small table gives you the answer. Example: a pyramid with `n = 4`.

```text
row i   spaces   stars
  0       3        1
  1       2        3
  2       1        5
  3       0        7
rule    n-i-1    2i+1
```

1. **Rows that grow**: count is `i + 1`.
2. **Rows that shrink**: count is `n - i`.
3. **Centred shapes**: first spaces, then symbols, and nothing after them.
4. **Letters**: start at the code of `A` and add the column number.

```javascript
function pyramid(n) {
    for (let i = 0; i < n; i++) {
        const spaces = " ".repeat(n - i - 1);
        const stars = "*".repeat(2 * i + 1);
        console.log(spaces + stars);
    }
}

pyramid(3);
//   *
//  ***
// *****
```

```python
def pyramid(n):
    for i in range(n):
        spaces = " " * (n - i - 1)
        stars = "*" * (2 * i + 1)
        print(spaces + stars)

pyramid(3)
#   *
#  ***
# *****


```

> **Interactive animation:** `code 3-c1`

<a id="3-logic-building-patterns-hard"></a>

#### Hard

Harder patterns are made of simple ones, or they follow a rule per cell.

1. **Split the shape.** A diamond is a pyramid plus an upside-down pyramid. A butterfly is two halves with a gap.
2. **Use symmetry.** For the lower half, run the row number backwards: `stars = i <= n ? i : 2n - i`.
3. **Ask per cell.** For borders and number rings, loop over all cells and decide by position, for example "is this cell on the edge?"
4. **Use distance.** In a ring pattern the value depends on the distance to the nearest edge: `min(top, left, bottom, right)`.

> **Tip**
>
> Write the picture for `n = 3` and for `n = 4`. One size alone often fits several wrong formulas.

> **Warning**
>
> Trailing spaces are invisible but can fail an exact comparison. Print spaces only on the left side of the symbols.

> **Key idea**
>
> Rows outside, columns inside, one formula for each part of the row.

---

<a id="4-patterns"></a>

## 4. Patterns

### Theory

Here are the 22 shapes of the sheet. All of them come from the same method, so do not memorise any of them: find the rule for one row, or the rule for one cell.

1. **Rule per row**: how many spaces, how many symbols? Works for triangles, pyramids and butterflies.
2. **Rule per cell**: what does the position `(i, j)` contain? Works for borders, chessboards and rings.
3. **Mirror the row number** when the lower half repeats the upper half: `level = row < n ? row : 2n - 1 - row`.
4. **Keep a counter outside** the loops when values continue from row to row.

> **Analogy** 🧱
>
> **Picture it — knitting**
>
> You finish one row before you start the next, and you can never go back up. So you must know the whole row, spaces included, before you begin it.

<a id="4-patterns-how-to-approach-a-new-shape"></a>

#### How to approach a new shape

1. Copy the shape for `n = 4` on paper and number the rows from `0`.
2. Write a table: row, spaces, symbols. Read the formula from the differences between rows.
3. If the differences are constant, the formula is `a * i + b`.
4. If there is no simple row rule, look at one cell and measure its distance to an edge or to the middle.

```javascript
function rowTable(n) {
    const table = [];
    for (let i = 0; i < n; i++) table.push([i, n - i - 1, 2 * i + 1]);   // row, spaces, stars
    return table;
}

console.log(rowTable(4));  // [ [ 0, 3, 1 ], [ 1, 2, 3 ], [ 2, 1, 5 ], [ 3, 0, 7 ] ]
```

```python
def row_table(n):
    table = []
    for i in range(n):
        table.append([i, n - i - 1, 2 * i + 1])   # row, spaces, stars
    return table

print(row_table(4))  # [[0, 3, 1], [1, 2, 3], [2, 1, 5], [3, 0, 7]]
```

> **Interactive animation:** `code 4-c1`

> **Tip**
>
> Check your formula on the first and the last row. If both are right and the change per row is constant, all rows are right.

> **Warning**
>
> Building a row as one string and printing it once is safer than printing single characters: there is no missing line break to forget.

> **Key idea**
>
> Outer loop for rows, inner loop for columns, and a formula instead of special cases.

### Questions

1. Pattern 1 (Basic)

Given an integer `n`, print this pattern. Row `i` has `n` stars, for every row. For `n = 5`:

```text
*****
*****
*****
*****
*****
```

<a id="4-patterns-q1-nested-loops"></a>

#### 1. Nested loops **T(N^2), S(N)**

The number of stars does not depend on the row, so the inner loop always runs `n` times.

```javascript
// Approach: Nested loops
function pattern1(n) {
    for (let i = 0; i < n; i++) {
        let row = "";
        for (let j = 0; j < n; j++) row += "*";
        console.log(row);
    }
}

pattern1(5);
// *****
// *****
// *****
// *****
// *****

// Time Complexity: O(N^2) - every printed symbol is produced once
// Space Complexity: O(N) - one row is built before it is printed
```

```python
# Approach: Nested loops
def pattern1(n):
    for i in range(n):
        row = ""
        for j in range(n):
            row += "*"
        print(row)

pattern1(5)
# *****
# *****
# *****
# *****
# *****

# Time Complexity: O(N^2) - every printed symbol is produced once
# Space Complexity: O(N) - one row is built before it is printed
```

> **Interactive animation:** `code 4-q1`

2. Pattern 2 (Basic)

Given an integer `n`, print this pattern. Row `i` has `i + 1` stars. For `n = 5`:

```text
*
**
***
****
*****
```

<a id="4-patterns-q2-nested-loops"></a>

#### 1. Nested loops **T(N^2), S(N)**

The inner limit now depends on the row. That is the whole difference between a square and a triangle.

```javascript
// Approach: Nested loops
function pattern2(n) {
    for (let i = 0; i < n; i++) {
        let row = "";
        for (let j = 0; j <= i; j++) row += "*";
        console.log(row);
    }
}

pattern2(5);
// *
// **
// ***
// ****
// *****

// Time Complexity: O(N^2) - every printed symbol is produced once
// Space Complexity: O(N) - one row is built before it is printed
```

```python
# Approach: Nested loops
def pattern2(n):
    for i in range(n):
        row = ""
        for j in range(i + 1):
            row += "*"
        print(row)

pattern2(5)
# *
# **
# ***
# ****
# *****

# Time Complexity: O(N^2) - every printed symbol is produced once
# Space Complexity: O(N) - one row is built before it is printed
```

> **Interactive animation:** `code 4-q2`

3. Pattern 3 (Basic)

Given an integer `n`, print this pattern. Row `i` prints the numbers `1` to `i + 1`. For `n = 5`:

```text
1
12
123
1234
12345
```

<a id="4-patterns-q3-nested-loops"></a>

#### 1. Nested loops **T(N^2), S(N)**

The shape is the same triangle, but we print the column number instead of a star.

```javascript
// Approach: Nested loops
function pattern3(n) {
    for (let i = 0; i < n; i++) {
        let row = "";
        for (let j = 1; j <= i + 1; j++) row += j;
        console.log(row);
    }
}

pattern3(5);
// 1
// 12
// 123
// 1234
// 12345

// Time Complexity: O(N^2) - every printed symbol is produced once
// Space Complexity: O(N) - one row is built before it is printed
```

```python
# Approach: Nested loops
def pattern3(n):
    for i in range(n):
        row = ""
        for j in range(1, i + 2):
            row += str(j)
        print(row)

pattern3(5)
# 1
# 12
# 123
# 1234
# 12345

# Time Complexity: O(N^2) - every printed symbol is produced once
# Space Complexity: O(N) - one row is built before it is printed
```

> **Interactive animation:** `code 4-q3`

4. Pattern 4 (Basic)

Given an integer `n`, print this pattern. Row `i` prints the number `i + 1`, and prints it `i + 1` times. For `n = 5`:

```text
1
22
333
4444
55555
```

<a id="4-patterns-q4-nested-loops"></a>

#### 1. Nested loops **T(N^2), S(N)**

The count and the symbol both come from the row, so the inner variable `j` only counts.

```javascript
// Approach: Nested loops
function pattern4(n) {
    for (let i = 0; i < n; i++) {
        let row = "";
        for (let j = 0; j <= i; j++) row += i + 1;
        console.log(row);
    }
}

pattern4(5);
// 1
// 22
// 333
// 4444
// 55555

// Time Complexity: O(N^2) - every printed symbol is produced once
// Space Complexity: O(N) - one row is built before it is printed
```

```python
# Approach: Nested loops
def pattern4(n):
    for i in range(n):
        row = ""
        for j in range(i + 1):
            row += str(i + 1)
        print(row)

pattern4(5)
# 1
# 22
# 333
# 4444
# 55555

# Time Complexity: O(N^2) - every printed symbol is produced once
# Space Complexity: O(N) - one row is built before it is printed
```

> **Tip**
>
> If the symbol is the same along a row, it depends on `i`. If it changes along the row, it depends on `j`.

> **Interactive animation:** `code 4-q4`

5. Pattern 5 (Basic)

Given an integer `n`, print this pattern. Row `i` has `n - i` stars. For `n = 5`:

```text
*****
****
***
**
*
```

<a id="4-patterns-q5-nested-loops"></a>

#### 1. Nested loops **T(N^2), S(N)**

The triangle shrinks: the first row is full, and every row loses one star.

```javascript
// Approach: Nested loops
function pattern5(n) {
    for (let i = 0; i < n; i++) {
        let row = "";
        for (let j = 0; j < n - i; j++) row += "*";
        console.log(row);
    }
}

pattern5(5);
// *****
// ****
// ***
// **
// *

// Time Complexity: O(N^2) - every printed symbol is produced once
// Space Complexity: O(N) - one row is built before it is printed
```

```python
# Approach: Nested loops
def pattern5(n):
    for i in range(n):
        row = ""
        for j in range(n - i):
            row += "*"
        print(row)

pattern5(5)
# *****
# ****
# ***
# **
# *

# Time Complexity: O(N^2) - every printed symbol is produced once
# Space Complexity: O(N) - one row is built before it is printed
```

> **Interactive animation:** `code 4-q5`

6. Pattern 6 (Basic)

Given an integer `n`, print this pattern. Row `i` prints the numbers `1` to `n - i`. For `n = 5`:

```text
12345
1234
123
12
1
```

<a id="4-patterns-q6-nested-loops"></a>

#### 1. Nested loops **T(N^2), S(N)**

Take the limit from the shrinking triangle and print the column number.

```javascript
// Approach: Nested loops
function pattern6(n) {
    for (let i = 0; i < n; i++) {
        let row = "";
        for (let j = 1; j <= n - i; j++) row += j;
        console.log(row);
    }
}

pattern6(5);
// 12345
// 1234
// 123
// 12
// 1

// Time Complexity: O(N^2) - every printed symbol is produced once
// Space Complexity: O(N) - one row is built before it is printed
```

```python
# Approach: Nested loops
def pattern6(n):
    for i in range(n):
        row = ""
        for j in range(1, n - i + 1):
            row += str(j)
        print(row)

pattern6(5)
# 12345
# 1234
# 123
# 12
# 1

# Time Complexity: O(N^2) - every printed symbol is produced once
# Space Complexity: O(N) - one row is built before it is printed
```

> **Interactive animation:** `code 4-q6`

7. Pattern 7 (Basic)

Given an integer `n`, print this pattern. Row `i` has `n - i - 1` spaces and then `2i + 1` stars. For `n = 5`:

```text
    *
   ***
  *****
 *******
*********
```

<a id="4-patterns-q7-spaces-then-stars"></a>

#### 1. Spaces, then stars **T(N^2), S(N)**

Think of a row as two parts. Spaces lose one per row, stars gain two per row, so the shape stays centred.

```javascript
// Approach: Spaces, then stars
function pattern7(n) {
    for (let i = 0; i < n; i++) {
        const spaces = " ".repeat(n - i - 1);
        const stars = "*".repeat(2 * i + 1);
        console.log(spaces + stars);
    }
}

pattern7(5);
//     *
//    ***
//   *****
//  *******
// *********

// Time Complexity: O(N^2) - every printed symbol is produced once
// Space Complexity: O(N) - one row is built before it is printed
```

```python
# Approach: Spaces, then stars
def pattern7(n):
    for i in range(n):
        spaces = " " * (n - i - 1)
        stars = "*" * (2 * i + 1)
        print(spaces + stars)

pattern7(5)
#     *
#    ***
#   *****
#  *******
# *********

# Time Complexity: O(N^2) - every printed symbol is produced once
# Space Complexity: O(N) - one row is built before it is printed
```

> **Tip**
>
> Check one row: spaces plus half of the stars is always `n - 1`. That is the middle column.

> **Interactive animation:** `code 4-q7`

8. Pattern 8 (Basic)

Given an integer `n`, print this pattern. Row `i` has `i` spaces and then `2(n - i) - 1` stars. For `n = 5`:

```text
*********
 *******
  *****
   ***
    *
```

<a id="4-patterns-q8-spaces-then-stars"></a>

#### 1. Spaces, then stars **T(N^2), S(N)**

This is pattern 7 upside down: spaces grow and stars shrink.

```javascript
// Approach: Spaces, then stars
function pattern8(n) {
    for (let i = 0; i < n; i++) {
        const spaces = " ".repeat(i);
        const stars = "*".repeat(2 * (n - i) - 1);
        console.log(spaces + stars);
    }
}

pattern8(5);
// *********
//  *******
//   *****
//    ***
//     *

// Time Complexity: O(N^2) - every printed symbol is produced once
// Space Complexity: O(N) - one row is built before it is printed
```

```python
# Approach: Spaces, then stars
def pattern8(n):
    for i in range(n):
        spaces = " " * i
        stars = "*" * (2 * (n - i) - 1)
        print(spaces + stars)

pattern8(5)
# *********
#  *******
#   *****
#    ***
#     *

# Time Complexity: O(N^2) - every printed symbol is produced once
# Space Complexity: O(N) - one row is built before it is printed
```

> **Interactive animation:** `code 4-q8`

9. Pattern 9 (Basic)

Given an integer `n`, print this pattern. First `n` rows of pattern 7, then `n` rows of pattern 8. The widest row appears twice. For `n = 5`:

```text
    *
   ***
  *****
 *******
*********
*********
 *******
  *****
   ***
    *
```

<a id="4-patterns-q9-one-loop-with-a-mirrored-level"></a>

#### 1. One loop with a mirrored level **T(N^2), S(N)**

Split the shape into two shapes you already know. One loop over `2n` rows can do both if the second half counts its level backwards.

```javascript
// Approach: One loop with a mirrored level
function pattern9(n) {
    for (let row = 0; row < 2 * n; row++) {
        const level = row < n ? row : 2 * n - 1 - row;   // 0..n-1, then n-1..0
        const spaces = " ".repeat(n - level - 1);
        const stars = "*".repeat(2 * level + 1);
        console.log(spaces + stars);
    }
}

pattern9(5);
//     *
//    ***
//   *****
//  *******
// *********
// *********
//  *******
//   *****
//    ***
//     *

// Time Complexity: O(N^2) - every printed symbol is produced once
// Space Complexity: O(N) - one row is built before it is printed
```

```python
# Approach: One loop with a mirrored level
def pattern9(n):
    for row in range(2 * n):
        level = row if row < n else 2 * n - 1 - row   # 0..n-1, then n-1..0
        spaces = " " * (n - level - 1)
        stars = "*" * (2 * level + 1)
        print(spaces + stars)

pattern9(5)
#     *
#    ***
#   *****
#  *******
# *********
# *********
#  *******
#   *****
#    ***
#     *

# Time Complexity: O(N^2) - every printed symbol is produced once
# Space Complexity: O(N) - one row is built before it is printed
```

> **Tip**
>
> Mirroring the row number works for every shape that is symmetric from top to bottom.

> **Interactive animation:** `code 4-q9`

10. Pattern 10 (Basic)

Given an integer `n`, print this pattern. There are `2n - 1` rows. The star count rises to `n` and falls again. For `n = 5`:

```text
*
**
***
****
*****
****
***
**
*
```

<a id="4-patterns-q10-rise-then-fall"></a>

#### 1. Rise, then fall **T(N^2), S(N)**

Rows `1` to `n` have `row` stars. After that the count is `2n - row`.

```javascript
// Approach: Rise, then fall
function pattern10(n) {
    for (let row = 1; row <= 2 * n - 1; row++) {
        const stars = row <= n ? row : 2 * n - row;
        console.log("*".repeat(stars));
    }
}

pattern10(5);
// *
// **
// ***
// ****
// *****
// ****
// ***
// **
// *

// Time Complexity: O(N^2) - every printed symbol is produced once
// Space Complexity: O(N) - one row is built before it is printed
```

```python
# Approach: Rise, then fall
def pattern10(n):
    for row in range(1, 2 * n):
        stars = row if row <= n else 2 * n - row
        print("*" * stars)

pattern10(5)
# *
# **
# ***
# ****
# *****
# ****
# ***
# **
# *

# Time Complexity: O(N^2) - every printed symbol is produced once
# Space Complexity: O(N) - one row is built before it is printed
```

> **Interactive animation:** `code 4-q10`

11. Pattern 11 (Basic)

Given an integer `n`, print this pattern. Row `i` starts with `1` if `i` is even and with `0` if it is odd. Neighbours alternate. For `n = 5`:

```text
1
0 1
1 0 1
0 1 0 1
1 0 1 0 1
```

<a id="4-patterns-q11-parity-of-row-plus-column"></a>

#### 1. Parity of row plus column **T(N^2), S(N)**

The cell at row `i`, column `j` is `1` exactly when `i + j` is even. One rule per cell replaces any flipping variable.

```javascript
// Approach: Parity of row plus column
function pattern11(n) {
    for (let i = 0; i < n; i++) {
        const row = [];
        for (let j = 0; j <= i; j++) row.push((i + j) % 2 === 0 ? 1 : 0);
        console.log(row.join(" "));
    }
}

pattern11(5);
// 1
// 0 1
// 1 0 1
// 0 1 0 1
// 1 0 1 0 1

// Time Complexity: O(N^2) - every printed symbol is produced once
// Space Complexity: O(N) - one row is built before it is printed
```

```python
# Approach: Parity of row plus column
def pattern11(n):
    for i in range(n):
        row = []
        for j in range(i + 1):
            row.append("1" if (i + j) % 2 == 0 else "0")
        print(" ".join(row))

pattern11(5)
# 1
# 0 1
# 1 0 1
# 0 1 0 1
# 1 0 1 0 1

# Time Complexity: O(N^2) - every printed symbol is produced once
# Space Complexity: O(N) - one row is built before it is printed
```

> **Tip**
>
> `(i + j) % 2` is the chessboard rule. It returns in many matrix problems.

> **Interactive animation:** `code 4-q11`

12. Pattern 12 (Basic)

Given an integer `n`, print this pattern. Row `i` counts up to `i`, leaves `2(n - i)` spaces, and counts down from `i`. For `n = 5`:

```text
1        1
12      21
123    321
1234  4321
1234554321
```

<a id="4-patterns-q12-three-parts-per-row"></a>

#### 1. Three parts per row **T(N^2), S(N)**

A row has three parts: numbers up, a gap, numbers down. The gap loses two spaces per row and is gone in the last row.

```javascript
// Approach: Three parts per row
function pattern12(n) {
    for (let i = 1; i <= n; i++) {
        let up = "", down = "";
        for (let j = 1; j <= i; j++) {
            up += j;
            down = j + down;
        }
        console.log(up + " ".repeat(2 * (n - i)) + down);
    }
}

pattern12(5);
// 1        1
// 12      21
// 123    321
// 1234  4321
// 1234554321

// Time Complexity: O(N^2) - every printed symbol is produced once
// Space Complexity: O(N) - one row is built before it is printed
```

```python
# Approach: Three parts per row
def pattern12(n):
    for i in range(1, n + 1):
        up, down = "", ""
        for j in range(1, i + 1):
            up += str(j)
            down = str(j) + down
        print(up + " " * (2 * (n - i)) + down)

pattern12(5)
# 1        1
# 12      21
# 123    321
# 1234  4321
# 1234554321

# Time Complexity: O(N^2) - every printed symbol is produced once
# Space Complexity: O(N) - one row is built before it is printed
```

> **Interactive animation:** `code 4-q12`

13. Pattern 13 (Basic)

Given an integer `n`, print this pattern. The numbers continue across rows: row `i` has `i + 1` numbers. For `n = 5`:

```text
1
2 3
4 5 6
7 8 9 10
11 12 13 14 15
```

<a id="4-patterns-q13-one-running-counter"></a>

#### 1. One running counter **T(N^2), S(N)**

The value depends on everything printed before, not on `i` or `j`. Keep one counter outside both loops.

```javascript
// Approach: One running counter
function pattern13(n) {
    let next = 1;
    for (let i = 1; i <= n; i++) {
        const row = [];
        for (let j = 0; j < i; j++) row.push(next++);
        console.log(row.join(" "));
    }
}

pattern13(5);
// 1
// 2 3
// 4 5 6
// 7 8 9 10
// 11 12 13 14 15

// Time Complexity: O(N^2) - every printed symbol is produced once
// Space Complexity: O(N) - one row is built before it is printed
```

```python
# Approach: One running counter
def pattern13(n):
    value = 1
    for i in range(1, n + 1):
        row = []
        for j in range(i):
            row.append(str(value))
            value += 1
        print(" ".join(row))

pattern13(5)
# 1
# 2 3
# 4 5 6
# 7 8 9 10
# 11 12 13 14 15

# Time Complexity: O(N^2) - every printed symbol is produced once
# Space Complexity: O(N) - one row is built before it is printed
```

> **Interactive animation:** `code 4-q13`

14. Pattern 14 (Basic)

Given an integer `n`, print this pattern. Row `i` prints the letters from `A` up to the letter number `i`. For `n = 5`:

```text
A
AB
ABC
ABCD
ABCDE
```

<a id="4-patterns-q14-letters-from-character-codes"></a>

#### 1. Letters from character codes **T(N^2), S(N)**

This is pattern 3 with letters. Add the column number to the code of `A`.

```javascript
// Approach: Letters from character codes
function pattern14(n) {
    const A = "A".charCodeAt(0);
    for (let i = 0; i < n; i++) {
        let row = "";
        for (let j = 0; j <= i; j++) row += String.fromCharCode(A + j);
        console.log(row);
    }
}

pattern14(5);
// A
// AB
// ABC
// ABCD
// ABCDE

// Time Complexity: O(N^2) - every printed symbol is produced once
// Space Complexity: O(N) - one row is built before it is printed
```

```python
# Approach: Letters from character codes
def pattern14(n):
    A = ord("A")
    for i in range(n):
        row = ""
        for j in range(i + 1):
            row += chr(A + j)
        print(row)

pattern14(5)
# A
# AB
# ABC
# ABCD
# ABCDE

# Time Complexity: O(N^2) - every printed symbol is produced once
# Space Complexity: O(N) - one row is built before it is printed
```

> **Interactive animation:** `code 4-q14`

15. Pattern 15 (Basic)

Given an integer `n`, print this pattern. Row `i` prints `n - i` letters, always starting at `A`. For `n = 5`:

```text
ABCDE
ABCD
ABC
AB
A
```

<a id="4-patterns-q15-letters-from-character-codes"></a>

#### 1. Letters from character codes **T(N^2), S(N)**

Only the limit changes compared with pattern 14.

```javascript
// Approach: Letters from character codes
function pattern15(n) {
    const A = "A".charCodeAt(0);
    for (let i = 0; i < n; i++) {
        let row = "";
        for (let j = 0; j < n - i; j++) row += String.fromCharCode(A + j);
        console.log(row);
    }
}

pattern15(5);
// ABCDE
// ABCD
// ABC
// AB
// A

// Time Complexity: O(N^2) - every printed symbol is produced once
// Space Complexity: O(N) - one row is built before it is printed
```

```python
# Approach: Letters from character codes
def pattern15(n):
    A = ord("A")
    for i in range(n):
        row = ""
        for j in range(n - i):
            row += chr(A + j)
        print(row)

pattern15(5)
# ABCDE
# ABCD
# ABC
# AB
# A

# Time Complexity: O(N^2) - every printed symbol is produced once
# Space Complexity: O(N) - one row is built before it is printed
```

> **Interactive animation:** `code 4-q15`

16. Pattern 16 (Basic)

Given an integer `n`, print this pattern. Row `i` prints its own letter `i + 1` times. For `n = 5`:

```text
A
BB
CCC
DDDD
EEEEE
```

<a id="4-patterns-q16-letters-from-character-codes"></a>

#### 1. Letters from character codes **T(N^2), S(N)**

The letter depends on the row only, exactly as in pattern 4.

```javascript
// Approach: Letters from character codes
function pattern16(n) {
    const A = "A".charCodeAt(0);
    for (let i = 0; i < n; i++) {
        let row = "";
        for (let j = 0; j <= i; j++) row += String.fromCharCode(A + i);
        console.log(row);
    }
}

pattern16(5);
// A
// BB
// CCC
// DDDD
// EEEEE

// Time Complexity: O(N^2) - every printed symbol is produced once
// Space Complexity: O(N) - one row is built before it is printed
```

```python
# Approach: Letters from character codes
def pattern16(n):
    A = ord("A")
    for i in range(n):
        row = ""
        for j in range(i + 1):
            row += chr(A + i)
        print(row)

pattern16(5)
# A
# BB
# CCC
# DDDD
# EEEEE

# Time Complexity: O(N^2) - every printed symbol is produced once
# Space Complexity: O(N) - one row is built before it is printed
```

> **Interactive animation:** `code 4-q16`

17. Pattern 17 (Basic)

Given an integer `n`, print this pattern. Row `i` has `n - i - 1` spaces, letters up to letter `i`, then the same letters back to `A`. For `n = 5`:

```text
    A
   ABA
  ABCBA
 ABCDCBA
ABCDEDCBA
```

<a id="4-patterns-q17-distance-from-the-middle"></a>

#### 1. Distance from the middle **T(N^2), S(N)**

Position `j` in a row of `2i + 1` letters is at distance `|i - j|` from the middle. The middle holds letter `i`, so the letter number is `i - |i - j|`.

```javascript
// Approach: Distance from the middle
function pattern17(n) {
    const A = "A".charCodeAt(0);
    for (let i = 0; i < n; i++) {
        let row = " ".repeat(n - i - 1);
        for (let j = 0; j <= 2 * i; j++) {
            const letter = i - Math.abs(i - j);
            row += String.fromCharCode(A + letter);
        }
        console.log(row);
    }
}

pattern17(5);
//     A
//    ABA
//   ABCBA
//  ABCDCBA
// ABCDEDCBA

// Time Complexity: O(N^2) - every printed symbol is produced once
// Space Complexity: O(N) - one row is built before it is printed
```

```python
# Approach: Distance from the middle
def pattern17(n):
    A = ord("A")
    for i in range(n):
        row = " " * (n - i - 1)
        for j in range(2 * i + 1):
            letter = i - abs(i - j)
            row += chr(A + letter)
        print(row)

pattern17(5)
#     A
#    ABA
#   ABCBA
#  ABCDCBA
# ABCDEDCBA

# Time Complexity: O(N^2) - every printed symbol is produced once
# Space Complexity: O(N) - one row is built before it is printed
```

> **Interactive animation:** `code 4-q17`

18. Pattern 18 (Basic)

Given an integer `n`, print this pattern. Row `i` ends with the last letter and starts `i` letters before it. For `n = 5`:

```text
E
D E
C D E
B C D E
A B C D E
```

<a id="4-patterns-q18-letters-from-character-codes"></a>

#### 1. Letters from character codes **T(N^2), S(N)**

The last letter has number `n - 1`. The row starts at `n - 1 - i` and walks forward to the end.

```javascript
// Approach: Letters from character codes
function pattern18(n) {
    const A = "A".charCodeAt(0);
    for (let i = 0; i < n; i++) {
        const row = [];
        for (let j = n - 1 - i; j < n; j++) row.push(String.fromCharCode(A + j));
        console.log(row.join(" "));
    }
}

pattern18(5);
// E
// D E
// C D E
// B C D E
// A B C D E

// Time Complexity: O(N^2) - every printed symbol is produced once
// Space Complexity: O(N) - one row is built before it is printed
```

```python
# Approach: Letters from character codes
def pattern18(n):
    A = ord("A")
    for i in range(n):
        row = []
        for j in range(n - 1 - i, n):
            row.append(chr(A + j))
        print(" ".join(row))

pattern18(5)
# E
# D E
# C D E
# B C D E
# A B C D E

# Time Complexity: O(N^2) - every printed symbol is produced once
# Space Complexity: O(N) - one row is built before it is printed
```

> **Interactive animation:** `code 4-q18`

19. Pattern 19 (Basic)

Given an integer `n`, print this pattern. Row by row the two star blocks shrink from `n` to `1` and grow again. The gap between them is whatever is left of the width `2n`. For `n = 5`:

```text
**********
****  ****
***    ***
**      **
*        *
*        *
**      **
***    ***
****  ****
**********
```

<a id="4-patterns-q19-two-sides-and-a-gap"></a>

#### 1. Two sides and a gap **T(N^2), S(N)**

For a mirrored `level`, each side has `n - level` stars and the gap is `2 * level` spaces.

```javascript
// Approach: Two sides and a gap
function pattern19(n) {
    for (let row = 0; row < 2 * n; row++) {
        const level = row < n ? row : 2 * n - 1 - row;
        const side = "*".repeat(n - level);
        console.log(side + " ".repeat(2 * level) + side);
    }
}

pattern19(5);
// **********
// ****  ****
// ***    ***
// **      **
// *        *
// *        *
// **      **
// ***    ***
// ****  ****
// **********

// Time Complexity: O(N^2) - every printed symbol is produced once
// Space Complexity: O(N) - one row is built before it is printed
```

```python
# Approach: Two sides and a gap
def pattern19(n):
    for row in range(2 * n):
        level = row if row < n else 2 * n - 1 - row
        side = "*" * (n - level)
        print(side + " " * (2 * level) + side)

pattern19(5)
# **********
# ****  ****
# ***    ***
# **      **
# *        *
# *        *
# **      **
# ***    ***
# ****  ****
# **********

# Time Complexity: O(N^2) - every printed symbol is produced once
# Space Complexity: O(N) - one row is built before it is printed
```

> **Interactive animation:** `code 4-q19`

20. Pattern 20 (Core)

Given an integer `n`, print this pattern. `2n - 1` rows. Each side grows to `n` stars and shrinks again, and the gap closes in the middle row. For `n = 5`:

```text
*        *
**      **
***    ***
****  ****
**********
****  ****
***    ***
**      **
*        *
```

<a id="4-patterns-q20-two-sides-and-a-gap"></a>

#### 1. Two sides and a gap **T(N^2), S(N)**

Take the star count of pattern 10 for one side. The gap is `2(n - stars)`, because the total width is always `2n`.

```javascript
// Approach: Two sides and a gap
function pattern20(n) {
    for (let row = 1; row <= 2 * n - 1; row++) {
        const stars = row <= n ? row : 2 * n - row;
        const side = "*".repeat(stars);
        console.log(side + " ".repeat(2 * (n - stars)) + side);
    }
}

pattern20(5);
// *        *
// **      **
// ***    ***
// ****  ****
// **********
// ****  ****
// ***    ***
// **      **
// *        *

// Time Complexity: O(N^2) - every printed symbol is produced once
// Space Complexity: O(N) - one row is built before it is printed
```

```python
# Approach: Two sides and a gap
def pattern20(n):
    for row in range(1, 2 * n):
        stars = row if row <= n else 2 * n - row
        side = "*" * stars
        print(side + " " * (2 * (n - stars)) + side)

pattern20(5)
# *        *
# **      **
# ***    ***
# ****  ****
# **********
# ****  ****
# ***    ***
# **      **
# *        *

# Time Complexity: O(N^2) - every printed symbol is produced once
# Space Complexity: O(N) - one row is built before it is printed
```

> **Tip**
>
> Compute the gap from the fixed total width. You then need no second formula.

> **Interactive animation:** `code 4-q20`

21. Pattern 21 (Core)

Given an integer `n`, print this pattern. Stars only on the border of an `n` by `n` square. For `n = 5`:

```text
*****
*   *
*   *
*   *
*****
```

<a id="4-patterns-q21-ask-every-cell"></a>

#### 1. Ask every cell **T(N^2), S(N)**

Ask one question per cell: is it in the first row, last row, first column or last column? If yes print a star, otherwise a space.

```javascript
// Approach: Ask every cell
function pattern21(n) {
    for (let i = 0; i < n; i++) {
        let row = "";
        for (let j = 0; j < n; j++) {
            const edge = i === 0 || i === n - 1 || j === 0 || j === n - 1;
            row += edge ? "*" : " ";
        }
        console.log(row);
    }
}

pattern21(5);
// *****
// *   *
// *   *
// *   *
// *****

// Time Complexity: O(N^2) - every printed symbol is produced once
// Space Complexity: O(N) - one row is built before it is printed
```

```python
# Approach: Ask every cell
def pattern21(n):
    for i in range(n):
        row = ""
        for j in range(n):
            edge = i == 0 or i == n - 1 or j == 0 or j == n - 1
            row += "*" if edge else " "
        print(row)

pattern21(5)
# *****
# *   *
# *   *
# *   *
# *****

# Time Complexity: O(N^2) - every printed symbol is produced once
# Space Complexity: O(N) - one row is built before it is printed
```

> **Interactive animation:** `code 4-q21`

22. Pattern 22 (Core)

Given an integer `n`, print this pattern. A square of side `2n - 1`. The outer ring is `n`, the next ring `n - 1`, and the centre is `1`. For `n = 5`:

```text
5 5 5 5 5 5 5 5 5
5 4 4 4 4 4 4 4 5
5 4 3 3 3 3 3 4 5
5 4 3 2 2 2 3 4 5
5 4 3 2 1 2 3 4 5
5 4 3 2 2 2 3 4 5
5 4 3 3 3 3 3 4 5
5 4 4 4 4 4 4 4 5
5 5 5 5 5 5 5 5 5
```

<a id="4-patterns-q22-distance-to-the-nearest-edge"></a>

#### 1. Distance to the nearest edge **T(N^2), S(N)**

Each ring has a constant distance to the nearest edge. Find that distance with `min(top, left, bottom, right)` and print `n - distance`.

```javascript
// Approach: Distance to the nearest edge
function pattern22(n) {
    const size = 2 * n - 1;
    for (let i = 0; i < size; i++) {
        const row = [];
        for (let j = 0; j < size; j++) {
            const distance = Math.min(i, j, size - 1 - i, size - 1 - j);
            row.push(n - distance);
        }
        console.log(row.join(" "));
    }
}

pattern22(5);
// 5 5 5 5 5 5 5 5 5
// 5 4 4 4 4 4 4 4 5
// 5 4 3 3 3 3 3 4 5
// 5 4 3 2 2 2 3 4 5
// 5 4 3 2 1 2 3 4 5
// 5 4 3 2 2 2 3 4 5
// 5 4 3 3 3 3 3 4 5
// 5 4 4 4 4 4 4 4 5
// 5 5 5 5 5 5 5 5 5

// Time Complexity: O(N^2) - every printed symbol is produced once
// Space Complexity: O(N) - one row is built before it is printed
```

```python
# Approach: Distance to the nearest edge
def pattern22(n):
    size = 2 * n - 1
    for i in range(size):
        row = []
        for j in range(size):
            distance = min(i, j, size - 1 - i, size - 1 - j)
            row.append(str(n - distance))
        print(" ".join(row))

pattern22(5)
# 5 5 5 5 5 5 5 5 5
# 5 4 4 4 4 4 4 4 5
# 5 4 3 3 3 3 3 4 5
# 5 4 3 2 2 2 3 4 5
# 5 4 3 2 1 2 3 4 5
# 5 4 3 2 2 2 3 4 5
# 5 4 3 3 3 3 3 4 5
# 5 4 4 4 4 4 4 4 5
# 5 5 5 5 5 5 5 5 5

# Time Complexity: O(N^2) - every printed symbol is produced once
# Space Complexity: O(N) - one row is built before it is printed
```

> **Tip**
>
> Do not try to draw the rings one after another. A rule per cell is shorter and has no special cases.

> **Interactive animation:** `code 4-q22`

---

<a id="5-time-complexity"></a>

## 5. Time Complexity

### Theory

Time complexity describes how the number of steps grows when the input grows. It lets you reject a slow idea before you write it.

- **Halving** `O(log N)` <!-- great -->
- **One pass** `O(N)` <!-- good -->
- **Sorting** `O(N log N)` <!-- ok -->
- **Nested loops** `O(N^2)` <!-- bad -->
- **All subsets** `O(2^N)` <!-- bad -->

<a id="5-time-complexity-theory-with-examples"></a>

#### Theory with examples

1. **Count steps, not seconds.** Seconds depend on the machine; the shape of the growth does not.
2. **Use the worst case** unless the question says otherwise.
3. **Drop constants and small terms.** `4N^3 + 3N^2 + 8` is `O(N^3)`: for `N = 10^5` the other terms are tiny.
4. **Loops after each other add, loops inside each other multiply.**
5. **A triangular loop is still quadratic**: `1 + 2 + ... + N = N(N + 1) / 2`, which is `O(N^2)`.
6. **Halving or doubling gives a logarithm.** A million halves only 20 times before it reaches 1.

```javascript
function countSteps(n) {
    let single = 0, triangle = 0, halving = 0;
    for (let i = 0; i < n; i++) single++;                 // O(N)
    for (let i = 0; i < n; i++) {
        for (let j = 0; j <= i; j++) triangle++;          // O(N^2)
    }
    for (let i = n; i > 1; i = Math.floor(i / 2)) halving++;   // O(log N)
    return [single, triangle, halving];
}

console.log(countSteps(4));  // [ 4, 10, 2 ]
console.log(countSteps(1000));  // [ 1000, 500500, 9 ]
```

```python
def count_steps(n):
    single = triangle = halving = 0
    for i in range(n):                  # O(N)
        single += 1
    for i in range(n):
        for j in range(i + 1):          # O(N^2)
            triangle += 1
    i = n
    while i > 1:                        # O(log N)
        i //= 2
        halving += 1
    return [single, triangle, halving]

print(count_steps(4))  # [4, 10, 2]
print(count_steps(1000))  # [1000, 500500, 9]
```

> **Interactive animation:** `code 5-c1`

<a id="5-time-complexity-space-complexity"></a>

#### Space complexity

1. Space is the **extra** memory that grows with the input: arrays, maps, and the recursion stack.
2. The input itself is usually not counted. If you change the input to save memory, say so.
3. A recursion that is `N` calls deep uses `O(N)` memory, even if you create no array.

<a id="5-time-complexity-from-constraints-to-complexity"></a>

#### From constraints to complexity

About `10^8` simple steps fit into one second. So the size of `N` tells you which solution is expected.

```text
N up to            target complexity
10 - 12            O(N!)          try all orders
20 - 25            O(2^N)         try all subsets
500                O(N^3)
5,000              O(N^2)
100,000 or more    O(N log N) or O(N)
10^9 or more       O(log N) or O(sqrt N)
```

> **Analogy** 🧱
>
> **Picture it — looking for a name in a phone book**
>
> Reading every page is `O(N)`. Opening the middle and throwing half away is `O(log N)`. If the book doubles, the first method needs twice the time and the second needs one more look.

> **Tip**
>
> Read the constraint line of a problem first. It often names the technique before you have understood the story.

> **Warning**
>
> Library calls hide loops. `includes` and `slice` on an array, or `in` on a Python list, are `O(N)`. Inside a loop they quietly make the whole program `O(N^2)`.

> **Interview**
>
> Give time and space for every solution without being asked, and say what `N` stands for.

---

<a id="6-standard-libraries-collections"></a>

## 6. Standard Libraries & Collections

### Theory

A standard library gives you tested containers and algorithms. Learn what each container is **fast at**; the exact method names follow with practice.

1. **Dynamic array**: fast access by index and fast adding at the end.
2. **Stack / queue / deque**: fast at the ends only.
3. **Heap (priority queue)**: always knows the smallest or largest item.
4. **Hash map / set**: finds a key in `O(1)` on average, without order.
5. **Tree map / set**: finds a key in `O(log N)` and keeps the keys sorted.

> **Tip**
>
> Read only the part of your own language. The container ideas above are the same in all of them.

<a id="6-standard-libraries-collections-stl"></a>

#### STL

The C++ Standard Template Library has containers, iterators and algorithms that work together.

1. `begin()` points to the first item, `end()` points **behind** the last one.
2. `lower_bound` finds the first item `>= x`, `upper_bound` the first item `> x`. Both need sorted data.
3. `priority_queue` is a max heap by default. Add `greater<int>` for a min heap.
4. `map` and `set` are sorted trees; `unordered_map` and `unordered_set` are hash tables.

```cpp
#include <algorithm>
#include <iostream>
#include <map>
#include <queue>
#include <set>
#include <stack>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

int main() {
    vector<int> v = {5, 1, 4};
    v.push_back(2);
    v.emplace_back(4);
    sort(v.begin(), v.end());
    cout << v.front() << " " << v.back() << " " << v.size() << "\n";  // 1 5 5
    cout << lower_bound(v.begin(), v.end(), 4) - v.begin() << "\n";  // 2
    cout << upper_bound(v.begin(), v.end(), 4) - v.begin() << "\n";  // 4

    pair<int, string> p = {1, "one"};
    cout << p.first << " " << p.second << "\n";  // 1 one

    stack<int> st;
    st.push(1); st.push(2);
    queue<int> q;
    q.push(1); q.push(2);
    cout << st.top() << " " << q.front() << "\n";  // 2 1

    priority_queue<int> maxHeap;
    priority_queue<int, vector<int>, greater<int>> minHeap;
    for (int x : v) { maxHeap.push(x); minHeap.push(x); }
    cout << maxHeap.top() << " " << minHeap.top() << "\n";  // 5 1

    set<int> unique(v.begin(), v.end());
    cout << unique.size() << " " << unique.count(3) << "\n";  // 4 0

    map<string, int> age;
    age["Ravi"] = 30;
    age["Asha"] = 25;
    for (auto& [name, years] : age) cout << name << years << " ";  // Asha25 Ravi30
    cout << "\n";

    unordered_map<char, int> freq;
    for (char c : string("banana")) freq[c]++;
    cout << freq['a'] << "\n";  // 3

    vector<pair<int, int>> pts = {{1, 2}, {3, 1}, {2, 1}};
    sort(pts.begin(), pts.end(), [](auto& a, auto& b) {
        return a.second != b.second ? a.second < b.second : a.first < b.first;
    });
    cout << pts[0].first << pts[1].first << pts[2].first << "\n";  // 231

    vector<int> perm = {1, 2, 3};
    next_permutation(perm.begin(), perm.end());
    cout << perm[0] << perm[1] << perm[2] << "\n";  // 132
    cout << __builtin_popcount(7) << " " << *max_element(v.begin(), v.end()) << "\n";  // 3 5
}
```

> **Warning**
>
> Reading `freq[key]` of a missing key **creates** it with value 0. Use `count` or `find` when you only want to look.

<a id="6-standard-libraries-collections-java-collections"></a>

#### Java Collections

The collections are interfaces (`List`, `Set`, `Map`, `Queue`) with several implementations. Declare the interface, create the implementation.

1. `ArrayList` for access by index, `ArrayDeque` for stacks **and** queues.
2. `PriorityQueue` is a min heap by default. Use `Collections.reverseOrder()` for a max heap.
3. `HashMap` has no order, `LinkedHashMap` keeps insertion order, `TreeMap` keeps keys sorted.
4. Collections hold objects, so use `Integer`, not `int`. Compare the values with `.equals()`.

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> list = new ArrayList<>(List.of(5, 1, 4));
        list.add(2);
        Collections.sort(list);
        System.out.println(list + " " + list.get(0) + " " + list.size());  // [1, 2, 4, 5] 1 4

        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(1); stack.push(2);
        Queue<Integer> queue = new ArrayDeque<>();
        queue.offer(1); queue.offer(2);
        System.out.println(stack.peek() + " " + queue.peek());  // 2 1

        PriorityQueue<Integer> minHeap = new PriorityQueue<>(list);
        PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
        maxHeap.addAll(list);
        System.out.println(minHeap.peek() + " " + maxHeap.peek());  // 1 5

        Set<Integer> set = new HashSet<>(List.of(3, 7));
        System.out.println(set.contains(7) + " " + set.add(7));  // true false

        TreeSet<Integer> tree = new TreeSet<>(list);
        System.out.println(tree.floor(3) + " " + tree.ceiling(3));  // 2 4

        Map<Character, Integer> freq = new TreeMap<>();
        for (char c : "banana".toCharArray()) freq.merge(c, 1, Integer::sum);
        System.out.println(freq + " " + freq.getOrDefault('z', 0));  // {a=3, b=1, n=2} 0

        int[][] points = {{1, 2}, {3, 1}, {2, 1}};
        Arrays.sort(points, (a, b) -> a[1] != b[1] ? Integer.compare(a[1], b[1]) : Integer.compare(a[0], b[0]));
        System.out.println(points[0][0] + "" + points[1][0] + points[2][0]);  // 231

        int[] sorted = {1, 3, 5, 7};
        System.out.println(Arrays.binarySearch(sorted, 5));  // 2
    }
}
```

> **Warning**
>
> `list.remove(1)` removes the item at **index** 1. To remove the value 1, write `list.remove(Integer.valueOf(1))`.

<a id="6-standard-libraries-collections-python-libraries-part-1"></a>

#### Python Libraries Part 1

The four built-in containers and the functions you will use every day.

1. `list` is a dynamic array, `tuple` a fixed one, `set` holds unique items, `dict` maps keys to values.
2. `x in some_set` is `O(1)`, but `x in some_list` is `O(N)`.
3. `sorted` returns a new list. `list.sort` changes the list and returns `None`.

```python
nums = [5, 1, 4]
nums.append(2)
nums.sort()
print(nums, nums[0], nums[-1], len(nums))  # [1, 2, 4, 5] 1 5 4
print(nums[1:3], nums[::-1])  # [2, 4] [5, 4, 2, 1]
print([x * x for x in nums if x % 2 == 0])  # [4, 16]

ages = {"Ravi": 30, "Asha": 25}
ages["Meera"] = 28
print(ages.get("Tom", 0), sorted(ages))  # 0 ['Asha', 'Meera', 'Ravi']

a, b = {1, 2, 3}, {2, 3, 4}
print(a & b, a | b, a - b)  # {2, 3} {1, 2, 3, 4} {1}

words = ["pear", "fig", "apple"]
print(sorted(words, key=len))  # ['fig', 'pear', 'apple']
print(sorted(words, key=lambda w: (-len(w), w)))  # ['apple', 'pear', 'fig']
for i, w in enumerate(words):
    print(i, w)  # 0 pear 1 fig 2 apple
print(list(zip([1, 2], ["a", "b"])))  # [(1, 'a'), (2, 'b')]
print(sum(nums), max(nums), any(x > 4 for x in nums))  # 12 5 True
```

<a id="6-standard-libraries-collections-python-libraries-part-2"></a>

#### Python Libraries Part 2

The modules that replace long code in algorithm problems.

1. `collections`: `deque` for queues, `Counter` for counting, `defaultdict` for grouping.
2. `heapq`: a **min** heap on a normal list. Push negative values for a max heap.
3. `bisect`: binary search in a sorted list.
4. `itertools` and `functools`: permutations, combinations, running sums, caching.

```python
import heapq
from bisect import bisect_left, bisect_right
from collections import Counter, defaultdict, deque
from functools import lru_cache
from itertools import accumulate, combinations, permutations

q = deque([1, 2])
q.append(3)
q.appendleft(0)
print(q.popleft(), q.pop(), list(q))  # 0 3 [1, 2]

print(Counter("banana").most_common(2))  # [('a', 3), ('n', 2)]

groups = defaultdict(list)
for w in ["ab", "c", "de"]:
    groups[len(w)].append(w)
print(dict(groups))  # {2: ['ab', 'de'], 1: ['c']}

heap = [5, 1, 4]
heapq.heapify(heap)
heapq.heappush(heap, 0)
print(heapq.heappop(heap), heapq.nlargest(2, heap))  # 0 [5, 4]

s = [1, 2, 4, 4, 5]
print(bisect_left(s, 4), bisect_right(s, 4))  # 2 4

print(list(accumulate([1, 2, 3])))  # [1, 3, 6]
print(len(list(permutations([1, 2, 3]))), list(combinations([1, 2, 3], 2)))  # 6 [(1, 2), (1, 3), (2, 3)]

@lru_cache(None)
def ways(n):
    return 1 if n < 2 else ways(n - 1) + ways(n - 2)

print(ways(50))  # 20365011074
```

> **Warning**
>
> `list.pop(0)` moves every remaining item and costs `O(N)`. Use `deque.popleft()`, which is `O(1)`.

> **Key idea**
>
> Choose the container by the operation you repeat most: index, end, smallest, or lookup by key.

---

<a id="7-concept-basics"></a>

## 7. Concept Basics

### Theory

Four small toolboxes carry most beginner problems: digits, arrays, counting and characters. Learn these four, and the next five topics are practice.

<a id="7-concept-basics-basic-maths"></a>

#### Basic Maths

Every number can be taken apart from the right side with two operations.

1. `n % 10` gives the last digit.
2. `Math.floor(n / 10)` or `n // 10` removes it.
3. Repeat until nothing is left. A number has about `log10(N) + 1` digits, so this is `O(log N)`.
4. **Divisors come in pairs**: if `i` divides `n`, so does `n / i`. Test only up to the square root.
5. **Euclid**: `gcd(a, b) = gcd(b, a % b)`, and `lcm(a, b) = a * b / gcd(a, b)`.

```javascript
function digits(n) {
    const out = [];
    while (n > 0) {
        out.push(n % 10);
        n = Math.floor(n / 10);
    }
    return out;
}

console.log(digits(472));  // [ 2, 7, 4 ]
```

```python
def digits(n):
    out = []
    while n > 0:
        out.append(n % 10)
        n //= 10
    return out

print(digits(472))  # [2, 7, 4]
```

> **Interactive animation:** `code 7-c1`

<a id="7-concept-basics-basic-arrays"></a>

#### Basic Arrays

An array stores items side by side, so item `i` is reached directly in `O(1)`.

1. Valid indexes go from `0` to `n - 1`.
2. Reading and writing by index is `O(1)`; inserting at the front moves everything and costs `O(N)`.
3. Most first problems are **one pass with one remembered value**: a sum, a count, a maximum, or "is it still sorted?"
4. **Two pointers** from both ends solve everything that mirrors, such as reversing.

```text
index    0    1    2    3
value  [ 7 | 2 | 9 | 4 ]
address  base + i * size of one item
```

<a id="7-concept-basics-basic-hashing"></a>

#### Basic Hashing

Hashing means: remember how often you have seen something, and look it up in one step.

1. **Small numbers or letters**: use an array as a counter. `count[value]` is the frequency.
2. **Large or mixed keys**: use a hash map.
3. Counting is one pass, and every later question is `O(1)`.

```javascript
function frequencies(nums) {
    const count = new Map();
    for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
    return [...count];
}

console.log(frequencies([3, 1, 3, 2, 3]));  // [ [ 3, 3 ], [ 1, 1 ], [ 2, 1 ] ]
```

```python
def frequencies(nums):
    count = {}
    for x in nums:
        count[x] = count.get(x, 0) + 1
    return list(count.items())

print(frequencies([3, 1, 3, 2, 3]))  # [(3, 3), (1, 1), (2, 1)]
```

> **Interactive animation:** `code 7-c2`

<a id="7-concept-basics-basic-string"></a>

#### Basic String

A string is a sequence of characters, and each character has a number, its code.

1. `code - code of 'a'` turns a small letter into an index from `0` to `25`.
2. In JavaScript and Python strings **cannot be changed**. Collect the pieces in an array and join them once.
3. Comparing two strings costs `O(length)`, not `O(1)`.
4. Two pointers check a palindrome. A counter of 26 letters compares anagrams.

> **Analogy** 🧱
>
> **Picture it — a cloakroom**
>
> An array is a row of numbered hooks: you walk straight to hook 7. A hash map is a cloakroom with names: you say the name, and the coat comes back at once.

> **Tip**
>
> Before you write a loop, say what you remember from the past items. In easy problems it is one value, in medium ones it is a map.

> **Warning**
>
> In JavaScript `n / 10` gives a decimal number. Without `Math.floor` the digit loop never ends in the way you expect.

> **Key idea**
>
> Digits: `% 10` and `/ 10`. Arrays: one pass, one remembered value. Hashing: count first, answer later. Strings: turn letters into indexes.

---

<a id="8-basic-maths"></a>

## 8. Basic Maths

### Theory

All problems here take a number apart, or ask what divides it. Two loops cover the whole topic.

- **Digit loop** `O(log N)` <!-- great -->
- **Divisor loop** `O(sqrt N)` <!-- good -->
- **Euclid** `O(log N)` <!-- great -->

1. **Digit loop**: `while (n > 0)`, take `n % 10`, then divide by 10.
2. **Build a number**: `result = result * 10 + digit` appends a digit on the right.
3. **Divisor loop**: test `i` while `i * i <= n`, and use both `i` and `n / i`.
4. **Euclid**: replace the larger number by the remainder until one of them is `0`.

> **Analogy** 🧱
>
> **Picture it — a stack of coins**
>
> `% 10` looks at the top coin, dividing by 10 takes it off. Building the reverse number means placing that coin on a new stack, so the order turns around.

```javascript
function buildFromDigits(digits) {
    let value = 0;
    for (const d of digits) value = value * 10 + d;
    return value;
}

console.log(buildFromDigits([4, 7, 2]));  // 472
```

```python
def build_from_digits(digits):
    value = 0
    for d in digits:
        value = value * 10 + d
    return value

print(build_from_digits([4, 7, 2]))  # 472
```

> **Interactive animation:** `code 8-c1`

> **Tip**
>
> Always test `0`. The loop `while (n > 0)` does not run at all for `0`, although `0` has one digit.

> **Warning**
>
> A square root loop that uses `i <= n` instead of `i * i <= n` is still correct, but a million times slower for large `n`.

> **Key idea**
>
> Peel digits from the right, collect divisors in pairs, and let the remainder do the work in `gcd`.

### Questions

1. Count all Digits of a Number (Basic)

Return how many digits the integer `n` has. `n` is `0` or larger.

```text
n = 4567 -> 4        n = 0 -> 1
```

<a id="8-basic-maths-q1-divide-until-nothing-is-left"></a>

#### 1. Divide until nothing is left **T(log N), S(1)**

Every division by 10 removes exactly one digit. So the number of divisions is the number of digits. Handle `0` first, because the loop would not run for it.

```javascript
// Approach: Divide until nothing is left
function countDigits(n) {
    if (n === 0) return 1;
    let count = 0;
    while (n > 0) {
        count++;
        n = Math.floor(n / 10);
    }
    return count;
}

console.log(countDigits(4567));  // 4
console.log(countDigits(0));  // 1

// Time Complexity: O(log N) - one pass per digit
// Space Complexity: O(1) - one counter
```

```python
# Approach: Divide until nothing is left
def count_digits(n):
    if n == 0:
        return 1
    count = 0
    while n > 0:
        count += 1
        n //= 10
    return count

print(count_digits(4567))  # 4
print(count_digits(0))  # 1

# Time Complexity: O(log N) - one pass per digit
# Space Complexity: O(1) - one counter
```

<a id="8-basic-maths-q1-use-the-length-of-the-text"></a>

#### 2. Use the length of the text **T(log N), S(log N)**

Writing the number as text gives the digits for free. It also handles `0` without a special case.

```javascript
// Approach: Use the length of the text
function countDigits(n) {
    return String(n).length;
}

console.log(countDigits(4567));  // 4
console.log(countDigits(0));  // 1

// Time Complexity: O(log N) - converting creates every digit once
// Space Complexity: O(log N) - the text holds all digits
```

```python
# Approach: Use the length of the text
def count_digits(n):
    return len(str(n))

print(count_digits(4567))  # 4
print(count_digits(0))  # 1

# Time Complexity: O(log N) - converting creates every digit once
# Space Complexity: O(log N) - the text holds all digits
```

> **Interview**
>
> A third answer is `floor(log10(n)) + 1`. Mention it, but also say that floating point rounding makes it risky near powers of 10.

> **Interactive animation:** `code 8-q1`

2. Count number of odd digits in a number (Basic)

Return how many digits of `n` are odd.

```text
n = 12345 -> 3   (1, 3 and 5)
```

<a id="8-basic-maths-q2-check-every-digit"></a>

#### 1. Check every digit **T(log N), S(1)**

Use the digit loop and add one more question: is this digit odd? `digit % 2` is `1` for odd digits, so you can add it directly.

```javascript
// Approach: Check every digit
function countOddDigits(n) {
    let odd = 0;
    while (n > 0) {
        const digit = n % 10;
        odd += digit % 2;
        n = Math.floor(n / 10);
    }
    return odd;
}

console.log(countOddDigits(12345));  // 3
console.log(countOddDigits(2468));  // 0

// Time Complexity: O(log N) - one pass per digit
// Space Complexity: O(1) - one counter
```

```python
# Approach: Check every digit
def count_odd_digits(n):
    odd = 0
    while n > 0:
        digit = n % 10
        odd += digit % 2
        n //= 10
    return odd

print(count_odd_digits(12345))  # 3
print(count_odd_digits(2468))  # 0

# Time Complexity: O(log N) - one pass per digit
# Space Complexity: O(1) - one counter
```

> **Interactive animation:** `code 8-q2`

3. Reverse a number (Core)

Return `n` with its digits in reverse order. Zeros that move to the front disappear.

```text
n = 1230 -> 321
```

<a id="8-basic-maths-q3-build-the-result-digit-by-digit"></a>

#### 1. Build the result digit by digit **T(log N), S(1)**

Take digits from the right of `n` and append them on the right of the result. `result * 10` makes room, `+ digit` fills it.

```javascript
// Approach: Build the result digit by digit
function reverseNumber(n) {
    let result = 0;
    while (n > 0) {
        const digit = n % 10;
        result = result * 10 + digit;
        n = Math.floor(n / 10);
    }
    return result;
}

console.log(reverseNumber(1230));  // 321
console.log(reverseNumber(7));  // 7

// Time Complexity: O(log N) - one pass per digit
// Space Complexity: O(1) - one number
```

```python
# Approach: Build the result digit by digit
def reverse_number(n):
    result = 0
    while n > 0:
        digit = n % 10
        result = result * 10 + digit
        n //= 10
    return result

print(reverse_number(1230))  # 321
print(reverse_number(7))  # 7

# Time Complexity: O(log N) - one pass per digit
# Space Complexity: O(1) - one number
```

> **Warning**
>
> The LeetCode version adds a 32-bit limit and negative numbers: work with the absolute value, put the sign back at the end, and return `0` if the result is outside the limit.

> **Interactive animation:** `code 8-q3`

4. Palindrome Number (Basic)

Return `true` if `n` reads the same from both sides. Negative numbers are never palindromes because of the minus sign.

```text
121 -> true      123 -> false      -121 -> false
```

<a id="8-basic-maths-q4-reverse-and-compare"></a>

#### 1. Reverse and compare **T(log N), S(1)**

Reverse the number and compare it with the original. Keep a copy, because the loop destroys `n`.

```javascript
// Approach: Reverse and compare
function isPalindromeNumber(n) {
    if (n < 0) return false;
    let rest = n, reversed = 0;
    while (rest > 0) {
        reversed = reversed * 10 + (rest % 10);
        rest = Math.floor(rest / 10);
    }
    return reversed === n;
}

console.log(isPalindromeNumber(121));  // true
console.log(isPalindromeNumber(123));  // false
console.log(isPalindromeNumber(-121));  // false

// Time Complexity: O(log N) - one pass per digit
// Space Complexity: O(1) - one extra number
```

```python
# Approach: Reverse and compare
def is_palindrome_number(n):
    if n < 0:
        return False
    rest, reversed_n = n, 0
    while rest > 0:
        reversed_n = reversed_n * 10 + rest % 10
        rest //= 10
    return reversed_n == n

print(is_palindrome_number(121))  # True
print(is_palindrome_number(123))  # False
print(is_palindrome_number(-121))  # False

# Time Complexity: O(log N) - one pass per digit
# Space Complexity: O(1) - one extra number
```

<a id="8-basic-maths-q4-reverse-only-half"></a>

#### 2. Reverse only half **T(log N), S(1)**

Stop when the reversed part is as long as the rest. With an odd number of digits the middle digit sits at the end of the reversed part, so drop it before comparing. The half can never overflow.

```javascript
// Approach: Reverse only half
function isPalindromeNumber(n) {
    if (n < 0 || (n % 10 === 0 && n !== 0)) return false;
    let half = 0;
    while (n > half) {
        half = half * 10 + (n % 10);
        n = Math.floor(n / 10);
    }
    return n === half || n === Math.floor(half / 10);
}

console.log(isPalindromeNumber(121));  // true
console.log(isPalindromeNumber(123));  // false
console.log(isPalindromeNumber(-121));  // false

// Time Complexity: O(log N) - half of the digits are processed
// Space Complexity: O(1) - one extra number
```

```python
# Approach: Reverse only half
def is_palindrome_number(n):
    if n < 0 or (n % 10 == 0 and n != 0):
        return False
    half = 0
    while n > half:
        half = half * 10 + n % 10
        n //= 10
    return n == half or n == half // 10

print(is_palindrome_number(121))  # True
print(is_palindrome_number(123))  # False
print(is_palindrome_number(-121))  # False

# Time Complexity: O(log N) - half of the digits are processed
# Space Complexity: O(1) - one extra number
```

> **Interactive animation:** `code 8-q4`

5. Return the Largest Digit in a Number (Basic)

Return the largest digit of `n`.

```text
n = 25879 -> 9
```

<a id="8-basic-maths-q5-remember-the-best-digit"></a>

#### 1. Remember the best digit **T(log N), S(1)**

This is "maximum of a list" where the list is the digits. Start with `0`, the smallest possible digit.

```javascript
// Approach: Remember the best digit
function largestDigit(n) {
    let best = 0;
    while (n > 0) {
        best = Math.max(best, n % 10);
        n = Math.floor(n / 10);
    }
    return best;
}

console.log(largestDigit(2583));  // 8
console.log(largestDigit(0));  // 0

// Time Complexity: O(log N) - one pass per digit
// Space Complexity: O(1) - one remembered digit
```

```python
# Approach: Remember the best digit
def largest_digit(n):
    best = 0
    while n > 0:
        best = max(best, n % 10)
        n //= 10
    return best

print(largest_digit(2583))  # 8
print(largest_digit(0))  # 0

# Time Complexity: O(log N) - one pass per digit
# Space Complexity: O(1) - one remembered digit
```

> **Tip**
>
> You can stop early when you meet a `9`: no digit can beat it.

> **Interactive animation:** `code 8-q5`

6. Factorial of a given number (Basic)

Return `n! = 1 * 2 * ... * n`. By definition `0! = 1`.

```text
n = 5 -> 120
```

<a id="8-basic-maths-q6-multiply-step-by-step"></a>

#### 1. Multiply step by step **T(N), S(1)**

Keep a product and multiply it by every number up to `n`. Start with `1`, not `0`: a product that starts at zero stays zero.

```javascript
// Approach: Multiply step by step
function factorial(n) {
    let product = 1;
    for (let i = 2; i <= n; i++) product *= i;
    return product;
}

console.log(factorial(5));  // 120
console.log(factorial(0));  // 1

// Time Complexity: O(N) - n multiplications
// Space Complexity: O(1) - one product
```

```python
# Approach: Multiply step by step
def factorial(n):
    product = 1
    for i in range(2, n + 1):
        product *= i
    return product

print(factorial(5))  # 120
print(factorial(0))  # 1

# Time Complexity: O(N) - n multiplications
# Space Complexity: O(1) - one product
```

> **Warning**
>
> Factorials explode. `21!` no longer fits into 64 bits, and JavaScript numbers are exact only up to `18!`. Use `BigInt` there; Python integers grow as needed.

> **Interactive animation:** `code 8-q6`

7. Check if the Number is Armstrong (Basic)

An Armstrong number equals the sum of its digits, each raised to the power of the number of digits.

```text
153 -> 1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153 -> true
```

<a id="8-basic-maths-q7-sum-the-powers"></a>

#### 1. Sum the powers **T(log N), S(1)**

You need the digit count before you can compute any power. So go over the digits twice: first count, then sum.

```javascript
// Approach: Sum the powers
function isArmstrong(n) {
    const k = String(n).length;
    let sum = 0;
    for (let rest = n; rest > 0; rest = Math.floor(rest / 10)) {
        sum += (rest % 10) ** k;
    }
    return sum === n;
}

console.log(isArmstrong(153));  // true
console.log(isArmstrong(1634));  // true
console.log(isArmstrong(123));  // false

// Time Complexity: O(log N) - the digits are read twice
// Space Complexity: O(1) - a few numbers
```

```python
# Approach: Sum the powers
def is_armstrong(n):
    k = len(str(n))
    total, rest = 0, n
    while rest > 0:
        total += (rest % 10) ** k
        rest //= 10
    return total == n

print(is_armstrong(153))  # True
print(is_armstrong(1634))  # True
print(is_armstrong(123))  # False

# Time Complexity: O(log N) - the digits are read twice
# Space Complexity: O(1) - a few numbers
```

> **Interactive animation:** `code 8-q7`

8. Check for Perfect Number (Basic)

A perfect number equals the sum of its divisors, without the number itself.

```text
28 = 1 + 2 + 4 + 7 + 14 -> true
```

<a id="8-basic-maths-q8-test-every-smaller-number"></a>

#### 1. Test every smaller number **T(N), S(1)**

No divisor except `n` itself is larger than `n / 2`. Test all numbers up to there and add those that divide `n`.

```javascript
// Approach: Test every smaller number
function isPerfect(n) {
    let sum = 0;
    for (let i = 1; i <= n / 2; i++) {
        if (n % i === 0) sum += i;
    }
    return n > 1 && sum === n;
}

console.log(isPerfect(6));  // true
console.log(isPerfect(28));  // true
console.log(isPerfect(12));  // false

// Time Complexity: O(N) - n / 2 checks
// Space Complexity: O(1) - one sum
```

```python
# Approach: Test every smaller number
def is_perfect(n):
    total = 0
    for i in range(1, n // 2 + 1):
        if n % i == 0:
            total += i
    return n > 1 and total == n

print(is_perfect(6))  # True
print(is_perfect(28))  # True
print(is_perfect(12))  # False

# Time Complexity: O(N) - n / 2 checks
# Space Complexity: O(1) - one sum
```

<a id="8-basic-maths-q8-collect-divisors-in-pairs"></a>

#### 2. Collect divisors in pairs **T(sqrt N), S(1)**

If `i` divides `n`, then `n / i` divides it too. One of the pair is at most the square root, so testing up to there finds both. Start with `1` and begin the loop at `2`, so that `n` itself is never added.

```javascript
// Approach: Collect divisors in pairs
function isPerfect(n) {
    if (n < 2) return false;
    let sum = 1;
    for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) {
            sum += i;
            if (i !== n / i) sum += n / i;
        }
    }
    return sum === n;
}

console.log(isPerfect(6));  // true
console.log(isPerfect(28));  // true
console.log(isPerfect(12));  // false

// Time Complexity: O(sqrt N) - i stops at the square root
// Space Complexity: O(1) - one sum
```

```python
# Approach: Collect divisors in pairs
def is_perfect(n):
    if n < 2:
        return False
    total = 1
    i = 2
    while i * i <= n:
        if n % i == 0:
            total += i
            if i != n // i:
                total += n // i
        i += 1
    return total == n

print(is_perfect(6))  # True
print(is_perfect(28))  # True
print(is_perfect(12))  # False

# Time Complexity: O(sqrt N) - i stops at the square root
# Space Complexity: O(1) - one sum
```

> **Interactive animation:** `code 8-q8`

9. Check for Prime Number (Core)

A prime has exactly two divisors: `1` and itself. Return whether `n` is prime.

```text
17 -> true      21 -> false      1 -> false
```

<a id="8-basic-maths-q9-count-all-divisors"></a>

#### 1. Count all divisors **T(N), S(1)**

This is the definition written as code. It is slow, but it is a good reference to test a faster version.

```javascript
// Approach: Count all divisors
function isPrime(n) {
    let divisors = 0;
    for (let i = 1; i <= n; i++) {
        if (n % i === 0) divisors++;
    }
    return divisors === 2;
}

console.log(isPrime(7));  // true
console.log(isPrime(21));  // false
console.log(isPrime(1));  // false

// Time Complexity: O(N) - every number up to n is tested
// Space Complexity: O(1) - one counter
```

```python
# Approach: Count all divisors
def is_prime(n):
    divisors = 0
    for i in range(1, n + 1):
        if n % i == 0:
            divisors += 1
    return divisors == 2

print(is_prime(7))  # True
print(is_prime(21))  # False
print(is_prime(1))  # False

# Time Complexity: O(N) - every number up to n is tested
# Space Complexity: O(1) - one counter
```

<a id="8-basic-maths-q9-stop-at-the-square-root"></a>

#### 2. Stop at the square root **T(sqrt N), S(1)**

If `n = a * b`, one of the two factors is at most the square root of `n`. So if no divisor appears up to there, none exists. Leave as soon as one is found.

```javascript
// Approach: Stop at the square root
function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) return false;
    }
    return true;
}

console.log(isPrime(7));  // true
console.log(isPrime(21));  // false
console.log(isPrime(1));  // false

// Time Complexity: O(sqrt N) - i stops at the square root
// Space Complexity: O(1) - one loop variable
```

```python
# Approach: Stop at the square root
def is_prime(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True

print(is_prime(7))  # True
print(is_prime(21))  # False
print(is_prime(1))  # False

# Time Complexity: O(sqrt N) - i stops at the square root
# Space Complexity: O(1) - one loop variable
```

> **Interactive animation:** `code 8-q9`

10. Count of Prime Numbers till N (Basic)

Return how many primes are in the range `2` to `n`, including `n`.

```text
n = 10 -> 4   (2, 3, 5, 7)
```

<a id="8-basic-maths-q10-test-each-number"></a>

#### 1. Test each number **T(N * sqrt N), S(1)**

Reuse the prime check from the last question for every number up to `n`.

```javascript
// Approach: Test each number
function countPrimes(n) {
    const isPrime = (x) => {
        for (let i = 2; i * i <= x; i++) if (x % i === 0) return false;
        return x >= 2;
    };
    let count = 0;
    for (let x = 2; x <= n; x++) {
        if (isPrime(x)) count++;
    }
    return count;
}

console.log(countPrimes(10));  // 4
console.log(countPrimes(100));  // 25

// Time Complexity: O(N * sqrt N) - one square root test per number
// Space Complexity: O(1) - two counters
```

```python
# Approach: Test each number
def count_primes(n):
    def is_prime(x):
        i = 2
        while i * i <= x:
            if x % i == 0:
                return False
            i += 1
        return x >= 2

    count = 0
    for x in range(2, n + 1):
        if is_prime(x):
            count += 1
    return count

print(count_primes(10))  # 4
print(count_primes(100))  # 25

# Time Complexity: O(N * sqrt N) - one square root test per number
# Space Complexity: O(1) - two counters
```

<a id="8-basic-maths-q10-cross-out-multiples"></a>

#### 2. Cross out multiples **T(N log log N), S(N)**

Do not test numbers, remove the wrong ones. Every number that is still marked when you reach it is prime, and then all its multiples are not. The last unit of this course studies this sieve in depth.

```javascript
// Approach: Cross out multiples
function countPrimes(n) {
    const prime = Array(n + 1).fill(true);
    let count = 0;
    for (let x = 2; x <= n; x++) {
        if (!prime[x]) continue;
        count++;
        for (let m = x * x; m <= n; m += x) prime[m] = false;
    }
    return count;
}

console.log(countPrimes(10));  // 4
console.log(countPrimes(100));  // 25

// Time Complexity: O(N log log N) - each prime crosses out its multiples
// Space Complexity: O(N) - one flag per number
```

```python
# Approach: Cross out multiples
def count_primes(n):
    prime = [True] * (n + 1)
    count = 0
    for x in range(2, n + 1):
        if not prime[x]:
            continue
        count += 1
        for m in range(x * x, n + 1, x):
            prime[m] = False
    return count

print(count_primes(10))  # 4
print(count_primes(100))  # 25

# Time Complexity: O(N log log N) - each prime crosses out its multiples
# Space Complexity: O(N) - one flag per number
```

> **Interactive animation:** `code 8-q10`

11. GCD of Two Numbers (Core)

Return the greatest number that divides both `a` and `b`.

```text
a = 48, b = 18 -> 6
```

<a id="8-basic-maths-q11-try-from-the-top"></a>

#### 1. Try from the top **T(min(a, b)), S(1)**

The answer cannot be larger than the smaller number. Start there and walk down; the first common divisor is the greatest.

```javascript
// Approach: Try from the top
function gcd(a, b) {
    for (let d = Math.min(a, b); d > 1; d--) {
        if (a % d === 0 && b % d === 0) return d;
    }
    return 1;
}

console.log(gcd(12, 8));  // 4
console.log(gcd(48, 18));  // 6
console.log(gcd(7, 5));  // 1

// Time Complexity: O(min(a, b)) - up to min(a, b) checks
// Space Complexity: O(1) - one loop variable
```

```python
# Approach: Try from the top
def gcd(a, b):
    for d in range(min(a, b), 1, -1):
        if a % d == 0 and b % d == 0:
            return d
    return 1

print(gcd(12, 8))  # 4
print(gcd(48, 18))  # 6
print(gcd(7, 5))  # 1

# Time Complexity: O(min(a, b)) - up to min(a, b) checks
# Space Complexity: O(1) - one loop variable
```

<a id="8-basic-maths-q11-euclids-algorithm"></a>

#### 2. Euclid's algorithm **T(log min(a, b)), S(1)**

Every common divisor of `a` and `b` also divides the remainder `a % b`. So `(a, b)` and `(b, a % b)` have the same answer, but much smaller numbers. When the remainder is `0`, the other number is the answer.

```javascript
// Approach: Euclid's algorithm
function gcd(a, b) {
    while (b !== 0) {
        [a, b] = [b, a % b];
    }
    return a;
}

console.log(gcd(12, 8));  // 4
console.log(gcd(48, 18));  // 6
console.log(gcd(7, 5));  // 1

// Time Complexity: O(log min(a, b)) - the remainder at least halves every two steps
// Space Complexity: O(1) - two numbers
```

```python
# Approach: Euclid's algorithm
def gcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a

print(gcd(12, 8))  # 4
print(gcd(48, 18))  # 6
print(gcd(7, 5))  # 1

# Time Complexity: O(log min(a, b)) - the remainder at least halves every two steps
# Space Complexity: O(1) - two numbers
```

> **Tip**
>
> Picture a floor of size `a` by `b`. The gcd is the side of the largest square tile that covers it without cutting.

> **Interactive animation:** `code 8-q11`

12. LCM of two numbers (Core)

Return the smallest number that is a multiple of both `a` and `b`.

```text
a = 4, b = 6 -> 12
```

<a id="8-basic-maths-q12-walk-over-multiples"></a>

#### 1. Walk over multiples **T(b), S(1)**

Every candidate must be a multiple of the larger number. Step through these multiples until the other number divides one of them.

```javascript
// Approach: Walk over multiples
function lcm(a, b) {
    const big = Math.max(a, b), small = Math.min(a, b);
    let multiple = big;
    while (multiple % small !== 0) multiple += big;
    return multiple;
}

console.log(lcm(4, 6));  // 12
console.log(lcm(3, 7));  // 21

// Time Complexity: O(b) - at most b multiples of a are tested
// Space Complexity: O(1) - one number
```

```python
# Approach: Walk over multiples
def lcm(a, b):
    big, small = max(a, b), min(a, b)
    multiple = big
    while multiple % small != 0:
        multiple += big
    return multiple

print(lcm(4, 6))  # 12
print(lcm(3, 7))  # 21

# Time Complexity: O(b) - at most b multiples of a are tested
# Space Complexity: O(1) - one number
```

<a id="8-basic-maths-q12-use-the-gcd"></a>

#### 2. Use the GCD **T(log min(a, b)), S(1)**

`a * b` contains the common part twice. Divide it out once: `lcm = a / gcd * b`. Dividing **before** multiplying keeps the numbers small.

```javascript
// Approach: Use the GCD
function lcm(a, b) {
    let x = a, y = b;
    while (y !== 0) [x, y] = [y, x % y];
    return (a / x) * b;
}

console.log(lcm(4, 6));  // 12
console.log(lcm(3, 7));  // 21

// Time Complexity: O(log min(a, b)) - one run of Euclid
// Space Complexity: O(1) - two numbers
```

```python
# Approach: Use the GCD
def lcm(a, b):
    x, y = a, b
    while y != 0:
        x, y = y, x % y
    return a // x * b

print(lcm(4, 6))  # 12
print(lcm(3, 7))  # 21

# Time Complexity: O(log min(a, b)) - one run of Euclid
# Space Complexity: O(1) - two numbers
```

> **Interactive animation:** `code 8-q12`

13. Divisors of a Number (Core)

Return all divisors of `n` in increasing order.

```text
n = 36 -> [1, 2, 3, 4, 6, 9, 12, 18, 36]
```

<a id="8-basic-maths-q13-test-every-number"></a>

#### 1. Test every number **T(N), S(1)**

Simple and already sorted, but far too slow for large `n`.

```javascript
// Approach: Test every number
function divisors(n) {
    const out = [];
    for (let i = 1; i <= n; i++) if (n % i === 0) out.push(i);
    return out;
}

console.log(divisors(12));  // [ 1, 2, 3, 4, 6, 12 ]
console.log(divisors(16));  // [ 1, 2, 4, 8, 16 ]

// Time Complexity: O(N) - n checks
// Space Complexity: O(1) - only the answer is stored
```

```python
# Approach: Test every number
def divisors(n):
    out = []
    for i in range(1, n + 1):
        if n % i == 0:
            out.append(i)
    return out

print(divisors(12))  # [1, 2, 3, 4, 6, 12]
print(divisors(16))  # [1, 2, 4, 8, 16]

# Time Complexity: O(N) - n checks
# Space Complexity: O(1) - only the answer is stored
```

<a id="8-basic-maths-q13-pairs-up-to-the-square-root"></a>

#### 2. Pairs up to the square root **T(sqrt N), S(1)**

Each hit `i` gives the partner `n / i`. Collect the small ones in order and the large ones separately, then join them with the large ones reversed. No sorting is needed. Skip the partner when `i * i = n`.

```javascript
// Approach: Pairs up to the square root
function divisors(n) {
    const small = [], large = [];
    for (let i = 1; i * i <= n; i++) {
        if (n % i === 0) {
            small.push(i);
            if (i !== n / i) large.push(n / i);
        }
    }
    return small.concat(large.reverse());
}

console.log(divisors(12));  // [ 1, 2, 3, 4, 6, 12 ]
console.log(divisors(16));  // [ 1, 2, 4, 8, 16 ]

// Time Complexity: O(sqrt N) - i stops at the square root
// Space Complexity: O(1) - only the answer is stored
```

```python
# Approach: Pairs up to the square root
def divisors(n):
    small, large = [], []
    i = 1
    while i * i <= n:
        if n % i == 0:
            small.append(i)
            if i != n // i:
                large.append(n // i)
        i += 1
    return small + large[::-1]

print(divisors(12))  # [1, 2, 3, 4, 6, 12]
print(divisors(16))  # [1, 2, 4, 8, 16]

# Time Complexity: O(sqrt N) - i stops at the square root
# Space Complexity: O(1) - only the answer is stored
```

> **Interactive animation:** `code 8-q13`

---

<a id="9-basic-arrays"></a>

## 9. Basic Arrays

### Theory

Four short problems, one shape: go through the array once and carry a small piece of information from item to item.

1. **Decide what to remember**: a sum, a count, the previous item, or two positions.
2. **Choose its start value**: `0` for sums and counts, the first item for comparisons.
3. **Update it in the loop**, then return it.

> **Analogy** 🧱
>
> **Picture it — a cashier**
>
> A cashier does not look at all items again for each new one. They keep one running total and update it. A one-pass array loop is exactly that.

```javascript
function runningTotals(nums) {
    const totals = [];
    let sum = 0;
    for (const x of nums) {
        sum += x;
        totals.push(sum);
    }
    return totals;
}

console.log(runningTotals([4, 2, 7]));  // [ 4, 6, 13 ]
```

```python
def running_totals(nums):
    totals = []
    total = 0
    for x in nums:
        total += x
        totals.append(total)
    return totals

print(running_totals([4, 2, 7]))  # [4, 6, 13]
```

> **Interactive animation:** `code 9-c1`

> **Tip**
>
> Test three inputs every time: an empty array, one item, and a normal case.

> **Warning**
>
> When you compare neighbours `nums[i]` and `nums[i + 1]`, stop at `n - 2`. Going one further reads outside the array.

> **Key idea**
>
> One pass, one remembered value. Say in one sentence what the variable means after `i` items, and the loop is correct.

### Questions

1. Sum of Array Elements (Basic)

Return the sum of all items of `nums`.

```text
[1, 2, 3, 4] -> 10
```

<a id="9-basic-arrays-q1-running-sum"></a>

#### 1. Running sum **T(N), S(1)**

After `i` items, `sum` holds the total of exactly these items. That sentence is true before, during and after the loop, so the final value is the answer.

```javascript
// Approach: Running sum
function arraySum(nums) {
    let sum = 0;
    for (const x of nums) sum += x;
    return sum;
}

console.log(arraySum([1, 2, 3, 4]));  // 10
console.log(arraySum([]));  // 0

// Time Complexity: O(N) - every item is added once
// Space Complexity: O(1) - one sum
```

```python
# Approach: Running sum
def array_sum(nums):
    total = 0
    for x in nums:
        total += x
    return total

print(array_sum([1, 2, 3, 4]))  # 10
print(array_sum([]))  # 0

# Time Complexity: O(N) - every item is added once
# Space Complexity: O(1) - one sum
```

> **Interactive animation:** `code 9-q1`

2. Count of odd numbers in Array (Basic)

Return how many items of `nums` are odd.

```text
[1, 2, 3, 4, 5] -> 3
```

<a id="9-basic-arrays-q2-check-and-count"></a>

#### 1. Check and count **T(N), S(1)**

Use the remainder by 2. Compare with `!== 0` instead of `=== 1`: in JavaScript `-3 % 2` is `-1`.

```javascript
// Approach: Check and count
function countOdd(nums) {
    let count = 0;
    for (const x of nums) {
        if (x % 2 !== 0) count++;
    }
    return count;
}

console.log(countOdd([1, 2, 3, 4, 5]));  // 3
console.log(countOdd([-3, 2]));  // 1

// Time Complexity: O(N) - every item is checked once
// Space Complexity: O(1) - one counter
```

```python
# Approach: Check and count
def count_odd(nums):
    count = 0
    for x in nums:
        if x % 2 != 0:
            count += 1
    return count

print(count_odd([1, 2, 3, 4, 5]))  # 3
print(count_odd([-3, 2]))  # 1

# Time Complexity: O(N) - every item is checked once
# Space Complexity: O(1) - one counter
```

> **Interactive animation:** `code 9-q2`

3. Check if the Array is Sorted I (Basic)

Return `true` if `nums` is in non-decreasing order: every item is at least as large as the one before it.

```text
[1, 2, 2, 5] -> true      [1, 3, 2] -> false
```

<a id="9-basic-arrays-q3-compare-neighbours"></a>

#### 1. Compare neighbours **T(N), S(1)**

Sorted means that no neighbour pair is in the wrong order. One wrong pair is enough to answer `false`, so leave the loop at once.

```javascript
// Approach: Compare neighbours
function isSorted(nums) {
    for (let i = 1; i < nums.length; i++) {
        if (nums[i - 1] > nums[i]) return false;
    }
    return true;
}

console.log(isSorted([1, 2, 2, 5]));  // true
console.log(isSorted([1, 3, 2]));  // false

// Time Complexity: O(N) - n - 1 comparisons
// Space Complexity: O(1) - one index
```

```python
# Approach: Compare neighbours
def is_sorted(nums):
    for i in range(1, len(nums)):
        if nums[i - 1] > nums[i]:
            return False
    return True

print(is_sorted([1, 2, 2, 5]))  # True
print(is_sorted([1, 3, 2]))  # False

# Time Complexity: O(N) - n - 1 comparisons
# Space Complexity: O(1) - one index
```

> **Interactive animation:** `code 9-q3`

4. Reverse an array (Basic)

Reverse the order of the items inside the same array.

```text
[1, 2, 3, 4, 5] -> [5, 4, 3, 2, 1]
```

<a id="9-basic-arrays-q4-copy-into-a-second-array"></a>

#### 1. Copy into a second array **T(N), S(N)**

Read from the back and write to a new array. Easy to get right, but it needs a full copy.

```javascript
// Approach: Copy into a second array
function reverseArray(nums) {
    const out = [];
    for (let i = nums.length - 1; i >= 0; i--) out.push(nums[i]);
    return out;
}

console.log(reverseArray([1, 2, 3, 4, 5]));  // [ 5, 4, 3, 2, 1 ]

// Time Complexity: O(N) - every item is copied once
// Space Complexity: O(N) - a second array
```

```python
# Approach: Copy into a second array
def reverse_array(nums):
    out = []
    for i in range(len(nums) - 1, -1, -1):
        out.append(nums[i])
    return out

print(reverse_array([1, 2, 3, 4, 5]))  # [5, 4, 3, 2, 1]

# Time Complexity: O(N) - every item is copied once
# Space Complexity: O(N) - a second array
```

<a id="9-basic-arrays-q4-two-pointers"></a>

#### 2. Two pointers **T(N), S(1)**

The first item belongs at the end and the last at the front, so swap them. Then the same is true for the next pair inside. Stop when the pointers meet: the middle item is already in place.

```javascript
// Approach: Two pointers
function reverseArray(nums) {
    let left = 0, right = nums.length - 1;
    while (left < right) {
        [nums[left], nums[right]] = [nums[right], nums[left]];
        left++;
        right--;
    }
    return nums;
}

console.log(reverseArray([1, 2, 3, 4, 5]));  // [ 5, 4, 3, 2, 1 ]

// Time Complexity: O(N) - n / 2 swaps
// Space Complexity: O(1) - two positions
```

```python
# Approach: Two pointers
def reverse_array(nums):
    left, right = 0, len(nums) - 1
    while left < right:
        nums[left], nums[right] = nums[right], nums[left]
        left += 1
        right -= 1
    return nums

print(reverse_array([1, 2, 3, 4, 5]))  # [5, 4, 3, 2, 1]

# Time Complexity: O(N) - n / 2 swaps
# Space Complexity: O(1) - two positions
```

> **Interactive animation:** `code 9-q4`

---

<a id="10-basic-hashing"></a>

## 10. Basic Hashing

### Theory

All three problems start with the same step: count how often each value appears. After that, the answer is a small question about the counts.

1. **Pass 1**: build the map `value -> frequency`.
2. **Pass 2**: go over the map, not over the array, and find the wanted frequency.
3. Decide what happens on a **tie**. Here the smaller value wins.

> **Analogy** 🧱
>
> **Picture it — counting votes**
>
> First you put every ballot on the pile of its candidate. Only when all ballots are sorted do you compare the piles. Comparing earlier gives wrong winners.

```javascript
function countVotes(nums) {
    const count = new Map();
    for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
    return [...count.values()];
}

console.log(countVotes([5, 5, 2, 9, 2, 5]));  // [ 3, 2, 1 ]
```

```python
def count_votes(nums):
    count = {}
    for x in nums:
        count[x] = count.get(x, 0) + 1
    return list(count.values())

print(count_votes([5, 5, 2, 9, 2, 5]))  # [3, 2, 1]
```

> **Interactive animation:** `code 10-c1`

> **Tip**
>
> If the values are small, for example `1` to `10^5`, an array as a counter is faster than a map.

> **Warning**
>
> The brute force "count each item with an inner loop" is `O(N^2)`. If you see a loop that counts inside another loop, a map is missing.

> **Key idea**
>
> Count first, then ask. Two simple passes are better than one clever one.

### Questions

1. Highest Occurring Element in an Array (Core)

Return the value that appears most often. If several values tie, return the smallest of them.

```text
[1, 2, 2, 3, 3] -> 2   (2 and 3 both appear twice)
```

<a id="10-basic-hashing-q1-count-with-an-inner-loop"></a>

#### 1. Count with an inner loop **T(N^2), S(1)**

For each item, count its appearances in the whole array and keep the best. The same value is counted again and again, which is the waste to remove.

```javascript
// Approach: Count with an inner loop
function mostFrequent(nums) {
    let best = null, bestCount = 0;
    for (const x of nums) {
        let count = 0;
        for (const y of nums) if (y === x) count++;
        if (count > bestCount || (count === bestCount && x < best)) {
            best = x;
            bestCount = count;
        }
    }
    return best;
}

console.log(mostFrequent([3, 2, 2, 3]));  // 2
console.log(mostFrequent([1, 2, 2, 3, 3, 3]));  // 3

// Time Complexity: O(N^2) - each item is compared with all items
// Space Complexity: O(1) - a few variables
```

```python
# Approach: Count with an inner loop
def most_frequent(nums):
    best, best_count = None, 0
    for x in nums:
        count = 0
        for y in nums:
            if y == x:
                count += 1
        if count > best_count or (count == best_count and x < best):
            best, best_count = x, count
    return best

print(most_frequent([3, 2, 2, 3]))  # 2
print(most_frequent([1, 2, 2, 3, 3, 3]))  # 3

# Time Complexity: O(N^2) - each item is compared with all items
# Space Complexity: O(1) - a few variables
```

<a id="10-basic-hashing-q1-frequency-map"></a>

#### 2. Frequency map **T(N), S(N)**

Count each value once in a map. Then compare the counts, and break ties with the value itself.

```javascript
// Approach: Frequency map
function mostFrequent(nums) {
    const count = new Map();
    for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
    let best = null, bestCount = 0;
    for (const [x, c] of count) {
        if (c > bestCount || (c === bestCount && x < best)) {
            best = x;
            bestCount = c;
        }
    }
    return best;
}

console.log(mostFrequent([3, 2, 2, 3]));  // 2
console.log(mostFrequent([1, 2, 2, 3, 3, 3]));  // 3

// Time Complexity: O(N) - one pass to count, one over the map
// Space Complexity: O(N) - one entry per different value
```

```python
# Approach: Frequency map
def most_frequent(nums):
    count = {}
    for x in nums:
        count[x] = count.get(x, 0) + 1
    best, best_count = None, 0
    for x, c in count.items():
        if c > best_count or (c == best_count and x < best):
            best, best_count = x, c
    return best

print(most_frequent([3, 2, 2, 3]))  # 2
print(most_frequent([1, 2, 2, 3, 3, 3]))  # 3

# Time Complexity: O(N) - one pass to count, one over the map
# Space Complexity: O(N) - one entry per different value
```

> **Interactive animation:** `code 10-q1`

2. Second Highest Occurring Element (Core)

Return the value with the second highest frequency. Several values with the **highest** frequency count as one group. On a tie return the smallest value, and return `-1` if there is no second frequency.

```text
[1, 2, 2, 3, 3, 3] -> 2      [4, 4, 5, 5] -> -1
```

<a id="10-basic-hashing-q2-track-the-two-best-frequencies"></a>

#### 1. Track the two best frequencies **T(N), S(N)**

First find the highest frequency. Then look for the best value among those with a **smaller** frequency. Two simple passes over the map avoid all tricky cases of a combined update.

```javascript
// Approach: Track the two best frequencies
function secondMostFrequent(nums) {
    const count = new Map();
    for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
    const highest = Math.max(...count.values());
    let best = -1, bestCount = 0;
    for (const [x, c] of count) {
        if (c === highest) continue;
        if (c > bestCount || (c === bestCount && x < best)) {
            best = x;
            bestCount = c;
        }
    }
    return best;
}

console.log(secondMostFrequent([1, 2, 2, 3, 3, 3]));  // 2
console.log(secondMostFrequent([4, 4, 5, 5]));  // -1

// Time Complexity: O(N) - one pass to count, two over the map
// Space Complexity: O(N) - one entry per different value
```

```python
# Approach: Track the two best frequencies
def second_most_frequent(nums):
    count = {}
    for x in nums:
        count[x] = count.get(x, 0) + 1
    highest = max(count.values())
    best, best_count = -1, 0
    for x, c in count.items():
        if c == highest:
            continue
        if c > best_count or (c == best_count and x < best):
            best, best_count = x, c
    return best

print(second_most_frequent([1, 2, 2, 3, 3, 3]))  # 2
print(second_most_frequent([4, 4, 5, 5]))  # -1

# Time Complexity: O(N) - one pass to count, two over the map
# Space Complexity: O(N) - one entry per different value
```

> **Interactive animation:** `code 10-q2`

3. Sum of Highest and Lowest Frequency (Core)

Return the highest frequency plus the lowest frequency.

```text
[1, 2, 2, 3, 3, 3] -> 3 + 1 = 4
```

<a id="10-basic-hashing-q3-count-then-take-max-and-min"></a>

#### 1. Count, then take max and min **T(N), S(N)**

The values themselves do not matter any more, only the counts. If there is just one different value, its frequency is both the highest and the lowest.

```javascript
// Approach: Count, then take max and min
function frequencySum(nums) {
    const count = new Map();
    for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
    let high = 0, low = Infinity;
    for (const c of count.values()) {
        high = Math.max(high, c);
        low = Math.min(low, c);
    }
    return high + low;
}

console.log(frequencySum([1, 2, 2, 3, 3, 3]));  // 4
console.log(frequencySum([4, 4, 5, 5]));  // 4

// Time Complexity: O(N) - one pass to count, one over the map
// Space Complexity: O(N) - one entry per different value
```

```python
# Approach: Count, then take max and min
def frequency_sum(nums):
    count = {}
    for x in nums:
        count[x] = count.get(x, 0) + 1
    high, low = 0, float("inf")
    for c in count.values():
        high = max(high, c)
        low = min(low, c)
    return high + low

print(frequency_sum([1, 2, 2, 3, 3, 3]))  # 4
print(frequency_sum([4, 4, 5, 5]))  # 4

# Time Complexity: O(N) - one pass to count, one over the map
# Space Complexity: O(N) - one entry per different value
```

> **Interactive animation:** `code 10-q3`

---

<a id="11-basic-strings"></a>

## 11. Basic Strings

### Theory

String problems use the tools you already have: two pointers, one pass, and counting. Only the items are letters now.

1. **Mirror questions** (reverse, palindrome): two pointers from the ends.
2. **Common part questions**: compare position by position and stop at the first difference.
3. **Same letters questions** (anagram, frequency): count the letters, ignore the order.
4. **Mapping questions** (isomorphic): remember for each letter what it stands for.

> **Analogy** 🧱
>
> **Picture it — Scrabble tiles**
>
> For an anagram you throw the tiles into a bag and count them: order is lost, and that is fine. For a palindrome the tiles stay on the board and you compare from both ends.

```javascript
function letterCounts(word) {
    const count = Array(26).fill(0);
    for (const ch of word) count[ch.charCodeAt(0) - 97]++;
    return count.slice(0, 5);   // only a to e, to keep it short
}

console.log(letterCounts("abacab"));  // [ 3, 2, 1, 0, 0 ]
```

```python
def letter_counts(word):
    count = [0] * 26
    for ch in word:
        count[ord(ch) - 97] += 1
    return count[:5]   # only a to e, to keep it short

print(letter_counts("abacab"))  # [3, 2, 1, 0, 0]
```

> **Interactive animation:** `code 11-c1`

> **Tip**
>
> Ask first: does the order matter? If not, count. If yes, use pointers.

> **Warning**
>
> Adding to a string in a loop can copy the whole string each time, which is `O(N^2)`. Collect parts in an array and join them once.

> **Key idea**
>
> Order matters: pointers. Order does not matter: counters.

### Questions

1. Reverse a String II (Basic)

The string is given as an array of characters. Reverse it in place, without a second array.

```text
["h","e","l","l","o"] -> ["o","l","l","e","h"]
```

<a id="11-basic-strings-q1-swap-from-both-ends"></a>

#### 1. Swap from both ends **T(N), S(1)**

Exactly the array reversal: swap the outer pair, move inside, stop when the pointers meet.

```javascript
// Approach: Swap from both ends
function reverseString(s) {
    let left = 0, right = s.length - 1;
    while (left < right) {
        [s[left], s[right]] = [s[right], s[left]];
        left++;
        right--;
    }
    return s;
}

console.log(reverseString(["h", "e", "l", "l", "o"]).join(""));  // olleh

// Time Complexity: O(N) - n / 2 swaps
// Space Complexity: O(1) - two positions
```

```python
# Approach: Swap from both ends
def reverse_string(s):
    left, right = 0, len(s) - 1
    while left < right:
        s[left], s[right] = s[right], s[left]
        left += 1
        right -= 1
    return s

print("".join(reverse_string(["h", "e", "l", "l", "o"])))  # olleh

# Time Complexity: O(N) - n / 2 swaps
# Space Complexity: O(1) - two positions
```

> **Interactive animation:** `code 11-q1`

2. Palindrome Check (Core)

Return `true` if the string reads the same from both sides.

```text
"racecar" -> true      "apple" -> false
```

<a id="11-basic-strings-q2-compare-with-the-reversed-string"></a>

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

<a id="11-basic-strings-q2-two-pointers"></a>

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

3. Largest Odd Number in a String (Core)

`num` is a large number as a string. Return the largest odd number that is a contiguous part of it, or `""` if there is none. The answer has no leading zeros.

```text
"5347" -> "5347"      "35428" -> "35"      "2468" -> ""
```

<a id="11-basic-strings-q3-cut-at-the-last-odd-digit"></a>

#### 1. Cut at the last odd digit **T(N), S(1)**

A number is odd when its **last** digit is odd. A longer number is larger, so start at the front and cut behind the last odd digit. Then skip zeros at the front.

```javascript
// Approach: Cut at the last odd digit
function largestOdd(num) {
    let end = num.length - 1;
    while (end >= 0 && Number(num[end]) % 2 === 0) end--;
    let start = 0;
    while (start <= end && num[start] === "0") start++;
    return num.slice(start, end + 1);
}

console.log(largestOdd("35428"));  // 35
console.log(largestOdd("0214638"));  // 21463
console.log(largestOdd("2468") === "");  // true

// Time Complexity: O(N) - one pass from each side
// Space Complexity: O(1) - only positions
```

```python
# Approach: Cut at the last odd digit
def largest_odd(num):
    end = len(num) - 1
    while end >= 0 and int(num[end]) % 2 == 0:
        end -= 1
    start = 0
    while start <= end and num[start] == "0":
        start += 1
    return num[start:end + 1]

print(largest_odd("35428"))  # 35
print(largest_odd("0214638"))  # 21463
print(largest_odd("2468") == "")  # True

# Time Complexity: O(N) - one pass from each side
# Space Complexity: O(1) - only positions
```

> **Interactive animation:** `code 11-q3`

4. Longest Common Prefix (Core)

Return the longest prefix that all words share.

```text
["flower", "flow", "flight"] -> "fl"
```

<a id="11-basic-strings-q4-compare-column-by-column"></a>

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

<a id="11-basic-strings-q4-sort-and-compare-the-ends"></a>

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

5. Isomorphic Strings (Basic)

Two strings of the same length are isomorphic if you can replace each letter of `s` with one fixed letter to get `t`, and no two letters become the same one.

```text
"egg", "add" -> true      "foo", "bar" -> false      "badc", "baba" -> false
```

<a id="11-basic-strings-q5-two-maps"></a>

#### 1. Two maps **T(N), S(1)**

Remember in both directions: what `s[i]` becomes, and where `t[i]` came from. One map is not enough: in `badc -> baba` both `b` and `d` would become `b`.

```javascript
// Approach: Two maps
function isIsomorphic(s, t) {
    const forward = new Map(), backward = new Map();
    for (let i = 0; i < s.length; i++) {
        const a = s[i], b = t[i];
        if (forward.has(a) && forward.get(a) !== b) return false;
        if (backward.has(b) && backward.get(b) !== a) return false;
        forward.set(a, b);
        backward.set(b, a);
    }
    return true;
}

console.log(isIsomorphic("egg", "add"));  // true
console.log(isIsomorphic("foo", "bar"));  // false
console.log(isIsomorphic("badc", "baba"));  // false

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - at most one entry per letter of the alphabet
```

```python
# Approach: Two maps
def is_isomorphic(s, t):
    forward, backward = {}, {}
    for i in range(len(s)):
        a, b = s[i], t[i]
        if a in forward and forward[a] != b:
            return False
        if b in backward and backward[b] != a:
            return False
        forward[a] = b
        backward[b] = a
    return True

print(is_isomorphic("egg", "add"))  # True
print(is_isomorphic("foo", "bar"))  # False
print(is_isomorphic("badc", "baba"))  # False

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - at most one entry per letter of the alphabet
```

> **Interactive animation:** `code 11-q5`

6. Rotate String (Core)

A rotation moves the first letter to the end. Return `true` if some number of rotations turns `s` into `goal`.

```text
"abcde", "cdeab" -> true      "abcde", "abced" -> false
```

<a id="11-basic-strings-q6-try-every-rotation"></a>

#### 1. Try every rotation **T(N^2), S(N)**

There are only `n` different rotations. Build each one and compare.

```javascript
// Approach: Try every rotation
function isRotation(s, goal) {
    if (s.length !== goal.length) return false;
    for (let k = 0; k < s.length; k++) {
        const rotated = s.slice(k) + s.slice(0, k);
        if (rotated === goal) return true;
    }
    return s === goal;
}

console.log(isRotation("abcde", "cdeab"));  // true
console.log(isRotation("abcde", "abced"));  // false

// Time Complexity: O(N^2) - n rotations, each compared in O(n)
// Space Complexity: O(N) - one rotated copy
```

```python
# Approach: Try every rotation
def is_rotation(s, goal):
    if len(s) != len(goal):
        return False
    for k in range(len(s)):
        rotated = s[k:] + s[:k]
        if rotated == goal:
            return True
    return s == goal

print(is_rotation("abcde", "cdeab"))  # True
print(is_rotation("abcde", "abced"))  # False

# Time Complexity: O(N^2) - n rotations, each compared in O(n)
# Space Complexity: O(N) - one rotated copy
```

<a id="11-basic-strings-q6-search-in-the-doubled-string"></a>

#### 2. Search in the doubled string **T(N^2), S(N)**

Write `s` twice: `abcdeabcde`. Every rotation of `s` appears in it as a window of length `n`. So one substring search answers the question.

```javascript
// Approach: Search in the doubled string
function isRotation(s, goal) {
    if (s.length !== goal.length) return false;
    const doubled = s + s;
    return doubled.includes(goal);
}

console.log(isRotation("abcde", "cdeab"));  // true
console.log(isRotation("abcde", "abced"));  // false

// Time Complexity: O(N^2) - a simple substring search; O(N) with KMP
// Space Complexity: O(N) - the doubled string
```

```python
# Approach: Search in the doubled string
def is_rotation(s, goal):
    if len(s) != len(goal):
        return False
    doubled = s + s
    return goal in doubled

print(is_rotation("abcde", "cdeab"))  # True
print(is_rotation("abcde", "abced"))  # False

# Time Complexity: O(N^2) - a simple substring search; O(N) with KMP
# Space Complexity: O(N) - the doubled string
```

> **Interactive animation:** `code 11-q6`

7. Valid Anagram (Basic)

Return `true` if `t` uses exactly the same letters as `s`, each the same number of times.

```text
"listen", "silent" -> true      "rat", "car" -> false
```

<a id="11-basic-strings-q7-sort-both-strings"></a>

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

<a id="11-basic-strings-q7-count-up-and-down"></a>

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

8. Sort Characters by Frequency (Core)

Return the different characters of `s`, the most frequent first. Characters with the same frequency are in alphabetical order.

```text
"tree" -> ["e", "r", "t"]
```

<a id="11-basic-strings-q8-count-then-sort-the-characters"></a>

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

---

<a id="12-basic-recursion"></a>

## 12. Basic Recursion

### Theory

Recursion means that a function calls itself with a smaller version of the same problem. It is the base for trees, graphs, backtracking and dynamic programming.

- **One call per step** `O(N)` <!-- good -->
- **Two calls per step** `O(2^N)` <!-- bad -->
- **Stack depth** `O(depth)` <!-- ok -->

<a id="12-basic-recursion-recursion-theory"></a>

#### Recursion Theory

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

<a id="12-basic-recursion-recursion-concepts-with-parameters"></a>

#### Recursion Concepts with Parameters

There are two ways to carry information through the calls.

1. **Parameterised**: the partial result travels **down** as a parameter. The base case has the final answer.
2. **Functional**: nothing is carried down. Each call **returns** its answer and the caller combines it.
3. Work written **before** the call happens on the way down; work written **after** it happens on the way back. This alone can turn `1..N` into `N..1`.

```javascript
function sumWithParameter(n, total) {
    if (n === 0) return total;
    return sumWithParameter(n - 1, total + n);
}

console.log(sumWithParameter(3, 0));  // 6
```

```python
def sum_with_parameter(n, total):
    if n == 0:
        return total
    return sum_with_parameter(n - 1, total + n)

print(sum_with_parameter(3, 0))  # 6
```

> **Interactive animation:** `code 12-c2`

> **Analogy** 🧱
>
> **Picture it — a queue at a counter**
>
> You ask the person in front of you "what is your number?" That person asks the next one. The first in the queue knows the answer: 1. Then the answer comes back, and each person adds one.

> **Tip**
>
> Write the base case first, then one sentence: "f(n) is ... and it equals ... using f(n - 1)". That sentence is the code.

> **Warning**
>
> Python stops at about 1000 nested calls by default, JavaScript at roughly 10,000. For a long input use a loop.

> **Key idea**
>
> Base case, smaller problem, combine. Then trust the smaller call.

### Questions

1. Sum of First N Numbers (Basic)

Return `1 + 2 + ... + n` with recursion.

```text
n = 4 -> 10
```

<a id="12-basic-recursion-q1-functional-recursion"></a>

#### 1. Functional recursion **T(N), S(N)**

The sum up to `n` is `n` plus the sum up to `n - 1`. The sum up to `0` is `0`.

```javascript
// Approach: Functional recursion
function sumTo(n) {
    if (n === 0) return 0;
    return n + sumTo(n - 1);
}

console.log(sumTo(4));  // 10
console.log(sumTo(10));  // 55

// Time Complexity: O(N) - n calls
// Space Complexity: O(N) - n waiting calls
```

```python
# Approach: Functional recursion
def sum_to(n):
    if n == 0:
        return 0
    return n + sum_to(n - 1)

print(sum_to(4))  # 10
print(sum_to(10))  # 55

# Time Complexity: O(N) - n calls
# Space Complexity: O(N) - n waiting calls
```

> **Interview**
>
> The formula `n * (n + 1) / 2` answers this in `O(1)`. The recursion is here only to practise the pattern.

> **Interactive animation:** `code 12-q1`

2. Factorial of a Given Number (Basic)

Return `n!` with recursion. `0! = 1`.

```text
n = 5 -> 120
```

<a id="12-basic-recursion-q2-functional-recursion"></a>

#### 1. Functional recursion **T(N), S(N)**

`n! = n * (n - 1)!`. The multiplication waits until the smaller factorial has returned, so the results appear from the smallest to the largest.

```javascript
// Approach: Functional recursion
function factorial(n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

console.log(factorial(5));  // 120
console.log(factorial(0));  // 1

// Time Complexity: O(N) - n calls
// Space Complexity: O(N) - n waiting calls
```

```python
# Approach: Functional recursion
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))  # 120
print(factorial(0))  # 1

# Time Complexity: O(N) - n calls
# Space Complexity: O(N) - n waiting calls
```

> **Interactive animation:** `code 12-q2`

3. Sum of Array Elements II (Basic)

Return the sum of all items of `nums` with recursion.

```text
[5, 8, 1] -> 14
```

<a id="12-basic-recursion-q3-move-an-index"></a>

#### 1. Move an index **T(N), S(N)**

The part from index `i` is the item at `i` plus the part from `i + 1`. Pass the index instead of cutting the array: a copy in every call would make it `O(N^2)`.

```javascript
// Approach: Move an index
function arraySum(nums, i = 0) {
    if (i === nums.length) return 0;
    return nums[i] + arraySum(nums, i + 1);
}

console.log(arraySum([5, 8, 1]));  // 14

// Time Complexity: O(N) - one call per item
// Space Complexity: O(N) - n waiting calls
```

```python
# Approach: Move an index
def array_sum(nums, i=0):
    if i == len(nums):
        return 0
    return nums[i] + array_sum(nums, i + 1)

print(array_sum([5, 8, 1]))  # 14

# Time Complexity: O(N) - one call per item
# Space Complexity: O(N) - n waiting calls
```

> **Interactive animation:** `code 12-q3`

4. Reverse a String I (Basic)

Reverse the array of characters `s` with recursion.

```text
["h","e","l","l","o"] -> ["o","l","l","e","h"]
```

<a id="12-basic-recursion-q4-swap-the-ends-then-recurse"></a>

#### 1. Swap the ends, then recurse **T(N), S(N)**

Swap the outer pair. What remains is the same problem on the inner part.

```javascript
// Approach: Swap the ends, then recurse
function reverseString(s, left = 0, right = s.length - 1) {
    if (left >= right) return s;
    [s[left], s[right]] = [s[right], s[left]];
    return reverseString(s, left + 1, right - 1);
}

console.log(reverseString(["h", "e", "l", "l", "o"]).join(""));  // olleh

// Time Complexity: O(N) - n / 2 calls
// Space Complexity: O(N) - n / 2 waiting calls
```

```python
# Approach: Swap the ends, then recurse
def reverse_string(s, left=0, right=None):
    if right is None:
        right = len(s) - 1
    if left >= right:
        return s
    s[left], s[right] = s[right], s[left]
    return reverse_string(s, left + 1, right - 1)

print("".join(reverse_string(["h", "e", "l", "l", "o"])))  # olleh

# Time Complexity: O(N) - n / 2 calls
# Space Complexity: O(N) - n / 2 waiting calls
```

> **Interactive animation:** `code 12-q4`

5. Check if String is Palindrome or Not (Basic)

Return `true` if `s` is a palindrome. Compare only letters and digits, and ignore upper and lower case.

```text
"A man, a plan" -> false      "Madam, I'm Adam" -> true
```

<a id="12-basic-recursion-q5-clean-the-text-then-compare-ends"></a>

#### 1. Clean the text, then compare ends **T(N), S(N)**

First keep only letters and digits in lower case. Then a string is a palindrome if its ends match and the inner part is a palindrome.

```javascript
// Approach: Clean the text, then compare ends
function isPalindrome(text) {
    const s = text.toLowerCase().replace(/[^a-z0-9]/g, "");
    const check = (left, right) => {
        if (left >= right) return true;
        if (s[left] !== s[right]) return false;
        return check(left + 1, right - 1);
    };
    return check(0, s.length - 1);
}

console.log(isPalindrome("Madam, I'm Adam"));  // true
console.log(isPalindrome("A man, a plan"));  // false

// Time Complexity: O(N) - cleaning and comparing are one pass each
// Space Complexity: O(N) - the cleaned text and the call stack
```

```python
# Approach: Clean the text, then compare ends
def is_palindrome(text):
    s = "".join(ch for ch in text.lower() if ch.isalnum())

    def check(left, right):
        if left >= right:
            return True
        if s[left] != s[right]:
            return False
        return check(left + 1, right - 1)

    return check(0, len(s) - 1)

print(is_palindrome("Madam, I'm Adam"))  # True
print(is_palindrome("A man, a plan"))  # False

# Time Complexity: O(N) - cleaning and comparing are one pass each
# Space Complexity: O(N) - the cleaned text and the call stack
```

> **Interactive animation:** `code 12-q5`

6. Check if a Number is Prime or Not (Core)

Return whether `n` is prime, with recursion.

```text
17 -> true      15 -> false
```

<a id="12-basic-recursion-q6-recurse-over-possible-divisors"></a>

#### 1. Recurse over possible divisors **T(sqrt N), S(sqrt N)**

The loop variable becomes a parameter. There are two base cases: a divisor was found (`false`), or the divisor passed the square root (`true`).

```javascript
// Approach: Recurse over possible divisors
function isPrime(n, i = 2) {
    if (n < 2) return false;
    if (i * i > n) return true;
    if (n % i === 0) return false;
    return isPrime(n, i + 1);
}

console.log(isPrime(17));  // true
console.log(isPrime(15));  // false

// Time Complexity: O(sqrt N) - one call per divisor up to the root
// Space Complexity: O(sqrt N) - one waiting call per divisor
```

```python
# Approach: Recurse over possible divisors
def is_prime(n, i=2):
    if n < 2:
        return False
    if i * i > n:
        return True
    if n % i == 0:
        return False
    return is_prime(n, i + 1)

print(is_prime(17))  # True
print(is_prime(15))  # False

# Time Complexity: O(sqrt N) - one call per divisor up to the root
# Space Complexity: O(sqrt N) - one waiting call per divisor
```

> **Interactive animation:** `code 12-q6`

7. Reverse an array 2 (Core)

Reverse the array with recursion.

```text
[1, 2, 3, 4, 5] -> [5, 4, 3, 2, 1]
```

<a id="12-basic-recursion-q7-one-index-is-enough"></a>

#### 1. One index is enough **T(N), S(N)**

The partner of index `i` is always `n - 1 - i`. So you need only one parameter, and you stop in the middle.

```javascript
// Approach: One index is enough
function reverseArray(nums, i = 0) {
    const j = nums.length - 1 - i;
    if (i >= j) return nums;
    [nums[i], nums[j]] = [nums[j], nums[i]];
    return reverseArray(nums, i + 1);
}

console.log(reverseArray([1, 2, 3, 4, 5]));  // [ 5, 4, 3, 2, 1 ]

// Time Complexity: O(N) - n / 2 calls
// Space Complexity: O(N) - n / 2 waiting calls
```

```python
# Approach: One index is enough
def reverse_array(nums, i=0):
    j = len(nums) - 1 - i
    if i >= j:
        return nums
    nums[i], nums[j] = nums[j], nums[i]
    return reverse_array(nums, i + 1)

print(reverse_array([1, 2, 3, 4, 5]))  # [5, 4, 3, 2, 1]

# Time Complexity: O(N) - n / 2 calls
# Space Complexity: O(N) - n / 2 waiting calls
```

> **Interactive animation:** `code 12-q7`

8. Check if the Array is Sorted II (Basic)

Return whether `nums` is in non-decreasing order, with recursion.

```text
[1, 2, 3, 4] -> true      [1, 3, 2] -> false
```

<a id="12-basic-recursion-q8-first-pair-then-the-rest"></a>

#### 1. First pair, then the rest **T(N), S(N)**

An array is sorted if its first pair is in order **and** the rest from the second item on is sorted. An array with one item is always sorted.

```javascript
// Approach: First pair, then the rest
function isSorted(nums, i = 0) {
    if (i >= nums.length - 1) return true;
    if (nums[i] > nums[i + 1]) return false;
    return isSorted(nums, i + 1);
}

console.log(isSorted([1, 2, 3, 4]));  // true
console.log(isSorted([1, 3, 2]));  // false

// Time Complexity: O(N) - one call per item
// Space Complexity: O(N) - n waiting calls
```

```python
# Approach: First pair, then the rest
def is_sorted(nums, i=0):
    if i >= len(nums) - 1:
        return True
    if nums[i] > nums[i + 1]:
        return False
    return is_sorted(nums, i + 1)

print(is_sorted([1, 2, 3, 4]))  # True
print(is_sorted([1, 3, 2]))  # False

# Time Complexity: O(N) - one call per item
# Space Complexity: O(N) - n waiting calls
```

> **Interactive animation:** `code 12-q8`

9. Sum of Digits in a Given Number (Basic)

Add the digits of `n`. Repeat with the result until one digit is left.

```text
529 -> 5 + 2 + 9 = 16 -> 1 + 6 = 7
```

<a id="12-basic-recursion-q9-two-levels-of-recursion"></a>

#### 1. Two levels of recursion **T(log N), S(log N)**

One function adds the digits: last digit plus the digit sum of the rest. The other one repeats this while the result has more than one digit.

```javascript
// Approach: Two levels of recursion
function digitSum(n) {
    return n < 10 ? n : (n % 10) + digitSum(Math.floor(n / 10));
}

function addDigits(n) {
    if (n < 10) return n;
    return addDigits(digitSum(n));
}

console.log(addDigits(529));  // 7
console.log(addDigits(38));  // 2

// Time Complexity: O(log N) - every round shortens the number strongly
// Space Complexity: O(log N) - one waiting call per digit
```

```python
# Approach: Two levels of recursion
def digit_sum(n):
    return n if n < 10 else n % 10 + digit_sum(n // 10)

def add_digits(n):
    if n < 10:
        return n
    return add_digits(digit_sum(n))

print(add_digits(529))  # 7
print(add_digits(38))  # 2

# Time Complexity: O(log N) - every round shortens the number strongly
# Space Complexity: O(log N) - one waiting call per digit
```

<a id="12-basic-recursion-q9-remainder-by-9"></a>

#### 2. Remainder by 9 **T(1), S(1)**

A number and its digit sum always leave the same remainder by 9. So the last digit left is `n % 9`, but `9` instead of `0` for multiples of 9. `1 + (n - 1) % 9` says both in one formula.

```javascript
// Approach: Remainder by 9
function addDigits(n) {
    return n === 0 ? 0 : 1 + ((n - 1) % 9);
}

console.log(addDigits(529));  // 7
console.log(addDigits(38));  // 2

// Time Complexity: O(1) - one calculation
// Space Complexity: O(1) - no extra memory
```

```python
# Approach: Remainder by 9
def add_digits(n):
    return 0 if n == 0 else 1 + (n - 1) % 9

print(add_digits(529))  # 7
print(add_digits(38))  # 2

# Time Complexity: O(1) - one calculation
# Space Complexity: O(1) - no extra memory
```

> **Interactive animation:** `code 12-q9`

10. Fibonacci Number (Core)

`F(0) = 0`, `F(1) = 1`, and every later number is the sum of the two before it. Return `F(n)`.

```text
0, 1, 1, 2, 3, 5, 8 ...      n = 6 -> 8
```

<a id="12-basic-recursion-q10-two-recursive-calls"></a>

#### 1. Two recursive calls **T(2^N), S(N)**

Write the definition as code. The call tree shows the problem: `F(3)` is calculated several times, `F(2)` even more often.

```javascript
// Approach: Two recursive calls
function fib(n) {
    if (n < 2) return n;
    return fib(n - 1) + fib(n - 2);
}

console.log(fib(6));  // 8
console.log(fib(10));  // 55

// Time Complexity: O(2^N) - the call tree doubles on most levels
// Space Complexity: O(N) - the longest path has n calls
```

```python
# Approach: Two recursive calls
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(6))  # 8
print(fib(10))  # 55

# Time Complexity: O(2^N) - the call tree doubles on most levels
# Space Complexity: O(N) - the longest path has n calls
```

<a id="12-basic-recursion-q10-keep-the-last-two-numbers"></a>

#### 2. Keep the last two numbers **T(N), S(1)**

Only the last two numbers are ever needed. Move this pair forward, and the repeated work is gone. This is your first dynamic programming solution.

```javascript
// Approach: Keep the last two numbers
function fib(n) {
    let prev = 0, cur = 1;
    for (let i = 0; i < n; i++) {
        [prev, cur] = [cur, prev + cur];
    }
    return prev;
}

console.log(fib(6));  // 8
console.log(fib(10));  // 55

// Time Complexity: O(N) - n - 1 additions
// Space Complexity: O(1) - two numbers
```

```python
# Approach: Keep the last two numbers
def fib(n):
    prev, cur = 0, 1
    for _ in range(n):
        prev, cur = cur, prev + cur
    return prev

print(fib(6))  # 8
print(fib(10))  # 55

# Time Complexity: O(N) - n - 1 additions
# Space Complexity: O(1) - two numbers
```

> **Interactive animation:** `code 12-q10`

<a id="unit-2"></a>

## Unit 2 — Sorting

Seven ways to put values in order. Each one is a different answer to the question: what is already sorted?

---

<a id="13-algorithms"></a>

## 13. Algorithms

### Theory

Sorting puts items in order, so that later questions become easy: search, duplicates, closest values, merging. Each algorithm below keeps one promise (an invariant) and extends it until the whole array is covered.

- **Selection, Bubble, Insertion** `O(N^2)` <!-- bad -->
- **Merge sort** `O(N log N)` <!-- good -->
- **Quick sort, average** `O(N log N)` <!-- good -->

1. **Selection**: the front is sorted **and final**. Each round selects the smallest remaining item.
2. **Bubble**: the back is sorted and final. Each round pushes the largest item to the end.
3. **Insertion**: the front is sorted but **not final**. Each round inserts the next item into it.
4. **Merge**: split in half, sort both halves, merge them. Always `O(N log N)`, but needs extra memory.
5. **Quick**: put one item, the pivot, in its final place, smaller items left and larger right. Then do the same on both sides.

<a id="13-algorithms-stable-and-in-place"></a>

#### Stable and in place

1. **Stable** means that equal items keep their old order. Bubble, insertion and merge sort are stable; selection and quick sort are not.
2. **In place** means only a little extra memory. Merge sort is the exception here, because it needs a second array.
3. The simple sorts are not useless: insertion sort is the fastest choice for very small or almost sorted arrays, and real libraries use it for small parts.

```text
array            almost sorted   random    already sorted
selection sort   N^2             N^2       N^2
bubble sort      about N         N^2       N    (with early stop)
insertion sort   about N         N^2       N
merge sort       N log N         N log N   N log N
quick sort       N log N         N log N   N^2  (if the pivot is the first item)
```

> **Analogy** 🃏
>
> **Picture it — playing cards**
>
> Insertion sort is how you hold your cards: take the next card and push it into its place among the sorted ones. Merge sort is two people who sorted half the deck each, and then lay the cards together from two piles.

```javascript
function bothPromises(nums, k) {
    // after k rounds: selection sort has a final front, insertion sort only a sorted one
    const bySelection = [...nums].sort((a, b) => a - b).slice(0, k);
    const byInsertion = nums.slice(0, k).sort((a, b) => a - b);
    return [bySelection, byInsertion];
}

console.log(bothPromises([5, 2, 4, 1, 3], 3));  // [ [ 1, 2, 3 ], [ 2, 4, 5 ] ]
```

```python
def both_promises(nums, k):
    # after k rounds: selection sort has a final front, insertion sort only a sorted one
    by_selection = sorted(nums)[:k]
    by_insertion = sorted(nums[:k])
    return [by_selection, by_insertion]

print(both_promises([5, 2, 4, 1, 3], 3))  # [[1, 2, 3], [2, 4, 5]]
```

> **Interactive animation:** `code 13-c1`

> **Tip**
>
> In an interview, say the invariant of the algorithm first, for example "after round i, the first i items are final". The code then almost writes itself.

> **Warning**
>
> JavaScript's `sort()` without a comparator sorts numbers as **text**: `[10, 9]` stays `[10, 9]`. Always write `(a, b) => a - b`.

> **Interview**
>
> No algorithm that only compares items can beat `O(N log N)` in the worst case, because there are `N!` possible orders to tell apart.

### Questions

1. Selection Sort (Core)

Sort `nums` in increasing order. In each round, select the smallest remaining item and put it at the front.

```text
[5, 2, 4, 1] -> [1, 2, 4, 5]
```

<a id="13-algorithms-q1-select-the-minimum"></a>

#### 1. Select the minimum **T(N^2), S(1)**

Before round `i`, positions `0` to `i - 1` are final. Scan the rest, remember the **index** of the smallest item, and swap once at the end of the round.

```javascript
// Approach: Select the minimum
function selectionSort(nums) {
    for (let i = 0; i < nums.length - 1; i++) {
        let min = i;
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[j] < nums[min]) min = j;
        }
        [nums[i], nums[min]] = [nums[min], nums[i]];
    }
    return nums;
}

console.log(selectionSort([5, 2, 4, 1]));  // [ 1, 2, 4, 5 ]

// Time Complexity: O(N^2) - n rounds, each scans the rest
// Space Complexity: O(1) - in place
```

```python
# Approach: Select the minimum
def selection_sort(nums):
    for i in range(len(nums) - 1):
        smallest = i
        for j in range(i + 1, len(nums)):
            if nums[j] < nums[smallest]:
                smallest = j
        nums[i], nums[smallest] = nums[smallest], nums[i]
    return nums

print(selection_sort([5, 2, 4, 1]))  # [1, 2, 4, 5]

# Time Complexity: O(N^2) - n rounds, each scans the rest
# Space Complexity: O(1) - in place
```

> **Tip**
>
> It does at most `n - 1` swaps, fewer than any other simple sort. That matters when moving an item is expensive.

> **Interactive animation:** `code 13-q1`

2. Bubble Sort (Core)

Sort `nums` by swapping neighbours that are in the wrong order.

```text
[4, 1, 3, 2] -> [1, 2, 3, 4]
```

<a id="13-algorithms-q2-swap-neighbours-stop-early"></a>

#### 1. Swap neighbours, stop early **T(N^2), S(1)**

One pass from left to right carries the largest item to the end. So after round `r`, the last `r` positions are final and the next pass can be shorter. A pass without any swap means that everything is sorted.

```javascript
// Approach: Swap neighbours, stop early
function bubbleSort(nums) {
    for (let end = nums.length - 1; end > 0; end--) {
        let swapped = false;
        for (let j = 0; j < end; j++) {
            if (nums[j] > nums[j + 1]) {
                [nums[j], nums[j + 1]] = [nums[j + 1], nums[j]];
                swapped = true;
            }
        }
        if (!swapped) break;
    }
    return nums;
}

console.log(bubbleSort([4, 1, 3, 2]));  // [ 1, 2, 3, 4 ]

// Time Complexity: O(N^2) - n rounds of neighbour checks; O(N) if already sorted
// Space Complexity: O(1) - in place
```

```python
# Approach: Swap neighbours, stop early
def bubble_sort(nums):
    for end in range(len(nums) - 1, 0, -1):
        swapped = False
        for j in range(end):
            if nums[j] > nums[j + 1]:
                nums[j], nums[j + 1] = nums[j + 1], nums[j]
                swapped = True
        if not swapped:
            break
    return nums

print(bubble_sort([4, 1, 3, 2]))  # [1, 2, 3, 4]

# Time Complexity: O(N^2) - n rounds of neighbour checks; O(N) if already sorted
# Space Complexity: O(1) - in place
```

> **Interactive animation:** `code 13-q2`

3. Insertion Sorting (Core)

Sort `nums` by inserting each item into the sorted part in front of it.

```text
[4, 2, 5, 1] -> [1, 2, 4, 5]
```

<a id="13-algorithms-q3-shift-and-insert"></a>

#### 1. Shift and insert **T(N^2), S(1)**

Take the next item out, so its place is free. Shift every larger item of the sorted part one step to the right. Then put the item into the gap.

```javascript
// Approach: Shift and insert
function insertionSort(nums) {
    for (let i = 1; i < nums.length; i++) {
        const item = nums[i];
        let j = i - 1;
        while (j >= 0 && nums[j] > item) {
            nums[j + 1] = nums[j];
            j--;
        }
        nums[j + 1] = item;
    }
    return nums;
}

console.log(insertionSort([4, 2, 5, 1]));  // [ 1, 2, 4, 5 ]

// Time Complexity: O(N^2) - each item may move past all items before it; O(N) if already sorted
// Space Complexity: O(1) - in place
```

```python
# Approach: Shift and insert
def insertion_sort(nums):
    for i in range(1, len(nums)):
        item = nums[i]
        j = i - 1
        while j >= 0 and nums[j] > item:
            nums[j + 1] = nums[j]
            j -= 1
        nums[j + 1] = item
    return nums

print(insertion_sort([4, 2, 5, 1]))  # [1, 2, 4, 5]

# Time Complexity: O(N^2) - each item may move past all items before it; O(N) if already sorted
# Space Complexity: O(1) - in place
```

> **Interview**
>
> The number of shifts equals the number of inversions, the pairs in wrong order. That is why it is so fast on almost sorted data.

> **Interactive animation:** `code 13-q3`

4. Merge Sorting (Core)

Sort `nums` by dividing it in half, sorting both halves, and merging them.

```text
[5, 2, 4, 1, 3] -> [1, 2, 3, 4, 5]
```

<a id="13-algorithms-q4-divide-sort-merge"></a>

#### 1. Divide, sort, merge **T(N log N), S(N)**

One item is always sorted: that is the base case. Two sorted halves are easy to merge, because the smallest remaining item is always at the front of one of them. Use `<=` when comparing, so that equal items from the left come first and the sort is stable.

```javascript
// Approach: Divide, sort, merge
function mergeSort(nums) {
    if (nums.length <= 1) return nums;
    const mid = Math.floor(nums.length / 2);
    const left = mergeSort(nums.slice(0, mid));
    const right = mergeSort(nums.slice(mid));
    const merged = [];
    let i = 0, j = 0;
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) merged.push(left[i++]);
        else merged.push(right[j++]);
    }
    return merged.concat(left.slice(i), right.slice(j));
}

console.log(mergeSort([5, 2, 4, 1, 3]));  // [ 1, 2, 3, 4, 5 ]

// Time Complexity: O(N log N) - log n levels, each merges n items
// Space Complexity: O(N) - the merged arrays
```

```python
# Approach: Divide, sort, merge
def merge_sort(nums):
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    left = merge_sort(nums[:mid])
    right = merge_sort(nums[mid:])
    merged = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    return merged + left[i:] + right[j:]

print(merge_sort([5, 2, 4, 1, 3]))  # [1, 2, 3, 4, 5]

# Time Complexity: O(N log N) - log n levels, each merges n items
# Space Complexity: O(N) - the merged arrays
```

> **Tip**
>
> Remember the merge step well. It returns in "Count Inversions", "Reverse Pairs" and in sorting linked lists.

> **Interactive animation:** `code 13-q4`

5. Quick Sorting (Core)

Sort `nums` in place by placing a pivot and sorting both sides of it.

```text
[4, 6, 2, 5, 1, 3] -> [1, 2, 3, 4, 5, 6]
```

<a id="13-algorithms-q5-partition-around-a-pivot"></a>

#### 1. Partition around a pivot **T(N log N), S(log N)**

Take the last item as the pivot. Keep a border: everything left of it is smaller than the pivot. Each smaller item is swapped to the border, which then moves one step. At the end the pivot is swapped to the border, and that is its final place.

```javascript
// Approach: Partition around a pivot
function quickSort(nums, low = 0, high = nums.length - 1) {
    if (low >= high) return nums;
    const pivot = nums[high];
    let border = low;
    for (let j = low; j < high; j++) {
        if (nums[j] < pivot) {
            [nums[j], nums[border]] = [nums[border], nums[j]];
            border++;
        }
    }
    [nums[border], nums[high]] = [nums[high], nums[border]];
    quickSort(nums, low, border - 1);
    quickSort(nums, border + 1, high);
    return nums;
}

console.log(quickSort([4, 6, 2, 5, 1, 3]));  // [ 1, 2, 3, 4, 5, 6 ]

// Time Complexity: O(N log N) - average; O(N^2) if every pivot is an extreme value
// Space Complexity: O(log N) - the call stack, on average
```

```python
# Approach: Partition around a pivot
def quick_sort(nums, low=0, high=None):
    if high is None:
        high = len(nums) - 1
    if low >= high:
        return nums
    pivot = nums[high]
    border = low
    for j in range(low, high):
        if nums[j] < pivot:
            nums[j], nums[border] = nums[border], nums[j]
            border += 1
    nums[border], nums[high] = nums[high], nums[border]
    quick_sort(nums, low, border - 1)
    quick_sort(nums, border + 1, high)
    return nums

print(quick_sort([4, 6, 2, 5, 1, 3]))  # [1, 2, 3, 4, 5, 6]

# Time Complexity: O(N log N) - average; O(N^2) if every pivot is an extreme value
# Space Complexity: O(log N) - the call stack, on average
```

> **Warning**
>
> With a fixed pivot, an already sorted array is the worst case. Swap a **random** item to the end before partitioning, and no fixed input is bad any more.

> **Interactive animation:** `code 13-q5`

6. Recursive Bubble Sort (Core)

Write bubble sort without the outer loop.

```text
[4, 1, 3, 2] -> [1, 2, 3, 4]
```

<a id="13-algorithms-q6-one-pass-then-recurse"></a>

#### 1. One pass, then recurse **T(N^2), S(N)**

One pass moves the largest item to the end. The rest is the same problem on an array that is one item shorter. Stop early when a pass makes no swap.

```javascript
// Approach: One pass, then recurse
function bubbleSort(nums, end = nums.length - 1) {
    if (end <= 0) return nums;
    let swapped = false;
    for (let j = 0; j < end; j++) {
        if (nums[j] > nums[j + 1]) {
            [nums[j], nums[j + 1]] = [nums[j + 1], nums[j]];
            swapped = true;
        }
    }
    return swapped ? bubbleSort(nums, end - 1) : nums;
}

console.log(bubbleSort([4, 1, 3, 2]));  // [ 1, 2, 3, 4 ]

// Time Complexity: O(N^2) - n passes
// Space Complexity: O(N) - n waiting calls
```

```python
# Approach: One pass, then recurse
def bubble_sort(nums, end=None):
    if end is None:
        end = len(nums) - 1
    if end <= 0:
        return nums
    swapped = False
    for j in range(end):
        if nums[j] > nums[j + 1]:
            nums[j], nums[j + 1] = nums[j + 1], nums[j]
            swapped = True
    return bubble_sort(nums, end - 1) if swapped else nums

print(bubble_sort([4, 1, 3, 2]))  # [1, 2, 3, 4]

# Time Complexity: O(N^2) - n passes
# Space Complexity: O(N) - n waiting calls
```

> **Interactive animation:** `code 13-q6`

7. Recursive Insertion Sort (Core)

Write insertion sort without the outer loop.

```text
[4, 2, 5, 1] -> [1, 2, 4, 5]
```

<a id="13-algorithms-q7-insert-one-item-then-recurse"></a>

#### 1. Insert one item, then recurse **T(N^2), S(N)**

The parameter `i` says: everything before `i` is sorted. Insert item `i`, then call the function for `i + 1`. When `i` reaches the end, the promise covers the whole array.

```javascript
// Approach: Insert one item, then recurse
function insertionSort(nums, i = 1) {
    if (i >= nums.length) return nums;
    let j = i;
    while (j > 0 && nums[j - 1] > nums[j]) {
        [nums[j - 1], nums[j]] = [nums[j], nums[j - 1]];
        j--;
    }
    return insertionSort(nums, i + 1);
}

console.log(insertionSort([4, 2, 5, 1]));  // [ 1, 2, 4, 5 ]

// Time Complexity: O(N^2) - n insertions
// Space Complexity: O(N) - n waiting calls
```

```python
# Approach: Insert one item, then recurse
def insertion_sort(nums, i=1):
    if i >= len(nums):
        return nums
    j = i
    while j > 0 and nums[j - 1] > nums[j]:
        nums[j - 1], nums[j] = nums[j], nums[j - 1]
        j -= 1
    return insertion_sort(nums, i + 1)

print(insertion_sort([4, 2, 5, 1]))  # [1, 2, 4, 5]

# Time Complexity: O(N^2) - n insertions
# Space Complexity: O(N) - n waiting calls
```

> **Interactive animation:** `code 13-q7`

<a id="unit-3"></a>

## Unit 3 — Arrays

The structure behind most interview questions, from a first scan to divide and conquer.

---

<a id="14-arrays-fundamentals"></a>

## 14. Arrays: Fundamentals

### Theory

The basic moves on an array: look at each item, keep the best so far, and shift items by a fixed distance.

1. **Scan** with one remembered value for search, largest and longest run.
2. **Two remembered values** when you need the second best.
3. **Rotation is index arithmetic**: after a left rotation by `k`, the item at `i` comes from `(i + k) % n`.
4. **Three reversals** rotate in place, without index arithmetic and without extra memory.

> **Analogy** 📦
>
> **Picture it — a podium**
>
> To find first and second place you do not sort all runners. Each new runner is compared with the podium only. If they beat the winner, the old winner moves down one step.

```javascript
function rotatedIndex(n, k) {
    const from = [];
    for (let i = 0; i < n; i++) from.push((i + k) % n);
    return from;   // position i receives the item from this index
}

console.log(rotatedIndex(5, 2));  // [ 2, 3, 4, 0, 1 ]
```

```python
def rotated_index(n, k):
    source = []
    for i in range(n):
        source.append((i + k) % n)
    return source   # position i receives the item from this index

print(rotated_index(5, 2))  # [2, 3, 4, 0, 1]
```

> **Interactive animation:** `code 14-c1`

> **Tip**
>
> Start `largest` with the first item, not with `0`. An array of negative numbers would otherwise give the wrong answer.

> **Warning**
>
> Reduce `k` with `k % n` first. Rotating 5 items by 12 is the same as rotating them by 2.

> **Key idea**
>
> Keep only what the next item needs to be compared with.

### Questions

1. Linear Search (Basic)

Return the index of the first item equal to `target`, or `-1`.

```text
[4, 7, 1, 7], target 7 -> 1
```

<a id="14-arrays-fundamentals-q1-look-at-every-item"></a>

#### 1. Look at every item **T(N), S(1)**

The array has no order, so no item can be skipped. Return at the first hit.

```javascript
// Approach: Look at every item
function linearSearch(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] === target) return i;
    }
    return -1;
}

console.log(linearSearch([4, 7, 1, 7], 7));  // 1
console.log(linearSearch([4, 7, 1], 9));  // -1

// Time Complexity: O(N) - at most n comparisons
// Space Complexity: O(1) - one index
```

```python
# Approach: Look at every item
def linear_search(nums, target):
    for i in range(len(nums)):
        if nums[i] == target:
            return i
    return -1

print(linear_search([4, 7, 1, 7], 7))  # 1
print(linear_search([4, 7, 1], 9))  # -1

# Time Complexity: O(N) - at most n comparisons
# Space Complexity: O(1) - one index
```

> **Interactive animation:** `code 14-q1`

2. Largest Element (Basic)

Return the largest item of a non-empty array.

```text
[3, 8, 5, 2] -> 8
```

<a id="14-arrays-fundamentals-q2-keep-the-best-so-far"></a>

#### 1. Keep the best so far **T(N), S(1)**

After looking at `i` items, `largest` is the largest of them. A new item either beats it or changes nothing.

```javascript
// Approach: Keep the best so far
function largestElement(nums) {
    let largest = nums[0];
    for (const x of nums) {
        if (x > largest) largest = x;
    }
    return largest;
}

console.log(largestElement([3, 8, 5, 2]));  // 8
console.log(largestElement([-4, -2, -9]));  // -2

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - one value
```

```python
# Approach: Keep the best so far
def largest_element(nums):
    largest = nums[0]
    for x in nums:
        if x > largest:
            largest = x
    return largest

print(largest_element([3, 8, 5, 2]))  # 8
print(largest_element([-4, -2, -9]))  # -2

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - one value
```

> **Interactive animation:** `code 14-q2`

3. Second Largest Element (Basic)

Return the largest value that is **smaller** than the maximum, or `-1` if there is none.

```text
[8, 3, 8, 6] -> 6      [5, 5] -> -1
```

<a id="14-arrays-fundamentals-q3-keep-first-and-second"></a>

#### 1. Keep first and second **T(N), S(1)**

There are two ways to change the podium. A new maximum pushes the old one to second place. A value between the two replaces only the second. A value equal to the maximum is ignored.

```javascript
// Approach: Keep first and second
function secondLargest(nums) {
    let first = -Infinity, second = -Infinity;
    for (const x of nums) {
        if (x > first) {
            second = first;
            first = x;
        } else if (x > second && x < first) {
            second = x;
        }
    }
    return second === -Infinity ? -1 : second;
}

console.log(secondLargest([8, 3, 8, 6]));  // 6
console.log(secondLargest([5, 5]));  // -1

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - two values
```

```python
# Approach: Keep first and second
def second_largest(nums):
    first = second = float("-inf")
    for x in nums:
        if x > first:
            second = first
            first = x
        elif first > x > second:
            second = x
    return -1 if second == float("-inf") else second

print(second_largest([8, 3, 8, 6]))  # 6
print(second_largest([5, 5]))  # -1

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - two values
```

> **Interactive animation:** `code 14-q3`

4. Maximum Consecutive Ones (Basic)

`nums` contains only `0` and `1`. Return the length of the longest run of ones.

```text
[1, 1, 0, 1, 1, 1] -> 3
```

<a id="14-arrays-fundamentals-q4-count-and-reset"></a>

#### 1. Count and reset **T(N), S(1)**

`run` is the number of ones that end at the current position. A one makes it longer, a zero sets it back to `0`. Update the best after every step, not only at a zero, or you miss a run at the end.

```javascript
// Approach: Count and reset
function maxOnes(nums) {
    let run = 0, best = 0;
    for (const x of nums) {
        run = x === 1 ? run + 1 : 0;
        best = Math.max(best, run);
    }
    return best;
}

console.log(maxOnes([1, 1, 0, 1, 1, 1]));  // 3
console.log(maxOnes([0, 0]));  // 0

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - two counters
```

```python
# Approach: Count and reset
def max_ones(nums):
    run = best = 0
    for x in nums:
        run = run + 1 if x == 1 else 0
        best = max(best, run)
    return best

print(max_ones([1, 1, 0, 1, 1, 1]))  # 3
print(max_ones([0, 0]))  # 0

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - two counters
```

> **Interactive animation:** `code 14-q4`

5. Left Rotate Array by One (Basic)

Move every item one place to the left. The first item goes to the end.

```text
[1, 2, 3, 4] -> [2, 3, 4, 1]
```

<a id="14-arrays-fundamentals-q5-save-the-first-item"></a>

#### 1. Save the first item **T(N), S(1)**

The first item would be overwritten by the first shift, so save it. Then shift from left to right and put it at the end.

```javascript
// Approach: Save the first item
function rotateByOne(nums) {
    const first = nums[0];
    for (let i = 1; i < nums.length; i++) nums[i - 1] = nums[i];
    nums[nums.length - 1] = first;
    return nums;
}

console.log(rotateByOne([1, 2, 3, 4]));  // [ 2, 3, 4, 1 ]

// Time Complexity: O(N) - every item moves once
// Space Complexity: O(1) - one saved item
```

```python
# Approach: Save the first item
def rotate_by_one(nums):
    first = nums[0]
    for i in range(1, len(nums)):
        nums[i - 1] = nums[i]
    nums[-1] = first
    return nums

print(rotate_by_one([1, 2, 3, 4]))  # [2, 3, 4, 1]

# Time Complexity: O(N) - every item moves once
# Space Complexity: O(1) - one saved item
```

> **Interactive animation:** `code 14-q5`

6. Left Rotate Array by K Places (Core)

Rotate the array to the left by `k` places. `k` may be larger than the array.

```text
[1, 2, 3, 4, 5, 6], k = 2 -> [3, 4, 5, 6, 1, 2]
```

<a id="14-arrays-fundamentals-q6-copy-with-shifted-indexes"></a>

#### 1. Copy with shifted indexes **T(N), S(N)**

Position `i` of the answer comes from `(i + k) % n`. The remainder wraps the index around the end.

```javascript
// Approach: Copy with shifted indexes
function rotateLeft(nums, k) {
    const n = nums.length;
    const out = [];
    for (let i = 0; i < n; i++) out.push(nums[(i + k) % n]);
    return out;
}

console.log(rotateLeft([1, 2, 3, 4, 5, 6], 2));  // [ 3, 4, 5, 6, 1, 2 ]
console.log(rotateLeft([1, 2, 3], 4));  // [ 2, 3, 1 ]

// Time Complexity: O(N) - one pass
// Space Complexity: O(N) - a second array
```

```python
# Approach: Copy with shifted indexes
def rotate_left(nums, k):
    n = len(nums)
    out = []
    for i in range(n):
        out.append(nums[(i + k) % n])
    return out

print(rotate_left([1, 2, 3, 4, 5, 6], 2))  # [3, 4, 5, 6, 1, 2]
print(rotate_left([1, 2, 3], 4))  # [2, 3, 1]

# Time Complexity: O(N) - one pass
# Space Complexity: O(N) - a second array
```

<a id="14-arrays-fundamentals-q6-three-reversals"></a>

#### 2. Three reversals **T(N), S(1)**

Reverse the first `k` items, reverse the rest, then reverse everything. The last step swaps the two blocks, and the first two steps make sure that each block is in its normal order afterwards.

```javascript
// Approach: Three reversals
function rotateLeft(nums, k) {
    const n = nums.length;
    k %= n;
    const reverse = (i, j) => {
        while (i < j) {
            [nums[i], nums[j]] = [nums[j], nums[i]];
            i++;
            j--;
        }
    };
    reverse(0, k - 1);
    reverse(k, n - 1);
    reverse(0, n - 1);
    return nums;
}

console.log(rotateLeft([1, 2, 3, 4, 5, 6], 2));  // [ 3, 4, 5, 6, 1, 2 ]
console.log(rotateLeft([1, 2, 3], 4));  // [ 2, 3, 1 ]

// Time Complexity: O(N) - every item is swapped at most twice
// Space Complexity: O(1) - in place
```

```python
# Approach: Three reversals
def rotate_left(nums, k):
    n = len(nums)
    k %= n

    def reverse(i, j):
        while i < j:
            nums[i], nums[j] = nums[j], nums[i]
            i += 1
            j -= 1

    reverse(0, k - 1)
    reverse(k, n - 1)
    reverse(0, n - 1)
    return nums

print(rotate_left([1, 2, 3, 4, 5, 6], 2))  # [3, 4, 5, 6, 1, 2]
print(rotate_left([1, 2, 3], 4))  # [2, 3, 1]

# Time Complexity: O(N) - every item is swapped at most twice
# Space Complexity: O(1) - in place
```

> **Tip**
>
> For a rotation to the **right** by `k`, rotate to the left by `n - k`.

> **Interactive animation:** `code 14-q6`

---

<a id="15-arrays-logic-building"></a>

## 15. Arrays: Logic Building

### Theory

These problems build a new order inside the same array, or walk through two sorted arrays together. Both need two indexes with clear jobs.

1. **Reader and writer**: the reader looks at every item, the writer marks where the next good item goes. The writer is never ahead of the reader, so nothing is lost.
2. **Two sorted lists**: compare the two front items and move past the smaller one. Each step finishes one item, so it is linear.
3. **Missing value**: compare what you have with what you should have, with a sum or with XOR.

> **Analogy** 📦
>
> **Picture it — packing a shelf**
>
> One hand (the reader) picks each book, the other hand (the writer) points at the next free place on the left. Only books you want to keep are moved to the free place.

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

> **Tip**
>
> When both inputs are sorted, a hash map is almost never the best answer. Use two pointers and save the memory.

> **Warning**
>
> In the union and intersection problems, decide first how to treat duplicates. Most wrong answers come from there.

> **Key idea**
>
> Reader and writer for one array, two front pointers for two sorted arrays.

### Questions

1. Move Zeros to End (Basic)

Move all zeros to the end and keep the order of the other items. Work in place.

```text
[0, 1, 0, 3, 12] -> [1, 3, 12, 0, 0]
```

<a id="15-arrays-logic-building-q1-reader-and-writer"></a>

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

<a id="15-arrays-logic-building-q2-reader-and-writer"></a>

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

<a id="15-arrays-logic-building-q3-compare-the-sums"></a>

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

<a id="15-arrays-logic-building-q3-cancel-with-xor"></a>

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

4. Union of two sorted arrays (Core)

Both arrays are sorted. Return all different values that appear in at least one of them, in order.

```text
[1, 2, 2, 5], [2, 3, 5] -> [1, 2, 3, 5]
```

<a id="15-arrays-logic-building-q4-put-everything-in-a-set"></a>

#### 1. Put everything in a set **T((N + M) log(N + M)), S(N + M)**

Correct, but it ignores that the inputs are already sorted, and sorts again.

```javascript
// Approach: Put everything in a set
function union(a, b) {
    return [...new Set([...a, ...b])].sort((x, y) => x - y);
}

console.log(union([1, 2, 2, 5], [2, 3, 5]));  // [ 1, 2, 3, 5 ]

// Time Complexity: O((N + M) log(N + M)) - sorting the set
// Space Complexity: O(N + M) - the set
```

```python
# Approach: Put everything in a set
def union(a, b):
    return sorted(set(a) | set(b))

print(union([1, 2, 2, 5], [2, 3, 5]))  # [1, 2, 3, 5]

# Time Complexity: O((N + M) log(N + M)) - sorting the set
# Space Complexity: O(N + M) - the set
```

<a id="15-arrays-logic-building-q4-two-pointers"></a>

#### 2. Two pointers **T(N + M), S(1)**

Take the smaller of the two front items and move that pointer. Add the value only if it differs from the last one in the answer: this one rule handles duplicates inside and across the arrays.

```javascript
// Approach: Two pointers
function union(a, b) {
    const out = [];
    let i = 0, j = 0;
    while (i < a.length || j < b.length) {
        const takeA = j === b.length || (i < a.length && a[i] <= b[j]);
        const x = takeA ? a[i++] : b[j++];
        if (out[out.length - 1] !== x) out.push(x);
    }
    return out;
}

console.log(union([1, 2, 2, 5], [2, 3, 5]));  // [ 1, 2, 3, 5 ]

// Time Complexity: O(N + M) - every item is passed once
// Space Complexity: O(1) - only the answer is stored
```

```python
# Approach: Two pointers
def union(a, b):
    out = []
    i = j = 0
    while i < len(a) or j < len(b):
        if j == len(b) or (i < len(a) and a[i] <= b[j]):
            x = a[i]
            i += 1
        else:
            x = b[j]
            j += 1
        if not out or out[-1] != x:
            out.append(x)
    return out

print(union([1, 2, 2, 5], [2, 3, 5]))  # [1, 2, 3, 5]

# Time Complexity: O(N + M) - every item is passed once
# Space Complexity: O(1) - only the answer is stored
```

> **Interactive animation:** `code 15-q4`

5. Intersection of two sorted arrays (Core)

Both arrays are sorted. Return the values that appear in both. A value that appears twice in both arrays appears twice in the answer.

```text
[1, 2, 2, 3], [2, 2, 4] -> [2, 2]
```

<a id="15-arrays-logic-building-q5-two-pointers"></a>

#### 1. Two pointers **T(N + M), S(1)**

Compare the front items. If they are equal, it is a match: keep it and move both. If not, the smaller one cannot match anything later in the other array, so skip it.

```javascript
// Approach: Two pointers
function intersection(a, b) {
    const out = [];
    let i = 0, j = 0;
    while (i < a.length && j < b.length) {
        if (a[i] === b[j]) {
            out.push(a[i]);
            i++;
            j++;
        } else if (a[i] < b[j]) {
            i++;
        } else {
            j++;
        }
    }
    return out;
}

console.log(intersection([1, 2, 2, 3], [2, 2, 4]));  // [ 2, 2 ]

// Time Complexity: O(N + M) - every step moves at least one pointer
// Space Complexity: O(1) - only the answer is stored
```

```python
# Approach: Two pointers
def intersection(a, b):
    out = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] == b[j]:
            out.append(a[i])
            i += 1
            j += 1
        elif a[i] < b[j]:
            i += 1
        else:
            j += 1
    return out

print(intersection([1, 2, 2, 3], [2, 2, 4]))  # [2, 2]

# Time Complexity: O(N + M) - every step moves at least one pointer
# Space Complexity: O(1) - only the answer is stored
```

> **Interactive animation:** `code 15-q5`

---

<a id="16-faqs-medium"></a>

## 16. FAQs(Medium)

### Theory

The most asked array questions. Each one teaches a trick that you will meet again, so learn the idea behind the trick rather than the code.

1. **Look from the other side**: leaders are easy from the right.
2. **Cancel pairs**: the majority survives when different items remove each other.
3. **Drop what cannot help**: a negative running sum never helps the next subarray (Kadane).
4. **Fix one, search the rest**: 3 Sum and 4 Sum fix numbers until a two pointer search is left.
5. **Matrix as layers**: spiral and rotation work ring by ring, or as transpose plus reverse.

<a id="16-faqs-medium-how-to-choose"></a>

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
> **Picture it — a debt**
>
> In Kadane's algorithm the running sum is your wallet. As long as it is positive, take it along. As soon as it is below zero, it is a debt: leave it behind and start again with an empty wallet.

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

> **Tip**
>
> Say the brute force first and its complexity. Then name the repeated work. The optimal solution always removes exactly that.

> **Warning**
>
> In 3 Sum and 4 Sum, skip equal neighbours **after** using a value, not before. Otherwise you lose answers like `[-1, -1, 2]`.

> **Key idea**
>
> Cancel, restart, fix one, or work in layers: one of these four ideas solves every problem in this topic.

### Questions

1. Majority Element-I (Core)

Return the item that appears **more than** `n / 2` times. It always exists.

```text
[2, 2, 1, 1, 1, 2, 2] -> 2
```

<a id="16-faqs-medium-q1-count-in-a-map"></a>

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

<a id="16-faqs-medium-q1-moores-voting"></a>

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

2. Leaders in an Array (Core)

A leader is larger than all items to its right. The last item is always a leader. Return the leaders in the order of the array.

```text
[16, 17, 4, 3, 5, 2] -> [17, 5, 2]
```

<a id="16-faqs-medium-q2-check-everything-to-the-right"></a>

#### 1. Check everything to the right **T(N^2), S(1)**

The definition as code. The same right part is scanned again for every item.

```javascript
// Approach: Check everything to the right
function leaders(nums) {
    const out = [];
    for (let i = 0; i < nums.length; i++) {
        let isLeader = true;
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[j] >= nums[i]) isLeader = false;
        }
        if (isLeader) out.push(nums[i]);
    }
    return out;
}

console.log(leaders([10, 4, 3, 5, 2]));  // [ 10, 5, 2 ]
console.log(leaders([16, 17, 4, 3, 5, 2]));  // [ 17, 5, 2 ]

// Time Complexity: O(N^2) - each item is compared with all later ones
// Space Complexity: O(1) - only the answer is stored
```

```python
# Approach: Check everything to the right
def leaders(nums):
    out = []
    for i in range(len(nums)):
        is_leader = True
        for j in range(i + 1, len(nums)):
            if nums[j] >= nums[i]:
                is_leader = False
        if is_leader:
            out.append(nums[i])
    return out

print(leaders([10, 4, 3, 5, 2]))  # [10, 5, 2]
print(leaders([16, 17, 4, 3, 5, 2]))  # [17, 5, 2]

# Time Complexity: O(N^2) - each item is compared with all later ones
# Space Complexity: O(1) - only the answer is stored
```

<a id="16-faqs-medium-q2-walk-from-the-right"></a>

#### 2. Walk from the right **T(N), S(1)**

From the right, "larger than everything to its right" is just "larger than the maximum so far". Collect the leaders and reverse them at the end.

```javascript
// Approach: Walk from the right
function leaders(nums) {
    const out = [];
    let best = -Infinity;
    for (let i = nums.length - 1; i >= 0; i--) {
        if (nums[i] > best) {
            out.push(nums[i]);
            best = nums[i];
        }
    }
    return out.reverse();
}

console.log(leaders([10, 4, 3, 5, 2]));  // [ 10, 5, 2 ]
console.log(leaders([16, 17, 4, 3, 5, 2]));  // [ 17, 5, 2 ]

// Time Complexity: O(N) - one pass and one reversal
// Space Complexity: O(1) - only the answer is stored
```

```python
# Approach: Walk from the right
def leaders(nums):
    out = []
    best = float("-inf")
    for i in range(len(nums) - 1, -1, -1):
        if nums[i] > best:
            out.append(nums[i])
            best = nums[i]
    return out[::-1]

print(leaders([10, 4, 3, 5, 2]))  # [10, 5, 2]
print(leaders([16, 17, 4, 3, 5, 2]))  # [17, 5, 2]

# Time Complexity: O(N) - one pass and one reversal
# Space Complexity: O(1) - only the answer is stored
```

> **Interactive animation:** `code 16-q2`

3. Rearrange array elements by sign (Core)

`nums` has as many positive as negative numbers. Rearrange it so that signs alternate, starting with a positive number. Keep the order inside each sign.

```text
[3, 1, -2, -5, 2, -4] -> [3, -2, 1, -5, 2, -4]
```

<a id="16-faqs-medium-q3-two-write-positions"></a>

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

<a id="16-faqs-medium-q4-four-shrinking-borders"></a>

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

5. Pascal's Triangle I (Core)

Return the value in row `r` and column `c` of Pascal's triangle. Rows and columns start at 1.

```text
1
1 1
1 2 1
1 3 3 1      r = 4, c = 2 -> 3
```

<a id="16-faqs-medium-q5-combination-formula"></a>

#### 1. Combination formula **T(C), S(1)**

The value is `C(r - 1, c - 1)`, the number of ways to choose. Calculate it step by step: multiply by the next top factor, then divide by the next bottom factor. After each step the result is a whole number.

```javascript
// Approach: Combination formula
function pascalValue(r, c) {
    let value = 1;
    for (let i = 1; i < c; i++) {
        value = (value * (r - i)) / i;
    }
    return value;
}

console.log(pascalValue(4, 2));  // 3
console.log(pascalValue(6, 3));  // 10

// Time Complexity: O(C) - c - 1 multiplications
// Space Complexity: O(1) - one number
```

```python
# Approach: Combination formula
def pascal_value(r, c):
    value = 1
    for i in range(1, c):
        value = value * (r - i) // i
    return value

print(pascal_value(4, 2))  # 3
print(pascal_value(6, 3))  # 10

# Time Complexity: O(C) - c - 1 multiplications
# Space Complexity: O(1) - one number
```

> **Interactive animation:** `code 16-q5`

6. Pascal's Triangle II (Core)

Return row number `r` of the triangle. Rows start at 1.

```text
r = 5 -> [1, 4, 6, 4, 1]
```

<a id="16-faqs-medium-q6-each-value-from-the-one-before"></a>

#### 1. Each value from the one before **T(R), S(1)**

Do not calculate every value from the beginning. The next value is the last one, times `(r - i)`, divided by `i`.

```javascript
// Approach: Each value from the one before
function pascalRow(r) {
    const row = [1];
    for (let i = 1; i < r; i++) {
        row.push((row[i - 1] * (r - i)) / i);
    }
    return row;
}

console.log(pascalRow(5));  // [ 1, 4, 6, 4, 1 ]
console.log(pascalRow(1));  // [ 1 ]

// Time Complexity: O(R) - one step per value
// Space Complexity: O(1) - only the row is stored
```

```python
# Approach: Each value from the one before
def pascal_row(r):
    row = [1]
    for i in range(1, r):
        row.append(row[i - 1] * (r - i) // i)
    return row

print(pascal_row(5))  # [1, 4, 6, 4, 1]
print(pascal_row(1))  # [1]

# Time Complexity: O(R) - one step per value
# Space Complexity: O(1) - only the row is stored
```

> **Interactive animation:** `code 16-q6`

7. Pascal's Triangle III (Core)

Return the first `n` rows of the triangle.

```text
n = 4 -> [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]]
```

<a id="16-faqs-medium-q7-add-the-two-values-above"></a>

#### 1. Add the two values above **T(N^2), S(1)**

Every row starts and ends with 1. Every value between them is the sum of the two values above it.

```javascript
// Approach: Add the two values above
function pascalTriangle(n) {
    const rows = [];
    for (let r = 0; r < n; r++) {
        const row = Array(r + 1).fill(1);
        for (let c = 1; c < r; c++) {
            row[c] = rows[r - 1][c - 1] + rows[r - 1][c];
        }
        rows.push(row);
    }
    return rows;
}

console.log(JSON.stringify(pascalTriangle(4)));  // [[1],[1,1],[1,2,1],[1,3,3,1]]

// Time Complexity: O(N^2) - one addition per value
// Space Complexity: O(1) - only the answer is stored
```

```python
# Approach: Add the two values above
def pascal_triangle(n):
    rows = []
    for r in range(n):
        row = [1] * (r + 1)
        for c in range(1, r):
            row[c] = rows[r - 1][c - 1] + rows[r - 1][c]
        rows.append(row)
    return rows

print((pascal_triangle(4)))  # [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]]

# Time Complexity: O(N^2) - one addition per value
# Space Complexity: O(1) - only the answer is stored
```

> **Interactive animation:** `code 16-q7`

8. Rotate matrix by 90 degrees (Core)

Rotate the square matrix clockwise, in place.

```text
1 2 3      7 4 1
4 5 6  ->  8 5 2
7 8 9      9 6 3
```

<a id="16-faqs-medium-q8-write-into-a-new-matrix"></a>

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

<a id="16-faqs-medium-q8-transpose-then-reverse-rows"></a>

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

9. Set Matrix Zeroes (Core)

If a cell is `0`, set its whole row and column to `0`. Only zeros of the original matrix count.

```text
1 1 1      1 0 1
1 0 1  ->  0 0 0
1 1 1      1 0 1
```

<a id="16-faqs-medium-q9-mark-rows-and-columns"></a>

#### 1. Mark rows and columns **T(N * M), S(N + M)**

Changing cells immediately creates new zeros that spread everywhere. So use two passes: first note the rows and columns that have a zero, then write.

```javascript
// Approach: Mark rows and columns
function setZeroes(matrix) {
    const rows = new Set(), cols = new Set();
    matrix.forEach((row, r) => row.forEach((x, c) => {
        if (x === 0) { rows.add(r); cols.add(c); }
    }));
    for (let r = 0; r < matrix.length; r++) {
        for (let c = 0; c < matrix[0].length; c++) {
            if (rows.has(r) || cols.has(c)) matrix[r][c] = 0;
        }
    }
    return matrix;
}

console.log(JSON.stringify(setZeroes([[1, 1, 1], [1, 0, 1], [1, 1, 1]])));  // [[1,0,1],[0,0,0],[1,0,1]]

// Time Complexity: O(N * M) - two passes
// Space Complexity: O(N + M) - one set for rows, one for columns
```

```python
# Approach: Mark rows and columns
def set_zeroes(matrix):
    rows, cols = set(), set()
    for r, row in enumerate(matrix):
        for c, x in enumerate(row):
            if x == 0:
                rows.add(r)
                cols.add(c)
    for r in range(len(matrix)):
        for c in range(len(matrix[0])):
            if r in rows or c in cols:
                matrix[r][c] = 0
    return matrix

print((set_zeroes([[1, 1, 1], [1, 0, 1], [1, 1, 1]])))  # [[1, 0, 1], [0, 0, 0], [1, 0, 1]]

# Time Complexity: O(N * M) - two passes
# Space Complexity: O(N + M) - one set for rows, one for columns
```

<a id="16-faqs-medium-q9-use-the-first-row-and-column-as-notes"></a>

#### 2. Use the first row and column as notes **T(N * M), S(1)**

The first cell of each row and column can hold the mark. The cell `(0, 0)` belongs to both, so keep one extra flag for the first column. In the second pass go from the bottom right to the top left, so the notes are overwritten last.

```javascript
// Approach: Use the first row and column as notes
function setZeroes(matrix) {
    const n = matrix.length, m = matrix[0].length;
    let firstCol = 1;
    for (let r = 0; r < n; r++) {
        if (matrix[r][0] === 0) firstCol = 0;
        for (let c = 1; c < m; c++) {
            if (matrix[r][c] === 0) matrix[r][0] = matrix[0][c] = 0;
        }
    }
    for (let r = n - 1; r >= 0; r--) {
        for (let c = m - 1; c >= 1; c--) {
            if (matrix[r][0] === 0 || matrix[0][c] === 0) matrix[r][c] = 0;
        }
        if (firstCol === 0) matrix[r][0] = 0;
    }
    return matrix;
}

console.log(JSON.stringify(setZeroes([[1, 1, 1], [1, 0, 1], [1, 1, 1]])));  // [[1,0,1],[0,0,0],[1,0,1]]

// Time Complexity: O(N * M) - two passes
// Space Complexity: O(1) - the notes live inside the matrix
```

```python
# Approach: Use the first row and column as notes
def set_zeroes(matrix):
    n, m = len(matrix), len(matrix[0])
    first_col = 1
    for r in range(n):
        if matrix[r][0] == 0:
            first_col = 0
        for c in range(1, m):
            if matrix[r][c] == 0:
                matrix[r][0] = matrix[0][c] = 0
    for r in range(n - 1, -1, -1):
        for c in range(m - 1, 0, -1):
            if matrix[r][0] == 0 or matrix[0][c] == 0:
                matrix[r][c] = 0
        if first_col == 0:
            matrix[r][0] = 0
    return matrix

print((set_zeroes([[1, 1, 1], [1, 0, 1], [1, 1, 1]])))  # [[1, 0, 1], [0, 0, 0], [1, 0, 1]]

# Time Complexity: O(N * M) - two passes
# Space Complexity: O(1) - the notes live inside the matrix
```

> **Interactive animation:** `code 16-q9`

10. Two Sum (Basic)

Return the indexes of two items that add up to `target`. Exactly one pair exists.

```text
[2, 7, 11, 15], target 9 -> [0, 1]
```

<a id="16-faqs-medium-q10-try-every-pair"></a>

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

<a id="16-faqs-medium-q10-remember-what-you-have-seen"></a>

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

11. 3 Sum (Core)

Return all different triplets that add up to `0`.

```text
[-1, 0, 1, 2, -1, -4] -> [[-1, -1, 2], [-1, 0, 1]]
```

<a id="16-faqs-medium-q11-fix-one-search-a-pair-with-a-set"></a>

#### 1. Fix one, search a pair with a set **T(N^2), S(N)**

For each item `i`, the rest is Two Sum with the target `-nums[i]`. Sort first, so that every triplet has one fixed form and duplicates are easy to detect.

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

<a id="16-faqs-medium-q11-fix-one-two-pointers"></a>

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

12. 4 Sum (Pro)

Return all different quadruplets that add up to `target`.

```text
[1, 0, -1, 0, -2, 2], target 0 -> [[-2,-1,1,2], [-2,0,0,2], [-1,0,0,1]]
```

<a id="16-faqs-medium-q12-fix-two-two-pointers"></a>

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

13. Sort an array of 0's 1's and 2's (Core)

Sort an array that contains only `0`, `1` and `2`, in place.

```text
[2, 0, 2, 1, 1, 0] -> [0, 0, 1, 1, 2, 2]
```

<a id="16-faqs-medium-q13-count-and-rewrite"></a>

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

<a id="16-faqs-medium-q13-dutch-national-flag"></a>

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

14. Kadane's Algorithm (Core)

Return the largest sum of a contiguous, non-empty part of `nums`.

```text
[-2, 1, -3, 4, -1, 2, 1, -5, 4] -> 6   from [4, -1, 2, 1]
```

<a id="16-faqs-medium-q14-all-subarrays"></a>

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

<a id="16-faqs-medium-q14-drop-a-negative-sum"></a>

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

15. Next Permutation (Core)

Change `nums` to the next larger order of its items, as in a dictionary. If it is already the largest, return the smallest order.

```text
[1, 3, 2] -> [2, 1, 3]      [3, 2, 1] -> [1, 2, 3]
```

<a id="16-faqs-medium-q15-find-the-dip-swap-reverse"></a>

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

---

<a id="17-faqs-hard"></a>

## 17. FAQs(Hard)

### Theory

Harder versions of ideas you already have. Voting with two candidates, equations instead of counting, and a merge sort that counts while it merges.

1. **More than n / 3**: at most two values can do that, so vote with two candidates.
2. **Repeating and missing**: two unknown numbers need two equations.
3. **Count pairs `i < j` with a condition**: count them in the merge step, when both halves are sorted.
4. **Products**: a negative number turns the smallest product into the largest, so keep both.

> **Analogy** 📦
>
> **Picture it — two sorted queues**
>
> You count pairs where someone in the left queue is taller than someone in the right queue. If the first person on the left is taller than the first on the right, then everybody behind them on the left is taller too. One comparison counts many pairs.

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

> **Tip**
>
> Whenever you must count pairs in an unsorted array faster than `O(N^2)`, ask whether merge sort can count them for you.

> **Warning**
>
> In voting with two candidates, check the candidates **before** the empty slots. Otherwise the same value can fill both slots.

> **Key idea**
>
> Vote, write equations, count while merging, keep minimum and maximum.

### Questions

1. Majority Element-II (Core)

Return all items that appear **more than** `n / 3` times.

```text
[3, 2, 3, 1, 3, 2, 2] -> [3, 2]
```

<a id="17-faqs-hard-q1-count-in-a-map"></a>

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

<a id="17-faqs-hard-q1-voting-with-two-candidates"></a>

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

2. Find the repeating and missing number (Core)

`nums` should contain `1` to `n` once each, but one number appears twice and one is missing. Return `[repeating, missing]`.

```text
[3, 5, 4, 1, 1] -> [1, 2]
```

<a id="17-faqs-hard-q2-count-array"></a>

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

<a id="17-faqs-hard-q2-two-equations"></a>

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

3. Count Inversions (Pro)

An inversion is a pair `i < j` with `nums[i] > nums[j]`. Return how many there are.

```text
[2, 3, 7, 1, 3, 5] -> 5
```

<a id="17-faqs-hard-q3-check-every-pair"></a>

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

<a id="17-faqs-hard-q3-count-while-merging"></a>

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

4. Reverse Pairs (Pro)

Count the pairs `i < j` with `nums[i] > 2 * nums[j]`.

```text
[6, 4, 1, 2, 7] -> 3   (6,1), (6,2), (4,1)
```

<a id="17-faqs-hard-q4-count-before-merging"></a>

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

5. Maximum Product Subarray in an Array (Core)

Return the largest product of a contiguous, non-empty part of `nums`.

```text
[2, 3, -2, 4] -> 6      [-2, 3, -4] -> 24
```

<a id="17-faqs-hard-q5-keep-the-largest-and-the-smallest"></a>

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

<a id="17-faqs-hard-q5-products-from-both-sides"></a>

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

6. Merge two sorted arrays without extra space (Core)

`nums1` has `m` sorted items and `n` free places (zeros) at the end. `nums2` has `n` sorted items. Merge everything into `nums1`, without a third array.

```text
nums1 = [1, 3, 5, 0, 0], m = 3, nums2 = [2, 4] -> [1, 2, 3, 4, 5]
```

<a id="17-faqs-hard-q6-fill-from-the-back"></a>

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

<a id="unit-4"></a>

## Unit 4 — Hashing

Trade memory for speed: remember what you have seen, and look it up in one step.

---

<a id="18-hashing-theory"></a>

## 18. Hashing: Theory

### Theory

Hashing turns "have I seen this before?" from a search into a single step. That question hides in a large part of all array problems.

- **Insert** `O(1)` <!-- great -->
- **Lookup** `O(1)` <!-- great -->
- **Worst case** `O(N)` <!-- bad -->
- **Memory** `O(N)` <!-- ok -->

<a id="18-hashing-theory-basic-hashing"></a>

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

<a id="18-hashing-theory-prefix-sums-with-a-map"></a>

#### Prefix sums with a map

This one pattern solves four of the five questions in the next topic.

1. The sum of the part from `i + 1` to `j` is `prefix[j] - prefix[i]`.
2. So a part with sum `K` ends at `j` exactly when an **earlier** prefix equals `prefix[j] - K`.
3. Store the earlier prefixes in a map. For the **longest** part store the first position; for the **number** of parts store the count.
4. Start with the prefix `0` before the array. Without it you miss all parts that begin at index 0.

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

> **Interview**
>
> Say "O(1) on average" for a hash map. The worst case is `O(N)`, and interviewers like to hear that you know it.

---

<a id="19-hashing-faqs"></a>

## 19. Hashing: FAQs

### Theory

All five questions ask about sequences or subarrays, and brute force is quadratic. A set or a map of earlier values removes the inner loop.

1. **Set of values** for consecutive numbers.
2. **Prefix -> first index** for the longest subarray.
3. **Prefix -> count** for the number of subarrays.
4. The same works with XOR, because `a ^ b ^ b = a`: XOR can be undone, just like addition.

> **Analogy** 🗂️
>
> **Picture it — a mountain path**
>
> Write down your height at every step. If you want a part of the path that climbs exactly 100 metres, look for an earlier note that is 100 metres lower than now. You do not need to walk again.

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

> **Tip**
>
> Sliding windows work for sums only if all numbers are positive. With negative numbers or zeros, use prefix sums with a map.

> **Warning**
>
> Look up first, store afterwards. With `K = 0`, storing first would count the empty subarray.

> **Key idea**
>
> An earlier prefix equal to `prefix - K` means: a subarray with sum `K` ends here.

### Questions

1. Longest Consecutive Sequence in an Array (Core)

Return the length of the longest run of consecutive numbers. The order in the array does not matter.

```text
[100, 4, 200, 1, 3, 2] -> 4   (1, 2, 3, 4)
```

<a id="19-hashing-faqs-q1-sort-first"></a>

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

<a id="19-hashing-faqs-q1-start-only-at-the-beginning-of-a-run"></a>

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

2. Longest subarray with sum K (Core)

Return the length of the longest contiguous part with sum `k`. The numbers may be negative.

```text
[10, 5, 2, 7, 1, 9], k = 15 -> 4   (5 + 2 + 7 + 1)
```

<a id="19-hashing-faqs-q2-all-subarrays"></a>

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

<a id="19-hashing-faqs-q2-prefix-sum-and-first-position"></a>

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

3. Largest Subarray with Sum 0 (Core)

Return the length of the longest contiguous part with sum `0`.

```text
[15, -2, 2, -8, 1, 7, 10, 23] -> 5   (-2, 2, -8, 1, 7)
```

<a id="19-hashing-faqs-q3-the-same-prefix-sum-twice"></a>

#### 1. The same prefix sum twice **T(N), S(N)**

If the prefix sum has the same value at two positions, everything between them adds up to `0`. Remember the first position of each prefix sum and measure the distance when it returns.

```javascript
// Approach: The same prefix sum twice
function longestZeroSum(nums) {
    const first = new Map([[0, -1]]);
    let sum = 0, best = 0;
    for (let i = 0; i < nums.length; i++) {
        sum += nums[i];
        if (first.has(sum)) best = Math.max(best, i - first.get(sum));
        else first.set(sum, i);
    }
    return best;
}

console.log(longestZeroSum([15, -2, 2, -8, 1, 7, 10, 23]));  // 5
console.log(longestZeroSum([1, 2, 3]));  // 0

// Time Complexity: O(N) - one pass
// Space Complexity: O(N) - one entry per different prefix
```

```python
# Approach: The same prefix sum twice
def longest_zero_sum(nums):
    first = {0: -1}
    total = best = 0
    for i in range(len(nums)):
        total += nums[i]
        if total in first:
            best = max(best, i - first[total])
        else:
            first[total] = i
    return best

print(longest_zero_sum([15, -2, 2, -8, 1, 7, 10, 23]))  # 5
print(longest_zero_sum([1, 2, 3]))  # 0

# Time Complexity: O(N) - one pass
# Space Complexity: O(N) - one entry per different prefix
```

> **Interactive animation:** `code 19-q3`

4. Count subarrays with given sum (Core)

Return how many contiguous parts have the sum `k`.

```text
[1, 1, 1], k = 2 -> 2      [3, -3, 1, 1], k = 1 -> 3
```

<a id="19-hashing-faqs-q4-all-subarrays"></a>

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

<a id="19-hashing-faqs-q4-prefix-sum-and-count"></a>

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

<a id="19-hashing-faqs-q5-prefix-xor-and-count"></a>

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

<a id="unit-5"></a>

## Unit 5 — Binary Search

Halve the search space, in arrays, in matrices and in the range of possible answers.

---

<a id="20-binary-search-fundamentals"></a>

## 20. Binary Search: Fundamentals

### Theory

Binary search looks at the middle and throws half of the candidates away. You need order, or more exactly: a yes/no question whose answer changes only once.

- **Each step** `halves` <!-- great -->
- **Total** `O(log N)` <!-- great -->
- **Memory** `O(1)` <!-- great -->

1. **Search space**: `low` to `high`, both included. It always contains the answer if there is one.
2. **Middle**: `mid = low + floor((high - low) / 2)`. Written this way it cannot overflow in languages with fixed integers.
3. **Move past the middle**: `low = mid + 1` or `high = mid - 1`. If you keep `mid`, the loop may never end.
4. **End**: the loop stops when `low > high`. At that point `high` is the last "no" and `low` the first "yes".

<a id="20-binary-search-fundamentals-the-one-picture-to-remember"></a>

#### The one picture to remember

```text
question: nums[i] >= 5 ?

index    0  1  2  3  4  5
value    1  3  4  5  5  8
answer   no no no YES YES YES
                  ^
                  low ends here: the first yes
```

Every binary search in this unit is this picture with a different question.

> **Analogy** 📖
>
> **Picture it — guessing a number**
>
> "Think of a number from 1 to 100." You say 50, the other says "higher", and 50 numbers are gone at once. After 7 guesses you always have it.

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

> **Tip**
>
> Test every binary search with 1 and 2 items, and with a target smaller and larger than everything. Nearly all bugs show up there.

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

<a id="20-binary-search-fundamentals-q1-iterative"></a>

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

<a id="20-binary-search-fundamentals-q1-recursive"></a>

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

2. Lower Bound (Core)

Return the first index with `nums[i] >= x`. If there is none, return the length of the array.

```text
[1, 2, 2, 3], x = 2 -> 1      x = 5 -> 4
```

<a id="20-binary-search-fundamentals-q2-first-yes"></a>

#### 1. First yes **T(log N), S(1)**

The question is `nums[i] >= x`. If the middle says yes, it may be the answer, so store it and look further left. If it says no, the answer is on the right.

```javascript
// Approach: First yes
function lowerBound(nums, x) {
    let low = 0, high = nums.length - 1, answer = nums.length;
    while (low <= high) {
        const mid = low + Math.floor((high - low) / 2);
        if (nums[mid] >= x) {
            answer = mid;
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }
    return answer;
}

console.log(lowerBound([1, 2, 2, 3], 2));  // 1
console.log(lowerBound([1, 2, 2, 3], 5));  // 4

// Time Complexity: O(log N) - the space halves in every step
// Space Complexity: O(1) - two borders
```

```python
# Approach: First yes
def lower_bound(nums, x):
    low, high, answer = 0, len(nums) - 1, len(nums)
    while low <= high:
        mid = low + (high - low) // 2
        if nums[mid] >= x:
            answer = mid
            high = mid - 1
        else:
            low = mid + 1
    return answer

print(lower_bound([1, 2, 2, 3], 2))  # 1
print(lower_bound([1, 2, 2, 3], 5))  # 4

# Time Complexity: O(log N) - the space halves in every step
# Space Complexity: O(1) - two borders
```

> **Interactive animation:** `code 20-q2`

3. Upper Bound (Core)

Return the first index with `nums[i] > x`. If there is none, return the length of the array.

```text
[1, 2, 2, 3], x = 2 -> 3
```

<a id="20-binary-search-fundamentals-q3-first-yes-with-a-strict-comparison"></a>

#### 1. First yes, with a strict comparison **T(log N), S(1)**

Only one sign changes compared with the lower bound: `>` instead of `>=`. So `upperBound - lowerBound` is the number of times `x` appears.

```javascript
// Approach: First yes, with a strict comparison
function upperBound(nums, x) {
    let low = 0, high = nums.length - 1, answer = nums.length;
    while (low <= high) {
        const mid = low + Math.floor((high - low) / 2);
        if (nums[mid] > x) {
            answer = mid;
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }
    return answer;
}

console.log(upperBound([1, 2, 2, 3], 2));  // 3
console.log(upperBound([1, 2, 2, 3], 3));  // 4

// Time Complexity: O(log N) - the space halves in every step
// Space Complexity: O(1) - two borders
```

```python
# Approach: First yes, with a strict comparison
def upper_bound(nums, x):
    low, high, answer = 0, len(nums) - 1, len(nums)
    while low <= high:
        mid = low + (high - low) // 2
        if nums[mid] > x:
            answer = mid
            high = mid - 1
        else:
            low = mid + 1
    return answer

print(upper_bound([1, 2, 2, 3], 2))  # 3
print(upper_bound([1, 2, 2, 3], 3))  # 4

# Time Complexity: O(log N) - the space halves in every step
# Space Complexity: O(1) - two borders
```

> **Interactive animation:** `code 20-q3`

---

<a id="21-binary-search-logic-building"></a>

## 21. Binary Search: Logic Building

### Theory

The array is sorted, or sorted and then rotated. The work is to find the right yes/no question for the middle item.

1. **Bounds**: insert position, floor, ceil, first, last and count are all lower or upper bound.
2. **Rotated arrays**: at least one half around the middle is sorted normally. Find out which one, and check whether the target lies in it.
3. **Minimum of a rotated array**: it is in the half that is **not** sorted, or it is the first item of the sorted half.
4. **Pairs**: when everything appears twice, the position of a pair (even, odd) tells you on which side the single item is.

> **Analogy** 📖
>
> **Picture it — a clock**
>
> A rotated array is like the hours starting at 9: 9, 10, 11, 12, 1, 2, 3. The order breaks at exactly one place. Cut anywhere, and one side of the cut has no break.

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

> **Tip**
>
> In a rotated array, first decide which half is sorted, and only then ask where the target is. Doing both at once leads to confusion.

> **Warning**
>
> Duplicates can hide the break: with `[3, 1, 3, 3, 3]` you cannot see which half is sorted. Then you can only drop one item from each side.

> **Key idea**
>
> Always ask: what can I say for sure about one of the two halves?

### Questions

1. Search insert position (Basic)

Return the index of `target`, or the index where it must be inserted to keep the order.

```text
[1, 3, 5, 6], target 5 -> 2      target 2 -> 1      target 7 -> 4
```

<a id="21-binary-search-logic-building-q1-this-is-the-lower-bound"></a>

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

2. Floor and Ceil in Sorted Array (Core)

The floor is the largest item `<= x`, the ceil is the smallest item `>= x`. Return both, with `-1` for a missing one.

```text
[3, 4, 7, 8, 10], x = 5 -> [4, 7]      x = 8 -> [8, 8]
```

<a id="21-binary-search-logic-building-q2-one-search-for-both"></a>

#### 1. One search for both **T(log N), S(1)**

Every item that you look at is a candidate for one side. If it is smaller than `x`, it is the best floor so far; if it is larger, the best ceil so far. If you hit `x` itself, it is both.

```javascript
// Approach: One search for both
function floorAndCeil(nums, x) {
    let low = 0, high = nums.length - 1;
    let floor = -1, ceil = -1;
    while (low <= high) {
        const mid = low + Math.floor((high - low) / 2);
        if (nums[mid] === x) return [x, x];
        if (nums[mid] < x) {
            floor = nums[mid];
            low = mid + 1;
        } else {
            ceil = nums[mid];
            high = mid - 1;
        }
    }
    return [floor, ceil];
}

console.log(floorAndCeil([3, 4, 7, 8, 10], 5));  // [ 4, 7 ]
console.log(floorAndCeil([3, 4, 7, 8, 10], 8));  // [ 8, 8 ]
console.log(floorAndCeil([3, 4, 7], 9));  // [ 7, -1 ]

// Time Complexity: O(log N) - the space halves in every step
// Space Complexity: O(1) - two borders
```

```python
# Approach: One search for both
def floor_and_ceil(nums, x):
    low, high = 0, len(nums) - 1
    floor = ceil = -1
    while low <= high:
        mid = low + (high - low) // 2
        if nums[mid] == x:
            return [x, x]
        if nums[mid] < x:
            floor = nums[mid]
            low = mid + 1
        else:
            ceil = nums[mid]
            high = mid - 1
    return [floor, ceil]

print(floor_and_ceil([3, 4, 7, 8, 10], 5))  # [4, 7]
print(floor_and_ceil([3, 4, 7, 8, 10], 8))  # [8, 8]
print(floor_and_ceil([3, 4, 7], 9))  # [7, -1]

# Time Complexity: O(log N) - the space halves in every step
# Space Complexity: O(1) - two borders
```

> **Interactive animation:** `code 21-q2`

3. First and last occurrence (Core)

Return the first and the last index of `target` in the sorted array, or `[-1, -1]`.

```text
[5, 7, 7, 8, 8, 8, 10], target 8 -> [3, 5]
```

<a id="21-binary-search-logic-building-q3-two-searches-that-do-not-stop"></a>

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

<a id="21-binary-search-logic-building-q4-find-the-sorted-half"></a>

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

5. Search in rotated sorted array-II (Core)

Now values may repeat. Return whether `target` is in the array.

```text
[2, 5, 6, 0, 0, 1, 2], target 0 -> true
```

<a id="21-binary-search-logic-building-q5-shrink-when-the-ends-are-equal"></a>

#### 1. Shrink when the ends are equal **T(log N), S(1)**

Only one case is new. If `nums[low]`, `nums[mid]` and `nums[high]` are all equal, you cannot see which half is sorted. The middle is not the target, so the two ends are not either: drop both and continue.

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

6. Find minimum in Rotated Sorted Array (Core)

A sorted array with different values was rotated. Return its smallest item.

```text
[4, 5, 6, 7, 0, 1, 2] -> 0
```

<a id="21-binary-search-logic-building-q6-take-the-first-item-of-the-sorted-half"></a>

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

7. Find out how many times the array is rotated (Core)

A sorted array with different values was rotated to the right `k` times. Return `k`.

```text
[4, 5, 6, 7, 0, 1, 2] -> 4
```

<a id="21-binary-search-logic-building-q7-the-index-of-the-minimum"></a>

#### 1. The index of the minimum **T(log N), S(1)**

Before the rotation the minimum was at index `0`. Every rotation moved it one place to the right. So its index **is** the number of rotations. Compare the middle with the last item: if it is larger, the break is on the right.

```javascript
// Approach: The index of the minimum
function countRotations(nums) {
    let low = 0, high = nums.length - 1;
    while (low < high) {
        const mid = low + Math.floor((high - low) / 2);
        if (nums[mid] > nums[high]) low = mid + 1;
        else high = mid;
    }
    return low;
}

console.log(countRotations([4, 5, 6, 7, 0, 1, 2]));  // 4
console.log(countRotations([1, 2, 3]));  // 0

// Time Complexity: O(log N) - the space halves in every step
// Space Complexity: O(1) - two borders
```

```python
# Approach: The index of the minimum
def count_rotations(nums):
    low, high = 0, len(nums) - 1
    while low < high:
        mid = low + (high - low) // 2
        if nums[mid] > nums[high]:
            low = mid + 1
        else:
            high = mid
    return low

print(count_rotations([4, 5, 6, 7, 0, 1, 2]))  # 4
print(count_rotations([1, 2, 3]))  # 0

# Time Complexity: O(log N) - the space halves in every step
# Space Complexity: O(1) - two borders
```

> **Tip**
>
> This version keeps `mid` with `high = mid`, so its loop condition must be `low < high`. Both changes belong together.

> **Interactive animation:** `code 21-q7`

8. Single element in sorted array (Core)

Every item of the sorted array appears twice, except one. Return that one.

```text
[1, 1, 2, 3, 3, 4, 4] -> 2
```

<a id="21-binary-search-logic-building-q8-xor-everything"></a>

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

<a id="21-binary-search-logic-building-q8-check-the-pair-position"></a>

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

9. Count Occurrences in a Sorted Array (Core)

Return how many times `target` appears in the sorted array.

```text
[2, 4, 4, 4, 7], target 4 -> 3
```

<a id="21-binary-search-logic-building-q9-upper-bound-minus-lower-bound"></a>

#### 1. Upper bound minus lower bound **T(log N), S(1)**

All copies stand together. The lower bound is the index of the first one, the upper bound is the index behind the last one. The difference is the count, and it is `0` if the target is missing.

```javascript
// Approach: Upper bound minus lower bound
function countOccurrences(nums, target) {
    const firstWhere = (test) => {
        let low = 0, high = nums.length - 1;
        while (low <= high) {
            const mid = low + Math.floor((high - low) / 2);
            if (test(nums[mid])) high = mid - 1;
            else low = mid + 1;
        }
        return low;
    };
    return firstWhere((x) => x > target) - firstWhere((x) => x >= target);
}

console.log(countOccurrences([2, 4, 4, 4, 7], 4));  // 3
console.log(countOccurrences([2, 4, 4, 4, 7], 5));  // 0

// Time Complexity: O(log N) - two binary searches
// Space Complexity: O(1) - two borders
```

```python
# Approach: Upper bound minus lower bound
def count_occurrences(nums, target):
    def first_where(test):
        low, high = 0, len(nums) - 1
        while low <= high:
            mid = low + (high - low) // 2
            if test(nums[mid]):
                high = mid - 1
            else:
                low = mid + 1
        return low

    return first_where(lambda x: x > target) - first_where(lambda x: x >= target)

print(count_occurrences([2, 4, 4, 4, 7], 4))  # 3
print(count_occurrences([2, 4, 4, 4, 7], 5))  # 0

# Time Complexity: O(log N) - two binary searches
# Space Complexity: O(1) - two borders
```

> **Interactive animation:** `code 21-q9`

---

<a id="22-on-answers"></a>

## 22. On answers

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

> **Analogy** 📖
>
> **Picture it — tuning a tap**
>
> You want the smallest opening that fills the bucket in time. You do not calculate it. You try half open, see that it is enough, try a quarter, see that it is too little, and so on.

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

> **Tip**
>
> Write the check function first and test it alone. The binary search around it is always the same six lines.

> **Warning**
>
> Choose the lower limit carefully. In "ship packages" and "allocate books" it is the **largest single item**, because that item must fit somewhere.

> **Key idea**
>
> Smallest x that works: search the first yes. Largest x that works: search the last yes.

### Questions

1. Find square root of a number (Core)

Return the square root of `n`, rounded down, without using a square root function.

```text
n = 28 -> 5      n = 36 -> 6
```

<a id="22-on-answers-q1-largest-number-whose-square-fits"></a>

#### 1. Largest number whose square fits **T(log N), S(1)**

The question is `mid * mid <= n`. It is yes at first and no from some point on, so search the **last** yes. When the loop ends, `high` points to it.

```javascript
// Approach: Largest number whose square fits
function squareRoot(n) {
    let low = 1, high = n;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        if (mid * mid <= n) low = mid + 1;
        else high = mid - 1;
    }
    return high;
}

console.log(squareRoot(28));  // 5
console.log(squareRoot(36));  // 6

// Time Complexity: O(log N) - the range halves in every step
// Space Complexity: O(1) - two borders
```

```python
# Approach: Largest number whose square fits
def square_root(n):
    low, high = 1, n
    while low <= high:
        mid = (low + high) // 2
        if mid * mid <= n:
            low = mid + 1
        else:
            high = mid - 1
    return high

print(square_root(28))  # 5
print(square_root(36))  # 6

# Time Complexity: O(log N) - the range halves in every step
# Space Complexity: O(1) - two borders
```

> **Interactive animation:** `code 22-q1`

2. Find Nth root of a number (Core)

Return the whole number `x` with `x^n = m`, or `-1` if there is none.

```text
n = 3, m = 27 -> 3      n = 4, m = 69 -> -1
```

<a id="22-on-answers-q2-search-the-base"></a>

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

3. Find the smallest divisor (Core)

Divide each item by a divisor `d` and round **up**. Return the smallest `d` so that the sum of the results is at most `limit`.

```text
[1, 2, 5, 9], limit 6 -> 5   (1 + 1 + 1 + 2 = 5)
```

<a id="22-on-answers-q3-search-the-divisor"></a>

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

4. Koko eating bananas (Pro)

Koko eats `s` bananas per hour from one pile. If the pile has fewer, she waits until the hour is over. Return the smallest speed that finishes all piles in `h` hours.

```text
piles [3, 6, 7, 11], h = 8 -> 4
```

<a id="22-on-answers-q4-try-every-speed"></a>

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

<a id="22-on-answers-q4-search-the-speed"></a>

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

5. Minimum days to make M bouquets (Pro)

Flower `i` blooms on day `bloom[i]`. A bouquet needs `k` **neighbouring** flowers that bloom. Return the first day on which you can make `m` bouquets, or `-1`.

```text
bloom [1, 10, 3, 10, 2], m = 3, k = 1 -> 3
```

<a id="22-on-answers-q5-search-the-day"></a>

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

6. Capacity to Ship Packages Within D Days (Pro)

Packages must be shipped in the given order. Each day the ship is loaded once, up to its capacity. Return the smallest capacity that ships everything in `d` days.

```text
[1, 2, 3, 4, 5], d = 2 -> 9   (1+2+3 | 4+5)
```

<a id="22-on-answers-q6-search-the-capacity"></a>

#### 1. Search the capacity **T(N log S), S(1)**

Load packages until the next one does not fit, then start a new day. The capacity must be at least the heaviest package, and the total weight always works in one day.

```javascript
// Approach: Search the capacity
function shipCapacity(weights, d) {
    let low = Math.max(...weights), high = weights.reduce((a, b) => a + b, 0);
    while (low <= high) {
        const cap = Math.floor((low + high) / 2);
        let days = 1, load = 0;
        for (const w of weights) {
            if (load + w > cap) { days++; load = 0; }
            load += w;
        }
        if (days <= d) high = cap - 1;
        else low = cap + 1;
    }
    return low;
}

console.log(shipCapacity([1, 2, 3, 4, 5], 2));  // 9
console.log(shipCapacity([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5));  // 15

// Time Complexity: O(N log S) - one pass per guess, s is the sum of all weights
// Space Complexity: O(1) - two borders and two counters
```

```python
# Approach: Search the capacity
def ship_capacity(weights, d):
    low, high = max(weights), sum(weights)
    while low <= high:
        cap = (low + high) // 2
        days, load = 1, 0
        for w in weights:
            if load + w > cap:
                days += 1
                load = 0
            load += w
        if days <= d:
            high = cap - 1
        else:
            low = cap + 1
    return low

print(ship_capacity([1, 2, 3, 4, 5], 2))  # 9
print(ship_capacity([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5))  # 15

# Time Complexity: O(N log S) - one pass per guess, s is the sum of all weights
# Space Complexity: O(1) - two borders and two counters
```

> **Interactive animation:** `code 22-q6`

7. Kth Missing Positive Number (Pro)

The sorted array `nums` has different positive numbers. Return the `k`-th positive number that is **not** in it.

```text
[2, 3, 4, 7, 11], k = 5 -> 9   (missing: 1, 5, 6, 8, 9)
```

<a id="22-on-answers-q7-push-k-to-the-right"></a>

#### 1. Push k to the right **T(N), S(1)**

Without any numbers the answer is `k`. Every number that is not larger than the current answer takes one place, so the answer moves one step further.

```javascript
// Approach: Push k to the right
function kthMissing(nums, k) {
    for (const x of nums) {
        if (x <= k) k++;
        else break;
    }
    return k;
}

console.log(kthMissing([2, 3, 4, 7, 11], 5));  // 9
console.log(kthMissing([1, 2, 3], 2));  // 5

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - one number
```

```python
# Approach: Push k to the right
def kth_missing(nums, k):
    for x in nums:
        if x <= k:
            k += 1
        else:
            break
    return k

print(kth_missing([2, 3, 4, 7, 11], 5))  # 9
print(kth_missing([1, 2, 3], 2))  # 5

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - one number
```

<a id="22-on-answers-q7-search-by-missing-count"></a>

#### 2. Search by missing count **T(log N), S(1)**

Without gaps, index `i` would hold `i + 1`. So `nums[i] - (i + 1)` numbers are missing before it. This count never falls, so search the first index where it reaches `k`. There are `low` array numbers before the answer, so the answer is `low + k`.

```javascript
// Approach: Search by missing count
function kthMissing(nums, k) {
    let low = 0, high = nums.length - 1;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        const missing = nums[mid] - (mid + 1);
        if (missing < k) low = mid + 1;
        else high = mid - 1;
    }
    return low + k;
}

console.log(kthMissing([2, 3, 4, 7, 11], 5));  // 9
console.log(kthMissing([1, 2, 3], 2));  // 5

// Time Complexity: O(log N) - the space halves in every step
// Space Complexity: O(1) - two borders
```

```python
# Approach: Search by missing count
def kth_missing(nums, k):
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = (low + high) // 2
        missing = nums[mid] - (mid + 1)
        if missing < k:
            low = mid + 1
        else:
            high = mid - 1
    return low + k

print(kth_missing([2, 3, 4, 7, 11], 5))  # 9
print(kth_missing([1, 2, 3], 2))  # 5

# Time Complexity: O(log N) - the space halves in every step
# Space Complexity: O(1) - two borders
```

> **Interactive animation:** `code 22-q7`

8. Painter's Partition (Pro)

`k` painters paint boards of the given lengths. Each painter takes a contiguous part, and one unit of length takes one unit of time. Return the smallest time in which everything is painted.

```text
[10, 20, 30, 40], k = 2 -> 60   (10+20+30 | 40)
```

<a id="22-on-answers-q8-search-the-time"></a>

#### 1. Search the time **T(N log S), S(1)**

Guess a time limit and count the painters you need: give boards to one painter until the next board would break the limit. This is exactly the ship problem with other words: days become painters, capacity becomes time.

```javascript
// Approach: Search the time
function minPaintTime(boards, k) {
    let low = Math.max(...boards), high = boards.reduce((a, b) => a + b, 0);
    while (low <= high) {
        const limit = Math.floor((low + high) / 2);
        let painters = 1, time = 0;
        for (const b of boards) {
            if (time + b > limit) { painters++; time = 0; }
            time += b;
        }
        if (painters <= k) high = limit - 1;
        else low = limit + 1;
    }
    return low;
}

console.log(minPaintTime([10, 20, 30, 40], 2));  // 60
console.log(minPaintTime([5, 5, 5, 5], 2));  // 10

// Time Complexity: O(N log S) - one pass per guess, s is the sum of all lengths
// Space Complexity: O(1) - two borders and two counters
```

```python
# Approach: Search the time
def min_paint_time(boards, k):
    low, high = max(boards), sum(boards)
    while low <= high:
        limit = (low + high) // 2
        painters, time = 1, 0
        for b in boards:
            if time + b > limit:
                painters += 1
                time = 0
            time += b
        if painters <= k:
            high = limit - 1
        else:
            low = limit + 1
    return low

print(min_paint_time([10, 20, 30, 40], 2))  # 60
print(min_paint_time([5, 5, 5, 5], 2))  # 10

# Time Complexity: O(N log S) - one pass per guess, s is the sum of all lengths
# Space Complexity: O(1) - two borders and two counters
```

> **Interactive animation:** `code 22-q8`

---

<a id="23-binary-search-faqs"></a>

## 23. Binary Search: FAQs

### Theory

The classic interview questions with binary search. Three of them are the same problem in different clothes, and two cut **two** sorted arrays at once.

1. **Largest minimum** (Aggressive Cows): search the last yes.
2. **Smallest maximum** (books, painters, split array): search the first yes.
3. **Peak**: you do not need a sorted array. It is enough that one side is guaranteed to contain a peak.
4. **Two sorted arrays**: search how many items the left part takes from the shorter array.
5. **Decimal answers**: stop when the range is small enough, not when `low > high`.

> **Analogy** 📖
>
> **Picture it — cutting two loaves**
>
> For the median of two sorted arrays, cut both loaves so that the left pieces together are half of the bread. The cut is right when every slice on the left is not larger than every slice on the right.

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

> **Tip**
>
> Before you code, name the two directions: "if the guess works, I try smaller or larger?" That decides everything else.

> **Warning**
>
> For decimal ranges do not use `==`. Run a fixed number of steps, for example 60, or stop at a difference of `10^-6`.

> **Key idea**
>
> Largest minimum: last yes. Smallest maximum: first yes. Two arrays: search the cut.

### Questions

1. Aggressive Cows (Pro)

Place `k` cows in stalls at the given positions, so that the smallest distance between two cows is as large as possible. Return that distance.

```text
stalls [1, 2, 4, 8, 9], k = 3 -> 3   (1, 4, 8)
```

<a id="23-binary-search-faqs-q1-search-the-distance"></a>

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

2. Book Allocation Problem (Pro)

Give all books, in order, to `m` students. Each student gets at least one book. Return the smallest possible value of the most pages that one student has to read, or `-1` if there are fewer books than students.

```text
[12, 34, 67, 90], m = 2 -> 113   (12+34+67 | 90)
```

<a id="23-binary-search-faqs-q2-search-the-page-limit"></a>

#### 1. Search the page limit **T(N log S), S(1)**

Guess a page limit and count the students you need. It is the painter problem again. If fewer students than `m` are needed, that is fine: you can always split a part further without raising the maximum.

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

3. Find peak element (Core)

A peak is larger than its neighbours. Neighbours are always different, and outside the array the values count as minus infinity. Return the index of any peak.

```text
[1, 2, 3, 1] -> 2
```

<a id="23-binary-search-faqs-q3-walk-uphill"></a>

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

4. Median of 2 sorted arrays (Pro)

Return the median of all items of two sorted arrays.

```text
[1, 3], [2] -> 2      [1, 2], [3, 4] -> 2.5
```

<a id="23-binary-search-faqs-q4-merge-until-the-middle"></a>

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

<a id="23-binary-search-faqs-q4-search-the-cut"></a>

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

5. Kth element of 2 sorted arrays (Pro)

Return the `k`-th smallest item of all items in two sorted arrays. `k` starts at 1.

```text
[2, 3, 6, 7, 9], [1, 4, 8, 10], k = 5 -> 6
```

<a id="23-binary-search-faqs-q5-search-the-cut"></a>

#### 1. Search the cut **T(log min(N, M)), S(1)**

This is the median search with `k` items on the left instead of half of them. The answer is the larger of the two last left items. The limits need care: take at least `k - m` items from `a` if `b` is too short, and never more than `k`.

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

6. Minimize Max Distance to Gas Station (Pro)

Gas stations stand at sorted positions. Add `k` new stations anywhere, also at decimal positions, so that the largest distance between neighbours is as small as possible. Return that distance with 2 decimals.

```text
[1, 2, 3, 4, 5], k = 4 -> 0.5
```

<a id="23-binary-search-faqs-q6-search-a-decimal-distance"></a>

#### 1. Search a decimal distance **T(N log(D / precision)), S(1)**

Guess a distance `d`. A gap of length `g` needs `ceil(g / d) - 1` new stations to have no part longer than `d`. If all gaps together need at most `k`, try a smaller distance. The answer is a decimal number, so stop when the range is tiny.

```javascript
// Approach: Search a decimal distance
function minMaxGap(stations, k) {
    let low = 0, high = stations[stations.length - 1] - stations[0];
    while (high - low > 1e-4) {
        const d = (low + high) / 2;
        let needed = 0;
        for (let i = 1; i < stations.length; i++) {
            needed += Math.ceil((stations[i] - stations[i - 1]) / d) - 1;
        }
        if (needed <= k) high = d;
        else low = d;
    }
    return high.toFixed(2);
}

console.log(minMaxGap([1, 2, 3, 4, 5], 4));  // 0.50
console.log(minMaxGap([3, 6, 12, 19, 33], 3));  // 6.00

// Time Complexity: O(N log(D / precision)) - one pass per guess
// Space Complexity: O(1) - two borders
```

```python
# Approach: Search a decimal distance
import math

def min_max_gap(stations, k):
    low, high = 0, stations[-1] - stations[0]
    while high - low > 1e-4:
        d = (low + high) / 2
        needed = 0
        for i in range(1, len(stations)):
            needed += math.ceil((stations[i] - stations[i - 1]) / d) - 1
        if needed <= k:
            high = d
        else:
            low = d
    return f"{high:.2f}"

print(min_max_gap([1, 2, 3, 4, 5], 4))  # 0.50
print(min_max_gap([3, 6, 12, 19, 33], 3))  # 6.00

# Time Complexity: O(N log(D / precision)) - one pass per guess
# Space Complexity: O(1) - two borders
```

> **Interactive animation:** `code 23-q6`

7. Split array - largest sum (Pro)

Split `nums` into `k` contiguous, non-empty parts so that the largest sum of a part is as small as possible. Return that sum.

```text
[7, 2, 5, 10, 8], k = 2 -> 18   (7+2+5 | 10+8)
```

<a id="23-binary-search-faqs-q7-search-the-largest-sum"></a>

#### 1. Search the largest sum **T(N log S), S(1)**

Books, painters and this one are the same question. Guess a limit, fill parts greedily, count them. If at most `k` parts are needed, the limit is possible, so try a smaller one.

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

---

<a id="24-2d-arrays"></a>

## 24. 2D Arrays

### Theory

Matrices with order. Sometimes the whole matrix is one sorted list, sometimes only the rows and columns are sorted. That difference decides the method.

1. **Fully sorted** (each row continues the last one): treat it as one array. Index `i` is the cell `(i / m, i % m)`.
2. **Rows and columns sorted**: start in the top right corner. Everything left is smaller, everything below is larger, so each comparison removes a row or a column.
3. **Peak in a matrix**: binary search over columns, and take the largest item of the middle column.
4. **Median**: search the value, and count with an upper bound in each row.

> **Analogy** 📖
>
> **Picture it — a staircase**
>
> In the top right corner you can go left (smaller) or down (larger). Each step has only one sensible direction, so you walk down a staircase and never turn back. From the top **left** corner both directions are larger, and you would not know where to go.

```javascript
function cellOf(index, columns) {
    return [Math.floor(index / columns), index % columns];
}

console.log(cellOf(6, 4));  // [ 1, 2 ]
```

```python
def cell_of(index, columns):
    return [index // columns, index % columns]

print(cell_of(6, 4))  # [1, 2]
```

> **Interactive animation:** `code 24-c1`

> **Tip**
>
> Ask first: is the first item of a row larger than the last item of the row above? If yes, use one binary search over all cells.

> **Warning**
>
> Do not run a binary search in each row out of habit. It costs `O(N log M)`, and the staircase needs only `O(N + M)`.

> **Key idea**
>
> One sorted list: one search. Sorted rows and columns: staircase. Counting question: search the value.

### Questions

1. Find row with maximum 1's (Core)

Each row of the matrix has zeros first and then ones. Return the index of the row with the most ones. On a tie take the smallest index, and return `-1` if there are no ones.

```text
0 0 1
0 1 1   -> 1
0 0 0
```

<a id="24-2d-arrays-q1-first-one-in-every-row"></a>

#### 1. First one in every row **T(N log M), S(1)**

The ones form a "first yes" picture. Search the first one in each row; the count is the number of columns from there on.

```javascript
// Approach: First one in every row
function rowWithMostOnes(matrix) {
    let bestRow = -1, bestCount = 0;
    for (let r = 0; r < matrix.length; r++) {
        const row = matrix[r];
        let low = 0, high = row.length - 1;
        while (low <= high) {
            const mid = Math.floor((low + high) / 2);
            if (row[mid] === 1) high = mid - 1;
            else low = mid + 1;
        }
        const ones = row.length - low;
        if (ones > bestCount) { bestCount = ones; bestRow = r; }
    }
    return bestRow;
}

console.log(rowWithMostOnes([[0, 0, 1], [0, 1, 1], [0, 0, 0]]));  // 1
console.log(rowWithMostOnes([[0, 0], [0, 0]]));  // -1

// Time Complexity: O(N log M) - a binary search per row
// Space Complexity: O(1) - two borders
```

```python
# Approach: First one in every row
def row_with_most_ones(matrix):
    best_row, best_count = -1, 0
    for r in range(len(matrix)):
        row = matrix[r]
        low, high = 0, len(row) - 1
        while low <= high:
            mid = (low + high) // 2
            if row[mid] == 1:
                high = mid - 1
            else:
                low = mid + 1
        ones = len(row) - low
        if ones > best_count:
            best_count = ones
            best_row = r
    return best_row

print(row_with_most_ones([[0, 0, 1], [0, 1, 1], [0, 0, 0]]))  # 1
print(row_with_most_ones([[0, 0], [0, 0]]))  # -1

# Time Complexity: O(N log M) - a binary search per row
# Space Complexity: O(1) - two borders
```

> **Interactive animation:** `code 24-q1`

2. Search in a 2D Matrix (Core)

Each row is sorted, and its first item is larger than the last item of the row above. Return whether `target` is in the matrix.

```text
1  3  5  7
10 11 16 20     target 3 -> true
23 30 34 60
```

<a id="24-2d-arrays-q2-one-binary-search-over-all-cells"></a>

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

3. Search in 2D matrix - II (Core)

Rows are sorted from left to right and columns from top to bottom, but a row may start with smaller numbers than the row above ends with. Return whether `target` is in the matrix.

```text
1 4 7
2 5 8     target 6 -> true
3 6 9
```

<a id="24-2d-arrays-q3-staircase-from-the-top-right"></a>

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

4. Find Peak Element - II (Core)

A peak in a matrix is larger than its four neighbours. Neighbours are always different, and outside the matrix the values count as `-1`. Return the position of any peak.

```text
10 20 15
21 30 14    -> [1, 1]   (30)
 7 16 32
```

<a id="24-2d-arrays-q4-largest-item-of-the-middle-column"></a>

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

5. Matrix Median (Pro)

Each row is sorted, and the number of cells is odd. Return the median of all cells.

```text
1 4 9
2 5 6    -> 5     sorted: 1 2 3 4 5 6 7 8 9
3 7 8
```

<a id="24-2d-arrays-q5-search-the-value"></a>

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

<a id="unit-6"></a>

## Unit 6 — Strings (Basic and Medium)

Counting depth, converting values and scanning substrings.

---

<a id="25-parentheses"></a>

## 25. Parentheses

### Theory

Brackets that are balanced behave like a staircase: `(` goes one step up, `)` goes one step down. One counter, the **depth**, answers most questions.

1. **Depth** is the number of brackets that are open at the moment.
2. A string is balanced if the depth never falls below `0` and ends at `0`.
3. **An outermost bracket** opens at depth `0` or closes back to depth `0`.
4. With several kinds of brackets a counter is not enough. Then you need a stack, which comes in a later unit.

```text
(  (  )  (  )  )
1  2  1  2  1  0     <- depth after each bracket
```

> **Analogy** 🔤
>
> **Picture it — boxes in boxes**
>
> Every `(` opens a new box inside the current one, every `)` closes the box you are in. The depth tells you how many boxes are around you.

```javascript
function depths(s) {
    const out = [];
    let depth = 0;
    for (const ch of s) {
        depth += ch === "(" ? 1 : -1;
        out.push(depth);
    }
    return out;
}

console.log(depths("(()())"));  // [ 1, 2, 1, 2, 1, 0 ]
```

```python
def depths(s):
    out = []
    depth = 0
    for ch in s:
        depth += 1 if ch == "(" else -1
        out.append(depth)
    return out

print(depths("(()())"))  # [1, 2, 1, 2, 1, 0]
```

> **Interactive animation:** `code 25-c1`

> **Tip**
>
> Decide whether you look at the depth before or after the update. For `(` and `)` the right moment is different.

> **Key idea**
>
> One kind of bracket: a counter. Several kinds: a stack.

### Questions

1. Remove Outermost Parentheses (Core)

A primitive part is a balanced string that cannot be split into two balanced strings. Remove the outer pair of each primitive part of `s`.

```text
"(()())(())" -> "()()()"   from (()()) and (())
```

<a id="25-parentheses-q1-keep-brackets-that-are-not-at-the-border"></a>

#### 1. Keep brackets that are not at the border **T(N), S(1)**

An opening bracket is outermost if the depth is `0` **before** it. A closing bracket is outermost if the depth is `0` **after** it. Keep all others.

```javascript
// Approach: Keep brackets that are not at the border
function removeOuter(s) {
    let depth = 0;
    const out = [];
    for (const ch of s) {
        if (ch === ")") depth--;
        if (depth > 0) out.push(ch);
        if (ch === "(") depth++;
    }
    return out.join("");
}

console.log(removeOuter("(()())(())"));  // ()()()
console.log(removeOuter("()()") === "");  // true

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - only the depth and the answer
```

```python
# Approach: Keep brackets that are not at the border
def remove_outer(s):
    depth = 0
    out = []
    for ch in s:
        if ch == ")":
            depth -= 1
        if depth > 0:
            out.append(ch)
        if ch == "(":
            depth += 1
    return "".join(out)

print(remove_outer("(()())(())"))  # ()()()
print(remove_outer("()()") == "")  # True

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - only the depth and the answer
```

> **Interactive animation:** `code 25-q1`

2. Maximum Nesting Depth of the Parentheses (Core)

Return the largest number of brackets that are open at the same time.

```text
"(1+(2*3)+((8)/4))+1" -> 3
```

<a id="25-parentheses-q2-track-the-depth"></a>

#### 1. Track the depth **T(N), S(1)**

Everything that is not a bracket is ignored. The highest depth on the way is the answer.

```javascript
// Approach: Track the depth
function maxDepth(s) {
    let depth = 0, best = 0;
    for (const ch of s) {
        if (ch === "(") best = Math.max(best, ++depth);
        else if (ch === ")") depth--;
    }
    return best;
}

console.log(maxDepth("(1+(2*3)+((8)/4))+1"));  // 3
console.log(maxDepth("1+2"));  // 0

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - two counters
```

```python
# Approach: Track the depth
def max_depth(s):
    depth = best = 0
    for ch in s:
        if ch == "(":
            depth += 1
            best = max(best, depth)
        elif ch == ")":
            depth -= 1
    return best

print(max_depth("(1+(2*3)+((8)/4))+1"))  # 3
print(max_depth("1+2"))  # 0

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - two counters
```

> **Interactive animation:** `code 25-q2`

---

<a id="26-string-conversions"></a>

## 26. String Conversions

### Theory

Reading a value from text: go from left to right, add each character to a result, and take care of the special rules.

1. **Digits**: `value = value * 10 + digit`.
2. **Roman numerals**: a symbol counts as minus if a larger one follows.
3. **Order of the rules matters**: spaces first, then the sign, then the digits. Stop at the first character that does not fit.
4. **Limits**: check the range while reading, not after the number has overflowed.

> **Analogy** 🔤
>
> **Picture it — reading aloud**
>
> When someone dictates "4, 7, 2", you first hear 4, then you correct yourself to 47, then to 472. Each new digit moves everything before it one place to the left.

```javascript
function readDigits(text) {
    const steps = [];
    let value = 0;
    for (const ch of text) {
        value = value * 10 + Number(ch);
        steps.push(value);
    }
    return steps;
}

console.log(readDigits("472"));  // [ 4, 47, 472 ]
```

```python
def read_digits(text):
    steps = []
    value = 0
    for ch in text:
        value = value * 10 + int(ch)
        steps.append(value)
    return steps

print(read_digits("472"))  # [4, 47, 472]
```

> **Interactive animation:** `code 26-c1`

> **Tip**
>
> Write the list of special inputs before you code: empty text, only spaces, only a sign, letters after the digits.

> **Key idea**
>
> One pass, one result, and a clear order of the rules.

### Questions

1. Roman to Integer (Basic)

Convert a Roman numeral to a number. `I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000`.

```text
"XLII" -> 42      "MCMXCIV" -> 1994
```

<a id="26-string-conversions-q1-subtract-before-a-larger-symbol"></a>

#### 1. Subtract before a larger symbol **T(N), S(1)**

Normally symbols fall from left to right and you add them. If a smaller symbol stands before a larger one, as in `IV`, it is subtracted. So compare each symbol with the next one.

```javascript
// Approach: Subtract before a larger symbol
function romanToInt(s) {
    const value = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    let total = 0;
    for (let i = 0; i < s.length; i++) {
        const now = value[s[i]], next = value[s[i + 1]] ?? 0;
        total += now < next ? -now : now;
    }
    return total;
}

console.log(romanToInt("XLII"));  // 42
console.log(romanToInt("MCMXCIV"));  // 1994

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - a fixed table
```

```python
# Approach: Subtract before a larger symbol
def roman_to_int(s):
    value = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}
    total = 0
    for i in range(len(s)):
        now = value[s[i]]
        next_value = value[s[i + 1]] if i + 1 < len(s) else 0
        total += -now if now < next_value else now
    return total

print(roman_to_int("XLII"))  # 42
print(roman_to_int("MCMXCIV"))  # 1994

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - a fixed table
```

> **Interactive animation:** `code 26-q1`

2. String to Integer (atoi) (Core)

Read a whole number from the start of a text. Skip spaces, read one optional sign, then digits until something else appears. Results outside the 32-bit range are cut to the nearest limit. Return `0` if there is no number.

```text
"  -042abc" -> -42      "words 987" -> 0      "91283472332" -> 2147483647
```

<a id="26-string-conversions-q2-follow-the-rules-in-order"></a>

#### 1. Follow the rules in order **T(N), S(1)**

Use one index that only moves forward. Every rule reads its part and hands the index to the next one. Check the limit inside the loop, so that very long inputs stop early.

```javascript
// Approach: Follow the rules in order
function atoi(s) {
    const MAX = 2 ** 31 - 1, MIN = -(2 ** 31);
    let i = 0;
    while (s[i] === " ") i++;
    let sign = 1;
    if (s[i] === "+" || s[i] === "-") {
        if (s[i] === "-") sign = -1;
        i++;
    }
    let value = 0;
    while (i < s.length && s[i] >= "0" && s[i] <= "9") {
        value = value * 10 + Number(s[i]);
        if (sign * value > MAX) return MAX;
        if (sign * value < MIN) return MIN;
        i++;
    }
    return value === 0 ? 0 : sign * value;
}

console.log(atoi("  -042abc"));  // -42
console.log(atoi("words 987"));  // 0
console.log(atoi("91283472332"));  // 2147483647

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - a few numbers
```

```python
# Approach: Follow the rules in order
def atoi(s):
    MAX, MIN = 2 ** 31 - 1, -2 ** 31
    i, n = 0, len(s)
    while i < n and s[i] == " ":
        i += 1
    sign = 1
    if i < n and s[i] in "+-":
        if s[i] == "-":
            sign = -1
        i += 1
    value = 0
    while i < n and "0" <= s[i] <= "9":
        value = value * 10 + int(s[i])
        if sign * value > MAX:
            return MAX
        if sign * value < MIN:
            return MIN
        i += 1
    return sign * value

print(atoi("  -042abc"))  # -42
print(atoi("words 987"))  # 0
print(atoi("91283472332"))  # 2147483647

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - a few numbers
```

> **Warning**
>
> In Python, `isdigit()` also accepts characters such as `²`. Comparing with `"0"` and `"9"` is safer here.

> **Interactive animation:** `code 26-q2`

---

<a id="27-substring-problems"></a>

## 27. Substring Problems

### Theory

A string of length `n` has `n(n + 1) / 2` substrings. The work is to avoid looking at each of them letter by letter.

1. **Fix the start, extend the end.** Then you can update counters instead of counting again.
2. **Grow from the middle.** Every palindrome has a centre, and there are only `2n - 1` centres.
3. **Prefix states.** If you know the state before `i` and after `j`, you know what happened between them. For odd and even counts the state is a bit mask.

> **Analogy** 🔤
>
> **Picture it — light switches**
>
> For each letter there is a switch that turns over whenever the letter appears. If all switches are the same at two moments, every letter appeared an even number of times in between.

```javascript
function parityMasks(s) {
    const masks = [0];
    let mask = 0;
    for (const ch of s) {
        mask ^= 1 << (ch.charCodeAt(0) - 97);
        masks.push(mask);
    }
    return masks;
}

console.log(parityMasks("abab"));  // [ 0, 1, 3, 2, 0 ]
```

```python
def parity_masks(s):
    masks = [0]
    mask = 0
    for ch in s:
        mask ^= 1 << (ord(ch) - 97)
        masks.append(mask)
    return masks

print(parity_masks("abab"))  # [0, 1, 3, 2, 0]
```

> **Interactive animation:** `code 27-c1`

> **Tip**
>
> If a question speaks about odd or even counts, think of a bit mask. If it speaks about sums, think of prefix sums. Both work with the same map.

> **Warning**
>
> Cutting out a substring costs `O(length)`. Doing it inside two loops gives `O(N^3)`.

> **Key idea**
>
> Extend from a start, grow from a centre, or compare prefix states.

### Questions

1. Count Number of Substrings (Pro)

`s` has only letters from `a` to `j`. A substring is valid if **at most one** letter appears an odd number of times in it. Return the number of valid substrings.

```text
"aba" -> 4   (a, b, a, aba)      "aabb" -> 9
```

<a id="27-substring-problems-q1-extend-from-every-start"></a>

#### 1. Extend from every start **T(N^2), S(1)**

Keep one bit per letter: `1` means an odd count so far. A new letter turns its bit over. The substring is valid if at most one bit is set, and `mask & (mask - 1)` is `0` exactly in that case, because it removes the lowest set bit.

```javascript
// Approach: Extend from every start
function countValid(s) {
    let count = 0;
    for (let i = 0; i < s.length; i++) {
        let mask = 0;
        for (let j = i; j < s.length; j++) {
            mask ^= 1 << (s.charCodeAt(j) - 97);
            if ((mask & (mask - 1)) === 0) count++;
        }
    }
    return count;
}

console.log(countValid("aba"));  // 4
console.log(countValid("aabb"));  // 9

// Time Complexity: O(N^2) - every start with every end
// Space Complexity: O(1) - one mask
```

```python
# Approach: Extend from every start
def count_valid(s):
    count = 0
    for i in range(len(s)):
        mask = 0
        for j in range(i, len(s)):
            mask ^= 1 << (ord(s[j]) - 97)
            if mask & (mask - 1) == 0:
                count += 1
    return count

print(count_valid("aba"))  # 4
print(count_valid("aabb"))  # 9

# Time Complexity: O(N^2) - every start with every end
# Space Complexity: O(1) - one mask
```

<a id="27-substring-problems-q1-prefix-masks-in-a-map"></a>

#### 2. Prefix masks in a map **T(10 * N), S(2^10)**

The mask of a substring is `prefix[j] ^ prefix[i]`. It is valid if the two prefix masks are equal (all counts even) or differ in exactly one bit (one odd letter). So for each position, add how often the same mask and its ten one-bit neighbours appeared before.

```javascript
// Approach: Prefix masks in a map
function countValid(s) {
    const seen = new Map([[0, 1]]);
    let mask = 0, count = 0;
    for (const ch of s) {
        mask ^= 1 << (ch.charCodeAt(0) - 97);
        count += seen.get(mask) ?? 0;
        for (let bit = 0; bit < 10; bit++) count += seen.get(mask ^ (1 << bit)) ?? 0;
        seen.set(mask, (seen.get(mask) ?? 0) + 1);
    }
    return count;
}

console.log(countValid("aba"));  // 4
console.log(countValid("aabb"));  // 9

// Time Complexity: O(10 * N) - eleven lookups per letter
// Space Complexity: O(2^10) - at most 1024 different masks
```

```python
# Approach: Prefix masks in a map
def count_valid(s):
    seen = {0: 1}
    mask = count = 0
    for ch in s:
        mask ^= 1 << (ord(ch) - 97)
        count += seen.get(mask, 0)
        for bit in range(10):
            count += seen.get(mask ^ (1 << bit), 0)
        seen[mask] = seen.get(mask, 0) + 1
    return count

print(count_valid("aba"))  # 4
print(count_valid("aabb"))  # 9

# Time Complexity: O(10 * N) - eleven lookups per letter
# Space Complexity: O(2^10) - at most 1024 different masks
```

> **Interactive animation:** `code 27-q1`

2. Longest Palindromic Substring (Core)

Return the longest contiguous part of `s` that is a palindrome. If several have the same length, return the first.

```text
"babad" -> "bab"      "cbbd" -> "bb"
```

<a id="27-substring-problems-q2-grow-from-every-centre"></a>

#### 1. Grow from every centre **T(N^2), S(1)**

A palindrome mirrors around its centre. The centre is a letter (odd length) or a gap between two letters (even length). From each centre, grow outwards while both sides are equal.

```javascript
// Approach: Grow from every centre
function longestPalindrome(s) {
    let start = 0, length = 0;
    const grow = (left, right) => {
        while (left >= 0 && right < s.length && s[left] === s[right]) {
            left--;
            right++;
        }
        if (right - left - 1 > length) {
            length = right - left - 1;
            start = left + 1;
        }
    };
    for (let i = 0; i < s.length; i++) {
        grow(i, i);
        grow(i, i + 1);
    }
    return s.slice(start, start + length);
}

console.log(longestPalindrome("babad"));  // bab
console.log(longestPalindrome("cbbd"));  // bb

// Time Complexity: O(N^2) - 2n - 1 centres, each grows at most n steps
// Space Complexity: O(1) - only positions
```

```python
# Approach: Grow from every centre
def longest_palindrome(s):
    start = length = 0

    def grow(left, right):
        nonlocal start, length
        while left >= 0 and right < len(s) and s[left] == s[right]:
            left -= 1
            right += 1
        if right - left - 1 > length:
            length = right - left - 1
            start = left + 1

    for i in range(len(s)):
        grow(i, i)
        grow(i, i + 1)
    return s[start:start + length]

print(longest_palindrome("babad"))  # bab
print(longest_palindrome("cbbd"))  # bb

# Time Complexity: O(N^2) - 2n - 1 centres, each grows at most n steps
# Space Complexity: O(1) - only positions
```

> **Interview**
>
> Manacher's algorithm finds it in `O(N)`. Name it, but offer the centre method: it is what interviewers expect to see written.

> **Interactive animation:** `code 27-q2`

3. Sum of Beauty of All Substrings (Core)

The beauty of a string is the highest letter count minus the lowest letter count of the letters that appear. Return the sum over all substrings.

```text
"aabcb" -> 5
```

<a id="27-substring-problems-q3-extend-and-update-the-counts"></a>

#### 1. Extend and update the counts **T(26 * N^2), S(1)**

Fix the start and extend the end. Only one counter changes per step, so you never count a substring again. The scan for the highest and the lowest count has a fixed length of 26.

```javascript
// Approach: Extend and update the counts
function beautySum(s) {
    let total = 0;
    for (let i = 0; i < s.length; i++) {
        const count = new Map();
        for (let j = i; j < s.length; j++) {
            count.set(s[j], (count.get(s[j]) ?? 0) + 1);
            const counts = [...count.values()];
            total += Math.max(...counts) - Math.min(...counts);
        }
    }
    return total;
}

console.log(beautySum("aabcb"));  // 5
console.log(beautySum("aabcbaa"));  // 17

// Time Complexity: O(26 * N^2) - a scan over 26 counters for every substring
// Space Complexity: O(1) - 26 counters
```

```python
# Approach: Extend and update the counts
def beauty_sum(s):
    total = 0
    for i in range(len(s)):
        count = {}
        for j in range(i, len(s)):
            count[s[j]] = count.get(s[j], 0) + 1
            total += max(count.values()) - min(count.values())
    return total

print(beauty_sum("aabcb"))  # 5
print(beauty_sum("aabcbaa"))  # 17

# Time Complexity: O(26 * N^2) - a scan over 26 counters for every substring
# Space Complexity: O(1) - 26 counters
```

> **Interactive animation:** `code 27-q3`

<a id="unit-7"></a>

## Unit 7 — Recursion

Solve a problem with a smaller copy of itself, then explore every choice and undo it.

---

<a id="28-implementation-problems"></a>

## 28. Implementation Problems

### Theory

Recursion practice before the big patterns: halve the work, build strings step by step, and use the call stack as storage.

1. **Halve instead of reduce by one.** `x^n` needs only `log n` steps, because `x^n = (x^2)^(n/2)`.
2. **Build and undo.** Add a character, recurse, remove it again. This is backtracking in its smallest form.
3. **Prune early.** Do not start a branch that can never become valid.
4. **The call stack stores values.** Local variables of waiting calls are free memory that you may use.

```text
generate parentheses, n = 2

            ""
            (
         ((     ()
        (()     ()(
        (())    ()()
```

> **Analogy** 🪆
>
> **Picture it — folding paper**
>
> To get 1024 layers you do not add sheets one by one. You fold ten times, and each fold doubles the layers. Fast power is the same: square instead of multiplying.

```javascript
function buildAndUndo(options, length) {
    const out = [], path = [];
    const go = () => {
        if (path.length === length) { out.push(path.join("")); return; }
        for (const x of options) {
            path.push(x);
            go();
            path.pop();
        }
    };
    go();
    return out;
}

console.log(buildAndUndo(["a", "b"], 2));  // [ 'aa', 'ab', 'ba', 'bb' ]
```

```python
def build_and_undo(options, length):
    out, path = [], []

    def go():
        if len(path) == length:
            out.append("".join(path))
            return
        for x in options:
            path.append(x)
            go()
            path.pop()

    go()
    return out

print(build_and_undo(["a", "b"], 2))  # ['aa', 'ab', 'ba', 'bb']
```

> **Interactive animation:** `code 28-c1`

> **Tip**
>
> Draw the call tree for the smallest interesting input. The number of its leaves is usually the time complexity.

> **Warning**
>
> Every `push` before a recursive call needs a `pop` after it. A forgotten `pop` gives answers that are too long.

> **Key idea**
>
> Choose, explore, undo. And cut a branch as soon as it cannot win.

### Questions

1. Pow(x,n) (Core)

Return `x` to the power of `n`. `n` may be negative.

```text
x = 2, n = 10 -> 1024      x = 2, n = -2 -> 0.25
```

<a id="28-implementation-problems-q1-multiply-n-times"></a>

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

<a id="28-implementation-problems-q1-square-and-halve"></a>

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

2. Generate Parentheses (Core)

Return all balanced strings with `n` pairs of brackets.

```text
n = 3 -> ((())), (()()), (())(), ()(()), ()()()
```

<a id="28-implementation-problems-q2-add-only-what-is-allowed"></a>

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

3. Power Set (Core)

Return all subsets of `nums`. All items are different.

```text
[1, 2, 3] -> [], [3], [2], [2,3], [1], [1,3], [1,2], [1,2,3]
```

<a id="28-implementation-problems-q3-skip-or-take"></a>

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

4. Count Good Numbers (Core)

A digit string of length `n` is good if the digits at even indexes are even (`0 2 4 6 8`) and the digits at odd indexes are prime (`2 3 5 7`). Return the number of good strings modulo `10^9 + 7`.

```text
n = 1 -> 5      n = 4 -> 400   (5 * 4 * 5 * 4)
```

<a id="28-implementation-problems-q4-count-choices-with-fast-power"></a>

#### 1. Count choices with fast power **T(log N), S(log N)**

Every even index has 5 choices, every odd index has 4. The choices are independent, so the answer is `5^(even places) * 4^(odd places)`. `n` can be huge, so use the fast power with a remainder after every multiplication. In JavaScript the products need `BigInt`.

```javascript
// Approach: Count choices with fast power
function countGood(n) {
    const MOD = 1000000007n;
    const power = (x, k) => {
        if (k === 0) return 1n;
        const half = power((x * x) % MOD, Math.floor(k / 2));
        return k % 2 === 0 ? half : (half * x) % MOD;
    };
    const even = Math.ceil(n / 2), odd = Math.floor(n / 2);
    return Number((power(5n, even) * power(4n, odd)) % MOD);
}

console.log(countGood(4));  // 400
console.log(countGood(1));  // 5
console.log(countGood(50));  // 564908303

// Time Complexity: O(log N) - two fast powers
// Space Complexity: O(log N) - the call depth
```

```python
# Approach: Count choices with fast power
def count_good(n):
    MOD = 1000000007

    def power(x, k):
        if k == 0:
            return 1
        half = power(x * x % MOD, k // 2)
        return half if k % 2 == 0 else half * x % MOD

    even, odd = (n + 1) // 2, n // 2
    return power(5, even) * power(4, odd) % MOD

print(count_good(4))  # 400
print(count_good(1))  # 5
print(count_good(50))  # 564908303

# Time Complexity: O(log N) - two fast powers
# Space Complexity: O(log N) - the call depth
```

> **Interactive animation:** `code 28-q4`

5. Reverse a Stack (Core)

Reverse a stack using only `push`, `pop` and recursion. No other data structure is allowed.

```text
bottom [1, 2, 3, 4] top -> bottom [4, 3, 2, 1] top
```

<a id="28-implementation-problems-q5-take-out-reverse-insert-at-the-bottom"></a>

#### 1. Take out, reverse, insert at the bottom **T(N^2), S(N)**

1. Remove the top item and let recursion reverse the rest.
2. Put the removed item **at the bottom**. For that, a second recursion takes everything out, places the item in the empty stack, and puts the others back.

The waiting calls keep the removed items. That is the hidden storage.

```javascript
// Approach: Take out, reverse, insert at the bottom
function insertAtBottom(stack, item) {
    if (stack.length === 0) { stack.push(item); return; }
    const top = stack.pop();
    insertAtBottom(stack, item);
    stack.push(top);
}

function reverseStack(stack) {
    if (stack.length === 0) return stack;
    const top = stack.pop();
    reverseStack(stack);
    insertAtBottom(stack, top);
    return stack;
}

console.log(reverseStack([1, 2, 3, 4]));  // [ 4, 3, 2, 1 ]

// Time Complexity: O(N^2) - every insertion walks through the stack
// Space Complexity: O(N) - the call depth
```

```python
# Approach: Take out, reverse, insert at the bottom
def insert_at_bottom(stack, item):
    if not stack:
        stack.append(item)
        return
    top = stack.pop()
    insert_at_bottom(stack, item)
    stack.append(top)

def reverse_stack(stack):
    if not stack:
        return stack
    top = stack.pop()
    reverse_stack(stack)
    insert_at_bottom(stack, top)
    return stack

print(reverse_stack([1, 2, 3, 4]))  # [4, 3, 2, 1]

# Time Complexity: O(N^2) - every insertion walks through the stack
# Space Complexity: O(N) - the call depth
```

> **Interactive animation:** `code 28-q5`

---

<a id="29-subsequence-pattern-problems"></a>

## 29. Subsequence Pattern Problems

### Theory

A subsequence keeps the order of the items but may leave some out. There are `2^n` of them, and one small recursion creates them all.

<a id="29-subsequence-pattern-problems-learn-all-patterns-of-subsequences-theory"></a>

#### Learn All Patterns of Subsequences (Theory)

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

> **Analogy** 🪆
>
> **Picture it — packing a bag**
>
> You go through your things one by one. For each you decide: in or out. When the last thing is decided, the bag is one possible subset. Going back means changing the latest decision first.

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

> **Tip**
>
> If the recursion has only the parameters "index" and "remaining sum", the same pairs return again and again. Storing them turns it into dynamic programming.

> **Warning**
>
> Stop early with `sum > target` only if all numbers are positive. A later negative number could bring the sum back.

> **Key idea**
>
> All: collect. One: return true. Count: add both branches.

### Questions

1. Check if there exists a subsequence with sum K (Core)

Return `true` if some subsequence of `nums` has the sum `k`. All numbers are positive.

```text
[4, 3, 9, 2], k = 11 -> true   (9 + 2)
```

<a id="29-subsequence-pattern-problems-q1-take-or-skip-stop-at-the-first-hit"></a>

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

2. Count all subsequences with sum K (Core)

Return how many subsequences of `nums` have the sum `k`. All numbers are positive.

```text
[4, 9, 2, 5, 1], k = 10 -> 2   (4 + 5 + 1 and 9 + 1)
```

<a id="29-subsequence-pattern-problems-q2-add-both-branches"></a>

#### 1. Add both branches **T(2^N), S(N)**

Now every branch must be visited. A leaf returns `1` or `0`, and every call returns the sum of its two branches. Decide only at the leaf: stopping at `k = 0` would miss other subsequences if zeros were allowed.

```javascript
// Approach: Add both branches
function countSum(nums, k, i = 0) {
    if (k < 0) return 0;
    if (i === nums.length) return k === 0 ? 1 : 0;
    return countSum(nums, k - nums[i], i + 1) + countSum(nums, k, i + 1);
}

console.log(countSum([4, 9, 2, 5, 1], 10));  // 2
console.log(countSum([1, 1, 1], 2));  // 3

// Time Complexity: O(2^N) - two choices per item
// Space Complexity: O(N) - the call depth
```

```python
# Approach: Add both branches
def count_sum(nums, k, i=0):
    if k < 0:
        return 0
    if i == len(nums):
        return 1 if k == 0 else 0
    return count_sum(nums, k - nums[i], i + 1) + count_sum(nums, k, i + 1)

print(count_sum([4, 9, 2, 5, 1], 10))  # 2
print(count_sum([1, 1, 1], 2))  # 3

# Time Complexity: O(2^N) - two choices per item
# Space Complexity: O(N) - the call depth
```

> **Interactive animation:** `code 29-q2`

3. Generate Binary Strings Without Consecutive 1s (Core)

Return all binary strings of length `n` in which no two ones stand next to each other.

```text
n = 3 -> 000, 001, 010, 100, 101
```

<a id="29-subsequence-pattern-problems-q3-look-at-the-last-character"></a>

#### 1. Look at the last character **T(F(N) * N), S(N)**

A `0` is always allowed. A `1` is allowed only if the last character is not a `1`. So no invalid string is ever built.

```javascript
// Approach: Look at the last character
function binaryStrings(n) {
    const out = [];
    const go = (text) => {
        if (text.length === n) { out.push(text); return; }
        go(text + "0");
        if (!text.endsWith("1")) go(text + "1");
    };
    go("");
    return out;
}

console.log(binaryStrings(3));  // [ '000', '001', '010', '100', '101' ]

// Time Complexity: O(F(N) * N) - the number of answers is a Fibonacci number
// Space Complexity: O(N) - the call depth
```

```python
# Approach: Look at the last character
def binary_strings(n):
    out = []

    def go(text):
        if len(text) == n:
            out.append(text)
            return
        go(text + "0")
        if not text.endswith("1"):
            go(text + "1")

    go("")
    return out

print(binary_strings(3))  # ['000', '001', '010', '100', '101']

# Time Complexity: O(F(N) * N) - the number of answers is a Fibonacci number
# Space Complexity: O(N) - the call depth
```

> **Interactive animation:** `code 29-q3`

---

<a id="30-recursion-faqs-medium"></a>

## 30. Recursion: FAQs (Medium)

### Theory

Five questions with one template. What differs: may an item be used again, and how are duplicates avoided?

1. **Use again**: recurse with the **same** index `i`.
2. **Use once**: recurse with `i + 1`.
3. **Duplicates in the input**: sort, and skip an item if it equals the one before it **on the same level**.
4. **Fixed size**: stop when the path has `k` items.

```text
[1, 2, 2]: which 2 may start a branch?

level loop:   1        2        2
                       take     skip, same value on the same level
```

> **Analogy** 🪆
>
> **Picture it — a menu with the same dish twice**
>
> If the menu lists "soup" two times, you should not count two different dinners that both start with soup. But a dinner with two soups is fine. So skip equal items next to each other as a **start**, not inside the dinner.

```javascript
function firstChoices(sorted) {
    const starts = [];
    for (let i = 0; i < sorted.length; i++) {
        if (i > 0 && sorted[i] === sorted[i - 1]) continue;
        starts.push(sorted[i]);
    }
    return starts;
}

console.log(firstChoices([1, 1, 2, 5, 5]));  // [ 1, 2, 5 ]
```

```python
def first_choices(ordered):
    starts = []
    for i in range(len(ordered)):
        if i > 0 and ordered[i] == ordered[i - 1]:
            continue
        starts.append(ordered[i])
    return starts

print(first_choices([1, 1, 2, 5, 5]))  # [1, 2, 5]
```

> **Interactive animation:** `code 30-c1`

> **Tip**
>
> After sorting, you can leave the loop with `break` as soon as an item is larger than the remaining sum. All later items are larger too.

> **Warning**
>
> The condition is `i > start`, not `i > 0`. With `i > 0` you forbid taking the second copy on a deeper level.

> **Key idea**
>
> Same index: reuse. Next index: once. Sort and skip equals on one level: no duplicates.

### Questions

1. Combination Sum (Core)

All candidates are different and positive. Return all combinations with the sum `target`. A candidate may be used any number of times.

```text
[2, 3, 6, 7], target 7 -> [2, 2, 3], [7]
```

<a id="30-recursion-faqs-medium-q1-take-again-or-move-on"></a>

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

2. Combination Sum II (Core)

The candidates may contain duplicates, and each one may be used once. Return all **different** combinations with the sum `target`.

```text
[2, 5, 2, 1, 2], target 5 -> [1, 2, 2], [5]
```

<a id="30-recursion-faqs-medium-q2-choose-the-next-item-in-a-loop"></a>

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

3. Subsets I (Core)

Return the **sums** of all subsets of `nums`, in any order. Here they are sorted.

```text
[2, 3] -> [0, 2, 3, 5]      [5, 2, 1] -> [0, 1, 2, 3, 5, 6, 7, 8]
```

<a id="30-recursion-faqs-medium-q3-take-or-skip-carry-only-the-sum"></a>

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

4. Subsets II (Core)

`nums` may contain duplicates. Return all **different** subsets.

```text
[1, 2, 2] -> [], [1], [1, 2], [1, 2, 2], [2], [2, 2]
```

<a id="30-recursion-faqs-medium-q4-every-node-is-an-answer"></a>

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

5. Combination Sum III (Pro)

Use `k` different digits from `1` to `9` with the sum `n`. Return all combinations.

```text
k = 3, n = 9 -> [1, 2, 6], [1, 3, 5], [2, 3, 4]
```

<a id="30-recursion-faqs-medium-q5-loop-over-the-next-digit"></a>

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

---

<a id="31-recursion-hard"></a>

## 31. Recursion: Hard

### Theory

One problem that shows a new shape of the call tree: the number of choices is different on every level.

1. **Level** = position in the input, here the pressed key.
2. **Choices** = the letters of that key, 3 or 4 of them.
3. **Leaf** = one finished word.

> **Analogy** 🪆
>
> **Picture it — a combination lock**
>
> Each ring has its own letters. You turn the last ring through all its letters, then the ring before it moves one step, and the last ring starts again.

```javascript
function countWords(digits) {
    const letters = { 2: 3, 3: 3, 4: 3, 5: 3, 6: 3, 7: 4, 8: 3, 9: 4 };
    let total = 1;
    for (const d of digits) total *= letters[d];
    return total;
}

console.log(countWords("279"));  // 48
```

```python
def count_words(digits):
    letters = {"2": 3, "3": 3, "4": 3, "5": 3, "6": 3, "7": 4, "8": 3, "9": 4}
    total = 1
    for d in digits:
        total *= letters[d]
    return total

print(count_words("279"))  # 48
```

> **Interactive animation:** `code 31-c1`

> **Tip**
>
> Multiply the number of choices per level first. If the result is small, simple backtracking is the expected solution.

> **Key idea**
>
> One level per key, one branch per letter.

### Questions

1. Letter Combinations of a Phone Number (Pro)

Each digit from `2` to `9` stands for letters, as on an old phone. Return all words that the digits can mean. For an empty input return an empty list.

```text
"23" -> ad, ae, af, bd, be, bf, cd, ce, cf
```

<a id="31-recursion-hard-q1-one-level-per-digit"></a>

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

---

<a id="32-recursion-faqs-hard"></a>

## 32. Recursion: FAQs (Hard)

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

> **Analogy** 🪆
>
> **Picture it — a maze with chalk**
>
> You mark the squares you walk on. At a dead end you go back, and you wipe off the mark, because another route may need that square.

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

1. Palindrome partitioning (Pro)

Cut `s` into parts so that every part is a palindrome. Return all ways to do that.

```text
"aab" -> ["a","a","b"], ["aa","b"]
```

<a id="32-recursion-faqs-hard-q1-choose-the-next-cut"></a>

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

2. Word Search (Pro)

Return `true` if `word` can be built from neighbouring cells (up, down, left, right). A cell may be used once.

```text
A B C E
S F C S     "SEE" -> true      "ABCB" -> false
A D E E
```

<a id="32-recursion-faqs-hard-q2-walk-with-marks"></a>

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

3. N Queen (Pro)

Place `n` queens on an `n` by `n` board so that no two share a row, a column or a diagonal. Return all boards.

```text
n = 4 -> 2 boards     .Q..  ..Q.
                      ...Q  Q...
                      Q...  ...Q
                      ..Q.  .Q..
```

<a id="32-recursion-faqs-hard-q3-one-queen-per-row-sets-for-the-rest"></a>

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

4. Rat in a Maze (Pro)

A rat starts in the top left corner and wants to reach the bottom right corner of an `n` by `n` grid. It may walk on cells with `1`, and visit each cell once. Return all paths as strings of `D`, `L`, `R`, `U`, in alphabetical order.

```text
1 0 0 0
1 1 0 1     -> DDRDRR, DRDDRR
1 1 0 0
0 1 1 1
```

<a id="32-recursion-faqs-hard-q4-try-the-directions-in-order"></a>

#### 1. Try the directions in order **T(4^(N * N)), S(N * N)**

Try the moves in the order `D L R U`, and the answers come out sorted. Set a visited cell to `0`, so that it acts like a wall, and set it back to `1` when you return.

```javascript
// Approach: Try the directions in order
function ratPaths(maze) {
    const n = maze.length, out = [];
    const moves = [["D", 1, 0], ["L", 0, -1], ["R", 0, 1], ["U", -1, 0]];
    const go = (r, c, path) => {
        if (r < 0 || c < 0 || r === n || c === n || maze[r][c] === 0) return;
        if (r === n - 1 && c === n - 1) { out.push(path); return; }
        maze[r][c] = 0;
        for (const [name, dr, dc] of moves) go(r + dr, c + dc, path + name);
        maze[r][c] = 1;
    };
    go(0, 0, "");
    return out;
}

console.log(ratPaths([[1, 0, 0, 0], [1, 1, 0, 1], [1, 1, 0, 0], [0, 1, 1, 1]]));  // [ 'DDRDRR', 'DRDDRR' ]
console.log(ratPaths([[1, 0], [0, 1]]));  // []

// Time Complexity: O(4^(N * N)) - upper limit; walls and marks cut most of it
// Space Complexity: O(N * N) - the call depth
```

```python
# Approach: Try the directions in order
def rat_paths(maze):
    n, out = len(maze), []
    moves = [("D", 1, 0), ("L", 0, -1), ("R", 0, 1), ("U", -1, 0)]

    def go(r, c, path):
        if r < 0 or c < 0 or r == n or c == n or maze[r][c] == 0:
            return
        if r == n - 1 and c == n - 1:
            out.append(path)
            return
        maze[r][c] = 0
        for name, dr, dc in moves:
            go(r + dr, c + dc, path + name)
        maze[r][c] = 1

    go(0, 0, "")
    return out

print(rat_paths([[1, 0, 0, 0], [1, 1, 0, 1], [1, 1, 0, 0], [0, 1, 1, 1]]))  # ['DDRDRR', 'DRDDRR']
print(rat_paths([[1, 0], [0, 1]]))  # []

# Time Complexity: O(4^(N * N)) - upper limit; walls and marks cut most of it
# Space Complexity: O(N * N) - the call depth
```

> **Interactive animation:** `code 32-q4`

5. M Coloring Problem (Pro)

Colour the nodes of a graph with at most `m` colours so that no edge connects two nodes of the same colour. Return whether it is possible.

```text
triangle 0-1, 1-2, 2-0 plus 2-3:   m = 3 -> true      m = 2 -> false
```

<a id="32-recursion-faqs-hard-q5-colour-node-by-node"></a>

#### 1. Colour node by node **T(M^N), S(N)**

Go through the nodes in order. For each one try all colours that no neighbour has yet. If no colour works, the mistake was made earlier: go back and change the last node.

```javascript
// Approach: Colour node by node
function canColor(n, edges, m) {
    const graph = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) { graph[a].push(b); graph[b].push(a); }
    const color = Array(n).fill(0);
    const go = (node) => {
        if (node === n) return true;
        for (let c = 1; c <= m; c++) {
            if (graph[node].some((v) => color[v] === c)) continue;
            color[node] = c;
            if (go(node + 1)) return true;
            color[node] = 0;
        }
        return false;
    };
    return go(0);
}

console.log(canColor(4, [[0, 1], [1, 2], [2, 0], [2, 3]], 3));  // true
console.log(canColor(4, [[0, 1], [1, 2], [2, 0], [2, 3]], 2));  // false

// Time Complexity: O(M^N) - m choices for each node
// Space Complexity: O(N) - the colours and the call depth
```

```python
# Approach: Colour node by node
def can_color(n, edges, m):
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    color = [0] * n

    def go(node):
        if node == n:
            return True
        for c in range(1, m + 1):
            if any(color[v] == c for v in graph[node]):
                continue
            color[node] = c
            if go(node + 1):
                return True
            color[node] = 0
        return False

    return go(0)

print(can_color(4, [[0, 1], [1, 2], [2, 0], [2, 3]], 3))  # True
print(can_color(4, [[0, 1], [1, 2], [2, 0], [2, 3]], 2))  # False

# Time Complexity: O(M^N) - m choices for each node
# Space Complexity: O(N) - the colours and the call depth
```

> **Interactive animation:** `code 32-q5`

6. Sudoku Solver (Pro)

Fill the empty cells (`.`) of a 9 by 9 Sudoku. Each digit appears once in every row, column and 3 by 3 box. There is exactly one solution.

```text
box number of a cell = 3 * floor(r / 3) + floor(c / 3)
```

<a id="32-recursion-faqs-hard-q6-try-digits-stop-at-the-first-solution"></a>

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

7. Expression Add Operators (Pro)

`num` contains only digits. Insert `+`, `-` or `*` between them so that the value is `target`. Return all expressions. Numbers have no leading zeros.

```text
"123", target 6 -> 1+2+3, 1*2*3
```

<a id="32-recursion-faqs-hard-q7-remember-the-last-term"></a>

#### 1. Remember the last term **T(4^N * N), S(N)**

Take the next number (one or more digits) and add it with each operator. The difficulty is `*`, because it binds stronger than `+`. Keep the **last term** separately. For `*`, take it out of the value and put it back multiplied: `value - last + last * x`.

```javascript
// Approach: Remember the last term
function addOperators(num, target) {
    const out = [];
    const go = (i, text, value, last) => {
        if (i === num.length) {
            if (value === target) out.push(text);
            return;
        }
        for (let j = i + 1; j <= num.length; j++) {
            if (j > i + 1 && num[i] === "0") break;
            const part = num.slice(i, j), x = Number(part);
            if (i === 0) {
                go(j, part, x, x);
            } else {
                go(j, `${text}+${part}`, value + x, x);
                go(j, `${text}-${part}`, value - x, -x);
                go(j, `${text}*${part}`, value - last + last * x, last * x);
            }
        }
    };
    go(0, "", 0, 0);
    return out;
}

console.log(addOperators("123", 6));  // [ '1+2+3', '1*2*3' ]
console.log(addOperators("105", 5));  // [ '1*0+5', '10-5' ]

// Time Complexity: O(4^N * N) - at each gap: one of three operators or no operator
// Space Complexity: O(N) - the call depth
```

```python
# Approach: Remember the last term
def add_operators(num, target):
    out = []

    def go(i, text, value, last):
        if i == len(num):
            if value == target:
                out.append(text)
            return
        for j in range(i + 1, len(num) + 1):
            if j > i + 1 and num[i] == "0":
                break
            part = num[i:j]
            x = int(part)
            if i == 0:
                go(j, part, x, x)
            else:
                go(j, f"{text}+{part}", value + x, x)
                go(j, f"{text}-{part}", value - x, -x)
                go(j, f"{text}*{part}", value - last + last * x, last * x)

    go(0, "", 0, 0)
    return out

print(add_operators("123", 6))  # ['1+2+3', '1*2*3']
print(add_operators("105", 5))  # ['1*0+5', '10-5']

# Time Complexity: O(4^N * N) - at each gap: one of three operators or no operator
# Space Complexity: O(N) - the call depth
```

> **Interactive animation:** `code 32-q7`

<a id="unit-8"></a>

## Unit 8 — Linked-List

Nodes joined by pointers. The skill is to move links in the right order.

---

<a id="33-fundamentals-single-ll"></a>

## 33. Fundamentals (Single LL)

### Theory

A linked list stores each value in its own node, and each node knows where the next one is. You lose access by index, but you gain cheap insertion and deletion.

- **Insert at head** `O(1)` <!-- great -->
- **Delete after a node** `O(1)` <!-- great -->
- **Search** `O(N)` <!-- ok -->
- **Access by index** `O(N)` <!-- bad -->

<a id="33-fundamentals-single-ll-introduction-to-singly-linkedlist"></a>

#### Introduction to Singly LinkedList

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

<a id="33-fundamentals-single-ll-deletion-in-linked-list"></a>

#### Deletion in Linked List

To delete a node, let the node **before** it point to the node **after** it. So you always need the previous node.

1. Head: return `head.next`.
2. Anywhere else: walk to the node before it, then `prev.next = prev.next.next`.
3. Check the special cases first: empty list, one node, position outside the list.

```text
[4]--->[7]--->[1]        delete 7:  node(4).next = node(1)
  \____________^
```

<a id="33-fundamentals-single-ll-insertion-in-linked-list"></a>

#### Insertion in Linked List

To insert, connect the **new** node first and change the old link second. In the other order the rest of the list is lost.

1. Head: `new.next = head`, and the new node becomes the head.
2. Anywhere else: walk to the node before the position, then `new.next = prev.next`, then `prev.next = new`.

```text
1. new.next = prev.next     [4]--->[7]
                              [9]---^
2. prev.next = new          [4]--->[9]--->[7]
```

> **Analogy** 🚂
>
> **Picture it — a treasure hunt**
>
> Every note tells you only where the next note is. To add a stop, write the old next place on the new note first, then change the note before it. If you change the old note first, nobody knows any more where the hunt continued.

> **Tip**
>
> A **dummy node** before the head removes the special case for the head. Return `dummy.next` at the end.

> **Warning**
>
> In every loop, check `node` before you read `node.next`. Reading `next` of `null` is the most common crash in this unit.

> **Key idea**
>
> New link first, old link second. And always stop one node before the change.

### Questions

1. Traversal in Linked List (Basic)

Return all values of the list in order.

```text
4 -> 7 -> 1   gives   [4, 7, 1]
```

<a id="33-fundamentals-single-ll-q1-walk-with-one-reference"></a>

#### 1. Walk with one reference **T(N), S(1)**

Move a second variable, never the head itself. The loop ends when the variable is `null`.

```javascript
// Approach: Walk with one reference
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function traverse(head) {
    const out = [];
    let node = head;
    while (node) {
        out.push(node.val);
        node = node.next;
    }
    return out;
}

console.log(traverse(toList([4, 7, 1])));  // [ 4, 7, 1 ]
console.log(traverse(null));  // []

// Time Complexity: O(N) - every node is visited once
// Space Complexity: O(1) - one reference; the output is not counted
```

```python
# Approach: Walk with one reference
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

def traverse(head):
    out = []
    node = head
    while node:
        out.append(node.val)
        node = node.next
    return out

print(traverse(to_list([4, 7, 1])))  # [4, 7, 1]
print(traverse(None))  # []

# Time Complexity: O(N) - every node is visited once
# Space Complexity: O(1) - one reference; the output is not counted
```

> **Interactive animation:** `code 33-q1`

2. Deletion of the head of LL (Core)

Delete the first node and return the new head.

```text
4 -> 7 -> 1   gives   7 -> 1
```

<a id="33-fundamentals-single-ll-q2-move-the-head"></a>

#### 1. Move the head **T(1), S(1)**

The second node becomes the new head. The old head is no longer reachable and its memory is freed automatically.

```javascript
// Approach: Move the head
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function deleteHead(head) {
    if (!head) return null;
    return head.next;
}

console.log(toArray(deleteHead(toList([4, 7, 1]))));  // [ 7, 1 ]
console.log(toArray(deleteHead(toList([4]))));  // []

// Time Complexity: O(1) - one step
// Space Complexity: O(1) - no extra memory
```

```python
# Approach: Move the head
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

def delete_head(head):
    if not head:
        return None
    return head.next

print(to_array(delete_head(to_list([4, 7, 1]))))  # [7, 1]
print(to_array(delete_head(to_list([4]))))  # []

# Time Complexity: O(1) - one step
# Space Complexity: O(1) - no extra memory
```

> **Interactive animation:** `code 33-q2`

3. Deletion of the tail of Linked List (Core)

Delete the last node.

```text
4 -> 7 -> 1   gives   4 -> 7
```

<a id="33-fundamentals-single-ll-q3-stop-at-the-second-last-node"></a>

#### 1. Stop at the second last node **T(N), S(1)**

You can only cut the link from the node before the tail. So stop when `node.next.next` is `null`. A list with one node becomes empty.

```javascript
// Approach: Stop at the second last node
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function deleteTail(head) {
    if (!head || !head.next) return null;
    let node = head;
    while (node.next.next) node = node.next;
    node.next = null;
    return head;
}

console.log(toArray(deleteTail(toList([4, 7, 1]))));  // [ 4, 7 ]
console.log(toArray(deleteTail(toList([4]))));  // []

// Time Complexity: O(N) - walk to the end
// Space Complexity: O(1) - one reference
```

```python
# Approach: Stop at the second last node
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

def delete_tail(head):
    if not head or not head.next:
        return None
    node = head
    while node.next.next:
        node = node.next
    node.next = None
    return head

print(to_array(delete_tail(to_list([4, 7, 1]))))  # [4, 7]
print(to_array(delete_tail(to_list([4]))))  # []

# Time Complexity: O(N) - walk to the end
# Space Complexity: O(1) - one reference
```

> **Interactive animation:** `code 33-q3`

4. Deletion of the Kth element of Linked List (Core)

Delete the `k`-th node. `k` starts at 1.

```text
4 -> 7 -> 1 -> 9, k = 3   gives   4 -> 7 -> 9
```

<a id="33-fundamentals-single-ll-q4-stop-at-node-k-1"></a>

#### 1. Stop at node k - 1 **T(K), S(1)**

Handle `k = 1` as deleting the head. Otherwise walk `k - 2` steps to the node before it, and skip over the node.

```javascript
// Approach: Stop at node k - 1
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function deleteKth(head, k) {
    if (!head) return null;
    if (k === 1) return head.next;
    let node = head;
    for (let i = 1; i < k - 1 && node; i++) node = node.next;
    if (node && node.next) node.next = node.next.next;
    return head;
}

console.log(toArray(deleteKth(toList([4, 7, 1, 9]), 3)));  // [ 4, 7, 9 ]
console.log(toArray(deleteKth(toList([4, 7]), 1)));  // [ 7 ]
console.log(toArray(deleteKth(toList([4, 7]), 5)));  // [ 4, 7 ]

// Time Complexity: O(K) - walk k - 1 steps
// Space Complexity: O(1) - one reference
```

```python
# Approach: Stop at node k - 1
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

def delete_kth(head, k):
    if not head:
        return None
    if k == 1:
        return head.next
    node = head
    for _ in range(k - 2):
        if not node:
            break
        node = node.next
    if node and node.next:
        node.next = node.next.next
    return head

print(to_array(delete_kth(to_list([4, 7, 1, 9]), 3)))  # [4, 7, 9]
print(to_array(delete_kth(to_list([4, 7]), 1)))  # [7]
print(to_array(delete_kth(to_list([4, 7]), 5)))  # [4, 7]

# Time Complexity: O(K) - walk k - 1 steps
# Space Complexity: O(1) - one reference
```

> **Interactive animation:** `code 33-q4`

5. Delete the element with value X (Core)

Delete the first node with the value `x`. If there is none, change nothing.

```text
4 -> 7 -> 1, x = 7   gives   4 -> 1
```

<a id="33-fundamentals-single-ll-q5-dummy-node-before-the-head"></a>

#### 1. Dummy node before the head **T(N), S(1)**

With a dummy in front, the head is a node like all others: it also has a node before it. Look at `prev.next`, and cut it out when it has the value.

```javascript
// Approach: Dummy node before the head
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function deleteValue(head, x) {
    const dummy = new ListNode(0, head);
    let prev = dummy;
    while (prev.next && prev.next.val !== x) prev = prev.next;
    if (prev.next) prev.next = prev.next.next;
    return dummy.next;
}

console.log(toArray(deleteValue(toList([4, 7, 1]), 7)));  // [ 4, 1 ]
console.log(toArray(deleteValue(toList([4, 7, 1]), 4)));  // [ 7, 1 ]

// Time Complexity: O(N) - at most one walk
// Space Complexity: O(1) - one dummy node
```

```python
# Approach: Dummy node before the head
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

def delete_value(head, x):
    dummy = ListNode(0, head)
    prev = dummy
    while prev.next and prev.next.val != x:
        prev = prev.next
    if prev.next:
        prev.next = prev.next.next
    return dummy.next

print(to_array(delete_value(to_list([4, 7, 1]), 7)))  # [4, 1]
print(to_array(delete_value(to_list([4, 7, 1]), 4)))  # [7, 1]

# Time Complexity: O(N) - at most one walk
# Space Complexity: O(1) - one dummy node
```

> **Interactive animation:** `code 33-q5`

6. Insertion at the head of Linked List (Core)

Insert a node with value `x` at the front.

```text
7 -> 1, x = 4   gives   4 -> 7 -> 1
```

<a id="33-fundamentals-single-ll-q6-point-to-the-old-head"></a>

#### 1. Point to the old head **T(1), S(1)**

The new node points to the old head and becomes the head. This also works for an empty list.

```javascript
// Approach: Point to the old head
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function insertHead(head, x) {
    return new ListNode(x, head);
}

console.log(toArray(insertHead(toList([7, 1]), 4)));  // [ 4, 7, 1 ]
console.log(toArray(insertHead(null, 4)));  // [ 4 ]

// Time Complexity: O(1) - one step
// Space Complexity: O(1) - one new node
```

```python
# Approach: Point to the old head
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

def insert_head(head, x):
    return ListNode(x, head)

print(to_array(insert_head(to_list([7, 1]), 4)))  # [4, 7, 1]
print(to_array(insert_head(None, 4)))  # [4]

# Time Complexity: O(1) - one step
# Space Complexity: O(1) - one new node
```

> **Interactive animation:** `code 33-q6`

7. Insertion at the tail of Linked List (Core)

Insert a node with value `x` at the end.

```text
4 -> 7, x = 1   gives   4 -> 7 -> 1
```

<a id="33-fundamentals-single-ll-q7-walk-to-the-last-node"></a>

#### 1. Walk to the last node **T(N), S(1)**

Stop at the node whose `next` is `null`, and connect the new node there. An empty list has no last node, so the new node is the whole list.

```javascript
// Approach: Walk to the last node
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function insertTail(head, x) {
    const added = new ListNode(x);
    if (!head) return added;
    let node = head;
    while (node.next) node = node.next;
    node.next = added;
    return head;
}

console.log(toArray(insertTail(toList([4, 7]), 1)));  // [ 4, 7, 1 ]
console.log(toArray(insertTail(null, 1)));  // [ 1 ]

// Time Complexity: O(N) - walk to the end
// Space Complexity: O(1) - one new node
```

```python
# Approach: Walk to the last node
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

def insert_tail(head, x):
    added = ListNode(x)
    if not head:
        return added
    node = head
    while node.next:
        node = node.next
    node.next = added
    return head

print(to_array(insert_tail(to_list([4, 7]), 1)))  # [4, 7, 1]
print(to_array(insert_tail(None, 1)))  # [1]

# Time Complexity: O(N) - walk to the end
# Space Complexity: O(1) - one new node
```

> **Tip**
>
> If you insert at the end often, store a `tail` reference as well. Then it is `O(1)`.

> **Interactive animation:** `code 33-q7`

8. Insertion at the Kth position of Linked List (Core)

Insert a node with value `x` so that it becomes the `k`-th node. `k` starts at 1.

```text
4 -> 7 -> 1, x = 9, k = 2   gives   4 -> 9 -> 7 -> 1
```

<a id="33-fundamentals-single-ll-q8-stop-at-node-k-1"></a>

#### 1. Stop at node k - 1 **T(K), S(1)**

Walk `k - 1` steps from the dummy: then you stand on the node before the position. Connect the new node to the rest first, then the node before it to the new node.

```javascript
// Approach: Stop at node k - 1
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function insertAt(head, x, k) {
    const dummy = new ListNode(0, head);
    let prev = dummy;
    for (let i = 1; i < k && prev.next; i++) prev = prev.next;
    prev.next = new ListNode(x, prev.next);
    return dummy.next;
}

console.log(toArray(insertAt(toList([4, 7, 1]), 9, 2)));  // [ 4, 9, 7, 1 ]
console.log(toArray(insertAt(toList([4, 7, 1]), 9, 1)));  // [ 9, 4, 7, 1 ]

// Time Complexity: O(K) - walk k - 1 steps
// Space Complexity: O(1) - one dummy and one new node
```

```python
# Approach: Stop at node k - 1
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

def insert_at(head, x, k):
    dummy = ListNode(0, head)
    prev = dummy
    for _ in range(k - 1):
        if not prev.next:
            break
        prev = prev.next
    prev.next = ListNode(x, prev.next)
    return dummy.next

print(to_array(insert_at(to_list([4, 7, 1]), 9, 2)))  # [4, 9, 7, 1]
print(to_array(insert_at(to_list([4, 7, 1]), 9, 1)))  # [9, 4, 7, 1]

# Time Complexity: O(K) - walk k - 1 steps
# Space Complexity: O(1) - one dummy and one new node
```

> **Interactive animation:** `code 33-q8`

9. Insertion before the value X in Linked List (Core)

Insert a node with value `x` before the first node with the value `target`. If the target is missing, change nothing.

```text
4 -> 7 -> 1, x = 9, target = 1   gives   4 -> 7 -> 9 -> 1
```

<a id="33-fundamentals-single-ll-q9-look-one-node-ahead"></a>

#### 1. Look one node ahead **T(N), S(1)**

A node does not know its predecessor. So do not walk to the target, but to the node whose `next` is the target.

```javascript
// Approach: Look one node ahead
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function insertBefore(head, x, target) {
    const dummy = new ListNode(0, head);
    let prev = dummy;
    while (prev.next && prev.next.val !== target) prev = prev.next;
    if (prev.next) prev.next = new ListNode(x, prev.next);
    return dummy.next;
}

console.log(toArray(insertBefore(toList([4, 7, 1]), 9, 1)));  // [ 4, 7, 9, 1 ]
console.log(toArray(insertBefore(toList([4, 7, 1]), 9, 5)));  // [ 4, 7, 1 ]

// Time Complexity: O(N) - at most one walk
// Space Complexity: O(1) - one dummy and one new node
```

```python
# Approach: Look one node ahead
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

def insert_before(head, x, target):
    dummy = ListNode(0, head)
    prev = dummy
    while prev.next and prev.next.val != target:
        prev = prev.next
    if prev.next:
        prev.next = ListNode(x, prev.next)
    return dummy.next

print(to_array(insert_before(to_list([4, 7, 1]), 9, 1)))  # [4, 7, 9, 1]
print(to_array(insert_before(to_list([4, 7, 1]), 9, 5)))  # [4, 7, 1]

# Time Complexity: O(N) - at most one walk
# Space Complexity: O(1) - one dummy and one new node
```

> **Interactive animation:** `code 33-q9`

10. Find the length of the Linked List (Basic)

Return the number of nodes.

```text
4 -> 7 -> 1   gives   3
```

<a id="33-fundamentals-single-ll-q10-count-while-walking"></a>

#### 1. Count while walking **T(N), S(1)**

The list does not store its size, so count the steps until `null`.

```javascript
// Approach: Count while walking
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function listLength(head) {
    let count = 0;
    for (let node = head; node; node = node.next) count++;
    return count;
}

console.log(listLength(toList([4, 7, 1])));  // 3
console.log(listLength(null));  // 0

// Time Complexity: O(N) - one walk
// Space Complexity: O(1) - one counter
```

```python
# Approach: Count while walking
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

def list_length(head):
    count = 0
    node = head
    while node:
        count += 1
        node = node.next
    return count

print(list_length(to_list([4, 7, 1])))  # 3
print(list_length(None))  # 0

# Time Complexity: O(N) - one walk
# Space Complexity: O(1) - one counter
```

> **Interactive animation:** `code 33-q10`

11. Search in Linked List (Core)

Return `true` if the value `x` is in the list.

```text
4 -> 7 -> 1, x = 7   gives   true
```

<a id="33-fundamentals-single-ll-q11-linear-search"></a>

#### 1. Linear search **T(N), S(1)**

Even a sorted list needs this walk: binary search does not work, because you cannot jump to the middle.

```javascript
// Approach: Linear search
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function contains(head, x) {
    for (let node = head; node; node = node.next) {
        if (node.val === x) return true;
    }
    return false;
}

console.log(contains(toList([4, 7, 1]), 7));  // true
console.log(contains(toList([4, 7, 1]), 5));  // false

// Time Complexity: O(N) - at most one walk
// Space Complexity: O(1) - one reference
```

```python
# Approach: Linear search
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

def contains(head, x):
    node = head
    while node:
        if node.val == x:
            return True
        node = node.next
    return False

print(contains(to_list([4, 7, 1]), 7))  # True
print(contains(to_list([4, 7, 1]), 5))  # False

# Time Complexity: O(N) - at most one walk
# Space Complexity: O(1) - one reference
```

> **Interactive animation:** `code 33-q11`

---

<a id="34-fundamentals-doubly-ll"></a>

## 34. Fundamentals (Doubly LL)

### Theory

A doubly linked list also knows the way back. Each node has `next` **and** `prev`, so a node can remove itself without searching its predecessor.

- **Delete a given node** `O(1)` <!-- great -->
- **Walk backwards** `yes` <!-- good -->
- **Extra memory** `one reference per node` <!-- ok -->

<a id="34-fundamentals-doubly-ll-introduction-to-doubly-ll"></a>

#### Introduction to Doubly LL

1. `head.prev` and `tail.next` are `null`.
2. For two neighbours the links must agree: `a.next === b` means `b.prev === a`.
3. Every change touches up to **four** links. Draw them before you write code.
4. This structure is behind browser history, undo lists and the LRU cache.

```text
null <---[4]<--->[7]<--->[1]---> null
```

```javascript
class DNode {
    constructor(val, prev = null, next = null) { this.val = val; this.prev = prev; this.next = next; }
}
const toDll = (values) => { const dummy = new DNode(0); values.reduce((tail, v) => (tail.next = new DNode(v, tail)), dummy); if (dummy.next) dummy.next.prev = null; return dummy.next; };
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

let node = toDll([4, 7, 1]);
while (node.next) node = node.next;
const backwards = [];
while (node) {
    backwards.push(node.val);
    node = node.prev;
}
console.log(backwards);  // [ 1, 7, 4 ]
```

```python
class DNode:
    def __init__(self, val, prev=None, next=None):
        self.val = val
        self.prev = prev
        self.next = next

def to_dll(values):
    head = tail = None
    for v in values:
        node = DNode(v, tail)
        if tail:
            tail.next = node
        else:
            head = node
        tail = node
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

node = to_dll([4, 7, 1])
while node.next:
    node = node.next
backwards = []
while node:
    backwards.append(node.val)
    node = node.prev
print(backwards)  # [1, 7, 4]
```

> **Interactive animation:** `code 34-c1`

<a id="34-fundamentals-doubly-ll-deletion-in-doubly-ll"></a>

#### Deletion in Doubly LL

Let the two neighbours point to each other. Each neighbour may be missing, so check both.

1. `if (prev) prev.next = next`
2. `if (next) next.prev = prev`
3. If the deleted node was the head, the new head is `next`.

<a id="34-fundamentals-doubly-ll-insertion-in-dll"></a>

#### Insertion in DLL

First set both links of the **new** node, then correct the neighbours.

1. `new.prev = before`, `new.next = after`
2. `before.next = new` if `before` exists
3. `after.prev = new` if `after` exists

> **Analogy** 🚂
>
> **Picture it — people holding hands**
>
> In a singly linked list everyone holds only the hand of the person in front. In a doubly linked list everyone uses both hands. If one person leaves, the two neighbours must take each other's hand, on both sides.

> **Tip**
>
> Test the result in both directions. A list that is right forwards can still have wrong `prev` links.

> **Warning**
>
> Forgetting `head.prev = null` after deleting the head leaves a hidden link to the old node.

> **Key idea**
>
> Two neighbours, up to four links. New node first, neighbours second.

### Questions

1. Convert Array to Doubly Linked List (Core)

Build a doubly linked list from an array and return its head.

```text
[4, 7, 1]   gives   4 <-> 7 <-> 1
```

<a id="34-fundamentals-doubly-ll-q1-append-at-the-tail"></a>

#### 1. Append at the tail **T(N), S(1)**

Keep a reference to the last node. Each new node gets `prev = tail`, the tail gets `next = node`, and then the new node is the tail.

```javascript
// Approach: Append at the tail
class DNode {
    constructor(val, prev = null, next = null) { this.val = val; this.prev = prev; this.next = next; }
}
const toDll = (values) => { const dummy = new DNode(0); values.reduce((tail, v) => (tail.next = new DNode(v, tail)), dummy); if (dummy.next) dummy.next.prev = null; return dummy.next; };
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function arrayToDll(values) {
    if (values.length === 0) return null;
    const head = new DNode(values[0]);
    let tail = head;
    for (let i = 1; i < values.length; i++) {
        const node = new DNode(values[i], tail);
        tail.next = node;
        tail = node;
    }
    return head;
}

console.log(toArray(arrayToDll([4, 7, 1])));  // [ 4, 7, 1 ]

// Time Complexity: O(N) - one step per item
// Space Complexity: O(1) - one tail reference besides the new nodes
```

```python
# Approach: Append at the tail
class DNode:
    def __init__(self, val, prev=None, next=None):
        self.val = val
        self.prev = prev
        self.next = next

def to_dll(values):
    head = tail = None
    for v in values:
        node = DNode(v, tail)
        if tail:
            tail.next = node
        else:
            head = node
        tail = node
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def array_to_dll(values):
    if not values:
        return None
    head = tail = DNode(values[0])
    for i in range(1, len(values)):
        node = DNode(values[i], tail)
        tail.next = node
        tail = node
    return head

print(to_array(array_to_dll([4, 7, 1])))  # [4, 7, 1]

# Time Complexity: O(N) - one step per item
# Space Complexity: O(1) - one tail reference besides the new nodes
```

> **Interactive animation:** `code 34-q1`

2. Delete Tail of Doubly Linked List (Core)

Delete the last node.

```text
4 <-> 7 <-> 1   gives   4 <-> 7
```

<a id="34-fundamentals-doubly-ll-q2-go-to-the-tail-step-back"></a>

#### 1. Go to the tail, step back **T(N), S(1)**

Walk to the last node itself. Its `prev` is the new tail, so cut the link there.

```javascript
// Approach: Go to the tail, step back
class DNode {
    constructor(val, prev = null, next = null) { this.val = val; this.prev = prev; this.next = next; }
}
const toDll = (values) => { const dummy = new DNode(0); values.reduce((tail, v) => (tail.next = new DNode(v, tail)), dummy); if (dummy.next) dummy.next.prev = null; return dummy.next; };
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function deleteTail(head) {
    if (!head || !head.next) return null;
    let tail = head;
    while (tail.next) tail = tail.next;
    tail.prev.next = null;
    tail.prev = null;
    return head;
}

console.log(toArray(deleteTail(toDll([4, 7, 1]))));  // [ 4, 7 ]
console.log(toArray(deleteTail(toDll([4]))));  // []

// Time Complexity: O(N) - walk to the end
// Space Complexity: O(1) - one reference
```

```python
# Approach: Go to the tail, step back
class DNode:
    def __init__(self, val, prev=None, next=None):
        self.val = val
        self.prev = prev
        self.next = next

def to_dll(values):
    head = tail = None
    for v in values:
        node = DNode(v, tail)
        if tail:
            tail.next = node
        else:
            head = node
        tail = node
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def delete_tail(head):
    if not head or not head.next:
        return None
    tail = head
    while tail.next:
        tail = tail.next
    tail.prev.next = None
    tail.prev = None
    return head

print(to_array(delete_tail(to_dll([4, 7, 1]))))  # [4, 7]
print(to_array(delete_tail(to_dll([4]))))  # []

# Time Complexity: O(N) - walk to the end
# Space Complexity: O(1) - one reference
```

> **Interactive animation:** `code 34-q2`

3. Delete Kth Element of Doubly Linked List (Core)

Delete the `k`-th node. `k` starts at 1 and is valid.

```text
4 <-> 7 <-> 1, k = 2   gives   4 <-> 1
```

<a id="34-fundamentals-doubly-ll-q3-walk-to-the-node-connect-its-neighbours"></a>

#### 1. Walk to the node, connect its neighbours **T(K), S(1)**

Go to the node itself and read both neighbours. Four cases come from which of them are missing, and two `if` statements cover them all.

```javascript
// Approach: Walk to the node, connect its neighbours
class DNode {
    constructor(val, prev = null, next = null) { this.val = val; this.prev = prev; this.next = next; }
}
const toDll = (values) => { const dummy = new DNode(0); values.reduce((tail, v) => (tail.next = new DNode(v, tail)), dummy); if (dummy.next) dummy.next.prev = null; return dummy.next; };
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function deleteKth(head, k) {
    let node = head;
    for (let i = 1; i < k; i++) node = node.next;
    const before = node.prev, after = node.next;
    if (before) before.next = after;
    if (after) after.prev = before;
    return before ? head : after;
}

console.log(toArray(deleteKth(toDll([4, 7, 1]), 2)));  // [ 4, 1 ]
console.log(toArray(deleteKth(toDll([4, 7, 1]), 1)));  // [ 7, 1 ]
console.log(toArray(deleteKth(toDll([4, 7, 1]), 3)));  // [ 4, 7 ]

// Time Complexity: O(K) - walk k - 1 steps
// Space Complexity: O(1) - three references
```

```python
# Approach: Walk to the node, connect its neighbours
class DNode:
    def __init__(self, val, prev=None, next=None):
        self.val = val
        self.prev = prev
        self.next = next

def to_dll(values):
    head = tail = None
    for v in values:
        node = DNode(v, tail)
        if tail:
            tail.next = node
        else:
            head = node
        tail = node
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def delete_kth(head, k):
    node = head
    for _ in range(k - 1):
        node = node.next
    before, after = node.prev, node.next
    if before:
        before.next = after
    if after:
        after.prev = before
    return head if before else after

print(to_array(delete_kth(to_dll([4, 7, 1]), 2)))  # [4, 1]
print(to_array(delete_kth(to_dll([4, 7, 1]), 1)))  # [7, 1]
print(to_array(delete_kth(to_dll([4, 7, 1]), 3)))  # [4, 7]

# Time Complexity: O(K) - walk k - 1 steps
# Space Complexity: O(1) - three references
```

> **Interactive animation:** `code 34-q3`

4. Removing given node in Doubly Linked List (Core)

You get a reference to a node that is **not** the head. Remove it from its list.

```text
4 <-> 7 <-> 1, node 7   gives   4 <-> 1
```

<a id="34-fundamentals-doubly-ll-q4-constant-time"></a>

#### 1. Constant time **T(1), S(1)**

This is the strength of the doubly linked list: no search is needed. The node knows both neighbours.

```javascript
// Approach: Constant time
class DNode {
    constructor(val, prev = null, next = null) { this.val = val; this.prev = prev; this.next = next; }
}
const toDll = (values) => { const dummy = new DNode(0); values.reduce((tail, v) => (tail.next = new DNode(v, tail)), dummy); if (dummy.next) dummy.next.prev = null; return dummy.next; };
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function removeNode(node) {
    const before = node.prev, after = node.next;
    before.next = after;
    if (after) after.prev = before;
    node.prev = node.next = null;
}

const list = toDll([4, 7, 1]);
removeNode(list.next);
console.log(toArray(list));  // [ 4, 1 ]

// Time Complexity: O(1) - at most two links change
// Space Complexity: O(1) - two references
```

```python
# Approach: Constant time
class DNode:
    def __init__(self, val, prev=None, next=None):
        self.val = val
        self.prev = prev
        self.next = next

def to_dll(values):
    head = tail = None
    for v in values:
        node = DNode(v, tail)
        if tail:
            tail.next = node
        else:
            head = node
        tail = node
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def remove_node(node):
    before, after = node.prev, node.next
    before.next = after
    if after:
        after.prev = before
    node.prev = node.next = None

items = to_dll([4, 7, 1])
remove_node(items.next)
print(to_array(items))  # [4, 1]

# Time Complexity: O(1) - at most two links change
# Space Complexity: O(1) - two references
```

> **Interactive animation:** `code 34-q4`

5. Insert node before head in Doubly Linked List (Core)

Insert a node with value `x` in front of the head.

```text
7 <-> 1, x = 4   gives   4 <-> 7 <-> 1
```

<a id="34-fundamentals-doubly-ll-q5-link-to-the-old-head"></a>

#### 1. Link to the old head **T(1), S(1)**

The new node points forward to the old head. The old head must also point back.

```javascript
// Approach: Link to the old head
class DNode {
    constructor(val, prev = null, next = null) { this.val = val; this.prev = prev; this.next = next; }
}
const toDll = (values) => { const dummy = new DNode(0); values.reduce((tail, v) => (tail.next = new DNode(v, tail)), dummy); if (dummy.next) dummy.next.prev = null; return dummy.next; };
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function insertHead(head, x) {
    const added = new DNode(x, null, head);
    if (head) head.prev = added;
    return added;
}

console.log(toArray(insertHead(toDll([7, 1]), 4)));  // [ 4, 7, 1 ]

// Time Complexity: O(1) - two links change
// Space Complexity: O(1) - one new node
```

```python
# Approach: Link to the old head
class DNode:
    def __init__(self, val, prev=None, next=None):
        self.val = val
        self.prev = prev
        self.next = next

def to_dll(values):
    head = tail = None
    for v in values:
        node = DNode(v, tail)
        if tail:
            tail.next = node
        else:
            head = node
        tail = node
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def insert_head(head, x):
    added = DNode(x, None, head)
    if head:
        head.prev = added
    return added

print(to_array(insert_head(to_dll([7, 1]), 4)))  # [4, 7, 1]

# Time Complexity: O(1) - two links change
# Space Complexity: O(1) - one new node
```

> **Interactive animation:** `code 34-q5`

6. Insert node before tail in Doubly Linked List (Core)

Insert a node with value `x` directly before the last node.

```text
4 <-> 1, x = 7   gives   4 <-> 7 <-> 1
```

<a id="34-fundamentals-doubly-ll-q6-go-to-the-tail-use-its-prev"></a>

#### 1. Go to the tail, use its prev **T(N), S(1)**

Walk to the tail. The new node goes between `tail.prev` and `tail`. If the tail is also the head, the new node becomes the head.

```javascript
// Approach: Go to the tail, use its prev
class DNode {
    constructor(val, prev = null, next = null) { this.val = val; this.prev = prev; this.next = next; }
}
const toDll = (values) => { const dummy = new DNode(0); values.reduce((tail, v) => (tail.next = new DNode(v, tail)), dummy); if (dummy.next) dummy.next.prev = null; return dummy.next; };
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function insertBeforeTail(head, x) {
    let tail = head;
    while (tail.next) tail = tail.next;
    const before = tail.prev;
    const added = new DNode(x, before, tail);
    tail.prev = added;
    if (!before) return added;
    before.next = added;
    return head;
}

console.log(toArray(insertBeforeTail(toDll([4, 1]), 7)));  // [ 4, 7, 1 ]
console.log(toArray(insertBeforeTail(toDll([1]), 7)));  // [ 7, 1 ]

// Time Complexity: O(N) - walk to the end
// Space Complexity: O(1) - one new node
```

```python
# Approach: Go to the tail, use its prev
class DNode:
    def __init__(self, val, prev=None, next=None):
        self.val = val
        self.prev = prev
        self.next = next

def to_dll(values):
    head = tail = None
    for v in values:
        node = DNode(v, tail)
        if tail:
            tail.next = node
        else:
            head = node
        tail = node
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def insert_before_tail(head, x):
    tail = head
    while tail.next:
        tail = tail.next
    before = tail.prev
    added = DNode(x, before, tail)
    tail.prev = added
    if not before:
        return added
    before.next = added
    return head

print(to_array(insert_before_tail(to_dll([4, 1]), 7)))  # [4, 7, 1]
print(to_array(insert_before_tail(to_dll([1]), 7)))  # [7, 1]

# Time Complexity: O(N) - walk to the end
# Space Complexity: O(1) - one new node
```

> **Interactive animation:** `code 34-q6`

7. Insert node before (kth node) in Doubly Linked List (Core)

Insert a node with value `x` before the `k`-th node. `k` starts at 1 and is valid.

```text
4 <-> 7 <-> 1, k = 3, x = 9   gives   4 <-> 7 <-> 9 <-> 1
```

<a id="34-fundamentals-doubly-ll-q7-walk-to-node-k"></a>

#### 1. Walk to node k **T(K), S(1)**

Go to the `k`-th node itself, not to the one before it. The same four links as before then finish the work.

```javascript
// Approach: Walk to node k
class DNode {
    constructor(val, prev = null, next = null) { this.val = val; this.prev = prev; this.next = next; }
}
const toDll = (values) => { const dummy = new DNode(0); values.reduce((tail, v) => (tail.next = new DNode(v, tail)), dummy); if (dummy.next) dummy.next.prev = null; return dummy.next; };
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function insertBeforeKth(head, k, x) {
    let node = head;
    for (let i = 1; i < k; i++) node = node.next;
    const before = node.prev;
    const added = new DNode(x, before, node);
    node.prev = added;
    if (!before) return added;
    before.next = added;
    return head;
}

console.log(toArray(insertBeforeKth(toDll([4, 7, 1]), 3, 9)));  // [ 4, 7, 9, 1 ]
console.log(toArray(insertBeforeKth(toDll([4, 7, 1]), 1, 9)));  // [ 9, 4, 7, 1 ]

// Time Complexity: O(K) - walk k - 1 steps
// Space Complexity: O(1) - one new node
```

```python
# Approach: Walk to node k
class DNode:
    def __init__(self, val, prev=None, next=None):
        self.val = val
        self.prev = prev
        self.next = next

def to_dll(values):
    head = tail = None
    for v in values:
        node = DNode(v, tail)
        if tail:
            tail.next = node
        else:
            head = node
        tail = node
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def insert_before_kth(head, k, x):
    node = head
    for _ in range(k - 1):
        node = node.next
    before = node.prev
    added = DNode(x, before, node)
    node.prev = added
    if not before:
        return added
    before.next = added
    return head

print(to_array(insert_before_kth(to_dll([4, 7, 1]), 3, 9)))  # [4, 7, 9, 1]
print(to_array(insert_before_kth(to_dll([4, 7, 1]), 1, 9)))  # [9, 4, 7, 1]

# Time Complexity: O(K) - walk k - 1 steps
# Space Complexity: O(1) - one new node
```

> **Interactive animation:** `code 34-q7`

8. Insert before given node in Doubly Linked List (Core)

You get a reference to a node that is **not** the head. Insert a node with value `x` before it.

```text
4 <-> 1, node 1, x = 7   gives   4 <-> 7 <-> 1
```

<a id="34-fundamentals-doubly-ll-q8-constant-time"></a>

#### 1. Constant time **T(1), S(1)**

No walk is needed. Set the two links of the new node first, then correct the two neighbours.

```javascript
// Approach: Constant time
class DNode {
    constructor(val, prev = null, next = null) { this.val = val; this.prev = prev; this.next = next; }
}
const toDll = (values) => { const dummy = new DNode(0); values.reduce((tail, v) => (tail.next = new DNode(v, tail)), dummy); if (dummy.next) dummy.next.prev = null; return dummy.next; };
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function insertBeforeNode(node, x) {
    const before = node.prev;
    const added = new DNode(x, before, node);
    before.next = added;
    node.prev = added;
}

const list = toDll([4, 1]);
insertBeforeNode(list.next, 7);
console.log(toArray(list));  // [ 4, 7, 1 ]

// Time Complexity: O(1) - four links change
// Space Complexity: O(1) - one new node
```

```python
# Approach: Constant time
class DNode:
    def __init__(self, val, prev=None, next=None):
        self.val = val
        self.prev = prev
        self.next = next

def to_dll(values):
    head = tail = None
    for v in values:
        node = DNode(v, tail)
        if tail:
            tail.next = node
        else:
            head = node
        tail = node
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def insert_before_node(node, x):
    before = node.prev
    added = DNode(x, before, node)
    before.next = added
    node.prev = added

items = to_dll([4, 1])
insert_before_node(items.next, 7)
print(to_array(items))  # [4, 7, 1]

# Time Complexity: O(1) - four links change
# Space Complexity: O(1) - one new node
```

> **Interactive animation:** `code 34-q8`

9. Delete head of Doubly Linked List (Core)

Delete the first node and return the new head.

```text
4 <-> 7 <-> 1   gives   7 <-> 1
```

<a id="34-fundamentals-doubly-ll-q9-move-the-head-clear-its-prev"></a>

#### 1. Move the head, clear its prev **T(1), S(1)**

The second node becomes the head, so its `prev` must be `null`. This one extra line is the difference to the singly linked list.

```javascript
// Approach: Move the head, clear its prev
class DNode {
    constructor(val, prev = null, next = null) { this.val = val; this.prev = prev; this.next = next; }
}
const toDll = (values) => { const dummy = new DNode(0); values.reduce((tail, v) => (tail.next = new DNode(v, tail)), dummy); if (dummy.next) dummy.next.prev = null; return dummy.next; };
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function deleteHead(head) {
    if (!head || !head.next) return null;
    const next = head.next;
    next.prev = null;
    head.next = null;
    return next;
}

console.log(toArray(deleteHead(toDll([4, 7, 1]))));  // [ 7, 1 ]
console.log(toArray(deleteHead(toDll([4]))));  // []

// Time Complexity: O(1) - two links change
// Space Complexity: O(1) - no extra memory
```

```python
# Approach: Move the head, clear its prev
class DNode:
    def __init__(self, val, prev=None, next=None):
        self.val = val
        self.prev = prev
        self.next = next

def to_dll(values):
    head = tail = None
    for v in values:
        node = DNode(v, tail)
        if tail:
            tail.next = node
        else:
            head = node
        tail = node
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def delete_head(head):
    if not head or not head.next:
        return None
    following = head.next
    following.prev = None
    head.next = None
    return following

print(to_array(delete_head(to_dll([4, 7, 1]))))  # [7, 1]
print(to_array(delete_head(to_dll([4]))))  # []

# Time Complexity: O(1) - two links change
# Space Complexity: O(1) - no extra memory
```

> **Interactive animation:** `code 34-q9`

10. Reverse a Doubly Linked List (Core)

Reverse the list and return the new head.

```text
4 <-> 7 <-> 1   gives   1 <-> 7 <-> 4
```

<a id="34-fundamentals-doubly-ll-q10-swap-both-links-of-every-node"></a>

#### 1. Swap both links of every node **T(N), S(1)**

In every node, swap `prev` and `next`. After the swap, the way forward is in `prev`, so continue there. The last node that you visit is the new head.

```javascript
// Approach: Swap both links of every node
class DNode {
    constructor(val, prev = null, next = null) { this.val = val; this.prev = prev; this.next = next; }
}
const toDll = (values) => { const dummy = new DNode(0); values.reduce((tail, v) => (tail.next = new DNode(v, tail)), dummy); if (dummy.next) dummy.next.prev = null; return dummy.next; };
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function reverseDll(head) {
    let node = head, last = null;
    while (node) {
        const next = node.next;
        node.next = node.prev;
        node.prev = next;
        last = node;
        node = next;
    }
    return last;
}

console.log(toArray(reverseDll(toDll([4, 7, 1]))));  // [ 1, 7, 4 ]

// Time Complexity: O(N) - every node is visited once
// Space Complexity: O(1) - two references
```

```python
# Approach: Swap both links of every node
class DNode:
    def __init__(self, val, prev=None, next=None):
        self.val = val
        self.prev = prev
        self.next = next

def to_dll(values):
    head = tail = None
    for v in values:
        node = DNode(v, tail)
        if tail:
            tail.next = node
        else:
            head = node
        tail = node
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def reverse_dll(head):
    node, last = head, None
    while node:
        following = node.next
        node.next = node.prev
        node.prev = following
        last = node
        node = following
    return last

print(to_array(reverse_dll(to_dll([4, 7, 1]))))  # [1, 7, 4]

# Time Complexity: O(N) - every node is visited once
# Space Complexity: O(1) - two references
```

> **Interactive animation:** `code 34-q10`

---

<a id="35-linked-list-logic-building"></a>

## 35. Linked-List: Logic Building

### Theory

The first real problems on lists. Three techniques appear here, and they solve almost everything that follows.

1. **Dummy node and tail**: build a new list by adding at the end.
2. **Several chains**: sort nodes into two or three lists and connect them at the end.
3. **Two pointers with a gap**: to find the n-th node from the end, start one pointer n steps earlier.
4. **Reverse the links**: `prev`, `cur` and `next`. You need three references, because one link is cut in every step.

> **Analogy** 🚂
>
> **Picture it — two runners**
>
> The first runner starts 3 steps before the second one, and both run at the same speed. When the first runner reaches the finish, the second is exactly 3 steps away from it.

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

> **Tip**
>
> Draw three nodes and write the reference names above them. After every line of code, move the names.

> **Warning**
>
> After splitting a list into chains, set the end of the last chain to `null`. Otherwise an old link can create a loop.

> **Key idea**
>
> Dummy, chains, gap, reverse: four tools for the whole unit.

### Questions

1. Add two numbers in Linked List (Core)

Two numbers are stored as lists with the digits in **reverse** order. Return their sum in the same form.

```text
2 -> 4 -> 3 (342)  +  5 -> 6 -> 4 (465)   gives   7 -> 0 -> 8 (807)
```

<a id="35-linked-list-logic-building-q1-add-digit-by-digit-with-a-carry"></a>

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

2. Segregate odd and even nodes in Linked List (Core)

Put all nodes at odd **positions** first, then all nodes at even positions. Keep the order inside each group.

```text
1 -> 2 -> 3 -> 4 -> 5   gives   1 -> 3 -> 5 -> 2 -> 4
```

<a id="35-linked-list-logic-building-q2-two-chains"></a>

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

3. Sort a Linked List of 0's 1's and 2's (Core)

The list contains only `0`, `1` and `2`. Sort it by moving links, without changing values.

```text
1 -> 0 -> 2 -> 1 -> 0   gives   0 -> 0 -> 1 -> 1 -> 2
```

<a id="35-linked-list-logic-building-q3-three-chains"></a>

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

4. Remove Nth node from the back of the LL (Core)

Delete the `n`-th node counted from the end. `n` is valid.

```text
1 -> 2 -> 3 -> 4 -> 5, n = 2   gives   1 -> 2 -> 3 -> 5
```

<a id="35-linked-list-logic-building-q4-count-first"></a>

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

<a id="35-linked-list-logic-building-q4-two-pointers-with-a-gap"></a>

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

5. Reverse a LL (Core)

Reverse the list and return the new head.

```text
1 -> 2 -> 3   gives   3 -> 2 -> 1
```

<a id="35-linked-list-logic-building-q5-turn-the-links-one-by-one"></a>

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

<a id="35-linked-list-logic-building-q5-recursive"></a>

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

---

<a id="36-linked-list-faqs-medium"></a>

## 36. Linked-List: FAQs (Medium)

### Theory

Fast and slow pointers. One moves two steps, the other one step, and this simple difference finds middles and loops.

1. **Middle**: when `fast` is at the end, `slow` has done half the way.
2. **Loop**: in a loop `fast` catches up one node per step, so the two must meet.
3. **Start of the loop**: from the meeting point and from the head, walk at the same speed. They meet at the start.
4. **Length of the loop**: stay at the meeting point with one pointer and count one round with the other.

<a id="36-linked-list-faqs-medium-why-the-second-meeting-is-the-start"></a>

#### Why the second meeting is the start

1. Let the head be `L` steps before the loop, and the first meeting `d` steps after its start.
2. `slow` walked `L + d` steps, `fast` twice as many. The difference, `L + d`, is a number of full rounds.
3. So from the meeting point, `L` more steps end a full round, exactly at the start of the loop. From the head it is also `L` steps.

> **Analogy** 🚂
>
> **Picture it — a running track**
>
> Two runners start together, one twice as fast. On a straight road they never meet again. On a round track the fast one always comes from behind.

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

1. Add one to a number represented by LL (Core)

The digits of a number are stored in normal order, highest first. Add 1 and return the head.

```text
1 -> 2 -> 9   gives   1 -> 3 -> 0
```

<a id="36-linked-list-faqs-medium-q1-reverse-add-reverse"></a>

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

<a id="36-linked-list-faqs-medium-q1-find-the-last-digit-that-is-not-9"></a>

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

2. Find Middle of Linked List (Basic)

Return the list from its middle node on. With an even number of nodes, take the second middle.

```text
1 -> 2 -> 3 -> 4 -> 5   gives   3 -> 4 -> 5
```

<a id="36-linked-list-faqs-medium-q2-fast-and-slow"></a>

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

3. Delete the middle node in LL (Core)

Delete the middle node. With an even number of nodes, delete the second middle.

```text
1 -> 2 -> 3 -> 4 -> 5   gives   1 -> 2 -> 4 -> 5
```

<a id="36-linked-list-faqs-medium-q3-start-fast-two-steps-ahead"></a>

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

4. Check if LL is palindrome or not (Core)

Return `true` if the values read the same from both sides.

```text
1 -> 2 -> 2 -> 1   gives   true
```

<a id="36-linked-list-faqs-medium-q4-copy-to-an-array"></a>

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

<a id="36-linked-list-faqs-medium-q4-reverse-the-second-half"></a>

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

5. Find the intersection point of Y LL (Core)

Two lists may join and share all nodes from there on. Return the first shared node, or `null`.

```text
4 -> 1 \
        8 -> 5      gives node 8
6 ----/
```

<a id="36-linked-list-faqs-medium-q5-remember-all-nodes-of-one-list"></a>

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

<a id="36-linked-list-faqs-medium-q5-switch-to-the-other-list"></a>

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

6. Detect a loop in LL (Core)

Return `true` if the list has a loop.

```text
1 -> 2 -> 3 -> 4
     ^_________|      gives true
```

<a id="36-linked-list-faqs-medium-q6-remember-the-visited-nodes"></a>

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

<a id="36-linked-list-faqs-medium-q6-floyds-fast-and-slow-pointers"></a>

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

7. Find the starting point in LL (Core)

Return the node where the loop begins, or `null` if there is no loop.

```text
1 -> 2 -> 3 -> 4 -> back to 2      gives node 2
```

<a id="36-linked-list-faqs-medium-q7-meet-then-walk-from-the-head"></a>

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

8. Length of loop in LL (Core)

Return the number of nodes in the loop, or `0` if there is no loop.

```text
1 -> 2 -> 3 -> 4 -> back to 2      gives 3
```

<a id="36-linked-list-faqs-medium-q8-meet-then-count-one-round"></a>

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

---

<a id="37-linked-list-faqs-hard"></a>

## 37. Linked-List: FAQs (Hard)

### Theory

Combinations of what you know: reversing parts, merging, splitting in the middle, and copying a list with extra links.

1. **Work in groups**: first check that a full group exists, then change links.
2. **Merge step**: two sorted lists become one with a dummy node and a tail.
3. **Divide and conquer**: find the middle, cut, solve both halves, merge.
4. **Copies**: remember which new node belongs to which old node, with a map or by placing the copy next to the original.

> **Analogy** 🚂
>
> **Picture it — zipping a jacket**
>
> Merging two sorted lists is like closing a zip: at each step, the smaller tooth of the two sides goes in next, and the slider (the tail) moves up.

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

> **Tip**
>
> Write small helper functions such as `reverse`, `merge` and `middle`. Hard list problems are then only a few lines long.

> **Warning**
>
> When you cut a list in two, set the last link of the first part to `null` **before** you work on the parts.

> **Key idea**
>
> Hard list problems are easy list operations in the right order.

### Questions

1. Reverse LL in group of given size K (Pro)

Reverse the nodes in groups of `k`. A last group with fewer than `k` nodes stays as it is.

```text
1 -> 2 -> 3 -> 4 -> 5, k = 2   gives   2 -> 1 -> 4 -> 3 -> 5
```

<a id="37-linked-list-faqs-hard-q1-check-reverse-connect"></a>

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

2. Rotate a LL (Core)

Rotate the list to the right by `k` places. `k` may be larger than the length.

```text
1 -> 2 -> 3 -> 4 -> 5, k = 2   gives   4 -> 5 -> 1 -> 2 -> 3
```

<a id="37-linked-list-faqs-hard-q2-close-the-ring-cut-it-elsewhere"></a>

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

3. Merge two Sorted Lists (Basic)

Merge two sorted lists into one sorted list, using the existing nodes.

```text
1 -> 3 -> 5  and  2 -> 4   gives   1 -> 2 -> 3 -> 4 -> 5
```

<a id="37-linked-list-faqs-hard-q3-dummy-node-and-tail"></a>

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

4. Flattening of LL (Pro)

Every node has `next` to the right and `child` downwards. Each column is sorted. Flatten everything into one sorted list that uses only `child`.

```text
5 -> 10 -> 19
|     |     |        gives   5, 7, 8, 10, 19, 20, 22, 50
7    20    22
|           |
8          50
```

<a id="37-linked-list-faqs-hard-q4-merge-the-columns-from-the-right"></a>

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

5. Sort LL (Core)

Sort a linked list in increasing order.

```text
4 -> 2 -> 1 -> 3   gives   1 -> 2 -> 3 -> 4
```

<a id="37-linked-list-faqs-hard-q5-copy-sort-write-back"></a>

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

<a id="37-linked-list-faqs-hard-q5-merge-sort"></a>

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

6. Clone a LL with random and next pointer (Pro)

Every node has `next` and `random`, which points to any node or to `null`. Return a complete copy that shares no node with the original.

```text
7 -> 13 -> 11      random: 7 -> null, 13 -> 7, 11 -> 13
```

<a id="37-linked-list-faqs-hard-q6-map-from-old-to-new"></a>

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

<a id="37-linked-list-faqs-hard-q6-put-each-copy-next-to-its-original"></a>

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

---

<a id="38-faqs-dll"></a>

## 38. FAQS (DLL)

### Theory

With links in both directions you can delete a node where you stand, and you can use two pointers from both ends.

1. **Delete while walking**: save `next` first, then connect the neighbours.
2. **Sorted list**: equal values are neighbours, so compare with the next node only.
3. **Pair with a sum**: one pointer at the head, one at the tail, exactly as in a sorted array.

> **Analogy** 🚂
>
> **Picture it — two readers of one book**
>
> In a doubly linked list one reader can start at the first page and another at the last page, and both can turn pages. In a singly linked list nobody can read backwards.

```javascript
class DNode {
    constructor(val, prev = null, next = null) { this.val = val; this.prev = prev; this.next = next; }
}
const toDll = (values) => { const dummy = new DNode(0); values.reduce((tail, v) => (tail.next = new DNode(v, tail)), dummy); if (dummy.next) dummy.next.prev = null; return dummy.next; };
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function bothEnds(head) {
    let tail = head;
    while (tail.next) tail = tail.next;
    const pairs = [];
    let left = head;
    while (left !== tail && left.prev !== tail) {
        pairs.push([left.val, tail.val]);
        left = left.next;
        tail = tail.prev;
    }
    return pairs;
}

console.log(bothEnds(toDll([1, 2, 4, 8])));  // [ [ 1, 8 ], [ 2, 4 ] ]
```

```python
class DNode:
    def __init__(self, val, prev=None, next=None):
        self.val = val
        self.prev = prev
        self.next = next

def to_dll(values):
    head = tail = None
    for v in values:
        node = DNode(v, tail)
        if tail:
            tail.next = node
        else:
            head = node
        tail = node
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def both_ends(head):
    tail = head
    while tail.next:
        tail = tail.next
    pairs = []
    left = head
    while left is not tail and left.prev is not tail:
        pairs.append([left.val, tail.val])
        left = left.next
        tail = tail.prev
    return pairs

print(both_ends(to_dll([1, 2, 4, 8])))  # [[1, 8], [2, 4]]
```

> **Interactive animation:** `code 38-c1`

> **Tip**
>
> Two pointers from both ends stop when they are equal (odd length) **or** when they have passed each other (even length).

> **Warning**
>
> If the deleted node is the head, the head must move as well.

> **Key idea**
>
> Save next, connect the neighbours, move on.

### Questions

1. Delete all occurrences of a key in DLL (Core)

Delete every node with the value `key`.

```text
2 <-> 1 <-> 2 <-> 3, key = 2   gives   1 <-> 3
```

<a id="38-faqs-dll-q1-delete-while-walking"></a>

#### 1. Delete while walking **T(N), S(1)**

At each hit, connect the two neighbours. If there is no node before it, the head moves to the next node.

```javascript
// Approach: Delete while walking
class DNode {
    constructor(val, prev = null, next = null) { this.val = val; this.prev = prev; this.next = next; }
}
const toDll = (values) => { const dummy = new DNode(0); values.reduce((tail, v) => (tail.next = new DNode(v, tail)), dummy); if (dummy.next) dummy.next.prev = null; return dummy.next; };
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function deleteAll(head, key) {
    let node = head;
    while (node) {
        const before = node.prev, after = node.next;
        if (node.val === key) {
            if (before) before.next = after;
            else head = after;
            if (after) after.prev = before;
        }
        node = after;
    }
    return head;
}

console.log(toArray(deleteAll(toDll([2, 1, 2, 3]), 2)));  // [ 1, 3 ]
console.log(toArray(deleteAll(toDll([2, 2]), 2)));  // []

// Time Complexity: O(N) - one walk
// Space Complexity: O(1) - three references
```

```python
# Approach: Delete while walking
class DNode:
    def __init__(self, val, prev=None, next=None):
        self.val = val
        self.prev = prev
        self.next = next

def to_dll(values):
    head = tail = None
    for v in values:
        node = DNode(v, tail)
        if tail:
            tail.next = node
        else:
            head = node
        tail = node
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def delete_all(head, key):
    node = head
    while node:
        before, after = node.prev, node.next
        if node.val == key:
            if before:
                before.next = after
            else:
                head = after
            if after:
                after.prev = before
        node = after
    return head

print(to_array(delete_all(to_dll([2, 1, 2, 3]), 2)))  # [1, 3]
print(to_array(delete_all(to_dll([2, 2]), 2)))  # []

# Time Complexity: O(N) - one walk
# Space Complexity: O(1) - three references
```

> **Interactive animation:** `code 38-q1`

2. Remove duplicates from sorted DLL (Core)

The list is sorted. Keep each value once.

```text
1 <-> 1 <-> 2 <-> 3 <-> 3   gives   1 <-> 2 <-> 3
```

<a id="38-faqs-dll-q2-skip-equal-neighbours"></a>

#### 1. Skip equal neighbours **T(N), S(1)**

Stand on the first node of a value. Look for the next node with a **different** value and connect the two directly. All copies between them are gone at once.

```javascript
// Approach: Skip equal neighbours
class DNode {
    constructor(val, prev = null, next = null) { this.val = val; this.prev = prev; this.next = next; }
}
const toDll = (values) => { const dummy = new DNode(0); values.reduce((tail, v) => (tail.next = new DNode(v, tail)), dummy); if (dummy.next) dummy.next.prev = null; return dummy.next; };
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function removeDuplicates(head) {
    let node = head;
    while (node) {
        let after = node.next;
        while (after && after.val === node.val) after = after.next;
        node.next = after;
        if (after) after.prev = node;
        node = after;
    }
    return head;
}

console.log(toArray(removeDuplicates(toDll([1, 1, 2, 3, 3]))));  // [ 1, 2, 3 ]

// Time Complexity: O(N) - one walk
// Space Complexity: O(1) - two references
```

```python
# Approach: Skip equal neighbours
class DNode:
    def __init__(self, val, prev=None, next=None):
        self.val = val
        self.prev = prev
        self.next = next

def to_dll(values):
    head = tail = None
    for v in values:
        node = DNode(v, tail)
        if tail:
            tail.next = node
        else:
            head = node
        tail = node
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def remove_duplicates(head):
    node = head
    while node:
        after = node.next
        while after and after.val == node.val:
            after = after.next
        node.next = after
        if after:
            after.prev = node
        node = after
    return head

print(to_array(remove_duplicates(to_dll([1, 1, 2, 3, 3]))))  # [1, 2, 3]

# Time Complexity: O(N) - one walk
# Space Complexity: O(1) - two references
```

> **Interactive animation:** `code 38-q2`

3. Find Pairs with Given Sum in Doubly Linked List (Core)

The list is sorted and has different positive values. Return all pairs with the sum `target`.

```text
1 <-> 2 <-> 4 <-> 5 <-> 6 <-> 8, target 7   gives   [1, 6], [2, 5]
```

<a id="38-faqs-dll-q3-two-pointers-from-both-ends"></a>

#### 1. Two pointers from both ends **T(N), S(1)**

The same logic as in a sorted array. If the sum is too small, move the left pointer; if it is too large, the right one goes back with `prev`. Values are different, so `left.val < right.val` is a safe condition for the loop.

```javascript
// Approach: Two pointers from both ends
class DNode {
    constructor(val, prev = null, next = null) { this.val = val; this.prev = prev; this.next = next; }
}
const toDll = (values) => { const dummy = new DNode(0); values.reduce((tail, v) => (tail.next = new DNode(v, tail)), dummy); if (dummy.next) dummy.next.prev = null; return dummy.next; };
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };

function pairsWithSum(head, target) {
    let left = head, right = head;
    while (right.next) right = right.next;
    const out = [];
    while (left.val < right.val) {
        const sum = left.val + right.val;
        if (sum === target) {
            out.push([left.val, right.val]);
            left = left.next;
            right = right.prev;
        } else if (sum < target) {
            left = left.next;
        } else {
            right = right.prev;
        }
    }
    return out;
}

console.log(pairsWithSum(toDll([1, 2, 4, 5, 6, 8]), 7));  // [ [ 1, 6 ], [ 2, 5 ] ]

// Time Complexity: O(N) - one walk to the tail and one scan
// Space Complexity: O(1) - two references
```

```python
# Approach: Two pointers from both ends
class DNode:
    def __init__(self, val, prev=None, next=None):
        self.val = val
        self.prev = prev
        self.next = next

def to_dll(values):
    head = tail = None
    for v in values:
        node = DNode(v, tail)
        if tail:
            tail.next = node
        else:
            head = node
        tail = node
    return head

def to_array(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def pairs_with_sum(head, target):
    left = right = head
    while right.next:
        right = right.next
    out = []
    while left.val < right.val:
        total = left.val + right.val
        if total == target:
            out.append([left.val, right.val])
            left = left.next
            right = right.prev
        elif total < target:
            left = left.next
        else:
            right = right.prev
    return out

print(pairs_with_sum(to_dll([1, 2, 4, 5, 6, 8]), 7))  # [[1, 6], [2, 5]]

# Time Complexity: O(N) - one walk to the tail and one scan
# Space Complexity: O(1) - two references
```

> **Interactive animation:** `code 38-q3`

<a id="unit-9"></a>

## Unit 9 — Bit Manipulation

Work directly on the binary digits of a number.

---

<a id="39-bit-manipulation-theory"></a>

## 39. Bit Manipulation: Theory

### Theory

Computers store numbers as bits. If you work on the bits directly, many questions about parity, powers of two and pairs take only one step.

<a id="39-bit-manipulation-theory-introduction-to-bits-and-tricks"></a>

#### Introduction to Bits and Tricks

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

> **Analogy** 💡
>
> **Picture it — a row of light switches**
>
> A number is a row of switches. AND with a mask looks at some switches, OR turns some on, and XOR presses some of them. Pressing the same switch twice changes nothing: that is why pairs cancel.

> **Tip**
>
> Learn `x ^ x = 0`, `x ^ 0 = x` and `n & (n - 1)` by heart. These three solve most of the questions in this unit.

> **Warning**
>
> Comparison operators bind stronger than bit operators in JavaScript: write `(n & 1) === 0` with brackets. Bit operations there also work on 32 bits only.

> **Key idea**
>
> AND tests, OR sets, XOR flips and cancels.

---

<a id="40-bit-fundamentals"></a>

## 40. Bit Fundamentals

### Theory

Single operations on single bits. Build a mask with `1 << i`, then choose the operator.

1. **Question about one bit**: move the bit to the right end, or put a mask on it.
2. **Question about all bits**: `n & (n - 1)` jumps from one set bit to the next.
3. **Change one bit**: OR to set it, AND NOT to clear it, XOR to flip it.

> **Analogy** 💡
>
> **Picture it — a stencil**
>
> A mask is a sheet of card with one hole. Put it on the number, and you see only the bit under the hole. Moving the hole is `1 << i`.

```javascript
function masks(count) {
    const out = [];
    for (let i = 0; i < count; i++) out.push((1 << i).toString(2).padStart(count, "0"));
    return out;
}

console.log(masks(4));  // [ '0001', '0010', '0100', '1000' ]
```

```python
def masks(count):
    out = []
    for i in range(count):
        out.append(format(1 << i, "b").zfill(count))
    return out

print(masks(4))  # ['0001', '0010', '0100', '1000']
```

> **Interactive animation:** `code 40-c1`

> **Tip**
>
> Write the number and the mask under each other in binary. The right operator is then easy to see.

> **Key idea**
>
> Mask first, operator second.

### Questions

1. Check if the i-th bit is Set or Not (Basic)

Return `true` if bit `i` of `n` is 1. The lowest bit has `i = 0`.

```text
n = 5 (101), i = 0 -> true      i = 1 -> false
```

<a id="40-bit-fundamentals-q1-shift-the-bit-to-the-end"></a>

#### 1. Shift the bit to the end **T(1), S(1)**

After moving the number `i` places to the right, the wanted bit is the last one. `& 1` hides all others.

```javascript
// Approach: Shift the bit to the end
function isBitSet(n, i) {
    const last = n >> i;
    return (last & 1) === 1;
}

console.log(isBitSet(5, 0));  // true
console.log(isBitSet(5, 1));  // false

// Time Complexity: O(1) - two operations
// Space Complexity: O(1) - no extra memory
```

```python
# Approach: Shift the bit to the end
def is_bit_set(n, i):
    last = n >> i
    return last & 1 == 1

print(is_bit_set(5, 0))  # True
print(is_bit_set(5, 1))  # False

# Time Complexity: O(1) - two operations
# Space Complexity: O(1) - no extra memory
```

> **Interactive animation:** `code 40-q1`

2. Check if a Number is Odd or Not (Basic)

Return `true` if `n` is odd.

```text
7 (111) -> true      10 (1010) -> false
```

<a id="40-bit-fundamentals-q2-look-at-the-last-bit"></a>

#### 1. Look at the last bit **T(1), S(1)**

All bits except the last one have even values. So the last bit alone decides.

```javascript
// Approach: Look at the last bit
function isOdd(n) {
    const last = n & 1;
    return last === 1;
}

console.log(isOdd(7));  // true
console.log(isOdd(10));  // false

// Time Complexity: O(1) - one operation
// Space Complexity: O(1) - no extra memory
```

```python
# Approach: Look at the last bit
def is_odd(n):
    last = n & 1
    return last == 1

print(is_odd(7))  # True
print(is_odd(10))  # False

# Time Complexity: O(1) - one operation
# Space Complexity: O(1) - no extra memory
```

> **Interactive animation:** `code 40-q2`

3. Check if a Number is Power of 2 or Not (Basic)

Return `true` if `n` is a power of two.

```text
16 (10000) -> true      18 (10010) -> false      0 -> false
```

<a id="40-bit-fundamentals-q3-remove-the-only-bit"></a>

#### 1. Remove the only bit **T(1), S(1)**

A power of two has exactly one bit set. `n & (n - 1)` removes the lowest set bit, so the result must be `0`. Zero has no bit at all and is excluded.

```javascript
// Approach: Remove the only bit
function isPowerOfTwo(n) {
    if (n <= 0) return false;
    return (n & (n - 1)) === 0;
}

console.log(isPowerOfTwo(16));  // true
console.log(isPowerOfTwo(18));  // false
console.log(isPowerOfTwo(0));  // false

// Time Complexity: O(1) - two operations
// Space Complexity: O(1) - no extra memory
```

```python
# Approach: Remove the only bit
def is_power_of_two(n):
    if n <= 0:
        return False
    return n & (n - 1) == 0

print(is_power_of_two(16))  # True
print(is_power_of_two(18))  # False
print(is_power_of_two(0))  # False

# Time Complexity: O(1) - two operations
# Space Complexity: O(1) - no extra memory
```

> **Interactive animation:** `code 40-q3`

4. Count the Number of Set Bits (Basic)

Return how many bits of `n` are 1.

```text
13 (1101) -> 3
```

<a id="40-bit-fundamentals-q4-look-at-every-bit"></a>

#### 1. Look at every bit **T(log N), S(1)**

Add the last bit and shift the number to the right until nothing is left.

```javascript
// Approach: Look at every bit
function countBits(n) {
    let count = 0;
    while (n > 0) {
        count += n & 1;
        n >>= 1;
    }
    return count;
}

console.log(countBits(20));  // 2
console.log(countBits(13));  // 3

// Time Complexity: O(log N) - one step per bit
// Space Complexity: O(1) - one counter
```

```python
# Approach: Look at every bit
def count_bits(n):
    count = 0
    while n > 0:
        count += n & 1
        n >>= 1
    return count

print(count_bits(20))  # 2
print(count_bits(13))  # 3

# Time Complexity: O(log N) - one step per bit
# Space Complexity: O(1) - one counter
```

<a id="40-bit-fundamentals-q4-remove-one-set-bit-at-a-time"></a>

#### 2. Remove one set bit at a time **T(set bits), S(1)**

Kernighan's trick: `n & (n - 1)` removes the lowest set bit. So the loop runs once per **set** bit and jumps over all zeros.

```javascript
// Approach: Remove one set bit at a time
function countBits(n) {
    let count = 0;
    while (n > 0) {
        n &= n - 1;
        count++;
    }
    return count;
}

console.log(countBits(20));  // 2
console.log(countBits(13));  // 3

// Time Complexity: O(set bits) - one step per set bit
// Space Complexity: O(1) - one counter
```

```python
# Approach: Remove one set bit at a time
def count_bits(n):
    count = 0
    while n > 0:
        n &= n - 1
        count += 1
    return count

print(count_bits(20))  # 2
print(count_bits(13))  # 3

# Time Complexity: O(set bits) - one step per set bit
# Space Complexity: O(1) - one counter
```

> **Interactive animation:** `code 40-q4`

5. Set the Rightmost Unset Bit (Basic)

Turn the lowest `0` bit of `n` into `1`. If all bits up to the highest one are already set, return `n`.

```text
10 (1010) -> 11 (1011)      7 (111) -> 7
```

<a id="40-bit-fundamentals-q5-add-one-then-or"></a>

#### 1. Add one, then OR **T(1), S(1)**

Adding 1 turns the ones at the end into zeros and sets exactly the lowest zero. OR with `n` brings the lost ones back. If `n + 1` has no bit in common with `n`, the number consists of ones only.

```javascript
// Approach: Add one, then OR
function setRightmostZero(n) {
    const next = n + 1;
    if ((n & next) === 0) return n;
    return n | next;
}

console.log(setRightmostZero(10));  // 11
console.log(setRightmostZero(9));  // 11
console.log(setRightmostZero(7));  // 7

// Time Complexity: O(1) - a few operations
// Space Complexity: O(1) - no extra memory
```

```python
# Approach: Add one, then OR
def set_rightmost_zero(n):
    following = n + 1
    if n & following == 0:
        return n
    return n | following

print(set_rightmost_zero(10))  # 11
print(set_rightmost_zero(9))  # 11
print(set_rightmost_zero(7))  # 7

# Time Complexity: O(1) - a few operations
# Space Complexity: O(1) - no extra memory
```

> **Interactive animation:** `code 40-q5`

6. Swap Two Numbers (Basic)

Swap `a` and `b` without a third variable.

```text
a = 5, b = 9 -> a = 9, b = 5
```

<a id="40-bit-fundamentals-q6-three-xor-steps"></a>

#### 1. Three XOR steps **T(1), S(1)**

After the first step `a` holds the difference of both numbers. XOR of the difference with one number gives the other one.

```javascript
// Approach: Three XOR steps
function swap(a, b) {
    a ^= b;
    b ^= a;
    a ^= b;
    return [a, b];
}

console.log(swap(5, 9));  // [ 9, 5 ]

// Time Complexity: O(1) - three operations
// Space Complexity: O(1) - no extra memory
```

```python
# Approach: Three XOR steps
def swap(a, b):
    a ^= b
    b ^= a
    a ^= b
    return [a, b]

print(swap(5, 9))  # [9, 5]

# Time Complexity: O(1) - three operations
# Space Complexity: O(1) - no extra memory
```

> **Interview**
>
> This is a puzzle, not good practice. In real code write `[a, b] = [b, a]`, which is clearer and just as fast.

> **Interactive animation:** `code 40-q6`

---

<a id="41-bit-manipulation-problems"></a>

## 41. Bit Manipulation: Problems

### Theory

XOR problems and bit masks. The common idea: let equal things cancel and look at what is left.

1. **Difference of two numbers** in bits: `a ^ b` has a 1 exactly where they differ.
2. **Everything twice, one single**: XOR of all items.
3. **Two singles**: their XOR has at least one set bit. Use this bit to split all numbers into two groups.
4. **Everything three times**: count each bit modulo 3.
5. **Subsets as numbers**: from `0` to `2^n - 1`, bit `i` says whether item `i` is in the subset.

> **Analogy** 💡
>
> **Picture it — socks in a drawer**
>
> XOR takes the socks out one by one. A sock whose partner is already on the table disappears with it. At the end only the single sock remains, and the order did not matter.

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

> **Tip**
>
> The words "every element appears twice" almost always mean XOR.

> **Warning**
>
> In JavaScript, `>>` keeps the sign. For 32-bit patterns use `>>>`, which fills with zeros.

> **Key idea**
>
> Cancel, split by one bit, or count each bit.

### Questions

1. Minimum Bit Flips to Convert Number (Basic)

Return how many bits of `start` must be flipped to get `goal`.

```text
10 (1010) -> 7 (0111): 3 flips
```

<a id="41-bit-manipulation-problems-q1-count-the-different-bits"></a>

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

<a id="41-bit-manipulation-problems-q2-xor-of-everything"></a>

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

<a id="41-bit-manipulation-problems-q3-count-each-bit-modulo-3"></a>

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

<a id="41-bit-manipulation-problems-q3-two-buckets"></a>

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

4. Single Number - III (Pro)

Every number appears twice, except **two** numbers that appear once. Return both, the smaller one first.

```text
[1, 2, 1, 3, 2, 5] -> [3, 5]
```

<a id="41-bit-manipulation-problems-q4-split-by-a-bit-that-differs"></a>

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

5. Divide two numbers without multiplication and division (Core)

Divide `a` by `b` without multiplication, division or remainder. Cut off the decimals, and keep the result in the 32-bit range.

```text
22 / 3 -> 7      -10 / 3 -> -3
```

<a id="41-bit-manipulation-problems-q5-subtract-doubled-divisors"></a>

#### 1. Subtract doubled divisors **T(log^2 N), S(1)**

Subtracting `b` one by one is too slow. Instead double the divisor as long as it fits: `b, 2b, 4b, 8b`. Subtract the largest one and add the same power of two to the answer. Then repeat with the rest. Handle the sign separately.

```javascript
// Approach: Subtract doubled divisors
function divide(a, b) {
    const negative = (a < 0) !== (b < 0);
    let rest = Math.abs(a), quotient = 0;
    const d = Math.abs(b);
    while (rest >= d) {
        let part = d, times = 1;
        while (part + part <= rest) {
            part += part;
            times += times;
        }
        rest -= part;
        quotient += times;
    }
    const result = negative && quotient > 0 ? -quotient : quotient;
    return Math.min(result, 2 ** 31 - 1);
}

console.log(divide(22, 3));  // 7
console.log(divide(-10, 3));  // -3
console.log(divide(-2147483648, -1));  // 2147483647

// Time Complexity: O(log^2 N) - at most 32 rounds, each doubles at most 32 times
// Space Complexity: O(1) - a few numbers
```

```python
# Approach: Subtract doubled divisors
def divide(a, b):
    negative = (a < 0) != (b < 0)
    rest, quotient = abs(a), 0
    d = abs(b)
    while rest >= d:
        part, times = d, 1
        while part + part <= rest:
            part += part
            times += times
        rest -= part
        quotient += times
    result = -quotient if negative else quotient
    return min(result, 2 ** 31 - 1)

print(divide(22, 3))  # 7
print(divide(-10, 3))  # -3
print(divide(-2147483648, -1))  # 2147483647

# Time Complexity: O(log^2 N) - at most 32 rounds, each doubles at most 32 times
# Space Complexity: O(1) - a few numbers
```

> **Interactive animation:** `code 41-q5`

6. Power Set Bit Manipulation (Core)

Return all subsets of `nums`, using bit masks instead of recursion.

```text
[1, 2, 3], mask 5 (101) -> [1, 3]
```

<a id="41-bit-manipulation-problems-q6-one-mask-per-subset"></a>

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

7. XOR of numbers in a given range (Core)

Return the XOR of all numbers from `left` to `right`.

```text
left = 3, right = 5 -> 3 ^ 4 ^ 5 = 2
```

<a id="41-bit-manipulation-problems-q7-loop-over-the-range"></a>

#### 1. Loop over the range **T(N), S(1)**

Simple, but too slow for a range of a billion numbers.

```javascript
// Approach: Loop over the range
function rangeXor(left, right) {
    let xor = 0;
    for (let x = left; x <= right; x++) xor ^= x;
    return xor;
}

console.log(rangeXor(3, 5));  // 2
console.log(rangeXor(4, 8));  // 8

// Time Complexity: O(N) - one step per number
// Space Complexity: O(1) - one number
```

```python
# Approach: Loop over the range
def range_xor(left, right):
    xor = 0
    for x in range(left, right + 1):
        xor ^= x
    return xor

print(range_xor(3, 5))  # 2
print(range_xor(4, 8))  # 8

# Time Complexity: O(N) - one step per number
# Space Complexity: O(1) - one number
```

<a id="41-bit-manipulation-problems-q7-the-pattern-of-four"></a>

#### 2. The pattern of four **T(1), S(1)**

Calculate `f(n) = 1 ^ 2 ^ ... ^ n` for `n = 1, 2, 3, ...`: `1, 3, 0, 4, 1, 7, 0, 8`. The result repeats with `n % 4`: it is `n`, `1`, `n + 1`, `0`. A range is then `f(right) ^ f(left - 1)`, because the front part cancels.

```javascript
// Approach: The pattern of four
function rangeXor(left, right) {
    const upTo = (n) => {
        const pattern = [n, 1, n + 1, 0];
        return pattern[n % 4];
    };
    return upTo(right) ^ upTo(left - 1);
}

console.log(rangeXor(3, 5));  // 2
console.log(rangeXor(4, 8));  // 8

// Time Complexity: O(1) - two table lookups
// Space Complexity: O(1) - no extra memory
```

```python
# Approach: The pattern of four
def range_xor(left, right):
    def up_to(n):
        pattern = [n, 1, n + 1, 0]
        return pattern[n % 4]

    return up_to(right) ^ up_to(left - 1)

print(range_xor(3, 5))  # 2
print(range_xor(4, 8))  # 8

# Time Complexity: O(1) - two table lookups
# Space Complexity: O(1) - no extra memory
```

> **Interactive animation:** `code 41-q7`

<a id="unit-10"></a>

## Unit 10 — Greedy Algorithms

Take the best local choice, and know why it can never hurt.

---

<a id="42-easy"></a>

## 42. Easy

### Theory

A greedy algorithm takes the best choice at the moment and never goes back. It is short and fast, but only right if you can explain why the choice can never hurt.

1. **Sort or scan**: most greedy solutions sort first, then make one pass.
2. **Exchange argument**: take any best solution. If you can swap its first choice for the greedy one without making it worse, greedy is right.
3. **Counterexample first**: spend one minute looking for a small input that breaks the idea.

> **Analogy** 🍪
>
> **Picture it — paying with coins**
>
> With 1, 5 and 10 you always take the largest coin that fits, and it works. With 1, 3 and 4 it fails: for 6 greedy takes 4 + 1 + 1, but 3 + 3 is better. The rule looks the same, the coins decide.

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

> **Tip**
>
> Say your sorting key out loud: "by end time", "by value per weight". If you cannot justify it, greedy is probably wrong and you need DP.

> **Warning**
>
> A greedy solution that passes the examples proves nothing. The examples are often chosen so that wrong ideas pass.

> **Key idea**
>
> Best local choice, plus a reason why it is safe.

### Questions

1. Assign Cookies (Core)

Child `i` is happy with a cookie of size at least `greed[i]`. Each child gets at most one cookie. Return how many children can be happy.

```text
greed [1, 2, 3], cookies [1, 1] -> 1      greed [1, 2], cookies [1, 2, 3] -> 2
```

<a id="42-easy-q1-smallest-cookie-that-is-enough"></a>

#### 1. Smallest cookie that is enough **T(N log N + M log M), S(1)**

Sort both. Give each cookie to the least greedy child that is still waiting. If a cookie is too small for this child, it is too small for all others, so throw it away. A larger cookie would be a waste here.

```javascript
// Approach: Smallest cookie that is enough
function happyChildren(greed, cookies) {
    greed.sort((a, b) => a - b);
    cookies.sort((a, b) => a - b);
    let child = 0;
    for (const size of cookies) {
        if (child < greed.length && size >= greed[child]) child++;
    }
    return child;
}

console.log(happyChildren([1, 2, 3], [1, 1]));  // 1
console.log(happyChildren([1, 2], [1, 2, 3]));  // 2

// Time Complexity: O(N log N + M log M) - sorting both arrays
// Space Complexity: O(1) - sorting in place
```

```python
# Approach: Smallest cookie that is enough
def happy_children(greed, cookies):
    greed.sort()
    cookies.sort()
    child = 0
    for size in cookies:
        if child < len(greed) and size >= greed[child]:
            child += 1
    return child

print(happy_children([1, 2, 3], [1, 1]))  # 1
print(happy_children([1, 2], [1, 2, 3]))  # 2

# Time Complexity: O(N log N + M log M) - sorting both arrays
# Space Complexity: O(1) - sorting in place
```

> **Interactive animation:** `code 42-q1`

2. Lemonade Change (Core)

A lemonade costs 5. Customers pay with 5, 10 or 20, in this order. You start without change. Return whether everyone can get the right change.

```text
[5, 5, 5, 10, 20] -> true      [5, 5, 10, 10, 20] -> false
```

<a id="42-easy-q2-keep-the-fives"></a>

#### 1. Keep the fives **T(N), S(1)**

Only the number of 5s and 10s matters. For a 20, prefer to give `10 + 5`: a 10 can only be used here, but a 5 is useful everywhere. So keep the flexible notes as long as possible.

```javascript
// Approach: Keep the fives
function lemonadeChange(bills) {
    let five = 0, ten = 0;
    for (const bill of bills) {
        if (bill === 5) {
            five++;
        } else if (bill === 10) {
            five--;
            ten++;
        } else if (ten > 0) {
            ten--;
            five--;
        } else {
            five -= 3;
        }
        if (five < 0) return false;
    }
    return true;
}

console.log(lemonadeChange([5, 5, 5, 10, 20]));  // true
console.log(lemonadeChange([5, 5, 10, 10, 20]));  // false

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - two counters
```

```python
# Approach: Keep the fives
def lemonade_change(bills):
    five = ten = 0
    for bill in bills:
        if bill == 5:
            five += 1
        elif bill == 10:
            five -= 1
            ten += 1
        elif ten > 0:
            ten -= 1
            five -= 1
        else:
            five -= 3
        if five < 0:
            return False
    return True

print(lemonade_change([5, 5, 5, 10, 20]))  # True
print(lemonade_change([5, 5, 10, 10, 20]))  # False

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - two counters
```

> **Interactive animation:** `code 42-q2`

3. Fractional Knapsack (Core)

Each item has a value and a weight, and you may take **parts** of an item. Return the largest value for a bag with the given capacity.

```text
values [60, 100, 120], weights [10, 20, 30], capacity 50 -> 240
```

<a id="42-easy-q3-best-value-per-weight-first"></a>

#### 1. Best value per weight first **T(N log N), S(N)**

Every unit of weight should be worth as much as possible. So sort by value per weight, take whole items while they fit, and fill the rest of the bag with a part of the next one.

```javascript
// Approach: Best value per weight first
function fractionalKnapsack(values, weights, capacity) {
    const order = values.map((v, i) => i);
    order.sort((a, b) => values[b] / weights[b] - values[a] / weights[a]);
    let total = 0;
    for (const i of order) {
        const take = Math.min(weights[i], capacity);
        total += (values[i] / weights[i]) * take;
        capacity -= take;
        if (capacity === 0) break;
    }
    return total;
}

console.log(fractionalKnapsack([60, 100, 120], [10, 20, 30], 50));  // 240
console.log(fractionalKnapsack([60, 100], [10, 20], 50));  // 160

// Time Complexity: O(N log N) - sorting dominates
// Space Complexity: O(N) - the sorted order
```

```python
# Approach: Best value per weight first
def fractional_knapsack(values, weights, capacity):
    order = sorted(range(len(values)), key=lambda i: -values[i] / weights[i])
    total = 0
    for i in order:
        take = min(weights[i], capacity)
        total += values[i] / weights[i] * take
        capacity -= take
        if capacity == 0:
            break
    return total

print(fractional_knapsack([60, 100, 120], [10, 20, 30], 50))  # 240.0
print(fractional_knapsack([60, 100], [10, 20], 50))  # 160.0

# Time Complexity: O(N log N) - sorting dominates
# Space Complexity: O(N) - the sorted order
```

> **Warning**
>
> If items cannot be cut, this greedy is wrong. That is the 0/1 knapsack, which needs dynamic programming.

> **Interactive animation:** `code 42-q3`

4. Jump Game - I (Core)

`nums[i]` is the longest jump from index `i`. You start at index 0. Return whether you can reach the last index.

```text
[2, 3, 1, 1, 4] -> true      [3, 2, 1, 0, 4] -> false
```

<a id="42-easy-q4-track-the-farthest-index"></a>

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

---

<a id="43-scheduling-and-interval-problems"></a>

## 43. Scheduling and Interval Problems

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

> **Analogy** 🍪
>
> **Picture it — one meeting room**
>
> Many people want the room. If you always give it to the meeting that ends first, the room is free again as early as possible. The length or the start of a meeting does not matter.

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

1. Shortest Job First (Core)

All jobs are ready at time 0 and run one after another. Return the smallest possible **average waiting time**, rounded down.

```text
[4, 3, 7, 1, 2] -> order 1, 2, 3, 4, 7: waits 0, 1, 3, 6, 10 -> 20 / 5 = 4
```

<a id="43-scheduling-and-interval-problems-q1-sort-by-duration"></a>

#### 1. Sort by duration **T(N log N), S(1)**

A job makes everybody behind it wait. So a long job should have as few jobs behind it as possible. Swapping two neighbours with the longer one in front always makes the sum smaller.

```javascript
// Approach: Sort by duration
function averageWait(jobs) {
    jobs.sort((a, b) => a - b);
    let time = 0, waiting = 0;
    for (const duration of jobs) {
        waiting += time;
        time += duration;
    }
    return Math.floor(waiting / jobs.length);
}

console.log(averageWait([4, 3, 7, 1, 2]));  // 4

// Time Complexity: O(N log N) - sorting dominates
// Space Complexity: O(1) - sorting in place
```

```python
# Approach: Sort by duration
def average_wait(jobs):
    jobs.sort()
    time = waiting = 0
    for duration in jobs:
        waiting += time
        time += duration
    return waiting // len(jobs)

print(average_wait([4, 3, 7, 1, 2]))  # 4

# Time Complexity: O(N log N) - sorting dominates
# Space Complexity: O(1) - sorting in place
```

> **Interactive animation:** `code 43-q1`

2. Job sequencing Problem (Core)

Each job takes one day, has a deadline and a profit that you get only if it is done in time. Return the number of jobs done and the largest profit.

```text
[deadline, profit]: [4,20], [1,10], [1,40], [1,30] -> [2, 60]
```

<a id="43-scheduling-and-interval-problems-q2-most-profit-first-latest-free-day"></a>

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

3. N meetings in one room (Core)

There is one room. Return how many meetings can take place. A meeting must start **after** the last one has ended.

```text
start [1, 3, 0, 5, 8, 5], end [2, 4, 6, 7, 9, 9] -> 4
```

<a id="43-scheduling-and-interval-problems-q3-sort-by-end-time"></a>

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

4. Non-overlapping Intervals (Core)

Return the smallest number of intervals to remove so that the rest do not overlap. Touching intervals are allowed.

```text
[1,2], [2,3], [3,4], [1,3] -> 1
```

<a id="43-scheduling-and-interval-problems-q4-keep-as-many-as-possible"></a>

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

5. Insert Interval (Core)

The intervals are sorted by start and do not overlap. Insert a new interval and merge where necessary.

```text
[1,3], [6,9] + [2,5] -> [1,5], [6,9]
```

<a id="43-scheduling-and-interval-problems-q5-before-overlapping-after"></a>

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

6. Merge Intervals (Core)

Merge all overlapping intervals.

```text
[1,3], [2,6], [8,10], [15,18] -> [1,6], [8,10], [15,18]
```

<a id="43-scheduling-and-interval-problems-q6-sort-by-start-compare-with-the-last"></a>

#### 1. Sort by start, compare with the last **T(N log N), S(N)**

After sorting by start, an interval can only overlap with the **last** one of the answer. If it starts before that one ends, make the end larger if needed. Otherwise it begins a new group.

```javascript
// Approach: Sort by start, compare with the last
function mergeIntervals(intervals) {
    intervals.sort((a, b) => a[0] - b[0]);
    const out = [];
    for (const [s, e] of intervals) {
        const last = out[out.length - 1];
        if (last && s <= last[1]) last[1] = Math.max(last[1], e);
        else out.push([s, e]);
    }
    return out;
}

console.log(mergeIntervals([[8, 10], [1, 3], [2, 6], [15, 18]]));  // [ [ 1, 6 ], [ 8, 10 ], [ 15, 18 ] ]
console.log(mergeIntervals([[1, 9], [2, 3]]));  // [ [ 1, 9 ] ]

// Time Complexity: O(N log N) - sorting dominates
// Space Complexity: O(N) - the answer
```

```python
# Approach: Sort by start, compare with the last
def merge_intervals(intervals):
    intervals.sort(key=lambda x: x[0])
    out = []
    for s, e in intervals:
        if out and s <= out[-1][1]:
            out[-1][1] = max(out[-1][1], e)
        else:
            out.append([s, e])
    return out

print(merge_intervals([[8, 10], [1, 3], [2, 6], [15, 18]]))  # [[1, 6], [8, 10], [15, 18]]
print(merge_intervals([[1, 9], [2, 3]]))  # [[1, 9]]

# Time Complexity: O(N log N) - sorting dominates
# Space Complexity: O(N) - the answer
```

> **Interactive animation:** `code 43-q6`

7. Minimum number of platforms required for a railway (Core)

Given arrival and departure times, return how many platforms the station needs so that no train waits. A train that arrives when another one leaves still needs its own platform.

```text
arrivals [900, 940, 950, 1100, 1500, 1800], departures [910, 1200, 1120, 1130, 1900, 2000] -> 3
```

<a id="43-scheduling-and-interval-problems-q7-count-overlaps-for-each-train"></a>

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

<a id="43-scheduling-and-interval-problems-q7-sweep-over-sorted-times"></a>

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

---

<a id="44-greedy-algorithms-hard"></a>

## 44. Greedy Algorithms: Hard

### Theory

The greedy idea is less visible here. Keep a **range of possibilities** instead of one value, or solve the problem from both sides and combine.

1. **Range of states**: if a symbol can mean several things, keep the smallest and the largest possible value.
2. **Two passes**: rules about the left and the right neighbour are easier one at a time.
3. **Levels**: "fewest jumps" is a breadth first search, but the levels are simple index ranges.

> **Analogy** 🍪
>
> **Picture it — a weather forecast**
>
> You do not know tomorrow's exact temperature, but you know it is between 10 and 15 degrees. Keeping the range is enough to answer "will it freeze?", without following every possible day.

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

> **Tip**
>
> If a rule looks in two directions, write one loop per direction and take the maximum of both results.

> **Key idea**
>
> Keep ranges, use two passes, or think in levels.

### Questions

1. Valid Parenthesis Checker (Pro)

`s` contains `(`, `)` and `*`. A star can be `(`, `)` or empty. Return whether `s` can be balanced.

```text
"(*))" -> true      "(*()" -> true      ")*(" -> false
```

<a id="44-greedy-algorithms-hard-q1-range-of-open-brackets"></a>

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

2. Candy (Pro)

Children stand in a row. Each gets at least one candy, and a child with a higher rating than a direct neighbour gets more candies than that neighbour. Return the smallest total.

```text
[1, 0, 2] -> 5   (2, 1, 2)      [1, 2, 2] -> 4   (1, 2, 1)
```

<a id="44-greedy-algorithms-hard-q2-two-passes"></a>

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

3. Jump Game II (Pro)

`nums[i]` is the longest jump from index `i`. The last index is always reachable. Return the smallest number of jumps.

```text
[2, 3, 1, 1, 4] -> 2   (0 -> 1 -> 4)
```

<a id="44-greedy-algorithms-hard-q3-jump-by-levels"></a>

#### 1. Jump by levels **T(N), S(1)**

All indexes that you can reach with `k` jumps form one range. While you walk through this range, note the farthest index that one more jump can reach. At the end of the range you must jump: count it, and the farthest index is the end of the next range.

```javascript
// Approach: Jump by levels
function minJumps(nums) {
    let jumps = 0, end = 0, farthest = 0;
    for (let i = 0; i < nums.length - 1; i++) {
        farthest = Math.max(farthest, i + nums[i]);
        if (i === end) {
            jumps++;
            end = farthest;
        }
    }
    return jumps;
}

console.log(minJumps([2, 3, 1, 1, 4]));  // 2
console.log(minJumps([1, 1, 1]));  // 2
console.log(minJumps([0]));  // 0

// Time Complexity: O(N) - one pass
// Space Complexity: O(1) - three numbers
```

```python
# Approach: Jump by levels
def min_jumps(nums):
    jumps = end = farthest = 0
    for i in range(len(nums) - 1):
        farthest = max(farthest, i + nums[i])
        if i == end:
            jumps += 1
            end = farthest
    return jumps

print(min_jumps([2, 3, 1, 1, 4]))  # 2
print(min_jumps([1, 1, 1]))  # 2
print(min_jumps([0]))  # 0

# Time Complexity: O(N) - one pass
# Space Complexity: O(1) - three numbers
```

> **Interactive animation:** `code 44-q3`

<a id="unit-11"></a>

## Unit 11 — Sliding Window / 2 Pointer

Two borders that only move forward turn many quadratic scans into linear ones.

---

<a id="45-pattern-and-template"></a>

## 45. Pattern and Template

### Theory

A window is a contiguous part of an array or string between two borders. Both borders only move forward, so all windows together cost linear time instead of quadratic.

- **All subarrays** `O(N^2)` <!-- bad -->
- **Sliding window** `O(N)` <!-- great -->
- **Extra memory** `small` <!-- good -->

<a id="45-pattern-and-template-theory-notes"></a>

#### Theory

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

<a id="45-pattern-and-template-when-does-a-window-work"></a>

#### When does a window work?

1. Making the window longer must push the condition in **one** direction only, for example "the sum never gets smaller".
2. With negative numbers this breaks: a longer window may have a smaller sum. Then use prefix sums with a map.
3. The state of the window must be easy to update: a sum, a counter per letter, the number of different items.

> **Analogy** 🪟
>
> **Picture it — a caterpillar**
>
> The head moves forward and eats. When it is too full, the tail follows until it is comfortable again. Neither end ever goes back, so the caterpillar crosses the branch only once.

> **Tip**
>
> Say the condition as a sentence: "the window has at most two different fruits". The `while` loop is the opposite of this sentence.

> **Warning**
>
> The loop inside the loop is not quadratic. `left` moves at most `N` times in the whole run.

> **Key idea**
>
> Right border grows, left border repairs. Measure when the window is valid.

---

<a id="46-constant-window"></a>

## 46. Constant Window

### Theory

The window has a fixed number of items. Often the window is hidden: here you take from both ends, so what is **left over** is the window.

1. **Slide**: add one item, remove one item. The size never changes.
2. **Turn the question around**: the largest sum outside is the total minus the smallest sum inside.

> **Analogy** 🪟
>
> **Picture it — eating a chocolate bar from both ends**
>
> You break off `k` pieces in total, some left, some right. The middle that remains is always one contiguous block of `n - k` pieces.

```javascript
function windowSums(nums, k) {
    const sums = [];
    let sum = 0;
    for (let i = 0; i < nums.length; i++) {
        sum += nums[i];
        if (i >= k) sum -= nums[i - k];
        if (i >= k - 1) sums.push(sum);
    }
    return sums;
}

console.log(windowSums([1, 4, 2, 10, 3], 3));  // [ 7, 16, 15 ]
```

```python
def window_sums(nums, k):
    sums = []
    total = 0
    for i in range(len(nums)):
        total += nums[i]
        if i >= k:
            total -= nums[i - k]
        if i >= k - 1:
            sums.append(total)
    return sums

print(window_sums([1, 4, 2, 10, 3], 3))  # [7, 16, 15]
```

> **Interactive animation:** `code 46-c1`

> **Tip**
>
> When a problem removes items from the ends, look at the part that stays.

> **Key idea**
>
> Fixed size: one in, one out.

### Questions

1. Maximum Points You Can Obtain from Cards (Core)

Cards lie in a row. Take exactly `k` cards, each time from the left or the right end. Return the largest sum.

```text
[1, 2, 3, 4, 5, 6, 1], k = 3 -> 12   (1 + 6 + 5)
```

<a id="46-constant-window-q1-exchange-left-cards-for-right-cards"></a>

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

---

<a id="47-longest-and-smallest-window-problems"></a>

## 47. Longest and Smallest Window Problems

### Theory

Six questions of the type "longest", and two of the type "shortest". The template stays, only the window state changes.

1. **State** for the window: a set, a counter, or the number of zeros.
2. **Longest**: repair while invalid, then measure.
3. **Shortest**: measure while valid, then shrink.

<a id="47-longest-and-smallest-window-problems-state-and-condition-for-each-problem"></a>

#### State and condition for each problem

1. No repeated letters: last position of each letter.
2. At most `k` zeros: number of zeros.
3. At most `k` different items: counter map, use its size.
4. At most `k` replacements: `length - highest count <= k`.
5. Contains all letters of `t`: number of letters still missing.

> **Analogy** 🪟
>
> **Picture it — a guest list**
>
> The window is a party. A new guest always comes in at the right door. If a rule is broken, guests leave through the left door until the rule holds again, in the order in which they came.

```javascript
function windowCounts(s, size) {
    const count = new Map(), sizes = [];
    for (let i = 0; i < s.length; i++) {
        count.set(s[i], (count.get(s[i]) ?? 0) + 1);
        if (i >= size) {
            const out = s[i - size];
            count.set(out, count.get(out) - 1);
            if (count.get(out) === 0) count.delete(out);
        }
        sizes.push(count.size);
    }
    return sizes;
}

console.log(windowCounts("aabac", 3));  // [ 1, 1, 2, 2, 3 ]
```

```python
def window_counts(s, size):
    count, sizes = {}, []
    for i in range(len(s)):
        count[s[i]] = count.get(s[i], 0) + 1
        if i >= size:
            out = s[i - size]
            count[out] -= 1
            if count[out] == 0:
                del count[out]
        sizes.append(len(count))
    return sizes

print(window_counts("aabac", 3))  # [1, 1, 2, 2, 3]
```

> **Interactive animation:** `code 47-c1`

> **Tip**
>
> Delete a key when its count is `0`. Only then the size of the map is the number of different items.

> **Warning**
>
> For "shortest", start the answer with infinity and check at the end whether it was ever changed.

> **Key idea**
>
> One sentence for the condition, one variable or map for the state.

### Questions

1. Longest Substring Without Repeating Characters (Core)

Return the length of the longest substring in which no letter appears twice.

```text
"abcabcbb" -> 3   ("abc")
```

<a id="47-longest-and-smallest-window-problems-q1-jump-behind-the-last-position"></a>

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

2. Max Consecutive Ones III (Core)

You may flip at most `k` zeros to ones. Return the length of the longest run of ones.

```text
[1, 1, 0, 0, 1, 1, 1, 0], k = 1 -> 4
```

<a id="47-longest-and-smallest-window-problems-q2-at-most-k-zeros-in-the-window"></a>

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

3. Fruit Into Baskets (Core)

Trees stand in a row, each with one type of fruit. You have two baskets, each for one type. Start anywhere, take one fruit from every tree going right, and stop when a third type appears. Return the largest number of fruits.

```text
[1, 2, 3, 2, 2] -> 4   (2, 3, 2, 2)
```

<a id="47-longest-and-smallest-window-problems-q3-at-most-two-different-types"></a>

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

4. Longest Substring With At Most K Distinct Characters (Pro)

Return the length of the longest substring with at most `k` different letters.

```text
"aababbcaacc", k = 2 -> 6   ("aababb")
```

<a id="47-longest-and-smallest-window-problems-q4-counter-map-with-a-limit"></a>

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

5. Longest Repeating Character Replacement (Pro)

You may replace at most `k` letters. Return the length of the longest substring that can consist of one repeated letter.

```text
"AABABBA", k = 1 -> 4   ("AABA" -> "AAAA")
```

<a id="47-longest-and-smallest-window-problems-q5-keep-the-most-frequent-letter"></a>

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

6. Minimum Window Substring (Pro)

Return the shortest substring of `s` that contains all letters of `t`, including repeated ones. Return `""` if there is none.

```text
s = "ADOBECODEBANC", t = "ABC" -> "BANC"
```

<a id="47-longest-and-smallest-window-problems-q6-count-the-missing-letters"></a>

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

7. Minimum Window Subsequence (Pro)

Return the shortest substring of `s` that contains `t` as a **subsequence**: all letters in the same order, with gaps allowed. If several are equally short, return the first.

```text
s = "abcdebdde", t = "bde" -> "bcde"
```

<a id="47-longest-and-smallest-window-problems-q7-forward-to-find-backward-to-shrink"></a>

#### 1. Forward to find, backward to shrink **T(N * M), S(1)**

Go forward and match the letters of `t` in order. When `t` is complete, you know the end. Now go **backward** from there and match `t` from its last letter: this gives the latest possible start. Then continue the search one step behind this start.

```javascript
// Approach: Forward to find, backward to shrink
function minSubsequenceWindow(s, t) {
    let best = "", i = 0, j = 0;
    while (i < s.length) {
        if (s[i] === t[j]) j++;
        if (j === t.length) {
            const end = i + 1;
            while (j > 0) {
                if (s[i] === t[j - 1]) j--;
                i--;
            }
            i++;
            if (best === "" || end - i < best.length) best = s.slice(i, end);
        }
        i++;
    }
    return best;
}

console.log(minSubsequenceWindow("abcdebdde", "bde"));  // bcde
console.log(minSubsequenceWindow("abc", "x") === "");  // true

// Time Complexity: O(N * M) - for each end, the way back may be long
// Space Complexity: O(1) - two positions
```

```python
# Approach: Forward to find, backward to shrink
def min_subsequence_window(s, t):
    best, i, j = "", 0, 0
    while i < len(s):
        if s[i] == t[j]:
            j += 1
        if j == len(t):
            end = i + 1
            while j > 0:
                if s[i] == t[j - 1]:
                    j -= 1
                i -= 1
            i += 1
            if best == "" or end - i < len(best):
                best = s[i:end]
        i += 1
    return best

print(min_subsequence_window("abcdebdde", "bde"))  # bcde
print(min_subsequence_window("abc", "x") == "")  # True

# Time Complexity: O(N * M) - for each end, the way back may be long
# Space Complexity: O(1) - two positions
```

> **Interactive animation:** `code 47-q7`

---

<a id="48-counting-subarrays-substrings-problems"></a>

## 48. Counting Subarrays / Substrings Problems

### Theory

Now you count windows instead of measuring them. Two ideas do the work.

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

> **Analogy** 🪟
>
> **Picture it — counting people by age**
>
> It is hard to count everybody who is exactly 30 in a list that only says "at most". But "at most 30" minus "at most 29" gives the number at once.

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

<a id="48-counting-subarrays-substrings-problems-q1-smallest-last-position"></a>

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

<a id="48-counting-subarrays-substrings-problems-q2-at-most-goal-minus-at-most-goal-1"></a>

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

<a id="48-counting-subarrays-substrings-problems-q3-the-same-problem-with-odd-numbers"></a>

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

4. Subarrays with K Different Integers (Pro)

Return how many subarrays have exactly `k` different numbers.

```text
[1, 2, 1, 2, 3], k = 2 -> 7
```

<a id="48-counting-subarrays-substrings-problems-q4-at-most-k-different-minus-at-most-k-1"></a>

#### 1. At most k different minus at most k - 1 **T(N), S(N)**

The window "at most `k` different" comes from the fruit problem. Count all windows that end at each position, once for `k` and once for `k - 1`.

```javascript
// Approach: At most k different minus at most k - 1
function exactlyDistinct(nums, k) {
    const atMost = (limit) => {
        const seen = new Map();
        let left = 0, count = 0;
        for (let right = 0; right < nums.length; right++) {
            seen.set(nums[right], (seen.get(nums[right]) ?? 0) + 1);
            while (seen.size > limit) {
                const x = nums[left++];
                seen.set(x, seen.get(x) - 1);
                if (seen.get(x) === 0) seen.delete(x);
            }
            count += right - left + 1;
        }
        return count;
    };
    return atMost(k) - atMost(k - 1);
}

console.log(exactlyDistinct([1, 2, 1, 2, 3], 2));  // 7
console.log(exactlyDistinct([1, 2, 1, 3, 4], 3));  // 3

// Time Complexity: O(N) - two window passes
// Space Complexity: O(N) - one counter per different number
```

```python
# Approach: At most k different minus at most k - 1
def exactly_distinct(nums, k):
    def at_most(limit):
        seen = {}
        left = count = 0
        for right in range(len(nums)):
            seen[nums[right]] = seen.get(nums[right], 0) + 1
            while len(seen) > limit:
                x = nums[left]
                left += 1
                seen[x] -= 1
                if seen[x] == 0:
                    del seen[x]
            count += right - left + 1
        return count

    return at_most(k) - at_most(k - 1)

print(exactly_distinct([1, 2, 1, 2, 3], 2))  # 7
print(exactly_distinct([1, 2, 1, 3, 4], 3))  # 3

# Time Complexity: O(N) - two window passes
# Space Complexity: O(N) - one counter per different number
```

> **Interactive animation:** `code 48-q4`

<a id="unit-12"></a>

## Unit 12 — Stack / Queues

Last in, first out and first in, first out, plus the monotonic stack that finds the nearest larger value.

---

<a id="49-implementation"></a>

## 49. Implementation

### Theory

A stack gives back the newest item first, a queue the oldest item first. Both are simple ideas, and you can build each of them from almost any other structure.

- **push / pop** `O(1)` <!-- great -->
- **enqueue / dequeue** `O(1)` <!-- great -->
- **peek** `O(1)` <!-- great -->
- **search** `O(N)` <!-- bad -->

<a id="49-implementation-implementation-using-different-ds"></a>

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

> **Analogy** 🥞
>
> **Picture it — plates and a ticket line**
>
> A stack is a pile of plates: you put one on top and take the top one. A queue is the line at a ticket window: who came first is served first.

> **Tip**
>
> Decide what the empty case returns before you write code. In this topic it is `-1`.

> **Warning**
>
> `array.shift()` in JavaScript and `list.pop(0)` in Python move all other items. For a queue in a big loop, use an index, a linked list, or a `deque`.

> **Key idea**
>
> Stack: one open end. Queue: in at the back, out at the front.

### Questions

1. Implement Stack using Arrays (Core)

Build a stack with `push`, `pop`, `top` and `isEmpty` on an array.

```text
push 5, push 10, top -> 10, pop -> 10, isEmpty -> false
```

<a id="49-implementation-q1-one-index-for-the-top"></a>

#### 1. One index for the top **T(1), S(N)**

`topIndex` points to the last item, and `-1` means empty. A push moves it up and writes; a pop reads and moves it down. The old value may stay in the array, because nobody can reach it.

```javascript
// Approach: One index for the top
class ArrayStack {
    constructor() { this.items = []; this.topIndex = -1; }
    push(x) {
        this.topIndex++;
        this.items[this.topIndex] = x;
    }
    pop() {
        if (this.isEmpty()) return -1;
        const x = this.items[this.topIndex];
        this.topIndex--;
        return x;
    }
    top() { return this.isEmpty() ? -1 : this.items[this.topIndex]; }
    isEmpty() { return this.topIndex === -1; }
}

const s = new ArrayStack();
s.push(5);
s.push(10);
console.log([s.top(), s.pop(), s.isEmpty(), s.pop(), s.pop()]);  // [ 10, 10, false, 5, -1 ]

// Time Complexity: O(1) - per operation
// Space Complexity: O(N) - the array
```

```python
# Approach: One index for the top
class ArrayStack:
    def __init__(self):
        self.items = []
        self.top_index = -1

    def push(self, x):
        self.top_index += 1
        if self.top_index == len(self.items):
            self.items.append(x)
        else:
            self.items[self.top_index] = x

    def pop(self):
        if self.is_empty():
            return -1
        x = self.items[self.top_index]
        self.top_index -= 1
        return x

    def top(self):
        return -1 if self.is_empty() else self.items[self.top_index]

    def is_empty(self):
        return self.top_index == -1

s = ArrayStack()
s.push(5)
s.push(10)
print([s.top(), s.pop(), s.is_empty(), s.pop(), s.pop()])  # [10, 10, False, 5, -1]

# Time Complexity: O(1) - per operation
# Space Complexity: O(N) - the array
```

> **Interactive animation:** `code 49-q1`

2. Implement Queue using Arrays (Core)

Build a queue with a fixed array of size `capacity`.

```text
capacity 3: push 1, 2, 3, pop -> 1, push 4 fits again
```

<a id="49-implementation-q2-circular-array"></a>

#### 1. Circular array **T(1), S(N)**

Keep the index of the front and the number of items. The place for a new item is `(front + size) % capacity`. The remainder lets the queue continue at index 0, so freed places are used again.

```javascript
// Approach: Circular array
class ArrayQueue {
    constructor(capacity) { this.items = Array(capacity).fill(null); this.front = 0; this.size = 0; }
    push(x) {
        if (this.size === this.items.length) return false;
        const back = (this.front + this.size) % this.items.length;
        this.items[back] = x;
        this.size++;
        return true;
    }
    pop() {
        if (this.size === 0) return -1;
        const x = this.items[this.front];
        this.items[this.front] = null;
        this.front = (this.front + 1) % this.items.length;
        this.size--;
        return x;
    }
}

const q = new ArrayQueue(3);
q.push(1); q.push(2); q.push(3);
const full = q.push(9);
const first = q.pop();
q.push(4);
console.log([full, first, q.pop(), q.pop(), q.pop(), q.pop()]);  // [ false, 1, 2, 3, 4, -1 ]

// Time Complexity: O(1) - per operation
// Space Complexity: O(N) - the array
```

```python
# Approach: Circular array
class ArrayQueue:
    def __init__(self, capacity):
        self.items = [None] * capacity
        self.front = 0
        self.size = 0

    def push(self, x):
        if self.size == len(self.items):
            return False
        back = (self.front + self.size) % len(self.items)
        self.items[back] = x
        self.size += 1
        return True

    def pop(self):
        if self.size == 0:
            return -1
        x = self.items[self.front]
        self.items[self.front] = None
        self.front = (self.front + 1) % len(self.items)
        self.size -= 1
        return x

q = ArrayQueue(3)
q.push(1)
q.push(2)
q.push(3)
full = q.push(9)
first = q.pop()
q.push(4)
print([full, first, q.pop(), q.pop(), q.pop(), q.pop()])  # [False, 1, 2, 3, 4, -1]

# Time Complexity: O(1) - per operation
# Space Complexity: O(N) - the array
```

> **Interactive animation:** `code 49-q2`

3. Implement Stack using Queue (Core)

Build a stack that uses only queue operations: add at the back, remove at the front.

```text
push 1, 2, 3 -> queue holds 3, 2, 1
```

<a id="49-implementation-q3-rotate-after-every-push"></a>

#### 1. Rotate after every push **T(N), S(N)**

After adding the new item, move all older items from the front to the back. The newest item is then at the front, where the queue removes. So the queue always holds the stack order.

```javascript
// Approach: Rotate after every push
class QueueStack {
    constructor() { this.queue = []; }
    push(x) {
        this.queue.push(x);
        for (let i = 1; i < this.queue.length; i++) {
            this.queue.push(this.queue.shift());
        }
    }
    pop() { return this.queue.length ? this.queue.shift() : -1; }
    top() { return this.queue.length ? this.queue[0] : -1; }
}

const s = new QueueStack();
s.push(1);
s.push(2);
s.push(3);
console.log([s.top(), s.pop(), s.pop(), s.pop(), s.pop()]);  // [ 3, 3, 2, 1, -1 ]

// Time Complexity: O(N) - push is linear, pop and top are constant
// Space Complexity: O(N) - the queue
```

```python
# Approach: Rotate after every push
from collections import deque

class QueueStack:
    def __init__(self):
        self.queue = deque()

    def push(self, x):
        self.queue.append(x)
        for _ in range(len(self.queue) - 1):
            self.queue.append(self.queue.popleft())

    def pop(self):
        return self.queue.popleft() if self.queue else -1

    def top(self):
        return self.queue[0] if self.queue else -1

s = QueueStack()
s.push(1)
s.push(2)
s.push(3)
print([s.top(), s.pop(), s.pop(), s.pop(), s.pop()])  # [3, 3, 2, 1, -1]

# Time Complexity: O(N) - push is linear, pop and top are constant
# Space Complexity: O(N) - the queue
```

> **Interactive animation:** `code 49-q3`

4. Implement Queue using Stack (Core)

Build a queue from two stacks.

```text
push 1, push 2, pop -> 1, push 3, pop -> 2
```

<a id="49-implementation-q4-pour-only-when-needed"></a>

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

5. Implement stack using Linkedlist (Core)

Build a stack with linked nodes.

```text
push 3, push 7, pop -> 7, top -> 3
```

<a id="49-implementation-q5-the-head-is-the-top"></a>

#### 1. The head is the top **T(1), S(N)**

Inserting and deleting at the head of a list takes one step. So the head is the top of the stack, and there is no size limit.

```javascript
// Approach: The head is the top
class Node {
    constructor(val, next) { this.val = val; this.next = next; }
}

class LinkedStack {
    constructor() { this.head = null; }
    push(x) { this.head = new Node(x, this.head); }
    pop() {
        if (!this.head) return -1;
        const x = this.head.val;
        this.head = this.head.next;
        return x;
    }
    top() { return this.head ? this.head.val : -1; }
}

const s = new LinkedStack();
s.push(3);
s.push(7);
console.log([s.pop(), s.top(), s.pop(), s.pop()]);  // [ 7, 3, 3, -1 ]

// Time Complexity: O(1) - per operation
// Space Complexity: O(N) - one node per item
```

```python
# Approach: The head is the top
class Node:
    def __init__(self, val, next):
        self.val = val
        self.next = next

class LinkedStack:
    def __init__(self):
        self.head = None

    def push(self, x):
        self.head = Node(x, self.head)

    def pop(self):
        if not self.head:
            return -1
        x = self.head.val
        self.head = self.head.next
        return x

    def top(self):
        return self.head.val if self.head else -1

s = LinkedStack()
s.push(3)
s.push(7)
print([s.pop(), s.top(), s.pop(), s.pop()])  # [7, 3, 3, -1]

# Time Complexity: O(1) - per operation
# Space Complexity: O(N) - one node per item
```

> **Interactive animation:** `code 49-q5`

6. Implement queue using Linkedlist (Core)

Build a queue with linked nodes.

```text
push 3, push 7, pop -> 3, pop -> 7
```

<a id="49-implementation-q6-remove-at-the-head-add-at-the-tail"></a>

#### 1. Remove at the head, add at the tail **T(1), S(N)**

Keep two references. Adding behind the tail and removing the head both take one step. When the last item leaves, the tail must become `null` too.

```javascript
// Approach: Remove at the head, add at the tail
class Node {
    constructor(val) { this.val = val; this.next = null; }
}

class LinkedQueue {
    constructor() { this.head = null; this.tail = null; }
    push(x) {
        const node = new Node(x);
        if (this.tail) this.tail.next = node;
        else this.head = node;
        this.tail = node;
    }
    pop() {
        if (!this.head) return -1;
        const x = this.head.val;
        this.head = this.head.next;
        if (!this.head) this.tail = null;
        return x;
    }
}

const q = new LinkedQueue();
q.push(3);
q.push(7);
const out = [q.pop(), q.pop(), q.pop()];
q.push(9);
console.log([...out, q.pop()]);  // [ 3, 7, -1, 9 ]

// Time Complexity: O(1) - per operation
// Space Complexity: O(N) - one node per item
```

```python
# Approach: Remove at the head, add at the tail
class Node:
    def __init__(self, val):
        self.val = val
        self.next = None

class LinkedQueue:
    def __init__(self):
        self.head = None
        self.tail = None

    def push(self, x):
        node = Node(x)
        if self.tail:
            self.tail.next = node
        else:
            self.head = node
        self.tail = node

    def pop(self):
        if not self.head:
            return -1
        x = self.head.val
        self.head = self.head.next
        if not self.head:
            self.tail = None
        return x

q = LinkedQueue()
q.push(3)
q.push(7)
out = [q.pop(), q.pop(), q.pop()]
q.push(9)
print(out + [q.pop()])  # [3, 7, -1, 9]

# Time Complexity: O(1) - per operation
# Space Complexity: O(N) - one node per item
```

> **Interactive animation:** `code 49-q6`

7. Balanced Parentheses (Core)

`s` contains `()[]{}`. Return whether every bracket is closed by the same kind in the right order.

```text
"{[()]}" -> true      "([)]" -> false
```

<a id="49-implementation-q7-stack-of-open-brackets"></a>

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

---

<a id="50-prefix-infix-and-postfix-conversions"></a>

## 50. Prefix, Infix and Postfix Conversions

### Theory

There are three ways to write an expression. **Infix** `a+b` is for people; **prefix** `+ab` and **postfix** `ab+` need no brackets and no priorities, so they are easy for a computer.

1. **From infix**: a stack holds the operators that are still waiting. An operator leaves the stack when a weaker one, or an equally strong one, arrives.
2. **From postfix**: read from the **left**. An operator takes the last two results from the stack.
3. **From prefix**: read from the **right**. The first item you take is then the left operand.
4. **Priority**: `^` before `*` and `/` before `+` and `-`. `^` groups from the right: `a^b^c = a^(b^c)`.

```text
infix     (a+b)*c
prefix    *+abc
postfix   ab+c*
```

> **Analogy** 🥞
>
> **Picture it — a waiting room for operators**
>
> Operands walk straight through. Operators sit down and wait for their right operand. When a less important operator comes in, all more important ones must leave first.

```javascript
function evaluatePostfix(tokens) {
    const stack = [];
    const apply = { "+": (a, b) => a + b, "-": (a, b) => a - b, "*": (a, b) => a * b };
    for (const t of tokens) {
        if (t in apply) {
            const b = stack.pop(), a = stack.pop();
            stack.push(apply[t](a, b));
        } else {
            stack.push(Number(t));
        }
    }
    return stack[0];
}

console.log(evaluatePostfix(["2", "3", "+", "4", "*"]));  // 20
```

```python
def evaluate_postfix(tokens):
    stack = []
    apply = {"+": lambda a, b: a + b, "-": lambda a, b: a - b, "*": lambda a, b: a * b}
    for t in tokens:
        if t in apply:
            b = stack.pop()
            a = stack.pop()
            stack.append(apply[t](a, b))
        else:
            stack.append(int(t))
    return stack[0]

print(evaluate_postfix(["2", "3", "+", "4", "*"]))  # 20
```

> **Interactive animation:** `code 50-c1`

> **Tip**
>
> For the four conversions between prefix and postfix, the stack holds **finished texts**, not single letters.

> **Warning**
>
> The order of the two operands matters. In postfix the first item you take is the **right** operand.

> **Key idea**
>
> Infix needs an operator stack. The other forms need an operand stack and only differ in the reading direction.

### Questions

1. Infix to Postfix Conversion (Core)

Convert an infix expression to postfix.

```text
"a+b*(c^d-e)" -> "abcd^e-*+"
```

<a id="50-prefix-infix-and-postfix-conversions-q1-operator-stack"></a>

#### 1. Operator stack **T(N), S(N)**

Letters go straight to the output. An operator first sends all stronger **or equal** operators from the stack to the output, then waits itself. For `^`, only stronger ones leave, because it groups from the right. A `(` waits like a wall, and a `)` empties the stack down to it.

```javascript
// Approach: Operator stack
function infixToPostfix(s) {
    const level = { "+": 1, "-": 1, "*": 2, "/": 2, "^": 3 };
    const stack = [];
    let out = "";
    for (const ch of s) {
        if (ch === "(") {
            stack.push(ch);
        } else if (ch === ")") {
            while (stack[stack.length - 1] !== "(") out += stack.pop();
            stack.pop();
        } else if (ch in level) {
            while (stack.length && (level[stack[stack.length - 1]] > level[ch]
                || (level[stack[stack.length - 1]] === level[ch] && ch !== "^"))) out += stack.pop();
            stack.push(ch);
        } else {
            out += ch;
        }
    }
    while (stack.length) out += stack.pop();
    return out;
}

console.log(infixToPostfix("a+b*(c^d-e)"));  // abcd^e-*+
console.log(infixToPostfix("a-b-c"));  // ab-c-
console.log(infixToPostfix("a^b^c"));  // abc^^

// Time Complexity: O(N) - every symbol is pushed and popped at most once
// Space Complexity: O(N) - the operator stack
```

```python
# Approach: Operator stack
def infix_to_postfix(s):
    level = {"+": 1, "-": 1, "*": 2, "/": 2, "^": 3}
    stack, out = [], ""
    for ch in s:
        if ch == "(":
            stack.append(ch)
        elif ch == ")":
            while stack[-1] != "(":
                out += stack.pop()
            stack.pop()
        elif ch in level:
            while stack and (level.get(stack[-1], 0) > level[ch]
                             or (level.get(stack[-1], 0) == level[ch] and ch != "^")):
                out += stack.pop()
            stack.append(ch)
        else:
            out += ch
    while stack:
        out += stack.pop()
    return out

print(infix_to_postfix("a+b*(c^d-e)"))  # abcd^e-*+
print(infix_to_postfix("a-b-c"))  # ab-c-
print(infix_to_postfix("a^b^c"))  # abc^^

# Time Complexity: O(N) - every symbol is pushed and popped at most once
# Space Complexity: O(N) - the operator stack
```

> **Interactive animation:** `code 50-q1`

2. Infix to Prefix Conversion (Core)

Convert an infix expression to prefix.

```text
"(a+b)*c-d" -> "-*+abcd"
```

<a id="50-prefix-infix-and-postfix-conversions-q2-read-from-the-right"></a>

#### 1. Read from the right **T(N), S(N)**

Prefix is the mirror image of postfix. So read the text from the right, swap the roles of the brackets, and turn the result around at the end. The rule for equal operators is mirrored too: only **stronger** ones leave the stack, except for `^`, where equal ones leave as well.

```javascript
// Approach: Read from the right
function infixToPrefix(s) {
    const level = { "+": 1, "-": 1, "*": 2, "/": 2, "^": 3 };
    const stack = [], out = [];
    for (let i = s.length - 1; i >= 0; i--) {
        const ch = s[i];
        if (ch === ")") {
            stack.push(ch);
        } else if (ch === "(") {
            while (stack[stack.length - 1] !== ")") out.push(stack.pop());
            stack.pop();
        } else if (ch in level) {
            while (stack.length && (level[stack[stack.length - 1]] > level[ch]
                || (level[stack[stack.length - 1]] === level[ch] && ch === "^"))) out.push(stack.pop());
            stack.push(ch);
        } else {
            out.push(ch);
        }
    }
    while (stack.length) out.push(stack.pop());
    return out.reverse().join("");
}

console.log(infixToPrefix("(a+b)*c-d"));  // -*+abcd
console.log(infixToPrefix("a-b-c"));  // --abc
console.log(infixToPrefix("a^b^c"));  // ^a^bc

// Time Complexity: O(N) - every symbol is pushed and popped at most once
// Space Complexity: O(N) - the operator stack
```

```python
# Approach: Read from the right
def infix_to_prefix(s):
    level = {"+": 1, "-": 1, "*": 2, "/": 2, "^": 3}
    stack, out = [], []
    for i in range(len(s) - 1, -1, -1):
        ch = s[i]
        if ch == ")":
            stack.append(ch)
        elif ch == "(":
            while stack[-1] != ")":
                out.append(stack.pop())
            stack.pop()
        elif ch in level:
            while stack and (level.get(stack[-1], 0) > level[ch]
                             or (level.get(stack[-1], 0) == level[ch] and ch == "^")):
                out.append(stack.pop())
            stack.append(ch)
        else:
            out.append(ch)
    while stack:
        out.append(stack.pop())
    return "".join(out[::-1])

print(infix_to_prefix("(a+b)*c-d"))  # -*+abcd
print(infix_to_prefix("a-b-c"))  # --abc
print(infix_to_prefix("a^b^c"))  # ^a^bc

# Time Complexity: O(N) - every symbol is pushed and popped at most once
# Space Complexity: O(N) - the operator stack
```

> **Interactive animation:** `code 50-q2`

3. Prefix to Infix Conversion (Core)

Convert a prefix expression to a fully bracketed infix expression.

```text
"*+ab-cd" -> "((a+b)*(c-d))"
```

<a id="50-prefix-infix-and-postfix-conversions-q3-read-from-the-right-join-two-texts"></a>

#### 1. Read from the right, join two texts **T(N^2), S(N)**

From the right, both operands of an operator are ready when you arrive at it. Take two texts from the stack: the **first** one is the left operand. Put brackets around the result and push it back.

```javascript
// Approach: Read from the right, join two texts
function prefixToInfix(s) {
    const stack = [];
    for (let i = s.length - 1; i >= 0; i--) {
        if (/[a-z0-9]/i.test(s[i])) {
            stack.push(s[i]);
        } else {
            const left = stack.pop(), right = stack.pop();
            stack.push(`(${left}${s[i]}${right})`);
        }
    }
    return stack[0];
}

console.log(prefixToInfix("*+ab-cd"));  // ((a+b)*(c-d))

// Time Complexity: O(N^2) - joining texts copies them
// Space Complexity: O(N) - the stack of texts
```

```python
# Approach: Read from the right, join two texts
def prefix_to_infix(s):
    stack = []
    for i in range(len(s) - 1, -1, -1):
        if s[i].isalnum():
            stack.append(s[i])
        else:
            left = stack.pop()
            right = stack.pop()
            stack.append(f"({left}{s[i]}{right})")
    return stack[0]

print(prefix_to_infix("*+ab-cd"))  # ((a+b)*(c-d))

# Time Complexity: O(N^2) - joining texts copies them
# Space Complexity: O(N) - the stack of texts
```

> **Interactive animation:** `code 50-q3`

4. Prefix to Postfix Conversion (Core)

Convert a prefix expression to postfix.

```text
"*+ab-cd" -> "ab+cd-*"
```

<a id="50-prefix-infix-and-postfix-conversions-q4-read-from-the-right-operator-last"></a>

#### 1. Read from the right, operator last **T(N^2), S(N)**

Exactly the last solution, only the text is put together differently: left, right, operator. No brackets are needed.

```javascript
// Approach: Read from the right, operator last
function prefixToPostfix(s) {
    const stack = [];
    for (let i = s.length - 1; i >= 0; i--) {
        if (/[a-z0-9]/i.test(s[i])) {
            stack.push(s[i]);
        } else {
            const left = stack.pop(), right = stack.pop();
            stack.push(left + right + s[i]);
        }
    }
    return stack[0];
}

console.log(prefixToPostfix("*+ab-cd"));  // ab+cd-*

// Time Complexity: O(N^2) - joining texts copies them
// Space Complexity: O(N) - the stack of texts
```

```python
# Approach: Read from the right, operator last
def prefix_to_postfix(s):
    stack = []
    for i in range(len(s) - 1, -1, -1):
        if s[i].isalnum():
            stack.append(s[i])
        else:
            left = stack.pop()
            right = stack.pop()
            stack.append(left + right + s[i])
    return stack[0]

print(prefix_to_postfix("*+ab-cd"))  # ab+cd-*

# Time Complexity: O(N^2) - joining texts copies them
# Space Complexity: O(N) - the stack of texts
```

> **Interactive animation:** `code 50-q4`

5. Postfix to Infix Conversion (Core)

Convert a postfix expression to a fully bracketed infix expression.

```text
"ab+cd-*" -> "((a+b)*(c-d))"
```

<a id="50-prefix-infix-and-postfix-conversions-q5-read-from-the-left-join-two-texts"></a>

#### 1. Read from the left, join two texts **T(N^2), S(N)**

From the left, both operands are ready when the operator comes. The top of the stack is the operand that was read last, so it is the **right** one.

```javascript
// Approach: Read from the left, join two texts
function postfixToInfix(s) {
    const stack = [];
    for (const ch of s) {
        if (/[a-z0-9]/i.test(ch)) {
            stack.push(ch);
        } else {
            const right = stack.pop(), left = stack.pop();
            stack.push(`(${left}${ch}${right})`);
        }
    }
    return stack[0];
}

console.log(postfixToInfix("ab+cd-*"));  // ((a+b)*(c-d))

// Time Complexity: O(N^2) - joining texts copies them
// Space Complexity: O(N) - the stack of texts
```

```python
# Approach: Read from the left, join two texts
def postfix_to_infix(s):
    stack = []
    for ch in s:
        if ch.isalnum():
            stack.append(ch)
        else:
            right = stack.pop()
            left = stack.pop()
            stack.append(f"({left}{ch}{right})")
    return stack[0]

print(postfix_to_infix("ab+cd-*"))  # ((a+b)*(c-d))

# Time Complexity: O(N^2) - joining texts copies them
# Space Complexity: O(N) - the stack of texts
```

> **Interactive animation:** `code 50-q5`

6. Postfix to Prefix Conversion (Core)

Convert a postfix expression to prefix.

```text
"ab+cd-*" -> "*+ab-cd"
```

<a id="50-prefix-infix-and-postfix-conversions-q6-read-from-the-left-operator-first"></a>

#### 1. Read from the left, operator first **T(N^2), S(N)**

The same loop again. The text is now operator, left, right.

```javascript
// Approach: Read from the left, operator first
function postfixToPrefix(s) {
    const stack = [];
    for (const ch of s) {
        if (/[a-z0-9]/i.test(ch)) {
            stack.push(ch);
        } else {
            const right = stack.pop(), left = stack.pop();
            stack.push(ch + left + right);
        }
    }
    return stack[0];
}

console.log(postfixToPrefix("ab+cd-*"));  // *+ab-cd

// Time Complexity: O(N^2) - joining texts copies them
// Space Complexity: O(N) - the stack of texts
```

```python
# Approach: Read from the left, operator first
def postfix_to_prefix(s):
    stack = []
    for ch in s:
        if ch.isalnum():
            stack.append(ch)
        else:
            right = stack.pop()
            left = stack.pop()
            stack.append(ch + left + right)
    return stack[0]

print(postfix_to_prefix("ab+cd-*"))  # *+ab-cd

# Time Complexity: O(N^2) - joining texts copies them
# Space Complexity: O(N) - the stack of texts
```

> **Interactive animation:** `code 50-q6`

---

<a id="51-monotonic-stack"></a>

## 51. Monotonic Stack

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

> **Analogy** 🥞
>
> **Picture it — people in a line looking forward**
>
> A tall person hides all shorter people in front of them from those behind. When somebody tall arrives, the shorter ones who were waiting become unimportant: nobody will ever see them again.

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

> **Tip**
>
> Store **indexes** in the stack, not values. From an index you get the value and also the distance.

> **Warning**
>
> With equal values, decide between `<` and `<=`. In counting problems use a strict comparison on one side and a non-strict one on the other, or you count twice.

> **Key idea**
>
> If a newer item is better in every way, the older one can go. The one who removes you is your answer.

### Questions

1. Next Greater Element (Core)

For each item return the first larger item to its right, or `-1`.

```text
[1, 3, 2, 4] -> [3, 4, 4, -1]
```

<a id="51-monotonic-stack-q1-look-to-the-right"></a>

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

<a id="51-monotonic-stack-q1-falling-stack"></a>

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

<a id="51-monotonic-stack-q2-walk-around-twice"></a>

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

3. Asteroid Collision (Core)

Each number is an asteroid: the size is the absolute value, plus flies right, minus flies left, all at the same speed. When two meet, the smaller one explodes; equal ones both explode. Return what is left.

```text
[5, 10, -5] -> [5, 10]      [8, -8] -> []      [10, 2, -5] -> [10]
```

<a id="51-monotonic-stack-q3-stack-of-survivors"></a>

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

4. Sum of Subarray Minimums (Core)

Return the sum of the minimum of every subarray, modulo `10^9 + 7`.

```text
[3, 1, 2, 5] -> 18
```

<a id="51-monotonic-stack-q4-all-subarrays"></a>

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

<a id="51-monotonic-stack-q4-contribution-of-each-item"></a>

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

<a id="51-monotonic-stack-q5-sum-of-maximums-minus-sum-of-minimums"></a>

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

<a id="51-monotonic-stack-q6-rising-stack-of-digits"></a>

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

7. Next Smaller Element (Core)

For each item return the first smaller item to its right, or `-1`.

```text
[4, 8, 5, 2, 25] -> [2, 5, 2, -1, -1]
```

<a id="51-monotonic-stack-q7-rising-stack"></a>

#### 1. Rising stack **T(N), S(N)**

The mirror image of "next greater": a new item answers all **larger** items at the top of the stack.

```javascript
// Approach: Rising stack
function nextSmaller(nums) {
    const out = Array(nums.length).fill(-1);
    const stack = [];
    for (let i = 0; i < nums.length; i++) {
        while (stack.length && nums[stack[stack.length - 1]] > nums[i]) {
            out[stack.pop()] = nums[i];
        }
        stack.push(i);
    }
    return out;
}

console.log(nextSmaller([4, 8, 5, 2, 25]));  // [ 2, 5, 2, -1, -1 ]

// Time Complexity: O(N) - every item is pushed and popped at most once
// Space Complexity: O(N) - the stack
```

```python
# Approach: Rising stack
def next_smaller(nums):
    out = [-1] * len(nums)
    stack = []
    for i in range(len(nums)):
        while stack and nums[stack[-1]] > nums[i]:
            out[stack.pop()] = nums[i]
        stack.append(i)
    return out

print(next_smaller([4, 8, 5, 2, 25]))  # [2, 5, 2, -1, -1]

# Time Complexity: O(N) - every item is pushed and popped at most once
# Space Complexity: O(N) - the stack
```

> **Interactive animation:** `code 51-q7`

---

<a id="52-stack-queues-faqs"></a>

## 52. Stack / Queues: FAQs

### Theory

Famous questions built on stacks, queues and maps. Most of them are "nearest greater or smaller item" in disguise, and two are design problems.

1. **Histogram and rectangles**: for each bar, the nearest smaller bar on both sides limits the width.
2. **Rain water**: the water above a place depends on the highest wall on each side.
3. **Window maximum**: a double-ended queue that keeps only useful candidates.
4. **Caches**: a map for the lookup plus a linked list for the order, so that every operation is `O(1)`.
5. **Elimination**: if one comparison always rules out one candidate, `N - 1` comparisons are enough.

> **Analogy** 🥞
>
> **Picture it — a desk with little space**
>
> An LRU cache is your desk. What you just used lies on top. When the desk is full, the thing that you have not touched for the longest time goes back to the shelf.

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

> **Tip**
>
> For design questions, first list the operations and their target complexity. Then choose a structure for each one and connect them.

> **Warning**
>
> In the window maximum, store indexes. With values alone you cannot see whether the front item has left the window.

> **Key idea**
>
> Find the nearest limit on both sides, or combine two structures so that each covers the weakness of the other.

### Questions

1. Implement Min Stack (Core)

Build a stack that also returns its smallest item. All operations take constant time.

```text
push -2, 0, -3: getMin -> -3, pop, top -> 0, getMin -> -2
```

<a id="52-stack-queues-faqs-q1-store-the-minimum-with-every-item"></a>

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

2. Sliding Window Maximum (Pro)

A window of size `k` moves over the array. Return the maximum of every window.

```text
[1, 3, -1, -3, 5, 3], k = 3 -> [3, 3, 5, 5]
```

<a id="52-stack-queues-faqs-q2-scan-every-window"></a>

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

<a id="52-stack-queues-faqs-q2-queue-of-candidates"></a>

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

3. Trapping Rainwater (Pro)

The numbers are heights of walls of width 1. Return how much water stays between them after rain.

```text
[4, 2, 0, 3, 2, 5] -> 9
```

<a id="52-stack-queues-faqs-q3-highest-wall-on-both-sides"></a>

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

<a id="52-stack-queues-faqs-q3-two-pointers"></a>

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

4. Largest rectangle in a histogram (Pro)

The bars have width 1. Return the area of the largest rectangle that fits inside the histogram.

```text
[2, 1, 5, 6, 2, 3] -> 10   (5 and 6 with height 5)
```

<a id="52-stack-queues-faqs-q4-rising-stack"></a>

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

5. Maximum Rectangles (Pro)

The matrix contains `0` and `1`. Return the area of the largest rectangle that consists of ones only.

```text
1 0 1 0 0
1 0 1 1 1     -> 6
1 1 1 1 1
1 0 0 1 0
```

<a id="52-stack-queues-faqs-q5-one-histogram-per-row"></a>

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

6. Stock span problem (Core)

The span of a day is the number of days in a row, ending with this day, on which the price was at most today's price. Return the span for every day.

```text
[100, 80, 60, 70, 60, 75, 85] -> [1, 1, 1, 2, 1, 4, 6]
```

<a id="52-stack-queues-faqs-q6-distance-to-the-previous-greater-price"></a>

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

7. Celebrity Problem (Core)

`knows[a][b]` is 1 if `a` knows `b`. A celebrity is known by everybody and knows nobody. Return the celebrity, or `-1`.

```text
0 1 1
0 0 0     -> 1
1 1 0
```

<a id="52-stack-queues-faqs-q7-eliminate-then-check"></a>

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

8. LRU Cache (Pro)

Build a cache with a fixed capacity. `get(key)` returns the value or `-1`. `put(key, value)` stores it. When the cache is full, the key that was **used least recently** is removed. Both take constant time.

```text
capacity 2: put 1, put 2, get 1, put 3 removes key 2
```

<a id="52-stack-queues-faqs-q8-map-plus-doubly-linked-list"></a>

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

9. LFU Cache (Pro)

Like the LRU cache, but when it is full, remove the key that was **used least often**. On a tie, remove the one among them that was used least recently. Both operations take constant time.

```text
capacity 2: put 1, put 2, get 1, put 3 removes key 2 (used once, key 1 twice)
```

<a id="52-stack-queues-faqs-q9-one-ordered-group-per-frequency"></a>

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

10. Number of Greater Elements to the Right (Core)

For each index in `queries`, return how many items to its right are larger than the item at this index.

```text
[3, 4, 2, 7, 5, 8, 10, 6], queries [0, 5] -> [6, 1]
```

<a id="52-stack-queues-faqs-q10-count-for-each-query"></a>

#### 1. Count for each query **T(Q * N), S(1)**

"Next greater" stops at the first larger item, but here you must count all of them. So a monotonic stack does not help: it throws away items that still count. A direct scan is the expected solution for few queries.

```javascript
// Approach: Count for each query
function countGreater(nums, queries) {
    const out = [];
    for (const q of queries) {
        let count = 0;
        for (let j = q + 1; j < nums.length; j++) {
            if (nums[j] > nums[q]) count++;
        }
        out.push(count);
    }
    return out;
}

console.log(countGreater([3, 4, 2, 7, 5, 8, 10, 6], [0, 5]));  // [ 6, 1 ]

// Time Complexity: O(Q * N) - one scan per query
// Space Complexity: O(1) - only the answer is stored
```

```python
# Approach: Count for each query
def count_greater(nums, queries):
    out = []
    for q in queries:
        count = 0
        for j in range(q + 1, len(nums)):
            if nums[j] > nums[q]:
                count += 1
        out.append(count)
    return out

print(count_greater([3, 4, 2, 7, 5, 8, 10, 6], [0, 5]))  # [6, 1]

# Time Complexity: O(Q * N) - one scan per query
# Space Complexity: O(1) - only the answer is stored
```

> **Interview**
>
> If there are many queries, prepare all answers in `O(N log N)`: go from the right and keep a sorted structure, or count during a merge sort as in "Count Inversions".

> **Interactive animation:** `code 52-q10`

<a id="unit-13"></a>

## Unit 13 — Binary Trees

Traversals first, then questions that combine answers from the left and the right.

---

<a id="53-theory-traversals"></a>

## 53. Theory/Traversals

### Theory

A tree is a structure of nodes where each node has children. In a binary tree there are at most two: left and right. Nearly every tree problem is a traversal with a small extra.

- **Visit all nodes** `O(N)` <!-- good -->
- **Memory, recursion** `O(height)` <!-- ok -->
- **Memory, level order** `O(width)` <!-- ok -->

<a id="53-theory-traversals-introduction"></a>

#### Introduction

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

> **Analogy** 🌳
>
> **Picture it — visiting a museum with side rooms**
>
> In preorder you read the sign of a room before you enter its side rooms. In postorder you read it when you leave, so you already know what was inside. That is why sizes, heights and sums are calculated in postorder.

```javascript
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function size(node) {
    if (!node) return 0;
    const left = size(node.left);
    const right = size(node.right);
    return left + right + 1;
}

console.log(size(toTree([1, 2, 3, 4, 5])));  // 5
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

def size(node):
    if not node:
        return 0
    left = size(node.left)
    right = size(node.right)
    return left + right + 1

print(size(to_tree([1, 2, 3, 4, 5])))  # 5
```

> **Interactive animation:** `code 53-c1`

> **Tip**
>
> In this course a tree is written as an array in level order. The children of index `i` are at `2i + 1` and `2i + 2`, and `null` marks a missing node.

> **Warning**
>
> The recursion depth equals the height. In a degenerate tree with 100,000 nodes, a simple recursion overflows the stack.

> **Key idea**
>
> Need information from below? Postorder. Pass information down? Preorder. Work by rows? Level order.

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

<a id="53-theory-traversals-q1-recursive"></a>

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

<a id="53-theory-traversals-q1-own-stack"></a>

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

2. Preorder Traversal (Basic)

Return the values in the order root, left, right.

```text
tree [1, 2, 3, 4, 5] -> [1, 2, 4, 5, 3]
```

<a id="53-theory-traversals-q2-recursive"></a>

#### 1. Recursive **T(N), S(H)**

Visit the node first, then both subtrees.

```javascript
// Approach: Recursive
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function preorder(root) {
    const out = [];
    const visit = (node) => {
        if (!node) return;
        out.push(node.val);
        visit(node.left);
        visit(node.right);
    };
    visit(root);
    return out;
}

console.log(preorder(toTree([1, 2, 3, 4, 5])));  // [ 1, 2, 4, 5, 3 ]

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

def preorder(root):
    out = []

    def visit(node):
        if not node:
            return
        out.append(node.val)
        visit(node.left)
        visit(node.right)

    visit(root)
    return out

print(preorder(to_tree([1, 2, 3, 4, 5])))  # [1, 2, 4, 5, 3]

# Time Complexity: O(N) - every node is visited once
# Space Complexity: O(H) - h is the height
```

<a id="53-theory-traversals-q2-own-stack"></a>

#### 2. Own stack **T(N), S(H)**

Take a node, visit it, and push its children. Push the **right** child first, so that the left one is on top and comes next.

```javascript
// Approach: Own stack
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function preorder(root) {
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

console.log(preorder(toTree([1, 2, 3, 4, 5])));  // [ 1, 2, 4, 5, 3 ]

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

def preorder(root):
    if not root:
        return []
    out, stack = [], [root]
    while stack:
        node = stack.pop()
        out.append(node.val)
        if node.right:
            stack.append(node.right)
        if node.left:
            stack.append(node.left)
    return out

print(preorder(to_tree([1, 2, 3, 4, 5])))  # [1, 2, 4, 5, 3]

# Time Complexity: O(N) - every node is pushed and popped once
# Space Complexity: O(H) - the stack
```

> **Interactive animation:** `code 53-q2`

3. Postorder Traversal (Basic)

Return the values in the order left, right, root.

```text
tree [1, 2, 3, 4, 5] -> [4, 5, 2, 3, 1]
```

<a id="53-theory-traversals-q3-recursive"></a>

#### 1. Recursive **T(N), S(H)**

Both subtrees first, the node last. So when a node is visited, everything below it is finished.

```javascript
// Approach: Recursive
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function postorder(root) {
    const out = [];
    const visit = (node) => {
        if (!node) return;
        visit(node.left);
        visit(node.right);
        out.push(node.val);
    };
    visit(root);
    return out;
}

console.log(postorder(toTree([1, 2, 3, 4, 5])));  // [ 4, 5, 2, 3, 1 ]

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

def postorder(root):
    out = []

    def visit(node):
        if not node:
            return
        visit(node.left)
        visit(node.right)
        out.append(node.val)

    visit(root)
    return out

print(postorder(to_tree([1, 2, 3, 4, 5])))  # [4, 5, 2, 3, 1]

# Time Complexity: O(N) - every node is visited once
# Space Complexity: O(H) - h is the height
```

<a id="53-theory-traversals-q3-reversed-preorder"></a>

#### 2. Reversed preorder **T(N), S(N)**

Run a preorder that goes right before left: root, right, left. Read backwards, that is left, right, root.

```javascript
// Approach: Reversed preorder
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function postorder(root) {
    if (!root) return [];
    const out = [], stack = [root];
    while (stack.length) {
        const node = stack.pop();
        out.push(node.val);
        if (node.left) stack.push(node.left);
        if (node.right) stack.push(node.right);
    }
    return out.reverse();
}

console.log(postorder(toTree([1, 2, 3, 4, 5])));  // [ 4, 5, 2, 3, 1 ]

// Time Complexity: O(N) - every node is pushed and popped once
// Space Complexity: O(N) - the stack; the output is reversed
```

```python
# Approach: Reversed preorder
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def postorder(root):
    if not root:
        return []
    out, stack = [], [root]
    while stack:
        node = stack.pop()
        out.append(node.val)
        if node.left:
            stack.append(node.left)
        if node.right:
            stack.append(node.right)
    return out[::-1]

print(postorder(to_tree([1, 2, 3, 4, 5])))  # [4, 5, 2, 3, 1]

# Time Complexity: O(N) - every node is pushed and popped once
# Space Complexity: O(N) - the stack; the output is reversed
```

> **Interactive animation:** `code 53-q3`

4. Level Order Traversal (Core)

Return the values row by row, each row as its own list.

```text
tree [1, 2, 3, 4, 5] -> [[1], [2, 3], [4, 5]]
```

<a id="53-theory-traversals-q4-queue-one-row-at-a-time"></a>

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

5. Pre, Post, Inorder in one traversal (Core)

Return all three orders with a single traversal.

```text
tree [1, 2, 3] -> in [2, 1, 3], pre [1, 2, 3], post [2, 3, 1]
```

<a id="53-theory-traversals-q5-stack-with-a-state-per-node"></a>

#### 1. Stack with a state per node **T(N), S(N)**

Each node is touched three times: before the left subtree, between the subtrees, and after the right one. Store a counter with each node. State 1 writes preorder and goes left, state 2 writes inorder and goes right, state 3 writes postorder and removes the node.

```javascript
// Approach: Stack with a state per node
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function allOrders(root) {
    const pre = [], ino = [], post = [];
    const stack = root ? [[root, 1]] : [];
    while (stack.length) {
        const top = stack[stack.length - 1];
        const node = top[0], state = top[1]++;
        if (state === 1) {
            pre.push(node.val);
            if (node.left) stack.push([node.left, 1]);
        } else if (state === 2) {
            ino.push(node.val);
            if (node.right) stack.push([node.right, 1]);
        } else {
            post.push(node.val);
            stack.pop();
        }
    }
    return [ino, pre, post];
}

console.log(allOrders(toTree([1, 2, 3])));  // [ [ 2, 1, 3 ], [ 1, 2, 3 ], [ 2, 3, 1 ] ]

// Time Complexity: O(N) - every node is seen three times
// Space Complexity: O(N) - the stack
```

```python
# Approach: Stack with a state per node
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def all_orders(root):
    pre, ino, post = [], [], []
    stack = [[root, 1]] if root else []
    while stack:
        top = stack[-1]
        node, state = top
        top[1] += 1
        if state == 1:
            pre.append(node.val)
            if node.left:
                stack.append([node.left, 1])
        elif state == 2:
            ino.append(node.val)
            if node.right:
                stack.append([node.right, 1])
        else:
            post.append(node.val)
            stack.pop()
    return [ino, pre, post]

print(all_orders(to_tree([1, 2, 3])))  # [[2, 1, 3], [1, 2, 3], [2, 3, 1]]

# Time Complexity: O(N) - every node is seen three times
# Space Complexity: O(N) - the stack
```

> **Interactive animation:** `code 53-q5`

---

<a id="54-binary-trees-medium-problems"></a>

## 54. Binary Trees: Medium Problems

### Theory

The answer for a node comes from the answers of its two children. This is postorder thinking, and one function solves almost every question here.

1. **What does the function return?** Say it in one sentence, for example "the height of this subtree".
2. **Base case**: the empty tree. Height `0`, sum `0`, "equal" is true.
3. **Combine**: `1 + max(left, right)`, or a check of both.
4. **Two values**: sometimes the best answer passes **through** the node but cannot be extended upwards. Then return the part that can be extended, and update the best answer on the side.

> **Analogy** 🌳
>
> **Picture it — reports in a company**
>
> Each manager asks two employees for their number, adds their own part and reports one number upwards. The boss does not need to know how the employees found theirs.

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

> **Tip**
>
> If your solution calls `height` for every node separately, it is `O(N^2)`. Calculate the height and the answer in the **same** traversal.

> **Warning**
>
> The path of the diameter or of the maximum sum does not have to pass through the root.

> **Key idea**
>
> Return what the parent needs. Keep the best answer outside.

### Questions

1. Maximum Depth in BT (Core)

Return the number of nodes on the longest way from the root to a leaf.

```text
tree [3, 9, 20, null, null, 15, 7] -> 3
```

<a id="54-binary-trees-medium-problems-q1-one-more-than-the-deeper-child"></a>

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

2. Check if two trees are identical or not (Core)

Return `true` if both trees have the same shape and the same values.

```text
[1, 2, 3] and [1, 2, 3] -> true      [1, 2] and [1, null, 2] -> false
```

<a id="54-binary-trees-medium-problems-q2-walk-both-together"></a>

#### 1. Walk both together **T(N), S(H)**

Compare the two roots, then the two left subtrees, then the two right ones. If one node is missing, the other must be missing too.

```javascript
// Approach: Walk both together
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function isSame(a, b) {
    if (!a || !b) return a === b;
    if (a.val !== b.val) return false;
    return isSame(a.left, b.left) && isSame(a.right, b.right);
}

console.log(isSame(toTree([1, 2, 3]), toTree([1, 2, 3])));  // true
console.log(isSame(toTree([1, 2]), toTree([1, null, 2])));  // false

// Time Complexity: O(N) - every pair of nodes is compared once
// Space Complexity: O(H) - the call depth
```

```python
# Approach: Walk both together
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def is_same(a, b):
    if not a or not b:
        return a is b
    if a.val != b.val:
        return False
    return is_same(a.left, b.left) and is_same(a.right, b.right)

print(is_same(to_tree([1, 2, 3]), to_tree([1, 2, 3])))  # True
print(is_same(to_tree([1, 2]), to_tree([1, None, 2])))  # False

# Time Complexity: O(N) - every pair of nodes is compared once
# Space Complexity: O(H) - the call depth
```

> **Interactive animation:** `code 54-q2`

3. Check for balanced binary tree (Core)

Return `true` if at every node the heights of the two subtrees differ by at most 1.

```text
[3, 9, 20, null, null, 15, 7] -> true      [1, 2, null, 3] -> false
```

<a id="54-binary-trees-medium-problems-q3-height-with-an-alarm-value"></a>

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

<a id="54-binary-trees-medium-problems-q4-height-on-the-way-up"></a>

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

5. Maximum path sum (Pro)

A path connects any two nodes and uses each node once. Return the largest sum of a path. Values may be negative.

```text
tree [-10, 9, 20, null, null, 15, 7] -> 42   (15 + 20 + 7)
```

<a id="54-binary-trees-medium-problems-q5-best-arm-on-the-way-up"></a>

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

6. Check for symmetrical BTs (Core)

Return `true` if the tree is a mirror image of itself.

```text
[1, 2, 2, 3, 4, 4, 3] -> true      [1, 2, 2, null, 3, null, 3] -> false
```

<a id="54-binary-trees-medium-problems-q6-compare-mirrored-pairs"></a>

#### 1. Compare mirrored pairs **T(N), S(H)**

Walk both halves together, but in mirrored directions: the left child of one node belongs to the right child of the other.

```javascript
// Approach: Compare mirrored pairs
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function isSymmetric(root) {
    const mirror = (a, b) => {
        if (!a || !b) return a === b;
        if (a.val !== b.val) return false;
        return mirror(a.left, b.right) && mirror(a.right, b.left);
    };
    return !root || mirror(root.left, root.right);
}

console.log(isSymmetric(toTree([1, 2, 2, 3, 4, 4, 3])));  // true
console.log(isSymmetric(toTree([1, 2, 2, null, 3, null, 3])));  // false

// Time Complexity: O(N) - every pair is compared once
// Space Complexity: O(H) - the call depth
```

```python
# Approach: Compare mirrored pairs
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def is_symmetric(root):
    def mirror(a, b):
        if not a or not b:
            return a is b
        if a.val != b.val:
            return False
        return mirror(a.left, b.right) and mirror(a.right, b.left)

    return not root or mirror(root.left, root.right)

print(is_symmetric(to_tree([1, 2, 2, 3, 4, 4, 3])))  # True
print(is_symmetric(to_tree([1, 2, 2, None, 3, None, 3])))  # False

# Time Complexity: O(N) - every pair is compared once
# Space Complexity: O(H) - the call depth
```

> **Interactive animation:** `code 54-q6`

7. Children Sum Property in Binary Tree (Core)

Return `true` if the value of every inner node equals the sum of its children. A missing child counts as 0.

```text
[35, 20, 15, 15, 5, 10, 5] -> true      [10, 4, 5] -> false
```

<a id="54-binary-trees-medium-problems-q7-check-every-inner-node"></a>

#### 1. Check every inner node **T(N), S(H)**

Leaves are always fine. For an inner node, compare its value with the sum of the children, then check both subtrees.

```javascript
// Approach: Check every inner node
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function childrenSum(node) {
    if (!node || (!node.left && !node.right)) return true;
    const sum = (node.left?.val ?? 0) + (node.right?.val ?? 0);
    if (node.val !== sum) return false;
    return childrenSum(node.left) && childrenSum(node.right);
}

console.log(childrenSum(toTree([35, 20, 15, 15, 5, 10, 5])));  // true
console.log(childrenSum(toTree([10, 4, 5])));  // false

// Time Complexity: O(N) - every node is visited once
// Space Complexity: O(H) - the call depth
```

```python
# Approach: Check every inner node
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def children_sum(node):
    if not node or (not node.left and not node.right):
        return True
    total = 0
    if node.left:
        total += node.left.val
    if node.right:
        total += node.right.val
    if node.val != total:
        return False
    return children_sum(node.left) and children_sum(node.right)

print(children_sum(to_tree([35, 20, 15, 15, 5, 10, 5])))  # True
print(children_sum(to_tree([10, 4, 5])))  # False

# Time Complexity: O(N) - every node is visited once
# Space Complexity: O(H) - the call depth
```

> **Interactive animation:** `code 54-q7`

---

<a id="55-binary-trees-faqs"></a>

## 55. Binary Trees: FAQs

### Theory

Views, paths, distances and widths. The nodes get coordinates, or the tree becomes a graph where you can also go up.

1. **Coordinates**: the root is at column 0. Left is `column - 1`, right is `column + 1`, and each level adds one row.
2. **Views**: for each column (top, bottom) or each row (left, right), only the first or the last node counts.
3. **Paths**: carry the way from the root down, and undo on the way back.
4. **Distances**: a node must know its parent. Store the parents in a map, then do a breadth first search in three directions.
5. **Complete trees**: the shape gives information, so you can skip whole subtrees.

```text
column   -2  -1   0   1   2

row 0             1
row 1         2       3
row 2     4       5       6         top view: 4 2 1 3 6
```

> **Analogy** 🌳
>
> **Picture it — photos of a building**
>
> The top view is a photo from a helicopter: for each column you see only the highest part. The right view is a photo from the street on the right: for each floor you see only the outermost window.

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

> **Tip**
>
> For views use level order. A depth first search can reach a lower node of a column first, and then the top view is wrong.

> **Warning**
>
> In the boundary traversal, a leaf must not appear twice: once as part of the left side and once as a leaf.

> **Key idea**
>
> Give the nodes coordinates, or give them a parent. Then it is a simple search.

### Questions

1. Zig Zag or Spiral Traversal (Core)

Return the rows of the tree, alternating between left to right and right to left.

```text
tree [3, 9, 20, null, null, 15, 7] -> [[3], [20, 9], [15, 7]]
```

<a id="55-binary-trees-faqs-q1-level-order-reverse-every-second-row"></a>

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

2. Boundary Traversal (Core)

Return the outline of the tree against the clock: root, left side, all leaves, right side from the bottom to the top.

```text
tree [1, 2, 3, 4, 5, 6, 7] -> [1, 2, 4, 5, 6, 7, 3]
```

<a id="55-binary-trees-faqs-q2-three-parts"></a>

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

3. Vertical Order Traversal (Pro)

Return the values column by column, from left to right. Inside a column go from top to bottom; nodes in the same row and column are sorted by value.

```text
tree [1, 2, 3, 4, 6, 5, 7] -> [[4], [2], [1, 5, 6], [3], [7]]
```

<a id="55-binary-trees-faqs-q3-sort-by-column-row-value"></a>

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

4. Top View of BT (Core)

Return the first node of every column, seen from above, from left to right.

```text
tree [1, 2, 3, 4, 5, null, 6] -> [4, 2, 1, 3, 6]
```

<a id="55-binary-trees-faqs-q4-first-node-per-column"></a>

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

5. Bottom view of BT (Core)

Return the last node of every column, seen from below, from left to right. If two nodes share the lowest place, the right one counts.

```text
tree [1, 2, 3, 4, 5, 6, 7] -> [4, 2, 6, 3, 7]
```

<a id="55-binary-trees-faqs-q5-last-node-per-column"></a>

#### 1. Last node per column **T(N), S(N)**

Remove one condition from the top view: always overwrite. The last node that arrives in a column is the lowest one.

```javascript
// Approach: Last node per column
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function bottomView(root) {
    const seen = new Map();
    let queue = root ? [[root, 0]] : [];
    while (queue.length) {
        const next = [];
        for (const [node, col] of queue) {
            seen.set(col, node.val);
            if (node.left) next.push([node.left, col - 1]);
            if (node.right) next.push([node.right, col + 1]);
        }
        queue = next;
    }
    return [...seen].sort((a, b) => a[0] - b[0]).map((e) => e[1]);
}

console.log(bottomView(toTree([1, 2, 3, 4, 5, 6, 7])));  // [ 4, 2, 6, 3, 7 ]

// Time Complexity: O(N) - plus sorting the columns
// Space Complexity: O(N) - one map entry per column
```

```python
# Approach: Last node per column
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def bottom_view(root):
    seen = {}
    queue = [(root, 0)] if root else []
    while queue:
        following = []
        for node, col in queue:
            seen[col] = node.val
            if node.left:
                following.append((node.left, col - 1))
            if node.right:
                following.append((node.right, col + 1))
        queue = following
    return [seen[col] for col in sorted(seen)]

print(bottom_view(to_tree([1, 2, 3, 4, 5, 6, 7])))  # [4, 2, 6, 3, 7]

# Time Complexity: O(N) - plus sorting the columns
# Space Complexity: O(N) - one map entry per column
```

> **Interactive animation:** `code 55-q5`

6. Right/Left View of BT (Core)

Return the last node of every row (right view). For the left view, take the first.

```text
tree [1, 2, 3, null, 5, null, 4] -> right [1, 3, 4], left [1, 2, 5]
```

<a id="55-binary-trees-faqs-q6-first-visit-of-each-row"></a>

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

7. Print root to leaf path in BT (Core)

Return all paths from the root to a leaf.

```text
tree [1, 2, 3, 4, 5] -> [1, 2, 4], [1, 2, 5], [1, 3]
```

<a id="55-binary-trees-faqs-q7-carry-the-path"></a>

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

8. Lowest Common Ancestor in BT (Pro)

Return the deepest node that has both `p` and `q` below it. A node counts as below itself.

```text
tree [3, 5, 1, 6, 2, 0, 8], p = 6, q = 2 -> 5      p = 5, q = 2 -> 5
```

<a id="55-binary-trees-faqs-q8-report-what-you-found"></a>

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

9. Maximum Width of BT (Pro)

The width of a row is the distance from its first to its last node, counting the empty places between them. Return the largest width.

```text
tree [1, 3, 2, 5, null, null, 9] -> 4   (5, empty, empty, 9)
```

<a id="55-binary-trees-faqs-q9-number-the-places"></a>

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

10. Print all nodes at a distance of K in BT (Pro)

Return the values of all nodes that are exactly `k` edges away from the node with value `target`, in sorted order.

```text
tree [3, 5, 1, 6, 2, 0, 8], target 5, k = 2 -> [1]      k = 1 -> [2, 3, 6]
```

<a id="55-binary-trees-faqs-q10-parents-then-search-in-rings"></a>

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

11. Minimum time taken to burn the BT from a given Node (Pro)

A fire starts at the node with value `target`. Every second it spreads to all neighbours: children and parent. Return the seconds until the whole tree burns.

```text
tree [1, 2, 3, 4, null, 5, 6, null, 7], target 1 -> 3
```

<a id="55-binary-trees-faqs-q11-count-the-rings"></a>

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

12. Count total nodes in a complete BT (Core)

The tree is complete. Return the number of nodes, faster than visiting all of them.

```text
tree [1, 2, 3, 4, 5, 6] -> 6
```

<a id="55-binary-trees-faqs-q12-compare-the-outer-heights"></a>

#### 1. Compare the outer heights **T(log^2 N), S(log N)**

Walk down the left edge and the right edge. If both have the same length, the tree is perfect and has `2^h - 1` nodes: no need to look inside. If not, count both subtrees. At least one of them is perfect, so only one real recursion continues.

```javascript
// Approach: Compare the outer heights
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function countNodes(root) {
    if (!root) return 0;
    let left = 0, right = 0;
    for (let n = root; n; n = n.left) left++;
    for (let n = root; n; n = n.right) right++;
    if (left === right) return 2 ** left - 1;
    return 1 + countNodes(root.left) + countNodes(root.right);
}

console.log(countNodes(toTree([1, 2, 3, 4, 5, 6])));  // 6
console.log(countNodes(toTree([1, 2, 3])));  // 3

// Time Complexity: O(log^2 N) - log n levels, two short walks on each
// Space Complexity: O(log N) - the call depth
```

```python
# Approach: Compare the outer heights
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def count_nodes(root):
    if not root:
        return 0
    left = right = 0
    n = root
    while n:
        left += 1
        n = n.left
    n = root
    while n:
        right += 1
        n = n.right
    if left == right:
        return 2 ** left - 1
    return 1 + count_nodes(root.left) + count_nodes(root.right)

print(count_nodes(to_tree([1, 2, 3, 4, 5, 6])))  # 6
print(count_nodes(to_tree([1, 2, 3])))  # 3

# Time Complexity: O(log^2 N) - log n levels, two short walks on each
# Space Complexity: O(log N) - the call depth
```

> **Interactive animation:** `code 55-q12`

13. Flatten Binary Tree to Linked List (Pro)

Change the tree so that all nodes form a list through `right`, in preorder. All `left` links become `null`.

```text
tree [1, 2, 5, 3, 4, null, 6] -> 1, 2, 3, 4, 5, 6
```

<a id="55-binary-trees-faqs-q13-reverse-preorder-with-recursion"></a>

#### 1. Reverse preorder with recursion **T(N), S(H)**

Build the list from its end. Visit right, then left, then the node: that is preorder backwards. The last visited node is the head of the finished part, so link the current node to it.

```javascript
// Approach: Reverse preorder with recursion
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

const listOf = (node) => { const out = []; for (; node; node = node.right) out.push(node.val); return out; };

function flatten(root) {
    let head = null;
    const visit = (node) => {
        if (!node) return;
        visit(node.right);
        visit(node.left);
        node.right = head;
        node.left = null;
        head = node;
    };
    visit(root);
    return root;
}

console.log(listOf(flatten(toTree([1, 2, 5, 3, 4, null, 6]))));  // [ 1, 2, 3, 4, 5, 6 ]

// Time Complexity: O(N) - every node is visited once
// Space Complexity: O(H) - the call depth
```

```python
# Approach: Reverse preorder with recursion
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def list_of(node):
    out = []
    while node:
        out.append(node.val)
        node = node.right
    return out

def flatten(root):
    head = None

    def visit(node):
        nonlocal head
        if not node:
            return
        visit(node.right)
        visit(node.left)
        node.right = head
        node.left = None
        head = node

    visit(root)
    return root

print(list_of(flatten(to_tree([1, 2, 5, 3, 4, None, 6]))))  # [1, 2, 3, 4, 5, 6]

# Time Complexity: O(N) - every node is visited once
# Space Complexity: O(H) - the call depth
```

<a id="55-binary-trees-faqs-q13-move-the-right-subtree"></a>

#### 2. Move the right subtree **T(N), S(1)**

In preorder, the right subtree comes directly after the **last** node of the left subtree. That is the rightmost node there. Hang the right subtree under it, move the left subtree to the right, and go one step on.

```javascript
// Approach: Move the right subtree
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

const listOf = (node) => { const out = []; for (; node; node = node.right) out.push(node.val); return out; };

function flatten(root) {
    let node = root;
    while (node) {
        if (node.left) {
            let last = node.left;
            while (last.right) last = last.right;
            last.right = node.right;
            node.right = node.left;
            node.left = null;
        }
        node = node.right;
    }
    return root;
}

console.log(listOf(flatten(toTree([1, 2, 5, 3, 4, null, 6]))));  // [ 1, 2, 3, 4, 5, 6 ]

// Time Complexity: O(N) - every link is followed a constant number of times
// Space Complexity: O(1) - two references
```

```python
# Approach: Move the right subtree
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def list_of(node):
    out = []
    while node:
        out.append(node.val)
        node = node.right
    return out

def flatten(root):
    node = root
    while node:
        if node.left:
            last = node.left
            while last.right:
                last = last.right
            last.right = node.right
            node.right = node.left
            node.left = None
        node = node.right
    return root

print(list_of(flatten(to_tree([1, 2, 5, 3, 4, None, 6]))))  # [1, 2, 3, 4, 5, 6]

# Time Complexity: O(N) - every link is followed a constant number of times
# Space Complexity: O(1) - two references
```

> **Interactive animation:** `code 55-q13`

---

<a id="56-construction-problems"></a>

## 56. Construction Problems

### Theory

Turn lists back into a tree. Preorder or postorder tells you the **root**, and inorder tells you what is **left and right** of it.

1. **Preorder**: the first value is the root.
2. **Postorder**: the last value is the root.
3. **Inorder**: everything before the root belongs to the left subtree, everything after it to the right one.
4. **Look up** the position of the root in a map. Searching it each time makes the solution quadratic.
5. **Serialisation**: write a mark for missing nodes. Then one traversal is enough to rebuild the tree.

```text
preorder  [3 | 9 | 20 15 7]        root = 3
inorder   [9 | 3 | 15 20 7]        left part = 9, right part = 15 20 7
```

> **Analogy** 🌳
>
> **Picture it — a family list**
>
> One list names the parent first and then the children. Another list says who stands to the left and to the right of whom. Each list alone fits many families, but both together fit only one.

```javascript
function splitByRoot(preorder, inorder) {
    const root = preorder[0];
    const at = inorder.indexOf(root);
    return [inorder.slice(0, at), root, inorder.slice(at + 1)];
}

console.log(splitByRoot([3, 9, 20, 15, 7], [9, 3, 15, 20, 7]));  // [ [ 9 ], 3, [ 15, 20, 7 ] ]
```

```python
def split_by_root(preorder, inorder):
    root = preorder[0]
    at = inorder.index(root)
    return [inorder[:at], root, inorder[at + 1:]]

print(split_by_root([3, 9, 20, 15, 7], [9, 3, 15, 20, 7]))  # [[9], 3, [15, 20, 7]]
```

> **Interactive animation:** `code 56-c1`

> **Tip**
>
> From preorder, build the **left** subtree first. From postorder, which you read backwards, build the **right** one first.

> **Warning**
>
> All values must be different. With duplicates the position of the root in the inorder list is not clear.

> **Key idea**
>
> One list gives the root, the other gives the sides.

### Questions

1. Requirements needed to construct a unique BT (Core)

You know two traversals: 1 = preorder, 2 = inorder, 3 = postorder. Return whether they always define exactly one binary tree.

```text
1 and 2 -> true      2 and 2 -> false      1 and 3 -> false
```

<a id="56-construction-problems-q1-inorder-plus-another-one"></a>

#### 1. Inorder plus another one **T(1), S(1)**

Only inorder separates left from right, so it must be one of the two. The other must be different, to tell the root. Preorder and postorder together are not enough: a node with one child looks the same whether the child is left or right.

```javascript
// Approach: Inorder plus another one
function isUniquePair(a, b) {
    const hasInorder = a === 2 || b === 2;
    return hasInorder && a !== b;
}

console.log(isUniquePair(1, 2));  // true
console.log(isUniquePair(2, 2));  // false
console.log(isUniquePair(1, 3));  // false

// Time Complexity: O(1) - two comparisons
// Space Complexity: O(1) - no extra memory
```

```python
# Approach: Inorder plus another one
def is_unique_pair(a, b):
    has_inorder = a == 2 or b == 2
    return has_inorder and a != b

print(is_unique_pair(1, 2))  # True
print(is_unique_pair(2, 2))  # False
print(is_unique_pair(1, 3))  # False

# Time Complexity: O(1) - two comparisons
# Space Complexity: O(1) - no extra memory
```

> **Interactive animation:** `code 56-q1`

2. Construct a BT from Preorder and Inorder (Core)

Rebuild the tree from its preorder and inorder lists.

```text
preorder [3, 9, 20, 15, 7], inorder [9, 3, 15, 20, 7] -> tree [3, 9, 20, null, null, 15, 7]
```

<a id="56-construction-problems-q2-take-roots-from-the-front"></a>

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

3. Construct a BT from Postorder and Inorder (Core)

Rebuild the tree from its postorder and inorder lists.

```text
postorder [9, 15, 7, 20, 3], inorder [9, 3, 15, 20, 7] -> tree [3, 9, 20, null, null, 15, 7]
```

<a id="56-construction-problems-q3-take-roots-from-the-back"></a>

#### 1. Take roots from the back **T(N), S(N)**

In postorder the root is the last value. Read the list from the right. Directly before the root stands the root of the **right** subtree, so build right before left.

```javascript
// Approach: Take roots from the back
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function buildFromPost(postorder, inorder) {
    const at = new Map(inorder.map((v, i) => [v, i]));
    let next = postorder.length - 1;
    const build = (low, high) => {
        if (low > high) return null;
        const root = new TreeNode(postorder[next--]);
        const mid = at.get(root.val);
        root.right = build(mid + 1, high);
        root.left = build(low, mid - 1);
        return root;
    };
    return build(0, inorder.length - 1);
}

const tree = buildFromPost([9, 15, 7, 20, 3], [9, 3, 15, 20, 7]);
console.log([tree.val, tree.left.val, tree.right.val, tree.right.left.val, tree.right.right.val]);  // [ 3, 9, 20, 15, 7 ]

// Time Complexity: O(N) - one step per node
// Space Complexity: O(N) - the position map
```

```python
# Approach: Take roots from the back
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def build_from_post(postorder, inorder):
    at = {v: i for i, v in enumerate(inorder)}
    position = len(postorder) - 1

    def build(low, high):
        nonlocal position
        if low > high:
            return None
        root = TreeNode(postorder[position])
        position -= 1
        mid = at[root.val]
        root.right = build(mid + 1, high)
        root.left = build(low, mid - 1)
        return root

    return build(0, len(inorder) - 1)

tree = build_from_post([9, 15, 7, 20, 3], [9, 3, 15, 20, 7])
print([tree.val, tree.left.val, tree.right.val, tree.right.left.val, tree.right.right.val])  # [3, 9, 20, 15, 7]

# Time Complexity: O(N) - one step per node
# Space Complexity: O(N) - the position map
```

> **Interactive animation:** `code 56-q3`

4. Serialize and De-serialize BT (Pro)

Turn a tree into a text, and the text back into the same tree.

```text
tree [1, 2, 3, null, null, 4] -> "1 2 # # 3 4 # # #"
```

<a id="56-construction-problems-q4-preorder-with-marks"></a>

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

---

<a id="57-traversal-in-constant-space"></a>

## 57. Traversal in Constant Space

### Theory

A traversal needs a way back from the left subtree to the node. Recursion stores this way on the call stack. Morris traversal stores it in the tree itself, in links that are empty anyway.

- **Time** `O(N)` <!-- good -->
- **Extra memory** `O(1)` <!-- great -->
- **Changes the tree** `only for a moment` <!-- ok -->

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

> **Analogy** 🌳
>
> **Picture it — a thread in a maze**
>
> Before you go down a corridor, you tie a thread from its last room to the place where you stand. At the end of the corridor you follow the thread back, and then you cut it, so that nobody notices you were there.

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

> **Tip**
>
> The only difference between inorder and preorder is the moment of the visit: when the thread is removed, or when it is set.

> **Warning**
>
> While the traversal runs, the tree contains loops. Do not stop in the middle, or the threads stay.

> **Interview**
>
> It is still `O(N)`: every edge is walked at most a constant number of times, although the search for the predecessor is a loop inside a loop.

### Questions

1. Morris Inorder Traversal (Pro)

Return the inorder traversal without recursion and without a stack.

```text
tree [1, 2, 3, 4, 5] -> [4, 2, 5, 1, 3]
```

<a id="57-traversal-in-constant-space-q1-visit-when-the-thread-is-removed"></a>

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

2. Morris Preorder Traversal (Pro)

Return the preorder traversal without recursion and without a stack.

```text
tree [1, 2, 3, 4, 5] -> [1, 2, 4, 5, 3]
```

<a id="57-traversal-in-constant-space-q2-visit-when-the-thread-is-set"></a>

#### 1. Visit when the thread is set **T(N), S(1)**

In preorder, the node comes **before** its left subtree. That is the first arrival, so only one line moves.

```javascript
// Approach: Visit when the thread is set
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function morrisPreorder(root) {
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
            out.push(node.val);
            node = node.left;
        } else {
            pred.right = null;
            node = node.right;
        }
    }
    return out;
}

console.log(morrisPreorder(toTree([1, 2, 3, 4, 5])));  // [ 1, 2, 4, 5, 3 ]

// Time Complexity: O(N) - every edge is walked a constant number of times
// Space Complexity: O(1) - two references; the output is not counted
```

```python
# Approach: Visit when the thread is set
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def morris_preorder(root):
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
            out.append(node.val)
            node = node.left
        else:
            pred.right = None
            node = node.right
    return out

print(morris_preorder(to_tree([1, 2, 3, 4, 5])))  # [1, 2, 4, 5, 3]

# Time Complexity: O(N) - every edge is walked a constant number of times
# Space Complexity: O(1) - two references; the output is not counted
```

> **Interactive animation:** `code 57-q2`

<a id="unit-14"></a>

## Unit 14 — Binary Search Trees

A tree with order: every step rules out a whole side.

---

<a id="58-theory-and-basics"></a>

## 58. Theory and Basics

### Theory

A binary search tree keeps an order: everything on the left is smaller, everything on the right is larger. So every comparison tells you which side you can ignore.

- **Search, balanced** `O(log N)` <!-- great -->
- **Search, degenerate** `O(N)` <!-- bad -->
- **Sorted output** `O(N)` <!-- good -->

<a id="58-theory-and-basics-introduction-to-bst"></a>

#### Introduction to BST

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

> **Analogy** 🧭
>
> **Picture it — signs at a crossroads**
>
> At every node there is a sign: "smaller numbers left, larger numbers right". You never have to try both ways, so you walk one path from the root to the goal.

> **Tip**
>
> Search in a BST needs no recursion and no stack. A simple loop with one variable is enough.

> **Warning**
>
> Do not say "BST search is O(log N)". It is `O(height)`, and only a balanced tree guarantees `O(log N)`.

> **Key idea**
>
> One comparison, one side gone. And inorder is sorted.

### Questions

1. Search in BST (Basic)

Return the node with the value `x`, or `null`.

```text
tree [4, 2, 7, 1, 3], x = 2 -> node 2 with children 1 and 3
```

<a id="58-theory-and-basics-q1-follow-the-signs"></a>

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

2. Floor and Ceil in a BST (Core)

The floor is the largest value `<= x`, the ceil the smallest value `>= x`. Return both, with `-1` for a missing one.

```text
tree [8, 4, 12, 2, 6, 10, 14], x = 11 -> [10, 12]
```

<a id="58-theory-and-basics-q2-remember-the-last-turn"></a>

#### 1. Remember the last turn **T(H), S(1)**

This is binary search on a tree. When you go right, the node is smaller than `x`: it is the best floor so far. When you go left, it is the best ceil so far.

```javascript
// Approach: Remember the last turn
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function floorCeil(root, x) {
    let floor = -1, ceil = -1, node = root;
    while (node) {
        if (node.val === x) return [x, x];
        if (node.val < x) {
            floor = node.val;
            node = node.right;
        } else {
            ceil = node.val;
            node = node.left;
        }
    }
    return [floor, ceil];
}

console.log(floorCeil(toTree([8, 4, 12, 2, 6, 10, 14]), 11));  // [ 10, 12 ]
console.log(floorCeil(toTree([8, 4, 12, 2, 6, 10, 14]), 1));  // [ -1, 2 ]

// Time Complexity: O(H) - one path from the root
// Space Complexity: O(1) - two values
```

```python
# Approach: Remember the last turn
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def floor_ceil(root, x):
    floor = ceil = -1
    node = root
    while node:
        if node.val == x:
            return [x, x]
        if node.val < x:
            floor = node.val
            node = node.right
        else:
            ceil = node.val
            node = node.left
    return [floor, ceil]

print(floor_ceil(to_tree([8, 4, 12, 2, 6, 10, 14]), 11))  # [10, 12]
print(floor_ceil(to_tree([8, 4, 12, 2, 6, 10, 14]), 1))  # [-1, 2]

# Time Complexity: O(H) - one path from the root
# Space Complexity: O(1) - two values
```

> **Interactive animation:** `code 58-q2`

3. Minimum and Maximum in BST (Basic)

Return the smallest and the largest value.

```text
tree [8, 4, 12, 2, 6] -> [2, 12]
```

<a id="58-theory-and-basics-q3-go-to-the-ends"></a>

#### 1. Go to the ends **T(H), S(1)**

The smallest value has nothing smaller on its left. So go left as far as possible. The largest one is at the end of the right side.

```javascript
// Approach: Go to the ends
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function minMax(root) {
    let low = root, high = root;
    while (low.left) low = low.left;
    while (high.right) high = high.right;
    return [low.val, high.val];
}

console.log(minMax(toTree([8, 4, 12, 2, 6])));  // [ 2, 12 ]

// Time Complexity: O(H) - two paths from the root
// Space Complexity: O(1) - one reference
```

```python
# Approach: Go to the ends
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

def min_max(root):
    low = high = root
    while low.left:
        low = low.left
    while high.right:
        high = high.right
    return [low.val, high.val]

print(min_max(to_tree([8, 4, 12, 2, 6])))  # [2, 12]

# Time Complexity: O(H) - two paths from the root
# Space Complexity: O(1) - one reference
```

> **Interactive animation:** `code 58-q3`

---

<a id="59-medium"></a>

## 59. Medium

### Theory

Change a BST without breaking the rule, and use the sorted order to answer questions faster than in a normal tree.

1. **Insert**: walk as in a search. The place where you fall off the tree is the new place.
2. **Delete**: no child or one child is simple. With two children, connect the two subtrees at the neighbour in the sorted order.
3. **Check**: pass a **range** down. Each node must lie in it, and each step makes it smaller.
4. **Order questions** (k-th, next, previous): think of the inorder list.
5. **LCA**: the first node where the two values go different ways.

> **Analogy** 🧭
>
> **Picture it — a price tag range**
>
> Each room in a shop has a sign "only items from 50 to 100". If you enter the left side room of an item for 70, the sign says "50 to 70". An item is in the wrong room if it does not fit the sign, even if its direct neighbour looks fine.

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

> **Tip**
>
> When you are stuck, write down the inorder list. Most BST questions are simple questions about a sorted list.

> **Warning**
>
> Comparing a node only with its direct children is the classic wrong check. A deep node can break the rule for a node far above.

> **Key idea**
>
> Pass ranges down, use the sorted order, and follow one path.

### Questions

1. Insert a given node in BST (Core)

Insert the value `x` into the BST. It is not in the tree yet.

```text
tree [4, 2, 7], x = 5 -> 5 becomes the left child of 7
```

<a id="59-medium-q1-walk-to-the-empty-place"></a>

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

2. Delete a node in BST (Core)

Delete the value `x` from the BST, if it exists.

```text
tree [5, 3, 6, 2, 4, null, 7], x = 3 -> inorder 2 4 5 6 7
```

<a id="59-medium-q2-connect-the-two-subtrees"></a>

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

3. Kth Smallest and Largest element in BST (Core)

Return the `k`-th smallest and the `k`-th largest value.

```text
tree [3, 1, 4, null, 2], k = 1 -> [1, 4]
```

<a id="59-medium-q3-inorder-with-a-counter"></a>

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

4. Check if a tree is a BST or not (Core)

Return `true` if the tree follows the BST rule.

```text
[2, 1, 3] -> true      [5, 1, 7, null, null, 4, 8] -> false   (4 is in the right part of 5)
```

<a id="59-medium-q4-pass-the-allowed-range-down"></a>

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

5. LCA in BST (Core)

Return the lowest common ancestor of the values `p` and `q`.

```text
tree [5, 3, 6, 2, 4, null, 7], p = 2, q = 4 -> 3
```

<a id="59-medium-q5-first-node-where-they-separate"></a>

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

6. Construct a BST from a preorder traversal (Core)

Build the BST that has the given preorder list.

```text
[8, 5, 1, 7, 10, 12] -> inorder 1 5 7 8 10 12, root 8
```

<a id="59-medium-q6-upper-limit-for-each-subtree"></a>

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

7. Inorder successor and predecessor in BST (Core)

Return the largest value smaller than `x` and the smallest value larger than `x`, with `-1` for a missing one.

```text
tree [5, 2, 10, 1, 4, 7, 12], x = 10 -> [7, 12]
```

<a id="59-medium-q7-two-searches-that-remember-the-turn"></a>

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

---

<a id="60-binary-search-trees-faqs"></a>

## 60. Binary Search Trees: FAQs

### Theory

Treat the BST as a sorted list that you can read step by step, from either end, without writing it down first.

1. **Iterator**: pause the inorder traversal. The stack holds the nodes whose turn is still to come.
2. **Two iterators**: one forwards, one backwards. Together they are the two pointers of a sorted array.
3. **Swapped nodes**: in the sorted order, a swap creates one or two places where the order falls.
4. **BST inside a tree**: each subtree reports its size, smallest and largest value to its parent.

> **Analogy** 🧭
>
> **Picture it — a bookmark**
>
> An iterator is a bookmark in a book. You read one page, put the bookmark in, and later you continue exactly there. You never have to copy the whole book.

```javascript
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

function leftSpine(root) {
    const stack = [];
    for (let node = root; node; node = node.left) stack.push(node.val);
    return stack;   // the last item is the smallest value
}

console.log(leftSpine(toTree([7, 3, 15, 1, 5])));  // [ 7, 3, 1 ]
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

def left_spine(root):
    stack = []
    node = root
    while node:
        stack.append(node.val)
        node = node.left
    return stack   # the last item is the smallest value

print(left_spine(to_tree([7, 3, 15, 1, 5])))  # [7, 3, 1]
```

> **Interactive animation:** `code 60-c1`

> **Tip**
>
> When a question about a BST sounds like "sorted array", take the array solution and replace the index by an iterator.

> **Key idea**
>
> Pause the traversal, run it from both ends, or watch where the order breaks.

### Questions

1. BST iterator (Core)

Build an iterator: `next()` returns the next smallest value and `hasNext()` tells whether there is one. Use only `O(height)` memory.

```text
tree [7, 3, 15, null, null, 9, 20] -> 3, 7, 9, 15, 20
```

<a id="60-binary-search-trees-faqs-q1-stack-of-the-left-side"></a>

#### 1. Stack of the left side **T(1), S(H)**

The stack holds the way down to the next node. `next()` takes the top. If it has a right child, the next values are in there, so push this child and its whole left side.

```javascript
// Approach: Stack of the left side
class TreeNode {
    constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
const toTree = (a, i = 0) => (i < a.length && a[i] !== null ? new TreeNode(a[i], toTree(a, 2 * i + 1), toTree(a, 2 * i + 2)) : null);

class BstIterator {
    constructor(root) { this.stack = []; this.pushLeft(root); }
    pushLeft(node) {
        while (node) {
            this.stack.push(node);
            node = node.left;
        }
    }
    next() {
        const node = this.stack.pop();
        this.pushLeft(node.right);
        return node.val;
    }
    hasNext() { return this.stack.length > 0; }
}

const it = new BstIterator(toTree([7, 3, 15, null, null, 9, 20]));
const out = [];
while (it.hasNext()) out.push(it.next());
console.log(out);  // [ 3, 7, 9, 15, 20 ]

// Time Complexity: O(1) - per call on average: every node is pushed and popped once
// Space Complexity: O(H) - the stack
```

```python
# Approach: Stack of the left side
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def to_tree(a, i=0):
    if i >= len(a) or a[i] is None:
        return None
    return TreeNode(a[i], to_tree(a, 2 * i + 1), to_tree(a, 2 * i + 2))

class BstIterator:
    def __init__(self, root):
        self.stack = []
        self.push_left(root)

    def push_left(self, node):
        while node:
            self.stack.append(node)
            node = node.left

    def next(self):
        node = self.stack.pop()
        self.push_left(node.right)
        return node.val

    def has_next(self):
        return len(self.stack) > 0

it = BstIterator(to_tree([7, 3, 15, None, None, 9, 20]))
out = []
while it.has_next():
    out.append(it.next())
print(out)  # [3, 7, 9, 15, 20]

# Time Complexity: O(1) - per call on average: every node is pushed and popped once
# Space Complexity: O(H) - the stack
```

> **Interactive animation:** `code 60-q1`

2. Two sum in BST (Core)

Return whether two different nodes add up to `target`.

```text
tree [5, 3, 6, 2, 4, null, 7], target 9 -> true
```

<a id="60-binary-search-trees-faqs-q2-set-of-seen-values"></a>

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

<a id="60-binary-search-trees-faqs-q2-two-iterators"></a>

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

3. Correct BST with two nodes swapped (Pro)

The values of exactly two nodes were swapped by mistake. Repair the tree without changing its shape.

```text
inorder 3 2 1 -> 1 and 3 were swapped -> 1 2 3
```

<a id="60-binary-search-trees-faqs-q3-find-the-falls-in-the-sorted-order"></a>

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

4. Largest BST in Binary Tree (Pro)

Return the number of nodes in the largest subtree that is a BST.

```text
tree [10, 5, 15, 1, 8, null, 7] -> 3   (5, 1, 8)
```

<a id="60-binary-search-trees-faqs-q4-report-size-and-range-upwards"></a>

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

<a id="unit-15"></a>

## Unit 15 — Heaps

Always know the smallest or the largest item, while items come and go.

---

<a id="61-theory-and-implementation"></a>

## 61. Theory and Implementation

### Theory

A heap always knows its smallest (or largest) item. It does not keep everything sorted, only as much order as that one question needs, and this makes it fast.

- **Look at the top** `O(1)` <!-- great -->
- **Insert** `O(log N)` <!-- great -->
- **Remove the top** `O(log N)` <!-- great -->
- **Build from N items** `O(N)` <!-- good -->

<a id="61-theory-and-implementation-heaps-theory-video"></a>

#### Heaps (Theory Video)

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

<a id="61-theory-and-implementation-q1-move-up-or-down"></a>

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

<a id="61-theory-and-implementation-q2-move-down-from-the-last-parent"></a>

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

<a id="61-theory-and-implementation-q3-up-after-push-down-after-pop"></a>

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

4. Implement Max Heap (Core)

Build a max heap: the largest item is always on top.

```text
push 5, 2, 8, 1: pop -> 8, 5, 2
```

<a id="61-theory-and-implementation-q4-turn-the-comparisons-around"></a>

#### 1. Turn the comparisons around **T(log N), S(N)**

Only two comparisons change: the parent must be **larger**, and on the way down you take the **larger** child. The shape and the index formulas stay the same.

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

5. Check if an array represents a min heap (Core)

Return `true` if the array is a valid min heap.

```text
[10, 20, 30, 21, 23] -> true      [10, 20, 30, 25, 15] -> false
```

<a id="61-theory-and-implementation-q5-compare-every-item-with-its-parent"></a>

#### 1. Compare every item with its parent **T(N), S(1)**

The shape is always right for an array. So only the order must be checked: no item may be smaller than its parent.

```javascript
// Approach: Compare every item with its parent
function isMinHeap(nums) {
    for (let i = 1; i < nums.length; i++) {
        const parent = (i - 1) >> 1;
        if (nums[parent] > nums[i]) return false;
    }
    return true;
}

console.log(isMinHeap([10, 20, 30, 21, 23]));  // true
console.log(isMinHeap([10, 20, 30, 25, 15]));  // false

// Time Complexity: O(N) - one comparison per item
// Space Complexity: O(1) - one index
```

```python
# Approach: Compare every item with its parent
def is_min_heap(nums):
    for i in range(1, len(nums)):
        parent = (i - 1) >> 1
        if nums[parent] > nums[i]:
            return False
    return True

print(is_min_heap([10, 20, 30, 21, 23]))  # True
print(is_min_heap([10, 20, 30, 25, 15]))  # False

# Time Complexity: O(N) - one comparison per item
# Space Complexity: O(1) - one index
```

> **Interactive animation:** `code 61-q5`

6. Convert Min Heap to Max Heap (Core)

Change a min heap into a max heap, in place.

```text
[10, 20, 30, 21, 23] -> [30, 23, 10, 21, 20]
```

<a id="61-theory-and-implementation-q6-build-it-new"></a>

#### 1. Build it new **T(N), S(1)**

The min heap order does not help here. Forget it and build a max heap from the array, from the last parent to the root. That is linear, so there is nothing to gain from a clever conversion.

```javascript
// Approach: Build it new
function toMaxHeap(nums) {
    const n = nums.length;
    for (let start = Math.floor(n / 2) - 1; start >= 0; start--) {
        let i = start;
        while (2 * i + 1 < n) {
            let child = 2 * i + 1;
            if (child + 1 < n && nums[child + 1] > nums[child]) child++;
            if (nums[i] >= nums[child]) break;
            [nums[i], nums[child]] = [nums[child], nums[i]];
            i = child;
        }
    }
    return nums;
}

console.log(toMaxHeap([10, 20, 30, 21, 23]));  // [ 30, 23, 10, 21, 20 ]

// Time Complexity: O(N) - building a heap is linear
// Space Complexity: O(1) - in place
```

```python
# Approach: Build it new
def to_max_heap(nums):
    n = len(nums)
    for start in range(n // 2 - 1, -1, -1):
        i = start
        while 2 * i + 1 < n:
            child = 2 * i + 1
            if child + 1 < n and nums[child + 1] > nums[child]:
                child += 1
            if nums[i] >= nums[child]:
                break
            nums[i], nums[child] = nums[child], nums[i]
            i = child
    return nums

print(to_max_heap([10, 20, 30, 21, 23]))  # [30, 23, 10, 21, 20]

# Time Complexity: O(N) - building a heap is linear
# Space Complexity: O(1) - in place
```

> **Interactive animation:** `code 61-q6`

7. Heap Sort (Pro)

Sort the array in increasing order with a heap, in place.

```text
[4, 1, 3, 9, 7] -> [1, 3, 4, 7, 9]
```

<a id="61-theory-and-implementation-q7-max-heap-then-move-the-top-to-the-end"></a>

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

8. K-th Largest element in an array (Pro)

Return the `k`-th largest item, without sorting the whole array.

```text
[3, 2, 1, 5, 6, 4], k = 2 -> 5
```

<a id="61-theory-and-implementation-q8-min-heap-with-k-items"></a>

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

<a id="61-theory-and-implementation-q8-quickselect"></a>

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

---

<a id="62-heaps-faqs"></a>

## 62. Heaps: FAQs

### Theory

Use a heap when you need the best item again and again while the data changes. If you need it only once, one pass or one sort is simpler.

1. **Top k**: a heap with only `k` items. For the largest, use a **min** heap, so that the weakest is on top.
2. **k sorted sources**: a heap with one item from each source. Take the smallest and refill from the same source.
3. **Median**: two heaps, one for each half.
4. **Repeated merging**: always take the two smallest.
5. **Lazy generation**: start with the best candidate, and add its neighbours only when it is taken.

<a id="62-heaps-faqs-which-heap"></a>

#### Which heap?

1. "The k **largest**" needs a **min** heap of size `k`.
2. "The k **smallest**" needs a **max** heap of size `k`.
3. The top must be the item that you want to throw out next.

> **Analogy** ⛰️
>
> **Picture it — a list of best scores**
>
> A game shows the ten best scores. A new score is compared only with the tenth, the weakest on the list. If it is better, the weakest one leaves. The list never needs the scores below.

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

> **Tip**
>
> In Python, push negative numbers for a max heap, or tuples such as `(priority, value)` for a sorting key.

> **Warning**
>
> If two tuples have the same priority, Python compares the next field. Add an index if the values themselves cannot be compared.

> **Key idea**
>
> A heap gives you the best item now. Keep it small, and refill it only when something leaves.

### Questions

1. Kth largest element in a stream of running integers (Pro)

Numbers arrive one by one. After each one, return the `k`-th largest number so far.

```text
k = 3, start [1, 2, 3, 4], add 5 -> 3, add 2 -> 3, add 7 -> 4
```

<a id="62-heaps-faqs-q1-min-heap-of-size-k"></a>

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

2. Sort a K-Sorted Array (Core)

Every item is at most `k` places away from its sorted position. Sort the array.

```text
[6, 5, 3, 2, 8, 10, 9], k = 3 -> [2, 3, 5, 6, 8, 9, 10]
```

<a id="62-heaps-faqs-q2-heap-with-k-1-items"></a>

#### 1. Heap with k + 1 items **T(N log K), S(K)**

The smallest item must be among the first `k + 1`. Keep that many in a min heap. Taking the smallest gives the next item of the answer, and then the next candidate comes in.

```javascript
// Approach: Heap with k + 1 items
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

function sortNearly(nums, k) {
    const heap = new Heap((a, b) => a < b);
    const out = [];
    for (const x of nums) {
        heap.push(x);
        if (heap.size > k) out.push(heap.pop());
    }
    while (heap.size) out.push(heap.pop());
    return out;
}

console.log(sortNearly([6, 5, 3, 2, 8, 10, 9], 3));
// [
//   2, 3,  5, 6,
//   8, 9, 10
// ]

// Time Complexity: O(N log K) - every item enters the heap once
// Space Complexity: O(K) - the heap
```

```python
# Approach: Heap with k + 1 items
import heapq

def sort_nearly(nums, k):
    heap, out = [], []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            out.append(heapq.heappop(heap))
    while heap:
        out.append(heapq.heappop(heap))
    return out

print(sort_nearly([6, 5, 3, 2, 8, 10, 9], 3))  # [2, 3, 5, 6, 8, 9, 10]

# Time Complexity: O(N log K) - every item enters the heap once
# Space Complexity: O(K) - the heap
```

> **Interactive animation:** `code 62-q2`

3. Merge K sorted Lists (Pro)

Merge `k` sorted linked lists into one sorted list.

```text
1 -> 4 -> 5,  1 -> 3 -> 4,  2 -> 6   gives   1 1 2 3 4 4 5 6
```

<a id="62-heaps-faqs-q3-heap-with-the-front-of-each-list"></a>

#### 1. Heap with the front of each list **T(N log K), S(K)**

The next node of the answer is the smallest of the `k` front nodes. A heap finds it in `log k` steps. After taking a node, push the next one from the same list.

```javascript
// Approach: Heap with the front of each list
class ListNode {
    constructor(val, next = null) { this.val = val; this.next = next; }
}
const toList = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => { const out = []; for (let n = head; n; n = n.next) out.push(n.val); return out; };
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

function mergeAll(lists) {
    const heap = new Heap((a, b) => a.val < b.val);
    for (const head of lists) if (head) heap.push(head);
    const dummy = new ListNode(0);
    let tail = dummy;
    while (heap.size) {
        const node = heap.pop();
        tail.next = node;
        tail = node;
        if (node.next) heap.push(node.next);
    }
    return dummy.next;
}

console.log(toArray(mergeAll([[1, 4, 5], [1, 3, 4], [2, 6]].map(toList))).join(" "));  // 1 1 2 3 4 4 5 6

// Time Complexity: O(N log K) - every node enters the heap once; n is the total number of nodes
// Space Complexity: O(K) - one node per list
```

```python
# Approach: Heap with the front of each list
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

import heapq

def merge_all(lists):
    heap = []
    for i, head in enumerate(lists):
        if head:
            heapq.heappush(heap, (head.val, i, head))
    dummy = ListNode(0)
    tail = dummy
    while heap:
        _, i, node = heapq.heappop(heap)
        tail.next = node
        tail = node
        if node.next:
            heapq.heappush(heap, (node.next.val, i, node.next))
    return dummy.next

merged = merge_all([to_list(v) for v in [[1, 4, 5], [1, 3, 4], [2, 6]]])
print(" ".join(str(v) for v in to_array(merged)))  # 1 1 2 3 4 4 5 6

# Time Complexity: O(N log K) - every node enters the heap once; n is the total number of nodes
# Space Complexity: O(K) - one node per list
```

> **Interactive animation:** `code 62-q3`

4. Replace Elements by Their Rank (Core)

Replace each item by its rank. The smallest item has rank 1, and equal items have the same rank.

```text
[20, 15, 26, 2, 98, 6] -> [4, 3, 5, 1, 6, 2]
```

<a id="62-heaps-faqs-q4-take-the-items-from-a-heap"></a>

#### 1. Take the items from a heap **T(N log N), S(N)**

A min heap of pairs `(value, index)` gives the items from small to large. The rank grows only when the value changes. The index tells you where to write it.

```javascript
// Approach: Take the items from a heap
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

function toRanks(nums) {
    const heap = new Heap((a, b) => a[0] < b[0]);
    nums.forEach((x, i) => heap.push([x, i]));
    const out = Array(nums.length).fill(0);
    let rank = 0, last = null;
    while (heap.size) {
        const [x, i] = heap.pop();
        if (x !== last) rank++;
        last = x;
        out[i] = rank;
    }
    return out;
}

console.log(toRanks([20, 15, 26, 2, 98, 6]));  // [ 4, 3, 5, 1, 6, 2 ]
console.log(toRanks([5, 5, 1]));  // [ 2, 2, 1 ]

// Time Complexity: O(N log N) - n heap operations
// Space Complexity: O(N) - the heap and the answer
```

```python
# Approach: Take the items from a heap
import heapq

def to_ranks(nums):
    heap = [(x, i) for i, x in enumerate(nums)]
    heapq.heapify(heap)
    out = [0] * len(nums)
    rank, last = 0, None
    while heap:
        x, i = heapq.heappop(heap)
        if x != last:
            rank += 1
        last = x
        out[i] = rank
    return out

print(to_ranks([20, 15, 26, 2, 98, 6]))  # [4, 3, 5, 1, 6, 2]
print(to_ranks([5, 5, 1]))  # [2, 2, 1]

# Time Complexity: O(N log N) - n heap operations
# Space Complexity: O(N) - the heap and the answer
```

> **Interactive animation:** `code 62-q4`

5. Task Scheduler (Core)

Each task takes one unit of time. Between two equal tasks there must be at least `n` units. Return the shortest total time, including idle units.

```text
tasks A A A B B B, n = 2 -> 8   (A B _ A B _ A B)
```

<a id="62-heaps-faqs-q5-most-frequent-task-first"></a>

#### 1. Most frequent task first **T(T), S(1)**

Work in rounds of `n + 1` units. In each round run different tasks, those with the most repetitions first, because they cause the waiting. Put the reduced counts back afterwards. The last round may be shorter.

```javascript
// Approach: Most frequent task first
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

function leastTime(tasks, n) {
    const count = new Map();
    for (const t of tasks) count.set(t, (count.get(t) ?? 0) + 1);
    const heap = new Heap((a, b) => a > b);
    for (const c of count.values()) heap.push(c);
    let time = 0;
    while (heap.size) {
        const again = [];
        let used = 0;
        for (let i = 0; i <= n && heap.size; i++) {
            const c = heap.pop();
            used++;
            if (c > 1) again.push(c - 1);
        }
        for (const c of again) heap.push(c);
        time += heap.size ? n + 1 : used;
    }
    return time;
}

console.log(leastTime(["A", "A", "A", "B", "B", "B"], 2));  // 8
console.log(leastTime(["A", "B", "C"], 3));  // 3

// Time Complexity: O(T) - t is the total time; the heap has at most 26 entries
// Space Complexity: O(1) - 26 counters
```

```python
# Approach: Most frequent task first
import heapq

def least_time(tasks, n):
    count = {}
    for t in tasks:
        count[t] = count.get(t, 0) + 1
    heap = [-c for c in count.values()]
    heapq.heapify(heap)
    time = 0
    while heap:
        again, used = [], 0
        for _ in range(n + 1):
            if not heap:
                break
            c = -heapq.heappop(heap)
            used += 1
            if c > 1:
                again.append(c - 1)
        for c in again:
            heapq.heappush(heap, -c)
        time += n + 1 if heap else used
    return time

print(least_time(["A", "A", "A", "B", "B", "B"], 2))  # 8
print(least_time(["A", "B", "C"], 3))  # 3

# Time Complexity: O(T) - t is the total time; the heap has at most 26 entries
# Space Complexity: O(1) - 26 counters
```

<a id="62-heaps-faqs-q5-count-the-gaps"></a>

#### 2. Count the gaps **T(N), S(1)**

The most frequent task with `m` repetitions creates `m - 1` blocks of `n + 1` units. Behind the last block stand all tasks that also have `m` repetitions. If there are more tasks than this frame has places, no idle time is needed at all.

```javascript
// Approach: Count the gaps
function leastTime(tasks, n) {
    const count = new Map();
    for (const t of tasks) count.set(t, (count.get(t) ?? 0) + 1);
    const highest = Math.max(...count.values());
    let last = 0;
    for (const c of count.values()) if (c === highest) last++;
    const frame = (highest - 1) * (n + 1) + last;
    return Math.max(frame, tasks.length);
}

console.log(leastTime(["A", "A", "A", "B", "B", "B"], 2));  // 8
console.log(leastTime(["A", "B", "C"], 3));  // 3

// Time Complexity: O(N) - one pass to count
// Space Complexity: O(1) - 26 counters
```

```python
# Approach: Count the gaps
def least_time(tasks, n):
    count = {}
    for t in tasks:
        count[t] = count.get(t, 0) + 1
    highest = max(count.values())
    last = 0
    for c in count.values():
        if c == highest:
            last += 1
    frame = (highest - 1) * (n + 1) + last
    return max(frame, len(tasks))

print(least_time(["A", "A", "A", "B", "B", "B"], 2))  # 8
print(least_time(["A", "B", "C"], 3))  # 3

# Time Complexity: O(N) - one pass to count
# Space Complexity: O(1) - 26 counters
```

> **Interactive animation:** `code 62-q5`

6. Hand of Straights (Core)

Return whether the cards can be divided into groups of `size` consecutive numbers.

```text
[1, 2, 3, 6, 2, 3, 4, 7, 8], size 3 -> true   (1 2 3, 2 3 4, 6 7 8)
```

<a id="62-heaps-faqs-q6-start-at-the-smallest-card"></a>

#### 1. Start at the smallest card **T(N log N), S(N)**

The smallest card can only be the **first** card of a group. So there is no choice: start a group there and take the next `size - 1` numbers. If one of them is missing, it is impossible. Then continue with the smallest card that is left.

```javascript
// Approach: Start at the smallest card
function isStraightHand(hand, size) {
    if (hand.length % size !== 0) return false;
    const count = new Map();
    for (const c of hand) count.set(c, (count.get(c) ?? 0) + 1);
    const cards = [...count.keys()].sort((a, b) => a - b);
    for (const first of cards) {
        const groups = count.get(first);
        if (groups === 0) continue;
        for (let c = first; c < first + size; c++) {
            if ((count.get(c) ?? 0) < groups) return false;
            count.set(c, count.get(c) - groups);
        }
    }
    return true;
}

console.log(isStraightHand([1, 2, 3, 6, 2, 3, 4, 7, 8], 3));  // true
console.log(isStraightHand([1, 2, 3, 4, 5], 4));  // false

// Time Complexity: O(N log N) - sorting the different values
// Space Complexity: O(N) - one counter per different value
```

```python
# Approach: Start at the smallest card
def is_straight_hand(hand, size):
    if len(hand) % size != 0:
        return False
    count = {}
    for c in hand:
        count[c] = count.get(c, 0) + 1
    for first in sorted(count):
        groups = count[first]
        if groups == 0:
            continue
        for c in range(first, first + size):
            if count.get(c, 0) < groups:
                return False
            count[c] -= groups
    return True

print(is_straight_hand([1, 2, 3, 6, 2, 3, 4, 7, 8], 3))  # True
print(is_straight_hand([1, 2, 3, 4, 5], 4))  # False

# Time Complexity: O(N log N) - sorting the different values
# Space Complexity: O(N) - one counter per different value
```

> **Interactive animation:** `code 62-q6`

7. Design Twitter (Core)

Build `postTweet(user, tweet)`, `follow(a, b)`, `unfollow(a, b)` and `getNewsFeed(user)`. The feed shows the 10 newest tweets of the user and of everybody they follow.

```text
1 posts 5, 1 follows 2, 2 posts 6 -> feed of 1: [6, 5]
```

<a id="62-heaps-faqs-q7-merge-the-newest-tweets-with-a-heap"></a>

#### 1. Merge the newest tweets with a heap **T(F + 10 log F), S(U + T)**

Each user has a list of tweets with a time stamp, the newest at the end. The feed merges `k` sorted lists: put the newest tweet of each followed user in a max heap, take the newest, and refill from the same user. Stop after 10.

```javascript
// Approach: Merge the newest tweets with a heap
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

class Twitter {
    constructor() { this.time = 0; this.tweets = new Map(); this.following = new Map(); }
    postTweet(user, tweet) {
        if (!this.tweets.has(user)) this.tweets.set(user, []);
        this.tweets.get(user).push([this.time++, tweet]);
    }
    follow(a, b) {
        if (!this.following.has(a)) this.following.set(a, new Set());
        this.following.get(a).add(b);
    }
    unfollow(a, b) { this.following.get(a)?.delete(b); }
    getNewsFeed(user) {
        const heap = new Heap((x, y) => x[0] > y[0]);
        const add = (who, i) => {
            if (i >= 0) heap.push([...this.tweets.get(who)[i], who, i]);
        };
        for (const who of new Set([user, ...(this.following.get(user) ?? [])])) {
            add(who, (this.tweets.get(who)?.length ?? 0) - 1);
        }
        const feed = [];
        while (heap.size && feed.length < 10) {
            const [, tweet, who, i] = heap.pop();
            feed.push(tweet);
            add(who, i - 1);
        }
        return feed;
    }
}

const tw = new Twitter();
tw.postTweet(1, 5);
tw.follow(1, 2);
tw.postTweet(2, 6);
const before = tw.getNewsFeed(1);
tw.unfollow(1, 2);
console.log([before, tw.getNewsFeed(1)]);  // [ [ 6, 5 ], [ 5 ] ]

// Time Complexity: O(F + 10 log F) - per feed; f is the number of followed users
// Space Complexity: O(U + T) - all follow relations and tweets
```

```python
# Approach: Merge the newest tweets with a heap
import heapq

class Twitter:
    def __init__(self):
        self.time = 0
        self.tweets = {}
        self.following = {}

    def post_tweet(self, user, tweet):
        self.tweets.setdefault(user, []).append((self.time, tweet))
        self.time += 1

    def follow(self, a, b):
        self.following.setdefault(a, set()).add(b)

    def unfollow(self, a, b):
        self.following.get(a, set()).discard(b)

    def get_news_feed(self, user):
        heap = []

        def add(who, i):
            if i >= 0:
                time, tweet = self.tweets[who][i]
                heapq.heappush(heap, (-time, tweet, who, i))

        for who in {user} | self.following.get(user, set()):
            add(who, len(self.tweets.get(who, [])) - 1)
        feed = []
        while heap and len(feed) < 10:
            _, tweet, who, i = heapq.heappop(heap)
            feed.append(tweet)
            add(who, i - 1)
        return feed

tw = Twitter()
tw.post_tweet(1, 5)
tw.follow(1, 2)
tw.post_tweet(2, 6)
before = tw.get_news_feed(1)
tw.unfollow(1, 2)
print([before, tw.get_news_feed(1)])  # [[6, 5], [5]]

# Time Complexity: O(F + 10 log F) - per feed; f is the number of followed users
# Space Complexity: O(U + T) - all follow relations and tweets
```

> **Interactive animation:** `code 62-q7`

8. Minimum Cost to Connect Sticks (Core)

Connecting two sticks costs the sum of their lengths. Return the smallest cost to connect all sticks to one.

```text
[2, 4, 3] -> 14   (2 + 3 = 5, then 5 + 4 = 9)
```

<a id="62-heaps-faqs-q8-always-join-the-two-shortest"></a>

#### 1. Always join the two shortest **T(N log N), S(N)**

A stick is paid again in every later join. So long sticks should be joined as late as possible. Always take the two shortest, and put the result back, because it is a stick like any other.

```javascript
// Approach: Always join the two shortest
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

function connectSticks(sticks) {
    const heap = new Heap((a, b) => a < b);
    for (const s of sticks) heap.push(s);
    let cost = 0;
    while (heap.size > 1) {
        const joined = heap.pop() + heap.pop();
        cost += joined;
        heap.push(joined);
    }
    return cost;
}

console.log(connectSticks([2, 4, 3]));  // 14
console.log(connectSticks([1, 8, 3, 5]));  // 30

// Time Complexity: O(N log N) - n - 1 joins
// Space Complexity: O(N) - the heap
```

```python
# Approach: Always join the two shortest
import heapq

def connect_sticks(sticks):
    heap = sticks[:]
    heapq.heapify(heap)
    cost = 0
    while len(heap) > 1:
        joined = heapq.heappop(heap) + heapq.heappop(heap)
        cost += joined
        heapq.heappush(heap, joined)
    return cost

print(connect_sticks([2, 4, 3]))  # 14
print(connect_sticks([1, 8, 3, 5]))  # 30

# Time Complexity: O(N log N) - n - 1 joins
# Space Complexity: O(N) - the heap
```

> **Interactive animation:** `code 62-q8`

9. Maximum Sum Combination (Core)

Take one number from each array and add them. Return the `k` largest sums of all combinations.

```text
[7, 3], [1, 6], k = 2 -> [13, 9]
```

<a id="62-heaps-faqs-q9-start-at-the-best-pair-add-its-neighbours"></a>

#### 1. Start at the best pair, add its neighbours **T(N log N + K log K), S(N + K)**

Sort both arrays from large to small. The best sum is at `(0, 0)`. The next best can only be a neighbour of a pair that was already taken: `(i + 1, j)` or `(i, j + 1)`. A set prevents adding the same pair twice.

```javascript
// Approach: Start at the best pair, add its neighbours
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

function maxCombinations(a, b, k) {
    a.sort((x, y) => y - x);
    b.sort((x, y) => y - x);
    const heap = new Heap((p, q) => p[0] > q[0]);
    const seen = new Set(["0,0"]);
    heap.push([a[0] + b[0], 0, 0]);
    const out = [];
    while (out.length < k && heap.size) {
        const [sum, i, j] = heap.pop();
        out.push(sum);
        for (const [x, y] of [[i + 1, j], [i, j + 1]]) {
            if (x < a.length && y < b.length && !seen.has(`${x},${y}`)) {
                seen.add(`${x},${y}`);
                heap.push([a[x] + b[y], x, y]);
            }
        }
    }
    return out;
}

console.log(maxCombinations([7, 3], [1, 6], 2));  // [ 13, 9 ]
console.log(maxCombinations([3, 4, 5], [2, 6, 3], 3));  // [ 11, 10, 9 ]

// Time Complexity: O(N log N + K log K) - sorting and k heap operations
// Space Complexity: O(N + K) - sorted copies, heap and visited pairs
```

```python
# Approach: Start at the best pair, add its neighbours
import heapq

def max_combinations(a, b, k):
    a.sort(reverse=True)
    b.sort(reverse=True)
    heap = [(-(a[0] + b[0]), 0, 0)]
    seen = {(0, 0)}
    out = []
    while len(out) < k and heap:
        total, i, j = heapq.heappop(heap)
        out.append(-total)
        for x, y in ((i + 1, j), (i, j + 1)):
            if x < len(a) and y < len(b) and (x, y) not in seen:
                seen.add((x, y))
                heapq.heappush(heap, (-(a[x] + b[y]), x, y))
    return out

print(max_combinations([7, 3], [1, 6], 2))  # [13, 9]
print(max_combinations([3, 4, 5], [2, 6, 3], 3))  # [11, 10, 9]

# Time Complexity: O(N log N + K log K) - sorting and k heap operations
# Space Complexity: O(N + K) - sorted copies, heap and visited pairs
```

> **Interactive animation:** `code 62-q9`

10. Find Median from Data Stream (Pro)

Numbers arrive one by one. Return the median of all numbers so far at any time.

```text
add 1, add 2 -> 1.5, add 3 -> 2
```

<a id="62-heaps-faqs-q10-two-heaps"></a>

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

11. Top K Frequent Elements (Core)

Return the `k` most frequent items, in any order. Here the most frequent comes first.

```text
[1, 1, 1, 2, 2, 3], k = 2 -> [1, 2]
```

<a id="62-heaps-faqs-q11-heap-of-size-k"></a>

#### 1. Heap of size k **T(N log K), S(N)**

Count first. Then keep the `k` items with the highest counts in a min heap that compares counts.

```javascript
// Approach: Heap of size k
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

function topFrequent(nums, k) {
    const count = new Map();
    for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
    const heap = new Heap((a, b) => a[0] < b[0]);
    for (const [x, c] of count) {
        heap.push([c, x]);
        if (heap.size > k) heap.pop();
    }
    const out = [];
    while (heap.size) out.push(heap.pop()[1]);
    return out.reverse();
}

console.log(topFrequent([1, 1, 1, 2, 2, 3], 2));  // [ 1, 2 ]

// Time Complexity: O(N log K) - one pass, then at most n heap operations
// Space Complexity: O(N) - the counters
```

```python
# Approach: Heap of size k
import heapq

def top_frequent(nums, k):
    count = {}
    for x in nums:
        count[x] = count.get(x, 0) + 1
    heap = []
    for x, c in count.items():
        heapq.heappush(heap, (c, x))
        if len(heap) > k:
            heapq.heappop(heap)
    out = []
    while heap:
        out.append(heapq.heappop(heap)[1])
    return out[::-1]

print(top_frequent([1, 1, 1, 2, 2, 3], 2))  # [1, 2]

# Time Complexity: O(N log K) - one pass, then at most n heap operations
# Space Complexity: O(N) - the counters
```

<a id="62-heaps-faqs-q11-buckets-by-frequency"></a>

#### 2. Buckets by frequency **T(N), S(N)**

A frequency is at most `n`. So use the frequency as an index: bucket `f` holds all items that appear `f` times. Read the buckets from the back until you have `k` items.

```javascript
// Approach: Buckets by frequency
function topFrequent(nums, k) {
    const count = new Map();
    for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
    const buckets = Array.from({ length: nums.length + 1 }, () => []);
    for (const [x, c] of count) buckets[c].push(x);
    const out = [];
    for (let f = nums.length; f > 0; f--) {
        for (const x of buckets[f]) {
            if (out.length < k) out.push(x);
        }
    }
    return out;
}

console.log(topFrequent([1, 1, 1, 2, 2, 3], 2));  // [ 1, 2 ]

// Time Complexity: O(N) - counting and one pass over the buckets
// Space Complexity: O(N) - the counters and buckets
```

```python
# Approach: Buckets by frequency
def top_frequent(nums, k):
    count = {}
    for x in nums:
        count[x] = count.get(x, 0) + 1
    buckets = [[] for _ in range(len(nums) + 1)]
    for x, c in count.items():
        buckets[c].append(x)
    out = []
    for f in range(len(nums), 0, -1):
        for x in buckets[f]:
            if len(out) < k:
                out.append(x)
    return out

print(top_frequent([1, 1, 1, 2, 2, 3], 2))  # [1, 2]

# Time Complexity: O(N) - counting and one pass over the buckets
# Space Complexity: O(N) - the counters and buckets
```

> **Interactive animation:** `code 62-q11`
