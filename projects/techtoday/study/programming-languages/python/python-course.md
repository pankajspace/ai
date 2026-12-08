<!--
Source: python-course.html
Title: Python Course | TechToday
Description: A complete Python course from everyday fundamentals (variables, collections, functions, OOP, files) to CPython internals, descriptors, generators, decorators, typing, asyncio, concurrency, and testing.
-->

<a id="python-course"></a>

# Python

This course runs from everyday Python fundamentals to CPython internals and production engineering on one page. Start with **Basic** (Topics 1–16) to get productive quickly, then move into **Advanced** (Topics 17–42) once the core syntax feels natural. Press **Play** on the interactive animations to watch each mechanism step through in real time.

<a id="table-of-contents"></a>

## Table of Contents

**Basic**

1. [Hello Python & How It Runs](#1-hello-python)
2. [Variables, Names & Core Types](#2-variables-and-types)
3. [Operators & Expressions](#3-operators)
4. [Strings & Formatting](#4-strings)
5. [Control Flow](#5-control-flow)
6. [Loops & Iteration](#6-loops)
7. [Lists & Tuples](#7-lists-and-tuples)
8. [Dictionaries & Sets](#8-dicts-and-sets)
9. [Comprehensions](#9-comprehensions)
10. [Functions](#10-functions)
11. [Classes & OOP Basics](#11-classes-basics)
12. [Error Handling](#12-error-handling)
13. [Modules, Packages & Imports](#13-modules-and-imports)
14. [File I/O & Context Managers](#14-file-io)
15. [Virtual Environments & Packages](#15-virtual-environments)
16. [Basic Recap](#16-basic-recap)

**Advanced**

17. [CPython Object Model & Memory](#17-object-model-and-memory)
18. [Scope, Namespaces & Closures](#18-scope-and-closures)
19. [Advanced Functions: `*args`, `**kwargs`, `/` & `*`](#19-advanced-functions)
20. [Unpacking, Destructuring & Pattern Matching](#20-unpacking-and-matching)
21. [Strings, Bytes & Encoding In Depth](#21-strings-and-encoding)
22. [OOP In Depth: Inheritance, MRO & Composition](#22-oop-in-depth)
23. [Magic / Dunder Methods (Data Model)](#23-dunder-methods)
24. [Descriptors & Attribute Lookup](#24-descriptors)
25. [Dataclasses & Enums](#25-dataclasses-and-enums)
26. [Iterators & Generators](#26-iterators-and-generators)
27. [Decorators](#27-decorators)
28. [Context Managers In Depth](#28-context-managers)
29. [Functional Tools: `map`, `filter`, `reduce` & `functools`](#29-functional-tools)
30. [Type Hints & Static Typing](#30-type-hints)
31. [Collections & `itertools` Deep Dive](#31-collections-and-itertools)
32. [Regular Expressions (`re`)](#32-regular-expressions)
33. [Date, Time & Timezones (`datetime`, `zoneinfo`)](#33-datetime)
34. [Advanced File I/O, Serialization & Logging](#34-files-serialization-logging)
35. [Async / Await (`asyncio`)](#35-asyncio)
36. [Threading, Multiprocessing & the GIL](#36-concurrency-and-gil)
37. [Packaging, Dependency Management & Tooling](#37-packaging-and-tooling)
38. [Testing & Debugging](#38-testing-and-debugging)
39. [Pythonic Idioms, Pitfalls & Performance](#39-pythonic-idioms)
40. [Python Cheat Sheet](#40-cheat-sheet)
41. [Pattern-Recognition & Decision Playbook](#41-decision-playbook)
42. [Where to Go Next](#42-where-to-go-next)

---

<a id="basic"></a>

## Basic

The everyday fundamentals you use every week — values, collections, functions, classes, files, and environments. If you stop after Topic 16, you can write clean, idiomatic Python scripts and small applications.

<a id="unit-1"></a>

## Unit 1 — Core Foundations

How Python executes your code, how names bind to objects, and the core building blocks of expressions, text, branching, and loops.

<a id="1-hello-python"></a>

## 1. Hello Python & How It Runs

- **Execution** `Bytecode VM` <!-- great -->
- **Typing** `Dynamic, Strong` <!-- good -->
- **Blocks** `4-space indent` <!-- great -->
- **Entry** `python3 app.py` <!-- good -->

Python is an **interpreted, bytecode-compiled** language. You never run a separate compile step yourself: when you run `python3 app.py`, CPython reads the source file, parses it into an Abstract Syntax Tree (AST), compiles it into compact **bytecode** instructions (cached in `__pycache__/*.pyc` for imported modules), and executes those instructions on the CPython Virtual Machine. Because execution happens top to bottom at runtime, statements like `def` and `class` are executable code — nothing is hoisted ahead of time, and type errors surface only when a line actually runs.

> **Analogy** 🎬
>
> **Picture it — a chef reading a recipe card line by line**
>
> A compiled language like C translates the entire recipe into machine movements before entering the kitchen. Python translates each recipe into shorthand notes (bytecode) on the fly and executes one step at a time. You can taste and tweak immediately, though a typo on step 9 only shows up when the chef reaches step 9.

> **Interactive animation:** `py-exec-pipeline` — rendered by the page script in the HTML version.

Python uses **indentation** (4 spaces by convention, PEP 8) instead of `{ }` braces to define blocks. Comments starting with `#` are discarded by the tokenizer, whereas a triple-quoted string as the first statement of a module, function, or class is stored on its `__doc__` attribute and read by `help()`.

```bash
python3 --version
# Python 3.12.3
python3 hello.py
# Hello, Python!
```

```python
# Comments explain intent; docstrings attach to __doc__
def greet(name):
    """Return a friendly greeting."""
    return f"Hello, {name}!"

print(greet("Python"))   # Hello, Python!
print(greet.__doc__)     # Return a friendly greeting.
```

- **Strength — Instant feedback loop** Edit a file and run it immediately, or explore objects live in the REPL (`python3`) with `dir(obj)` and `help(obj)`.
- **Weakness — Runtime error discovery** Typos in variable names or type mismatches on rarely-taken branches are not caught until that branch executes (mitigated later with type hints and tests).

> **Warning**
>
> Never mix tabs and spaces in the same file — Python 3 raises `TabError: inconsistent use of tabs and spaces in indentation`. Configure your editor to insert 4 spaces per Tab.

**Interview question**

*Is Python interpreted or compiled, and what are `.pyc` files in `__pycache__`?*

CPython does both. First it compiles `.py` source code into platform-independent bytecode instructions (`.pyc`), then its virtual machine interprets that bytecode. When a module is imported, CPython caches the compiled bytecode in `__pycache__` so future imports skip parsing and compilation unless the source file's timestamp or size changes.

```python
import dis

def add_one(n):
    return n + 1

print(add_one(5))   # 6
# Inspecting the bytecode CPython actually executes:
dis.dis(add_one)
#   4           0 RESUME                   0
#
#   5           2 LOAD_FAST                0 (n)
#               4 LOAD_CONST               1 (1)
#               6 BINARY_OP                0 (+)
#              10 RETURN_VALUE
```

<a id="2-variables-and-types"></a>

## 2. Variables, Names & Core Types

- **Model** `Names → Objects` <!-- great -->
- **Immutable** `int, float, str, bool, tuple, None` <!-- good -->
- **Mutable** `list, dict, set` <!-- ok -->
- **Check** `isinstance(x, int)` <!-- great -->

The single most important mental model in Python: **a variable is a name (a sticky label), not a box**. Writing `count = 42` creates an `int` object on the heap and attaches the label `count` to it. Writing `alias = count` does not copy `42`; it attaches a second label to the exact same object. Types belong to objects, never to names — which is why Python is **dynamically typed** (a name can be rebound to any type) yet **strongly typed** (it refuses implicit nonsense like `"5" + 3`).

> **Analogy** 🎬
>
> **Picture it — sticky notes on jars**
>
> In C or Java primitives, a variable is a box holding a value. In Python, values are jars on a shelf (the heap) and variables are sticky notes pointing at jars. Moving a sticky note (`x = "hi"`) never changes the old jar; putting two sticky notes on the same mutable jar (`b = a`) means edits through `b` change what `a` sees.

> **Interactive animation:** `name-binding` — rendered by the page script in the HTML version.

```python
name = "Alice"          # str (immutable)
age = 30                # int (arbitrary precision, immutable)
ratio = 0.75            # float (IEEE 754 double, immutable)
is_active = True        # bool (subclass of int, immutable)
nothing = None          # NoneType (singleton)

print(type(age), isinstance(is_active, int))   # <class 'int'> True
print(int("42") + 8)                           # 50
print(str(42) + "px")                          # 42px

# Strong typing prevents silent string + int coercion
"5" + 3   # TypeError: can only concatenate str (not "int") to str
```

- **Strength — Zero-ceremony flexibility** Arbitrary-precision integers never overflow, and dynamic binding makes prototyping and data manipulation effortless.
- **Weakness — Aliasing surprises on mutables** Assigning `b = a` on a `list` or `dict` shares the underlying object; mutating `b` mutates `a` too.

> **Warning**
>
> Always check `None` with `is None` / `is not None`, never `== None` (a custom object can override `__eq__` and return `True` for `None`). And remember `0.1 + 0.2 == 0.3` is `False` in binary floating point — use `math.isclose()` or `decimal.Decimal` for money.

**Interview question**

*What does the following code print, and why do the two cases behave differently?*

Integers are immutable, so `b = b + 1` creates a new `int` object and rebinds `b`, leaving `a` untouched. Lists are mutable, so `y.append(3)` modifies the shared list object in place, which both `x` and `y` still reference.

```python
a = 10
b = a
b = b + 1
print(a, b)   # 10 11

x = [1, 2]
y = x
y.append(3)
print(x, y)   # [1, 2, 3] [1, 2, 3]
```

<a id="3-operators"></a>

## 3. Operators & Expressions

- **Division** `/ float`, `// floor`, `% mod` <!-- great -->
- **Equality** `== value`, `is identity` <!-- great -->
- **Short-circuit** `and`, `or` return operand <!-- good -->
- **Walrus** `:=` assign in expr <!-- ok -->

Python operators follow mathematical intuition with a few high-leverage twists. `/` always returns a `float` (even `6 / 2` is `3.0`), while `//` performs **floor division** (rounding toward negative infinity, so `-7 // 2 == -4`). Comparisons can be **chained** (`0 <= score <= 100`), which reads like algebra and evaluates `score` only once. Most importantly, `and` and `or` **short-circuit** and return the actual deciding operand — not necessarily `True` or `False`.

> **Analogy** 🎬
>
> **Picture it — a relay race with an early whistle**
>
> In `a and b`, the referee blows the whistle the instant any runner is falsy and hands you that runner; if all pass, you get the last runner. In `a or b`, the whistle blows on the very first truthy runner. The remaining runners never even leave the blocks.

> **Interactive animation:** `short-circuit` — rendered by the page script in the HTML version.

```python
print(7 / 2, 7 // 2, 7 % 2, 2 ** 4)   # 3.5 3 1 16
print(-7 // 2)                         # -4

# Chained comparison
score = 85
print(0 <= score <= 100)               # True

# Short-circuit returns the deciding operand
username = ""
display = username or "Guest"
print(display)                         # Guest
print("ok" and [1, 2])                 # [1, 2]

# Value equality vs object identity
a = [1, 2]
b = [1, 2]
print(a == b, a is b)                  # True False

# Walrus operator := (Python 3.8+) assigns inside an expression
data = [10, 20, 30, 40]
if (n := len(data)) > 3:
    print(f"Batch of {n} items")       # Batch of 4 items
```

- **Strength — Expressive and readable** Chained comparisons, membership tests (`"a" in text`), and truthiness (`if items:`) eliminate boilerplate.
- **Weakness — `is` vs `==` confusion** CPython caches small integers (`-5..256`), so `a = 100; b = 100; a is b` happens to be `True`, tricking beginners into using `is` for numbers or strings.

> **Warning**
>
> Never use `is` to compare numbers or strings (`x is 1000` can be `False` even when `x == 1000`). Use `is` strictly for singletons like `None` (`x is None`) or when you genuinely want to test whether two variables point to the exact same object in memory.

**Interview question**

*Why does `bool("False")` evaluate to `True`, and what values are falsy in Python?*

In Python, truthiness is based on whether a value is "empty" or zero, not on its English meaning. The falsy built-in values are `False`, `None`, numeric zero (`0`, `0.0`, `0j`), and any empty collection (`""`, `[]`, `()`, `{}`, `set()`). Because `"False"` is a non-empty string of length 5, it is truthy.

```python
values = [0, "", [], {}, None, False, "False", [0]]
print([bool(v) for v in values])   # [False, False, False, False, False, False, True, True]
```

<a id="4-strings"></a>

## 4. Strings & Formatting

- **Mutability** `Immutable` <!-- great -->
- **Indexing** `0..n-1` & `-1..-n` <!-- great -->
- **Slicing** `s[start:stop:step]` <!-- great -->
- **Formatting** `f"{val:.2f}"` <!-- great -->

A Python `str` is an **immutable sequence of Unicode characters**. Because strings cannot be modified in place, every method (`upper()`, `strip()`, `replace()`) returns a brand-new string. Negative indices count from the end (`-1` is the last character), and slicing `s[start:stop:step]` extracts substrings safely without raising `IndexError` if bounds overshoot. For formatting, **f-strings** (`f"..."`) are the standard: fast, readable, and capable of inline format specifiers and `=` debugging.

> **Analogy** 🎬
>
> **Picture it — a sealed train of lettered railcars**
>
> You can read any railcar by counting from the engine (`0, 1, 2`) or from the caboose (`-1, -2`), and you can photograph any slice of cars (`[1:4]`). You cannot swap a letter inside a car — to change the message, you assemble a new train.

> **Interactive animation:** `string-slicing` — rendered by the page script in the HTML version.

```python
word = "Python"
print(word[0], word[-1])        # P n
print(word[1:4], word[::-1])    # yth nohtyP

raw = "  Alice, Bob, Carol  "
names = [n.strip() for n in raw.split(",")]
print(names)                    # ['Alice', 'Bob', 'Carol']
print(" | ".join(names))        # Alice | Bob | Carol

price = 19.5
qty = 3
print(f"Total: ${price * qty:,.2f}")   # Total: $58.50
print(f"{qty=}, {price=}")             # qty=3, price=19.5
```

- **Strength — Rich built-in methods & f-strings** Common text cleaning (`strip`, `split`, `join`, `startswith`, `removeprefix`) and formatting need zero imports.
- **Weakness — Repeated `+=` in loops** Because strings are immutable, concatenating inside a loop copies the growing string repeatedly; collect parts in a list and call `"".join(parts)` instead.

> **Warning**
>
> Calling `text.strip()` without reassigning does nothing to `text` because strings are immutable. Always capture the result: `text = text.strip()`. Also, `"a".join(...)` takes an iterable of strings — passing ints raises `TypeError`.

**Interview question**

*How do you reverse a string and check if a phrase is a palindrome ignoring case and spaces?*

Normalize the string once (filter alphanumeric characters and lowercase them), then compare the cleaned string with its reverse slice `[::-1]`. Both steps run in `O(n)` time and `O(n)` space.

```python
def is_palindrome(text):
    cleaned = "".join(ch.lower() for ch in text if ch.isalnum())
    return cleaned == cleaned[::-1]

print(is_palindrome("A man, a plan, a canal: Panama"))   # True
print(is_palindrome("Python"))                            # False
```

<a id="5-control-flow"></a>

## 5. Control Flow

- **Branches** `if / elif / else` <!-- great -->
- **Ternary** `a if cond else b` <!-- good -->
- **Dispatch** `match / case` (3.10+) <!-- good -->
- **Guard** Early `return` <!-- great -->

Control flow directs which block executes based on conditions. Python evaluates `if` and `elif` clauses top to bottom and runs **only the first matching branch** (there is no fall-through). For simple two-way value selection, Python offers a readable inline conditional expression (`a if cond else b`). Since Python 3.10, `match`/`case` adds structural pattern matching for clean multi-way dispatch.

> **Analogy** 🎬
>
> **Picture it — a railway switchyard**
>
> A train approaches a sequence of switches (`if`, `elif`, `else`). The first switch whose signal is green diverts the train onto that track, and it never visits the remaining tracks.

> **Interactive animation:** `control-flow` — rendered by the page script in the HTML version.

```python
def classify_http(status):
    if 200 <= status < 300:
        return "success"
    elif 400 <= status < 500:
        return "client_error"
    elif status >= 500:
        return "server_error"
    else:
        return "other"

print(classify_http(201))   # success
print(classify_http(404))   # client_error

# Inline conditional (ternary)
age = 20
tier = "adult" if age >= 18 else "minor"
print(tier)                 # adult

# Basic match / case (Python 3.10+)
def handle_cmd(cmd):
    match cmd:
        case "start":
            return "Engine on"
        case "stop" | "halt":
            return "Engine off"
        case _:
            return "Unknown"

print(handle_cmd("halt"))   # Engine off
```

- **Strength — Flat, readable guards** Using early `return` on invalid inputs avoids deeply nested `if` pyramids.
- **Weakness — `match` is not a C `switch`** A bare variable name in `case x:` acts as a wildcard capture that binds `x` and matches *anything* — use dotted constants (`Status.OK`) or literals to match values.

> **Warning**
>
> In `if cond:`, Python checks truthiness — so `if count:` is `False` when `count == 0`. If `0` is a valid value distinct from `None`, write `if count is not None:`.

**Interview question**

*Refactor a deeply nested validation function using guard clauses.*

Guard clauses invert each failure condition and return early, keeping the happy path unindented at the bottom. This cuts nesting depth from three levels to one and makes failure reasons scannable.

```python
def can_checkout(user, cart):
    if user is None:
        return "login_required"
    if not user.get("verified"):
        return "verify_email"
    if not cart:
        return "empty_cart"
    return "ready"

print(can_checkout({"verified": True}, ["book"]))   # ready
print(can_checkout({"verified": True}, []))         # empty_cart
```

<a id="6-loops"></a>

## 6. Loops & Iteration

- **Primary** `for item in iterable:` <!-- great -->
- **Index + item** `enumerate(seq)` <!-- great -->
- **Parallel** `zip(a, b)` <!-- great -->
- **Loop `else`** Runs if no `break` <!-- ok -->

Python's `for` loop is a **for-each loop**: it pulls items directly from any iterable (lists, strings, dicts, files, generators) without manual index counters. When you need indices, wrap the iterable in `enumerate()`; when you need to walk two sequences together, use `zip()`. Use `while` only when the stopping condition depends on state changing inside the loop rather than a known sequence.

> **Analogy** 🎬
>
> **Picture it — a conveyor belt with a stop button**
>
> `for` pulls the next item off the belt automatically. `continue` tosses the current item aside and grabs the next one; `break` hits the emergency stop button. A loop's `else` clause runs only if the belt finished cleanly without anyone hitting the emergency stop.

> **Interactive animation:** `loop-iteration` — rendered by the page script in the HTML version.

```python
fruits = ["apple", "banana", "cherry"]
for idx, fruit in enumerate(fruits, start=1):
    print(f"{idx}. {fruit}")
# 1. apple
# 2. banana
# 3. cherry

prices = [1.2, 0.5, 2.5]
for fruit, price in zip(fruits, prices):
    print(f"{fruit}: ${price:.2f}")
# apple: $1.20
# banana: $0.50
# cherry: $2.50

# for / else: else runs only if break was NOT hit
nums = [2, 4, 6, 8]
for n in nums:
    if n % 2 != 0:
        print("Found odd:", n)
        break
else:
    print("All even")
# All even
```

- **Strength — No off-by-one index bugs** Iterating items directly with `enumerate()` and `zip()` is cleaner and faster than `for i in range(len(seq))`.
- **Weakness — `zip()` silently truncates** If two iterables have different lengths, `zip()` stops at the shorter one unless you pass `strict=True` (Python 3.10+).

> **Warning**
>
> Never add or remove elements from a `list` or `dict` while iterating over it directly — you will skip elements or raise `RuntimeError: dictionary changed size during iteration`. Iterate over a copy (`items[:]`) or build a new filtered collection instead.

**Interview question**

*Why does removing items from a list while iterating over it skip elements, and how do you fix it?*

A list iterator tracks a hidden index (`0, 1, 2...`). When you remove index `0`, every remaining element shifts left by one, so the old index `1` moves into slot `0` while the iterator advances to slot `1` — skipping it completely. Build a new list with a comprehension instead.

```python
nums = [1, 2, 3, 4, 5, 6]
# Safe: build a new list with only odd numbers
odds = [n for n in nums if n % 2 != 0]
print(odds)   # [1, 3, 5]
```

<a id="unit-2"></a>

## Unit 2 — Data Structures & Functions

The four built-in collections (`list`, `tuple`, `dict`, `set`), expressive comprehensions, and how to package logic into reusable functions.

<a id="7-lists-and-tuples"></a>

## 7. Lists & Tuples

- **List access** `O(1)` <!-- great -->
- **List append** `O(1) amortized` <!-- great -->
- **List insert(0)** `O(n)` <!-- bad -->
- **Tuple** `Immutable, hashable` <!-- great -->

A `list` is a **mutable dynamic array** of object references: fast random access by index (`items[i]`) and fast `append()`/`pop()` at the right end, because CPython overallocates extra slots whenever the array grows. A `tuple` is an **immutable fixed-size sequence**: it uses less memory, prevents accidental mutation, and can serve as a dictionary key or set member (when all its elements are hashable). Use a `list` for homogeneous collections that grow or change; use a `tuple` for fixed records like `(x, y)` or `(host, port)`.

> **Analogy** 🎬
>
> **Picture it — a binder vs a laminated card**
>
> A `list` is a three-ring binder: you can add, remove, or reorder pages freely, though inserting a page at the very front forces you to slide every other page down. A `tuple` is a laminated ID card: compact, tamper-proof, and fixed once printed.

> **Interactive animation:** `list-resize` — rendered by the page script in the HTML version.

```python
tasks = ["code", "test", "ship"]
tasks.append("monitor")
print(tasks[1:3])              # ['test', 'ship']

# sort() mutates in place and returns None; sorted() returns a new list
scores = [40, 10, 30, 20]
print(sorted(scores))          # [10, 20, 30, 40]
print(scores)                  # [40, 10, 30, 20]
scores.sort(reverse=True)
print(scores)                  # [40, 30, 20, 10]

# Tuple unpacking & single-element trailing comma
point = (10, 20)
x, y = point
print(x, y)                    # 10 20
single = (42,)
not_a_tuple = (42)
print(type(single).__name__, type(not_a_tuple).__name__)   # tuple int
```

- **Strength — Fast indexing and rich slicing** Both lists and tuples support `O(1)` indexing, negative indices, and concise slicing.
- **Weakness — `list.pop(0)` and `x in list` are `O(n)`** Searching a list scans element by element, and inserting/deleting at the front shifts the entire array.

> **Warning**
>
> Never write `grid = [[0] * 3] * 3` to make a 2D matrix — all three rows point to the **exact same** inner list, so `grid[0][0] = 1` changes all three rows. Use a comprehension: `grid = [[0] * 3 for _ in range(3)]`.

**Interview question**

*Can you mutate a list stored inside a tuple? What happens when you try `t[0].append(3)`?*

Yes. A tuple's immutability means its **references** cannot be rebound to different objects — it does not freeze the objects those references point to. Mutating an inner list succeeds, though it also makes that tuple unhashable (unable to be a dict key).

```python
t = ([1, 2], "ok")
t[0].append(3)
print(t)        # ([1, 2, 3], 'ok')
hash(t)         # TypeError: unhashable type: 'list'
```

<a id="8-dicts-and-sets"></a>

## 8. Dictionaries & Sets

- **Lookup / insert** `O(1) average` <!-- great -->
- **Dict order** `Insertion-ordered` <!-- great -->
- **Keys** `Hashable only` <!-- good -->
- **Set** `Unique items + math ops` <!-- great -->

A `dict` maps hashable keys to values using a compact **hash table** (preserving insertion order since Python 3.7). A `set` is a hash table of unique keys with no values — ideal for deduplication, `O(1)` membership testing, and set algebra (`|`, `&`, `-`, `^`). Both achieve average `O(1)` lookup by hashing the key directly to a table slot instead of scanning every item.

> **Analogy** 🎬
>
> **Picture it — a coat-check room with numbered hooks**
>
> Searching a list is like checking every coat on a rack one by one. A `dict` runs your key through a hash function that immediately tells the attendant which hook number to look at — constant time whether there are 10 coats or 10 million.

> **Interactive animation:** `dict-hash-lookup` — rendered by the page script in the HTML version.

```python
user = {"name": "Ana", "role": "admin"}
print(user.get("email", "none"))   # none

# Merge dicts with | (Python 3.9+)
defaults = {"theme": "dark", "lang": "en"}
prefs = defaults | {"lang": "es"}
print(prefs)                       # {'theme': 'dark', 'lang': 'es'}

# Iterate key-value pairs cleanly
for k, v in user.items():
    print(f"{k}={v}")
# name=Ana
# role=admin

# Set operations
a = {1, 2, 3}
b = {3, 4, 5}
print(sorted(a | b))   # [1, 2, 3, 4, 5]
print(sorted(a & b))   # [3]
print(sorted(a - b))   # [1, 2]
print(sorted(a ^ b))   # [1, 2, 4, 5]
```

- **Strength — Constant-time lookup and membership** Switching `if x in big_list:` to `if x in big_set:` turns `O(n)` scans into `O(1)` hash lookups.
- **Weakness — Higher memory overhead & hashable-only keys** Hash tables keep spare empty slots to avoid collisions, and mutable objects (`list`, `dict`, `set`) cannot be keys.

> **Warning**
>
> `{}` creates an empty **`dict`**, not a `set`. Always write `set()` for an empty set. Also, `d[key]` raises `KeyError` on missing keys — use `d.get(key, default)` when a key may be absent.

**Interview question**

*Given a list of integers and a target sum, return the indices of two numbers that add up to the target in `O(n)` time.*

As you scan the list once, store each number's index in a `seen` dictionary. For every `num`, check if `target - num` is already in `seen` (`O(1)` lookup). If so, you found the pair without nested loops.

```python
def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        need = target - num
        if need in seen:
            return [seen[need], i]
        seen[num] = i
    return []

print(two_sum([2, 7, 11, 15], 9))   # [0, 1]
```

<a id="9-comprehensions"></a>

## 9. Comprehensions

- **List** `[expr for x in src if cond]` <!-- great -->
- **Dict** `{k: v for k, v in pairs}` <!-- great -->
- **Set** `{expr for x in src}` <!-- good -->
- **Readability** `Max 2 clauses` <!-- good -->

Comprehensions build a new `list`, `dict`, or `set` by transforming and filtering an iterable in a single declarative expression. They are not just shorter than an equivalent `for` loop with `.append()` — they run faster in CPython because the `LIST_APPEND` bytecode avoids looking up the `.append` method on every iteration.

> **Analogy** 🎬
>
> **Picture it — a factory sorting-and-painting line**
>
> Raw items enter on the right (`for x in src`), pass through an optional inspection gate (`if cond`), get painted or reshaped on the left (`expr`), and drop neatly into a finished container (`[...]`, `{...}`).

> **Interactive animation:** `comprehension-pipeline` — rendered by the page script in the HTML version.

```python
nums = [1, 2, 3, 4, 5, 6]

# Filter + transform
even_squares = [n * n for n in nums if n % 2 == 0]
print(even_squares)                              # [4, 16, 36]

# Conditional expression (if/else goes BEFORE for)
labels = ["even" if n % 2 == 0 else "odd" for n in nums[:4]]
print(labels)                                    # ['odd', 'even', 'odd', 'even']

# Dict comprehension
words = ["hi", "python", "code"]
lengths = {w: len(w) for w in words}
print(lengths)                                   # {'hi': 2, 'python': 6, 'code': 4}

# Set comprehension (deduplicated)
initials = {w[0] for w in ["apple", "apricot", "banana"]}
print(sorted(initials))                          # ['a', 'b']

# Flattening a 2D list (outer loop first, inner loop second)
matrix = [[1, 2], [3, 4]]
flat = [cell for row in matrix for cell in row]
print(flat)                                      # [1, 2, 3, 4]
```

- **Strength — Concise and faster than `.append()` loops** Expresses *what* collection you want rather than manual accumulator plumbing.
- **Weakness — Unreadable when over-nested** Three nested loops or complex side effects inside a comprehension hurt clarity; use a normal `for` loop when logic grows beyond two clauses.

> **Warning**
>
> Never use a comprehension purely for side effects like `[print(x) for x in items]` — it allocates and throws away a list of `None`s. Use a plain `for` loop for side effects.

**Interview question**

*Invert a dictionary `{key: value}` into `{value: key}`, assuming values are unique, using a single comprehension.*

Iterate over `d.items()` and swap the key/value positions in a dict comprehension.

```python
ports = {"http": 80, "https": 443, "ssh": 22}
by_port = {port: name for name, port in ports.items()}
print(by_port)   # {80: 'http', 443: 'https', 22: 'ssh'}
```

<a id="10-functions"></a>

## 10. Functions

- **Definition** `def name(params):` <!-- great -->
- **Return** `None` if omitted <!-- good -->
- **Defaults** Evaluated **once** at `def` <!-- bad -->
- **First-class** Functions are objects <!-- great -->

Functions bundle reusable logic under a name. In Python, functions are **first-class objects**: you can assign them to variables, pass them as arguments (like `key=len` in `sorted()`), and return them from other functions. Parameters support default values, keyword arguments, variable positional arguments (`*args`), and variable keyword arguments (`**kwargs`). A function without an explicit `return` implicitly returns `None`.

> **Analogy** 🎬
>
> **Picture it — a kitchen appliance with preset dials**
>
> Calling a function feeds ingredients (arguments) into a fresh workspace (a call frame), runs the steps, and hands back a plate (`return`). Default parameters are preset dial positions — but they are configured once when the appliance is built (`def`), not reset every time you press Start.

> **Interactive animation:** `call-stack-defaults` — rendered by the page script in the HTML version.

```python
def apply_discount(price, rate=0.10, *, round_to=2):
    """Return price after subtracting rate fraction."""
    return round(price * (1 - rate), round_to)

print(apply_discount(100))                  # 90.0
print(apply_discount(100, 0.25))            # 75.0
print(apply_discount(99.99, round_to=1))    # 90.0

# Returning multiple values (actually returns a tuple)
def min_max(nums):
    return min(nums), max(nums)

lo, hi = min_max([8, 3, 15, 1])
print(lo, hi)                               # 1 15

# Lambda for short throwaway keys
users = [{"name": "Bob", "age": 30}, {"name": "Ana", "age": 22}]
by_age = sorted(users, key=lambda u: u["age"])
print([u["name"] for u in by_age])          # ['Ana', 'Bob']
```

- **Strength — Keyword arguments make call sites self-documenting** Passing `connect(timeout=5, retries=3)` prevents positional argument mix-ups.
- **Weakness — Mutable default argument trap** Writing `def add(item, bucket=[]):` shares the same `bucket` list across every call that omits it.

> **Warning**
>
> Never use a mutable object (`[]`, `{}`) as a default parameter value. Default values are evaluated **once** when `def` executes, not on each call. Always use `None` as the sentinel:
> `def add(item, bucket=None): bucket = [] if bucket is None else bucket`.

**Interview question**

*What does this buggy function print on two consecutive calls, and how do you fix it?*

Because `items=[]` is created once at function definition time, both calls mutate the exact same list object. Replacing the default with `None` and creating a fresh list inside the function fixes it.

```python
def bad_append(val, items=[]):
    items.append(val)
    return items

print(bad_append(1))   # [1]
print(bad_append(2))   # [1, 2]

def good_append(val, items=None):
    if items is None:
        items = []
    items.append(val)
    return items

print(good_append(1))   # [1]
print(good_append(2))   # [2]
```

<a id="unit-3"></a>

## Unit 3 — Practical Programs

Structuring real scripts with classes, clean error handling, modules, files, and isolated virtual environments — finishing with a one-screen Basic recap.

<a id="11-classes-basics"></a>

## 11. Classes & OOP Basics

- **Blueprint** `class Name:` <!-- great -->
- **Initializer** `def __init__(self, ...):` <!-- great -->
- **Instance ref** `self` (explicit) <!-- good -->
- **Inheritance** `class Dog(Animal):` <!-- good -->

A `class` bundles **state** (attributes) and **behavior** (methods) into a reusable blueprint. Calling `Account("Ana", 100)` creates a new instance and invokes `__init__` with `self` bound to that instance. Unlike Java or C++, Python passes `self` explicitly as the first parameter of every instance method. When you access `obj.attr`, Python checks the instance's own `__dict__` first, then the class, then parent classes.

> **Analogy** 🎬
>
> **Picture it — an architectural blueprint and built houses**
>
> The `class` is the blueprint (methods live here, shared by all houses). Each instance (`Account(...)`) is a built house with its own furniture (`self.balance`). A subclass (`SavingsAccount(Account)`) extends the blueprint by adding a patio or overriding how interest is calculated.

> **Interactive animation:** `class-instance-lookup` — rendered by the page script in the HTML version.

```python
class BankAccount:
    currency = "USD"                 # class attribute (shared)

    def __init__(self, owner, balance=0):
        self.owner = owner           # instance attribute
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount
        return self.balance

    def __repr__(self):
        return f"BankAccount({self.owner!r}, balance={self.balance})"

class SavingsAccount(BankAccount):
    def __init__(self, owner, balance=0, rate=0.05):
        super().__init__(owner, balance)
        self.rate = rate

    def apply_interest(self):
        self.balance = round(self.balance * (1 + self.rate), 2)

acct = SavingsAccount("Ana", 100)
acct.deposit(50)
acct.apply_interest()
print(acct)            # BankAccount('Ana', balance=157.5)
print(acct.currency)   # USD
```

- **Strength — Explicit and inspectable** Explicit `self` removes ambiguity between local variables and attributes, and `__repr__` makes debugging effortless.
- **Weakness — Shared mutable class attributes** Putting `items = []` directly on the class body shares one list across *every* instance unless initialized inside `__init__`.

> **Warning**
>
> Never define a mutable default like `tags = []` as a class attribute if each instance needs its own list — mutating `a.tags.append("x")` mutates `b.tags` too. Initialize per-instance mutables inside `__init__` (`self.tags = []`).

**Interview question**

*What is the difference between `__str__` and `__repr__`?*

`__repr__` is for developers and debugging (aimed at being unambiguous, ideally valid Python code like `Point(1, 2)`), used by the REPL and `repr()`. `__str__` is for end-user display, used by `print()` and `str()`. If you implement only one, implement `__repr__`, because `str()` falls back to `__repr__` automatically.

```python
class Point:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __repr__(self):
        return f"Point({self.x}, {self.y})"
    def __str__(self):
        return f"({self.x}, {self.y})"

p = Point(3, 4)
print(str(p), repr(p))   # (3, 4) Point(3, 4)
```

<a id="12-error-handling"></a>

## 12. Error Handling

- **Catch** `try / except SpecificError:` <!-- great -->
- **No error** `else:` block <!-- good -->
- **Cleanup** `finally:` always runs <!-- great -->
- **Idiom** `EAFP` over `LBYL` <!-- great -->

When something goes wrong at runtime, Python **raises an exception** object that unwinds the call stack until a matching `except` block catches it (or crashes the program with a traceback). Python embraces **EAFP** (*Easier to Ask Forgiveness than Permission*): try the operation and catch the specific failure, rather than pre-checking every condition (**LBYL**, *Look Before You Leap*), which avoids race conditions and keeps the happy path clean.

> **Analogy** 🎬
>
> **Picture it — a safety net under a tightrope**
>
> `try` is the tightrope walk; `except` is the safety net tuned for a specific slip (`ValueError`, `FileNotFoundError`); `else` is the bow you take only if you didn't fall; `finally` is turning off the stadium lights whether you fell or succeeded.

> **Interactive animation:** `exception-propagation` — rendered by the page script in the HTML version.

```python
def parse_port(raw):
    try:
        port = int(raw)
    except ValueError as err:
        return f"invalid: {err}"
    else:
        if not (1 <= port <= 65535):
            raise ValueError(f"out of range: {port}")
        return port
    finally:
        pass   # cleanup hooks go here

print(parse_port("8080"))   # 8080
print(parse_port("abc"))    # invalid: invalid literal for int() with base 10: 'abc'

# Custom domain exception
class InsufficientFundsError(Exception):
    pass

def withdraw(balance, amount):
    if amount > balance:
        raise InsufficientFundsError(f"need {amount}, have {balance}")
    return balance - amount

try:
    withdraw(50, 80)
except InsufficientFundsError as err:
    print("Blocked:", err)   # Blocked: need 80, have 50
```

- **Strength — Clean separation of happy path and error path** Exceptions bubble across call layers without cluttering every return value with error codes.
- **Weakness — Bare `except:` hides bugs** Catching `except:` (or `except BaseException:`) swallows `KeyboardInterrupt` (Ctrl+C) and `SystemExit`, making scripts unkillable.

> **Warning**
>
> Never write a bare `except: pass`. Always catch the narrowest exception you actually know how to handle (`except (ValueError, KeyError) as err:`), and at minimum use `except Exception:` if you must log and re-raise (`raise`).

**Interview question**

*When does the `else` block of a `try` statement execute, and why not just put that code at the end of `try`?*

`else` executes only if the `try` block raised **no** exception. Putting follow-up code in `else` keeps the `try` block tiny so you don't accidentally catch an exception raised by the follow-up code instead of the risky operation you meant to guard.

```python
def load_int(mapping, key):
    try:
        raw = mapping[key]
    except KeyError:
        return 0
    else:
        return int(raw)   # ValueError here is NOT swallowed as a missing key

print(load_int({"n": "42"}, "n"))   # 42
print(load_int({}, "n"))            # 0
```

<a id="13-modules-and-imports"></a>

## 13. Modules, Packages & Imports

- **Module** Any `.py` file <!-- great -->
- **Package** Folder of modules (`__init__.py`) <!-- good -->
- **Entry guard** `if __name__ == "__main__":` <!-- great -->
- **Search path** `sys.path` <!-- ok -->

Every `.py` file is a **module**; a directory of modules is a **package**. When you `import math`, Python locates the module along `sys.path`, executes it **once**, caches the module object in `sys.modules`, and binds the name `math` in your namespace. The idiom `if __name__ == "__main__":` lets a file act both as a runnable script (`__name__ == "__main__"`) and as an importable library (`__name__ == "my_module"`) without running side effects on import.

> **Analogy** 🎬
>
> **Picture it — a tool library with a checkout registry**
>
> Importing a module checks the registry (`sys.modules`) first. If it is already loaded, Python hands you a reference to the same toolbox instead of rebuilding it. `if __name__ == "__main__":` is the "demo mode" switch that only runs when you launch the file directly.

```python
import math
from pathlib import Path
from collections import Counter

print(math.sqrt(81))                           # 9.0
print(Path("/var/log/app.log").suffix)         # .log
print(Counter("banana").most_common(2))        # [('a', 3), ('n', 2)]

# Script vs import guard
def run_cli():
    return "CLI running"

if __name__ == "__main__":
    print(run_cli())                           # CLI running
```

- **Strength — Batteries-included standard library** `pathlib`, `json`, `math`, `random`, `datetime`, `collections`, and `itertools` cover huge ground with zero third-party installs.
- **Weakness — Shadowing standard library names** Naming your own file `random.py` or `json.py` puts your file ahead of the standard library on `sys.path`, breaking `import random`.

> **Warning**
>
> Avoid `from module import *` in production code — it pollutes your namespace, makes it impossible for readers (or linters) to tell where a name came from, and can silently overwrite existing names.

**Interview question**

*Why does `if __name__ == "__main__":` matter when writing reusable modules?*

Python executes all top-level code in a file when it is imported. Without the `__name__ == "__main__"` guard, importing a helper function from `script.py` would immediately execute `script.py`'s CLI logic, network calls, or prints. With the guard, those statements only run when `python3 script.py` is invoked directly.

```python
# Imagine this lives in tax.py
def add_tax(amount, rate=0.08):
    return round(amount * (1 + rate), 2)

# Only runs via `python3 tax.py`, skipped on `import tax`
if __name__ == "__main__":
    print(add_tax(100))   # 108.0
```

<a id="14-file-io"></a>

## 14. File I/O & Context Managers

- **Safe open** `with open(p, encoding="utf-8") as f:` <!-- great -->
- **Paths** `pathlib.Path` <!-- great -->
- **Formats** `json`, `csv` built in <!-- great -->
- **Streaming** `for line in f:` (`O(1)` RAM) <!-- great -->

Always open files with a `with` statement (a **context manager**). It guarantees the OS file descriptor is flushed and closed automatically when the block exits — even if an exception is raised halfway through reading or writing. Prefer `pathlib.Path` over string-based `os.path` joins: `Path("data") / "users.json"` works cleanly across Linux, macOS, and Windows.

> **Analogy** 🎬
>
> **Picture it — a self-closing hotel room door**
>
> Calling `f = open(...)` and `f.close()` manually is like propping a door open and hoping you remember to lock it even during a fire alarm. `with open(...) as f:` puts a hydraulic closer on the door so it always shuts the moment you leave.

> **Interactive animation:** `context-manager-file` — rendered by the page script in the HTML version.

```python
import json
import tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as tmp:
    cfg = Path(tmp) / "config.json"

    # Write JSON cleanly
    payload = {"app": "techtoday", "retries": 3}
    cfg.write_text(json.dumps(payload, indent=2), encoding="utf-8")

    # Read back with a context manager
    with cfg.open("r", encoding="utf-8") as f:
        loaded = json.load(f)

    print(loaded["app"], loaded["retries"])   # techtoday 3
```

- **Strength — Line-by-line streaming** Iterating `for line in f:` reads one line at a time, letting you process a 10 GB log file in a few megabytes of RAM.
- **Weakness — Platform default encodings** Omitting `encoding="utf-8"` uses the OS locale (often CP1252 on Windows), causing `UnicodeDecodeError` on non-ASCII text.

> **Warning**
>
> Opening an existing file with mode `"w"` **immediately truncates it to zero bytes**. Use `"a"` to append, or `"x"` to fail safely if the file already exists.

**Interview question**

*How would you count the lines containing `"ERROR"` in a 5 GB log file without running out of memory?*

Never call `f.read()` or `f.readlines()`, which load the entire file into RAM. Stream lines lazily with a generator expression inside `sum()`, keeping memory usage `O(1)`.

```python
import io

# Simulating a file stream with StringIO
fake_log = io.StringIO("INFO start\nERROR disk full\nINFO retry\nERROR timeout\n")
error_count = sum(1 for line in fake_log if "ERROR" in line)
print(error_count)   # 2
```

<a id="15-virtual-environments"></a>

## 15. Virtual Environments & Packages

- **Create** `python3 -m venv .venv` <!-- great -->
- **Install** `pip install requests` <!-- great -->
- **Pin** `pip freeze > requirements.txt` <!-- good -->
- **Rule** Never commit `.venv/` <!-- great -->

Every Python project should have its own **virtual environment** — an isolated directory (`.venv`) containing its own Python binary and `site-packages` folder. Without isolation, Project A needing `requests==2.28` and Project B needing `requests==2.32` would overwrite each other in your global Python installation and break one of the projects.

> **Analogy** 🎬
>
> **Picture it — separate toolboxes per job site**
>
> Instead of dumping every wrench from every project into one shared garage drawer, each project gets its own labelled toolbox (`.venv`). Deleting a project cleanly removes its toolbox without touching anything else on your machine.

```bash
# 1. Create an isolated environment
python3 -m venv .venv

# 2. Activate it (Linux / macOS)
source .venv/bin/activate
# Windows PowerShell: .venv\Scripts\Activate.ps1

# 3. Install packages into .venv only
pip install requests pytest

# 4. Record exact versions for teammates / CI
pip freeze > requirements.txt

# 5. Recreate the environment elsewhere
pip install -r requirements.txt
```

- **Strength — Reproducible, conflict-free builds** Every teammate and CI runner installs the exact same dependency versions.
- **Weakness — Forgetting to activate** Running `pip install` without activating installs into the global Python — use `.venv/bin/python -m pip install ...` if you want to be 100% certain.

> **Warning**
>
> Add `.venv/` to `.gitignore` immediately. Virtual environments are OS- and path-specific and hundreds of megabytes large — commit `requirements.txt` or `pyproject.toml`, never `.venv/`.

**Interview question**

*Why do experienced Python developers often run `python3 -m pip install ...` instead of bare `pip install ...`?*

On machines with multiple Python versions, the `pip` executable on your `PATH` can point to a different interpreter than `python3`. Running `python3 -m pip` guarantees packages install into the exact `python3` interpreter you are running.

<a id="16-basic-recap"></a>

## 16. Basic Recap

- **Status** `Productive in Python` <!-- great -->
- **Next** `Level 2: Advanced (Topics 17–42)` <!-- good -->

If you have mastered Topics 1–15, you already have the everyday toolkit used in 80% of production Python code. Here is the one-screen summary of the Basic mental models:

1. **Execution & Names (§1–§2):** CPython compiles `.py` → bytecode → VM. Variables are sticky labels pointing to heap objects; types live on objects; `list`/`dict`/`set` are mutable while `int`/`float`/`str`/`bool`/`tuple`/`None` are immutable.
2. **Operators & Text (§3–§4):** `/` is float division, `//` is floor division, `==` compares value while `is` compares identity (`is None`), `and`/`or` short-circuit to the deciding operand, and f-strings (`f"{x:.2f}"`) handle formatting.
3. **Flow & Loops (§5–§6):** Use guard clauses to keep code flat, `enumerate()` for indices, `zip()` for parallel iteration, and never mutate a collection while iterating over it.
4. **Collections & Comprehensions (§7–§9):** `list` for ordered mutable sequences (`O(1)` index/append), `tuple` for immutable records, `dict`/`set` for `O(1)` hash lookup, and comprehensions for concise filter/transform pipelines.
5. **Functions, Classes & Errors (§10–§12):** Avoid mutable default arguments (`items=None`), initialize per-instance state in `__init__`, implement `__repr__`, and catch specific exceptions (EAFP) with `try`/`except`/`else`/`finally`.
6. **Modules, Files & Venvs (§13–§15):** Guard script entry points with `if __name__ == "__main__":`, open files with `with open(..., encoding="utf-8")` and `pathlib.Path`, and isolate every project inside `.venv`.

**You can now:**

1. Write clean, idiomatic Python scripts that parse JSON/CSV/text files safely.
2. Choose the right built-in data structure (`list`, `tuple`, `dict`, `set`) for the job.
3. Structure multi-file projects with functions, classes, custom exceptions, and isolated virtual environments.
4. Move into **Level 2 — Advanced** to understand CPython internals, descriptors, generators, decorators, static typing, `asyncio`, concurrency, and testing.

<a id="advanced"></a>

## Advanced

Everything beneath the surface — CPython's object and memory model, closures, descriptors, the data model, lazy generators, decorators, static typing, the standard library toolkit, `asyncio`, threading/multiprocessing, testing, and production idioms.

<a id="unit-4"></a>

## Unit 4 — Memory Model, Scope & Internals

How CPython allocates and frees objects, resolves variable scopes, binds arguments, destructures data, and encodes Unicode text.

<a id="17-object-model-and-memory"></a>

## 17. CPython Object Model & Memory

- **Primary GC** `Reference counting` <!-- great -->
- **Cycle GC** `Generational (gen 0/1/2)` <!-- good -->
- **Identity** `id(obj)` (heap address) <!-- good -->
- **Memory trim** `__slots__` removes `__dict__` <!-- great -->

In §2 you saw that variables are sticky labels pointing to objects. Under the hood in CPython, **every value is a heap-allocated C struct (`PyObject`)** carrying a reference count (`ob_refcnt`), a pointer to its type (`ob_type`), and its payload. When `ob_refcnt` drops to zero, CPython frees the object **immediately**. Because reference counting alone cannot free **reference cycles** (`a.other = b; b.other = a`), CPython also runs a **generational cyclic garbage collector** (`gc`) that periodically scans container objects in generations 0, 1, and 2.

> **Analogy** 🎬
>
> **Picture it — library books with checkout counters and a lost-and-found sweep**
>
> The sticky-label model from §2 was a simplification; really, every jar has a mechanical clicker (`ob_refcnt`) counting how many labels point to it. When the clicker hits `0`, the jar is recycled on the spot. Once in a while, a janitor (`gc`) walks the aisles looking for pairs of jars that only point to each other and nobody else.

> **Interactive animation:** `refcount-gc` — rendered by the page script in the HTML version.

### Shallow copy vs deep copy

Assignment (`b = a`) creates an alias. A **shallow copy** (`list(a)`, `a.copy()`, `copy.copy(a)`) creates a new outer container but keeps references to the same inner objects. `copy.deepcopy(a)` recursively duplicates nested objects as well.

```python
import copy
import sys

orig = [[1, 2], [3, 4]]
shallow = orig.copy()
deep = copy.deepcopy(orig)

orig[0].append(99)
print("orig:   ", orig)      # orig:    [[1, 2, 99], [3, 4]]
print("shallow:", shallow)   # shallow: [[1, 2, 99], [3, 4]]
print("deep:   ", deep)      # deep:    [[1, 2], [3, 4]]

# Inspecting reference counts (getrefcount adds +1 for its own arg)
token = object()
print(sys.getrefcount(token))   # 2
alias = token
print(sys.getrefcount(token))   # 3
```

### Interning and `__slots__`

CPython caches small integers (`-5` to `256`) and identifier-like strings (interning), so two literals may share one `PyObject` — an implementation detail you must never rely on for equality. For classes with millions of instances, defining `__slots__ = ("x", "y")` replaces each instance's per-object `__dict__` hash table with a fixed C array, cutting memory use by ~40–60% and speeding up attribute access.

```python
import sys

class RegularPoint:
    def __init__(self, x, y):
        self.x, self.y = x, y

class SlottedPoint:
    __slots__ = ("x", "y")
    def __init__(self, x, y):
        self.x, self.y = x, y

r = RegularPoint(1, 2)
s = SlottedPoint(1, 2)
print("regular has __dict__:", hasattr(r, "__dict__"))   # regular has __dict__: True
print("slotted has __dict__:", hasattr(s, "__dict__"))   # slotted has __dict__: False
print("slotted < regular+dict:", sys.getsizeof(s) < sys.getsizeof(r) + sys.getsizeof(r.__dict__))   # slotted < regular+dict: True

# Edge case: __slots__ forbids arbitrary new attributes
s.z = 3   # AttributeError: 'SlottedPoint' object has no attribute 'z' and no __dict__ for setting new attributes
```

**Memory & copy trade-offs:**

1. **Alias (`b = a`):** `O(1)` time, `0` extra memory — mutations visible through both names.
2. **Shallow copy (`a.copy()`):** `O(n)` time, copies outer references only — nested mutables are still shared.
3. **Deep copy (`copy.deepcopy(a)`):** `O(total nodes)` time and memory — fully isolated, slowest.
4. **`__slots__`:** `O(1)` fixed memory per instance, faster attribute access, but disallows dynamic attributes and requires care with multiple inheritance.

- **Strength — Deterministic cleanup via refcounting** Files and sockets without cycles are often freed immediately when their last reference leaves scope (though always use `with`, never rely on `__del__`).
- **Weakness — Reference cycles & `__del__` overhead** Circular references wait for the generational GC, and `copy.deepcopy()` is expensive on large graphs.

> **Interview**
>
> Interviewers frequently ask why `a = 256; b = 256; a is b` is `True` while `a = 257; b = 257` may be `False` across REPL lines (small integer caching), and how CPython frees circular references (the generational cyclic GC, not reference counting).

**Interview question**

*Why should you never rely on `__del__` to close files or database connections?*

CPython does not guarantee when (or even whether, at interpreter shutdown) `__del__` runs if an object is part of a reference cycle or if a traceback frame still holds a reference to it. Always use a context manager (`with`) for deterministic resource release.

```python
import gc

class Node:
    def __init__(self, name):
        self.name = name
        self.peer = None

a, b = Node("A"), Node("B")
a.peer, b.peer = b, a     # reference cycle!
del a, b                  # refcounts drop from 2 to 1 (not freed yet)
collected = gc.collect()  # cyclic GC breaks the cycle
print("Cycle collected:", collected >= 2)   # Cycle collected: True
```

**Interview question**

*When does `copy.deepcopy()` fail or surprise you?*

`deepcopy()` handles cycles via an internal `memo` dict, but it cannot copy open file handles, locks, or sockets (raising `TypeError`), and it is orders of magnitude slower than shallow copying or constructing new immutable dataclasses.

```python
import copy, threading

lock = threading.Lock()
copy.deepcopy(lock)   # TypeError: cannot pickle '_thread.lock' object
```

<a id="18-scope-and-closures"></a>

## 18. Scope, Namespaces & Closures

- **Lookup** `L → E → G → B` <!-- great -->
- **Rebind outer** `nonlocal` / `global` <!-- ok -->
- **Closure** Function + `__closure__` cells <!-- great -->
- **Trap** Late binding in loops <!-- bad -->

Python resolves every unqualified variable name using the **LEGB** rule: **L**ocal (current function) → **E**nclosing (outer functions) → **G**lobal (current module) → **B**uilt-ins (`len`, `print`, `int`). Crucial detail: **scope is decided at compile time**, not runtime. If a variable is assigned *anywhere* inside a function body, Python marks that name as **local for the entire function** — so reading it before the assignment raises `UnboundLocalError`, even if a global with the same name exists.

> **Analogy** 🎬
>
> **Picture it — searching concentric rooms with a backpack**
>
> To find a name, Python checks your desk (Local), then the office around it (Enclosing), then the whole building (Global), then the public library (Built-ins). A **closure** is an inner function that leaves the office carrying a small backpack (`__closure__`) containing live links (cells) to the enclosing variables it needs.

> **Interactive animation:** `legb-closure` — rendered by the page script in the HTML version.

### Closures and `nonlocal`

When an inner function references a variable from an enclosing function, Python stores that variable in a shared **cell object** so it survives even after the outer function returns. To *rebind* that enclosing variable from inside the inner function, declare `nonlocal`.

```python
def make_counter(start=0):
    count = start
    def inc(step=1):
        nonlocal count
        count += step
        return count
    return inc

c1 = make_counter(10)
c2 = make_counter(0)
print(c1(), c1(5))   # 11 16
print(c2())          # 1
print(c1.__closure__[0].cell_contents)   # 16
```

### Edge cases: `UnboundLocalError` and late binding in loops

Two classic bugs stem directly from Python's lexical scoping:

```python
# 1. UnboundLocalError: assignment anywhere makes `total` local everywhere
total = 100
def broken_add():
    total = total + 1
broken_add()   # UnboundLocalError: cannot access local variable 'total' where it is not associated with a value

# 2. Late-binding closure trap in a loop
buggy_fns = [lambda: i for i in range(3)]
print([fn() for fn in buggy_fns])   # [2, 2, 2]

# Fix: capture the current value via a default argument
fixed_fns = [lambda i=i: i for i in range(3)]
print([fn() for fn in fixed_fns])   # [0, 1, 2]
```

**Scope keywords compared:**

1. **No keyword (read-only):** Reads from L → E → G → B; assigning creates a new local.
2. **`nonlocal x`:** Rebinds `x` in the nearest enclosing function scope (cannot refer to a global).
3. **`global x`:** Rebinds `x` at the module level (avoid in library code; prefer returning values or passing state).

- **Strength — Lightweight stateful factories** Closures replace single-method classes cleanly for counters, memoizers, and decorators.
- **Weakness — Late binding catches everyone once** Loop variables are shared across iterations in a single cell; lambdas created in a loop see the *final* loop value unless captured early.

> **Interview**
>
> The late-binding loop closure (`[lambda: i for i in range(3)]`) is one of the most common Python interview questions. Explain that closures capture **variables (cells)**, not values — so all three lambdas look up the same `i` cell when called, which holds `2` after the loop finishes.

**Interview question**

*Why does `[fn() for fn in [lambda: i for i in range(3)]]` print `[2, 2, 2]`, and what are two ways to fix it?*

All three lambdas share the same enclosing cell for `i`, which ends at `2` when the comprehension finishes. Fix it either by binding the value eagerly as a default parameter (`lambda i=i: i`) or with `functools.partial`.

```python
from functools import partial

fns = [partial(lambda x: x * 10, i) for i in range(3)]
print([fn() for fn in fns])   # [0, 10, 20]
```

**Interview question**

*What happens if you shadow a built-in like `list = [1, 2, 3]` in a module or function?*

Because Local and Global scopes are searched before Built-ins (LEGB), `list` now resolves to your variable instead of the built-in `list` constructor, causing `TypeError: 'list' object is not callable` when you later call `list(...)`. Never name variables `list`, `dict`, `id`, `str`, or `type`.

```python
def safe_names(items):
    # Use `item_list` or `values` instead of shadowing `list`
    result = list(items)
    return result

print(safe_names((1, 2, 3)))   # [1, 2, 3]
```

<a id="19-advanced-functions"></a>

## 19. Advanced Functions: `*args`, `**kwargs`, `/` & `*`

- **Positional-only** Before `/` (3.8+) <!-- good -->
- **Keyword-only** After `*` <!-- great -->
- **Variadic** `*args` (tuple), `**kwargs` (dict) <!-- great -->
- **Partial** `functools.partial` <!-- good -->

In §10 you used positional and default arguments. Python's full parameter signature gives library authors exact control over how callers may pass arguments: `def f(pos_only, /, standard, *args, kw_only, **kwargs)`. Everything before `/` **must** be passed positionally (letting you rename parameters later without breaking callers); everything after `*` **must** be passed by keyword (making boolean flags and options self-documenting at call sites).

> **Analogy** 🎬
>
> **Picture it — a shipping manifest with fixed slots and overflow crates**
>
> Positional-only parameters (`/`) are numbered slots on the truck; keyword-only parameters (`*`) are labelled boxes that must carry a name tag; `*args` sweeps any extra unlabeled parcels into a tuple, and `**kwargs` sweeps any extra labelled parcels into a dictionary.

> **Interactive animation:** `arg-binding` — rendered by the page script in the HTML version.

### Full signature order and call-site unpacking

```python
def request(method, url, /, timeout=5, *headers, retries=1, **query):
    return {
        "method": method,
        "url": url,
        "timeout": timeout,
        "headers": headers,
        "retries": retries,
        "query": query,
    }

res = request("GET", "/items", 10, "Accept: json", retries=3, page=2)
print(res["method"], res["headers"], res["retries"], res["query"])
# GET ('Accept: json',) 3 {'page': 2}

# Unpacking iterables (*) and dicts (**) into a call
args = ("POST", "/orders")
opts = {"retries": 2, "dry_run": True}
print(request(*args, **opts)["query"])   # {'dry_run': True}

# Edge case: passing a positional-only parameter by keyword fails
request(method="GET", url="/items")   # TypeError: request() got some positional-only arguments passed as keyword arguments: 'method, url'
```

### `functools.partial` and `singledispatch`

`functools.partial` freezes some arguments of a function to produce a specialized callable. `@functools.singledispatch` lets you overload a function based on the **type of its first argument** — clean polymorphism without `if isinstance(...)` chains.

```python
from functools import partial, singledispatch

base2 = partial(int, base=2)
print(base2("10110"))   # 22

@singledispatch
def summarize(val):
    return f"other: {val}"

@summarize.register(int)
def _(val):
    return f"int({val * 2})"

@summarize.register(list)
def _(val):
    return f"list(len={len(val)})"

print(summarize(21))          # int(42)
print(summarize([1, 2, 3]))   # list(len=3)
print(summarize("hi"))        # other: hi
```

- **Strength — Unambiguous public APIs** Putting `*` before optional flags (`def export(data, *, compress=False, indent=2):`) prevents unreadable calls like `export(data, True, 2)`.
- **Weakness — Overusing `**kwargs` hides signatures** Accepting arbitrary `**kwargs` everywhere defeats IDE autocomplete, typos go unnoticed, and static type checkers lose visibility.

> **Interview**
>
> Interviewers look for when to use `*` (keyword-only) in real code: whenever a function has boolean flags or more than 2–3 optional settings, forcing keyword arguments makes every call site self-documenting and future-proof against parameter reordering.

**Interview question**

*What is the exact required order of parameter kinds in a Python function definition?*

From left to right: (1) positional-only (`/`), (2) positional-or-keyword, (3) `*args` (or bare `*`), (4) keyword-only, (5) `**kwargs`. Violating this order is a `SyntaxError`.

```python
def valid(a, /, b, c=0, *args, d, e=1, **kwargs):
    return (a, b, c, args, d, e, kwargs)

print(valid(1, 2, 3, 4, 5, d=6, extra=7))   # (1, 2, 3, (4, 5), 6, 1, {'extra': 7})
```

**Interview question**

*Write a forwarding wrapper that logs every call to any function regardless of its signature.*

Accept `(*args, **kwargs)` and forward them with `fn(*args, **kwargs)`.

```python
def call_and_log(fn, *args, **kwargs):
    result = fn(*args, **kwargs)
    return f"{fn.__name__} -> {result}"

print(call_and_log(round, 3.14159, ndigits=2))   # round -> 3.14
```

<a id="20-unpacking-and-matching"></a>

## 20. Unpacking, Destructuring & Pattern Matching

- **Starred** `head, *mid, tail = seq` <!-- great -->
- **Nested** `(a, (b, c)) = nested` <!-- good -->
- **Match** `match / case` (PEP 634) <!-- great -->
- **Guards** `case [x, y] if x == y:` <!-- good -->

Python's **iterable unpacking** works on any iterable (lists, tuples, strings, generators), and the starred target (`*rest`) always captures a `list` of zero or more remaining items. Building on that idea, **structural pattern matching** (`match`/`case`, Python 3.10+) matches both the **shape** (sequence length, dict keys, class attributes) and **values** of data while binding sub-parts in one step — far more powerful than a C `switch`.

> **Analogy** 🎬
>
> **Picture it — a shape-sorting mailbox**
>
> Each `case` slot has a cutout shape (a 2-element list, a dict with `"type": "click"`, a `Point(x, 0)` on the X-axis) plus an optional `if` guard lock. Data slides into the first slot whose shape and guard match, unpacking its inner pieces straight into local variables.

> **Interactive animation:** `pattern-matching` — rendered by the page script in the HTML version.

### Starred and nested unpacking

```python
first, *middle, last = [10, 20, 30, 40, 50]
print(first, middle, last)   # 10 [20, 30, 40] 50

# Works even when starred slice is empty
a, *rest = [99]
print(a, rest)               # 99 []

# Nested destructuring in loops
records = [("Ana", (90, 95)), ("Bob", (80, 88))]
for name, (math_s, sci_s) in records:
    print(f"{name}: avg={(math_s + sci_s) / 2}")
# Ana: avg=92.5
# Bob: avg=84.0
```

### Structural `match`/`case` with sequences, mappings, classes & guards

```python
from dataclasses import dataclass

@dataclass
class Point:
    x: int
    y: int

def describe(event):
    match event:
        case {"type": "click", "pos": [x, y]} if x >= 0 and y >= 0:
            return f"Click at ({x}, {y})"
        case Point(x=0, y=0):
            return "Origin"
        case Point(x=x, y=y) if x == y:
            return f"Diagonal at {x}"
        case ["quit" | "exit", *rest]:
            return f"Stopping (extra={rest})"
        case _:
            return "Unhandled"

print(describe({"type": "click", "pos": [12, 34], "ts": 999}))   # Click at (12, 34)
print(describe(Point(5, 5)))                                      # Diagonal at 5
print(describe(["exit", "--force"]))                              # Stopping (extra=['--force'])
```

Notice a subtle rule: **mapping patterns ignore extra keys** (`"ts": 999` above still matched!), whereas **sequence patterns require an exact length** unless `*rest` is present.

- **Strength — Eliminates fragile `isinstance` + indexing boilerplate** Parsing JSON payloads, AST nodes, and CLI commands becomes declarative and readable.
- **Weakness — Bare names capture instead of comparing** Writing `OK = 200; case OK:` binds a new local `OK` and matches *everything*! Use dotted names (`HTTP.OK`) or `Enum` members so Python treats them as value patterns.

> **Interview**
>
> Watch for the bare-name capture gotcha in `match`/`case`: `case TARGET:` is a **capture pattern** (matches anything and overwrites `TARGET`), while `case Constants.TARGET:` (dotted) is a **value pattern** (compares `==`).

**Interview question**

*How do you swap two variables or rotate three variables in Python without a temporary variable?*

Tuple packing and unpacking evaluate the entire right-hand side into a tuple before binding the left-hand targets, so swaps happen atomically in one line.

```python
a, b, c = 1, 2, 3
a, b, c = c, a, b
print(a, b, c)   # 3 1 2
```

**Interview question**

*Why does `case {"a": x}:` match `{"a": 1, "b": 2}` while `case [x]:` does not match `[1, 2]`?*

Mapping patterns in PEP 634 perform **partial matching** (extra keys are ignored unless you capture them with `**rest`), because real JSON/event dicts often carry metadata keys. Sequence patterns match exact length unless a starred target (`[x, *rest]`) is included.

```python
def inspect_payload(p):
    match p:
        case {"id": uid, **extra}:
            return f"id={uid}, extra_keys={sorted(extra)}"
        case _:
            return "no id"

print(inspect_payload({"id": 7, "role": "dev", "active": True}))   # id=7, extra_keys=['active', 'role']
```

<a id="21-strings-and-encoding"></a>

## 21. Strings, Bytes & Encoding In Depth

- **`str`** Sequence of Unicode code points <!-- great -->
- **`bytes`** Immutable sequence of `0..255` <!-- great -->
- **Boundary** `encode()` → bytes, `decode()` → str <!-- great -->
- **Concat** `"".join(parts)` is `O(n)` <!-- great -->

In §4 we treated strings as sequences of characters. More precisely, a Python 3 `str` is a sequence of **Unicode code points** (abstract numbers like `U+0041` for `'A'` or `U+1F40D` for `'🐍'`), whereas `bytes` is a sequence of **raw 8-bit octets** (`0..255`) used for files, sockets, and cryptography. Python 3 strictly refuses to mix `str` and `bytes` implicitly — you must explicitly **encode** `str → bytes` on output and **decode** `bytes → str` on input (the "Unicode Sandwich" pattern).

> **Analogy** 🎬
>
> **Picture it — sheet music (`str`) vs an MP3 file (`bytes`)**
>
> Sheet music represents abstract musical notes (Unicode code points). To send music over a wire or save it to disk, you **encode** it into bytes (UTF-8). To read it back as notes, you must **decode** those bytes using the same encoding.

> **Interactive animation:** `unicode-utf8` — rendered by the page script in the HTML version.

### Encoding, decoding, and `bytearray`

```python
text = "café 🐍"
raw = text.encode("utf-8")
print(len(text), len(raw))          # 6 10
print(raw)                          # b'caf\xc3\xa9 \xf0\x9f\x90\x8d'
print(raw.decode("utf-8"))          # café 🐍

# Code point inspection
print(ord("A"), chr(65), hex(ord("🐍")))   # 65 A 0x1f40d

# Mutable byte buffer for binary protocols
buf = bytearray(b"hello")
buf[0] = ord("H")
print(bytes(buf))                   # b'Hello'

# Edge case: decoding with the wrong codec or mixing str + bytes
b"hello" + " world"   # TypeError: can't concat str to bytes
```

### Performance: `"".join()` vs `+=`

Because `str` is immutable, building a string with `out += chunk` in a loop can degrade toward `O(n²)` across implementations (CPython has a fragile optimization when `refcnt == 1`, which breaks the moment another reference exists). Collecting chunks in a list and calling `"".join(chunks)` is guaranteed `O(n)` everywhere because Python measures the total length once and allocates a single buffer.

- **Strength — Explicit Unicode Sandwich prevents Mojibake** Decoding at I/O boundaries and keeping all internal logic in `str` eliminates encoding corruption bugs.
- **Weakness — `len(str)` counts code points, not visual graphemes or bytes** Emoji sequences with skin tones or combining accents can have `len(s) > 1` for a single visible glyph, and UTF-8 byte length is often larger than `len(s)`.

> **Interview**
>
> Interviewers often ask: "What is the difference between `str` and `bytes` in Python 3, and why does `len('café'.encode('utf-8'))` equal `5` while `len('café')` is `4`?" Because `'é'` (`U+00E9`) is 1 Unicode code point in `str`, which UTF-8 encodes as 2 bytes (`\xc3\xa9`).

**Interview question**

*How do you safely decode bytes from an untrusted network source that might contain invalid UTF-8 sequences?*

Pass `errors="replace"` (substitutes ``) or `errors="ignore"` to `.decode("utf-8", errors="replace")` so malformed bytes don't crash your parser with `UnicodeDecodeError`.

```python
corrupt = b"ok-\xff-end"
print(corrupt.decode("utf-8", errors="replace"))   # ok-�-end
```

**Interview question**

*Why do raw strings (`r"..."`) exist, and what is the one thing a raw string cannot end with?*

Raw strings treat backslashes as literal characters — essential for regexes (`r"\d+\s+"`) and Windows paths. However, a raw string cannot end with an **odd number of backslashes** (`r"C:\"` is a `SyntaxError`) because the trailing `\"` still escapes the closing quote during lexing.

```python
pattern = r"\d{3}-\d{4}"
print(pattern, len(pattern))   # \d{3}-\d{4} 11
```

<a id="unit-5"></a>

## Unit 5 — Object-Oriented Design & Protocols

Mastering Python's class system: C3 MRO and cooperative `super()`, the Python Data Model (dunders), descriptors, dataclasses, and enums.

<a id="22-oop-in-depth"></a>

## 22. OOP In Depth: Inheritance, MRO & Composition

- **MRO** `C3 Linearization` (`Cls.__mro__`) <!-- great -->
- **`super()`** Next class in **MRO**, not parent <!-- great -->
- **Methods** Instance / `@classmethod` / `@staticmethod` <!-- good -->
- **Rule** Favor composition over deep inheritance <!-- great -->

In §11 you saw single inheritance. Python supports **multiple inheritance** and solves the classic "diamond problem" deterministically using **C3 Linearization**, producing a flat Method Resolution Order (`Cls.__mro__`) where every subclass appears before its parents and parent order is preserved. Crucially, `super()` does **not** mean "call my parent class" — it means "call the **next class in `type(self).__mro__`**", enabling cooperative mixins.

> **Analogy** 🎬
>
> **Picture it — a relay baton passed down a pre-computed guest list**
>
> When `D` inherits from `(B, C)` which both inherit from `A`, Python computes one guest list: `[D, B, C, A, object]`. Each `super()` call hands the baton to the next person on that list so `A` is called exactly once instead of twice.

> **Interactive animation:** `mro-diamond` — rendered by the page script in the HTML version.

### Cooperative `super()` and MRO

```python
class Base:
    def trace(self):
        return ["Base"]

class Left(Base):
    def trace(self):
        return ["Left"] + super().trace()

class Right(Base):
    def trace(self):
        return ["Right"] + super().trace()

class Diamond(Left, Right):
    def trace(self):
        return ["Diamond"] + super().trace()

print([c.__name__ for c in Diamond.__mro__])   # ['Diamond', 'Left', 'Right', 'Base', 'object']
print(Diamond().trace())                        # ['Diamond', 'Left', 'Right', 'Base']
```

### `@property`, `@classmethod`, `@staticmethod` and ABCs

1. **`@property`:** Exposes computed or validated state using attribute syntax (`obj.temp = 25`), so you never need Java-style `get_x()`/`set_x()` boilerplate up front.
2. **`@classmethod`:** Receives `cls` (the class, respecting subclasses) — ideal for **alternative constructors** like `User.from_json(raw)`.
3. **`@staticmethod`:** Receives neither `self` nor `cls` — a plain utility function namespaced on the class.
4. **Abstract Base Classes (`abc.ABC`, `@abstractmethod`):** Enforce that subclasses implement required methods before they can be instantiated.

```python
from abc import ABC, abstractmethod

class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius

    @property
    def celsius(self):
        return self._celsius

    @celsius.setter
    def celsius(self, value):
        if value < -273.15:
            raise ValueError("Below absolute zero")
        self._celsius = value

    @classmethod
    def from_fahrenheit(cls, f):
        return cls((f - 32) * 5 / 9)

t = Temperature.from_fahrenheit(212)
print(t.celsius)   # 100.0

class Notifier(ABC):
    @abstractmethod
    def send(self, msg): ...

# Edge case: instantiating an ABC without implementing abstract methods fails
Notifier()   # TypeError: Can't instantiate abstract class Notifier without an implementation for abstract method 'send'
```

- **Strength — `@property` lets you start simple and add validation later** Callers keep using `obj.price` without breaking when you later add bounds checking.
- **Weakness — Deep inheritance hierarchies become brittle** Prefer **composition** (holding a `Logger` or `Storage` helper inside `self`) and small single-purpose mixins over 5-level class trees.

> **Interview**
>
> Interviewers love asking the difference between `@classmethod` and `@staticmethod`: `@classmethod` receives `cls` so `Subclass.from_str(...)` returns an instance of `Subclass`, whereas `@staticmethod` hardcodes or ignores the class and cannot participate in subclass polymorphism.

**Interview question**

*Why does calling `Parent.__init__(self)` directly break cooperative multiple inheritance?*

Calling `Parent.__init__(self)` bypasses the MRO, causing the shared base class (`Base.__init__`) to be invoked twice in a diamond hierarchy (or skipping sibling mixins entirely). Using `super().__init__(...)` walks the C3 MRO cleanly so every class runs once.

```python
class A:
    def __init__(self):
        self.log = ["A"]

class B(A):
    def __init__(self):
        super().__init__()
        self.log.append("B")

class C(A):
    def __init__(self):
        super().__init__()
        self.log.append("C")

class D(B, C):
    def __init__(self):
        super().__init__()
        self.log.append("D")

print(D().log)   # ['A', 'C', 'B', 'D']
```

**Interview question**

*How does Python handle "private" attributes (`_x` vs `__x`)?*

A single leading underscore (`_x`) is a convention meaning "internal API — don't rely on this". A double leading underscore (`__x`, without trailing underscores) triggers **name mangling** to `_ClassName__x`, which prevents accidental name collisions in subclasses (not true security encapsulation).

```python
class Secret:
    def __init__(self):
        self.__code = 42

s = Secret()
print(s._Secret__code)   # 42
```

<a id="23-dunder-methods"></a>

## 23. Magic / Dunder Methods (Data Model)

- **Protocol** Syntax → `__dunder__` hook <!-- great -->
- **Equality** `__eq__` + `__hash__` contract <!-- great -->
- **Containers** `__len__`, `__getitem__`, `__contains__` <!-- good -->
- **Operators** `__add__`, `__lt__`, `__call__` <!-- good -->

Python's elegance comes from its **Data Model**: built-in functions and operators (`len(x)`, `a + b`, `x in c`, `for item in c`, `obj()`) don't hardcode knowledge of your classes — they dispatch directly to **dunder** (double-underscore) methods (`__len__`, `__add__`, `__contains__`, `__iter__`, `__call__`). Implementing these hooks makes your custom objects behave like native Python types.

> **Analogy** 🎬
>
> **Picture it — standard wall outlets for appliances**
>
> Python's syntax (`+`, `len()`, `[]`, `in`, `with`) is the wall outlet. Dunder methods are the standard prongs on your plug. Give your class `__len__` and `__getitem__`, and it plugs straight into `len()`, indexing, slicing, and `for` loops.

> **Interactive animation:** `dunder-dispatch` — rendered by the page script in the HTML version.

### Value objects, operators, and containers

```python
from functools import total_ordering

@total_ordering
class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

    def __add__(self, other):
        if not isinstance(other, Vector):
            return NotImplemented
        return Vector(self.x + other.x, self.y + other.y)

    def __eq__(self, other):
        if not isinstance(other, Vector):
            return NotImplemented
        return (self.x, self.y) == (other.x, other.y)

    def __hash__(self):
        return hash((self.x, self.y))

    def __lt__(self, other):
        if not isinstance(other, Vector):
            return NotImplemented
        return (self.x**2 + self.y**2) < (other.x**2 + other.y**2)

    def __bool__(self):
        return bool(self.x or self.y)

v1, v2 = Vector(1, 2), Vector(3, 4)
print(v1 + v2)                # Vector(4, 6)
print(v1 < v2, v1 <= v2)      # True True
print(bool(Vector(0, 0)))     # False
print({v1: "start"}[Vector(1, 2)])   # start
```

### The `__eq__` / `__hash__` contract and `NotImplemented`

1. **Always return `NotImplemented` (not `raise TypeError`)** for unsupported types in binary operators (`__add__`, `__eq__`, `__lt__`). That tells Python to try the right operand's reflected method (`__radd__`) before raising `TypeError`.
2. **Hash contract:** If `a == b`, then `hash(a) == hash(b)` **must** hold, and hashable objects should be immutable. Defining `__eq__` without `__hash__` automatically sets `__hash__ = None` (making instances unhashable) to protect dicts and sets from silent corruption.

- **Strength — Seamless integration with built-ins** Implementing `__lt__` + `@total_ordering` gives you `sorted()`, `min()`, `max()`, and `heapq` for free.
- **Weakness — Mutating a hashed object breaks dicts/sets** If an object's hash changes after insertion into a `set` or `dict`, lookups will silently fail to find it.

> **Interview**
>
> If you define `__eq__` on a class, Python automatically sets `__hash__ = None`. Interviewers ask why: because default `object.__hash__` hashes by memory identity (`id`), which would violate the invariant `a == b => hash(a) == hash(b)`.

**Interview question**

*Make a custom `Playlist` class work with `len()`, indexing, slicing, `in`, and `for` loops.*

Implementing `__len__` and `__getitem__` is enough for all of those — Python even falls back to sequential `__getitem__` for iteration and `in` if `__iter__` / `__contains__` are absent.

```python
class Playlist:
    def __init__(self, tracks):
        self._tracks = list(tracks)
    def __len__(self):
        return len(self._tracks)
    def __getitem__(self, idx):
        return self._tracks[idx]

pl = Playlist(["Intro", "Chorus", "Outro"])
print(len(pl), pl[1], "Outro" in pl)   # 3 Chorus True
```

**Interview question**

*What does `__call__` enable, and when would you use it over a plain function?*

Implementing `__call__` makes an instance callable like a function (`obj(x)`), which is useful when you want a callable that carries inspectable mutable state, configuration, or multiple helper methods (such as ML layers, rate limiters, or stateful validators).

```python
class Multiplier:
    def __init__(self, factor):
        self.factor = factor
    def __call__(self, x):
        return x * self.factor

double = Multiplier(2)
print(double(21), callable(double))   # 42 True
```

<a id="24-descriptors"></a>

## 24. Descriptors & Attribute Lookup

- **Protocol** `__get__`, `__set__`, `__delete__` <!-- great -->
- **Data desc** Defines `__set__` or `__delete__` <!-- great -->
- **Non-data desc** Defines only `__get__` <!-- good -->
- **Powers** `@property`, methods, `@classmethod` <!-- great -->

Descriptors are the hidden engine behind almost all of Python's object-oriented machinery: **`@property`, bound methods, `@classmethod`, `@staticmethod`, and `__slots__` are all implemented as descriptors**. Any object defining `__get__`, `__set__`, or `__delete__` and stored as a **class attribute** intercepts attribute access on instances.

> **Analogy** 🎬
>
> **Picture it — a strict concierge vs a fallback receptionist**
>
> When you ask for `obj.attr`, Python checks in exact priority order:
> 1. **Data descriptor** on the class (the strict concierge — overrides even `obj.__dict__`!).
> 2. **Instance `obj.__dict__`** (your own room key).
> 3. **Non-data descriptor** or plain class attribute (the fallback receptionist — e.g., methods or cached properties).
> 4. **`__getattr__`** (last-resort hook, only called if everything above missed).

> **Interactive animation:** `descriptor-lookup` — rendered by the page script in the HTML version.

### Building a reusable validated descriptor

Instead of copy-pasting five identical `@property` setters for positive numbers, write one descriptor with `__set_name__` (Python 3.6+):

```python
class PositiveNumber:
    def __set_name__(self, owner, name):
        self.private_name = f"_{name}"

    def __get__(self, obj, objtype=None):
        if obj is None:
            return self
        return getattr(obj, self.private_name)

    def __set__(self, obj, value):
        if not isinstance(value, (int, float)) or value <= 0:
            raise ValueError(f"{self.private_name[1:]} must be > 0, got {value!r}")
        setattr(obj, self.private_name, value)

class Order:
    price = PositiveNumber()
    qty = PositiveNumber()

    def __init__(self, price, qty):
        self.price = price
        self.qty = qty

    @property
    def total(self):
        return self.price * self.qty

o = Order(12.5, 4)
print(o.total)          # 50.0

# Edge case: invalid assignment is rejected automatically
o.qty = -2   # ValueError: qty must be > 0, got -2
```

### `__getattribute__` vs `__getattr__`

1. **`__getattribute__(self, name)`** runs on **every** attribute lookup (easy to cause infinite recursion unless you delegate to `super().__getattribute__(name)`).
2. **`__getattr__(self, name)`** runs **only** when normal lookup raises `AttributeError` — ideal for dynamic proxies and lazy fallbacks.

- **Strength — Reusable field validation and ORM columns** Django models, SQLAlchemy columns, and `@functools.cached_property` all rely on descriptors.
- **Weakness — Storing state on `self` (the descriptor) instead of `obj` (the instance)** Because the descriptor lives on the *class*, storing `self.value = value` would share one value across all instances! Always store per-instance state on `obj` (e.g. `setattr(obj, self.private_name, value)`).

> **Interview**
>
> A classic senior Python question: "How does `obj.method()` know what `self` is?" Functions in Python are **non-data descriptors** — accessing `obj.method` invokes `Function.__get__(obj, Class)`, which returns a **bound method** object pairing the function with `obj`.

**Interview question**

*Why does `@functools.cached_property` compute a value only once, while `@property` recomputes on every access?*

`@property` is a **data descriptor** (it defines `__set__`), so it always takes priority over `obj.__dict__`. `@functools.cached_property` is a **non-data descriptor** (only `__get__`): on first access it computes the value and stores it in `obj.__dict__[name]`. Every subsequent access hits `obj.__dict__` directly at `O(1)` speed, bypassing the descriptor!

```python
from functools import cached_property

class Report:
    def __init__(self, nums):
        self.nums = nums
        self.computes = 0

    @cached_property
    def total(self):
        self.computes += 1
        return sum(self.nums)

r = Report([10, 20, 30])
print(r.total, r.total, r.computes)   # 60 60 1
```

**Interview question**

*What happens when a descriptor is accessed on the class itself (`Order.price`) instead of an instance (`o.price`)?*

`__get__(self, obj, objtype)` is called with `obj=None` and `objtype=Order`. By convention, descriptors return `self` when `obj is None` so callers can introspect the descriptor object itself.

```python
class Tag:
    def __get__(self, obj, objtype=None):
        return self if obj is None else "instance-val"

class Box:
    label = Tag()

print(isinstance(Box.label, Tag), Box().label)   # True instance-val
```

<a id="25-dataclasses-and-enums"></a>

## 25. Dataclasses & Enums

- **`@dataclass`** Auto `__init__`, `__repr__`, `__eq__` <!-- great -->
- **Immutable** `@dataclass(frozen=True, slots=True)` <!-- great -->
- **Mutable field** `field(default_factory=list)` <!-- great -->
- **`Enum`** Type-safe fixed constants <!-- great -->

Writing repetitive `__init__`, `__repr__`, and `__eq__` methods for data-holding classes is noisy and error-prone. `@dataclass` (Python 3.7+) generates them automatically from type annotations, with zero runtime overhead. Pair it with `Enum` / `StrEnum` (3.11+) to replace fragile magic strings and integer codes with self-documenting, iterable constants.

> **Analogy** 🎬
>
> **Picture it — a printed form template and a dropdown menu**
>
> A `@dataclass` is a clean form template that automatically knows how to fill itself in (`__init__`), print itself (`__repr__`), and compare two forms (`__eq__`). An `Enum` is a locked dropdown menu: only the listed choices are valid.

### Dataclasses: `frozen`, `slots`, `default_factory`, and `__post_init__`

```python
from dataclasses import dataclass, field, asdict, replace

@dataclass(frozen=True, slots=True)
class Money:
    amount: float
    currency: str = "USD"

    def __post_init__(self):
        if self.amount < 0:
            raise ValueError("amount cannot be negative")

m1 = Money(19.99)
m2 = replace(m1, amount=29.99)   # clean copy with one field changed
print(m1, m2)                     # Money(amount=19.99, currency='USD') Money(amount=29.99, currency='USD')
print(asdict(m1))                 # {'amount': 19.99, 'currency': 'USD'}

# Mutable defaults MUST use default_factory (dataclass rejects bare [])
@dataclass
class Cart:
    owner: str
    items: list[str] = field(default_factory=list)

c1, c2 = Cart("Ana"), Cart("Bob")
c1.items.append("book")
print(c1.items, c2.items)         # ['book'] []

# Edge case: mutating a frozen dataclass raises FrozenInstanceError
m1.amount = 0   # FrozenInstanceError: cannot assign to field 'amount'
```

### `Enum`, `IntEnum`, `StrEnum`, and `auto()`

```python
from enum import Enum, StrEnum, auto

class Role(StrEnum):
    ADMIN = auto()     # "admin"
    EDITOR = auto()    # "editor"
    VIEWER = auto()    # "viewer"

print(Role.ADMIN, Role.ADMIN == "admin")   # admin True
print([r.value for r in Role])             # ['admin', 'editor', 'viewer']
print(Role("editor") is Role.EDITOR)       # True
```

**Choosing a record type:**

1. **`@dataclass(slots=True)`:** Default choice for mutable domain models with methods.
2. **`@dataclass(frozen=True, slots=True)`:** Default choice for hashable, immutable value objects (can be dict keys / set elements).
3. **`typing.NamedTuple`:** Ultra-lightweight immutable tuple subclass when you want tuple unpacking (`x, y = pt`).
4. **`TypedDict`:** Typing plain JSON `dict`s without changing runtime representation.

- **Strength — Eliminates boilerplate and catches mutable default bugs** `@dataclass` refuses `items: list = []` at class-definition time with a helpful `ValueError`.
- **Weakness — `frozen=True` is shallow** Just like a tuple, a frozen dataclass prevents reassigning fields, not mutating a `list` inside a field — use `tuple[str, ...]` for deeply immutable records.

> **Interview**
>
> Interviewers often ask: "How do you validate or normalize fields in a `frozen=True` dataclass inside `__post_init__`?" You can read attributes normally, and if you need to normalize one, use `object.__setattr__(self, "field", normalized_val)`.

**Interview question**

*Why does `@dataclass` raise `ValueError: mutable default <class 'list'> for field items is not allowed`?*

To save you from the classic shared-mutable-class-attribute bug (§11). Using `field(default_factory=list)` calls `list()` inside the generated `__init__`, giving every instance its own fresh list.

```python
from dataclasses import dataclass, field

@dataclass
class TagSet:
    tags: set[str] = field(default_factory=set)

a, b = TagSet(), TagSet()
a.tags.add("python")
print(sorted(a.tags), sorted(b.tags))   # ['python'] []
```

**Interview question**

*How does `Enum` differ from a plain class with uppercase constants?*

`Enum` members are singletons compared with `is`, cannot be accidentally reassigned, support reverse lookup by value (`Role("editor")`), can be iterated, and work cleanly with `match`/`case` value patterns and static exhaustiveness checks.

```python
from enum import Enum

class Status(Enum):
    PENDING = 1
    DONE = 2

print(Status.PENDING.name, Status.PENDING.value)   # PENDING 1
```

<a id="unit-6"></a>

## Unit 6 — Pythonic Power Tools

Lazy data pipelines with iterators and generators, reusable cross-cutting wrappers with decorators and context managers, functional tools, and modern static typing.

<a id="26-iterators-and-generators"></a>

## 26. Iterators & Generators

- **Protocol** `__iter__()` + `__next__()` <!-- great -->
- **Generator** `yield` pauses & resumes frame <!-- great -->
- **Memory** `O(1)` lazy streaming <!-- great -->
- **Caveat** Single-pass (exhaustible) <!-- bad -->

In §6 you used `for` loops over lists. Under the hood, `for x in obj:` calls `it = iter(obj)` (which calls `obj.__iter__()`), then repeatedly calls `next(it)` (`it.__next__()`) until `StopIteration` is raised. A **generator function** (any function containing `yield`) automatically builds an iterator whose **entire execution frame** — local variables and instruction pointer — freezes on each `yield` and resumes on the next `next()`. This lets you process infinite or multi-gigabyte streams in `O(1)` memory.

> **Analogy** 🎬
>
> **Picture it — a chef cooking dishes to order vs a buffet table**
>
> A list comprehension lays out all 10,000 plates on a buffet table upfront (`O(n)` RAM). A generator is a chef who cooks one plate, hands it through the window (`yield`), and pauses with the pan still warm until you ask for the next plate (`next()`).

> **Interactive animation:** `generator-yield` — rendered by the page script in the HTML version.

### Generator functions, generator expressions, and `yield from`

```python
def fibonacci(limit):
    a, b = 0, 1
    while a <= limit:
        yield a
        a, b = b, a + b

print(list(fibonacci(20)))   # [0, 1, 1, 2, 3, 5, 8, 13]

# Generator expression: lazy O(1) memory, parentheses instead of brackets
total = sum(n * n for n in range(1, 6))
print(total)                 # 55

# yield from delegates cleanly to a sub-iterable
def flatten(nested):
    for item in nested:
        if isinstance(item, list):
            yield from flatten(item)
        else:
            yield item

print(list(flatten([1, [2, [3, 4]], 5])))   # [1, 2, 3, 4, 5]
```

### Edge case: generator exhaustion

```python
gen = (x * 10 for x in range(3))
print(list(gen))   # [0, 10, 20]
print(list(gen))   # []  (exhausted — iterators are single-pass!)

# Calling next() past the end raises StopIteration
next(gen)   # StopIteration:
```

**List vs Generator:**

1. **List (`[...]`):** `O(n)` memory, supports `len()`, indexing, slicing, and multiple passes.
2. **Generator (`(...)` / `yield`):** `O(1)` memory, supports infinite streams and short-circuiting (`any()`, `next()`), single-pass only.

- **Strength — Composable streaming pipelines** Chain generators (`lines → parsed → filtered`) and memory stays flat regardless of file size.
- **Weakness — Single-pass exhaustion bugs** Passing a generator to a function that iterates over its input twice silently sees an empty sequence on the second pass.

> **Interview**
>
> Know the difference between an **iterable** (has `__iter__`, e.g. `list`, can produce fresh iterators repeatedly) and an **iterator** (has both `__iter__` returning `self` and `__next__`, single-use). Every iterator is an iterable, but not every iterable is an iterator.

**Interview question**

*Write a lazy `chunked(iterable, size)` generator that yields slices of length `size` from any iterable (including generators).*

Use `itertools.islice` inside a `while` loop with the walrus operator so it works on arbitrary iterators without converting the whole input to a list.

```python
from itertools import islice

def chunked(iterable, size):
    it = iter(iterable)
    while batch := list(islice(it, size)):
        yield batch

print(list(chunked(range(7), 3)))   # [[0, 1, 2], [3, 4, 5], [6]]
```

**Interview question**

*How do you get the first matching item from a sequence with a fallback default without building a list?*

Combine `next()` with a generator expression and a default second argument. It stops scanning the instant it finds a match (`O(1)` extra memory).

```python
users = [{"id": 1, "active": False}, {"id": 2, "active": True}, {"id": 3, "active": True}]
first_active = next((u["id"] for u in users if u["active"]), None)
print(first_active)   # 2
```

<a id="27-decorators"></a>

## 27. Decorators

- **Syntax** `@dec` ≡ `fn = dec(fn)` <!-- great -->
- **Preserve meta** `@functools.wraps(fn)` <!-- great -->
- **Runs at** Definition time, not call time <!-- ok -->
- **Built-ins** `@lru_cache`, `@cache`, `@property` <!-- great -->

A **decorator** is a higher-order function that takes a callable (or class) and returns a wrapped or modified callable. The `@dec` syntax is pure syntactic sugar for `fn = dec(fn)` executed **at function definition time** (when the module loads), while the inner `wrapper(*args, **kwargs)` runs every time `fn(...)` is called. Always apply `@functools.wraps(fn)` to the inner wrapper so `fn.__name__`, `fn.__doc__`, and `inspect.signature` stay intact.

> **Analogy** 🎬
>
> **Picture it — gift-wrapping a box before putting it on the shelf**
>
> Decorating `def fetch(): ...` with `@retry` wraps the function box once when it is placed on the shelf (definition time). Later, every time someone opens the gift (calls `fetch()`), they pass through the outer wrapper layer first.

> **Interactive animation:** `decorator-wrap` — rendered by the page script in the HTML version.

### Basic decorator, parameterized decorator, and `@lru_cache`

```python
from functools import wraps, lru_cache

def trace(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        result = fn(*args, **kwargs)
        print(f"{fn.__name__}{args} -> {result}")
        return result
    return wrapper

@trace
def multiply(a, b):
    """Multiply two numbers."""
    return a * b

multiply(6, 7)                  # multiply(6, 7) -> 42
print(multiply.__name__)        # multiply

# Parameterized decorator (3 levels: factory -> decorator -> wrapper)
def repeat(times):
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            return [fn(*args, **kwargs) for _ in range(times)]
        return wrapper
    return decorator

@repeat(3)
def ping():
    return "pong"

print(ping())                   # ['pong', 'pong', 'pong']

# Built-in memoization
@lru_cache(maxsize=128)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(30), fib.cache_info().hits > 0)   # 832040 True
```

### Edge case: stacking order & forgetting `@wraps`

When two decorators are stacked, the **bottom** one wraps `fn` first:
`@outer` over `@inner` means `fn = outer(inner(fn))` — so at call time `outer` enters first, calls `inner`, which calls `fn`. And forgetting `@wraps(fn)` causes `fn.__name__` to become `"wrapper"`, breaking logging, `pytest`, and serialization tools.

- **Strength — Clean separation of cross-cutting concerns** Caching, retries, auth checks, timing, and registration stay out of core business logic.
- **Weakness — Debugging indirection and unhashable cache args** `@lru_cache` requires all arguments to be hashable (passing a `list` raises `TypeError: unhashable type: 'list'`), and deeply stacked decorators lengthen tracebacks.

> **Interview**
>
> Interviewers often ask why `@lru_cache` on an instance method can cause a **memory leak**: the cache lives on the function (class level) and stores `(self, ...)` keys, keeping every instance alive forever! Use `@functools.cached_property` or cache a standalone/static helper instead.

**Interview question**

*Write a `@retry(max_attempts=3)` decorator that retries a function when it raises `ValueError`.*

Use a 3-layer parameterized decorator with `@wraps(fn)`, looping up to `max_attempts` and re-raising the last error if all attempts fail.

```python
from functools import wraps

def retry(max_attempts=3):
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            for attempt in range(1, max_attempts + 1):
                try:
                    return fn(*args, **kwargs)
                except ValueError:
                    if attempt == max_attempts:
                        raise
        return wrapper
    return decorator

calls = 0
@retry(max_attempts=3)
def flaky():
    global calls
    calls += 1
    if calls < 3:
        raise ValueError("not ready")
    return f"succeeded on try {calls}"

print(flaky())   # succeeded on try 3
```

**Interview question**

*In what order do `@A` and `@B` execute when stacked on `def f(): ...`?*

At definition time: `B(f)` runs first, then `A(result)` runs second. At call time: `A`'s wrapper runs before `B`'s wrapper, which runs before `f`.

```python
def tag(name):
    def dec(fn):
        def wrap():
            return f"{name}({fn()})"
        return wrap
    return dec

@tag("A")
@tag("B")
def core():
    return "x"

print(core())   # A(B(x))
```

<a id="28-context-managers"></a>

## 28. Context Managers In Depth

- **Protocol** `__enter__()` + `__exit__(exc_type, exc_val, tb)` <!-- great -->
- **Generator form** `@contextlib.contextmanager` <!-- great -->
- **Dynamic stack** `contextlib.ExitStack` <!-- good -->
- **Suppress** Returning `True` from `__exit__` swallows error <!-- ok -->

In §14 you used `with open(...) as f:`. Any object implementing `__enter__` and `__exit__` works with `with` — locks, database transactions, temporary directories, timers, and mocks. When the `with` block exits (normally or via an exception), Python always calls `__exit__(exc_type, exc_val, exc_tb)`. If `__exit__` returns a truthy value (`True`), the exception is **suppressed**; otherwise it propagates normally.

> **Analogy** 🎬
>
> **Picture it — a surgical checklist with guaranteed cleanup**
>
> `__enter__` scrubs in and hands you the tool (`as value`). `__exit__` always sterilizes and puts the tool away — whether the procedure succeeded or raised an alarm (`exc_type`).

> **Interactive animation:** `context-exit` — rendered by the page script in the HTML version.

### Class-based vs `@contextmanager` vs `ExitStack`

```python
from contextlib import contextmanager, suppress, ExitStack

# 1. Class-based context manager
class Timer:
    def __enter__(self):
        self.events = ["started"]
        return self
    def __exit__(self, exc_type, exc_val, exc_tb):
        self.events.append("stopped" if exc_type is None else f"failed:{exc_type.__name__}")
        return False   # do NOT suppress exceptions

with Timer() as t:
    t.events.append("work")
print(t.events)   # ['started', 'work', 'stopped']

# 2. Generator-based context manager (always wrap yield in try/finally!)
@contextmanager
def managed_list(items):
    snapshot = list(items)
    try:
        yield items
    except Exception:
        items[:] = snapshot   # rollback on error!
        raise

data = [1, 2]
try:
    with managed_list(data) as d:
        d.append(3)
        raise RuntimeError("boom")
except RuntimeError:
    pass
print("Rolled back:", data)   # Rolled back: [1, 2]

# 3. contextlib.suppress for clean intentional ignoring
with suppress(KeyError):
    del {"a": 1}["missing"]
print("Continued cleanly")    # Continued cleanly
```

### Edge case: forgetting `try/finally` in `@contextmanager`

In a `@contextmanager` generator, if code inside the `with` block raises an exception, Python throws that exception **into the `yield` line**. Without `try: yield ... finally: cleanup()`, your cleanup code after `yield` is skipped!

- **Strength — Guaranteed resource safety and rollback semantics** Ideal for database transactions (commit on success, rollback on error), locks, and temporary overrides.
- **Weakness — Accidental exception suppression** Returning `True` from `__exit__` silently swallows bugs if you didn't specifically check `exc_type`.

> **Interview**
>
> When asked to write a context manager with `@contextmanager`, always wrap `yield` in `try ... finally` — interviewers specifically watch for whether your cleanup still runs when the `with` block raises an exception.

**Interview question**

*How do you open a dynamic number of files (e.g. from a list of paths) inside a single `with` statement?*

Use `contextlib.ExitStack()`, which lets you call `stack.enter_context(cm)` inside a loop and guarantees every entered context manager exits in reverse (LIFO) order.

```python
from contextlib import ExitStack
import io

streams = [io.StringIO("a"), io.StringIO("b"), io.StringIO("c")]
with ExitStack() as stack:
    opened = [stack.enter_context(s) for s in streams]
    print([s.read() for s in opened])   # ['a', 'b', 'c']
print(all(s.closed for s in streams))   # True
```

**Interview question**

*What is the async equivalent of `__enter__`/`__exit__`?*

`__aenter__` and `__aexit__` (or `@contextlib.asynccontextmanager`), used with `async with` for async network clients, connection pools, and `asyncio.TaskGroup`.

<a id="29-functional-tools"></a>

## 29. Functional Tools: `map`, `filter`, `reduce` & `functools`

- **Lazy** `map(fn, it)`, `filter(fn, it)` <!-- good -->
- **Fold** `functools.reduce(fn, it)` <!-- ok -->
- **Fast ops** `operator.itemgetter`, `attrgetter` <!-- great -->
- **Idiom** Prefer comprehensions over `map`/`filter` + `lambda` <!-- great -->

Python is multi-paradigm and includes functional staples — `map()`, `filter()`, `functools.reduce()`, and the `operator` module. In Python 3, `map()` and `filter()` return **lazy iterators** (not lists). As a rule of thumb: if you already have a named function (`map(int, raw_nums)`), `map`/`filter` is clean and fast; if you would have to write a `lambda`, a comprehension or generator expression is almost always clearer.

> **Analogy** 🎬
>
> **Picture it — plumbing adapters between pipes**
>
> `map` transforms each item flowing through a pipe, `filter` drops items that fail a predicate, and `reduce` collapses the entire stream into a single accumulated value (like `sum` or `math.prod`).

```python
from functools import reduce
from operator import itemgetter, mul

# Named function with map/filter: clean and lazy
raw = ["10", "20", "30"]
nums = list(map(int, raw))
print(nums)   # [10, 20, 30]

# Comprehension is usually cleaner than filter + lambda
big = [n for n in nums if n > 15]
print(big)    # [20, 30]

# reduce: fold a sequence (note: prefer sum() / math.prod() when available)
product = reduce(mul, [2, 3, 4, 5])
print(product)   # 120

# operator.itemgetter is faster and cleaner than lambda r: r["score"]
rows = [{"name": "Bob", "score": 82}, {"name": "Ana", "score": 95}]
print(sorted(rows, key=itemgetter("score"), reverse=True))
# [{'name': 'Ana', 'score': 95}, {'name': 'Bob', 'score': 82}]
```

- **Strength — `operator.itemgetter`/`attrgetter` run in C** Faster than Python `lambda` callbacks in `sorted()`, `min()`, `max()`, and `itertools.groupby()`.
- **Weakness — `reduce` hurts readability for simple aggregates** Always prefer `sum()`, `any()`, `all()`, `min()`, `max()`, or `math.prod()` over `reduce()`.

> **Interview**
>
> When asked "comprehension vs `map`/`filter`?", answer: comprehensions are more Pythonic when filtering+transforming or when a `lambda` would be needed, whereas `map(str.strip, lines)` with an existing C-level builtin/method can be slightly faster and cleaner.

**Interview question**

*Why does `list(map(int, ["1", "2"]))` work in Python 3, while `map(int, ["1", "2"])[0]` raises `TypeError`?*

In Python 3, `map()` returns a lazy `map` iterator (not a `list`), so it doesn't support indexing until materialized with `list()` or consumed with `next()`.

```python
m = map(int, ["1", "2"])
print(next(m), next(m))   # 1 2
```

<a id="30-type-hints"></a>

## 30. Type Hints & Static Typing

- **Modern syntax** `list[str]`, `int | None` (3.10+) <!-- great -->
- **Enforcement** Static (`mypy` / `pyright`), **not** runtime <!-- bad -->
- **Structural** `Protocol` (static duck typing) <!-- great -->
- **Generics** `def first[T](xs: list[T]) -> T:` (3.12+) <!-- good -->

Python remains dynamically typed at runtime — **type hints are ignored by the CPython interpreter** during execution (they are stored in `__annotations__`). Their power comes from **static type checkers** (`mypy`, `pyright`) and IDE autocomplete catching `None` dereferences, wrong dict keys, and interface mismatches *before* code ever runs.

> **Analogy** 🎬
>
> **Picture it — architectural blueprints checked by an inspector before pouring concrete**
>
> Type annotations don't slow down the building (zero runtime enforcement); they let a static inspector (`mypy`/`pyright`) flag mismatched pipes across 100 files in seconds before deployment.

### Modern annotations, `Protocol`, `TypedDict`, and `Generic`

```python
from typing import Protocol, TypedDict, Callable, Literal, TypeVar

# Structural typing (duck typing checked statically!)
class Closable(Protocol):
    def close(self) -> None: ...

def shutdown(resource: Closable) -> str:
    resource.close()
    return "closed"

class FakeConn:   # Notice: does NOT inherit from Closable!
    def close(self) -> None:
        pass

print(shutdown(FakeConn()))   # closed

# TypedDict for structured JSON dicts
class UserPayload(TypedDict):
    id: int
    name: str
    role: Literal["admin", "member"]

def format_user(u: UserPayload) -> str:
    return f"{u['name']} ({u['role']})"

print(format_user({"id": 1, "name": "Ana", "role": "admin"}))   # Ana (admin)

# Generic function using TypeVar (works on Python 3.10+)
T = TypeVar("T")
def first_or_none(items: list[T]) -> T | None:
    return items[0] if items else None

print(first_or_none(["a", "b"]), first_or_none([]))   # a None
```

### Runtime reality & `Callable`

Because CPython does not enforce type hints at runtime, passing an `int` where `str` is annotated will **not** automatically raise `TypeError` — if you need runtime validation at API boundaries, use **Pydantic** or explicit checks.

- **Strength — Refactoring confidence at scale** Renaming a field or changing a return type to `User | None` immediately highlights every caller that forgot to check `None`.
- **Weakness — `Any` silently disables checking** Returning `Any` spreads unchecked types downstream; prefer `object` when accepting arbitrary values you will narrow with `isinstance()`.

> **Interview**
>
> Know `Protocol` vs `ABC`: an `ABC` requires explicit inheritance (**nominal typing**), whereas a `Protocol` accepts *any* class that implements the required methods (**structural / duck typing**), matching Python's philosophy even for third-party classes you don't own.

**Interview question**

*What is the difference between `Any` and `object` in Python type hints?*

`Any` disables static type checking (compatible with every type in both directions — you can call `.foo()` on it without error). `object` is the top of the type hierarchy (accepts any value, but the checker forbids calling methods until you narrow it with `isinstance()`).

```python
def describe_obj(val: object) -> str:
    if isinstance(val, str):
        return f"str(len={len(val)})"
    return f"other({type(val).__name__})"

print(describe_obj("hello"), describe_obj(42))   # str(len=5) other(int)
```

<a id="unit-7"></a>

## Unit 7 — The Standard Library Toolkit

Batteries-included modules that replace hundreds of lines of custom code: `collections`, `itertools`, `re`, `datetime`/`zoneinfo`, binary/CSV/JSON serialization, and structured `logging`.

<a id="31-collections-and-itertools"></a>

## 31. Collections & `itertools` Deep Dive

- **Counting** `collections.Counter` <!-- great -->
- **Grouping** `collections.defaultdict` <!-- great -->
- **Queue** `collections.deque` (`O(1)` both ends) <!-- great -->
- **Combinatorics** `itertools` (lazy C speed) <!-- great -->

In §7–§8 you used `list`, `tuple`, `dict`, and `set`. The `collections` and `itertools` modules provide specialized, C-implemented containers and lazy iterator building blocks that solve common algorithmic and data-processing problems faster and cleaner than hand-written loops.

> **Analogy** 🎬
>
> **Picture it — a double-ended train yard (`deque`) vs a dead-end siding (`list`)**
>
> Removing the front car from a `list` (`pop(0)`) forces every remaining car to roll forward one spot (`O(n)`). A `deque` is a doubly-linked chain of blocks — detaching from either the head (`popleft()`) or tail (`pop()`) is instant (`O(1)`).

> **Interactive animation:** `deque-vs-list` — rendered by the page script in the HTML version.

### `Counter`, `defaultdict`, `deque`, and `ChainMap`

```python
from collections import Counter, defaultdict, deque, ChainMap

# Counter: frequency maps and top-k in one line
counts = Counter(["py", "go", "py", "rs", "py", "go"])
print(counts.most_common(2))   # [('py', 3), ('go', 2)]

# defaultdict: group items without KeyError boilerplate
by_len = defaultdict(list)
for word in ["cat", "dog", "bird", "ant"]:
    by_len[len(word)].append(word)
print(dict(by_len))            # {3: ['cat', 'dog', 'ant'], 4: ['bird']}

# deque: O(1) queue & bounded sliding window (maxlen)
recent = deque(maxlen=3)
for x in [10, 20, 30, 40]:
    recent.append(x)
print(list(recent))            # [20, 30, 40]
print(recent.popleft(), list(recent))   # 20 [30, 40]

# ChainMap: layered config lookup without merging dicts
defaults = {"host": "localhost", "port": 8000}
env_cfg = {"port": 9000}
cfg = ChainMap(env_cfg, defaults)
print(cfg["host"], cfg["port"])   # localhost 9000
```

### `itertools` lazy combinators

```python
import itertools as it

# chain: flatten multiple iterables lazily
print(list(it.chain([1, 2], [3, 4])))              # [1, 2, 3, 4]

# islice: slice any iterator without converting to list
print(list(it.islice(it.count(10, 5), 4)))         # [10, 15, 20, 25]

# groupby: groups CONSECUTIVE equal keys (always sort first if needed!)
rows = [("a", 1), ("a", 2), ("b", 3)]
grouped = {k: [v for _, v in g] for k, g in it.groupby(rows, key=lambda r: r[0])}
print(grouped)                                     # {'a': [1, 2], 'b': [3]}

# combinations & product
print(list(it.combinations(["A", "B", "C"], 2)))   # [('A', 'B'), ('A', 'C'), ('B', 'C')]
```

- **Strength — C-speed primitives** `deque`, `Counter`, and `itertools` run their inner loops in C with minimal memory overhead.
- **Weakness — `itertools.groupby` only merges *adjacent* keys** Unsorted input like `["a", "b", "a"]` produces **three** groups instead of two — sort by the same key first, or use `defaultdict(list)`.

> **Interview**
>
> For BFS (breadth-first search) or sliding windows in coding interviews, **always** use `collections.deque` (`popleft()` is `O(1)`), never `list.pop(0)` (`O(n)` turns an `O(V + E)` BFS into `O(V²)`).

**Interview question**

*Why can `defaultdict(list)` cause a subtle bug if you check a missing key with `d[k]` instead of `k in d`?*

Reading `d[missing_key]` on a `defaultdict` **inserts** `missing_key: []` into the dictionary as a side effect, inflating `len(d)` and polluting future iterations. Use `if k in d:` or `d.get(k)` when you only want to inspect without mutating.

```python
from collections import defaultdict
d = defaultdict(list)
_ = d["ghost"]
print(dict(d))   # {'ghost': []}
```

<a id="32-regular-expressions"></a>

## 32. Regular Expressions (`re`)

- **Always use** Raw strings `r"..."` <!-- great -->
- **Match** `re.search` (anywhere) vs `re.match` (start) <!-- great -->
- **Reuse** `re.compile(pat)` for hot loops <!-- good -->
- **Danger** Catastrophic backtracking (`(a+)+b`) <!-- bad -->

The `re` module implements a backtracking NFA regex engine for pattern extraction, validation, and substitution. Always write patterns as **raw strings** (`r"\d+"`) so backslashes aren't eaten by Python's string literal parser. Remember the crucial difference: `re.search()` finds a match **anywhere** in the string, whereas `re.match()` anchors implicitly to index `0` (and `re.fullmatch()` requires the entire string to match).

> **Analogy** 🎬
>
> **Picture it — a maze runner dropping breadcrumbs**
>
> A greedy quantifier (`.*`) sprints as far down the hallway as it can. When the next rule fails, the runner backtracks one breadcrumb at a time until the rest of the pattern fits — or until every branch fails.

> **Interactive animation:** `regex-backtrack` — rendered by the page script in the HTML version.

### Named groups, non-greedy quantifiers, and lookarounds

```python
import re

# Named capturing groups + re.compile
LOG_RE = re.compile(r"(?P<level>INFO|ERROR)\s+(?P<code_id>\d+):\s+(?P<msg>.+)")
m = LOG_RE.search("2026-12-08 ERROR 503: Service unavailable")
print(m.groupdict())   # {'level': 'ERROR', 'code_id': '503', 'msg': 'Service unavailable'}

# Greedy (.*) vs Non-greedy (.*?)
html = "<b>one</b> and <b>two</b>"
print(re.findall(r"<b>.*</b>", html))    # ['<b>one</b> and <b>two</b>']
print(re.findall(r"<b>.*?</b>", html))   # ['<b>one</b>', '<b>two</b>']

# Positive lookahead (?=...): match digits followed by "px" without consuming "px"
print(re.findall(r"\d+(?=px)", "width: 120px; height: 48px; margin: 10em"))   # ['120', '48']

# Substitution with a function
print(re.sub(r"\d+", lambda m: str(int(m.group()) * 2), "a1 b20"))   # a2 b40
```

### Edge case: catastrophic backtracking (ReDoS)

Nested quantifiers like `r"(a+)+b"` on `"aaaaaaaaaaaaaaaaaaaaaaaa!"` explore `2^n` backtracking paths, freezing your Python process on a 30-character string! Avoid nested ambiguous quantifiers (`(a+)+`, `(.*a){20}`) and prefer negated character classes (`[^"]+`) over `.*?`.

- **Strength — Concise log/text extraction** Named groups (`(?P<name>...)`) turn unstructured log lines into structured dicts in one call.
- **Weakness — Not a parser for nested grammars** Don't parse arbitrary HTML, JSON, or balanced parentheses with regex — use `json`, `html.parser`, or a real parser.

> **Interview**
>
> Interviewers often test `re.match` vs `re.search` vs `re.fullmatch`, and greedy (`.*`) vs lazy (`.*?`) matching. Remember: for validating an entire field (like an email or ID), use `re.fullmatch()` rather than `re.match()`, which ignores trailing garbage!

**Interview question**

*Extract all `#hashtags` from a social post without capturing trailing punctuation.*

Use a word-character class `\w+` after `#` inside `re.findall`.

```python
import re

post = "Learning #Python3 and #asyncio! #clean_code."
print(re.findall(r"#(\w+)", post))   # ['Python3', 'asyncio', 'clean_code']
```

<a id="33-datetime"></a>

## 33. Date, Time & Timezones (`datetime`, `zoneinfo`)

- **Always store** Timezone-aware UTC (`timezone.utc`) <!-- great -->
- **Zones** `zoneinfo.ZoneInfo` (3.9+) <!-- great -->
- **Format** ISO 8601 (`isoformat` / `fromisoformat`) <!-- great -->
- **Benchmarks** `time.perf_counter()` (monotonic) <!-- great -->

Working with dates and times has one golden rule: **store and compute in timezone-aware UTC, and convert to local time only at the display edge**. A **naive** `datetime` (where `tzinfo is None`) is ambiguous across daylight saving time transitions and cannot be compared or subtracted against an **aware** `datetime` (raising `TypeError`). Since Python 3.9, `zoneinfo.ZoneInfo` brings the IANA timezone database straight into the standard library.

> **Analogy** 🎬
>
> **Picture it — airport departure boards synced to Greenwich**
>
> Every flight computer tracks one universal clock (UTC) so durations and schedules never jump backward during Daylight Saving Time. Only the terminal display screen translates that instant into `Asia/Kolkata` or `America/New_York`.

```python
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo

# Create a timezone-aware UTC timestamp
utc_dt = datetime(2026, 12, 8, 12, 0, tzinfo=timezone.utc)
print(utc_dt.isoformat())   # 2026-12-08T12:00:00+00:00

# Convert to local zones with zoneinfo
ist = utc_dt.astimezone(ZoneInfo("Asia/Kolkata"))
ny = utc_dt.astimezone(ZoneInfo("America/New_York"))
print(ist.strftime("%Y-%m-%d %H:%M %Z"))   # 2026-12-08 17:30 IST
print(ny.strftime("%Y-%m-%d %H:%M %Z"))    # 2026-12-08 07:00 EST

# Arithmetic with timedelta & ISO parsing
deadline = utc_dt + timedelta(days=3, hours=4)
parsed = datetime.fromisoformat("2026-12-11T16:00:00+00:00")
print(deadline == parsed)                  # True

# Edge case: comparing naive and aware datetimes raises TypeError
datetime(2026, 12, 8, 12, 0) < utc_dt   # TypeError: can't compare offset-naive and offset-aware datetimes
```

### Measuring elapsed time: `time.perf_counter()` vs `time.time()`

Never measure latency with `time.time()` — NTP clock adjustments can jump it backward and produce negative durations. Always use **`time.perf_counter()`** (or `time.monotonic()`), which is guaranteed monotonic and high-resolution.

- **Strength — Built-in IANA zones and ISO 8601** No third-party `pytz` needed on Python 3.9+.
- **Weakness — `datetime.utcnow()` is deprecated** `datetime.utcnow()` returned a *naive* datetime! Always use `datetime.now(timezone.utc)` instead.

> **Interview**
>
> If asked how to handle timestamps in a global backend: (1) always call `datetime.now(timezone.utc)`, (2) serialize as ISO 8601 with offset (`+00:00` or `Z`), (3) never mix naive and aware datetimes, and (4) use `time.perf_counter()` for durations.

**Interview question**

*Why did Python 3.12 deprecate `datetime.utcnow()`?*

Because it returned a **naive** `datetime` object (`tzinfo=None`) that claimed to be UTC only in the programmer's head — leading to silent timezone bugs and `TypeError` when mixed with aware datetimes. `datetime.now(timezone.utc)` returns a properly timezone-aware UTC object.

```python
from datetime import datetime, timezone

now_utc = datetime.now(timezone.utc)
print(now_utc.tzinfo is timezone.utc)   # True
```

<a id="34-files-serialization-logging"></a>

## 34. Advanced File I/O, Serialization & Logging

- **JSON** `json` (safe, cross-language) <!-- great -->
- **Pickle** **Never** unpickle untrusted data <!-- bad -->
- **CSV** `csv.DictReader` / `DictWriter` <!-- great -->
- **Logs** `logging` module, not `print()` <!-- great -->

In §14 you read and wrote basic text and JSON files. Production Python services also handle structured CSV tables, custom JSON encoders, safe temporary files, binary streams, and — most critically — **structured `logging`** instead of scattered `print()` calls.

> **Analogy** 🎬
>
> **Picture it — a flight data recorder (`logging`) vs shouting in the cockpit (`print`)**
>
> `print()` dumps unlabelled text to stdout with no severity, timestamp, or way to silence noisy debug lines in production. `logging` tags every message with a module name, level (`DEBUG` → `CRITICAL`), and timestamp, and routes it to files, stderr, or JSON log aggregators via configurable handlers.

### Custom JSON serialization, `csv.DictReader`, and `logging`

```python
import csv
import io
import json
import logging
from datetime import date

# Custom JSON serializer for non-JSON types (dates, sets, dataclasses)
def json_default(obj):
    if isinstance(obj, date):
        return obj.isoformat()
    raise TypeError(f"Not JSON serializable: {type(obj).__name__}")

payload = {"event": "launch", "day": date(2026, 12, 8)}
print(json.dumps(payload, default=json_default))   # {"event": "launch", "day": "2026-12-08"}

# CSV DictReader (handles quoting and embedded commas safely)
csv_buf = io.StringIO('name,city\n"Ana","New York, NY"\n"Bob","London"\n')
rows = list(csv.DictReader(csv_buf))
print(rows[0]["name"], "->", rows[0]["city"])      # Ana -> New York, NY

# Structured logging with a dedicated logger and lazy % formatting
log_stream = io.StringIO()
logger = logging.getLogger("orders.service")
logger.setLevel(logging.INFO)
handler = logging.StreamHandler(log_stream)
handler.setFormatter(logging.Formatter("%(levelname)s %(name)s: %(message)s"))
logger.addHandler(handler)

order_id = 42
logger.debug("Skipped because level is INFO: %s", order_id)
logger.info("Processed order %s", order_id)
print(log_stream.getvalue().strip())               # INFO orders.service: Processed order 42
```

### Edge case: `pickle` is a remote code execution vector

`pickle` serializes arbitrary Python objects by emitting stack-machine opcodes that call arbitrary Python callables during `pickle.loads()`. **Unpickling untrusted bytes executes arbitrary code on your machine.** Use `json` (or `msgpack`/`protobuf`) for any data crossing a trust boundary.

- **Strength — Lazy formatting in `logging`** Writing `logger.debug("User %s", user)` skips string formatting entirely when `DEBUG` is disabled, unlike `logger.debug(f"User {user}")`.
- **Weakness — `logging.basicConfig()` in libraries** Libraries should never call `basicConfig()` or attach handlers to the root logger; they should only call `logging.getLogger(__name__)` and let the application configure output.

> **Interview**
>
> Two classic production questions: (1) Why should you never `pickle.loads()` user input? (Arbitrary code execution via `__reduce__`.) (2) Why use `logger.info("id=%s", x)` over f-strings in hot paths? (Lazy formatting avoids building strings for filtered-out log levels.)

**Interview question**

*How do you write a file atomically so readers never see a half-written file if the process crashes?*

Write to a temporary file in the **same directory** (same filesystem), flush it, and call `os.replace(tmp_path, target_path)`, which is an atomic rename on POSIX filesystems.

```python
import os, tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as d:
    target = Path(d) / "state.json"
    tmp = Path(d) / "state.json.tmp"
    tmp.write_text('{"ok": true}', encoding="utf-8")
    os.replace(tmp, target)
    print(target.read_text(encoding="utf-8"))   # {"ok": true}
```

<a id="unit-8"></a>

## Unit 8 — Concurrency, Tooling & Production Mastery

Async I/O, threads vs processes and the GIL, modern packaging and linting, `pytest` and debugging, Pythonic idioms, a one-screen cheat sheet, a decision playbook, and next steps.

<a id="35-asyncio"></a>

## 35. Async / Await (`asyncio`)

- **Model** Single-threaded cooperative event loop <!-- great -->
- **Best for** High-concurrency I/O (HTTP, DB, WebSockets) <!-- great -->
- **Structured** `asyncio.TaskGroup` (3.11+) / `gather` <!-- great -->
- **Cardinal sin** Blocking the event loop (`time.sleep`) <!-- bad -->

`asyncio` runs thousands of concurrent I/O operations on **one OS thread** using a cooperative **event loop**. Calling an `async def` function returns a **coroutine object** (it doesn't run yet!). Only when you `await` it or schedule it as a `Task` does it execute; every `await` yields control back to the event loop so other tasks can make progress while waiting on sockets or timers.

> **Analogy** 🎬
>
> **Picture it — one chess grandmaster playing 20 boards simultaneously**
>
> The grandmaster makes a move on board 1 (`await fetch()`), immediately walks to board 2 while opponent 1 thinks (network wait), and returns as soon as a board is ready. If the grandmaster stops for 10 seconds to solve a math puzzle on board 1 (blocking CPU work or `time.sleep`), all 19 other boards freeze.

> **Interactive animation:** `asyncio-event-loop` — rendered by the page script in the HTML version.

### `asyncio.gather`, `TaskGroup`, timeouts, and `to_thread`

```python
import asyncio

async def fetch_item(item_id, delay):
    await asyncio.sleep(delay)   # non-blocking wait
    return f"item-{item_id}"

async def main():
    # Concurrent execution: total time ≈ max(delays), not sum(delays)
    results = await asyncio.gather(
        fetch_item(1, 0.02),
        fetch_item(2, 0.01),
        fetch_item(3, 0.01),
    )
    print("gather:", results)   # gather: ['item-1', 'item-2', 'item-3']

    # Structured concurrency with TaskGroup (Python 3.11+)
    async with asyncio.TaskGroup() as tg:
        t1 = tg.create_task(fetch_item(10, 0.01))
        t2 = tg.create_task(fetch_item(20, 0.01))
    print("TaskGroup:", t1.result(), t2.result())   # TaskGroup: item-10 item-20

    # Offload blocking sync I/O safely with asyncio.to_thread
    res = await asyncio.to_thread(sum, [1, 2, 3, 4])
    print("to_thread:", res)    # to_thread: 10

asyncio.run(main())
```

### Edge case: forgetting `await` or blocking the loop

1. **Calling `fetch_item(1, 0.1)` without `await`** never runs the body and emits `RuntimeWarning: coroutine 'fetch_item' was never awaited`.
2. **Calling `requests.get()` or `time.sleep()` inside `async def`** blocks the entire event loop! Use async clients (`httpx.AsyncClient`, `aiohttp`) or wrap unavoidable sync calls in `await asyncio.to_thread(...)`.
3. **Limiting fan-out:** Wrap concurrent requests with `asyncio.Semaphore(10)` so you don't overwhelm downstream APIs or exhaust file descriptors.

- **Strength — Scales to 10,000+ concurrent connections with tiny memory** Coroutines use kilobytes instead of megabytes per OS thread, with no preemptive data races between `await` points.
- **Weakness — "Function coloring" & no CPU speedup** Everything in the call chain must be `async`, and CPU-heavy loops still need `multiprocessing` or a C extension.

> **Interview**
>
> Interviewers often ask: "What happens if you call `time.sleep(5)` inside an `async def` endpoint in FastAPI/asyncio?" It freezes the entire event loop thread for 5 seconds, stalling every other concurrent request. Always use `await asyncio.sleep(5)` or `await asyncio.to_thread(...)`.

**Interview question**

*Why does `asyncio.TaskGroup` improve over `asyncio.gather`?*

`TaskGroup` enforces **structured concurrency**: if any task inside the `async with asyncio.TaskGroup()` block raises an exception, all sibling tasks are automatically cancelled and awaited before exiting the block, preventing leaked background tasks.

```python
import asyncio

async def demo_timeout():
    try:
        async with asyncio.timeout(0.01):
            await asyncio.sleep(1)
    except TimeoutError:
        return "timed out cleanly"

print(asyncio.run(demo_timeout()))   # timed out cleanly
```

<a id="36-concurrency-and-gil"></a>

## 36. Threading, Multiprocessing & the GIL

- **GIL** One thread executes Python bytecode at a time <!-- bad -->
- **I/O-bound** `ThreadPoolExecutor` / `asyncio` <!-- great -->
- **CPU-bound** `ProcessPoolExecutor` / C extensions <!-- great -->
- **3.13+ note** Experimental free-threaded (`--disable-gil`) <!-- ok -->

In standard CPython, the **Global Interpreter Lock (GIL)** is a mutex that allows only **one thread at a time** to execute Python bytecode (protecting CPython's reference-counting memory management). Crucially, CPython **releases the GIL during blocking I/O** (sockets, disk, `time.sleep`) and in many C libraries (`numpy`, `hashlib`, `zlib`). That is why `threading` speeds up I/O-bound workloads dramatically, while CPU-bound pure-Python loops need `multiprocessing` (separate OS processes, each with its own Python interpreter and GIL). *(Python 3.13 introduced an experimental free-threaded build without the GIL, PEP 703, still maturing across the ecosystem.)*

> **Analogy** 🎬
>
> **Picture it — one talking stick (`GIL`) vs separate conference rooms (`multiprocessing`)**
>
> Threads share one conference room (shared memory) and must hold the talking stick (GIL) to run Python code. Whenever someone dials a phone (I/O), they put the stick down so another thread can speak. For heavy number-crunching, open separate conference rooms (`multiprocessing`) so every CPU core talks at once.

> **Interactive animation:** `gil-vs-mp` — rendered by the page script in the HTML version.

### `concurrent.futures`: the clean high-level API

Prefer `ThreadPoolExecutor` and `ProcessPoolExecutor` over manually spawning `threading.Thread` / `multiprocessing.Process` — they share the exact same `submit()` / `map()` / `as_completed()` interface and integrate with `with`.

```python
from concurrent.futures import ThreadPoolExecutor
import threading

# Thread-safe shared counter using a Lock
lock = threading.Lock()
counter = 0

def bump(n):
    global counter
    for _ in range(n):
        with lock:
            counter += 1
    return n

with ThreadPoolExecutor(max_workers=4) as pool:
    results = list(pool.map(bump, [100, 100, 100, 100]))

print(results, counter)   # [100, 100, 100, 100] 400
```

**Choosing a concurrency model:**

1. **`asyncio`:** Thousands of concurrent I/O operations (HTTP APIs, WebSockets, scrapers) with async-native libraries.
2. **`ThreadPoolExecutor`:** Tens to hundreds of blocking I/O tasks using synchronous libraries (`requests`, legacy DB drivers).
3. **`ProcessPoolExecutor`:** Pure-Python CPU-bound work (parsing, image/data crunching, simulations) — remember to guard entry with `if __name__ == "__main__":` and keep inter-process payloads small (they are pickled!).

- **Strength — `concurrent.futures` unifies threads and processes** Switching from threads to processes is often a one-line class swap.
- **Weakness — Race conditions and pickling overhead** Even with the GIL, compound operations like `counter += 1` are **not atomic** (read → add → write can interleave across threads) — always guard shared mutable state with a `threading.Lock` or communicate via `queue.Queue`.

> **Interview**
>
> Never say "the GIL makes Python thread-safe"! The GIL only protects CPython's internal memory structures, **not** your application invariants. Bytecode switching can happen between `LOAD_GLOBAL` and `STORE_GLOBAL` in `counter += 1`, causing lost updates without a `Lock`.

**Interview question**

*Why must `multiprocessing` code on Windows and macOS be placed inside `if __name__ == "__main__":`?*

Windows and macOS use the `spawn` start method, which launches a fresh Python interpreter and **imports** your main module in each worker process. Without the `__name__ == "__main__"` guard, every worker would recursively spawn more workers in a fork bomb (raising `RuntimeError`).

<a id="37-packaging-and-tooling"></a>

## 37. Packaging, Dependency Management & Tooling

- **Config** `pyproject.toml` (PEP 621 standard) <!-- great -->
- **Fast tool** `uv` (env + deps + lockfile) <!-- great -->
- **Lint/format** `ruff` (replaces flake8 + black + isort) <!-- great -->
- **Types** `mypy` / `pyright` <!-- great -->

Modern Python has converged on a single project metadata file: **`pyproject.toml`**, replacing the legacy zoo of `setup.py`, `setup.cfg`, `.flake8`, and `pytest.ini`. Today's standard toolchain pairs `pyproject.toml` with **`uv`** (or `poetry`/`pip`) for fast, lockfile-pinned environments, **`ruff`** for millisecond linting and formatting, and **`mypy`/`pyright`** for static type checking.

> **Analogy** 🎬
>
> **Picture it — a ship's manifest (`pyproject.toml`) and automated customs scanner (`ruff` + `mypy`)**
>
> Instead of five scattered clipboards, one `pyproject.toml` declares your project's dependencies, Python version, linter rules, and CLI entry points — and `ruff` + `mypy` inspect every commit in milliseconds before it sails.

### A clean modern `pyproject.toml`

```toml
[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"

[project]
name = "order-service"
version = "0.1.0"
requires-python = ">=3.11"
dependencies = ["httpx>=0.27", "pydantic>=2.7"]

[project.optional-dependencies]
dev = ["pytest>=8.0", "ruff>=0.6", "mypy>=1.11"]

[tool.ruff]
line-length = 100
target-version = "py311"

[tool.pytest.ini_options]
testpaths = ["tests"]
```

```bash
# Modern workflow with pip (or uv)
python3 -m venv .venv && source .venv/bin/activate
pip install -e ".[dev]"   # editable install so src/ edits take effect immediately
ruff check --fix .        # lint + auto-fix imports and style
ruff format .             # deterministic code formatting
mypy src/                 # static type check
pytest                    # run test suite
```

### Avoiding circular imports

When `a.py` imports `b.py` and `b.py` imports `a.py`, Python raises `ImportError: cannot import name ... from partially initialized module`. Fix it structurally:

1. Extract shared types/models into a leaf module (`models.py`) that neither depends on the other.
2. For type-only references, guard imports with `if TYPE_CHECKING:` (runs only for `mypy`/`pyright`, skipped at runtime).

- **Strength — `src/` layout + editable install prevents accidental local-import bugs** Putting package code in `src/mypkg/` ensures tests always test the *installed* package rather than accidentally importing from the working directory.
- **Weakness — Unpinned dependencies break builds silently** Always commit a lockfile (`uv.lock`, `poetry.lock`, or `pip-compile` output) for applications (leave library ranges looser in `pyproject.toml`).

> **Interview**
>
> Know the difference between **application** vs **library** dependency pinning: libraries specify flexible lower bounds (`httpx>=0.27,<1.0`) so they stay compatible with consumers, while deployable applications pin exact hashes/versions in a lockfile for reproducible builds.

**Interview question**

*What does `pip install -e .` (editable install) do?*

Instead of copying your package files into `.venv/lib/python.../site-packages/`, an editable install links directly to your working `src/` directory. Edits you save to `.py` files take effect immediately when running tests or scripts without re-installing.

<a id="38-testing-and-debugging"></a>

## 38. Testing & Debugging

- **Runner** `pytest` (plain `assert` statements) <!-- great -->
- **Setup** `@pytest.fixture` (setup + teardown) <!-- great -->
- **Matrix** `@pytest.mark.parametrize` <!-- great -->
- **Debug** `breakpoint()` + `cProfile` / `timeit` <!-- great -->

`pytest` is the de facto testing framework in Python. Unlike `unittest`'s verbose `self.assertEqual(...)` classes, `pytest` uses plain Python `assert` statements and rewrites them on failure to display rich diffs. **Fixtures** inject reusable setup/teardown resources by parameter name, **`@pytest.mark.parametrize`** runs one test across dozens of edge cases cleanly, and **`unittest.mock`** isolates external APIs and clocks.

> **Analogy** 🎬
>
> **Picture it — a crash-test lab with resettable stages (`fixture`)**
>
> Each test declares the stage props it needs (a temporary database, a fake clock) as function arguments. `pytest` builds each prop before the test, runs the test, and tears down every prop cleanly afterward via `yield`.

> **Interactive animation:** `pytest-fixture` — rendered by the page script in the HTML version.

### Testing with `unittest` / `pytest` patterns & `unittest.mock`

```python
from unittest.mock import Mock, patch
import timeit

def fetch_price(client, sku):
    data = client.get_json(f"/prices/{sku}")
    return round(data["price"] * 1.1, 2)

# Dependency injection + Mock (zero network calls)
fake_client = Mock()
fake_client.get_json.return_value = {"price": 20.0}

print(fetch_price(fake_client, "BOOK-1"))          # 22.0
fake_client.get_json.assert_called_once_with("/prices/BOOK-1")
print("Call verified:", fake_client.get_json.call_count)   # Call verified: 1

# Micro-benchmarking with timeit
t_comp = timeit.timeit("[x * 2 for x in range(100)]", number=1000)
print("Benchmark ran:", t_comp > 0)                # Benchmark ran: True
```

```python
# Idiomatic pytest file (tests/test_pricing.py)
import pytest

@pytest.fixture
def sample_cart():
    cart = ["book", "pen"]
    yield cart          # test runs here
    cart.clear()        # teardown runs even if test fails

@pytest.mark.parametrize("price,rate,expected", [
    (100, 0.10, 90.0),
    (50, 0.0, 50.0),
    (0, 0.25, 0.0),
])
def test_discount(price, rate, expected):
    assert round(price * (1 - rate), 2) == expected

def test_invalid_raises():
    with pytest.raises(ValueError, match="negative"):
        raise ValueError("amount cannot be negative")
```

### Debugging & profiling essentials

1. **`breakpoint()` (Python 3.7+):** Drops straight into `pdb` (`n` next line, `s` step in, `c` continue, `p expr` print, `l` list source, `q` quit).
2. **`python3 -m cProfile -s cumtime app.py`:** Shows which functions actually consume wall/CPU time before you optimize anything.
3. **Mock where it is *looked up*, not where it is *defined*:** If `app.py` does `from requests import get`, patch `"app.get"`, not `"requests.get"`.

- **Strength — Parametrized tests catch edge cases without copy-paste** Testing `0`, negative numbers, empty lists, and Unicode takes 4 tuple rows instead of 4 test functions.
- **Weakness — Over-mocking couples tests to implementation details** Prefer dependency injection and thin fakes over mocking 6 private methods.

> **Interview**
>
> The #1 `unittest.mock.patch` gotcha interviewers ask: "Why didn't `patch('module_a.func')` intercept the call in `module_b`?" Because `module_b` already executed `from module_a import func`, binding its own reference! Always patch the name **where it is used** (`patch('module_b.func')`).

**Interview question**

*How do you test that a function raises a specific exception with a specific message in `pytest`?*

Use `with pytest.raises(ValueError, match="expected substring"):` — if no exception is raised (or the message doesn't match), the test fails immediately.

<a id="39-pythonic-idioms"></a>

## 39. Pythonic Idioms, Pitfalls & Performance

- **Zen** `import this` (clarity > cleverness) <!-- great -->
- **Big-O** `set`/`dict` `O(1)` vs `list` `O(n)` <!-- great -->
- **Strings** `"".join()` over `+=` in loops <!-- great -->
- **Rule** Profile first, optimize second <!-- great -->

Writing *Pythonic* code means leaning into the language's idioms so your intent is obvious at a glance and your algorithms avoid accidental `O(n²)` traps. Below are the highest-leverage idioms and the classic pitfalls that trip up even experienced engineers moving from other languages.

### High-leverage idioms vs classic traps

```python
# 1. Membership test: O(1) set vs O(n) list
allowed = {"admin", "editor", "author"}
print("editor" in allowed)   # True

# 2. Dict counting / grouping: Counter or dict.get
counts = {}
for ch in "abracadabra":
    counts[ch] = counts.get(ch, 0) + 1
print(counts["a"], counts["b"])   # 5 2

# 3. Any / all with lazy generator expressions (short-circuits!)
nums = [2, 4, 6, 9, 10]
print(any(n % 2 != 0 for n in nums))   # True
print(all(n > 0 for n in nums))        # True

# 4. EAFP instead of LBYL
cfg = {"timeout": "30"}
try:
    timeout = int(cfg["timeout"])
except (KeyError, ValueError):
    timeout = 10
print(timeout)   # 30
```

**Big-O cheat sheet of built-in operations:**

1. **`list`:** `a[i]` `O(1)` · `append`/`pop()` `O(1)` amortized · `insert(0)`/`pop(0)` `O(n)` · `x in a` `O(n)` · `sort()` `O(n log n)` (Timsort).
2. **`dict` / `set`:** `d[k]` / `k in s` / add / delete `O(1)` average (`O(n)` worst-case hash collision).
3. **`collections.deque`:** `append`/`appendleft`/`pop`/`popleft` `O(1)` · middle index `d[i]` `O(n)`.
4. **`heapq`:** `heappush`/`heappop` `O(log n)` · `heapify` `O(n)` · peek min `h[0]` `O(1)`.

- **Strength — Timsort & C-level built-ins** Built-ins (`sum`, `min`, `max`, `sorted`, `any`, `all`, `"".join`) execute their loops in C and are dramatically faster than equivalent Python `for` loops.
- **Weakness — Premature micro-optimization** Replacing readable Python with obscure bit tricks saves nanoseconds while hiding bugs; always run `cProfile` first and fix the `O(n²)` algorithm or N+1 query before micro-tuning.

> **Interview**
>
> Be ready to name the top 5 Python pitfalls from memory: (1) mutable default arguments (`def f(x=[])`), (2) late-binding closures in loops, (3) `[[0]*3]*3` shared-row aliasing, (4) mutating a list/dict while iterating, and (5) using `is` instead of `==` for values.

**Interview question**

*What sorting algorithm does Python's `sorted()` / `list.sort()` use, and is it stable?*

Python uses **Timsort** — a hybrid of Merge Sort and Insertion Sort invented by Tim Peters. It runs in `O(n log n)` worst-case, `O(n)` on already-sorted or nearly-sorted data, and is **guaranteed stable** (equal keys preserve their original relative order, which lets you sort by secondary key first and primary key second).

```python
items = [("b", 2), ("a", 2), ("c", 1)]
# Stable sort: ties on item[1] preserve ("b", 2) before ("a", 2)
print(sorted(items, key=lambda x: x[1]))   # [('c', 1), ('b', 2), ('a', 2)]
```

<a id="40-cheat-sheet"></a>

## 40. Python Cheat Sheet

- **Scope** `Topics 1–39 in one screen` <!-- great -->

### Core Syntax & Collections

1. **Types & Checks:** `int`, `float`, `bool`, `str`, `None`, `bytes` (immutable) · `list`, `dict`, `set`, `bytearray` (mutable) · `isinstance(x, (int, float))` · `x is None`.
2. **Strings:** `s[start:stop:step]`, `s[::-1]`, `s.strip()`, `s.split(",")`, `",".join(parts)`, `f"{val:,.2f}"`, `f"{var=}"`, `s.encode("utf-8")` / `b.decode("utf-8")`.
3. **Lists & Tuples:** `a.append(x)`, `a.extend(it)`, `a.pop()`, `sorted(a, key=..., reverse=True)`, `x, *mid, y = seq`, single tuple `(42,)`.
4. **Dicts & Sets:** `d.get(k, default)`, `d.setdefault(k, [])`, `d1 | d2`, `for k, v in d.items():`, empty set `set()`, ops `a | b`, `a & b`, `a - b`, `a ^ b`.
5. **Comprehensions:** `[f(x) for x in xs if ok(x)]` · `{k: v for k, v in pairs}` · `{x for x in xs}` · lazy generator `(f(x) for x in xs)`.

### Functions, OOP & Protocols

1. **Signatures:** `def f(pos_only, /, std, *args, kw_only=1, **kwargs):` · never `items=[]`, always `items=None`.
2. **Scope:** LEGB (`Local → Enclosing → Global → Built-in`) · `nonlocal` rebinds enclosing · capture loop vars via `lambda i=i: i`.
3. **OOP & Dataclasses:** `@dataclass(frozen=True, slots=True)` · `field(default_factory=list)` · `@property` · `@classmethod` (alt constructor) · `super()` walks `Cls.__mro__`.
4. **Dunders:** `__repr__`, `__str__`, `__eq__` + `__hash__`, `__lt__` + `@total_ordering`, `__len__`, `__getitem__`, `__iter__`/`__next__`, `__enter__`/`__exit__`, `__call__`.
5. **Decorators & Contexts:** `@functools.wraps(fn)` · `@lru_cache` / `@cached_property` · `@contextlib.contextmanager` with `try: yield finally: ...`.

### Stdlib, Concurrency & CLI

1. **Stdlib:** `pathlib.Path`, `collections` (`Counter`, `defaultdict`, `deque`), `itertools` (`islice`, `chain`, `groupby`), `re.compile(r"...")`, `datetime.now(timezone.utc)`, `ZoneInfo`, `logging.getLogger(__name__)`.
2. **Concurrency:** `asyncio.run(main())`, `asyncio.TaskGroup`, `await asyncio.to_thread(sync_fn)` · `ThreadPoolExecutor` (I/O) · `ProcessPoolExecutor` (CPU).
3. **CLI:** `python3 -m venv .venv` · `pip install -e ".[dev]"` · `ruff check --fix . && ruff format .` · `mypy src/` · `pytest -q` · `python3 -m cProfile -s cumtime app.py`.

<a id="41-decision-playbook"></a>

## 41. Pattern-Recognition & Decision Playbook

- **Use** `When you see X → reach for Y` <!-- great -->

1. **Need fast membership checks (`if x in ...`) or deduplication:** Reach for `set` (`O(1)`), not `list` (`O(n)`).
2. **Need a FIFO queue or bounded sliding window:** Reach for `collections.deque(maxlen=k)` (`O(1)` `popleft`), never `list.pop(0)` (`O(n)`).
3. **Need to group or count items:** Reach for `collections.Counter` (counting / top-k) or `collections.defaultdict(list)` (grouping).
4. **Processing a multi-gigabyte file or infinite stream:** Reach for generators (`yield` / generator expressions) + `itertools.islice` (`O(1)` memory).
5. **Need a simple data-holding class:** Reach for `@dataclass(slots=True)` (or `frozen=True` if immutable/hashable), not hand-written `__init__`/`__repr__`/`__eq__`.
6. **Need a fixed set of named constants:** Reach for `Enum` / `StrEnum`, not magic strings or bare globals.
7. **Need cross-cutting behavior (caching, retries, timing, auth):** Reach for a decorator with `@functools.wraps(fn)` (or `@lru_cache` / `@cached_property`).
8. **Need guaranteed cleanup or rollback (files, locks, DB transactions):** Reach for a context manager (`with`, `@contextmanager` with `try/finally`, or `ExitStack`).
9. **Need to validate/reuse attribute logic across many fields:** Reach for `@property` (one field) or a Descriptor with `__set_name__` (reused across fields).
10. **Need static duck typing across unrelated classes:** Reach for `typing.Protocol`, not an `ABC` base class.
11. **Workload is waiting on 1,000+ network calls:** Reach for `asyncio` (`httpx.AsyncClient` + `TaskGroup` + `Semaphore`).
12. **Workload is waiting on 20–100 sync I/O calls:** Reach for `concurrent.futures.ThreadPoolExecutor`.
13. **Workload is pure-Python CPU crunching:** Reach for `concurrent.futures.ProcessPoolExecutor` (or NumPy / Rust / C extensions).
14. **Need timestamps across users/servers:** Reach for `datetime.now(timezone.utc)` + `zoneinfo.ZoneInfo` at the display edge, and `time.perf_counter()` for elapsed durations.
15. **Need to serialize data across untrusted boundaries:** Reach for `json` (never `pickle`).

<a id="42-where-to-go-next"></a>

## 42. Where to Go Next

1. [Programming Languages Catalog](../programming-languages.html) — Browse Python My Course, JavaScript courses, and related language deep dives on TechToday.
2. [Official Python Documentation](https://docs.python.org/3/) — Authoritative reference for the Language Reference, Data Model (`3.3`), and Standard Library.
3. [Python Enhancement Proposals (PEPs)](https://peps.python.org/) — Read the design rationale behind PEP 8 (Style), PEP 484 (Type Hints), PEP 634 (Pattern Matching), and PEP 703 (Free-Threaded CPython).
4. [CPython Developer's Guide](https://devguide.python.org/) — Dive into CPython's C internals, bytecode compiler, memory allocator, and contribution workflow.
