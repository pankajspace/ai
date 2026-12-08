<!--
Source: javascript-course.html
Title: JavaScript Course | TechToday
Description: A complete JavaScript course from everyday fundamentals (types, scope, arrays, functions, async/await, modules, DOM) to engine internals, closures, prototypes, Proxy & Reflect, the event loop, Web Workers, Node.js, and testing.
Stylesheets: javascript-study.css, ../../../site-header.css
Scripts: javascript-study.js
-->

<a id="javascript-course"></a>

# JavaScript

This course runs from everyday JavaScript fundamentals to engine internals and production engineering on one page. Start with **Basic** (Topics 1–16) to become productive in browsers and Node.js, then continue into **Advanced** (Topics 17–46) once the everyday syntax feels natural. Press **Play** on the interactive animations to watch each mechanism step through in real time.

<a id="table-of-contents"></a>

## Table of Contents

**Basic**

1. [What JavaScript Is — Engines, Runtimes & How It Runs](#1-what-javascript-is)
2. [Values, Primitive Types & `typeof`](#2-values-and-types)
3. [Variables, Scope & the Temporal Dead Zone](#3-variables-and-scope)
4. [Operators, Truthiness & the Two Equalities](#4-operators-and-equality)
5. [Strings, Numbers & Template Literals](#5-strings-and-numbers)
6. [Control Flow & Loops](#6-control-flow-and-loops)
7. [Objects & References](#7-objects-and-references)
8. [Arrays & the Essential Array Methods](#8-arrays-and-methods)
9. [Functions, Parameters & Arrow Functions](#9-functions-and-arrows)
10. [Destructuring, Rest & Spread](#10-destructuring-rest-spread)
11. [Errors & Exception Handling](#11-errors-and-exceptions)
12. [Promises & `async` / `await` Basics](#12-promises-and-async-basics)
13. [Modules (`import` / `export`)](#13-modules-basics)
14. [The Browser — DOM & Events Basics](#14-dom-and-events-basics)
15. [Fetching Data with `fetch` & JSON](#15-fetch-and-json)
16. [Basic Recap](#16-basic-recap)

**Advanced**

17. [Syntax, Statements, Expressions & ASI](#17-syntax-and-asi)
18. [Execution Contexts & the Call Stack](#18-execution-contexts-and-call-stack)
19. [Scope Chain & Closures In Depth](#19-scope-chain-and-closures)
20. [`this` — The Four Binding Rules](#20-this-binding)
21. [Objects & Property Descriptors](#21-property-descriptors)
22. [Prototypes & the Prototype Chain](#22-prototypes-and-chain)
23. [Classes, Inheritance & Private Fields](#23-classes-and-private-fields)
24. [Copying, Immutability & Equality Deep Dive](#24-copying-and-immutability)
25. [`Proxy` & `Reflect`](#25-proxy-and-reflect)
26. [`Map`, `Set`, `WeakMap` & `WeakSet`](#26-map-set-weak-collections)
27. [Symbols & Well-Known Symbols](#27-symbols)
28. [Iterators & Generators](#28-iterators-and-generators)
29. [Numbers, Floating Point, `BigInt` & TypedArrays](#29-numbers-bigint-typedarrays)
30. [Regular Expressions](#30-regular-expressions)
31. [Dates, JSON & `Intl`](#31-dates-json-intl)
32. [The Event Loop — Tasks, Microtasks & Rendering](#32-event-loop)
33. [Callbacks & Inversion of Control](#33-callbacks-and-ioc)
34. [Promises In Depth](#34-promises-in-depth)
35. [`async` / `await` Internals & Pitfalls](#35-async-await-internals)
36. [Concurrency Patterns, Async Iteration & Cancellation](#36-concurrency-and-cancellation)
37. [Web Workers & Off-Thread Parallelism](#37-web-workers)
38. [Modules In Depth — ESM vs CommonJS](#38-modules-in-depth)
39. [Memory, Garbage Collection & Leaks](#39-memory-and-gc)
40. [DOM Performance, Events & Fetch In Depth](#40-dom-and-fetch-in-depth)
41. [Node.js Essentials](#41-nodejs-essentials)
42. [Tooling, Testing & Debugging](#42-tooling-testing-debugging)
43. [Performance Patterns & Pitfalls](#43-performance-patterns)
44. [JavaScript Cheat Sheet](#44-cheat-sheet)
45. [Pattern-Recognition & Decision Playbook](#45-decision-playbook)
46. [Where to Go Next](#46-where-to-go-next)

---

<a id="basic"></a>

## Basic

The everyday fundamentals you touch every week — types, scope, functions, arrays, async/await, modules, and the browser. If you stop after Topic 16, you can read, write, and ship clean modern JavaScript.

<a id="unit-1"></a>

## Unit 1 — Language Core

How JavaScript executes, how values and variables behave, and how to control program flow without falling into classic traps.

<a id="1-what-javascript-is"></a>

## 1. What JavaScript Is — Engines, Runtimes & How It Runs

- **Execution model** `Single-threaded + event loop` <!-- great -->
- **Typing** `Dynamic & weakly typed` <!-- ok -->
- **Specification** `ECMAScript (ES2024/ES2025)` <!-- good -->
- **Global object** `globalThis` <!-- great -->

JavaScript is a high-level, garbage-collected, dynamically typed language defined by the **ECMAScript** specification. A crucial mental distinction makes the rest of the language immediately legible: the **engine** (such as V8 in Chrome/Node.js, SpiderMonkey in Firefox, or JavaScriptCore in Safari) only executes pure ECMAScript — variables, functions, objects, Promises, and garbage collection. Everything that touches the outside world (`fetch`, `setTimeout`, the DOM, `fs`, sockets) is provided by the **runtime** (the browser, Node.js, Deno, or Bun) wrapping that engine.

> **Analogy** 🎬
>
> **Picture it — a car engine on a test stand vs inside a car**
>
> V8 is the engine on a test stand: it burns fuel (your JS code) and spins a shaft (executes computations), but it has no steering wheel, headlights, or GPS. The browser and Node.js are two different cars built around the same engine — one gives you a windshield and pedals (the DOM and `fetch`), the other gives you a cargo bed and towing hitch (the filesystem and HTTP servers).

```text
+------------------------------------------------------------+
|                  Runtime (Browser or Node)                 |
|  Web APIs / Node APIs: fetch, setTimeout, DOM, fs, crypto  |
|  Event Loop + Task & Microtask Queues                      |
|  +------------------------------------------------------+  |
|  |           JavaScript Engine (e.g. V8)                |  |
|  |   Parser -> Ignition Bytecode -> TurboFan JIT        |  |
|  |   Call Stack  +  Heap (Objects & Garbage Collector)  |  |
|  +------------------------------------------------------+  |
+------------------------------------------------------------+
```

*An engine executes ECMAScript; the runtime supplies I/O APIs and the event loop.*

```javascript
// globalThis works identically in browsers, Node.js, Deno, and Web Workers
console.log(typeof globalThis);   // object
// setTimeout comes from the runtime, not the ECMAScript spec itself
console.log(typeof setTimeout);   // function
```

```bash
# Run any JavaScript file directly with Node.js
node app.js
```

- **Strength — Runs everywhere with zero install** Every browser ships a JIT-compiled JS engine, and Node.js/Bun/Deno run the same language on servers and CLIs.
- **Strength — Non-blocking I/O by default** Async APIs keep one thread serving thousands of concurrent network requests or 60 fps UI frames.
- **Weakness — Single main thread** Heavy synchronous CPU loops freeze both browser rendering and Node.js request handling unless offloaded to Workers.
- **Weakness — Runtime differences** `document` and `window` exist in browsers, `process` and `node:fs` exist in Node.js — always know which runtime owns an API.

> **Warning**
>
> Classic `<script>` tags run in sloppy mode where assigning to an undeclared variable silently creates a global property. Always use ES modules (`<script type="module">` or `"type": "module"` in `package.json`), which enable `"use strict"` automatically.

**Interview question**

*What is the difference between ECMAScript, V8, and Node.js?*

ECMAScript is the written language specification maintained by TC39. V8 is a C++ engine that implements ECMAScript (parsing, bytecode interpretation, JIT compilation, and garbage collection). Node.js is a server-side runtime that embeds V8 alongside `libuv` (an event loop and OS thread pool) and APIs like `fs`, `http`, and `process` that do not exist in ECMAScript itself.

<a id="2-values-and-types"></a>

## 2. Values, Primitive Types & `typeof`

- **Primitives** `7 immutable types` <!-- great -->
- **Objects** `Mutable by reference` <!-- ok -->
- **Historic bug** `typeof null === "object"` <!-- bad -->
- **Array check** `Array.isArray(x)` <!-- great -->

In JavaScript, **values have types, variables do not**. A variable can hold a number now and a string later. Every value falls into one of two worlds: the **7 primitives** (`string`, `number`, `bigint`, `boolean`, `undefined`, `symbol`, `null`), which are immutable and copied by value, and **objects** (plain objects, arrays, functions, dates, maps, sets, regexes), which are mutable and passed by reference.

> **Analogy** 🎬
>
> **Picture it — photocopies vs shared Google Docs**
>
> Primitives are like handing someone a printed sheet of paper: if they scribble on their copy, yours stays untouched. Objects are like sharing a Google Doc link: if they edit the document through their link, you see the change through yours.

```javascript
// The 6 primitives where typeof tells the truth
console.log(
  typeof "hi",         // string
  typeof 42,           // number
  typeof 42n,          // bigint
  typeof true,         // boolean
  typeof undefined,    // undefined
  typeof Symbol("id")  // symbol
);
// string number bigint boolean undefined symbol

// Historic 1995 bug: null reports "object"
console.log(typeof null);                  // object

// Objects, arrays, and functions
console.log(typeof {}, typeof [], typeof (() => {}));
// object object function

// Always use Array.isArray() to test for arrays
console.log(Array.isArray([1, 2]), Array.isArray({}));
// true false
```

- **Strength — Simple mental model** Only 7 primitive types exist; everything else is an object.
- **Weakness — `typeof` has two sharp edges** `typeof null` returns `"object"`, and `typeof []` also returns `"object"`. Check `val === null` and `Array.isArray(val)` instead.

> **Warning**
>
> `undefined` means "not yet assigned" (the engine's default for missing arguments, uninitialized variables, and missing object properties). `null` means "intentionally empty" (a value you explicitly set). Never assign `undefined` manually when you mean "no value" — use `null`.

**Interview question**

*How do you reliably check if a value `x` is a plain non-null object (not `null` and not an array)?*

Because `typeof null === "object"` and `typeof [] === "object"`, you must rule out both `null` and arrays explicitly.

```javascript
function isPlainObject(x) {
  return typeof x === "object" && x !== null && !Array.isArray(x);
}

console.log(isPlainObject({ a: 1 }));  // true
console.log(isPlainObject(null));      // false
console.log(isPlainObject([1, 2]));    // false
console.log(isPlainObject("hi"));      // false
```

<a id="3-variables-and-scope"></a>

## 3. Variables, Scope & the Temporal Dead Zone

- **Default choice** `const` <!-- great -->
- **Reassignable** `let` (block-scoped) <!-- good -->
- **Legacy** `var` (function-scoped, avoid) <!-- bad -->
- **TDZ error** `ReferenceError` <!-- ok -->

Modern JavaScript gives you `const` and `let`, both **block-scoped** — they live only inside the nearest `{ ... }` block (`if`, `for`, function, or bare block). The legacy `var` keyword ignores block boundaries and scopes to the entire enclosing function (or global scope), which caused decades of loop bugs. Every declaration is registered when its scope starts (hoisting), but `let` and `const` stay uninitialized in the **Temporal Dead Zone (TDZ)** until execution reaches their declaration line.

> **Analogy** 🎬
>
> **Picture it — a reserved restaurant table**
>
> With `var`, the host seats you immediately at an empty plate (`undefined`) before the kitchen opens. With `let`/`const`, the table has a "Reserved" sign on it from the moment you enter the room (hoisted), but sitting down before your reservation time gets you kicked out with a `ReferenceError` (TDZ).

> **Interactive animation:** `hoisting` — rendered by the page script in the HTML version.

```javascript
const taxRate = 0.08;
let total = 100;
total += total * taxRate;
console.log(total);        // 108

// const freezes the binding (reassignment), NOT the object's contents
const user = { name: "Ada" };
user.name = "Grace";
console.log(user.name);    // Grace

// Reassigning a const binding throws:
// user = {};              // TypeError: Assignment to constant variable.
```

- **Strength — `const` by default reduces mental load** Readers immediately know the variable name will never be pointed at a different value.
- **Weakness — `const` does not mean immutable** Mutating properties of a `const` object or pushing into a `const` array is completely legal. Use `Object.freeze()` or immutable updates when you need value immutability.

> **Warning**
>
> Reading a `let` or `const` variable before its declaration line throws `ReferenceError: Cannot access '...' before initialization` — even if an outer scope has a variable with the same name, because the inner binding shadows the outer one for the entire block.

**Interview question**

*Why does `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0)` print `3, 3, 3`, whereas changing `var` to `let` prints `0, 1, 2`?*

Because `var` creates a single function-scoped binding `i` shared by all three callbacks; by the time the timers fire, the loop has finished and `i` is `3`. With `let`, JavaScript creates a fresh block-scoped binding `i` on every iteration, so each callback closes over its own iteration's value (`0`, `1`, `2`).

```javascript
// Using let creates a new binding per iteration
const fns = [];
for (let i = 0; i < 3; i++) {
  fns.push(() => i);
}
console.log(fns.map((fn) => fn()));   // [ 0, 1, 2 ]
```

<a id="4-operators-and-equality"></a>

## 4. Operators, Truthiness & the Two Equalities

- **Strict equality** `===` (no coercion) <!-- great -->
- **Loose equality** `==` (coerces types) <!-- bad -->
- **Nullish coalescing** `??` (only `null`/`undefined`) <!-- great -->
- **Optional chaining** `?.` (safe property access) <!-- great -->

JavaScript has two equality operators: **strict equality (`===`)** compares type and value directly with zero surprises, while **loose equality (`==`)** runs a complex type-coercion algorithm before comparing. In conditions (`if`, `&&`, `||`), every value is evaluated as truthy or falsy — only **8 values are falsy**: `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, and `NaN`. Everything else (including `[]`, `{}`, and `"0"`) is truthy.

> **Analogy** 🎬
>
> **Picture it — a strict customs officer vs a helpful translator**
>
> `===` is a strict customs officer: if your passport says `"5"` (string) and the list says `5` (number), you don't match. `==` is an over-eager translator who tries to convert both sides until they look alike — which is how `"" == 0` and `[] == ![]` end up `true`.

> **Interactive animation:** `coercion` — rendered by the page script in the HTML version.

```javascript
// Strict vs loose equality
console.log(5 === "5", 5 == "5");                 // false true
console.log(null == undefined, null === undefined); // true false

// || falls back on ANY falsy value (including 0 and ""); ?? only on null/undefined
console.log(0 || "fallback", 0 ?? "fallback");    // fallback 0
console.log("" ?? "fallback", undefined ?? "fallback");
//  fallback

// Optional chaining short-circuits to undefined instead of throwing TypeError
const cfg = { retry: { count: 0 } };
console.log(cfg.retry?.count, cfg.timeout?.ms);   // 0 undefined
```

- **Strength — `??` and `?.` eliminate defensive boilerplate** You can safely read deep nested properties and apply defaults without clobbering `0`, `false`, or `""`.
- **Weakness — `||` silently breaks on `0` and `""`** Using `count || 10` when `count` is legitimately `0` overwrites it with `10`. Always reach for `??` for defaults.

> **Warning**
>
> `NaN === NaN` is `false` — `NaN` is the only value in JavaScript not equal to itself. Always test for it with `Number.isNaN(x)` (not the global `isNaN(x)`, which coerces `"hello"` to `NaN` and returns `true`).

**Interview question**

*When is `x == null` actually idiomatic in JavaScript, and why?*

In the ECMAScript spec, `null` and `undefined` are loosely equal to each other and to *nothing else*. So `x == null` is a concise, safe check for "is `x` either `null` or `undefined`?" — equivalent to `x === null || x === undefined`. For every other comparison, use `===`.

```javascript
const checkNullish = (x) => x == null;
console.log(checkNullish(null));       // true
console.log(checkNullish(undefined));  // true
console.log(checkNullish(0));          // false
console.log(checkNullish(""));         // false
```

<a id="5-strings-and-numbers"></a>

## 5. Strings, Numbers & Template Literals

- **Strings** `Immutable UTF-16` <!-- great -->
- **Numbers** `IEEE 754 64-bit float` <!-- ok -->
- **Safe integer max** `2^53 - 1` (`Number.MAX_SAFE_INTEGER`) <!-- good -->
- **Arbitrary integers** `BigInt` (`42n`) <!-- great -->

Strings in JavaScript are immutable sequences of UTF-16 code units, and **template literals** (backticks `` `...` ``) support multi-line text and `${expression}` interpolation cleanly. JavaScript has a single `number` type for both integers and decimals (64-bit IEEE 754 floating point), plus `BigInt` (`123n`) when you need exact integers larger than `9,007,199,254,740,991` (such as 64-bit database IDs or cryptography).

> **Analogy** 🎬
>
> **Picture it — a fixed-width calculator display**
>
> Just as `1 / 3` becomes `0.3333333` in base-10, `0.1` and `0.2` are repeating fractions in base-2. A 64-bit float rounds them to the nearest binary slot, so `0.1 + 0.2` lands on `0.30000000000000004` — not a JavaScript quirk, just binary arithmetic shared by Python, Java, C, and Go.

```javascript
// Template literals & everyday string methods
const item = "Coffee";
const price = 4.5;
console.log(`${item}: $${price.toFixed(2)}`);          // Coffee: $4.50
console.log("  Hello, World!  ".trim().toLowerCase()); // hello, world!
console.log("a,b,c".split(",").join(" | "));           // a | b | c

// Floating-point precision & BigInt
console.log(0.1 + 0.2);                                // 0.30000000000000004
console.log(Math.round((0.1 + 0.2) * 100) / 100);      // 0.3
console.log(9007199254740991n + 2n);                   // 9007199254740993n
```

- **Strength — Rich, non-mutating string API** Methods like `.trim()`, `.slice()`, `.includes()`, `.startsWith()`, `.replaceAll()`, and `.split()` never modify the original string.
- **Weakness — Money in floats loses pennies** Storing `$19.99` as a float leads to rounding drift. Store money as integer cents (`1999`) and format only when displaying.

> **Warning**
>
> Never mix `BigInt` and `number` in the same arithmetic expression (`1n + 1` throws `TypeError: Cannot mix BigInt and other types`). Explicitly convert with `Number(x)` or `BigInt(x)`.

**Interview question**

*Why should you pass radix `10` to `parseInt(str, 10)`, or prefer `Number(str)`?*

`parseInt("42px", 10)` parses leading digits and silently ignores trailing garbage (`"px"`), whereas `Number("42px")` returns `NaN` — making `Number()` safer for validating user input. Passing radix `10` to `parseInt` also avoids hex parsing surprises on strings starting with `"0x"`.

```javascript
console.log(parseInt("42px", 10));  // 42
console.log(Number("42px"));        // NaN
console.log(Number("  42  "));      // 42
```

<a id="6-control-flow-and-loops"></a>

## 6. Control Flow & Loops

- **Iterate values** `for...of` (arrays, strings, Maps, Sets) <!-- great -->
- **Iterate keys** `Object.entries(obj)` + `for...of` <!-- great -->
- **Avoid on arrays** `for...in` (iterates string keys + inherited) <!-- bad -->
- **Switch matching** Strict `===` <!-- good -->

Control flow in JavaScript uses familiar C-style `if`/`else`, `switch`, `while`, and `for` statements, plus modern **`for...of`** for iterating over any iterable's values (arrays, strings, `Map`, `Set`). Unlike `forEach`, a `for...of` loop supports `break`, `continue`, and `await`.

> **Analogy** 🎬
>
> **Picture it — reading a playlist vs reading track numbers**
>
> `for...of` hands you each song directly (`"Track A"`, `"Track B"`). `for...in` hands you every label stuck on the album cover — including inherited labels from the prototype — as strings (`"0"`, `"1"`), which is why you should skip `for...in` for arrays.

```javascript
// for...of iterates values and supports break/continue
const scores = [82, 95, 67];
for (const s of scores) {
  if (s >= 90) console.log(s, "A");
}
// 95 A

// Iterate plain objects cleanly with Object.entries()
const obj = { a: 1, b: 2 };
for (const [k, v] of Object.entries(obj)) {
  console.log(`${k}=${v}`);
}
// a=1
// b=2
```

- **Strength — `for...of` works on every iterable** Arrays, strings, `Set`, `Map`, `NodeList`, and generators all share the same loop syntax.
- **Weakness — Missing `break` in `switch` causes fall-through** Execution silently continues into the next `case` unless you end with `break` or `return`.

> **Warning**
>
> Never use `for...in` on an array: it yields string indices (`"0"`, `"1"`), visits inherited enumerable properties, and does not guarantee numeric order in older engines. Use `for...of` or `.entries()` instead.

**Interview question**

*Why can't you exit an `Array.prototype.forEach()` loop early with `break` or `return`?*

`forEach` invokes a separate callback function for every element. `break` is a syntax error inside a callback, and `return` only exits that single callback invocation (acting like `continue`). If you need early exit, use `for...of`, `.some()`, `.every()`, or `.find()`.

```javascript
const firstEven = [1, 3, 4, 6].find((n) => n % 2 === 0);
console.log(firstEven);   // 4
```

<a id="unit-2"></a>

## Unit 2 — Objects, Arrays & Functions

The three building blocks of every JavaScript codebase: reference-based objects, functional array pipelines, and first-class functions.

<a id="7-objects-and-references"></a>

## 7. Objects & References

- **Lookup** `O(1)` average hash/hidden-class <!-- great -->
- **Equality** Compared by reference, not value <!-- ok -->
- **Keys** Strings or Symbols <!-- good -->
- **Iteration** `Object.keys / values / entries` <!-- great -->

An object is an unordered collection of key-value pairs where keys are strings (or Symbols) and values can be anything — including other objects and functions. Variables do not hold objects directly; they hold a **reference** (pointer) to the object in heap memory. Assigning an object to another variable copies the reference, so both variables point to the exact same object.

> **Analogy** 🎬
>
> **Picture it — two house keys to the same apartment**
>
> `const b = a` cuts a duplicate key to the same apartment. If `b` paints the living room wall, `a` walks in and sees the new colour. Comparing `a === b` checks whether both keys open the exact same apartment, not whether two apartments have identical furniture.

```javascript
// Variables hold references to objects in memory
const a = { name: "Ada" };
const b = a;
b.name = "Grace";
console.log(a.name, a === b);          // Grace true

// Two separate objects with identical contents are NOT equal
console.log({ x: 1 } === { x: 1 });    // false

// Property shorthand & computed property names
const role = "admin";
const account = { name: "Ada", role, ["can_" + role]: true };
console.log(Object.keys(account));     // [ 'name', 'role', 'can_admin' ]
```

- **Strength — Zero-ceremony structured data** Object literals `{ key: value }` need no class definition and map naturally to JSON.
- **Weakness — Accidental shared mutation** Passing an object into a function lets that function mutate the caller's object unless you copy it first.

> **Warning**
>
> Use dot notation (`obj.name`) for static identifiers and bracket notation (`obj[dynamicKey]`) when the key is in a variable or contains spaces/hyphens. `obj.key` always looks up the literal property `"key"`, never the variable `key`.

**Interview question**

*What does `{ a: 1 } === { a: 1 }` evaluate to, and how do you compare two objects by value?*

It evaluates to `false` because each `{ a: 1 }` allocates a distinct object in heap memory with a different reference. To compare by value, compare their keys and values recursively (or use a library like `node:util`'s `isDeepStrictEqual` / `lodash.isEqual`).

```javascript
const sameShallow = (o1, o2) => {
  const k1 = Object.keys(o1);
  return k1.length === Object.keys(o2).length && k1.every((k) => o1[k] === o2[k]);
};
console.log(sameShallow({ a: 1 }, { a: 1 }));  // true
console.log(sameShallow({ a: 1 }, { a: 2 }));  // false
```

<a id="8-arrays-and-methods"></a>

## 8. Arrays & the Essential Array Methods

- **Transform** `.map()` (1-to-1, new array) <!-- great -->
- **Filter** `.filter()` (subset, new array) <!-- great -->
- **Collapse** `.reduce()` (single value) <!-- good -->
- **Non-mutating sort** `.toSorted()` (ES2023) <!-- great -->

In modern JavaScript, declarative array methods replace 90% of manual `for` loops. `.map()`, `.filter()`, `.find()`, `.some()`, `.every()`, `.flatMap()`, and `.reduce()` leave the original array untouched and return a new value. ES2023 also added **change-array-by-copy** methods — `.toSorted()`, `.toReversed()`, `.toSpliced()`, and `.with(i, v)` — which give you safe, non-mutating alternatives to `.sort()`, `.reverse()`, and `.splice()`.

> **Analogy** 🎬
>
> **Picture it — a factory conveyor belt**
>
> `.filter()` pulls defective parts off the belt, `.map()` paints every remaining part, and `.reduce()` packs all the finished parts into a single shipping crate. The raw materials bin (your original array) is never altered.

> **Interactive animation:** `array-methods` — rendered by the page script in the HTML version.

```javascript
const nums = [10, 2, 30, 4];

console.log(nums.map((n) => n * 2));                 // [ 20, 4, 60, 8 ]
console.log(nums.filter((n) => n >= 10));            // [ 10, 30 ]
console.log(nums.reduce((sum, n) => sum + n, 0));    // 46

// ES2023 toSorted() returns a sorted copy without mutating nums
console.log(nums.toSorted((x, y) => x - y));         // [ 2, 4, 10, 30 ]
console.log(nums);                                   // [ 10, 2, 30, 4 ]

// ES2024 Object.groupBy() groups array items cleanly
const grouped = Object.groupBy(["apple", "apricot", "banana"], (w) => w[0]);
console.log(grouped);
// [Object: null prototype] { a: [ 'apple', 'apricot' ], b: [ 'banana' ] }
```

- **Strength — Readable data pipelines** Chaining `.filter().map()` expresses *what* you want instead of index-juggling *how* to loop.
- **Weakness — Chaining allocates intermediate arrays** On huge arrays (millions of items) in a hot loop, a single `for...of` or `.reduce()` avoids extra allocations.

> **Warning**
>
> `[10, 2, 30].sort()` converts elements to **strings** and sorts lexicographically (`[10, 2, 30]`), AND mutates the original array in place! Always pass a numeric comparator `(a, b) => a - b` and prefer `.toSorted((a, b) => a - b)`.

**Interview question**

*Why does `[10, 2, 30, 4].sort()` return `[10, 2, 30, 4]` instead of `[2, 4, 10, 30]`?*

Without a comparator function, `Array.prototype.sort` converts each element to a UTF-16 string and sorts alphabetically — `"10"` comes before `"2"` because `"1" < "2"`. Passing `(a, b) => a - b` tells the engine to compare numerically (negative means `a` before `b`).

```javascript
console.log([10, 2, 30, 4].toSorted());                  // [ 10, 2, 30, 4 ]
console.log([10, 2, 30, 4].toSorted((a, b) => a - b));   // [ 2, 4, 10, 30 ]
```

<a id="9-functions-and-arrows"></a>

## 9. Functions, Parameters & Arrow Functions

- **First-class** Functions are values (pass, return, store) <!-- great -->
- **Arrow functions** Concise + lexical `this` <!-- great -->
- **Defaults** Trigger only on `undefined` <!-- good -->
- **Rest params** `(...args)` collects real Array <!-- great -->

Functions in JavaScript are **first-class values**: you can store them in variables, pass them as callbacks, and return them from other functions. You will write two main forms every day: **function declarations** (`function add(a, b) {}`, which are hoisted so you can call them before they appear) and **arrow functions** (`const add = (a, b) => a + b`, which are concise, not hoisted, and inherit `this` from their surrounding scope).

> **Analogy** 🎬
>
> **Picture it — a recipe card you can hand to another chef**
>
> Because functions are values, you don't just run a recipe — you can pass the recipe card itself to `.map(double)` or `setTimeout(notify, 1000)` and let someone else decide when to cook it.

```javascript
// Default parameter triggers when argument is omitted or undefined
const greet = (name = "stranger") => `Hi, ${name}!`;
console.log(greet("Sam"), greet());   // Hi, Sam! Hi, stranger!

// Rest parameter (...xs) gathers remaining arguments into a real Array
const sumAll = (...xs) => xs.reduce((a, b) => a + b, 0);
console.log(sumAll(1, 2, 3, 4));      // 10
```

- **Strength — Arrow functions eliminate `this` bugs in callbacks** Passing an arrow callback into `.map()` or `setTimeout()` preserves the enclosing method's `this` automatically.
- **Weakness — Arrow functions cannot be constructors** Calling `new ArrowFn()` throws a `TypeError`, and arrows have no `arguments` object (use `...args` instead).

> **Warning**
>
> Returning an object literal directly from an arrow function requires parentheses: `() => ({ id: 1 })`. Writing `() => { id: 1 }` is parsed as a function block with a label `id:` and returns `undefined`!

**Interview question**

*What is the difference between a function declaration and a function expression (or arrow function) when called before its line in the file?*

A function declaration (`function f() {}`) is fully hoisted — both its name and its body are available from the top of its scope. A `const` arrow function or function expression is in the Temporal Dead Zone until its assignment executes, so calling it earlier throws a `ReferenceError`.

```javascript
console.log(declared());   // works before its line
function declared() { return "works before its line"; }

// expr();                 // ReferenceError: Cannot access 'expr' before initialization
const expr = () => "only after assignment";
console.log(expr());       // only after assignment
```

<a id="10-destructuring-rest-spread"></a>

## 10. Destructuring, Rest & Spread

- **Object destructuring** Match by property name `{ a, b }` <!-- great -->
- **Array destructuring** Match by position `[first, second]` <!-- great -->
- **Rest (`...`)** Collects remaining items <!-- good -->
- **Spread (`...`)** Expands items (shallow copy) <!-- good -->

Destructuring unpacks values from arrays or properties from objects into distinct variables in a single expression — with renaming and default values built in. The `...` syntax plays two opposite roles depending on where it sits: on the left side (or in parameters) it is **rest** (gathering remaining items together); on the right side (or in calls/literals) it is **spread** (expanding items outward).

> **Analogy** 🎬
>
> **Picture it — unpacking vs repacking a suitcase**
>
> Destructuring is reaching into a suitcase and pulling out just `{ passport, charger }` onto the hotel desk. Spread (`{ ...defaults, ...overrides }`) is dumping two suitcases onto the bed to pack a fresh combined suitcase.

> **Interactive animation:** `destructuring` — rendered by the page script in the HTML version.

```javascript
// Object destructuring with renaming and default value
const { name: userName, role: userRole = "viewer" } = { name: "Lin" };
console.log(userName, userRole);     // Lin viewer

// Array destructuring with rest
const [first, ...rest] = [10, 20, 30, 40];
console.log(first, rest);            // 10 [ 20, 30, 40 ]

// Object spread: later keys overwrite earlier keys (shallow copy)
const merged = { ...{ a: 1, b: 2 }, b: 99, c: 3 };
console.log(merged);                 // { a: 1, b: 99, c: 3 }
```

- **Strength — Self-documenting function options** `function connect({ host = "localhost", port = 5432 } = {})` replaces cryptic positional booleans.
- **Weakness — Spread is always shallow** Nested objects inside `{ ...original }` still share the same inner references. For deep copies, use `structuredClone(original)`.

> **Warning**
>
> Destructuring `null` or `undefined` throws `TypeError: Cannot destructure property ... of 'null'`. Always provide a fallback object (`const { id } = user ?? {}`) or default parameter (`= {}`).

**Interview question**

*How can you swap two variables `a` and `b` without a temporary variable, and how do you omit a property `password` from an object without mutating it?*

Array destructuring swaps variables in one line (`[a, b] = [b, a]`), and object destructuring with rest creates a shallow copy excluding specific keys.

```javascript
let a = 1, b = 2;
[a, b] = [b, a];
console.log(a, b);   // 2 1

const user = { id: 7, name: "Mia", password: "secret" };
const { password, ...safeUser } = user;
console.log(safeUser);   // { id: 7, name: 'Mia' }
```

<a id="11-errors-and-exceptions"></a>

## 11. Errors & Exception Handling

- **Catching** `try { ... } catch (err) { ... } finally { ... }` <!-- great -->
- **Throwing** Always throw `new Error("...")` <!-- great -->
- **Chaining** `new Error("msg", { cause: err })` (ES2022) <!-- great -->
- **Cleanup** `finally` runs whether it succeeds or throws <!-- good -->

When something goes wrong at runtime, JavaScript throws an exception that unwinds the call stack until a `catch` block handles it (or crashes the program). Always throw genuine `Error` instances (or subclasses like `TypeError`, `RangeError`, or your own custom class) so you preserve the `.name`, `.message`, and `.stack` trace. When re-throwing a lower-level error with higher-level context, attach the original error using `{ cause: err }`.

> **Analogy** 🎬
>
> **Picture it — a fire alarm climbing floors**
>
> `throw` pulls the fire alarm on the current floor. Execution stops immediately and jumps up the call stack until a `catch` block answers the alarm. `finally` is the automatic sprinkler shutoff that always runs at the end, whether there was a fire or a false alarm.

```javascript
try {
  JSON.parse("{bad");
} catch (err) {
  console.log(err.name);      // SyntaxError
} finally {
  console.log("cleanup ran"); // cleanup ran
}

// ES2022 Error.cause preserves the original failure chain
const root = new Error("ECONNREFUSED");
const wrapped = new Error("Failed to load profile", { cause: root });
console.log(wrapped.message, "<-", wrapped.cause.message);
// Failed to load profile <- ECONNREFUSED
```

- **Strength — `Error.cause` makes production debugging vastly easier** You can surface a clean domain error to callers while keeping the underlying network or DB error attached.
- **Weakness — `try/catch` only catches synchronous errors (and `await`ed promises)** It will *not* catch an error thrown inside an un-awaited `setTimeout` callback.

> **Warning**
>
> Never swallow errors with an empty `catch {}` block unless you explicitly intend to ignore a specific failure (like probing whether `localStorage` is available). Silent catches turn five-minute bugs into five-hour mysteries.

**Interview question**

*What happens if a `finally` block executes a `return` statement while an error was thrown in `try`?*

A `return` inside `finally` overrides both the normal return value of `try`/`catch` AND silently suppresses any uncaught exception! Never put `return` inside `finally`.

```javascript
function tricky() {
  try {
    throw new Error("boom");
  } finally {
    return "swallowed!";
  }
}
console.log(tricky());   // swallowed!
```

<a id="unit-3"></a>

## Unit 3 — Everyday Async, Modules & the Browser

The practical skills that turn syntax into real applications: awaiting asynchronous work, organizing code into ES modules, manipulating the DOM, and talking to HTTP APIs.

<a id="12-promises-and-async-basics"></a>

## 12. Promises & `async` / `await` Basics

- **States** `pending` → `fulfilled` or `rejected` (once) <!-- great -->
- **Everyday syntax** `async function` + `await` <!-- great -->
- **Parallelism** `await Promise.all([p1, p2])` <!-- great -->
- **Error handling** `try / catch` around `await` <!-- good -->

A **Promise** is an object representing the eventual result of an asynchronous operation (a network request, timer, or file read). It starts `pending` and settles exactly once — either `fulfilled` with a value or `rejected` with an error. `async`/`await` is clean syntax built directly on top of Promises: marking a function `async` makes it always return a Promise, and `await` pauses only that function until the Promise settles — leaving the rest of your app responsive.

> **Analogy** 🎬
>
> **Picture it — a restaurant pager buzzer**
>
> When you order food, the cashier hands you a pager (a Promise). You don't stand frozen at the counter blocking the line; you sit down and chat while the kitchen cooks. When the pager buzzes, it either gives you your food (`fulfilled`) or tells you they ran out of salmon (`rejected`).

> **Interactive animation:** `promise-states` — rendered by the page script in the HTML version.

```javascript
const delay = (ms, val) => new Promise((res) => setTimeout(() => res(val), ms));

async function loadDashboard() {
  // Run independent requests in parallel with Promise.all
  const [a, b] = await Promise.all([delay(10, "users"), delay(10, "posts")]);
  console.log(a, b);   // users posts

  // Handle rejections with ordinary try / catch
  try {
    await Promise.reject(new Error("offline"));
  } catch (err) {
    console.log("caught:", err.message);   // caught: offline
  }
}

loadDashboard();
```

- **Strength — Reads top-to-bottom like synchronous code** `async`/`await` eliminates nested `.then()` pyramids and works seamlessly with `try`/`catch`.
- **Weakness — Accidental waterfalls** Writing two sequential `await` lines for independent requests doubles your latency. Start them together with `Promise.all()`.

> **Warning**
>
> Forgetting `await` before a Promise-returning function means you hold a `Promise { <pending> }` object instead of its resolved value — and any rejection escapes your `try`/`catch` block!

**Interview question**

*Why is `const a = await fetchA(); const b = await fetchB();` slower than `const [a, b] = await Promise.all([fetchA(), fetchB()]);`?*

In the first version, `fetchB()` does not even *start* until `fetchA()` finishes — total time is `time(A) + time(B)`. With `Promise.all()`, both requests launch concurrently, so total time is `max(time(A), time(B))`.

<a id="13-modules-basics"></a>

## 13. Modules (`import` / `export`)

- **Standard format** ES Modules (`import` / `export`) <!-- great -->
- **Strict mode** Automatic in every module <!-- great -->
- **Scope** Module-private (nothing leaks to global) <!-- great -->
- **Node.js opt-in** `"type": "module"` in `package.json` or `.mjs` <!-- good -->

ES Modules (ESM) let you split a program across files with explicit dependencies. Every variable declared at the top level of a module stays **private to that file** unless you explicitly `export` it. You can have any number of **named exports** (`export function sum() {}`) and at most one **default export** (`export default class Client {}`) per file.

> **Analogy** 🎬
>
> **Picture it — a clean workshop with labelled drawers**
>
> Before modules, every `<script>` dumped all its tools onto one giant global workbench where files overwrote each other's names. With ES modules, every file is its own locked toolbox and you explicitly check out only the tools you `import`.

```javascript
// math.js — named exports + one optional default export
export const PI = 3.14159;
export function area(r) {
  return PI * r * r;
}
export default function double(n) {
  return n * 2;
}
```

```javascript
// app.js — import default without braces, named exports inside { }
import double, { PI, area } from "./math.js";

console.log(double(5), area(2).toFixed(2), PI);
// 10 12.57 3.14159
```

- **Strength — Static structure enables tree-shaking** Because `import`/`export` are static at the top level, bundlers can safely strip unused exports from production bundles.
- **Weakness — File extensions matter in native ESM** Both browsers and Node.js ESM require the full relative path including `.js` (`import "./math.js"`), unlike bundlers that allow omitting it.

> **Warning**
>
> Prefer **named exports** over default exports in most files: named exports enforce consistent spelling across the codebase, auto-import cleanly in IDEs, and make refactoring painless.

**Interview question**

*What is the difference between `import { foo } from "./mod.js"` and `import foo from "./mod.js"`?*

Curly braces `{ foo }` import a **named export** whose exact exported identifier is `foo` (you can rename it with `as`). Without braces, `import foo` imports the module's **default export**, and you can choose any local variable name you like.

<a id="14-dom-and-events-basics"></a>

## 14. The Browser — DOM & Events Basics

- **Querying** `document.querySelector(css)` <!-- great -->
- **Safe text** `el.textContent = ...` (prevents XSS) <!-- great -->
- **Listening** `el.addEventListener("click", fn)` <!-- great -->
- **Propagation** Capture ↓ → Target → Bubble ↑ <!-- good -->

When a browser parses HTML, it builds a live tree of JavaScript objects called the **DOM (Document Object Model)**. You find elements with CSS selectors (`querySelector` / `querySelectorAll`), update them with `.textContent` and `.classList`, and react to user interaction with `addEventListener()`. Most events **bubble** upward from the clicked element through its ancestors to `window` — which enables **event delegation** (attaching one listener to a parent list instead of a hundred listeners to every row).

> **Analogy** 🎬
>
> **Picture it — a live family tree with a receptionist**
>
> Clicking a `<button>` inside an `<li>` inside a `<ul>` sends a note all the way up the family tree. Instead of hiring a receptionist for every single `<li>`, you put one receptionist on the `<ul>` who checks `event.target.closest("li")` to see which row was clicked.

> **Interactive animation:** `dom-events` — rendered by the page script in the HTML version.

```javascript
// Safe DOM update and delegated click handler (browser environment)
const list = document.querySelector("#todo-list");

list.addEventListener("click", (event) => {
  const item = event.target.closest("li");
  if (!item) return;                    // clicked padding outside any <li>
  item.classList.toggle("is-done");
  console.log("Toggled:", item.textContent.trim());
});
// Clicking <li>Buy milk</li> logs:
// Toggled: Buy milk
```

- **Strength — `textContent` is fast and XSS-safe** It treats input as plain text, never parsing `<script>` or HTML tags.
- **Weakness — `innerHTML` with untrusted text is a security hole** Never interpolate user-supplied strings into `innerHTML`; build elements with `document.createElement()` and `.textContent`.

> **Warning**
>
> `event.preventDefault()` stops the browser's default action (such as submitting a form or following a link), while `event.stopPropagation()` stops the event from bubbling to parent listeners. The two are completely independent.

**Interview question**

*What is the difference between `event.target` and `event.currentTarget` inside an event listener?*

`event.target` is the deepest element where the event originally occurred (e.g., an `<span>` icon inside a `<button>`). `event.currentTarget` is the element to which the currently executing `addEventListener` was attached (e.g., the `<ul>` or `<button>`).

<a id="15-fetch-and-json"></a>

## 15. Fetching Data with `fetch` & JSON

- **Built-in HTTP** `fetch(url, options)` (Browsers & Node 18+) <!-- great -->
- **Gotcha** `404` / `500` do NOT reject! Check `res.ok` <!-- bad -->
- **Serialization** `JSON.stringify()` / `JSON.parse()` <!-- great -->
- **Two awaits** `await fetch()` then `await res.json()` <!-- good -->

`fetch()` is the standard Promise-based HTTP client built into both browsers and modern Node.js. It resolves as soon as the **response headers** arrive — giving you a `Response` object whose body you then read asynchronously via `await res.json()` or `await res.text()`. **JSON** (`JavaScript Object Notation`) is the universal text wire format for APIs, converted with `JSON.stringify()` and `JSON.parse()`.

> **Analogy** 🎬
>
> **Picture it — receiving a package at the door**
>
> The first `await fetch(url)` is the courier arriving at your door with the shipping label (status `200` or `404` and headers). The second `await res.json()` is opening the box and unpacking its contents.

```javascript
// JSON serialization drops undefined keys and functions
const payload = { id: 1, active: true, skip: undefined };
const text = JSON.stringify(payload);
console.log(text);                   // {"id":1,"active":true}
console.log(JSON.parse(text).id);    // 1
```

```javascript
// Complete, safe fetch() pattern with res.ok check
async function createTask(title) {
  const res = await fetch("https://api.example.com/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  }
  return res.json();
}
// Resolves to the parsed JSON object, or throws on network error OR 4xx/5xx status
```

- **Strength — One standard API across browser and server** The same `fetch`, `Request`, `Response`, and `Headers` classes work in Chrome, Safari, Firefox, Node.js, Deno, and Bun.
- **Weakness — `fetch()` only rejects on network failures** An HTTP `404 Not Found` or `500 Internal Server Error` still resolves the Promise with `res.ok === false`. Always check `if (!res.ok) throw ...`.

> **Warning**
>
> `JSON.parse()` throws a `SyntaxError` on invalid JSON (such as an HTML error page returned by a misconfigured server). Always verify `res.ok` before calling `res.json()`, and wrap untrusted `JSON.parse()` calls in `try`/`catch`.

**Interview question**

*Why does `fetch()` require two `await` calls (`const res = await fetch(url); const data = await res.json();`)?*

The first `await` resolves as soon as the server sends the HTTP status line and headers — before the response body has finished streaming over the network. That lets you inspect `res.status` or `res.headers` immediately (or stream large bodies) before deciding whether to buffer and parse the body with `res.json()`.

<a id="16-basic-recap"></a>

## 16. Basic Recap

Before moving into **Advanced**, here is the entire Basic toolkit compressed into one quick reference:

1. **Runtime vs Engine (§1):** V8/SpiderMonkey/JSC execute ECMAScript; browsers and Node.js provide `fetch`, timers, DOM, and `fs`.
2. **Types & Variables (§2–3):** 7 immutable primitives + mutable objects by reference. Default to `const`, use `let` when reassigning, avoid `var`. Check `val === null` and `Array.isArray(val)`.
3. **Equality & Operators (§4):** Always use `===` (except `x == null` to test `null | undefined`). Use `??` for defaults and `?.` for safe property chains.
4. **Strings, Numbers & Flow (§5–6):** Template literals for interpolation; store money in integer cents; iterate values with `for...of` and plain objects with `Object.entries()`.
5. **Objects, Arrays & Functions (§7–10):** Objects copy references; transform arrays with `.map()`, `.filter()`, `.reduce()`, and non-mutating `.toSorted()`. Use arrow functions for callbacks, destructuring for options, and `...` for rest/spread.
6. **Errors, Async, Modules & Web (§11–15):** Throw `new Error(msg, { cause })`; use `async`/`await` + `Promise.all()` for concurrent work; organize files with ES modules; update the DOM safely with `.textContent` + delegated listeners; always check `res.ok` on `fetch()`.

**You can now…**

- Read and write clean, idiomatic ES2024+ JavaScript in both browsers and Node.js.
- Avoid the classic JavaScript traps (`var` hoisting, `==` coercion, mutating `.sort()`, missing `res.ok`, and `innerHTML` XSS).
- Build interactive browser features and fetch data from JSON APIs without callback hell.

Ready to look under the hood? **Advanced (Topics 17–46)** takes apart the engine: execution contexts, closures, `this`, prototypes, `Proxy`, generators, the event loop, Web Workers, garbage collection, Node.js internals, testing, and production patterns.

<a id="advanced"></a>

## Advanced

Everything beneath the surface: engine execution contexts, closures, `this`, prototypes, `Proxy` & `Reflect`, generators, the event loop, Web Workers, garbage collection, Node.js internals, testing, and production performance.

<a id="unit-4"></a>

## Unit 4 — Execution, Scope & Functions In Depth

How the JavaScript engine actually parses your syntax, builds execution contexts on the call stack, resolves variables across lexical environments, and binds `this`.

<a id="17-syntax-and-asi"></a>

## 17. Syntax, Statements, Expressions & ASI

- **Expression** Produces a value (`1 + 2`, `fn()`, `x ? a : b`) <!-- great -->
- **Statement** Performs an action (`if`, `for`, `return`) <!-- good -->
- **ASI** Automatic Semicolon Insertion at parse time <!-- ok -->
- **Strict mode** Automatic in ES modules & classes <!-- great -->

In §1 you saw that ES modules enable strict mode automatically. Under the hood, the parser distinguishes **expressions** (anything that evaluates to a value and can sit on the right side of `=`) from **statements** (control structures that do not produce a value). When you omit semicolons, the parser applies **Automatic Semicolon Insertion (ASI)** — a deterministic set of grammar rules, *not* "insert a semicolon at every newline".

> **Analogy** 🎬
>
> **Picture it — reading a sentence without periods**
>
> Most of the time, a human reader guesses where one sentence ends and the next begins. Occasionally two lines accidentally glue together into one bizarre sentence — like starting the next line with `(` or `[` right after a line without a semicolon.

### The three ASI traps

1. **Restricted productions (`return`, `throw`, `break`, `continue`):** A newline immediately after `return` forces a semicolon right after `return`, turning the next line into unreachable code.
2. **Leading `(`, `[`, `` ` ``, `/`, `+`, `-`:** If a statement has no trailing semicolon and the next line begins with `[` or `(`, the parser reads it as property access or a function call on the previous line!
3. **Postfix `++` / `--`:** A newline before `++` splits the statement (`a\n++b` parses as `a; ++b;`).

```javascript
// Trap 1: newline after return triggers ASI -> returns undefined!
function asiTrap() {
  return
  { ok: true };
}
console.log(asiTrap());   // undefined

// Safe: always put the opening brace or value on the same line as return
const a = 1;
const b = 2;
console.log(a + b);       // 3
```

- **Best practice — Let Prettier/ESLint enforce one consistent semicolon style** Either always write semicolons (eliminating leading `[` / `(` traps) or let a formatter insert defensive leading `;` where required.
- **Anti-pattern — Putting `{` on a new line after `return`** JavaScript is not C#; Allman-style braces after `return` silently return `undefined`.

> **Interview**
>
> Interviewers often ask what `return\n{ a: 1 }` returns, or why `[1, 2]\n[0]` fails without a semicolon. Both come down to ASI: `return` forbids a line terminator before its expression, while `[` continues the previous expression as bracket indexing.

**Interview question**

*Why does `const x = 1\n[1, 2, 3].forEach(console.log)` throw a `TypeError` when semicolons are omitted?*

Without a semicolon after `1`, the parser joins the two lines into `const x = 1[1, 2, 3].forEach(...)`. The comma operator `(1, 2, 3)` evaluates to `3`, `1[3]` evaluates to `undefined`, and calling `.forEach` on `undefined` throws `TypeError: Cannot read properties of undefined`.

**Interview question**

*What three silent bugs does `"use strict"` turn into thrown errors?*

1. Assigning to an undeclared variable throws `ReferenceError` instead of creating a global property. 2. Assigning to a non-writable property or deleting a non-configurable property throws `TypeError` instead of failing silently. 3. Standalone function calls have `this === undefined` instead of silently binding `this` to `globalThis`.

<a id="18-execution-contexts-and-call-stack"></a>

## 18. Execution Contexts & the Call Stack

- **Call stack** LIFO stack of execution contexts <!-- great -->
- **Two phases** Creation (hoist + env) → Execution <!-- good -->
- **Stack overflow** `RangeError: Maximum call stack size exceeded` <!-- bad -->
- **Thread count** Exactly 1 call stack per JS realm <!-- ok -->

Whenever the engine runs a script or invokes a function, it pushes a new **Execution Context** onto the **Call Stack**. Each execution context is created in two phases: during the **Creation Phase**, the engine allocates a Lexical Environment, registers `var` bindings (initialized to `undefined`), registers `let`/`const` bindings (uninitialized in the TDZ), hoists function declarations, and determines `this`. During the **Execution Phase**, it runs bytecode line by line. When the function returns, its frame pops off the stack.

> **Analogy** 🎬
>
> **Picture it — a spring-loaded stack of cafeteria trays**
>
> Calling `first()` places a tray on the stack; when `first()` calls `second()`, a new tray goes on top. The engine can only ever work on the single top tray. When `second()` returns, its tray is removed and work resumes on `first()`. If recursion never stops, the tray stack hits the ceiling (`RangeError`).

> **Interactive animation:** `call-stack` — rendered by the page script in the HTML version.

```javascript
function first() {
  return second() + 1;
}
function second() {
  return 41;
}
console.log(first());   // 42

// Infinite recursion overflows the finite call stack (~10,000 frames in V8):
// function boom() { return boom(); }
// boom();              // RangeError: Maximum call stack size exceeded
```

- **Best practice — Guard every recursive function with a clear base case** For deep trees or graphs (depth > 10,000), convert recursion to an explicit heap-allocated stack (`const stack = [root]`) because V8 does not implement Proper Tail Calls.
- **Anti-pattern — Blocking the call stack with synchronous work** Because there is only one stack, a 500 ms synchronous loop prevents *all* click handlers, animations, and promise callbacks from running until the stack empties.

> **Interview**
>
> Know the exact distinction between the **Call Stack** (stores primitive local variables, function frames, and object references in LIFO order) and the **Heap** (unstructured memory pool where objects, arrays, and closures are allocated and garbage-collected).

**Interview question**

*Does JavaScript optimize tail-recursive functions (Proper Tail Calls) in Node.js and Chrome?*

Even though ES6 specified Proper Tail Calls in strict mode, V8 (Chrome and Node.js) and SpiderMonkey (Firefox) intentionally do **not** implement them (only Safari/JavaScriptCore does) because they complicate stack traces and DevTools debugging. Always use an iterative loop or explicit stack for unbounded depth.

**Interview question**

*Why does a `setTimeout(fn, 0)` callback never interrupt a currently running synchronous loop?*

Because JavaScript has run-to-completion semantics on its single call stack. The event loop can only push a queued callback onto the call stack once the stack is completely empty.

<a id="19-scope-chain-and-closures"></a>

## 19. Scope Chain & Closures In Depth

- **Scope model** Lexical (decided where code is written) <!-- great -->
- **Closure** Function + its captured outer lexical environment <!-- great -->
- **Lookup** Innermost scope → outer scopes → global → `ReferenceError` <!-- good -->
- **Memory note** Closures keep captured bindings alive on the heap <!-- ok -->

In §3 you learned that `let` and `const` are block-scoped. The deeper mechanism is **lexical scoping**: every function remembers the exact **Lexical Environment** where it was *defined* (not where it is called). When a function is returned or passed outside its creating scope, it carries a hidden link (`[[Environment]]`) to that outer environment. That bundle — function plus its preserved outer bindings — is a **closure**.

> **Analogy** 🎬
>
> **Picture it — a backpack packed at birth**
>
> When `makeCounter()` creates `inc` and `get`, it packs a shared backpack containing `let count = 10` and straps it onto both functions. Even after `makeCounter()` finishes and pops off the call stack, `inc` and `get` still carry that live backpack everywhere they go.

> **Interactive animation:** `scope-chain` — rendered by the page script in the HTML version.

> **Interactive animation:** `closure` — rendered by the page script in the HTML version.

### Data encapsulation and live references

Closures capture **live bindings (references)**, not frozen snapshots of values. Two closures created inside the same call share the exact same `count` binding, while a second call to `makeCounter()` creates an independent environment.

```javascript
function makeCounter(start = 0) {
  let count = start;
  return {
    inc: () => ++count,
    get: () => count,
  };
}

const c = makeCounter(10);
console.log(c.inc(), c.inc(), c.get());   // 11 12 12
```

- **Best practice — Use closures for private state, memoization, and partial application** Factories, debouncers, and React hooks all rely on closures.
- **Anti-pattern — Accidentally retaining huge objects in a long-lived closure** If a tiny event handler closes over a 50 MB buffer in the same scope, the garbage collector cannot free that buffer until the handler itself is removed.

> **Interview**
>
> Watch out for **stale closures** in UI frameworks (like React `useEffect` or `setInterval`): if a closure captures an older `const count` from a previous render, calling it later reads the old value unless the closure is re-created or reads from a mutable ref.

**Interview question**

*Write a `once(fn)` utility using a closure so `fn` runs at most one time and returns the cached result on all subsequent calls.*

Keep a `called` boolean and `result` variable inside `once`'s lexical environment so callers cannot tamper with them.

```javascript
function once(fn) {
  let called = false;
  let result;
  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}

const init = once((x) => x * 10);
console.log(init(3), init(99));   // 30 30
```

**Interview question**

*If `outer()` declares `const huge = new Array(1e6)` and `const small = 42`, and returns `() => small`, does V8 keep `huge` in memory?*

Modern engines like V8 perform **scope analysis** and only allocate a Context slot for variables actually referenced by at least one inner closure — so `huge` is normally collected. However, if *any* sibling closure in the same scope references `huge` (or if `eval()` is present), the shared context keeps `huge` alive for all closures in that scope!

<a id="20-this-binding"></a>

## 20. `this` — The Four Binding Rules

- **Decided at** Call-site (for regular functions) <!-- ok -->
- **Arrow functions** Lexical `this` (ignores all 4 rules) <!-- great -->
- **Precedence** `new` > `call`/`apply`/`bind` > `obj.fn()` > default <!-- great -->
- **Strict default** `undefined` (not `globalThis`) <!-- good -->

Unlike lexical scope (which is fixed where you *write* a function), **`this` for a regular function is determined at the moment you *call* it**. Only four rules exist, checked in strict precedence order:

1. **`new` binding:** `new Person("Lin")` creates a fresh object and binds `this` to it.
2. **Explicit binding:** `fn.call(ctx, a, b)`, `fn.apply(ctx, [a, b])`, or `fn.bind(ctx)` sets `this` to `ctx`.
3. **Implicit binding:** `user.greet()` sets `this` to the object immediately left of the dot (`user`).
4. **Default binding:** A bare call `greet()` sets `this` to `undefined` in strict mode (or `globalThis` in sloppy mode).

Arrow functions opt out of all four rules — they permanently inherit `this` from their enclosing lexical scope, and `.call()`/`.bind()` cannot override it.

> **Analogy** 🎬
>
> **Picture it — pronouns in English**
>
> `this` is like the word "I": its meaning depends on *who is speaking* at the call-site (`user.greet()` means `user` is speaking). Detaching the method (`const fn = user.greet; fn()`) strips away the speaker, so "I" becomes `undefined`. An arrow function is a tape recording — it always remembers who originally recorded it.

> **Interactive animation:** `this-binding` — rendered by the page script in the HTML version.

```javascript
const user = {
  name: "Ada",
  greet() { return `Hi, ${this.name}`; },
};

// 1. Implicit binding (left of the dot)
console.log(user.greet());                         // Hi, Ada

// 2. Explicit binding with call() and bind()
const detached = user.greet;
console.log(detached.call({ name: "Grace" }));     // Hi, Grace
const bound = user.greet.bind(user);
console.log(bound());                              // Hi, Ada

// 3. new binding
function Person(name) { this.name = name; }
console.log(new Person("Lin").name);               // Lin
```

- **Best practice — Use arrow functions for callbacks inside methods, regular methods on objects/classes** That way object methods get dynamic `this`, and inner `.map()` / `setTimeout()` callbacks inherit it cleanly.
- **Anti-pattern — Passing an unbound method directly as a callback (`setTimeout(user.greet, 100)`)** Detaching `user.greet` loses its implicit `user` receiver; pass `() => user.greet()` or `user.greet.bind(user)`.

> **Interview**
>
> Calling `.bind()` twice (`fn.bind(a).bind(b)`) does **not** rebind `this` to `b` — the first `.bind(a)` permanently locks `this` to `a`. Only `new` can override a hard-bound function's `this`.

**Interview question**

*Why does defining an object method as an arrow function (`const obj = { name: "Ada", greet: () => this.name }`) fail?*

An object literal `{ ... }` does **not** create a lexical scope! So the arrow function inherits `this` from the surrounding module or global scope (`undefined` in ESM), *not* `obj`. Use method shorthand (`greet() { return this.name; }`) for object methods.

**Interview question**

*What is the difference between `call`, `apply`, and `bind`?*

`call` and `apply` invoke the function immediately with the specified `this` (`call` takes comma-separated arguments, `apply` takes an array of arguments). `bind` does **not** invoke the function — it returns a new function with `this` (and optional leading arguments) permanently bound.

<a id="unit-5"></a>

## Unit 5 — Objects, Prototypes & Metaprogramming

What every JavaScript object really is under the hood: property descriptors, prototype delegation, `class` syntax with true private fields, deep copying, and intercepting object operations with `Proxy` and `Reflect`.

<a id="21-property-descriptors"></a>

## 21. Objects & Property Descriptors

- **Data descriptor** `value`, `writable`, `enumerable`, `configurable` <!-- great -->
- **Accessor descriptor** `get`, `set`, `enumerable`, `configurable` <!-- great -->
- **Immutability tiers** `preventExtensions` < `seal` < `freeze` <!-- good -->
- **Inspect** `Object.getOwnPropertyDescriptor(obj, key)` <!-- great -->

In §7 you used objects as simple key-value maps. Internally, every property is not just a value — it is a **Property Descriptor** carrying metadata flags: `writable` (can its value change?), `enumerable` (does it show up in `Object.keys()` and `for...in`?), and `configurable` (can it be deleted or have its flags changed?). Alternatively, a property can be an **accessor** (`get` / `set`) that runs logic whenever it is read or written.

> **Analogy** 🎬
>
> **Picture it — a museum display case**
>
> A normal property `{ x: 1 }` sits on an open table (`writable: true, enumerable: true, configurable: true`). `Object.defineProperty()` puts it in a locked glass case: you can make it read-only (`writable: false`), hide it from inventory scans (`enumerable: false`), or bolt the case to the floor (`configurable: false`).

### Data descriptors, accessors, and freeze levels

1. **`Object.preventExtensions(obj)`:** No new properties can be added; existing ones can still be modified or deleted.
2. **`Object.seal(obj)`:** Prevents extensions AND sets `configurable: false` on all existing properties (values remain writable).
3. **`Object.freeze(obj)`:** Seals AND sets `writable: false` on all data properties — shallowly immutable!

```javascript
const cfg = {};
Object.defineProperty(cfg, "apiKey", {
  value: "sk-123",
  writable: false,
  enumerable: false,
  configurable: false,
});
console.log(cfg.apiKey, Object.keys(cfg));   // sk-123 []

// Getters and setters validate reads/writes transparently
const box = {
  _v: 10,
  get value() { return this._v; },
  set value(n) {
    if (n < 0) throw new RangeError("neg");
    this._v = n;
  },
};
box.value = 25;
console.log(box.value);                      // 25
```

- **Best practice — Use `Object.freeze()` on shared config constants** In strict mode, accidental mutation immediately throws a `TypeError`.
- **Anti-pattern — Assuming `Object.freeze()` is deep** Nested objects inside a frozen object are still mutable unless frozen recursively.

> **Interview**
>
> When you add a property via `Object.defineProperty(obj, "k", { value: 1 })`, any omitted flags default to **`false`** — the exact opposite of `obj.k = 1`, where all three flags default to `true`.

**Interview question**

*Why doesn't `array.length` appear when you run `Object.keys([10, 20])`?*

Because `length` is defined on arrays with `enumerable: false`. `Object.keys()` only returns own **enumerable** string keys, whereas `Object.getOwnPropertyNames([10, 20])` returns `['0', '1', 'length']`.

<a id="22-prototypes-and-chain"></a>

## 22. Prototypes & the Prototype Chain

- **Internal link** `[[Prototype]]` (read via `Object.getPrototypeOf`) <!-- great -->
- **Delegation** Property lookup walks up the chain until `null` <!-- great -->
- **Own check** `Object.hasOwn(obj, key)` (ES2022) <!-- great -->
- **Avoid** Mutating `__proto__` at runtime (deoptimizes V8) <!-- bad -->

JavaScript does not copy methods onto every instance like classical class-based languages. Instead, every object holds a hidden internal link called **`[[Prototype]]`** pointing to another object (or `null` at the top of the chain). When you read `dev.greet()`, the engine checks `dev` first; if not found, it follows `[[Prototype]]` to `proto`, then `Object.prototype`, and finally `null` (returning `undefined`). Writing `dev.x = 1`, by contrast, always creates or updates an **own property** directly on `dev`.

> **Analogy** 🎬
>
> **Picture it — a help-desk escalation chain**
>
> You ask Tier-1 support (`dev`) for `greet`. They don't know it, so they escalate to Tier-2 (`proto`), who has the answer. If nobody up to the CEO (`Object.prototype`) knows it, the chain ends at `null` and you get `undefined`.

> **Interactive animation:** `prototype-chain` — rendered by the page script in the HTML version.

```javascript
const proto = { greet() { return `Hello, ${this.name}`; } };
const dev = Object.create(proto);
dev.name = "Ada";

console.log(dev.greet());                                  // Hello, Ada
console.log(Object.hasOwn(dev, "name"), Object.hasOwn(dev, "greet"));
// true false
console.log(Object.getPrototypeOf(dev) === proto);         // true
```

- **Best practice — Use `Object.create(null)` for untrusted dictionary maps** A null-prototype object has no inherited `toString` or `__proto__` keys, preventing prototype-pollution bugs (or better yet, use `Map`).
- **Anti-pattern — Monkey-patching `Array.prototype` or `Object.prototype`** Mutating built-in prototypes breaks libraries, causes name collisions with future ECMAScript methods, and slows down property lookups globally.

> **Interview**
>
> Distinguish **`Fn.prototype`** (the object that becomes the `[[Prototype]]` of instances created by `new Fn()`) from **`Object.getPrototypeOf(fn)`** (the function object's own prototype, which is `Function.prototype`).

**Interview question**

*What four steps happen when you execute `new Person("Ada")`?*

1. A brand-new empty object is created. 2. Its `[[Prototype]]` is linked to `Person.prototype`. 3. `Person` is called with `this` bound to that new object. 4. If `Person` does not explicitly return a non-null object, the newly created object is returned automatically.

**Interview question**

*Why is `Object.hasOwn(obj, key)` preferred over `obj.hasOwnProperty(key)`?*

If `obj` was created with `Object.create(null)` (like `Object.groupBy()` returns), `obj.hasOwnProperty` does not exist and throws a `TypeError`. `Object.hasOwn(obj, key)` is a static method that works safely on every object, including null-prototype objects.

<a id="23-classes-and-private-fields"></a>

## 23. Classes, Inheritance & Private Fields

- **Under the hood** Syntactic sugar over prototypes + `constructor` <!-- great -->
- **Private fields** `#balance` (hard engine-enforced privacy) <!-- great -->
- **Inheritance** `extends` + `super()` before `this` <!-- good -->
- **Hoisting** Classes are in the TDZ (not hoisted) <!-- ok -->

ES6 `class` syntax is a clean, readable layer over JavaScript's prototype system — methods declared inside `class Account` live on `Account.prototype` (shared by all instances, non-enumerable), while class fields live on each instance. Modern JavaScript also adds **true private fields and methods (`#balance`)**, enforced by the engine itself: accessing `acc.#balance` outside the class is a compile-time `SyntaxError`, and private fields never appear in `Object.keys()` or `JSON.stringify()`.

> **Analogy** 🎬
>
> **Picture it — a bank vault vs a sticky note saying "Do Not Touch"**
>
> The old `_balance` naming convention was just a polite sticky note — any caller could still read or overwrite `acc._balance`. A `#balance` field is a real steel vault door that only methods defined inside `class Account` have the key to open.

```javascript
class Account {
  #balance = 0;
  constructor(owner, initial = 0) {
    this.owner = owner;
    this.#balance = initial;
  }
  deposit(amt) { this.#balance += amt; }
  get balance() { return this.#balance; }
}

const acc = new Account("Ada", 100);
acc.deposit(50);
console.log(acc.owner, acc.balance, Object.keys(acc));
// Ada 150 [ 'owner' ]
```

- **Best practice — Prefer composition over deep `extends` chains** Keep class hierarchies 1–2 levels deep; compose shared capabilities with helper objects or functions.
- **Anti-pattern — Using `this` in a subclass `constructor` before calling `super()`** In derived classes, `super()` allocates `this`; touching `this` before `super()` throws a `ReferenceError`.

> **Interview**
>
> Class bodies always run in **strict mode**, class methods are **non-enumerable**, and calling a class without `new` throws a `TypeError` (unlike legacy constructor functions).

**Interview question**

*Can a subclass access a parent class's `#privateField`?*

No! `#privateField` is strictly private to the lexical class body that declared it — not even subclasses can read it. Expose a getter/setter or a protected convention if subclasses need controlled access.

<a id="24-copying-and-immutability"></a>

## 24. Copying, Immutability & Equality Deep Dive

- **Shallow copy** `{ ...obj }`, `Object.assign()`, `[...arr]` <!-- good -->
- **Deep copy** `structuredClone(obj)` (built-in!) <!-- great -->
- **SameValue** `Object.is(a, b)` (handles `NaN` & `-0`) <!-- great -->
- **Clone limits** `structuredClone` cannot clone functions or DOM nodes <!-- ok -->

In §10 you saw that object/array spread (`{ ...a }`, `[...arr]`) only copies the top level — nested objects and arrays still point to the same shared references. The built-in **`structuredClone()`** solves deep copying natively: it handles nested objects, arrays, `Date`, `Map`, `Set`, `RegExp`, `ArrayBuffer`, and even circular references — without the data loss of the old `JSON.parse(JSON.stringify(x))` hack (which silently turns `Date` into strings, drops `undefined`, and crashes on `BigInt` or cycles).

> **Analogy** 🎬
>
> **Picture it — copying a folder of shortcuts vs copying the actual files**
>
> A shallow copy (`{ ...orig }`) duplicates the outer folder, but every nested subfolder inside is still a shortcut pointing back to the original. `structuredClone()` recursively duplicates every folder and file inside.

> **Interactive animation:** `copy-depth` — rendered by the page script in the HTML version.

```javascript
const orig = { name: "Ada", scores: [10, 20] };

// Shallow copy shares the inner `scores` array!
const shallow = { ...orig };
shallow.scores.push(30);
console.log(orig.scores);                // [ 10, 20, 30 ]

// structuredClone() creates an independent deep copy
const deep = structuredClone(orig);
deep.scores.push(99);
console.log(orig.scores, deep.scores);   // [ 10, 20, 30 ] [ 10, 20, 30, 99 ]

// Object.is() fixes the two edge cases of ===: NaN and signed zero
console.log(Object.is(NaN, NaN), Object.is(+0, -0));   // true false
```

- **Best practice — Use `structuredClone()` for deep cloning data** It is built into browsers and Node 17+, handles circular references, and preserves `Map`/`Set`/`Date`.
- **Anti-pattern — Using `JSON.parse(JSON.stringify(obj))` to deep clone** It destroys `Date`, `Map`, `Set`, `RegExp`, `Infinity`, `NaN`, and `undefined` properties, and throws on circular references.

> **Interview**
>
> Know JavaScript's three equality algorithms: `==` (Abstract Equality with coercion), `===` (Strict Equality: `NaN !== NaN`, `+0 === -0`), and `Object.is()` / SameValue (`Object.is(NaN, NaN)` is `true`, `Object.is(+0, -0)` is `false`). `Map` and `Set` use SameValueZero (`NaN` equals `NaN`, `+0` equals `-0`).

**Interview question**

*What happens if you pass an object containing a function to `structuredClone()`?*

`structuredClone()` throws a `DataCloneError` (`DOMException`), because functions and closures cannot be serialized by the structured clone algorithm. Strip or rebuild functions separately if you need to clone a hybrid object.

<a id="25-proxy-and-reflect"></a>

## 25. `Proxy` & `Reflect`

- **Metaprogramming** Intercept `get`, `set`, `has`, `deleteProperty`, `apply` <!-- great -->
- **Forwarding** Always pair with `Reflect.*` <!-- great -->
- **Real-world use** Vue 3 reactivity, validation, mocking, negative indexing <!-- great -->
- **Overhead** Slower than direct property access in hot loops <!-- ok -->

A **`Proxy`** wraps a target object and intercepts fundamental language operations — property reads (`get`), writes (`set`), `in` checks (`has`), `delete`, and even function calls (`apply`) — via handler **traps**. Unlike getters/setters (§21), which must be defined one property name at a time, a `Proxy` intercepts *every* property, including keys that do not exist yet. Always forward default behaviour through **`Reflect`** (`Reflect.get`, `Reflect.set`), which mirrors every Proxy trap 1-to-1 and preserves the proper `receiver` (`this`) for inherited getters.

> **Analogy** 🎬
>
> **Picture it — a security checkpoint in front of a vault**
>
> Every visitor asking to read or modify anything inside the vault (`target`) must pass through the checkpoint guard (`handler`). The guard can inspect, log, transform, or reject the request — and when approved, hands it through the official pass-through window (`Reflect`).

> **Interactive animation:** `proxy-trap` — rendered by the page script in the HTML version.

```javascript
const target = { age: 30 };

const validated = new Proxy(target, {
  set(obj, prop, val, receiver) {
    if (prop === "age" && (typeof val !== "number" || val < 0)) {
      throw new RangeError("age must be a non-negative number");
    }
    return Reflect.set(obj, prop, val, receiver);
  },
});

validated.age = 31;
console.log(validated.age);   // 31

try {
  validated.age = -5;
} catch (e) {
  console.log(e.name + ":", e.message);
  // RangeError: age must be a non-negative number
}
```

- **Best practice — Always return `Reflect.set(obj, prop, val, receiver)` from a `set` trap** In strict mode, returning a falsy value (or forgetting `return`) throws a `TypeError` even if the write succeeded!
- **Anti-pattern — Wrapping objects with `#private` fields blindly in a `Proxy`** Private field lookups check the exact receiver object identity (`this`), so calling a method through a Proxy throws `TypeError: Cannot read private member` unless the method is bound to the target.

> **Interview**
>
> Why does `Reflect.get(target, prop, receiver)` take a third `receiver` argument instead of just doing `target[prop]`? Because if `target` inherits a getter that accesses `this.otherProp`, passing `receiver` ensures `this` inside that getter points to the Proxy (so nested reads are also intercepted), rather than bypassing the Proxy!

**Interview question**

*How can you implement Python-style negative array indexing (`arr[-1]`) using a `Proxy`?*

Intercept `get`: if the property is a negative integer string, convert it to `target.length + index` before calling `Reflect.get`.

```javascript
const negArray = (arr) => new Proxy(arr, {
  get(target, prop, receiver) {
    const idx = Number(prop);
    if (Number.isInteger(idx) && idx < 0) {
      return Reflect.get(target, String(target.length + idx), receiver);
    }
    return Reflect.get(target, prop, receiver);
  },
});

const letters = negArray(["a", "b", "c"]);
console.log(letters[-1], letters[-2]);   // c b
```

<a id="unit-6"></a>

## Unit 6 — Built-in Collections, Iteration & Data

Moving beyond plain objects and arrays: hash collections, unique symbols, lazy generators, binary buffers, regular expressions, and locale-aware formatting.

<a id="26-map-set-weak-collections"></a>

## 26. `Map`, `Set`, `WeakMap` & `WeakSet`

- **`Map`** Any key type, `O(1)` size, insertion-ordered <!-- great -->
- **`Set`** Unique values + ES2025 `union`/`intersection`/`difference` <!-- great -->
- **`WeakMap` / `WeakSet`** Object keys held weakly (no GC leaks) <!-- great -->
- **Equality** SameValueZero (`NaN` matches `NaN`) <!-- good -->

Plain objects `{}` only accept string or symbol keys and suffer from prototype collisions (`"toString"`, `"constructor"`). **`Map`** is a true hash map: any value (including objects or functions) can be a key, `.size` is `O(1)`, and frequent insertions/deletions are optimized by engines. **`Set`** stores unique values with `O(1)` `.has()` lookup, and ES2025 added mathematical set operations (`.union()`, `.intersection()`, `.difference()`, `.symmetricDifference()`, `.isSubsetOf()`). **`WeakMap`** and **`WeakSet`** hold object keys *weakly*: once no other reference to a key object exists, the garbage collector automatically frees both the key and its associated entry — ideal for attaching metadata or caches to DOM nodes without leaking memory.

> **Analogy** 🎬
>
> **Picture it — coat-check tags that evaporate when the guest leaves**
>
> A `Map` keeps holding a guest's coat forever even after the guest has left the building (memory leak if you forget to `.delete()`). A `WeakMap` is a magic coat-check: the instant the guest leaves (no references left to the object), their coat vanishes automatically.

```javascript
// Map accepts object keys and tracks size in O(1)
const scores = new Map();
const userObj = { id: 1 };
scores.set(userObj, 98);
console.log(scores.get(userObj), scores.size);   // 98 1

// ES2025 Set methods
const a = new Set([1, 2, 3]);
const b = new Set([2, 3, 4]);
console.log([...a.union(b)], [...a.intersection(b)], [...a.difference(b)]);
// [ 1, 2, 3, 4 ] [ 2, 3 ] [ 1 ]
```

- **Best practice — Use `Map` for dynamic dictionaries and `Set` for membership checks** `set.has(x)` is `O(1)` vs `array.includes(x)` at `O(n)`.
- **Anti-pattern — Trying to iterate a `WeakMap` or check its `.size`** Because garbage collection timing is non-deterministic, `WeakMap` and `WeakSet` intentionally have no `.size`, `.keys()`, or iteration methods.

> **Interview**
>
> When should you choose a plain object `{}` over `Map`? Use `{}` for fixed-shape records that need `JSON.stringify()` or destructuring. Use `Map` for dynamic key-value tables with frequent adds/deletes, non-string keys, or untrusted user-supplied keys.

**Interview question**

*How do you deduplicate an array of primitives in one line while preserving insertion order?*

Pass the array to `new Set(arr)` and spread it back into an array: `[...new Set(arr)]`. Both `Set` and `Map` strictly preserve insertion order.

```javascript
console.log([...new Set([3, 1, 2, 1, 3])]);   // [ 3, 1, 2 ]
```

<a id="27-symbols"></a>

## 27. Symbols & Well-Known Symbols

- **Uniqueness** Every `Symbol("x")` is globally unique <!-- great -->
- **Hidden from** `Object.keys()`, `for...in`, `JSON.stringify()` <!-- good -->
- **Well-known** `Symbol.iterator`, `Symbol.toPrimitive`, `Symbol.toStringTag` <!-- great -->
- **Shared registry** `Symbol.for("key")` (cross-realm) <!-- ok -->

A **`Symbol`** is a primitive value guaranteed to be unique — `Symbol("id") === Symbol("id")` is always `false`. That makes Symbols collision-free property keys for metadata that won't clash with user properties or show up in `JSON.stringify()`. Even more importantly, JavaScript uses **Well-Known Symbols** (like `Symbol.iterator`, `Symbol.asyncIterator`, and `Symbol.toPrimitive`) as internal protocol hooks: implementing `[Symbol.iterator]()` on any object makes it work natively with `for...of`, spread `[...obj]`, and destructuring.

> **Analogy** 🎬
>
> **Picture it — a standardized USB port on custom hardware**
>
> `for...of` and `[...x]` don't care what kind of object you built — they just look for the `[Symbol.iterator]` port. Plug that method into your custom `Range` or `Tree` class and every built-in language feature immediately knows how to read values out of it.

```javascript
// Collision-free symbol property (invisible to Object.keys)
const ID = Symbol("id");
const rec = { name: "Ada", [ID]: 42 };
console.log(rec[ID], Object.keys(rec));   // 42 [ 'name' ]

// Well-known Symbol.iterator makes any object iterable
const range = {
  from: 1,
  to: 3,
  [Symbol.iterator]() {
    let cur = this.from;
    return {
      next: () => (cur <= this.to ? { value: cur++, done: false } : { done: true }),
    };
  },
};
console.log([...range]);                  // [ 1, 2, 3 ]
```

- **Best practice — Use well-known symbols to integrate custom classes with JS syntax** `[Symbol.iterator]` enables `for...of`; `[Symbol.toStringTag]` customizes `Object.prototype.toString.call(obj)`.
- **Anti-pattern — Treating Symbols as security/privacy** `Object.getOwnPropertySymbols(obj)` and `Reflect.ownKeys(obj)` reveal all symbol keys. Use `#private` class fields (§23) for true privacy.

> **Interview**
>
> `Symbol("foo")` creates a brand-new unique symbol every time; `Symbol.for("foo")` looks up `"foo"` in the global symbol registry and returns the *same* symbol across modules and iframes/realms.

**Interview question**

*Why doesn't `JSON.stringify({ [Symbol("a")]: 1, b: 2 })` include the symbol property?*

JSON only supports string keys. By specification, `JSON.stringify` completely skips all symbol-keyed properties (just as it skips `undefined` and function values).

<a id="28-iterators-and-generators"></a>

## 28. Iterators & Generators

- **Iterator protocol** `{ next() { return { value, done }; } }` <!-- great -->
- **Generator** `function*` pauses at every `yield` <!-- great -->
- **Lazy evaluation** Computes items on demand (even infinite streams) <!-- great -->
- **Delegation** `yield* otherIterable` <!-- good -->

Writing `[Symbol.iterator]()` by hand with manual state variables gets verbose quickly. A **generator function (`function*`)** compiles that state machine for you automatically: calling it does *not* run its body — it returns a lazy **Generator** object (which is both an iterator and an iterable). Each `.next()` call resumes execution until the next `yield` expression, freezes the function's entire stack frame, and returns `{ value, done: false }`.

> **Analogy** 🎬
>
> **Picture it — a bookmarkable novel**
>
> A normal function reads the entire book in one sitting and returns only the last page. A generator lets you read one chapter (`yield`), drop a bookmark, go do something else, and pick up on the exact sentence where you paused (`.next()`).

> **Interactive animation:** `generator` — rendered by the page script in the HTML version.

```javascript
// Infinite lazy sequence — zero memory allocated upfront
function* ids(start = 1) {
  let n = start;
  while (true) yield n++;
}

const gen = ids(100);
console.log(gen.next().value, gen.next().value, gen.next().value);
// 100 101 102
```

- **Best practice — Use generators for lazy pipelines, tree traversals, and paginated streams** You can represent infinite sequences or traverse a 10-million-node graph without materializing an array in memory.
- **Anti-pattern — Re-iterating an already exhausted generator** Once a generator returns `{ done: true }`, it is permanently finished; calling `for...of` on it a second time yields zero items. Call the generator function again to get a fresh iterator.

> **Interview**
>
> Generators support **two-way communication**: passing an argument into `gen.next(val)` injects `val` as the result of the *currently paused* `yield` expression! (That exact mechanism is how `async`/`await` was originally transpiled before native support existed.)

**Interview question**

*Write a generator `take(iterable, n)` that lazily yields at most `n` items from any iterable (including an infinite generator).*

Loop with `for...of` and `return` as soon as `n` items have been yielded — stopping pulls no further items from the source.

```javascript
function* take(iterable, n) {
  let i = 0;
  for (const item of iterable) {
    if (i++ >= n) return;
    yield item;
  }
}
function* naturals() { let n = 1; while (true) yield n++; }
console.log([...take(naturals(), 4)]);   // [ 1, 2, 3, 4 ]
```

<a id="29-numbers-bigint-typedarrays"></a>

## 29. Numbers, Floating Point, `BigInt` & TypedArrays

- **Float precision** 53-bit mantissa (`Number.EPSILON` ≈ `2.22e-16`) <!-- ok -->
- **`BigInt`** Arbitrary-precision integers (`10n ** 100n`) <!-- great -->
- **Raw memory** `ArrayBuffer` (fixed byte block) <!-- great -->
- **Typed views** `Uint8Array`, `Int32Array`, `Float64Array`, `DataView` <!-- great -->

In §5 you saw `0.1 + 0.2 !== 0.3`. When comparing computed floats, check `Math.abs(a - b) < Number.EPSILON` (or scale integers). When working with raw binary data — network packets, WebGL textures, audio buffers, images, cryptography, or file streams — regular JS arrays are too slow and memory-heavy because they store boxed 64-bit values. **TypedArrays** give you C-like contiguous memory: allocate raw bytes with `new ArrayBuffer(n)` and read/write them through fixed-width views like `Uint8Array` (unsigned 8-bit bytes, wrapping mod 256) or `Float32Array`, or use `DataView` when you need explicit endianness control.

> **Analogy** 🎬
>
> **Picture it — a block of raw clay vs cookie cutters**
>
> An `ArrayBuffer` is a raw slab of bytes you cannot touch directly. `Uint8Array`, `Int32Array`, and `Float64Array` are different cookie cutters pressed onto that *same* slab — letting you read the exact same memory as 1-byte unsigned integers, 4-byte signed integers, or 8-byte floats.

```javascript
// Safe float comparison with Number.EPSILON
console.log(Math.abs((0.1 + 0.2) - 0.3) < Number.EPSILON);   // true

// Contiguous binary memory with ArrayBuffer + Uint8Array
const buf = new ArrayBuffer(4);
const bytes = new Uint8Array(buf);
bytes[0] = 255;
bytes[1] = 256;    // wraps modulo 256 -> 0
console.log(bytes[0], bytes[1], bytes.byteLength);           // 255 0 4
```

- **Best practice — Use `Uint8Array` + `TextEncoder`/`TextDecoder` for binary & UTF-8 work** It works identically in browsers and Node.js (where Node's `Buffer` is itself a subclass of `Uint8Array`).
- **Anti-pattern — Storing raw binary data as base64 strings in memory** Base64 inflates size by ~33% and forces extra encoding/decoding passes; keep binary in `Uint8Array` / `ArrayBuffer` until serialization.

> **Interview**
>
> Why does `JSON.stringify(10n)` throw a `TypeError`? Because JSON has no `BigInt` type and silently converting a 64-bit+ integer to a JSON `number` would lose precision. Convert to string (`n.toString()`) or define a `toJSON` / replacer function explicitly.

**Interview question**

*What is the difference between `Uint8Array` and `Uint8ClampedArray`?*

When you assign `256` or `-5` to a `Uint8Array`, it wraps around modulo 256 (`0` and `251`). `Uint8ClampedArray` (used by HTML `<canvas>` pixel `ImageData`) clamps out-of-range values to `0` and `255`, preventing colour wraparound glitches.

<a id="30-regular-expressions"></a>

## 30. Regular Expressions

- **Named groups** `(?<name>...)` → `match.groups.name` <!-- great -->
- **All matches** `str.matchAll(/.../g)` (lazy iterator, safe) <!-- great -->
- **Flags** `g` global, `i` ignoreCase, `m` multiline, `s` dotAll, `u` unicode <!-- good -->
- **Security risk** Catastrophic backtracking (ReDoS) <!-- bad -->

Regular expressions match and extract text patterns. Modern JavaScript regexes support **named capture groups (`(?<date>...)`)**, **lookbehind (`(?<=...)` / `(?<!...)`)**, Unicode property escapes (`\p{Emoji}` with `/u`), and `str.matchAll(/.../g)`, which returns a clean iterator of every match along with its capture groups — avoiding the stateful `lastIndex` bug of `regex.exec()` loops.

> **Analogy** 🎬
>
> **Picture it — a blueprint stencil placed over text**
>
> A regex is a stencil with labelled cutouts (`(?<date>...)`, `(?<level>...)`). When you slide it across a log line, the text showing through each cutout lands directly in `match.groups`.

```javascript
// Named capture groups make regexes self-documenting
const logLine = "2026-12-08 ERROR timeout";
const m = logLine.match(/(?<date>\d{4}-\d{2}-\d{2}) (?<level>\w+) (?<msg>.+)/);
console.log(m.groups);
// [Object: null prototype] {
//   date: '2026-12-08',
//   level: 'ERROR',
//   msg: 'timeout'
// }

// matchAll() extracts every match cleanly without mutating regex.lastIndex
console.log([..."a1 b22 c333".matchAll(/\d+/g)].map((x) => x[0]));
// [ '1', '22', '333' ]
```

- **Best practice — Always use `matchAll()` or non-`g` regexes with `.test()`** A regex literal with `/g` is stateful: calling `/a/g.test("a")` twice returns `true`, then `false`!
- **Anti-pattern — Nested quantifiers like `(a+)+$` on untrusted input** Evil inputs cause exponential backtracking (**ReDoS**), freezing the single JS thread for minutes.

> **Interview**
>
> Why does `const re = /foo/g; console.log(re.test("foo"), re.test("foo"));` print `true false`? Because the `g` (global) flag advances `re.lastIndex` to `3` after the first match, so the second `.test()` starts searching at index `3` and fails (which then resets `lastIndex` to `0`). Never put `/g` on a regex used only with `.test()`.

**Interview question**

*What is the difference between greedy (`.*`) and lazy (`.*?`) quantifiers?*

Greedy `.*` consumes as many characters as possible and backtracks only if needed (`"<b>hi</b><b>ok</b>".match(/<b>.*<\/b>/)[0]` matches the *entire* string). Lazy `.*?` stops at the *first* possible closing match (`"<b>hi</b>"`).

<a id="31-dates-json-intl"></a>

## 31. Dates, JSON & `Intl`

- **UTC wire format** Always store/send ISO 8601 UTC (`date.toISOString()`) <!-- great -->
- **Formatting** `Intl.DateTimeFormat`, `Intl.NumberFormat`, `Intl.Collator` <!-- great -->
- **JSON hooks** `replacer`, `reviver`, and `toJSON()` <!-- good -->
- **Legacy quirk** `Date` months are 0-indexed (`0 = Jan`, `11 = Dec`) <!-- bad -->

JavaScript's built-in `Date` wraps a single UTC millisecond timestamp since `1970-01-01T00:00:00Z`, but its mutable API and 0-indexed months (`new Date(2026, 0, 1)` is January!) are notorious footguns. Store and transmit timestamps as UTC ISO 8601 strings (`toISOString()`) or epoch milliseconds (`Date.now()`), and format them for humans with the built-in **`Intl`** namespace — which handles timezones, currencies, plurals, and locale-aware sorting with zero external dependencies. (The upcoming **`Temporal`** API is standardizing immutable, timezone-safe dates across engines.)

> **Analogy** 🎬
>
> **Picture it — a universal stopwatch vs local wall clocks**
>
> Store time as a single universal stopwatch reading (UTC ISO string or epoch ms). Only convert it to a local wall clock (`Intl.DateTimeFormat`) at the very last moment when displaying it to a user.

```javascript
// Always serialize dates in UTC ISO 8601
const d = new Date("2026-12-08T12:00:00Z");
console.log(d.toISOString());                         // 2026-12-08T12:00:00.000Z

// Built-in Intl formats currencies, dates, and numbers per locale
const fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
console.log(fmt.format(1234.5));                      // $1,234.50

// JSON.stringify replacer filters or transforms keys on the fly
const json = JSON.stringify({ a: 1, secret: "x" }, (k, v) =>
  k === "secret" ? undefined : v
);
console.log(json);                                    // {"a":1}
```

- **Best practice — Use `Intl.NumberFormat` and `Intl.DateTimeFormat` instead of hand-rolled formatting** They handle locale separators, timezones (`timeZone: "Asia/Kolkata"`), and daylight saving rules accurately.
- **Anti-pattern — Parsing non-ISO date strings with `new Date("12/08/2026")`** Browser and locale interpretations differ (MM/DD vs DD/MM), and date-only ISO strings (`"2026-12-08"`) parse as UTC midnight while date-time without `Z` parses as local time!

> **Interview**
>
> If an object defines a `toJSON()` method (like `Date.prototype.toJSON` does), `JSON.stringify()` calls it automatically before serializing the object.

<a id="unit-7"></a>

## Unit 7 — Asynchronous JavaScript & Concurrency Internals

How one thread juggles thousands of concurrent operations without blocking — from the event loop's microtask queue to `AbortController`, async generators, and true off-thread parallelism with Web Workers.

<a id="32-event-loop"></a>

## 32. The Event Loop — Tasks, Microtasks & Rendering

- **Priority order** Call Stack → **all** Microtasks → 1 Macrotask (+ Paint) <!-- great -->
- **Microtasks** `Promise.then/catch/finally`, `await` continuations, `queueMicrotask` <!-- great -->
- **Macrotasks** `setTimeout`, `setInterval`, I/O callbacks, UI events <!-- good -->
- **Starvation risk** Infinite microtask loop freezes rendering & timers <!-- bad -->

In §18 you saw that JavaScript has one Call Stack. The **Event Loop** is the coordinator that decides what runs next whenever that stack becomes empty. Its single most important rule: **after every synchronous script or macrotask finishes, the engine drains the *entire* Microtask Queue (including any new microtasks queued while draining) before taking the next Macrotask or letting the browser paint a frame.**

> **Analogy** 🎬
>
> **Picture it — a doctor's clinic with VIP follow-ups**
>
> Regular patients wait in the Macrotask lobby (`setTimeout`, click events). VIP follow-ups (`Promise.then`, `queueMicrotask`) wait at the front desk. The doctor finishes the current patient, then sees *every single VIP* at the front desk before calling the next regular patient from the lobby.

> **Interactive animation:** `event-loop` — rendered by the page script in the HTML version.

```javascript
const order = [];
order.push("1-sync");
setTimeout(() => order.push("4-macrotask"), 0);
Promise.resolve().then(() => order.push("3-microtask"));
order.push("2-sync");

setTimeout(() => console.log(order.join(", ")), 20);
// 1-sync, 2-sync, 3-microtask, 4-macrotask
```

- **Best practice — Schedule visual animations with `requestAnimationFrame()`** It runs right before the browser paints (~60–120 Hz), never wasting CPU while a tab is hidden.
- **Anti-pattern — Recursively queueing microtasks (`function spin() { Promise.resolve().then(spin); }`)** Because the microtask queue must empty completely before rendering or timers run, a recursive microtask loop locks up the tab completely.

> **Interview**
>
> "What does this print?" event-loop puzzles are one of the most common senior JS interview questions. Always trace in 3 passes: 1. Run all synchronous code top-to-bottom (remembering that the `new Promise((res) => { ... })` executor body runs **synchronously**!). 2. Drain all microtasks (`then`, `await` resumes, `queueMicrotask`). 3. Run the next macrotask (`setTimeout`).

**Interview question**

*What does `setTimeout(fn, 0)` actually mean? Does it run after 0 milliseconds?*

No — `0` is a **minimum delay**, not a guarantee. The callback is queued as a macrotask and can only execute after the current synchronous stack empties, all microtasks drain, and any earlier queued macrotasks finish (plus browsers clamp nested `setTimeout` chains beyond depth 5 to at least 4 ms).

<a id="33-callbacks-and-ioc"></a>

## 33. Callbacks & Inversion of Control

- **Error-first** Node legacy pattern: `callback(err, data)` <!-- ok -->
- **Inversion of Control** Handing your continuation to third-party code <!-- bad -->
- **Zalgo** Calling a callback sync sometimes and async other times <!-- bad -->
- **Bridge** Wrap callback APIs with `new Promise(...)` or `util.promisify` <!-- great -->

Before Promises, asynchronous JavaScript relied on passing callback functions (like Node's error-first `fs.readFile(path, (err, data) => ...)`). The deeper problem with raw callbacks wasn't just nested indentation ("pyramid of doom") — it was **Inversion of Control**: you handed your continuation to another library and had to *trust* it wouldn't call your callback twice, never call it, or call it synchronously on cache hits and asynchronously on cache misses (**releasing Zalgo**, which breaks caller ordering assumptions).

> **Analogy** 🎬
>
> **Picture it — handing over your credit card vs paying with a one-time voucher**
>
> A raw callback is handing a stranger your credit card and hoping they charge it once. A Promise is a one-time voucher enforced by the JavaScript engine itself: it settles at most once, always asynchronously in a microtask, and guarantees either a value or an error.

```javascript
// Wrapping a legacy callback API into a safe, one-shot Promise
function legacyRead(id, cb) {
  setTimeout(() => cb(null, `record-${id}`), 5);
}

const readAsync = (id) =>
  new Promise((resolve, reject) => {
    legacyRead(id, (err, data) => (err ? reject(err) : resolve(data)));
  });

readAsync(7).then((res) => console.log(res));   // record-7
```

- **Best practice — Promisify legacy callback APIs at the boundary** In Node.js, use `node:fs/promises` or `util.promisify(fn)` so the rest of your codebase stays pure `async`/`await`.
- **Anti-pattern — Mixing synchronous and asynchronous returns in a callback API** If a cache hit invokes `cb(null, cached)` synchronously while a cache miss invokes it asynchronously, callers cannot reason about execution order. Use `queueMicrotask()` (or return a Promise) so it is *always* async.

> **Interview**
>
> Why did Promises fix Inversion of Control? Because the Promise specification guarantees: 1. Settling is **immutable** (calling `resolve()` twice ignores the second call). 2. `.then()` handlers **always** run asynchronously in a microtask (never synchronously — zero Zalgo). 3. Synchronous exceptions thrown inside the executor or `.then()` automatically become rejections.

<a id="34-promises-in-depth"></a>

## 34. Promises In Depth

- **Chaining** Every `.then()` / `.catch()` returns a **new** Promise <!-- great -->
- **Flattening** Returning a Promise inside `.then()` unwraps it <!-- great -->
- **ES2024 helper** `Promise.withResolvers()` <!-- great -->
- **Danger** Unhandled rejections crash modern Node.js <!-- bad -->

In §12 you learned basic Promise usage. Internally, a Promise is an immutable state machine (`pending` → `fulfilled` or `rejected`). Every `.then(onFulfilled, onRejected)` allocates and returns a **brand-new Promise** whose settlement depends on what your handler returns (or throws). Returning a value fulfills the next Promise; throwing an error rejects it; returning another Promise links the two together. ES2024 also added **`Promise.withResolvers()`**, which cleanly gives you `{ promise, resolve, reject }` when you need to settle a Promise from outside its constructor (e.g., bridging an event stream).

> **Analogy** 🎬
>
> **Picture it — an error-skipping assembly line**
>
> A `.then()` chain is an assembly line with two tracks: a green track (values) and a red track (errors). If step 2 throws, the item hops onto the red track and skips every `.then()` station until it hits the first `.catch()` repair station, which can fix it and return it to the green track.

```javascript
// ES2024 Promise.withResolvers() exposes resolve/reject cleanly
const { promise, resolve } = Promise.withResolvers();
resolve("ready!");
promise.then((v) => console.log("withResolvers:", v));
// withResolvers: ready!

// Error propagation and recovery along a Promise chain
Promise.resolve(1)
  .then((x) => x + 1)
  .then(() => { throw new Error("fail"); })
  .catch((e) => "recovered:" + e.message)
  .then((v) => console.log("chain:", v));
// chain: recovered:fail
```

- **Best practice — Always return or `await` Promises, and attach a `.catch()` at chain boundaries** In Node.js, an unhandled rejection terminates the process by default.
- **Anti-pattern — The Promise constructor anti-pattern** Wrapping an already Promise-returning function inside `new Promise((res, rej) => fetch(u).then(res).catch(rej))` is redundant and hides synchronous errors; just `return fetch(u)`.

> **Interview**
>
> What is the difference between `p.then(onOk, onErr)` and `p.then(onOk).catch(onErr)`? In the first form, if `onOk` itself throws an error, `onErr` will **not** catch it! In the second form, `.catch(onErr)` catches rejections from *both* `p` and `onOk`.

**Interview question**

*Why does `new Promise((resolve) => { resolve(1); resolve(2); throw new Error("ignored"); })` still fulfill with `1`?*

A Promise settles **at most once**. The first `resolve(1)` locks its state to `fulfilled` with value `1`; every subsequent `resolve`, `reject`, or `throw` inside the executor is silently ignored.

<a id="35-async-await-internals"></a>

## 35. `async` / `await` Internals & Pitfalls

- **Under the hood** State machine (like a generator yielding Promises) <!-- great -->
- **Return value** An `async` function *always* returns a Promise <!-- great -->
- **Suspension** `await x` yields control back to the event loop <!-- good -->
- **`return await`** Required inside `try/catch` to catch rejections! <!-- bad -->

When execution hits `await expr` inside an `async` function, the engine wraps `expr` in `Promise.resolve(expr)`, suspends the function's execution frame, returns a pending Promise to the caller immediately, and schedules the remainder of the function as a **microtask** once `expr` settles. Even `await 42` yields for one microtask tick!

> **Analogy** 🎬
>
> **Picture it — pausing a video call to check a document**
>
> Hitting `await` doesn't freeze the whole office (the main thread). It just puts *your* function on hold and hands the phone back to the event loop; when your data arrives, the event loop resumes your function on the very next line.

> **Interactive animation:** `async-await` — rendered by the page script in the HTML version.

```javascript
// Critical pitfall: `return promise` vs `return await promise` inside try/catch
async function buggyCatch() {
  try {
    return Promise.reject(new Error("boom"));   // escapes try/catch!
  } catch {
    return "recovered";
  }
}

async function safeCatch() {
  try {
    return await Promise.reject(new Error("boom")); // caught properly!
  } catch {
    return "recovered";
  }
}

safeCatch().then((v) => console.log("safe:", v));          // safe: recovered
buggyCatch().catch((e) => console.log("buggy:", e.message)); // buggy: boom
```

- **Best practice — Always use `return await` inside `try/catch`, and use `for...of` (not `.forEach`) for sequential `await`** `arr.forEach(async (x) => await save(x))` fires all callbacks without awaiting any of them!
- **Anti-pattern — Sequential `await` inside a loop for independent network calls** If you need to fetch 10 independent URLs, use `Promise.all(urls.map(fetch))` (or a concurrency-limited pool) instead of awaiting them one by one.

> **Interview**
>
> Top-level `await` is valid inside ES modules (browsers and Node.js ESM), pausing dependent modules until the awaited initialization finishes — use it sparingly for startup config, never for slow network calls that block module graph loading.

**Interview question**

*Why does `[1, 2, 3].forEach(async (n) => { await work(n); })` finish before any `work(n)` completes?*

`Array.prototype.forEach` ignores the Promises returned by its `async` callback and never awaits them. Use `for (const n of [1, 2, 3]) await work(n)` for sequential execution, or `await Promise.all([1, 2, 3].map(work))` for parallel execution.

<a id="36-concurrency-and-cancellation"></a>

## 36. Concurrency Patterns, Async Iteration & Cancellation

- **All succeed** `Promise.all` (fail-fast on first rejection) <!-- great -->
- **All results** `Promise.allSettled` (never rejects; returns statuses) <!-- great -->
- **First settled / fulfilled** `Promise.race` / `Promise.any` <!-- good -->
- **Cancellation** `AbortController` + `AbortSignal.timeout(ms)` <!-- great -->

Real applications rarely await a single Promise in isolation. JavaScript provides four combinators for coordinating concurrent Promises, **`for await...of`** + `async function*` for streaming paginated or chunked data, and **`AbortController`** as the universal cancellation token for `fetch()`, streams, timers, and event listeners.

> **Interactive animation:** `promise-concurrency` — rendered by the page script in the HTML version.

### The four Promise combinators

1. **`Promise.all(list)`:** Fulfills with an array of values when *all* fulfill; rejects immediately on the *first* rejection.
2. **`Promise.allSettled(list)`:** Always fulfills with `[{ status: "fulfilled", value } | { status: "rejected", reason }]` once *every* Promise settles.
3. **`Promise.race(list)`:** Settles with the *first* Promise to fulfill OR reject (useful for timeouts).
4. **`Promise.any(list)`:** Fulfills with the *first* Promise to fulfill; rejects with `AggregateError` only if *all* reject (useful for redundant mirrors).

```javascript
// Combinators in action
Promise.allSettled([Promise.resolve("ok"), Promise.reject("bad")]).then((r) =>
  console.log("allSettled:", r.map((x) => x.status))
);
// allSettled: [ 'fulfilled', 'rejected' ]

Promise.any([Promise.reject("e1"), Promise.resolve("winner")]).then((v) =>
  console.log("any:", v)
);
// any: winner

// Universal cancellation with AbortController
const ac = new AbortController();
ac.signal.addEventListener("abort", () =>
  console.log("aborted:", ac.signal.reason)
);
ac.abort("user-cancelled");
// aborted: user-cancelled

// Async generator consumed with for await...of
async function* chunks() {
  yield "part-1";
  yield "part-2";
}
(async () => {
  const out = [];
  for await (const c of chunks()) out.push(c);
  console.log("for-await:", out);
  // for-await: [ 'part-1', 'part-2' ]
})();
```

- **Best practice — Pass `signal: AbortSignal.timeout(5000)` to every production `fetch()`** Hanging requests without timeouts leak sockets and stall users forever.
- **Anti-pattern — Firing `Promise.all` on 5,000 URLs at once** Unbounded concurrency overwhelms remote APIs and exhausts local file descriptors. Use a worker-pool helper that caps concurrency (e.g., 5–10 in-flight requests).

> **Interview**
>
> `AbortController` doesn't magically kill a running JS function — it flips `signal.aborted = true` and fires the `"abort"` event. Cooperative APIs (`fetch`, `addEventListener`, Node `fs`/`timers`) listen for that signal and cancel their underlying work cleanly.

<a id="37-web-workers"></a>

## 37. Web Workers & Off-Thread Parallelism

- **Execution** Separate OS thread, separate heap & event loop <!-- great -->
- **Communication** `postMessage()` (structured clone) or Transferables <!-- great -->
- **Transferable** Zero-copy `O(1)` ownership move (`ArrayBuffer`) <!-- great -->
- **Restriction** No DOM / `window` access inside a Worker <!-- ok -->

Because the browser's main thread handles JavaScript, layout, and painting at 60 fps (~16.6 ms per frame), any heavy CPU task (image filters, parsing a 20 MB CSV, syntax highlighting, encryption, local ML inference) freezes the UI. **Web Workers** (and **`node:worker_threads`** in Node.js) spin up a real background OS thread with its own JS engine instance. Threads share *no* ordinary JS objects — eliminating classic mutex deadlocks — and communicate via message passing (`postMessage`). For large binary buffers, passing an `ArrayBuffer` in the **transfer list** moves ownership in `O(1)` time with zero copying.

> **Analogy** 🎬
>
> **Picture it — a restaurant front-of-house waiter and a back-kitchen chef**
>
> The main thread is the waiter greeting guests and keeping the dining room smooth. Rather than chopping 50 pounds of onions at the table (freezing the UI), the waiter passes an order ticket (`postMessage`) to a back-kitchen chef (the Worker) and serves other tables until the kitchen rings the bell (`onmessage`).

> **Interactive animation:** `web-worker` — rendered by the page script in the HTML version.

```javascript
// main.js (browser) — offload a 32 MB buffer with zero-copy transfer
const worker = new Worker(new URL("./worker.js", import.meta.url), { type: "module" });
const buffer = new ArrayBuffer(32 * 1024 * 1024);

// Passing [buffer] transfers ownership instead of copying 32 MB
worker.postMessage(buffer, [buffer]);
console.log(buffer.byteLength);   // 0 (detached from main thread!)

worker.onmessage = (event) => {
  console.log("Processed bytes:", event.data.byteLength);
  // Processed bytes: 33554432
};
```

```javascript
// worker.js — runs on a separate OS thread
self.onmessage = (event) => {
  const bytes = new Uint8Array(event.data);
  // Heavy CPU work happens here without dropping a single UI frame
  bytes[0] = 42;
  self.postMessage(bytes.buffer, [bytes.buffer]);
};
```

- **Best practice — Transfer `ArrayBuffer`s when sending megabytes between threads** Structured cloning 32 MB takes tens of milliseconds and doubles RAM; transferring takes microseconds.
- **Anti-pattern — Spawning a brand-new Worker per tiny 1 ms task** Worker startup costs ~5–30 ms and several megabytes of memory; reuse a small long-lived worker pool (`navigator.hardwareConcurrency`).

> **Interview**
>
> When *can* two JS threads share memory directly? With **`SharedArrayBuffer`** paired with **`Atomics`** (`Atomics.add`, `Atomics.wait`, `Atomics.notify`), which requires cross-origin isolation headers (`COOP` + `COEP`) in browsers to mitigate Spectre side-channel attacks.

<a id="unit-8"></a>

## Unit 8 — Modules, Memory, Runtimes & Production Mastery

Shipping, profiling, testing, and scaling real JavaScript systems across browsers and Node.js — plus the one-page cheat sheet and decision playbook.

<a id="38-modules-in-depth"></a>

## 38. Modules In Depth — ESM vs CommonJS

- **ESM (`import`/`export`)** Static, async-capable, live read-only bindings <!-- great -->
- **CommonJS (`require`)** Dynamic, synchronous, value copies (Node legacy) <!-- ok -->
- **Code splitting** Dynamic `await import("./heavy.js")` <!-- great -->
- **Bundler win** Tree-shaking requires static ESM <!-- great -->

In §13 you learned everyday `import`/`export` syntax. Under the hood, **ES Modules (ESM)** and Node's legacy **CommonJS (CJS)** work in fundamentally different ways:

1. **Resolution timing:** ESM parses the entire module graph *before* executing any line of code (Construction → Instantiation → Evaluation), enabling static tree-shaking and top-level `await`. CommonJS runs `require()` dynamically at runtime on the exact line it appears.
2. **Bindings vs copies:** ESM exports **live read-only bindings** — if module A increments an exported `let count`, module B immediately reads the updated value. CommonJS `module.exports` copies primitive values at `require()` time.
3. **Code splitting:** Dynamic `import("./chart.js")` returns a Promise that loads a module lazily on demand — keeping initial page load bundles tiny.

> **Interactive animation:** `module-graph` — rendered by the page script in the HTML version.

```javascript
// Lazy-load a heavy module only when the user clicks "Export PDF"
async function exportPdf(data) {
  const { renderPdf } = await import("./pdf-renderer.js");
  return renderPdf(data);
}
// pdf-renderer.js is never downloaded or parsed until exportPdf() is called
```

- **Best practice — Author new Node.js and browser packages in ESM (`"type": "module"`)** Every modern runtime (browsers, Node 20+, Deno, Bun) supports ESM natively.
- **Anti-pattern — Circular module dependencies with top-level side effects** While ESM handles circular references via live bindings, reading an imported `const` before the other module finishes evaluating throws a TDZ `ReferenceError`. Extract shared code into a third leaf module.

> **Interview**
>
> Modules are **singletons**: importing `./config.js` from 20 different files executes `./config.js` *exactly once* and hands every importer the same module namespace object.

<a id="39-memory-and-gc"></a>

## 39. Memory, Garbage Collection & Leaks

- **Algorithm** Mark-and-Sweep (reachability from GC roots) <!-- great -->
- **Generational** Young space (Scavenge) + Old space (Mark-Compact) <!-- good -->
- **Top leak causes** Forgotten listeners, un-cleared timers, unbounded caches, detached DOM <!-- bad -->
- **Tools** Chrome DevTools Memory → Heap Snapshot comparison <!-- great -->

JavaScript manages memory automatically using a **tracing garbage collector** (Mark-and-Sweep). Starting from **GC roots** (the global object, active call stack frames, and active closures), the engine traverses every reachable object reference and marks it alive; anything unreachable is swept and freed. V8 splits the heap into a **Young Generation** (short-lived objects cleaned rapidly by a copying Scavenger) and an **Old Generation** (long-lived objects cleaned incrementally by Mark-Sweep-Compact). Memory leaks in JavaScript happen when your code accidentally keeps a reference path from a root to objects you no longer need.

> **Analogy** 🎬
>
> **Picture it — a moving crew checking sticky notes**
>
> The garbage collector doesn't care how old an object is — it only checks whether a chain of pointers still connects it to a live root. Even one forgotten `window.addEventListener("resize", handler)` keeps `handler`, its closure, and any detached DOM subtree it touches alive forever.

> **Interactive animation:** `garbage-collection` — rendered by the page script in the HTML version.

```javascript
// Leak-free pattern: pair addEventListener with AbortController cleanup
const ac = new AbortController();
window.addEventListener("resize", () => console.log("resized"), {
  signal: ac.signal,
});

// One call removes every listener registered with this signal
ac.abort();
```

### Four classic JavaScript memory leaks

1. **Unremoved event listeners:** Adding listeners to `window`/`document` inside components that mount and unmount without calling `removeEventListener` or `ac.abort()`.
2. **Forgotten `setInterval` timers:** An interval callback keeps its entire closure alive until `clearInterval(id)` is called.
3. **Unbounded caches:** Storing user or request objects in a module-level `Map` without an eviction limit (LRU) or `WeakMap`.
4. **Detached DOM nodes:** Removing a `<div>` from the document while a JS variable still references one of its child `<button>` elements keeps the *entire* detached DOM tree in RAM.

> **Interview**
>
> Why did Mark-and-Sweep replace Reference Counting in modern engines? Reference counting cannot collect **circular references** (`a.ref = b; b.ref = a`) when both become unreachable from roots. Mark-and-Sweep handles cycles effortlessly because neither `a` nor `b` is reachable from any root.

<a id="40-dom-and-fetch-in-depth"></a>

## 40. DOM Performance, Events & Fetch In Depth

- **Observers** `IntersectionObserver` & `MutationObserver` (zero scroll jank) <!-- great -->
- **Event options** `{ passive: true }`, `{ once: true }`, `{ signal }` <!-- great -->
- **Layout thrashing** Never interleave DOM reads & writes in a loop <!-- bad -->
- **Streaming `fetch`** Read `res.body.getReader()` chunk by chunk <!-- great -->

In §14–15 you learned everyday DOM and `fetch`. At scale, two browser pitfalls dominate performance: **layout thrashing** (reading geometric properties like `el.offsetHeight` right after mutating styles inside a loop, forcing the browser to synchronously recalculate layout on every iteration) and **scroll-event spam**. Replace scroll listeners with **`IntersectionObserver`** (for lazy-loading images and infinite scroll), pass `{ passive: true }` on `wheel`/`touchstart` listeners so the browser can scroll smoothly without waiting for JS, and pass `signal: AbortSignal.timeout(8000)` to `fetch()` calls.

```javascript
// Batch DOM writes with DocumentFragment (1 reflow instead of 1,000)
function renderItems(listEl, items) {
  const frag = document.createDocumentFragment();
  for (const text of items) {
    const li = document.createElement("li");
    li.textContent = text;
    frag.appendChild(li);
  }
  listEl.appendChild(frag);
}
// Single DOM insertion triggers only one layout/paint cycle
```

```javascript
// Fetch with timeout + streaming response body
async function streamText(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let total = "";
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    total += decoder.decode(value, { stream: true });
  }
  return total;
}
```

- **Best practice — Batch all DOM reads first, then all DOM writes** Or schedule writes inside `requestAnimationFrame`.
- **Anti-pattern — Polling `window.addEventListener("scroll", ...)` to check element visibility** Use `IntersectionObserver` — the browser runs visibility checks off the main thread.

> **Interview**
>
> What is **CORS** (Cross-Origin Resource Sharing)? It is a *browser-enforced* security policy that blocks JavaScript on `https://app.example.com` from reading responses from `https://api.other.com` unless the server explicitly sends `Access-Control-Allow-Origin`. CORS never blocks server-to-server `fetch()` in Node.js.

<a id="41-nodejs-essentials"></a>

## 41. Node.js Essentials

- **Core prefix** `node:fs/promises`, `node:path`, `node:http`, `node:events` <!-- great -->
- **I/O engine** `libuv` (event loop + OS thread pool for fs/crypto/DNS) <!-- great -->
- **Streams** Process multi-GB files in constant memory with `pipeline()` <!-- great -->
- **Web standards** Built-in `fetch`, `URL`, `AbortController`, `WebCrypto` <!-- good -->

Node.js embeds V8 alongside **`libuv`**, a C library that drives asynchronous OS networking (`epoll`/`kqueue`/IOCP) and a default 4-thread pool for blocking operations like filesystem I/O, compression, and crypto. Always import built-ins with the explicit **`node:`** prefix (`import fs from "node:fs/promises"`), use **`streams` + `pipeline()`** for large files or HTTP payloads so backpressure prevents out-of-memory crashes, and never call `*Sync` methods (`fs.readFileSync`) inside an HTTP request handler.

> **Analogy** 🎬
>
> **Picture it — a garden hose vs filling a swimming pool first**
>
> `fs.readFile("2gb.log")` tries to load all 2 GB into RAM before processing byte 1 (often crashing with OOM). `pipeline(createReadStream(), transform, createWriteStream())` streams 64 KB chunks through a hose — automatically pausing the reader (**backpressure**) whenever the writer falls behind.

```javascript
import { EventEmitter } from "node:events";

const bus = new EventEmitter();
bus.on("order", (id) => console.log("received:", id));
bus.emit("order", "ORD-42");
// received: ORD-42
```

- **Best practice — Use `stream/promises` `pipeline()` instead of `.pipe()`** `pipeline()` propagates errors cleanly and destroys all streams automatically on failure, avoiding file-descriptor leaks.
- **Anti-pattern — Blocking the Node event loop with `fs.readFileSync` or `JSON.parse` on huge payloads** One 200 ms synchronous call stalls *every* concurrent user connected to that Node process.

> **Interview**
>
> In Node.js, `process.nextTick()` callbacks run **even before** `Promise.then()` microtasks at the end of each phase. Prefer `queueMicrotask()` for portable cross-runtime code unless you specifically need Node's `nextTick` semantics.

<a id="42-tooling-testing-debugging"></a>

## 42. Tooling, Testing & Debugging

- **Built-in test runner** `node --test` + `node:assert/strict` (zero deps!) <!-- great -->
- **Ecosystem** Vite (bundler/dev), Vitest (tests), ESLint + Prettier, TypeScript <!-- great -->
- **Lockfiles** Always commit `package-lock.json` / `pnpm-lock.yaml` <!-- great -->
- **Debugging** `debugger;` statement, DevTools breakpoints, `node --inspect` <!-- good -->

Modern JavaScript projects rely on a tight tooling stack: **npm / pnpm** with committed lockfiles for reproducible builds (`npm ci` in CI), **TypeScript** for compile-time type safety (erased to plain JS at build time), **Vite / esbuild** for millisecond bundling, and **ESLint + Prettier** for catching bugs and formatting automatically. For testing, modern Node.js ships a zero-dependency test runner (`node:test` + `node:assert/strict`), while **Vitest** adds fast watch mode, mocking, and browser DOM testing.

```javascript
// Zero-dependency unit test with Node's built-in node:test and node:assert/strict
import assert from "node:assert/strict";

const add = (a, b) => a + b;
assert.equal(add(2, 3), 5);
console.log("assert passed");   // assert passed
```

```bash
# Run all *.test.js files with Node's built-in runner
node --test

# Attach Chrome DevTools debugger to any Node.js script
node --inspect-brk app.js
```

- **Best practice — Mock network calls and timers in unit tests** Never let unit tests hit live APIs or sleep for real seconds; mock `fetch` and use fake timers so your suite runs in milliseconds.
- **Anti-pattern — Debugging exclusively with `console.log` for async or memory bugs** Conditional breakpoints, async stack traces, and Heap Snapshots in DevTools (`node --inspect` or Chrome) find race conditions and leaks 10× faster.

> **Interview**
>
> What is the difference between `dependencies`, `devDependencies`, and `peerDependencies` in `package.json`? `dependencies` are required at runtime in production; `devDependencies` (linters, test runners, TypeScript, Vite) are only needed during development/build; `peerDependencies` declare a host library (like React) that the consuming app must provide so only one copy exists.

<a id="43-performance-patterns"></a>

## 43. Performance Patterns & Pitfalls

- **Debounce** Wait for pause in events (search input, resize) <!-- great -->
- **Throttle** Run at most once per interval (scroll, mousemove) <!-- great -->
- **V8 shapes** Keep object property shapes consistent (monomorphic) <!-- good -->
- **Rule #1** Measure with Profiler / DevTools before optimizing <!-- great -->

Two rate-limiting patterns appear in almost every frontend and backend JS codebase: **debounce** (reset a timer on every event and run only after the user *stops* typing for `ms` milliseconds) and **throttle** (run at most once every `ms` milliseconds while events stream continuously). At the engine level, V8 compiles hot functions with **Hidden Classes (Shapes)** and **Inline Caches**: initializing all properties of an object in the same order in its constructor keeps lookups monomorphic and blazingly fast, whereas `delete obj.prop` converts the object into a slow dictionary-mode hash map.

> **Analogy** 🎬
>
> **Picture it — an elevator door vs a subway turnstile**
>
> **Debounce** is an elevator door: every time another person walks in, the close-door timer resets; the elevator only moves once nobody arrives for 3 seconds. **Throttle** is a subway turnstile: no matter how fast people push, at most one person passes every second.

> **Interactive animation:** `debounce-throttle` — rendered by the page script in the HTML version.

```javascript
function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

const log = debounce((x) => console.log("debounced:", x), 10);
log("a");
log("b");
log("c");
// debounced: c
```

- **Best practice — Profile first, optimize the hot 5%** Use Chrome Performance tab or `node --cpu-prof` to find the actual bottleneck instead of micro-optimizing cold code.
- **Anti-pattern — Using `delete obj.key` on hot objects** Set `obj.key = undefined` or build a new object with rest destructuring instead — `delete` deoptimizes V8's hidden class into slow dictionary mode.

> **Interview**
>
> Be ready to write both `debounce(fn, ms)` and `throttle(fn, ms)` from scratch in 10 lines — and explain when to choose each (search-as-you-type = debounce; scroll progress bar or game fire button = throttle).

<a id="44-cheat-sheet"></a>

## 44. JavaScript Cheat Sheet

A one-screen reference for the rules you reach for every week:

1. **Declarations:** `const` by default; `let` when reassigning; never `var`. Both `const` and `let` are block-scoped with a TDZ.
2. **Types & Checks:** 7 primitives (`string`, `number`, `bigint`, `boolean`, `undefined`, `symbol`, `null`) + `object`. Check `x === null`, `Array.isArray(x)`, `Number.isNaN(x)`, and `Object.hasOwn(obj, key)`.
3. **Equality & Coercion:** Always use `===` (except `x == null` to match `null | undefined`). `Object.is(NaN, NaN)` is `true` and `Object.is(+0, -0)` is `false`. Only 8 falsy values: `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`.
4. **Safe Operators:** `a ?? b` (fallback only on `null`/`undefined`); `obj?.a?.b` (safe optional chain); `a ||= b` / `a ??= b` (logical assignment).
5. **Non-Mutating Arrays:** `.map()`, `.filter()`, `.reduce()`, `.flatMap()`, `.find()`, `.some()`, `.every()`, `.toSorted((a, b) => a - b)`, `.toReversed()`, `.toSpliced()`, `.with(i, v)`, `Object.groupBy(arr, fn)`.
6. **`this` Precedence:** Arrow function (lexical `this`) → `new` → `call`/`apply`/`bind` → `obj.fn()` → default (`undefined` in strict mode).
7. **Copying:** Shallow: `{ ...obj }`, `[...arr]`. Deep: `structuredClone(obj)`.
8. **Event Loop Order:** Synchronous Call Stack → **all** Microtasks (`Promise.then`, `await` resume, `queueMicrotask`) → next Macrotask (`setTimeout`, I/O, UI events) + Render.
9. **Promise Combinators:** `Promise.all` (all succeed, fail-fast), `Promise.allSettled` (wait for all statuses), `Promise.race` (first settled), `Promise.any` (first fulfilled), `Promise.withResolvers()` (external resolve/reject).
10. **Cancellation & Streams:** `new AbortController()`, `AbortSignal.timeout(ms)`, `for await (const chunk of stream)`.
11. **Collections:** `Map` (dynamic key-value), `Set` (unique values + `.union`/`.intersection`/`.difference`), `WeakMap` (object metadata without leaks).
12. **Modules:** Static `import { a } from "./mod.js"` / `export function a() {}`; lazy `await import("./heavy.js")`.

<a id="45-decision-playbook"></a>

## 45. Pattern-Recognition & Decision Playbook

When you hit a recurring design problem, reach for the matching tool:

1. **Need a default value that preserves `0`, `""`, and `false`?** Reach for `??` (nullish coalescing), never `||`.
2. **Sorting numbers without mutating state?** Reach for `arr.toSorted((a, b) => a - b)`.
3. **Dynamic dictionary with frequent adds/deletes or non-string keys?** Reach for `Map` instead of `{}`.
4. **Fast membership testing (`O(1)`) or deduplication?** Reach for `Set` (and ES2025 `.intersection()` / `.difference()`).
5. **Attaching metadata or cache entries to objects/DOM nodes without leaking memory?** Reach for `WeakMap`.
6. **Deep-cloning nested state (including `Date`, `Map`, `Set`, cycles)?** Reach for `structuredClone(obj)`.
7. **Intercepting reads/writes across unknown or dynamic property names?** Reach for `Proxy` + `Reflect`.
8. **Generating a lazy or infinite sequence without allocating an array?** Reach for a generator (`function*` + `yield`).
9. **Running independent async requests together?** Reach for `Promise.all()` (or `Promise.allSettled()` if partial failures are OK).
10. **Cancelling stale `fetch()` requests, timeouts, or groups of event listeners?** Reach for `AbortController` / `AbortSignal.timeout(ms)`.
11. **Handling clicks on a dynamic list of 1,000 items?** Reach for **event delegation** (one listener on the parent + `e.target.closest(...)`).
12. **Heavy CPU computation freezing a browser UI or Node.js server?** Reach for a **Web Worker** (browser) or `node:worker_threads` (Node) with Transferable `ArrayBuffer`s.
13. **Processing a multi-gigabyte file in Node.js?** Reach for `stream/promises` `pipeline()` — never `fs.readFile()`.
14. **Rate-limiting a search box vs a scroll handler?** Reach for **debounce** for search-as-you-type and **throttle** for continuous scroll/resize updates.

<a id="46-where-to-go-next"></a>

## 46. Where to Go Next

1. [Programming Languages Catalog](../programming-languages.html) — return to the TechToday Programming Languages hub for Python and more.
2. [MDN Web Docs — JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) — the authoritative reference for every built-in method, Web API, and compatibility table.
3. [The Modern JavaScript Tutorial (javascript.info)](https://javascript.info/) — deep, well-tested explanations and interactive exercises across the language and browser APIs.
4. [TC39 ECMAScript Specification & Proposals](https://tc39.es/) — follow upcoming JavaScript features moving from Stage 1 to Stage 4 (such as `Temporal` and explicit resource management `using`).
