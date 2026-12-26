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
