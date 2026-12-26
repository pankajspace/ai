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
