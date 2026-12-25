<!--
Source: web-performance-course.html
Title: Web Performance Course | TechToday
Description: A complete web performance course: Basic covers the way from URL to pixels, waterfalls, Core Web Vitals, lab and field data, render-blocking CSS and scripts, compression, caching, images, fonts, JavaScript cost, CDNs, long tasks, layout stability and smooth motion; Advanced covers HTTP/2 and HTTP/3, resource hints, cache design, Brotli and dictionaries, Service Workers, speculation rules, the rendering pipeline, scheduling, V8, memory, workers, LCP, INP and CLS in depth, real user monitoring, statistics, profiling, bundles, rendering strategies, React, third-party scripts, budgets, experiments and a case study, plus playbooks and a cheat sheet, with interactive animations and runnable JavaScript code.
Theme-color: #0b0d10
Stylesheets: web-performance-study.css, ../../site-header.css
Scripts: web-performance-viz.js, web-performance-study.js
Back-href: web-performance-courses.html
Back-label: Web Performance Courses
Footer: Web Performance Course
-->

Navigation: [TechToday](../../index.html) · [← Web Performance Courses](web-performance-courses.html)

<a id="web-performance-course"></a>

# Web Performance

A fast page shows what people came for quickly, answers when they tap, and holds still while they read. This course teaches you to find out *why* a page is slow and to fix the cause, not to work through a list of tricks. Start with **Basic** (16 topics) to read a waterfall, understand the Core Web Vitals and fix the most common problems, then continue to **Advanced** (36 topics) for the network, the inside of the browser, real user data, application architecture, keeping a site fast, a full case study and a problem-solving toolkit. All code is JavaScript. The outputs next to the code come from real runs, and the times in the examples are models that make the arithmetic easy to follow. Browser support is as of December 2026. Expand any topic, solution or animation to explore it step by step.

<a id="table-of-contents"></a>

## Table of Contents

**Basic**

1. [Why Speed Matters & What "Fast" Means](#1-why-speed)
2. [From URL to Pixels](#2-url-to-pixels)
3. [Reading a Network Waterfall](#3-waterfall)
4. [Core Web Vitals: LCP, INP & CLS](#4-core-web-vitals)
5. [Measuring: Lab & Field](#5-lab-field)
6. [The Critical Rendering Path: CSS, async & defer](#6-critical-path)
7. [Minification & Compression](#7-compression)
8. [HTTP Caching Basics](#8-http-caching)
9. [Images: Format, Size & Loading](#9-images)
10. [Web Fonts Without Waiting](#10-fonts)
11. [The Cost of JavaScript & Code Splitting](#11-js-cost)
12. [Time to First Byte & CDNs](#12-cdn-ttfb)
13. [The Main Thread & Long Tasks](#13-main-thread)
14. [Layout Stability: Stop the Jumping](#14-layout-stability)
15. [Smooth Scrolling & Animation](#15-smooth-motion)
16. [Basic Recap](#16-basic-recap)

**Advanced**

17. [Connection Costs & the Congestion Window](#17-connection-cost)
18. [HTTP/2, HTTP/3 & Priorities](#18-http-versions)
19. [Resource Hints, fetchpriority & Early Hints](#19-resource-hints)
20. [Caching in Depth: Layers, Keys & Stampedes](#20-caching-depth)
21. [Brotli, Zstandard & Shared Dictionaries](#21-compression-depth)
22. [Service Workers & Offline Speed](#22-service-workers)
23. [Speculation Rules & the Back/Forward Cache](#23-speculation-bfcache)
24. [Server Time, Streaming & Server-Timing](#24-server-time)
25. [Style, Layout, Paint & Composite](#25-rendering-pipeline)
26. [Layout Thrashing & Forced Reflows](#26-layout-thrashing)
27. [Containment, content-visibility & Virtual Lists](#27-containment)
28. [The Event Loop & Scheduling Work](#28-scheduling)
29. [How V8 Runs Your Code](#29-v8)
30. [Memory, Leaks & Garbage Collection](#30-memory)
31. [Web Workers, OffscreenCanvas & WebAssembly](#31-workers-wasm)
32. [LCP in Depth: The Four Subparts](#32-lcp-depth)
33. [INP in Depth & Long Animation Frames](#33-inp-depth)
34. [CLS in Depth: Session Windows & Fonts](#34-cls-depth)
35. [Real User Monitoring](#35-rum)
36. [Performance Statistics Without Fooling Yourself](#36-statistics)
37. [Profiling with DevTools](#37-devtools)
38. [Soft Navigations & Measuring Single-Page Apps](#38-soft-navigations)
39. [Bundles in Depth: Tree Shaking, Barrels & Budgets](#39-bundles)
40. [CSR, SSR, SSG, Streaming & Islands](#40-rendering-strategies)
41. [React Performance](#41-react-performance)
42. [Third-Party Scripts](#42-third-party)
43. [Fast Data: Waterfalls, Payloads & APIs](#43-data-fetching)
44. [Images & Video in Depth](#44-media-depth)
45. [Slow Devices & Bad Networks](#45-slow-devices)
46. [Performance Budgets & CI](#46-budgets-ci)
47. [Experiments & the Business Case](#47-experiments)
48. [Case Study: Rescuing a Slow Shop](#48-case-study)
49. [How to Approach Different Kinds of Performance Problems](#49-approach)
50. [Mental Models & Visualisation Guide](#50-mental-models)
51. [Tips, Heuristics & Common Pitfalls](#51-tips)
52. [Cheat Sheet, Templates & Where to Go Next](#52-cheat-sheet)

---

<a id="basic"></a>

## Basic

The everyday toolkit: see where the time goes, make pages load quickly, and keep them smooth while people use them. After Basic you can take a slow page, find the reason and fix the most common causes.

<a id="unit-1"></a>

## Unit 1 — What Fast Means

What users feel, what happens between a click and a finished page, and how to measure it. Without this unit every later fix is a guess.

---

<a id="1-why-speed"></a>

## 1. Why Speed Matters & What "Fast" Means

### Theory

- **Feels Instant** `under 100 ms` <!-- great -->
- **Keeps the Train of Thought** `under 1 s` <!-- good -->
- **Attention Drifts** `over 10 s` <!-- bad -->
- **First Rule** `Measure, then change` <!-- great -->

**Web performance** is how quickly a page shows something useful and how quickly it answers when somebody uses it. It is about what people *feel*, not only about what a server log says.

1. **Loading speed.** How long until I see what I came for?
2. **Responsiveness.** When I tap, how long until something happens?
3. **Visual stability.** Does the page hold still while I read and tap?
4. **Smoothness.** Do scrolling and animation run without stutter?

A page can be good at one and bad at another. A shop can show its products in one second and then ignore taps for three seconds, because JavaScript is still busy.

#### The Three Time Limits

These limits come from research on human perception and have been stable for decades.

1. **About 100 ms:** the result feels like a direct effect of my action.
2. **About 1 second:** I notice the delay, but I stay in my flow.
3. **About 10 seconds:** I lose attention and do something else.

```text
Example 1: The same 3 seconds, two different experiences

  Page A   [ white ........................... ][ everything ]   3.0 s
  Page B   [ header ][ product photo + price ][ reviews ][ ads ] 3.0 s
             0.6 s      1.2 s                    2.2 s     3.0 s

  Both "finish" at 3.0 s. B feels more than twice as fast.
```

#### What Speed Is Worth

1. **Vodafone** ran an A/B test in Italy: a 31% better LCP led to 8% more sales.
2. **Deloitte and Google** looked at 37 brands: 0.1 seconds faster went together with 8.4% more purchases in retail.
3. **Everybody is not equal.** Your own laptop on office Wi-Fi is one of the fastest devices that will ever open your page.
4. **There is room to win.** In the 2025 Web Almanac only 48% of mobile sites passed all three Core Web Vitals ([topic 4](#4-core-web-vitals)).

> **Analogy** 🎬
>
> **Picture it — a restaurant**
>
> Nobody measures how long the whole evening takes. Guests notice when the menu arrives (loading), whether the waiter reacts when they raise a hand (responsiveness), and whether somebody moves the plate while they eat (stability). A kitchen that cooks fast but ignores the guests still gets bad reviews.

> **Interactive animation:** `wp-two-pages`

#### When to Use It & How to Approach Problems with It

1. **"The site is slow"?** Ask which of the four kinds: loading, reacting, jumping or stuttering. Each has different causes and tools.
2. **Ask for whom.** Which page, which device, which country? One slow group often hides behind a good average.
3. **Decide what matters on the page.** The product photo counts, the footer does not.
4. **Then measure** ([topic 5](#5-lab-field)), and only then change code.

```javascript
// A tiny classifier: which kind of slowness does a complaint describe?
const kinds = [
    { kind: "loading", signs: ["white", "takes ages to open", "spinner"] },
    { kind: "responsiveness", signs: ["nothing happens", "tap", "typing"] },
    { kind: "stability", signs: ["jumps", "wrong button"] },
    { kind: "smoothness", signs: ["stutters", "choppy"] },
];
const classify = (text) => kinds.find((k) => k.signs.some((s) => text.includes(s)))?.kind ?? "ask again";

console.log(classify("I tap on the menu and nothing happens"));  // responsiveness
console.log(classify("the text jumps and I hit the wrong button"));  // stability
console.log(classify("the site is bad"));  // ask again
```

- **Strength — It pays twice.** Faster pages keep more visitors, and they often cost less to serve.
- **Strength — It includes people.** Old phones and weak networks are normal in most of the world.
- **Weakness — It never ends.** Every new feature adds weight, so speed needs a guard ([topic 46](#46-budgets-ci)).
- **Weakness — It is easy to fool yourself.** A cached page on a fast laptop always looks fine.

> **Key idea**
>
> Speed is a feeling first and a number second. Choose numbers that follow the feeling.

> **Interview**
>
> "How would you make this site faster?" Do not start with a list of tricks. Start with "Which page, for whom, and which kind of slow?".

### Questions

1. Two versions load in 3 seconds. Which one is better?

```text
Percent of the final screen that is visible at each moment:
  time (s)   0.5   1.0   1.5   2.0   2.5   3.0
  Page A       0     0     0     0     0   100
  Page B      40    70    85    90    95   100
```

#### 1. Compare the End Time **1 number, blind to the way there**

The first idea is to compare when each page is finished. Both say 3 seconds, so this number sees no difference. The user does.

```javascript
// Approach: only the last moment counts.
const finished = (samples) => samples.find(([, percent]) => percent === 100)[0];
const pageA = [[0.5, 0], [1, 0], [1.5, 0], [2, 0], [2.5, 0], [3, 100]];
const pageB = [[0.5, 40], [1, 70], [1.5, 85], [2, 90], [2.5, 95], [3, 100]];
console.log(finished(pageA), finished(pageB));  // 3 3
// Trade-off: easy to measure, but it ignores everything the user sees before the end.
```

#### 2. Add Up the Missing Part **Speed Index, lower is better**

Picture the area *above* the curve: at each moment, how much is still missing? Add it up. A page that shows a lot early collects little missing area. This is the idea behind the **Speed Index** metric.

```javascript
// Approach: sum the part of the screen that is still missing, step by step.
const pageA = [[0.5, 0], [1, 0], [1.5, 0], [2, 0], [2.5, 0], [3, 100]];
const pageB = [[0.5, 40], [1, 70], [1.5, 85], [2, 90], [2.5, 95], [3, 100]];

function speedIndex(samples) {
    let missing = 0, lastTime = 0, lastPercent = 0;
    for (const [time, percent] of samples) {
        missing += (time - lastTime) * (1 - lastPercent / 100);
        [lastTime, lastPercent] = [time, percent];
    }
    return Math.round(missing * 1000);
}
console.log("A:", speedIndex(pageA), "ms");  // A: 3000 ms
console.log("B:", speedIndex(pageB), "ms");  // B: 1100 ms
// Trade-off: close to the feeling, but it needs a video of the loading page, so it is a lab metric only.
```

> **Interactive animation:** `q-speed-index`

2. Your manager says: "The average load time is 1.8 seconds, we are fine." Are you?

```text
Ten real visits, in seconds: 0.6 0.7 0.7 0.8 0.8 0.9 0.9 1.0 5.6 6.0
```

#### 1. Look at a Percentile Instead **p75 and p90, not the mean**

An average mixes happy and unhappy people into one person who does not exist. Sort the visits and ask: how slow is it for the visitor at position 75 of 100, or 90 of 100? Always ask which share of people is *worse* than the number.

```javascript
// Approach: sort, then pick the visitor at the chosen position (nearest-rank method).
const visits = [0.6, 0.7, 0.7, 0.8, 0.8, 0.9, 0.9, 1.0, 5.6, 6.0];
const mean = visits.reduce((a, b) => a + b) / visits.length;
const percentile = (list, p) => [...list].sort((a, b) => a - b)[Math.ceil((p / 100) * list.length) - 1];

console.log("mean:", mean.toFixed(1));  // mean: 1.8
console.log("p50:", percentile(visits, 50), "p75:", percentile(visits, 75), "p90:", percentile(visits, 90));
// p50: 0.8 p75: 1 p90: 5.6
console.log("people near the mean:", visits.filter((v) => Math.abs(v - mean) < 0.5).length);
// people near the mean: 0
// Trade-off: percentiles need the raw values (or a histogram). You cannot average them later.
```

- **Tip:** two visits of ten wait almost 6 seconds. Find out what they have in common: a country, a device, an empty cache?

> **Interactive animation:** `q-average-hides`

<a id="2-url-to-pixels"></a>

## 2. From URL to Pixels

### Theory

- **Find the Server** `DNS` <!-- ok -->
- **Open the Line** `TCP + TLS` <!-- ok -->
- **First Byte** `TTFB` <!-- good -->
- **Show It** `Parse, layout, paint` <!-- great -->

Between a tap on a link and a finished page there is a fixed chain of steps. Performance work means finding the longest step in that chain and making it shorter, or moving it so that nobody waits for it.

1. **DNS lookup.** The name `shop.example` is turned into an address such as `203.0.113.7`.
2. **TCP connection.** Browser and server agree to talk. This costs one **round trip**: one message there and one back.
3. **TLS handshake.** They agree on encryption. With TLS 1.3 this is one more round trip.
4. **Request and wait.** The browser asks for the page, and the server prepares it.
5. **First byte.** The answer starts to arrive. The time from the start until here is **TTFB** (Time to First Byte).
6. **Parsing.** The browser reads the HTML from top to bottom and builds the **DOM**, a tree of elements. On the way it discovers CSS, scripts and images.
7. **Rendering.** With the DOM and the styles it calculates sizes and positions (**layout**) and draws pixels (**paint**).

#### Round Trips Are the Hidden Cost

A round trip depends on distance and on the network, not on the size of your file. The time for one is called **RTT** (round-trip time).

```text
Example 1: A first visit, RTT = 100 ms, server needs 150 ms

  0        100       200       300                                  550
  |--DNS---|--TCP----|--TLS----|--request + 150 ms work + first byte--|
                                                       TTFB = 550 ms
  Nothing is visible yet. Four round trips are already spent.
```

> **Analogy** 🎬
>
> **Picture it — ordering by phone**
>
> First you look up the number (DNS), then you dial and hear "hello" (TCP), then you prove who you are (TLS), then you order (request) and wait for the kitchen (server). Only then does the food start to travel. A faster kitchen does not help much if you need four calls before you can order.

> **Interactive animation:** `wp-journey`

#### When to Use It & How to Approach Problems with It

1. **Slow before anything appears?** Look at the first five steps: connection and server ([topic 12](#12-cdn-ttfb)).
2. **HTML is there, but the page is white?** Something blocks rendering ([topic 6](#6-critical-path)).
3. **Text is there, but the main image is late?** The image was discovered late or is too big ([topic 9](#9-images)).
4. **Everything is visible but does not react?** JavaScript is busy ([topic 13](#13-main-thread)).

You can read all these steps in the browser. The **Navigation Timing** entry contains one time stamp per step.

```javascript
// In the browser console, on any page:
const n = performance.getEntriesByType("navigation")[0];
console.table({
    dns: n.domainLookupEnd - n.domainLookupStart,
    connect: n.connectEnd - n.connectStart,          // TCP and TLS
    waiting: n.responseStart - n.requestStart,       // request, server work, first byte
    download: n.responseEnd - n.responseStart,
    ttfb: n.responseStart,                           // counted from the start of the navigation
    domReady: n.domContentLoadedEventEnd,
});
```

- **Strength — The chain is always the same.** Once you know it, every slow page can be sorted into a step.
- **Weakness — The steps depend on each other.** A slow first byte delays everything after it, so late numbers can have an early cause.

> **Warning**
>
> A second visit skips many steps: the address, the connection and the files may be cached. Test with an empty cache too, because that is what new visitors get.

> **Tip**
>
> Remember the order as four questions: Can I reach the server? Is it answering? Can I draw yet? Can I react yet?

### Questions

1. Calculate the TTFB for a user in Sydney

```text
The server is in Frankfurt.      RTT Sydney - Frankfurt:  280 ms
                                 RTT Munich - Frankfurt:   15 ms
DNS lookup: 30 ms (a server near the user answers)
TCP: 1 round trip, TLS 1.3: 1 round trip, request: 1 round trip
Server work: 120 ms
```

#### 1. Add the Steps **DNS + 3 x RTT + server**

Draw the chain and write a cost on each arrow. Mark which costs depend on distance. Then you can see at once which fix helps whom.

```javascript
// Approach: a sum with one part per step.
const ttfb = ({ dns = 30, rtt, roundTrips = 3, server = 120 }) => dns + roundTrips * rtt + server;

console.log("Munich:", ttfb({ rtt: 15 }), "ms");  // Munich: 195 ms
console.log("Sydney:", ttfb({ rtt: 280 }), "ms");  // Sydney: 990 ms
// Two ideas for a fix:
console.log("Sydney, server twice as fast:", ttfb({ rtt: 280, server: 60 }), "ms");
// Sydney, server twice as fast: 930 ms
console.log("Sydney, copy of the page nearby:", ttfb({ rtt: 15 }), "ms");
// Sydney, copy of the page nearby: 195 ms
// Trade-off: tuning the server helps everybody a little, moving the answer closer helps far users a lot.
```

> **Interactive animation:** `q-sydney`

2. Sort five symptoms into the chain

```text
a) white page, first byte after 2.4 s      b) text visible, hero image 3 s later
c) HTML arrives in 0.2 s, white until 2.8 s d) all visible, menu does not open
e) first visit slow, second visit instant
```

#### 1. Ask for the Last Step That Worked **1 question per symptom**

For each symptom, find the last step that was finished in time. The problem sits directly after it. This is faster than going through a list of known tricks.

```javascript
// Approach: name the last good step, and the next step is the suspect.
const chain = ["connect", "first byte", "HTML parsed", "first paint", "main image", "reacts"];
const suspect = (lastGood) => chain[chain.indexOf(lastGood) + 1];

console.log("a:", suspect("connect"), "-> connection or server");  // a: first byte -> connection or server
console.log("b:", suspect("first paint"), "-> found late or too big");
// b: main image -> found late or too big
console.log("c:", suspect("HTML parsed"), "-> CSS or JS blocks rendering");
// c: first paint -> CSS or JS blocks rendering
console.log("d:", suspect("main image"), "-> main thread is busy");  // d: reacts -> main thread is busy
// e is no single step: the cache hides the cost. Test with an empty cache.
```

<a id="3-waterfall"></a>

## 3. Reading a Network Waterfall

### Theory

- **One Row** `One file` <!-- good -->
- **Bar Start** `When it was requested` <!-- great -->
- **Bar Length** `How long it took` <!-- ok -->
- **Best Clue** `Staircases and gaps` <!-- great -->

A **waterfall** is a chart with one row per file and time from left to right. You find it in the *Network* panel of the browser tools (F12). It is the most useful picture in this course, because it shows not only what is slow but also *why it started so late*.

1. **The start of a bar** is the moment the browser asked for the file. A late start means it was discovered late.
2. **The first part of the bar is waiting:** connection and server time.
3. **The second part is the download.** It grows with the file size.
4. **Bars that start together** run in parallel. That is good.
5. **Bars that form stairs** depend on each other: each file is only known after the previous one arrived.

#### Patterns to Look For

```text
Example 1: Four shapes and what they mean

  Stairs                 Long wait               Long download          Gap
  ==                     ........=               .========              ==
     ==                  ........=               .===========              (nothing)
        ==
           ==                                                                  ==
  chain of discoveries   slow server             big files              CPU busy or
  -> flatten it          -> cache, closer        -> compress, resize    a script waits
```

1. **Stairs:** HTML loads CSS, the CSS imports more CSS, and that loads a font. Tell the browser earlier.
2. **Long wait:** the server thinks for a long time ([topic 12](#12-cdn-ttfb)).
3. **Long download:** the file is too big ([topics 7](#7-compression) and [9](#9-images)).
4. **Gap:** the network does nothing. Usually a script is running and will ask for more files later.

> **Analogy** 🎬
>
> **Picture it — a relay race and a normal race**
>
> In a relay race each runner waits for the baton, so the times add up. In a normal race all start together, and only the slowest counts. A good waterfall looks like a normal race.

> **Interactive animation:** `wp-waterfall-shapes`

#### When to Use It & How to Approach Problems with It

1. **Mark the important moment first.** Where does the main content appear? Everything to the right of it does not matter today.
2. **Walk backwards.** Which file did the browser need for that moment? Who told it about that file? And who told it about that one?
3. **Count the steps of the staircase.** Each step costs at least one round trip.
4. **Remove a step, or start it earlier.** Only then make single files smaller.

This walk backwards finds the **critical chain**, the longest line of dependencies before the main content.

```javascript
// Who told the browser about each file, and how long did it take?
const files = {
    "index.html": { from: null, ms: 200 },
    "app.css": { from: "index.html", ms: 150 },
    "theme.css": { from: "app.css", ms: 120 },     // @import inside app.css
    "brand.woff2": { from: "theme.css", ms: 180 }, // @font-face inside theme.css
    "logo.svg": { from: "index.html", ms: 60 },
};
const chain = (name) => (name ? [...chain(files[name].from), name] : []);
const endTime = (name) => chain(name).reduce((sum, f) => sum + files[f].ms, 0);

console.log(chain("brand.woff2").join(" > "));  // index.html > app.css > theme.css > brand.woff2
console.log(endTime("brand.woff2"), "ms, but the font alone needs", files["brand.woff2"].ms);
// 650 ms, but the font alone needs 180
```

- **Strength — You see causes, not only numbers.** The staircase shows who is waiting for whom.
- **Weakness — It is only one visit.** One device, one network, one moment. Compare with real users later.

> **Warning**
>
> Switch on "Disable cache" and a slow network profile in the Network panel. On a fast line all bars look equally short and you learn nothing.

> **Tip**
>
> Add the *Priority*, *Initiator* and *Protocol* columns to the Network panel. "Initiator" answers the question "who told you about this file?" with one click.

### Questions

1. A product page shows its photo after 2.1 seconds. Shorten the chain

```text
index.html   0 -  300 ms
app.js     300 -  900 ms   (runs until 1100 ms, then asks the API)
/api/item 1100 - 1500 ms   (contains the URL of the photo)
photo.avif 1500 - 2100 ms
```

#### 1. Make the Files Smaller **Saves 0.3 s, keeps the stairs**

The first idea is to compress the script and the photo. It helps, but all four steps still wait for each other.

```javascript
// Approach: same staircase, shorter bars.
const stairs = [["html", 300], ["app.js", 600], ["run js", 200], ["api", 400], ["photo", 600]];
const total = (steps) => steps.reduce((sum, [, ms]) => sum + ms, 0);
console.log("before:", total(stairs), "ms");  // before: 2100 ms

const smaller = stairs.map(([name, ms]) => [name, name === "app.js" ? 450 : name === "photo" ? 450 : ms]);
console.log("smaller files:", total(smaller), "ms");  // smaller files: 1800 ms
// Trade-off: safe and simple, but the number of steps is unchanged.
```

#### 2. Remove Steps from the Chain **Saves 1.2 s, needs a server change**

Ask: why does the photo have to wait for JavaScript? It does not. The server knows the product, so it can write the `<img>` directly into the HTML. Then the browser finds it while it reads the page.

```javascript
// Approach: the photo hangs directly on the HTML.
const chain = [["html", 300], ["photo", 600]];
console.log("img in the HTML:", chain.reduce((sum, [, ms]) => sum + ms, 0), "ms");  // img in the HTML: 900 ms
// app.js still loads, but nobody waits for it to see the photo.
// Trade-off: the server must render the product (topic 40), and that is more work than compressing files.
```

> **Interactive animation:** `q-flatten-chain`

2. Read a waterfall: what do you fix first?

```text
index.html    wait 900, download 40
style.css     wait  60, download 30
hero.jpg      wait  60, download 1400  (2.8 MB)
chat.js       wait  80, download 700   (starts after everything else)
```

#### 1. Rank by What the Visitor Waits For **Follow the critical chain only**

Not every long bar is a problem. Follow the chain to the hero image, and ignore files that start afterwards. Then compare the parts of that chain.

```javascript
// Approach: only the parts on the way to the main content are candidates.
const critical = [
    { what: "server time of index.html", ms: 900, fix: "cache or speed up the server" },
    { what: "style.css", ms: 90, fix: "fine" },
    { what: "download of hero.jpg", ms: 1400, fix: "resize, AVIF" },
];
const ranked = [...critical].sort((a, b) => b.ms - a.ms);
ranked.forEach((p, i) => console.log(`${i + 1}. ${p.what}: ${p.ms} ms -> ${p.fix}`));
// 1. download of hero.jpg: 1400 ms -> resize, AVIF
// 2. server time of index.html: 900 ms -> cache or speed up the server
// 3. style.css: 90 ms -> fine
// chat.js takes 780 ms, but nobody waits for it, so it is not on the list.
```

> **Interactive animation:** `q-rank-waterfall`

<a id="4-core-web-vitals"></a>

## 4. Core Web Vitals: LCP, INP & CLS

### Theory

- **LCP** `good up to 2.5 s` <!-- good -->
- **INP** `good up to 200 ms` <!-- good -->
- **CLS** `good up to 0.1` <!-- good -->
- **Judged At** `75th percentile` <!-- ok -->

**Core Web Vitals** are three numbers from Google that describe what a visitor feels. Each one covers one kind of experience, and all three are measured with real visitors.

1. **LCP, Largest Contentful Paint: loading.** When did the largest image or text block in the visible area appear? Usually that is the photo or the headline people came for.
2. **INP, Interaction to Next Paint: responsiveness.** After a click, tap or key press, how long until the screen changes? It looks at the whole visit and reports one of the slowest interactions.
3. **CLS, Cumulative Layout Shift: stability.** How much did visible things move without the user asking for it? It has no unit. 0 means that nothing jumped.

```text
Example 1: The limits

            good         needs improvement        poor
  LCP   |----------- 2.5 s ------------- 4.0 s ----------->
  INP   |----------- 200 ms ------------ 500 ms ---------->
  CLS   |----------- 0.1 --------------- 0.25 ------------>
```

#### How a Page Passes

1. Take all real visits of the last 28 days, separately for mobile and desktop.
2. For each metric, find the value at the **75th percentile**: 75% of the visits were at least this good.
3. The page passes if **all three** values are in the green range.

#### Two Helpers That Are Not Core

1. **TTFB** (Time to First Byte): good up to 0.8 s. It is a part of LCP.
2. **FCP** (First Contentful Paint): the first text or image of any kind, good up to 1.8 s.

> **Analogy** 🎬
>
> **Picture it — a theatre evening**
>
> LCP: when does the curtain go up? INP: how fast does the actor react when a colleague speaks? CLS: does the stage keep moving under their feet? You need all three for a good evening, and one cannot make up for another.

> **Interactive animation:** `wp-vitals-page`

#### When to Use It & How to Approach Problems with It

1. **LCP is red?** Look at server time, late discovery and big images ([topics 6 to 12](#6-critical-path)).
2. **INP is red?** Look at long JavaScript tasks ([topic 13](#13-main-thread)).
3. **CLS is red?** Look for images without size, late banners and fonts ([topic 14](#14-layout-stability)).
4. **All three are red?** Start with LCP. Slow loading usually makes the other two worse.

```javascript
// The official limits as a function.
const limits = { LCP: [2500, 4000], INP: [200, 500], CLS: [0.1, 0.25], FCP: [1800, 3000], TTFB: [800, 1800] };
function rate(metric, value) {
    const [good, poor] = limits[metric];
    return value <= good ? "good" : value <= poor ? "needs improvement" : "poor";
}
console.log(rate("LCP", 2500), "|", rate("INP", 340), "|", rate("CLS", 0.31));
// good | needs improvement | poor
```

- **Strength — They measure people.** A fast server with a slow page does not pass.
- **Strength — Everybody knows them.** Developers, managers and SEO experts talk about the same three numbers.
- **Weakness — They do not see everything.** A stuttering animation or a slow search result page inside an app can be invisible to them.
- **Weakness — They change slowly.** The 28-day window means that you wait for weeks to see the full effect of a fix.

> **Warning**
>
> INP replaced the older metric FID in March 2024. If an article tells you to improve FID, it is out of date.

> **Interview**
>
> "Do Core Web Vitals influence Google ranking?" Yes, they are one signal among many, and good content matters more. The better reason to improve them is that visitors stay.

### Questions

1. Which element is the LCP element?

```text
Visible area: 400 x 800 px
  headline text      360 x  80
  product photo      400 x 400
  background video   400 x 800, opacity 0
  price              120 x  40
  second photo       400 x 600, starts at y = 700
```

#### 1. Compare the Visible Areas **Only what is on the screen counts**

Picture a window frame and measure only what you can see through it. Invisible elements do not count, and a big element that is mostly below the frame counts only with its visible part.

```javascript
// Approach: visible width x visible height, and skip what nobody can see.
const screen = { w: 400, h: 800 };
const items = [
    { name: "headline", w: 360, h: 80, y: 40 },
    { name: "product photo", w: 400, h: 400, y: 140 },
    { name: "background video", w: 400, h: 800, y: 0, opacity: 0 },
    { name: "price", w: 120, h: 40, y: 560 },
    { name: "second photo", w: 400, h: 600, y: 700 },
];
const visible = (e) => (e.opacity === 0 ? 0 : e.w * Math.max(0, Math.min(e.y + e.h, screen.h) - Math.max(e.y, 0)));
const ranked = items.map((e) => ({ name: e.name, area: visible(e) })).sort((a, b) => b.area - a.area);
console.log(ranked.map((e) => `${e.name}: ${e.area}`).join("\n"));
// product photo: 160000
// second photo: 40000
// headline: 28800
// price: 4800
// background video: 0
// The product photo wins. The second photo is larger, but only 100 px of it are visible.
```

- **Tip:** you do not need to calculate this in real life. The *Performance* panel in Chrome shows the LCP element when you hover over the metric.

> **Interactive animation:** `q-lcp-element`

2. Does this page pass?

```text
Eight visits:  LCP (s)   1.4  1.6  1.9  2.0  2.2  2.4  3.9  5.0
               INP (ms)   40   60   80   90  120  150  240  700
               CLS      0.00 0.00 0.01 0.02 0.05 0.12 0.18 0.30
```

#### 1. Find p75 for Each Metric **All three must be good**

Sort each row and take the visit at position 75%: with eight visits this is number six. Then compare with the limits. One red number is enough to fail.

```javascript
// Approach: p75 per metric, then the weakest one decides.
const visits = {
    LCP: [1.4, 1.6, 1.9, 2.0, 2.2, 2.4, 3.9, 5.0],
    INP: [40, 60, 80, 90, 120, 150, 240, 700],
    CLS: [0, 0, 0.01, 0.02, 0.05, 0.12, 0.18, 0.3],
};
const good = { LCP: 2.5, INP: 200, CLS: 0.1 };
const p75 = (list) => [...list].sort((a, b) => a - b)[Math.ceil(0.75 * list.length) - 1];

const result = Object.keys(visits).map((m) => ({ m, value: p75(visits[m]), ok: p75(visits[m]) <= good[m] }));
result.forEach((r) => console.log(r.m, r.value, r.ok ? "good" : "not good"));
// LCP 2.4 good
// INP 150 good
// CLS 0.12 not good
console.log("passes:", result.every((r) => r.ok));  // passes: false
// Trade-off: p75 ignores the worst quarter. Look at p95 too if those visitors matter to you.
```

> **Interactive animation:** `q-p75`

<a id="5-lab-field"></a>

## 5. Measuring: Lab & Field

### Theory

- **Lab** `One test, repeatable` <!-- good -->
- **Field** `Real visitors` <!-- great -->
- **Lab Tools** `DevTools, Lighthouse` <!-- good -->
- **Field Tools** `CrUX, own monitoring` <!-- great -->

There are two ways to measure a page, and you need both.

1. **Lab data:** a tool opens the page once, on a defined device and network. You can repeat it, change one thing and compare.
2. **Field data:** real visitors report their numbers, with all their different phones, networks and habits. This is also called **RUM** (Real User Monitoring).
3. **The field tells you what is wrong and for whom.** The lab tells you why.
4. **When they disagree, the field is right.** It shows what really happened.

#### The Tools

1. **PageSpeed Insights** shows both: field data at the top, a Lighthouse test below. Start here.
2. **CrUX** (Chrome User Experience Report) is Google's public field data for popular sites, collected from Chrome users.
3. **Lighthouse** tests a page in the lab and lists possible improvements. It is part of Chrome and also runs on the command line.
4. **DevTools, Performance panel** records every step of loading and reacting. Use it to find the cause.
5. **WebPageTest** runs a test from other cities and on real devices, and shows detailed waterfalls.
6. **The `web-vitals` library** measures your own visitors ([topic 35](#35-rum)).

```bash
npx lighthouse https://example.com --view          # test once and open the report
npx lighthouse https://example.com --preset=desktop
npx lighthouse https://example.com --only-categories=performance --output=json --output-path=report.json
```

#### What the Lighthouse Score Means

The score from 0 to 100 is a weighted mix of five lab metrics: **TBT** 30%, **LCP** 25%, **CLS** 25%, **FCP** 10% and **Speed Index** 10%. TBT (Total Blocking Time) stands in for INP, because nobody clicks during a lab test.

```text
Example 1: Lab and field for the same page

  Lighthouse (lab)     LCP 1.9 s   score 96   "all green"
  CrUX p75 (field)     LCP 3.4 s              "needs improvement"

  Possible reasons: slower phones, far countries, logged-in pages,
  cookie banner only for real users, a personal offer as the LCP image
```

> **Analogy** 🎬
>
> **Picture it — a car**
>
> The test track is the lab: same route, same weather, exact numbers. The road is the field: rain, traffic, four passengers. You use the track to compare two engines and the road to find out what drivers need.

> **Interactive animation:** `wp-lab-field`

#### When to Use It & How to Approach Problems with It

1. **Start in the field.** Which page and which metric is worst for many people?
2. **Reproduce it in the lab.** Slow down CPU and network until you see the same problem.
3. **Find the cause** with a recording, change one thing, measure again.
4. **Go back to the field** and check that visitors notice it.

A single lab run is not a result. The numbers move by 10% or more between runs, so run it several times and use the **median**, the middle value.

```javascript
// Five Lighthouse runs of the same unchanged page (LCP in ms).
const runs = [2140, 2010, 3480, 2090, 2060];
const median = (list) => [...list].sort((a, b) => a - b)[Math.floor(list.length / 2)];
const mean = (list) => list.reduce((a, b) => a + b) / list.length;

console.log("mean:", mean(runs), "median:", median(runs));  // mean: 2356 median: 2090
// One bad run pulls the mean up by almost 300 ms. The median does not care.
```

- **Strength — Lab tests work before the release.** You can test a page that has no visitors yet.
- **Strength — Field data cannot be argued away.** It is what people had.
- **Weakness — Lab tests are easy to please.** A score of 100 on a page that nobody visits is worth nothing.
- **Weakness — CrUX needs traffic.** Small sites have no data there and must measure on their own.

> **Warning**
>
> Do not test in a window with browser extensions. They run their own scripts in your page. Use an incognito window or a fresh profile.

> **Tip**
>
> On your own machine, set "4x slowdown" for the CPU and "Slow 4G" for the network. That is closer to an average visitor than your normal setup.

### Questions

1. Calculate a Lighthouse score by hand

```text
Scores of the single metrics (0 to 1):
  FCP 0.95    Speed Index 0.90    LCP 0.60    TBT 0.40    CLS 1.00
```

#### 1. Weighted Average **Weights 10, 10, 25, 30, 25**

Multiply each metric score by its weight and add everything up. Then ask the useful question: which metric costs the most points? That is weight multiplied by what is missing.

```javascript
// Approach: weighted sum, then points lost per metric.
const weights = { FCP: 10, SI: 10, LCP: 25, TBT: 30, CLS: 25 };
const scores = { FCP: 0.95, SI: 0.9, LCP: 0.6, TBT: 0.4, CLS: 1 };

const total = Object.keys(weights).reduce((sum, m) => sum + weights[m] * scores[m], 0);
console.log("score:", total);  // score: 70.5
const lost = Object.keys(weights).map((m) => [m, +(weights[m] * (1 - scores[m])).toFixed(1)]);
console.log("points lost:", Object.fromEntries(lost.sort((a, b) => b[1] - a[1])));
// points lost: { TBT: 18, LCP: 10, SI: 1, FCP: 0.5, CLS: 0 }
// Trade-off: good for finding where to look. Do not make the score itself the goal, visitors never see it.
```

> **Interactive animation:** `q-lighthouse-score`

2. Lab green, field red: find the reason

```text
Lighthouse mobile LCP: 1.8 s     Field p75 LCP: 3.6 s
Field data by group:   phone/IN 5.2 s, phone/DE 2.3 s, desktop/IN 2.9 s, desktop/DE 1.5 s
```

#### 1. Split the Field Data Until One Group Stands Out **Segment, then reproduce**

Never argue about which tool is right. Split the visits by device, country, login and page type, until you find a group that explains the number. Then copy its conditions in the lab.

```javascript
// Approach: compare the groups along each axis separately.
const groups = [
    { device: "phone", country: "IN", lcp: 5.2 }, { device: "phone", country: "DE", lcp: 2.3 },
    { device: "desktop", country: "IN", lcp: 2.9 }, { device: "desktop", country: "DE", lcp: 1.5 },
];
for (const axis of ["device", "country"]) {
    const values = [...new Set(groups.map((g) => g[axis]))];
    const avg = values.map((v) => {
        const part = groups.filter((g) => g[axis] === v);
        return `${v} ${(part.reduce((s, g) => s + g.lcp, 0) / part.length).toFixed(2)} s`;
    });
    console.log(`${axis}: ${avg.join(", ")}`);
}
// device: phone 3.75 s, desktop 2.20 s
// country: IN 4.05 s, DE 1.90 s
// Both matter, and country matters more: distance to the server. Next test: from India, on a mid-range phone.
```

- **Tip:** the other usual suspects are cookie banners, A/B test scripts and logged-in pages. The lab robot often sees none of them.

> **Interactive animation:** `q-lab-vs-field`

<a id="unit-2"></a>

## Unit 2 — Loading Faster

The seven fixes that help most pages: unblock the first paint, send fewer bytes, reuse what is already there, and move the server closer.

---

<a id="6-critical-path"></a>

## 6. The Critical Rendering Path: CSS, async & defer

### Theory

- **CSS** `Blocks painting` <!-- ok -->
- **Plain Script** `Blocks parsing` <!-- bad -->
- **defer** `Runs after parsing, in order` <!-- great -->
- **async** `Runs when it arrives` <!-- good -->

The **critical rendering path** is everything the browser must finish before it can paint the first pixel. It needs the HTML it has read so far and *all* stylesheets it knows about. Anything that delays these two delays the first paint.

1. **CSS blocks rendering.** The browser waits for stylesheets, because otherwise it would show an ugly unstyled page and then repaint everything.
2. **A normal `<script src>` in the head blocks parsing.** The browser stops reading the HTML, loads the script, runs it, and only then goes on. A script could change the page with `document.write`, so it has to wait.
3. **Scripts also wait for CSS.** A script may ask for styles, so it runs only after the stylesheets above it have arrived.
4. **The preload scanner helps.** While the parser is blocked, a second, simple reader looks ahead in the HTML and already requests the files it finds there.

#### Four Ways to Load a Script

```text
Example 1: What happens to HTML parsing?

  <script>           HTML ====|  load  | run |=====
  <script async>     HTML =========| run |=========      loads next to it, runs at once
  <script defer>     HTML =====================| run     loads next to it, runs at the end
  type="module"      HTML =====================| run     like defer, by default
```

1. **`defer`** is the best default for your own code. The order is kept, and the DOM is complete when it runs.
2. **`async`** is for scripts that need nobody and are needed by nobody, such as analytics. The order is random.
3. **`type="module"`** behaves like `defer`.

```html
<head>
    <link rel="stylesheet" href="/app.css">
    <!-- Loaded always, but it does not block the screen: the condition does not match -->
    <link rel="stylesheet" href="/print.css" media="print">
    <script defer src="/app.js"></script>
    <script async src="https://stats.example/s.js"></script>
</head>
```

> **Analogy** 🎬
>
> **Picture it — painting a room**
>
> You cannot hang pictures before the paint is on the wall, so CSS has to be there first. A normal script is a visitor who stands in the door and stops everybody. `defer` means: please wait outside until the room is ready.

> **Interactive animation:** `wp-script-loading`

#### When to Use It & How to Approach Problems with It

1. **Is the first paint much later than the first byte?** Open the waterfall and mark everything that arrives before the first paint.
2. **Give every script `defer` or `async`.** This is often the biggest win for the smallest change.
3. **Split the CSS.** Load the styles that this page needs, and no others. Avoid `@import`, because it creates a staircase.
4. **Small site, very slow network?** Put the few styles for the first screen directly into the HTML (**critical CSS**) and load the rest later.

- **Strength — Big effect, small change.** One word in the HTML can save a second.
- **Weakness — Inline CSS is not cached.** It travels again with every page, so keep it small (about 14 KB for the whole first answer, see [topic 17](#17-connection-cost)).

> **Warning**
>
> `defer` and `async` only work with `src`. A classic inline script always runs immediately.

> **Tip**
>
> Lighthouse lists "Render blocking requests". Every entry there is a file between your visitor and the first pixel.

### Questions

1. When does this page paint, and how do you make it faster?

```text
HTML arrives at 200 ms and names:
  app.css     loads 150 ms
  vendor.js   loads 400 ms, runs 100 ms   <script src> in the head
  app.js      loads 200 ms, runs  50 ms   <script src> in the head
```

#### 1. Follow the Blocking Scripts **Paint after 750 ms**

All files start together, thanks to the preload scanner. But the scripts must run in order before the parser reaches the body, and there is nothing to paint without a body.

```javascript
// Approach: walk through the head like the parser does.
const html = 200;
const css = html + 150;
let parser = html;
for (const { load, run } of [{ load: 400, run: 100 }, { load: 200, run: 50 }]) {
    const ready = Math.max(parser, html + load, css); // wait for the file and for the CSS
    parser = ready + run;
}
console.log("body is parsed at", parser, "- first paint after that");
// body is parsed at 750 - first paint after that
```

#### 2. Defer Both Scripts **Paint after 350 ms**

With `defer` the parser passes the scripts and reaches the body at once. Only the CSS is left on the critical path. The scripts still arrive and run in the right order.

```javascript
// Approach: only the stylesheet blocks the paint.
const html = 200, css = html + 150;
console.log("first paint:", css);  // first paint: 350
const vendor = Math.max(css, html + 400) + 100;
const app = Math.max(vendor, html + 200) + 50;
console.log("scripts finished:", app);  // scripts finished: 750
// Trade-off: the page is visible before it can react. Keep the scripts small so that this gap stays short.
```

> **Interactive animation:** `q-defer`

2. `async` breaks the page sometimes. Why only sometimes?

```text
<script async src="library.js"></script>     big file
<script async src="app.js"></script>         small file, uses the library
Error in 30% of the visits: "library is not defined"
```

#### 1. Try Every Order of Arrival **A race between two files**

`async` scripts run in the order in which they arrive. If the big file is in the cache, it wins and everything works. If not, the small one runs first. Bugs that appear only sometimes are often races like this one.

```javascript
// Approach: simulate both orders of arrival.
function run(arrivals, mode) {
    const order = mode === "defer" ? ["library", "app"] : [...arrivals].sort((a, b) => a.at - b.at).map((s) => s.name);
    let libraryReady = false;
    for (const name of order) {
        if (name === "library") libraryReady = true;
        else if (!libraryReady) return "error: library is not defined";
    }
    return "works";
}
const cached = [{ name: "library", at: 5 }, { name: "app", at: 60 }];
const fresh = [{ name: "library", at: 400 }, { name: "app", at: 90 }];
console.log("async, cached:", run(cached, "async"));  // async, cached: works
console.log("async, fresh: ", run(fresh, "async"));  // async, fresh:  error: library is not defined
console.log("defer, fresh: ", run(fresh, "defer"));  // defer, fresh:  works
// Rule: needs another script -> defer. Needs nobody -> async.
```

> **Interactive animation:** `q-async-race`

<a id="7-compression"></a>

## 7. Minification & Compression

### Theory

- **Minify** `Remove what only people need` <!-- good -->
- **gzip** `Everywhere` <!-- ok -->
- **Brotli** `Better for text` <!-- great -->
- **Never** `Compress a JPEG again` <!-- bad -->

Text files such as HTML, CSS, JavaScript, JSON and SVG contain many repeated parts. Two steps make them smaller, and you want both.

1. **Minification** happens in the build. It removes spaces and comments and shortens local names. The result is still valid code.
2. **Compression** happens on the server or in the build. It replaces repetitions with short references. The browser unpacks the file automatically.
3. **They agree in the headers.** The browser sends `Accept-Encoding: gzip, br, zstd`, and the server answers with `Content-Encoding: br`.
4. **Images, video and WOFF2 fonts are already compressed.** Compressing them again costs time and saves nothing.

#### Try It

```javascript
import { gzipSync, brotliCompressSync } from "node:zlib";
import { transformSync } from "esbuild";

// A typical piece of source code, repeated with small differences.
const source = Array.from({ length: 200 }, (_, i) => `
// Handler number ${i}: shows the price for the selected product
function updateProductPrice${i}(selectedProduct, customerCountry) {
    const priceElement = document.querySelector(".price-${i}");
    priceElement.textContent = formatPrice(selectedProduct.price, customerCountry);
}`).join("\n");

const minified = transformSync(source, { minify: true }).code;
const kb = (data) => (Buffer.byteLength(data) / 1024).toFixed(1).padStart(5) + " KB";
console.log("source:           ", kb(source));  // source:             54.6 KB
console.log("minified:         ", kb(minified));  // minified:           22.8 KB
console.log("minified + gzip:  ", kb(gzipSync(minified)));  // minified + gzip:     1.2 KB
console.log("minified + Brotli:", kb(brotliCompressSync(minified)));  // minified + Brotli:   0.6 KB
```

This example repeats itself a lot, so the savings are extreme. For normal JavaScript expect about 30% of the original size with gzip and another 10 to 20% less with Brotli.

> **Analogy** 🎬
>
> **Picture it — packing a suitcase**
>
> Minifying means leaving things at home that you do not need. Compressing means rolling the clothes tightly. Photos are already pressed flat, so rolling them does not help.

> **Interactive animation:** `wp-compress-steps`

#### When to Use It & How to Approach Problems with It

1. **Check it first.** In the Network panel the *Size* column shows two numbers: what was transferred and what was unpacked. If they are equal for a JavaScript file, compression is off.
2. **Static files?** Compress them once in the build with the highest level.
3. **Dynamic answers such as HTML and JSON?** Use a middle level, because the server compresses while the visitor waits.
4. **Still too big?** Then the answer is not better compression but less code ([topic 11](#11-js-cost)).

```bash
# Which encoding does a server use?
curl -sI -H 'Accept-Encoding: br, gzip' https://example.com/app.js | grep -i content-encoding
# content-encoding: br
```

- **Strength — Almost free.** One setting on the server or CDN, and every text file shrinks.
- **Weakness — It only makes the download shorter.** The browser still unpacks, reads and runs the full amount of JavaScript.

> **Warning**
>
> Tiny files can get larger, because each compressed file has a small header. Most servers skip files below about 1 KB.

### Questions

1. Why does compressing the JPEG not help?

#### 1. Measure Both Kinds of Data **Repetition is what gets removed**

Compression looks for things that repeat. Text repeats all the time. The bytes of a JPEG look like random numbers, because the repetitions were removed when the image was saved. Test this with text and with bytes that look random.

```javascript
// Approach: compress repeating data and random-looking data of the same size.
import { gzipSync } from "node:zlib";
import { createHash } from "node:crypto";

const text = Buffer.from('<li class="product"><a href="/p/1">Shoe</a></li>\n'.repeat(200));
let bytes = Buffer.alloc(0); // stands for a JPEG: no visible pattern
for (let i = 0; bytes.length < text.length; i++) bytes = Buffer.concat([bytes, createHash("sha256").update(`${i}`).digest()]);
bytes = bytes.subarray(0, text.length);

const share = (data) => `${data.length} -> ${gzipSync(data).length} bytes`;
console.log("text:", share(text));  // text: 9800 -> 114 bytes
console.log("JPEG-like:", share(bytes));  // JPEG-like: 9800 -> 9823 bytes
// The second one even grew by a few bytes, and the server still had to work for it.
```

> **Interactive animation:** `q-compress-jpeg`

2. A 900 KB script: which step saves how much?

```text
Connection: 1.6 Mbit/s (slow 4G), that is 200 KB per second.
source 900 KB -> minified 420 KB -> gzip 130 KB -> Brotli 112 KB
```

#### 1. Turn Bytes into Waiting Time **KB divided by KB per second**

Sizes alone do not say what a visitor feels. Convert them to seconds on a slow connection, and you see where the big steps are and where you can stop.

```javascript
// Approach: seconds on the wire for every step.
const steps = { source: 900, minified: 420, gzip: 130, brotli: 112 };
const kbPerSecond = (1.6 * 1000) / 8;
let previous;
for (const [name, kb] of Object.entries(steps)) {
    const seconds = kb / kbPerSecond;
    console.log(name.padEnd(9), seconds.toFixed(2), "s", previous ? `saves ${(previous - seconds).toFixed(2)} s` : "");
    previous = seconds;
}
// source    4.50 s
// minified  2.10 s saves 2.40 s
// gzip      0.65 s saves 1.45 s
// brotli    0.56 s saves 0.09 s
// The first two steps are essential. gzip to Brotli is a small bonus here: take it if it is one switch.
```

> **Interactive animation:** `q-bytes-to-seconds`

<a id="8-http-caching"></a>

## 8. HTTP Caching Basics

### Theory

- **Fastest Request** `The one you never send` <!-- great -->
- **Files with a Hash** `max-age=31536000, immutable` <!-- great -->
- **HTML** `no-cache` <!-- good -->
- **Private Data** `no-store` <!-- ok -->

A **cache** keeps a copy of a file so that nobody has to load it again. The header `Cache-Control` tells the browser how long it may use its copy without asking.

1. **Fresh:** the copy is younger than `max-age`. The browser uses it at once, without any request.
2. **Stale:** the copy is too old. The browser asks: "Is my version still good?"
3. **Revalidation:** it sends the fingerprint of its copy (`If-None-Match` with the **ETag**). If nothing changed, the server answers `304 Not Modified` without the content.
4. **No header at all** is a bad idea: the browser guesses a duration.

#### The Recipe That Fits Almost Every Site

```text
Example 1: Two kinds of files, two rules

  /app.3f9a1c.js     Cache-Control: max-age=31536000, immutable
                     The name contains a hash of the content.
                     New content = new name, so the old copy can live for a year.

  /index.html        Cache-Control: no-cache
                     Keep a copy, but ask every time before you use it.
                     It always points to the newest file names.
```

1. **`no-cache` does not mean "do not store".** It means "ask before you use it". The word for not storing is `no-store`.
2. **`private`** is for pages of one user. Only the browser may keep them, no shared cache in between.
3. **Build tools create the hash names for you.**

> **Analogy** 🎬
>
> **Picture it — milk in the fridge**
>
> `max-age` is the date on the bottle: before that date you drink without thinking. After it you smell first (revalidation). If it is still good, you keep it (304). `no-store` means you never put it into the fridge.

> **Interactive animation:** `wp-cache-flow`

#### When to Use It & How to Approach Problems with It

1. **Second visit as slow as the first?** Look for files without `Cache-Control` or with a tiny `max-age`.
2. **Visitors see old versions after a release?** A file without a hash in its name has a long `max-age`. You cannot call those copies back.
3. **For every response ask two questions:** can the content behind this URL change? May other people see it?

```javascript
// The two questions as a function.
function cacheControl({ hashedName, personal, secret }) {
    if (secret) return "no-store";
    if (hashedName) return "public, max-age=31536000, immutable";
    return personal ? "private, no-cache" : "public, no-cache";
}
console.log("app.3f9a1c.js ->", cacheControl({ hashedName: true }));
// app.3f9a1c.js -> public, max-age=31536000, immutable
console.log("index.html    ->", cacheControl({}));  // index.html    -> public, no-cache
console.log("my account    ->", cacheControl({ personal: true }));  // my account    -> private, no-cache
console.log("bank details  ->", cacheControl({ secret: true }));  // bank details  -> no-store
```

- **Strength — Repeat visits become almost free.** No request is faster than a fast request.
- **Weakness — First visits do not profit.** New visitors have an empty cache, and storage on phones gets cleaned up.

> **Warning**
>
> Never give HTML a long `max-age`. If a release is broken, the browsers of your visitors keep the broken page, and you cannot reach them.

### Questions

1. How many requests and bytes does the second visit need?

```text
index.html   20 KB   no-cache, unchanged
app.<hash>.js 200 KB  max-age=1 year
photo.jpg    300 KB  no Cache-Control, but an ETag (the browser asks again)
api/cart       2 KB  no-store
```

#### 1. Go Through the States **Fresh, stale or never stored**

For each file ask: is there a copy? Is it still fresh? If not, did it change? The answers lead to nothing, a tiny 304 answer, or a full download.

```javascript
// Approach: one decision per file, in the same order as the browser.
const files = [
    { name: "index.html", kb: 20, rule: "no-cache", changed: false },
    { name: "app.<hash>.js", kb: 200, rule: "fresh" },
    { name: "photo.jpg", kb: 300, rule: "no-cache", changed: false },
    { name: "api/cart", kb: 2, rule: "no-store" },
];
function secondVisit({ kb, rule, changed }) {
    if (rule === "fresh") return { request: 0, kb: 0, how: "from cache" };
    if (rule === "no-store") return { request: 1, kb, how: "200, full download" };
    return changed ? { request: 1, kb, how: "200, full download" } : { request: 1, kb: 0.3, how: "304, only headers" };
}
let requests = 0, bytes = 0;
for (const f of files) {
    const r = secondVisit(f);
    requests += r.request; bytes += r.kb;
    console.log(f.name.padEnd(14), r.how);
}
console.log(requests, "requests,", bytes.toFixed(1), "KB instead of 522 KB");
// index.html     304, only headers
// app.<hash>.js  from cache
// photo.jpg      304, only headers
// api/cart       200, full download
// 3 requests, 2.6 KB instead of 522 KB
// Still improvable: give the photo a name with a hash and a long max-age, and save its round trip too.
```

> **Interactive animation:** `q-second-visit`

2. After the release some visitors see a broken page

```text
Monday:   index.html (max-age=86400) points to app.js?v=1
Tuesday:  new index.html and new app.js, the old files are deleted
Reports:  "The buttons are dead", "works after Ctrl+F5"
```

#### 1. Shorten max-age **Fewer broken visits, not zero**

With ten minutes instead of a day the wrong period gets shorter. But the mistake stays: the HTML and the script can come from two different releases.

```javascript
// Approach: how long can a visitor hold old HTML after the release?
const worstCase = (maxAgeSeconds) => `${maxAgeSeconds / 60} minutes`;
console.log("max-age=86400:", worstCase(86400));  // max-age=86400: 1440 minutes
console.log("max-age=600:  ", worstCase(600));  // max-age=600:   10 minutes
```

#### 2. Hash the Names, Ask for the HTML **Always one consistent release**

Give each version of a file its own name and never change a published file. The HTML is checked on every visit and decides which release the visitor gets. Keep the old files on the server for some time, for people who still have the old page open.

```javascript
// Approach: the name follows from the content.
import { createHash } from "node:crypto";
const publish = (content) => `app.${createHash("sha256").update(content).digest("hex").slice(0, 6)}.js`;

console.log("Monday: ", publish("console.log('v1')"));  // Monday:  app.fc787e.js
console.log("Tuesday:", publish("console.log('v2')"));  // Tuesday: app.a23d0f.js
console.log("Undo:   ", publish("console.log('v1')"));  // Undo:    app.fc787e.js
// Going back to the old version gives the old name again, and that file may still be in many caches.
// Trade-off: the server keeps several releases. Storage is cheap.
```

> **Interactive animation:** `q-broken-release`

<a id="9-images"></a>

## 9. Images: Format, Size & Loading

### Theory

- **Modern Formats** `AVIF, WebP` <!-- great -->
- **Right Size** `srcset + sizes` <!-- great -->
- **Below the Fold** `loading="lazy"` <!-- good -->
- **Main Image** `Never lazy` <!-- bad -->

Images are the heaviest part of most pages, and the LCP element is an image on most of them. Four questions solve nearly every image problem.

1. **Is the format modern?** AVIF is usually the smallest, WebP is next, and JPEG is the fallback. All current browsers can show AVIF and WebP. Use SVG for logos and icons.
2. **Is the size right?** A 4000 px photo in a 400 px box wastes about 99% of its pixels.
3. **Is it loaded at the right time?** The main image early, everything below the visible area later.
4. **Is the space reserved?** `width` and `height` in the HTML prevent the page from jumping ([topic 14](#14-layout-stability)).

#### Let the Browser Choose the File

You offer several widths, and you tell the browser how wide the image will be on the page. The browser knows the screen and picks one.

```html
<picture>
    <source type="image/avif"
            srcset="shoe-400.avif 400w, shoe-800.avif 800w, shoe-1600.avif 1600w"
            sizes="(min-width: 900px) 50vw, 100vw">
    <img src="shoe-800.jpg" width="800" height="600" alt="Red running shoe"
         srcset="shoe-400.jpg 400w, shoe-800.jpg 800w, shoe-1600.jpg 1600w"
         sizes="(min-width: 900px) 50vw, 100vw"
         fetchpriority="high">
</picture>

<!-- Further down the page -->
<img src="review.avif" width="400" height="300" alt="Customer photo" loading="lazy">
```

1. **`400w`** says: this file is 400 pixels wide.
2. **`sizes`** says: from 900 px window width the image takes half of the window, otherwise all of it.
3. **`fetchpriority="high"`** moves the main image forward in the queue.
4. **`loading="lazy"`** waits until the visitor scrolls near the image.

> **Analogy** 🎬
>
> **Picture it — a print shop**
>
> Nobody prints a poster to use it as a passport photo. `srcset` is the price list with all print sizes, `sizes` is the size of the frame on the wall, and the browser orders the smallest print that still looks sharp.

> **Interactive animation:** `wp-image-choice`

#### When to Use It & How to Approach Problems with It

1. **Find the largest images** in the Network panel (filter *Img*, sort by size).
2. **Compare the real size with the shown size.** The tooltip in the Elements panel shows both.
3. **Main image:** in the HTML, `fetchpriority="high"`, never `loading="lazy"`.
4. **All others:** `loading="lazy"`, with `width` and `height`.
5. **Many images?** Use an image service or a CDN that resizes and converts them automatically.

- **Strength — Often the biggest saving of all.** Ten minutes of work can remove more bytes than weeks of code cleanup.
- **Weakness — Many files per image.** Three widths times two formats means six files. Let a tool create them.

> **Warning**
>
> `loading="lazy"` on the main image is a very common mistake. The browser must calculate the layout before it knows that the image is visible, and only then does it start loading.

> **Tip**
>
> For a photo, quality 60 to 75 in AVIF or WebP is usually enough. Compare at the real size on a phone, not at 400% zoom.

### Questions

1. Which file does the browser choose?

```text
srcset="s-400 400w, s-800 800w, s-1600 1600w"
sizes="(min-width: 900px) 50vw, 100vw"
A) phone:   390 px wide, 3 device pixels per CSS pixel
B) laptop: 1440 px wide, 1 device pixel per CSS pixel
```

#### 1. Box Width x Pixel Density **Then the next larger file**

First find out how wide the image will be (`sizes`), then multiply by the density of the screen. The browser usually takes the smallest file that is at least this wide.

```javascript
// Approach: needed pixels = CSS width x density.
const files = [400, 800, 1600];
function choose({ viewport, dpr }) {
    const cssWidth = viewport >= 900 ? viewport * 0.5 : viewport;
    const needed = cssWidth * dpr;
    return `needs ${needed} px -> s-${files.find((w) => w >= needed) ?? files.at(-1)}`;
}
console.log("phone: ", choose({ viewport: 390, dpr: 3 }));  // phone:  needs 1170 px -> s-1600
console.log("laptop:", choose({ viewport: 1440, dpr: 1 }));  // laptop: needs 720 px -> s-800
// Surprise: the small phone needs the bigger file. Many sites limit the density to 2, nobody sees the difference.
// The browser may choose differently, for example if a larger file is already in the cache.
```

> **Interactive animation:** `q-srcset`

2. A gallery loads 60 images at once. What do you change?

```text
60 images, 300 KB each (JPEG, 2000 px wide), shown at 300 px.
6 images are visible without scrolling. Most visitors see about 18.
```

#### 1. Only loading="lazy" **18 MB becomes 5.4 MB**

One attribute, and images that nobody looks at are not loaded any more. But each one that is loaded is still far too big.

```javascript
// Approach: load only what is seen.
const images = 60, seen = 18, kb = 300;
console.log("all:", (images * kb) / 1000, "MB");  // all: 18 MB
console.log("lazy:", (seen * kb) / 1000, "MB");  // lazy: 5.4 MB
```

#### 2. Right Size and AVIF Too **About 0.24 MB**

Pixels grow with the *square* of the width. From 2000 px to 600 px (for a screen with double density) leaves 9% of the pixels. A modern format saves about half again.

```javascript
// Approach: multiply three independent savings.
const pixels = (600 / 2000) ** 2;   // width and height both shrink
const avif = 0.5;                    // rough value against JPEG at similar quality
const kb = 300 * pixels * avif;
console.log("per image:", kb.toFixed(1), "KB");  // per image: 13.5 KB
console.log("18 images:", ((18 * kb) / 1000).toFixed(2), "MB");  // 18 images: 0.24 MB
// Trade-off: you need a build step or an image service. The factor for AVIF depends on the photo, so measure it.
```

> **Interactive animation:** `q-gallery`

<a id="10-fonts"></a>

## 10. Web Fonts Without Waiting

### Theory

- **Format** `WOFF2 only` <!-- great -->
- **Safe Default** `font-display: swap` <!-- good -->
- **No Jumping** `font-display: optional` <!-- good -->
- **Cheapest** `System fonts` <!-- great -->

A web font is a file, and text cannot be drawn in that font before the file has arrived. The browser finds fonts very late: it needs the HTML, then the CSS, and then an element that uses the font.

1. **While the font is missing** the browser shows either nothing (invisible text) or a replacement font.
2. **`font-display`** decides which of the two happens.
3. **When the font arrives,** the text is drawn again. If the letters have another width, lines break differently and the page jumps.

```text
Example 1: What font-display does (values from the CSS standard)

  block      | invisible, up to 3 s        | then swap at any time
  swap       | replacement font at once     | then swap at any time
  fallback   | invisible, about 0.1 s       | swap only within about 3 s
  optional   | invisible, about 0.1 s       | no swap: use the font next time
```

#### Four Steps to Fast Fonts

1. **Use few files.** Two weights are usually enough. A **variable font** contains many weights in one file.
2. **Remove letters you do not need** (**subsetting**). A Latin subset has often 15 to 30 KB instead of 100 KB or more.
3. **Host the font yourself.** A second server costs extra connections, and browsers do not share the cache between sites any more.
4. **Tell the browser early** with `preload`, but only for the one or two fonts of the first screen.

```html
<link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
```

```css
@font-face {
    font-family: "Inter";
    src: url("/fonts/inter-latin.woff2") format("woff2");
    font-weight: 100 900;
    font-display: swap;
    unicode-range: U+0000-00FF;
}

/* A system font that takes the same space, so that nothing jumps */
@font-face {
    font-family: "Inter Fallback";
    src: local("Arial");
    size-adjust: 107%;
}

body {
    font-family: "Inter", "Inter Fallback", sans-serif;
}
```

> **Analogy** 🎬
>
> **Picture it — an actor who is late**
>
> `block` keeps the stage dark until the actor arrives. `swap` sends a stand-in and changes them in the middle of the scene. `optional` lets the stand-in finish the play, and the star comes tomorrow.

> **Interactive animation:** `wp-font-display`

#### When to Use It & How to Approach Problems with It

1. **Text appears late?** Check `font-display` and the staircase HTML, CSS, font.
2. **Text jumps?** Adjust the replacement font with `size-adjust`, or use `optional`.
3. **More than about 100 KB of fonts?** Remove weights, then letters.
4. **Do you need a brand font for body text at all?** `system-ui` costs nothing.

- **Strength — Good text is readable at once.** With `swap` nobody waits for a font to read.
- **Weakness — Every font is a compromise.** Early text, no jumping and the brand font on the first visit: you can be sure of only two.

> **Warning**
>
> The `crossorigin` attribute on the font preload is required, even on your own server. Without it the font is loaded twice.

### Questions

1. When can people read, and does the text jump?

```text
The font arrives 1.2 s after the text could be shown for the first time.
```

#### 1. Go Through the Four Values **Two questions per value**

Ask for each value: when is any text visible, and is it exchanged later? The first answer influences FCP and LCP, the second one CLS.

```javascript
// Approach: each value has a hidden phase and a period in which swapping is allowed (seconds).
const rules = {
    block: { hidden: 3, swapUntil: Infinity }, swap: { hidden: 0, swapUntil: Infinity },
    fallback: { hidden: 0.1, swapUntil: 3.1 }, optional: { hidden: 0.1, swapUntil: 0.1 },
};
const fontReady = 1.2;
for (const [name, { hidden, swapUntil }] of Object.entries(rules)) {
    const visible = Math.min(hidden, fontReady);
    const swaps = visible < fontReady && fontReady <= swapUntil;
    console.log(name.padEnd(9), `text at ${visible} s,`, swaps ? "is swapped at 1.2 s" : "no swap");
}
// block     text at 1.2 s, no swap
// swap      text at 0 s, is swapped at 1.2 s
// fallback  text at 0.1 s, is swapped at 1.2 s
// optional  text at 0.1 s, no swap
// Reading matters most: swap. Stability matters most: optional.
```

> **Interactive animation:** `q-font-values`

2. The design uses five font files. Which ones do you keep?

```text
regular 48 KB, italic 50 KB, medium 49 KB, bold 49 KB, black 51 KB
Usage on the page: regular 92%, bold 6%, medium 1.5%, italic 0.5%, black 0%
```

#### 1. Compare Cost and Use **Two files instead of five**

A file that is not used is not loaded by the browser, but one single word in a different weight is enough to load it. Compare the size with the share of text and discuss the rest with the designers.

```javascript
// Approach: keep fonts that carry a visible share of the text.
const fonts = { regular: [48, 92], italic: [50, 0.5], medium: [49, 1.5], bold: [49, 6], black: [51, 0] };
const loaded = Object.entries(fonts).filter(([, [, use]]) => use > 0);
const kept = loaded.filter(([, [, use]]) => use >= 5);
const sum = (list) => list.reduce((s, [, [kb]]) => s + kb, 0);
console.log("loaded today:", sum(loaded), "KB");  // loaded today: 196 KB
console.log("keep:", kept.map(([n]) => n).join(", "), "=", sum(kept), "KB");  // keep: regular, bold = 97 KB
// Alternative: one variable font with about 70 KB contains all weights. It pays off from three weights on.
```

> **Interactive animation:** `q-font-diet`

<a id="11-js-cost"></a>

## 11. The Cost of JavaScript & Code Splitting

### Theory

- **Most Expensive Byte** `JavaScript` <!-- bad -->
- **Load Later** `import()` <!-- great -->
- **Split First** `By page` <!-- great -->
- **Find Waste** `Coverage panel` <!-- good -->

100 KB of JavaScript cost much more than 100 KB of image. The image is decoded, and that is it. The script must be downloaded, read, compiled and *run*, mostly on the one thread that also has to answer the visitor.

1. **Download:** depends on the network.
2. **Parse and compile:** depends on the processor.
3. **Run:** depends on the processor and on what the code does. This is usually the largest part.
4. **On a cheap phone, steps 2 and 3 take several times as long** as on your laptop.

#### Three Ways to Send Less

1. **Do not add it.** Many jobs do not need a library any more: `Intl` formats dates and numbers, `<dialog>` shows dialogs, `<details>` opens and closes.
2. **Remove what is not used.** Build tools leave out exports that nobody imports. This is called **tree shaking** ([topic 39](#39-bundles)).
3. **Load it later.** With **code splitting** the first page contains only what it needs. The rest comes when somebody wants it.

```javascript
// Loaded only when somebody opens the editor.
document.querySelector("#edit").addEventListener("click", async () => {
    const { openEditor } = await import("./editor.js"); // the build tool makes a separate file
    openEditor();
});
```

```text
Example 1: One big file or three small ones

  before   home page  [ shared | home | checkout | editor ]  600 KB
  after    home page  [ shared | home ]                      190 KB
           checkout   [ shared | checkout ]                  only 120 KB new
           editor     [ editor ]                             290 KB, on click
```

> **Analogy** 🎬
>
> **Picture it — moving house**
>
> You do not carry everything into the new flat before the first night. Bed and toothbrush come first. The ski equipment stays in storage until winter, and some boxes you should not have packed at all.

> **Interactive animation:** `wp-js-cost`

#### When to Use It & How to Approach Problems with It

1. **Is JavaScript the problem?** Look at TBT in Lighthouse and at the main thread in the Performance panel.
2. **Open the Coverage panel** (DevTools, "Show Coverage"). It shows how much of each file was never used on this page.
3. **Split by page first.** Most frameworks do that for you.
4. **Then split heavy, rarely used parts:** editors, charts, maps, dialogs.
5. **Do not split too finely.** A hundred tiny files compress worse and make new staircases.

- **Strength — Less code helps three times.** Shorter download, less processor time, faster reactions.
- **Weakness — Loading later can be felt.** The first click on "edit" now has to wait for the network.

> **Tip**
>
> Start loading when the pointer touches the button (`pointerenter` or `focus`). Between touching and clicking there are often 100 ms or more, and you get them for free.

> **Warning**
>
> A library that you import in one place for one function can pull in hundreds of KB. Check the size before you install it, not after.

### Questions

1. The same 300 KB as an image and as a script

```text
Network: 200 KB per second
Image:  decoding 8 ms (not on the main thread)
Script (packed 300 KB, unpacked 1 MB): 1 ms compile per 10 KB, 350 ms run, on a laptop
A cheap phone needs 4 times as long for processor work.
```

#### 1. Add Network and Processor **Same download, very different block**

Split the cost into "waiting for the network" and "blocking the main thread". The first part is equal. Only the second part stops the visitor from tapping.

```javascript
// Approach: network time plus blocking time.
const network = (300 / 200) * 1000;
const cost = (slowdown) => ({ network, mainThread: (1000 / 10 + 350) * slowdown });
console.log("image: ", { network, mainThread: 0 });  // image:  { network: 1500, mainThread: 0 }
console.log("laptop:", cost(1));  // laptop: { network: 1500, mainThread: 450 }
console.log("phone: ", cost(4));  // phone:  { network: 1500, mainThread: 1800 }
// On the phone the page ignores taps for 1.8 s after the download is already finished.
```

> **Interactive animation:** `q-image-vs-script`

2. What should be split off?

```text
router 25 KB, used on every page          chart library 180 KB, only on /reports
date picker 60 KB, 8% of visitors use it  product list 40 KB, visible at once
text editor 290 KB, only for staff        icons 12 KB, everywhere
```

#### 1. Two Questions per Part **Needed now? Big enough?**

Ask first: does the visitor need it for the first screen? If yes, it stays. If no, ask: is it big enough that an extra request is worth it? A limit of about 20 to 30 KB is a good start.

```javascript
// Approach: needed at once stays, big and rare goes.
const parts = [
    { name: "router", kb: 25, now: true }, { name: "charts", kb: 180, now: false },
    { name: "date picker", kb: 60, now: false }, { name: "product list", kb: 40, now: true },
    { name: "editor", kb: 290, now: false }, { name: "icons", kb: 12, now: true },
];
const split = parts.filter((p) => !p.now && p.kb >= 25);
const first = parts.filter((p) => !split.includes(p)).reduce((s, p) => s + p.kb, 0);
console.log("load later:", split.map((p) => p.name).join(", "));  // load later: charts, date picker, editor
console.log("first load:", first, "KB instead of", parts.reduce((s, p) => s + p.kb, 0), "KB");
// first load: 77 KB instead of 607 KB
// Trade-off: the date picker now loads on demand. Start it when the field gets the focus.
```

> **Interactive animation:** `q-what-to-split`

<a id="12-cdn-ttfb"></a>

## 12. Time to First Byte & CDNs

### Theory

- **Good TTFB** `up to 800 ms` <!-- good -->
- **Biggest Factor** `Distance x round trips` <!-- bad -->
- **CDN** `Copies near the visitor` <!-- great -->
- **Second Factor** `Server work` <!-- ok -->

**TTFB** contains everything until the first byte of the page arrives: redirects, DNS, connection, distance and server work. Nothing can be shown before, so every millisecond here is added to FCP and LCP.

1. **Redirects** come first and are easy to overlook. `http://` to `https://` to `www.` costs at least one round trip each, often with a new connection.
2. **Distance** counts several times, once per round trip.
3. **Server work** means database queries, templates and calls to other services.

A **CDN** (Content Delivery Network) is a group of servers in many cities. The visitor talks to the nearest one, the **edge**.

1. **Cache hit:** the edge has a copy and answers immediately.
2. **Cache miss:** the edge asks your server (the **origin**), passes the answer on and keeps a copy.
3. **Even without a copy it helps:** the connection is opened with a server nearby, and the edge already has a warm connection to the origin.

```text
Example 1: Sydney visits a site in Frankfurt (RTT 280 ms, to the edge 10 ms)

  without CDN     3 round trips x 280  + 120 work   =  960 ms
  CDN, miss       3 x 10  +  1 x 280   + 120 work   =  430 ms
  CDN, hit        3 x 10                            =   30 ms
```

> **Analogy** 🎬
>
> **Picture it — a book publisher**
>
> Without a CDN every reader orders at the printing house on another continent. With a CDN there is a shop in every city. If the book is on the shelf, you have it at once. If not, the shop orders it for you, and the next customer finds it there.

> **Interactive animation:** `wp-cdn`

#### When to Use It & How to Approach Problems with It

1. **Measure the parts** of the TTFB (redirects, DNS, connection, waiting) before you change anything.
2. **Slow only in far countries?** Distance: use a CDN.
3. **Slow everywhere?** Server work: cache the result or speed up the queries ([topic 24](#24-server-time)).
4. **Static files** always belong on a CDN. **Pages that look the same for everybody** can stay there for seconds or minutes.

```javascript
// s-maxage is for shared caches such as a CDN, max-age for the browser.
const headers = {
    "Cache-Control": "public, max-age=0, s-maxage=60",
};
const seconds = (name) => Number(headers["Cache-Control"].match(new RegExp(`(?:^|\\s)${name}=(\\d+)`))[1]);
console.log("browser keeps it for", seconds("max-age"), "s, the CDN for", seconds("s-maxage"), "s");
// browser keeps it for 0 s, the CDN for 60 s
```

- **Strength — Helps everybody at once.** Shorter distance, less load on your server, protection against traffic peaks.
- **Weakness — Copies can be old.** You need a rule for how long, and a way to delete them (**purge**).

> **Warning**
>
> Never let a CDN store pages that contain personal data. One wrong header, and visitor B sees the account of visitor A. Use `private` or `no-store` there.

> **Tip**
>
> Look at the response header `age` or `x-cache` to see whether an answer came from the edge.

### Questions

1. Is a 90% hit rate good enough?

```text
Hit: 30 ms. Miss: 430 ms. The origin can handle 200 requests per second.
Traffic: 1500 requests per second.
```

#### 1. Average Time and Load on the Origin **Look at the misses, not at the hits**

The visitor sees the average (and the slow tail), the server sees only the misses. From 90% to 95% sounds small, but it cuts the misses in half.

```javascript
// Approach: calculate both sides for several hit rates.
for (const hitRate of [0.8, 0.9, 0.95, 0.99]) {
    const average = hitRate * 30 + (1 - hitRate) * 430;
    const origin = 1500 * (1 - hitRate);
    console.log(`${hitRate * 100}%: average ${average.toFixed(0)} ms, origin ${origin.toFixed(0)}/s`, origin > 200 ? "too much" : "ok");
}
// 80%: average 110 ms, origin 300/s too much
// 90%: average 70 ms, origin 150/s ok
// 95%: average 50 ms, origin 75/s ok
// 99%: average 34 ms, origin 15/s ok
```

> **Interactive animation:** `q-hit-rate`

2. The TTFB is 1.4 s. Which part do you attack?

```text
redirects 380 ms (http -> https -> www)    DNS 40 ms
connection 200 ms                          waiting 780 ms
```

#### 1. Largest Avoidable Part First **Compare with a realistic goal**

Do not simply take the largest part. Compare each part with what is realistic, and look at the difference. Redirects can go to 0 for most visitors, while DNS has not much left to give.

```javascript
// Approach: what can be saved = today - realistic goal.
const parts = {
    redirects: [380, 0, "link directly to https://www, add HSTS"],
    dns: [40, 30, "leave it"],
    connection: [200, 40, "CDN edge near the visitor"],
    waiting: [780, 150, "cache the page, then fix slow queries"],
};
Object.entries(parts)
    .map(([name, [now, goal, fix]]) => ({ name, save: now - goal, fix }))
    .sort((a, b) => b.save - a.save)
    .forEach((p) => console.log(`${p.name}: save ${p.save} ms -> ${p.fix}`));
// waiting: save 630 ms -> cache the page, then fix slow queries
// redirects: save 380 ms -> link directly to https://www, add HSTS
// connection: save 160 ms -> CDN edge near the visitor
// dns: save 10 ms -> leave it
// HSTS tells the browser to use https by itself, so the first redirect disappears from the second visit on.
```

> **Interactive animation:** `q-ttfb-parts`

<a id="unit-3"></a>

## Unit 3 — Smooth & Stable

The page is loaded. Now it must answer quickly, hold still and move without stutter. Then we collect everything from Basic on one page.

---

<a id="13-main-thread"></a>

## 13. The Main Thread & Long Tasks

### Theory

- **One Thread** `Does almost everything` <!-- ok -->
- **Long Task** `over 50 ms` <!-- bad -->
- **Good INP** `up to 200 ms` <!-- good -->
- **Main Trick** `Cut work into pieces` <!-- great -->

A browser tab has one **main thread**. It runs your JavaScript, calculates layout, paints and handles clicks, and it does only one of these things at a time. While it is busy, a tap has to wait.

1. **Work arrives in tasks.** A task is a piece of work that runs from start to end without interruption: a script, a click handler, a timer.
2. **Nobody can interrupt a task.** Not even a click.
3. **A task over 50 ms is a long task.** With 50 ms of work and 50 ms for the answer, you stay below the 100 ms that feel immediate.
4. **The screen is updated between tasks.** If you change the text and then calculate for 500 ms, the new text appears after 500 ms.

#### The Three Parts of a Slow Tap

```text
Example 1: From the tap to the new screen

  tap                                                   screen changes
   |---- input delay ----|---- processing ----|---- presentation ----|
     another task is        your event           layout and paint
     still running          handlers

  INP of this tap = the sum of all three
```

1. **Input delay:** something else is running. Shorten or cut the other tasks.
2. **Processing:** your handler does too much. Do the visible part first and the rest later.
3. **Presentation delay:** the browser has a lot to draw. Change less, or use a smaller page.

> **Analogy** 🎬
>
> **Picture it — one cashier**
>
> A shop has one cashier. A customer with 200 items (long task) blocks everybody, also the person who only wants to ask something. If the cashier takes a short break after every 20 items, short questions are answered quickly, although the big purchase does not get faster.

> **Interactive animation:** `wp-long-task`

#### When to Use It & How to Approach Problems with It

1. **"I click and nothing happens"?** Record it in the Performance panel. Long tasks have a red corner.
2. **Ask which of the three parts is the longest.** Each part has its own cure.
3. **Can the work be avoided?** Fewer items, a smaller library, a result from the cache.
4. **Can it wait?** Show the answer first, then calculate.
5. **Can it be cut?** Work through a long list in pieces, with a pause after each piece.

```javascript
// Cut a long list into pieces of at most 50 ms. After each piece the browser may answer a click.
const pause = () => globalThis.scheduler?.yield?.() ?? new Promise((resolve) => setTimeout(resolve, 0));

async function processAll(items, work, budget = 50) {
    let start = performance.now(), pauses = 0;
    for (const item of items) {
        work(item);
        if (performance.now() - start >= budget) {
            await pause();
            pauses++;
            start = performance.now();
        }
    }
    return pauses;
}

const busy = (ms) => { const end = performance.now() + ms; while (performance.now() < end); };
const pauses = await processAll([1, 2, 3, 4, 5, 6], () => busy(60)); // six items, 60 ms each
console.log("pauses:", pauses);  // pauses: 6
```

`scheduler.yield()` is the modern way to pause. It exists in Chrome and Firefox. In other browsers `setTimeout` does the job ([topic 28](#28-scheduling)).

- **Strength — The page stays alive.** Visitors forgive work that takes time, but not a page that is dead.
- **Weakness — The work does not get shorter.** With pauses it even takes a little longer in total.

> **Warning**
>
> A Promise or `await` alone does not create a pause for the browser. Code after `await Promise.resolve()` runs before the next click and before the next paint.

> **Tip**
>
> Show something immediately: a pressed button, a spinner, the opened menu. INP measures the time to the *next paint*, and so does the visitor.

### Questions

1. A click handler saves, sorts and sends statistics. Make it feel fast

```text
click -> sort 5000 rows (180 ms) -> show the result (20 ms) -> send statistics (120 ms)
The screen can only change after the handler has finished.
```

#### 1. Everything in One Task **320 ms until the paint**

All steps run in the handler, so the visitor also waits for the statistics.

```javascript
// Approach: the paint comes after the whole task.
const steps = [["sort", 180], ["show", 20], ["statistics", 120]];
const paintAfter = steps.reduce((sum, [, ms]) => sum + ms, 0);
console.log("screen changes after", paintAfter, "ms");  // screen changes after 320 ms
```

#### 2. Paint First, Then the Rest **20 ms, then 200 ms**

Ask for each step: does the visitor need it for the next picture? A reaction such as a pressed button comes first. Then a pause, so that the browser can paint. Then the sorting, and the statistics at the very end.

```javascript
// Approach: put a pause after everything that must become visible.
const plan = [["show 'sorting...'", 1], "paint", ["sort", 180], ["show", 20], "paint", ["statistics", 120]];
let time = 0;
for (const step of plan) {
    if (step === "paint") console.log("the screen changes at", time, "ms");
    else time += step[1];
}
// the screen changes at 1 ms
// the screen changes at 201 ms
console.log("statistics finished at", time, "ms, and nobody waits for them");
// statistics finished at 321 ms, and nobody waits for them
// Still not perfect: the sorting itself is one long task of 180 ms. Cut it, or do it in a worker (topic 31).
```

> **Interactive animation:** `q-paint-first`

2. Calculate the Total Blocking Time

```text
Tasks between the first paint and the moment the page is quiet:
  30 ms, 120 ms, 45 ms, 260 ms, 70 ms
```

#### 1. Count Only the Part Above 50 ms **The TBT of Lighthouse**

The first 50 ms of each task are free. Everything above blocks. So one task of 250 ms is much worse than five of 50 ms, although the total is the same.

```javascript
// Approach: sum of (length - 50) for all long tasks.
const tbt = (tasks) => tasks.reduce((sum, ms) => sum + Math.max(0, ms - 50), 0);
console.log("TBT:", tbt([30, 120, 45, 260, 70]), "ms");  // TBT: 300 ms
console.log("one task of 250:", tbt([250]), "| five of 50:", tbt([50, 50, 50, 50, 50]));
// one task of 250: 200 | five of 50: 0
// Lighthouse (mobile): up to 200 ms is good, more than 600 ms is poor.
```

> **Interactive animation:** `q-tbt`

<a id="14-layout-stability"></a>

## 14. Layout Stability: Stop the Jumping

### Theory

- **Good CLS** `up to 0.1` <!-- good -->
- **Main Cure** `Reserve the space` <!-- great -->
- **Images** `width + height` <!-- great -->
- **Allowed** `Shifts within 500 ms after a click` <!-- ok -->

You want to tap "Cancel", a banner appears, everything moves down, and you hit "Buy". A **layout shift** is a visible element that changes its position without the visitor asking for it. CLS adds up these shifts.

1. **Almost every shift has the same reason:** something arrived later, and nobody had kept a place for it.
2. **Images without a size** have height 0 until they are loaded.
3. **Banners, ads and embedded content** push everything below them down.
4. **Web fonts** can change the line breaks ([topic 10](#10-fonts)).
5. **Shifts right after a click or key press do not count,** if they happen within 500 ms. A menu that opens on click is expected.

#### How a Shift Is Scored

Score = **impact fraction** x **distance fraction**. The first one is the part of the screen that is touched (old and new position together). The second one is how far things moved, compared to the larger side of the screen (on a phone: the height).

```text
Example 1: On a phone, a text block of 50% of the screen moves down by 20%

  before        after          touched area: 50% + 20% = 0.7
  +-------+     +-------+      distance:                0.2
  | text  |     | (new) |
  | text  |     | text  |      score = 0.7 x 0.2 = 0.14   -> above 0.1
  |       |     | text  |
  +-------+     +-------+
```

#### Reserve the Space

```html
<!-- The browser calculates the ratio 4:3 from these numbers and keeps the space free -->
<img src="shoe.avif" width="800" height="600" alt="Red shoe">
```

```css
img {
    max-width: 100%;
    height: auto;            /* scales with the width, keeps the ratio */
}

.video {
    aspect-ratio: 16 / 9;    /* for boxes without their own size */
}

.ad-slot {
    min-height: 250px;       /* reserve the usual size of the ad */
}
```

> **Analogy** 🎬
>
> **Picture it — seats in a cinema**
>
> If the ticket has a seat number, your friend can come late and nobody has to move. Without numbers the whole row has to stand up. `width` and `height` are the seat numbers of an image.

> **Interactive animation:** `wp-shift`

#### When to Use It & How to Approach Problems with It

1. **See the shifts.** The Performance panel in DevTools has a row for layout shifts and names the element that moved.
2. **Do not look at the element that moved.** Look at what appeared *above* it.
3. **Reserve the space** if you know the size. **Lay it on top** if it may cover something (a small notice at the bottom).
4. **Move things with `transform`** and not with `top` or `margin`. Transforms are not counted.

- **Strength — Easy to repair.** Most shifts disappear with two attributes or one line of CSS.
- **Weakness — Reserved space can stay empty.** If the ad does not come, there is a gap. That is usually still better than a jump.

> **Warning**
>
> The lab often sees too little. Many shifts happen only while scrolling, and Lighthouse does not scroll. Check the field data.

> **Tip**
>
> Skeleton screens only help if they have the same height as the real content. A skeleton with the wrong size is a new shift.

### Questions

1. How bad is this banner?

```text
A phone screen, 800 px high. The article fills the area from y = 100 to the bottom (800).
A cookie banner with 120 px appears above the article, full width.
```

#### 1. Calculate Impact and Distance **0.875 x 0.15**

Draw the old and the new position on top of each other. Everything outside the screen does not count. The article touches y = 100 to 800 in both cases.

```javascript
// Approach: the union of old and new area, cut off at the edge of the screen.
const screen = 800;
function shiftScore({ top, height, moveBy }) {
    const bottom = Math.min(screen, top + height + moveBy);
    const impact = (bottom - top) / screen;       // moved down: starts at the old top
    const distance = moveBy / screen;
    return { impact, distance, score: +(impact * distance).toFixed(3) };
}
console.log(shiftScore({ top: 100, height: 700, moveBy: 120 }));
// { impact: 0.875, distance: 0.15, score: 0.131 }
// One banner, and the whole budget of 0.1 is gone.
```

- **Tip:** place the banner at the bottom with `position: fixed`. It covers a part, but nothing moves, so the score is 0.

> **Interactive animation:** `q-banner-shift`

2. Which of these shifts count?

```text
A) 200 ms after a click on "Show more", the list grows
B) 900 ms after a click on "Load comments", comments push the footer down
C) a chat button slides in with transform: translateX
D) an image without height loads while the visitor scrolls
```

#### 1. Ask for the Trigger and the Method **Two questions**

First: was there a click, tap or key press in the last 500 ms? Then the shift is expected. Scrolling does not count as such an input. Second: did the layout change, or was it only a `transform`?

```javascript
// Approach: expected or not, layout or not.
const events = [
    { id: "A", msAfterClick: 200, usesTransform: false },
    { id: "B", msAfterClick: 900, usesTransform: false },
    { id: "C", msAfterClick: null, usesTransform: true },
    { id: "D", msAfterClick: null, usesTransform: false },
];
const counts = (e) => !e.usesTransform && !(e.msAfterClick !== null && e.msAfterClick <= 500);
for (const e of events) console.log(e.id, counts(e) ? "counts" : "does not count");
// A does not count
// B counts
// C does not count
// D counts
// Fix for B: when the visitor clicks, immediately open a box with the expected height and fill it later.
```

> **Interactive animation:** `q-which-shifts`

<a id="15-smooth-motion"></a>

## 15. Smooth Scrolling & Animation

### Theory

- **One Frame** `16.7 ms at 60 Hz` <!-- ok -->
- **Cheap** `transform, opacity` <!-- great -->
- **Expensive** `top, width, margin` <!-- bad -->
- **Scroll Handlers** `passive: true` <!-- good -->

A screen shows a new picture 60 times per second, and many new devices 120 times. For each picture, a **frame**, the browser has 16.7 ms (or 8.3 ms). If the work takes longer, a frame is missing and the movement stutters. People call this **jank**.

1. **Layout, paint, composite.** A change of size or position needs a new layout, then painting, then putting the layers together. That is a lot for 16 ms.
2. **`transform` and `opacity` skip the first two steps.** The browser only moves or fades finished pictures, often on the graphics chip and on another thread.
3. **CSS animations with these two properties keep running** even when the main thread is busy.
4. **JavaScript animations** depend on the main thread. Use `requestAnimationFrame`, so that your code runs once per frame.

```text
Example 1: What does a change cost?

  property              layout   paint   composite
  width, top, margin      x        x         x       every frame is expensive
  color, box-shadow                x         x       medium
  transform, opacity                         x       cheap
```

```css
/* Slow: changes the layout in every frame */
.menu-slow { left: -300px; transition: left 0.3s; }
.menu-slow.open { left: 0; }

/* Fast: looks the same and only moves a finished picture */
.menu { transform: translateX(-300px); transition: transform 0.3s; }
.menu.open { transform: translateX(0); }

@media (prefers-reduced-motion: reduce) {
    .menu { transition: none; }
}
```

> **Analogy** 🎬
>
> **Picture it — a puppet theatre**
>
> Animating `left` is like repainting the whole background for every step of the puppet. Animating `transform` means that the puppet is cut out once and then pushed across the stage.

> **Interactive animation:** `wp-frames`

#### When to Use It & How to Approach Problems with It

1. **An animation stutters?** Look at the property that changes. Can `transform` or `opacity` do the same?
2. **Scrolling stutters?** Look for scroll and touch handlers. Use `{ passive: true }`, or an `IntersectionObserver` instead of a scroll handler.
3. **Still stutters?** Record it and look for frames with much layout or paint.

```javascript
// passive: "I promise not to stop the scrolling", so the browser does not have to wait for this code.
document.addEventListener("touchmove", onMove, { passive: true });

// Better than a scroll handler: the browser tells you when an element becomes visible.
const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.isIntersecting) loadMore();
}, { rootMargin: "300px" }); // 300 px before it is visible
observer.observe(document.querySelector("#end-of-list"));
```

- **Strength — Smooth movement feels like quality.** People notice stutter at once, even if they cannot name it.
- **Weakness — Layers cost memory.** `will-change: transform` on hundreds of elements makes a phone slower, not faster.

> **Warning**
>
> Do not animate just because you can. An animation of 800 ms makes the visitor wait 800 ms. 150 to 300 ms is enough for most movements.

### Questions

1. How many frames are lost?

```text
60 Hz screen, 16.7 ms per frame. An animation needs per frame:
  A) 10 ms    B) 20 ms    C) 40 ms
```

#### 1. Round Up to Full Frames **1, 2 or 3 frames per step**

The screen has a fixed beat, like a train that leaves every 16.7 ms. If you are late by 1 ms, you wait for the next one. So the result does not get worse smoothly, it falls in steps.

```javascript
// Approach: how many beats does one step need?
const fps = (workMs, hz = 60) => hz / Math.ceil(workMs / (1000 / hz));
for (const ms of [10, 20, 40]) console.log(`${ms} ms -> ${fps(ms)} at 60 Hz, ${fps(ms, 120)} at 120 Hz`);
// 10 ms -> 60 at 60 Hz, 60 at 120 Hz
// 20 ms -> 30 at 60 Hz, 40 at 120 Hz
// 40 ms -> 20 at 60 Hz, 24 at 120 Hz
// 20 ms is only 3 ms too long, but the animation runs at half speed.
```

> **Interactive animation:** `q-frame-budget`

2. A progress bar stutters while data is loading. Fix it

```text
.bar { width: 0%; transition: width 0.2s; }
JavaScript sets width 50 times per second while it also reads the data.
```

#### 1. Animate the Width **Layout + paint, 50 times per second**

It works on a fast computer. But each new width starts layout and paint on the main thread, which is busy reading data at the same time.

```javascript
// Approach: count the expensive steps per second.
const updates = 50, layoutMs = 4, paintMs = 3, dataMs = 12;
const perSecond = updates * (layoutMs + paintMs + dataMs);
console.log("main thread:", perSecond, "ms of 1000 ms");  // main thread: 950 ms of 1000 ms
```

#### 2. Scale a Finished Bar **Composite only**

Give the bar its full width and make it smaller with `scaleX`. The browser now stretches a picture instead of calculating a layout. Also reduce the updates: nobody sees more than about ten per second, because the transition fills the gaps.

```css
.bar {
    width: 100%;
    transform: scaleX(var(--done, 0));   /* 0 to 1 */
    transform-origin: left;
    transition: transform 0.2s linear;
}
```

```javascript
// Approach: no layout, fewer updates. (Style and commit still cost a little, here 0.5 ms.)
const dataMs = 12 * 50;                  // the data work stays the same
const barMs = 10 * 0.5;
console.log("main thread:", dataMs + barMs, "ms of 1000 ms");  // main thread: 605 ms of 1000 ms
// Trade-off: scaleX also squeezes rounded corners and text inside. Put the text next to the bar.
```

> **Interactive animation:** `q-progress-bar`

<a id="16-basic-recap"></a>

## 16. Basic Recap

### Theory

You have seen the whole way from a click to a page that is fast, stable and responsive. This page puts it together.

#### The Fifteen Ideas in One Line Each

1. **Fast is a feeling.** Loading, reacting, stability and smoothness are four different things.
2. **The way from URL to pixels** is a fixed chain. Find the longest step.
3. **The waterfall** shows who waits for whom. Flatten the stairs.
4. **LCP, INP and CLS** are judged at the 75th percentile of real visits.
5. **The field** says what is wrong, **the lab** says why.
6. **CSS blocks painting, scripts block parsing.** Use `defer`.
7. **Minify, then compress** all text. Never compress photos again.
8. **Files with a hash** live for a year. **HTML** is always checked.
9. **Images:** modern format, right size, right time, reserved space.
10. **Fonts:** few files, WOFF2, `font-display`, a replacement that fits.
11. **JavaScript** costs network *and* processor. Send less, send later.
12. **A CDN** shortens every round trip.
13. **Tasks over 50 ms** block clicks. Paint first, then calculate.
14. **Reserve space** for everything that arrives late.
15. **Animate** only `transform` and `opacity`.

> **Interactive animation:** `wp-basic-map`

#### Your First Hour with a Slow Page

1. **Minute 0 to 10:** open PageSpeed Insights. Write down LCP, INP and CLS from the field.
2. **Minute 10 to 25:** record the page in DevTools with a slow phone and a slow network. Find the LCP element.
3. **Minute 25 to 40:** walk back from the LCP element through the waterfall. Write down each step with its time.
4. **Minute 40 to 55:** pick the largest avoidable step, and change only this one.
5. **Minute 55 to 60:** measure again, three times, and use the median.

```javascript
// The first-aid list as a lookup: symptom in, first check out.
const firstCheck = {
    "white for a long time": "TTFB, then render-blocking CSS and scripts",
    "main image late": "is it in the HTML? is it lazy by mistake? how large is it?",
    "taps ignored": "long tasks: which script, and does it have to run now?",
    "content jumps": "images without size, late banners, fonts",
    "second visit slow": "Cache-Control and file names with a hash",
};
for (const [symptom, check] of Object.entries(firstCheck)) console.log(`${symptom} -> ${check}`);
// white for a long time -> TTFB, then render-blocking CSS and scripts
// main image late -> is it in the HTML? is it lazy by mistake? how large is it?
// taps ignored -> long tasks: which script, and does it have to run now?
// content jumps -> images without size, late banners, fonts
// second visit slow -> Cache-Control and file names with a hash
```

You can now:

- read a waterfall and explain why a page is slow,
- choose the right header, format and loading attribute for each file,
- tell apart problems of loading, reacting and stability,
- prove with numbers that a change helped.

> **Key idea**
>
> The best order is always the same: measure, find the longest avoidable step, change one thing, measure again.

> **Tip**
>
> Take one page that you know well and do the "first hour" today. You will learn more from it than from reading the list twice.

<a id="advanced"></a>

## Advanced

How things work inside, and what to do when the simple fixes are not enough: protocols, caches, the rendering engine, measuring real users, application architecture and keeping a site fast for years.

<a id="unit-4"></a>

## Unit 4 — Network & Delivery

What happens on the wire, and how to use it: connections, priorities, hints, caches at every level, and pages that are ready before the click.

---

<a id="17-connection-cost"></a>

## 17. Connection Costs & the Congestion Window

### Theory

- **New HTTPS Connection** `TCP + TLS 1.3 = 2 RTT` <!-- ok -->
- **QUIC (HTTP/3)** `1 RTT` <!-- good -->
- **First Answer** `about 14 KB per round trip` <!-- ok -->
- **Reused Connection** `0 RTT` <!-- great -->

A connection is slow at the beginning. The server does not know how much the line can carry, so it starts carefully and sends more with every round trip. This is called **slow start**, and the amount that may be on the way at one time is the **congestion window**.

1. **The first window is 10 packets,** about 14 KB. After one round trip the server may send about twice as much, and so on.
2. **So a small file needs one round trip and a large one needs several,** even on a line with a high bandwidth.
3. **Latency, not bandwidth, limits most web pages.** Files are small, and most connections never reach full speed.
4. **A lost packet makes the window smaller.** Mobile networks lose packets more often.
5. **A reused connection is already warm.** It needs no handshake and has a large window.

#### What a New Connection Costs

```text
Example 1: Round trips before the request can be sent

  TCP + TLS 1.2     TCP 1 + TLS 2     = 3
  TCP + TLS 1.3     TCP 1 + TLS 1     = 2
  QUIC (HTTP/3)     both together 1   = 1
  TLS 1.3 or QUIC, second visit       = request can travel with the handshake (0-RTT)
```

**0-RTT** has a price: an attacker could send the same request again. Servers should allow it only for requests that change nothing.

#### Slow Start in Numbers

```javascript
// How many round trips does a file need on a fresh connection? (no packet loss, a simple model)
function roundTrips(kb, firstWindow = 14) {
    let sent = 0, window = firstWindow, trips = 0;
    while (sent < kb) {
        sent += window;
        window *= 2;
        trips++;
    }
    return trips;
}
for (const kb of [14, 15, 40, 100, 500]) console.log(`${kb} KB: ${roundTrips(kb)} round trips`);
// 14 KB: 1 round trips
// 15 KB: 2 round trips
// 40 KB: 2 round trips
// 100 KB: 4 round trips
// 500 KB: 6 round trips
```

> **Analogy** 🎬
>
> **Picture it — a new water pipe**
>
> You do not open the tap fully, because you do not know whether the pipe is tight. You open it a little, wait for the "all dry" from the other end, and open it twice as far. For a glass of water you never get to full flow. The invariant: never more on the way than the window allows.

> **Interactive animation:** `wp-slow-start`

#### When to Use It & How to Approach Problems with It

1. **The first page is slow, the next ones are fast?** You see connection cost and slow start.
2. **Many different domains?** Each one needs DNS, TCP and TLS. Bring files to your own domain.
3. **Large HTML?** Try to have the important styles and the start of the content in the first 14 KB of the compressed answer.
4. **High bandwidth, but still slow?** Look at the RTT. A better line does not help, a shorter way does.

- **Strength — Few connections, long used.** One warm connection beats six cold ones.
- **Weakness — Sharding is out of date.** Spreading files over `img1.`, `img2.`, `img3.` helped with HTTP/1.1. Today it creates cold connections.

> **Warning**
>
> Do not take 14 KB as a magic number. It is the typical first window, but servers and CDNs may use other values. The idea stays right: the first round trip is the most valuable one.

> **Interview**
>
> "Why does a page not load twice as fast with twice the bandwidth?" Because the time is dominated by round trips: handshakes, slow start and chains of dependencies.

### Questions

1. Bandwidth or latency: what helps this page more?

```text
Page: 10 steps that wait for each other, 1 round trip each, and 600 KB in total.
Today: RTT 100 ms, 10 Mbit/s
Offer A: 20 Mbit/s, RTT 100 ms        Offer B: 10 Mbit/s, RTT 50 ms
```

#### 1. Split the Time into Two Parts **Waiting + transferring**

Write the load time as "round trips x RTT" plus "bits / bandwidth". Then halve each part once and compare.

```javascript
// Approach: a simple model with two terms.
const load = ({ trips = 10, kb = 600, rtt, mbit }) => trips * rtt + (kb * 8) / mbit;
console.log("today:", load({ rtt: 100, mbit: 10 }), "ms");  // today: 1480 ms
console.log("A, twice the bandwidth:", load({ rtt: 100, mbit: 20 }), "ms");  // A, twice the bandwidth: 1240 ms
console.log("B, half the latency:   ", load({ rtt: 50, mbit: 10 }), "ms");  // B, half the latency:    980 ms
// For a video of 2 GB it would be the other way round: few trips, many bits.
```

> **Interactive animation:** `q-bandwidth-latency`

2. Your HTML grows from 13 KB to 16 KB. Does it matter?

```text
Compressed size. New connection, RTT 200 ms (a phone in the countryside).
```

#### 1. Look for the Edge of the Window **One more round trip**

Three kilobytes are nothing for the bandwidth. But if the file passes the limit of the first window, the rest has to wait for the next round trip. After that, a few KB more are free again until the next limit.

```javascript
// Approach: find the sizes at which one more round trip is needed.
const trips = (kb) => Math.ceil(Math.log2(kb / 14 + 1)); // windows of 14, 28, 56 ... add up to 14 x (2^n - 1)
for (const kb of [13, 16, 40, 44]) console.log(`${kb} KB -> ${trips(kb)} trips, ${trips(kb) * 200} ms`);
// 13 KB -> 1 trips, 200 ms
// 16 KB -> 2 trips, 400 ms
// 40 KB -> 2 trips, 400 ms
// 44 KB -> 3 trips, 600 ms
// The browser can already use the first 14 KB. So the order matters: head and first content before everything else.
```

> **Interactive animation:** `q-window-edge`

3. Six domains deliver files for one page. What do you do?

```text
shop.example, cdn.shop.example, fonts.example, stats.example, chat.example, reviews.example
RTT 120 ms, connection 2 RTT + DNS 40 ms each. Only cdn and fonts are needed for the first screen.
```

#### 1. Move, Prepare or Delay **One decision per domain**

A cold connection costs 280 ms here. For each domain there are three options: bring the files home, open the connection early, or load it after the page.

```javascript
// Approach: what can move, moves. What is critical is prepared. The rest waits.
const domains = [
    { name: "cdn.shop.example", critical: true, own: true }, { name: "fonts.example", critical: true, canCopy: true },
    { name: "stats.example", critical: false }, { name: "chat.example", critical: false }, { name: "reviews.example", critical: false },
];
const decide = (d) => d.own || d.canCopy ? "serve it from shop.example" : d.critical ? "preconnect" : "load it after the page";
for (const d of domains) console.log(`${d.name}: ${decide(d)}`);
// cdn.shop.example: serve it from shop.example
// fonts.example: serve it from shop.example
// stats.example: load it after the page
// chat.example: load it after the page
// reviews.example: load it after the page
console.log("cold connections before the first screen: 3 -> 1, saves", 40 + 2 * 120, "ms (they run in parallel)");
// cold connections before the first screen: 3 -> 1, saves 280 ms (they run in parallel)
```

<a id="18-http-versions"></a>

## 18. HTTP/2, HTTP/3 & Priorities

### Theory

- **HTTP/1.1** `6 connections per host` <!-- bad -->
- **HTTP/2** `Many streams, one connection` <!-- good -->
- **HTTP/3** `Streams over QUIC (UDP)` <!-- great -->
- **Order** `Priorities decide` <!-- ok -->

The version of HTTP decides how many files can travel at once and what happens when a packet is lost. The meaning of requests, headers and status codes is the same in all versions.

1. **HTTP/1.1** sends one answer after the other on each connection. Browsers open up to six connections per host, so file number seven has to wait.
2. **HTTP/2** cuts answers into small **frames** and mixes them on one connection. A hundred files can be on the way at once. This is **multiplexing**.
3. **HTTP/2 still uses TCP.** TCP delivers everything in order. If one packet is lost, *all* streams wait for it. This is **head-of-line blocking**.
4. **HTTP/3 uses QUIC** over UDP. Each stream has its own order, so a lost packet stops only the stream that it belongs to.
5. **QUIC connections survive a change of network,** for example from Wi-Fi to mobile, because they have an ID that does not depend on the IP address.

```text
Example 1: One lost packet (x), three files A, B, C

  HTTP/2 (TCP)    A1 B1 C1 [x A2] B2 C2 ...    B2 and C2 have arrived, but must wait for A2
  HTTP/3 (QUIC)   A1 B1 C1 [x A2] B2 C2 ...    B2 and C2 are used at once, only A waits
```

#### Priorities

If everything can travel at once, somebody has to say what comes first. The browser gives each request a priority, and the server should respect it.

1. **Highest:** HTML, CSS, fonts that are already in use.
2. **High:** scripts in the head, images in the visible area once the layout is known.
3. **Low:** images in general, `async` and `defer` scripts, `prefetch`.
4. **You can correct it** with `fetchpriority="high"` or `"low"` ([topic 19](#19-resource-hints)).

> **Analogy** 🎬
>
> **Picture it — a motorway**
>
> HTTP/1.1: six narrow roads, and one slow truck per road blocks everybody behind it. HTTP/2: one wide road with many lanes, but an accident closes all lanes. HTTP/3: an accident closes only its own lane. Priorities are the blue light on the ambulance.

> **Interactive animation:** `wp-multiplexing`

#### When to Use It & How to Approach Problems with It

1. **Check the version** in the *Protocol* column of the Network panel: `http/1.1`, `h2` or `h3`.
2. **Still HTTP/1.1?** Switch on HTTP/2 at the server or CDN. It is usually one setting.
3. **Many visitors on mobile networks?** HTTP/3 helps most there, especially the slowest 5%.
4. **The main image is late although it was requested early?** Look at the *Priority* column.

```javascript
// The browser learns about HTTP/3 from a header of the first answer.
const altSvc = 'h3=":443"; ma=86400';
const [, protocol, port, seconds] = altSvc.match(/(\w+)=":(\d+)"; ma=(\d+)/);
console.log(`next time try ${protocol} on UDP port ${port}, remember it for ${seconds / 3600} hours`);
// next time try h3 on UDP port 443, remember it for 24 hours
```

- **Strength — You get a lot without changing code.** Protocols are a matter of the server or CDN.
- **Weakness — No protocol repairs a staircase.** Multiplexing helps only if the browser knows about the files.
- **Weakness — Bundling is still useful.** Hundreds of tiny modules compress worse, and each one costs work in the browser.

> **Warning**
>
> Forget HTTP/2 Server Push. Chrome removed it in 2022, because servers often pushed files that the browser already had. Use `preload` or Early Hints instead.

> **Interview**
>
> "Is HTTP/3 always faster?" On a good cable you hardly see a difference. It shines with long distances, packet loss and changing networks.

### Questions

1. 30 small icons: HTTP/1.1 against HTTP/2

```text
30 files, each needs 1 round trip of 80 ms, the transfer time is close to zero.
```

#### 1. Count the Rounds **5 rounds against 1**

With six connections, six files fit into one round. The seventh waits. With HTTP/2 all requests leave at once.

```javascript
// Approach: rounds = files / parallel places.
const time = (files, parallel, rtt) => Math.ceil(files / parallel) * rtt;
console.log("HTTP/1.1:", time(30, 6, 80), "ms");  // HTTP/1.1: 400 ms
console.log("HTTP/2:  ", time(30, 100, 80), "ms");  // HTTP/2:   80 ms
// This is why old guides recommend image sprites. With HTTP/2 you do not need them any more.
```

> **Interactive animation:** `q-thirty-icons`

2. One packet is lost. Who has to wait?

```text
Packets on the way: A1 B1 C1 A2 B2 C2     A2 is lost and arrives one round trip later (100 ms).
All others arrive at t = 50 ms.
```

#### 1. Deliver with Two Different Rules **One order for all, or one per file**

TCP knows only one line of bytes. It does not know that A, B and C are different files. QUIC knows the streams. Apply both rules to the same packets.

```javascript
// Approach: when may each packet be handed to the browser?
const packets = [["A1", 50], ["B1", 50], ["C1", 50], ["A2", 150], ["B2", 50], ["C2", 50]];

function done(sameOrderFor) { // which packets have to wait for each other?
    const readyAt = {}, finished = {};
    for (const [name, arrived] of packets) {
        const line = sameOrderFor(name);
        readyAt[line] = Math.max(readyAt[line] ?? 0, arrived);
        finished[name[0]] = readyAt[line];
    }
    return finished;
}
console.log("HTTP/2 over TCP: ", done(() => "one line"));  // HTTP/2 over TCP:  { A: 150, B: 150, C: 150 }
console.log("HTTP/3 over QUIC:", done((name) => name[0]));  // HTTP/3 over QUIC: { A: 150, B: 50, C: 50 }
```

> **Interactive animation:** `q-lost-packet`

3. The hero image is requested at once but arrives last. Why?

```text
One connection with 200 KB per 100 ms.
hero.avif 200 KB (priority Low), 6 scripts with 100 KB each (priority High)
```

#### 1. Give the Image the Right Priority **400 ms becomes 100 ms**

The network is shared. If the scripts go first, the image waits for 600 KB of code. The browser could not know that this image is the most important one, because images start with a low priority. One attribute tells it.

```javascript
// Approach: send in the order of priority and note when the image is complete.
function heroDone(files) {
    const rank = { High: 0, Low: 1 };
    let sent = 0;
    for (const f of [...files].sort((a, b) => rank[a.priority] - rank[b.priority])) {
        sent += f.kb;
        if (f.name === "hero") return (sent / 200) * 100;
    }
}
const scripts = Array.from({ length: 6 }, (_, i) => ({ name: `s${i}`, kb: 100, priority: "High" }));
console.log("hero Low: ", heroDone([{ name: "hero", kb: 200, priority: "Low" }, ...scripts]), "ms");
// hero Low:  400 ms
console.log("hero High:", heroDone([{ name: "hero", kb: 200, priority: "High" }, ...scripts]), "ms");
// hero High: 100 ms
// Even better: scripts with defer get a low priority by themselves.
```

> **Interactive animation:** `q-hero-priority`

<a id="19-resource-hints"></a>

## 19. Resource Hints, fetchpriority & Early Hints

### Theory

- **preconnect** `Open the connection early` <!-- good -->
- **preload** `Load a hidden file now` <!-- great -->
- **fetchpriority** `Change the order` <!-- great -->
- **103 Early Hints** `Start before the HTML` <!-- good -->

The browser decides well, but it can only decide about files it knows. Hints tell it earlier, or tell it what is important.

1. **`dns-prefetch`** looks up the address. Cheap, small effect.
2. **`preconnect`** does DNS, TCP and TLS. Use it for the two or three foreign domains that you need immediately.
3. **`preload`** loads a file of *this* page at once, with high priority. For files that the browser would find late: fonts in the CSS, a background image, a file requested by a script.
4. **`modulepreload`** is the same for JavaScript modules, and it also reads the code already.
5. **`prefetch`** loads something for the *next* page, with the lowest priority.
6. **`fetchpriority`** does not load earlier, it only changes the place in the queue.

```html
<link rel="preconnect" href="https://images.example" crossorigin>
<link rel="preload" href="/fonts/brand.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" as="image" href="hero-800.avif" fetchpriority="high"
      imagesrcset="hero-400.avif 400w, hero-800.avif 800w" imagesizes="100vw">

<img src="hero-800.avif" fetchpriority="high" width="800" height="450" alt="Summer sale">
<img src="slide-2.avif" fetchpriority="low" width="800" height="450" alt="Second slide">
```

#### 103 Early Hints

While the server is still building the page, it can already send a short first answer: "You will need this stylesheet." The browser uses the waiting time.

```text
Example 1: Two answers to one request

  HTTP/2 103                                          after 30 ms, no work needed
  link: </app.css>; rel=preload; as=style
  link: <https://images.example>; rel=preconnect

  HTTP/2 200                                          after 500 ms, page is ready
  content-type: text/html
```

> **Analogy** 🎬
>
> **Picture it — a recipe**
>
> A good cook reads the recipe to the end and puts the water on first (preload), calls the fishmonger before going there (preconnect), and buys the ingredients for tomorrow last (prefetch). Early Hints are the friend who calls from the shop: "You will need a big pot today."

> **Interactive animation:** `wp-hints`

#### When to Use It & How to Approach Problems with It

1. **Go through the critical chain** ([topic 3](#3-waterfall)). Which file starts late although you know in advance that it is needed?
2. **Can it stand directly in the HTML?** That is better than any hint.
3. **If not:** same page → `preload`. Other domain → `preconnect`. Next page → `prefetch`.
4. **It starts early but arrives late?** → `fetchpriority`.
5. **The server thinks for a long time?** → Early Hints.

```javascript
// The decision as a function.
function hint({ nextPage, foundLate, otherOrigin, urlKnown, startsEarlyButLate }) {
    if (nextPage) return "prefetch";
    if (startsEarlyButLate) return "fetchpriority=high";
    if (foundLate && urlKnown) return "preload";
    if (otherOrigin) return "preconnect";
    return "no hint, the browser does it well";
}
console.log(hint({ foundLate: true, urlKnown: true }));  // preload
console.log(hint({ otherOrigin: true, urlKnown: false }));  // preconnect
console.log(hint({ startsEarlyButLate: true }));  // fetchpriority=high
console.log(hint({}));  // no hint, the browser does it well
```

- **Strength — Precise and cheap.** One line in the head can remove a whole step of the staircase.
- **Weakness — Every hint pushes something else back.** If five files are "most important", none is.

> **Warning**
>
> Remove a `preload` when the file is no longer used. Chrome warns in the console if a preloaded file was not used within a few seconds. Then you paid for nothing.

> **Tip**
>
> `preload` needs the right `as`, and for fonts also `crossorigin`. If they do not match, the browser loads the file twice.

### Questions

1. Which hint for which file?

```text
a) font named in app.css      b) hero image as CSS background
c) API on another domain, called by a script    d) JavaScript of the checkout, visitor is in the cart
e) logo at the top of the HTML
```

#### 1. Ask Who Finds It, and When **One hint, or none**

For each file: when would the browser find it on its own? For which page is it? Do I know the exact URL now? The logo shows that "no hint" is also an answer.

```javascript
// Approach: write down the facts, the hint follows.
const files = {
    a: { page: "this", found: "late", url: true }, b: { page: "this", found: "late", url: true },
    c: { page: "this", found: "late", url: false }, d: { page: "next", found: "late", url: true },
    e: { page: "this", found: "early", url: true },
};
for (const [id, f] of Object.entries(files)) {
    const hint = f.page === "next" ? "prefetch" : f.found === "early" ? "none" : f.url ? "preload" : "preconnect";
    console.log(id, "->", hint);
}
// a -> preload
// b -> preload
// c -> preconnect
// d -> prefetch
// e -> none
// For b there is a better answer: use a real <img>, then the preload scanner finds it without help.
```

> **Interactive animation:** `q-which-hint`

2. A colleague preloads 12 files. The page got slower. Why?

```text
Line: 200 KB per 100 ms.  CSS 60 KB, 2 fonts 60 KB in total, 9 other files 900 KB, all preloaded.
Without hints only CSS and fonts are loaded before the first paint.
```

#### 1. Calculate the Queue in Front of the CSS **More hints, later paint**

The line has a fixed capacity. `preload` creates no bandwidth, it only changes the order. If everything goes first, the CSS shares the line with files that nobody needs yet.

```javascript
// Approach: how much data is delivered before the critical part is complete?
const critical = 60 + 60, others = 900, kbPerMs = 2;
console.log("only critical files:", critical / kbPerMs, "ms");  // only critical files: 60 ms
console.log("all share the line: ", (critical + others) / kbPerMs, "ms in the worst case");
// all share the line:  510 ms in the worst case
// Rule of thumb: preload at most two or three files, and prove each one with a measurement.
```

> **Interactive animation:** `q-too-many-preloads`

3. The server needs 500 ms for the HTML. What do Early Hints save?

```text
HTML ready after 500 ms, CSS loads in 200 ms, first paint needs both plus 50 ms.
The hint leaves the server after 30 ms.
```

#### 1. Let Two Waits Run at the Same Time **Saves 200 ms here**

Without the hint the CSS starts after the HTML. With it the CSS loads while the server is still working. The saving can never be larger than the shorter one of the two times.

```javascript
// Approach: one after the other against side by side.
const html = 500, css = 200, paint = 50, hintAt = 30;
const without = html + css + paint;
const withHint = Math.max(html, hintAt + css) + paint;
console.log({ without, withHint, saved: without - withHint });  // { without: 750, withHint: 550, saved: 200 }

const fast = 60; // the same with a fast server
console.log("fast server saves", (fast + css) - Math.max(fast, 30 + css), "ms");  // fast server saves 30 ms
// Trade-off: only useful for slow pages, and you must know the files before you know the page.
```

> **Interactive animation:** `q-early-hints`

<a id="20-caching-depth"></a>

## 20. Caching in Depth: Layers, Keys & Stampedes

### Theory

- **stale-while-revalidate** `Answer now, refresh later` <!-- great -->
- **Cache Key** `URL + Vary` <!-- ok -->
- **Wrong Key** `Wrong content for people` <!-- bad -->
- **Stampede** `All miss at once` <!-- bad -->

A request passes several caches before it reaches your database: memory of the page, Service Worker, HTTP cache of the browser, CDN edge, a central CDN layer (**shield**), a cache in your application. Each layer must answer the same three questions: under which **key** is the copy stored, how **long** is it good, and who **deletes** it?

1. **Key:** normally the URL. The header `Vary` adds request headers to it.
2. **Lifetime:** `max-age` for browsers, `s-maxage` for shared caches.
3. **Deleting:** you can purge a CDN, but never the browsers of your visitors.

#### Never Let the Visitor Wait for a Refresh

`stale-while-revalidate` splits the life of a copy into three phases.

```text
Example 1: Cache-Control: max-age=60, stale-while-revalidate=600

  0 ............ 60 s ........................... 660 s ............>
  |   fresh      |  stale, but usable             |  too old
  |   use it     |  use it AND refresh in the     |  wait for a new one
  |              |  background for the next one   |
```

1. **`stale-if-error`** is the sibling: if the server is down, the old copy may still be used.
2. **The invariant:** a visitor waits only if there is no copy at all, or if it is really too old.

#### Keys That Are Too Wide or Too Narrow

1. **Too narrow:** the page depends on the language, but the key contains only the URL. Germans see the Spanish page.
2. **Too wide:** `Vary: User-Agent` or tracking parameters such as `?utm_source=` in the key. Thousands of copies of the same page, and hardly any hits.
3. **Good:** remove tracking parameters at the CDN, put the language into the URL (`/de/`), and vary only by headers with few values.

```javascript
// A cache key that ignores what does not change the page.
function cacheKey(url, relevant = ["page", "sort"]) {
    const u = new URL(url);
    const kept = [...u.searchParams].filter(([k]) => relevant.includes(k)).sort(([a], [b]) => a.localeCompare(b));
    return u.pathname + (kept.length ? "?" + new URLSearchParams(kept) : "");
}
console.log(cacheKey("https://shop.example/shoes?utm_source=mail&sort=price&page=2"));
// /shoes?page=2&sort=price
console.log(cacheKey("https://shop.example/shoes?page=2&sort=price&fbclid=abc123"));
// /shoes?page=2&sort=price
```

> **Analogy** 🎬
>
> **Picture it — a library**
>
> The key is the shelf mark. If two different books get the same mark, you hand out the wrong one. If each copy of one book gets its own mark, the shelf overflows and you never find a copy that is already there.

> **Interactive animation:** `wp-swr`

#### When to Use It & How to Approach Problems with It

1. **For each response ask:** same for everybody? How old may it be? What happens if it is wrong?
2. **Same for everybody, may be a little old:** `s-maxage` plus `stale-while-revalidate` at the CDN.
3. **Must be new immediately after a change:** long lifetime plus purge by **tag** when the data changes.
4. **Personal:** keep the frame of the page public and load the personal part separately.

- **Strength — Layers multiply.** If each of two layers catches 90%, only 1% reaches the server.
- **Weakness — Errors multiply too.** An old copy in one layer refills the next one. Purge from the inside to the outside.

> **Warning**
>
> Never cache an answer with `Set-Cookie` in a shared cache. Otherwise strangers share a session.

> **Interview**
>
> "How do you invalidate a cache?" Three ways: wait (TTL), delete (purge) or rename (hash in the name). Renaming is the only one that always works, also in browsers.

### Questions

1. Traffic peak: the copy expires and 1000 people arrive at the same moment

```text
Building the page takes 2 seconds on the server.
1000 requests arrive in the first second after the copy has expired.
```

#### 1. Everybody Asks the Server **1000 builds**

Each request finds no copy and starts to build the same page. The server gets slower, so more requests arrive before the first copy is ready. This is a **cache stampede**.

```javascript
// Approach: the naive cache checks and builds, without knowing about the others.
const cache = new Map();
let builds = 0;
const build = async () => { builds++; await new Promise((r) => setTimeout(r, 20)); return "<html>"; };

async function get(key) {
    if (!cache.has(key)) cache.set(key, await build());
    return cache.get(key);
}
await Promise.all(Array.from({ length: 1000 }, () => get("/")));
console.log("builds:", builds);  // builds: 1000
```

#### 2. Only One Builds, the Others Wait **1 build**

Store the *promise* and not only the result. The first one starts the work, and all others attach themselves to the same promise. CDNs call this **request collapsing**.

```javascript
// Approach: remember the work that is already running.
const cache = new Map(), running = new Map();
let builds = 0;
const build = async () => { builds++; await new Promise((r) => setTimeout(r, 20)); return "<html>"; };

function get(key) {
    if (cache.has(key)) return cache.get(key);
    if (!running.has(key)) {
        running.set(key, build().then((v) => (cache.set(key, v), v)).finally(() => running.delete(key)));
    }
    return running.get(key);
}
await Promise.all(Array.from({ length: 1000 }, () => get("/")));
console.log("builds:", builds);  // builds: 1
// Trade-off: if this one build fails, all of them fail. With stale-while-revalidate nobody has to wait at all.
```

> **Interactive animation:** `q-stampede`

2. Write a small stale-while-revalidate cache

```text
fresh for 60 s, usable for another 600 s. Time is a parameter, so that we can test it.
```

#### 1. Decide by Age **Three phases, three answers**

Calculate the age of the copy and choose one of three ways. In the middle phase return the old value *first* and refresh afterwards.

```javascript
// Approach: age decides. "now" is passed in, so there is no waiting in the test.
function swrCache(load, { maxAge, swr }) {
    let entry = null;
    const refresh = (now) => (entry = { value: load(now), at: now });
    return (now) => {
        if (!entry) return ["miss, visitor waits", refresh(now).value];
        const age = now - entry.at;
        if (age <= maxAge) return ["fresh", entry.value];
        if (age <= maxAge + swr) {
            const old = entry.value;
            refresh(now); // in real life: in the background
            return ["stale, refreshing", old];
        }
        return ["too old, visitor waits", refresh(now).value];
    };
}
const get = swrCache((now) => `price from second ${now}`, { maxAge: 60, swr: 600 });
for (const t of [0, 30, 100, 110, 2000]) console.log(`t=${t}:`, ...get(t));
// t=0: miss, visitor waits price from second 0
// t=30: fresh price from second 0
// t=100: stale, refreshing price from second 0
// t=110: fresh price from second 100
// t=2000: too old, visitor waits price from second 2000
// Trade-off: the visitor at t=100 sees an old price. For the final price in the checkout, always ask the server.
```

> **Interactive animation:** `q-swr-phases`

3. The hit rate of a news page is only 35%. Find the reason

```text
Requests for the same article within one minute:
/a/42   /a/42?utm_source=x   /a/42?utm_source=y   /a/42/   /a/42?ref=1   /a/42   Vary: User-Agent
```

#### 1. Group by Key, Then Clean the Key **From 5 keys to 1**

Do not ask for the lifetime first. Ask how many different keys exist for one page. Every variation starts with an empty cache.

```javascript
// Approach: compare the number of keys before and after cleaning.
const requests = ["/a/42", "/a/42?utm_source=x", "/a/42?utm_source=y", "/a/42/", "/a/42?ref=1", "/a/42"];
const clean = (url) => url.replace(/\?.*$/, "").replace(/(.)\/$/, "$1");
const hitRate = (keys) => {
    const seen = new Set();
    let hits = 0;
    for (const k of keys) seen.has(k) ? hits++ : seen.add(k);
    return `${new Set(keys).size} keys, ${Math.round((hits / keys.length) * 100)}% hits`;
};
console.log("before:", hitRate(requests));  // before: 5 keys, 17% hits
console.log("after: ", hitRate(requests.map(clean)));  // after:  1 keys, 83% hits
// Vary: User-Agent would multiply the keys again by hundreds of browser versions. Remove it.
// Careful: keep parameters that really change the page, such as ?page=2.
```

> **Interactive animation:** `q-cache-keys`

<a id="21-compression-depth"></a>

## 21. Brotli, Zstandard & Shared Dictionaries

### Theory

- **Static Files** `Brotli 11, once in the build` <!-- great -->
- **Dynamic Answers** `Brotli 4 to 5 or zstd` <!-- great -->
- **Dictionary** `Send only the difference` <!-- great -->
- **Danger** `Buffering a stream` <!-- bad -->

All compressors look for text that has occurred before. They differ in how far they look back, how hard they search, and which text they already know at the start.

1. **gzip** looks back 32 KB. It works everywhere and is the fallback.
2. **Brotli** looks back up to 16 MB and brings a built-in **dictionary** of frequent words from HTML, CSS and JavaScript. This helps small files most.
3. **Zstandard** (`zstd`) compresses about as well as Brotli at a middle level, but needs less processor time on the server. Chrome, Firefox and Safari 26.3 or newer accept it.
4. **The level** decides how hard the compressor searches. High levels make the *server* slower, not the browser. Unpacking is always fast.

#### Static and Dynamic Are Two Different Problems

```javascript
import { brotliCompressSync, gzipSync, constants } from "node:zlib";
import { readFileSync } from "node:fs";

// A real file: the development build of react-dom.
const code = readFileSync("node_modules/react-dom/cjs/react-dom-client.development.js");
const brotli = (q) => brotliCompressSync(code, { params: { [constants.BROTLI_PARAM_QUALITY]: q } }).length;
const percent = (n) => ((n / code.length) * 100).toFixed(1) + "%";

console.log("gzip 6:   ", percent(gzipSync(code, { level: 6 }).length));  // gzip 6:    17.0%
console.log("Brotli 1: ", percent(brotli(1)));  // Brotli 1:  19.8%
console.log("Brotli 5: ", percent(brotli(5)));  // Brotli 5:  15.1%
console.log("Brotli 11:", percent(brotli(11)));  // Brotli 11: 12.8%
// Level 11 is the smallest, but it takes many times longer than level 5. In the build that does not matter.
```

#### Compression Dictionary Transport

After an update, 95% of your bundle is the same as last week, but the visitor loads 100% again. With a **shared dictionary** the browser says "I still have the old version", and the server sends only what is different.

```text
Example 1: The headers of a delta update

  1st visit   GET /app.v1.js
              <- Use-As-Dictionary: match="/app.*.js"
  2nd visit   GET /app.v2.js
              Accept-Encoding: gzip, br, zstd, dcb, dcz
              Available-Dictionary: :hash-of-app.v1.js:
              <- Content-Encoding: dcz       only the difference travels
```

Chrome and Edge (from 130) and Firefox (from 161) support this. Other browsers simply get the normal file.

> **Analogy** 🎬
>
> **Picture it — a letter to an old friend**
>
> With a stranger you must explain everything. With a friend you write "like last summer, but with rain". The dictionary is what both already know, and a good compressor only sends the news.

> **Interactive animation:** `wp-dictionary`

#### When to Use It & How to Approach Problems with It

1. **Files from the build:** highest Brotli level, once, plus gzip as a fallback.
2. **HTML and JSON per request:** Brotli 4 to 5 or zstd at a low level. Measure the server time.
3. **Large bundles, frequent releases, visitors who come back:** try dictionaries.
4. **Streaming** ([topic 24](#24-server-time)): the compressor must hand out its data after each part (**flush**), otherwise it keeps everything until the end.

- **Strength — Dictionaries change the rules.** A small release costs the visitor a few KB, not the whole bundle again.
- **Weakness — More variants.** Several encodings mean more storage, more cache keys (`Vary: Accept-Encoding`) and more tests.

> **Warning**
>
> Do not compress secrets together with text that an attacker can influence. The size of the answer can then reveal the secret (the BREACH attack). Mask tokens or keep them out of such pages.

### Questions

1. Which level for the HTML of a busy page?

```text
100 KB HTML, slow 4G: 200 KB per second
level 1:  2 ms, 24 KB     level 5: 8 ms, 18 KB     level 11: 180 ms, 16 KB
```

#### 1. Add Server Time and Transfer Time **The sum has a minimum**

A higher level saves transfer time and costs server time. Draw both curves: one falls, the other one rises. The best level is where the sum is smallest.

```javascript
// Approach: total = time to compress + time on the wire.
const levels = { 1: [2, 24], 5: [8, 18], 11: [180, 16] };
for (const [level, [cpu, kb]] of Object.entries(levels)) {
    console.log(`level ${level}: ${cpu} + ${(kb / 200) * 1000} = ${cpu + (kb / 200) * 1000} ms`);
}
// level 1: 2 + 120 = 122 ms
// level 5: 8 + 90 = 98 ms
// level 11: 180 + 80 = 260 ms
// If the result is cached for thousands of visitors, the server time counts only once. Then level 11 wins.
```

> **Interactive animation:** `q-best-level`

2. How much does a dictionary save for a small release?

#### 1. Compress the New Version with the Old One **Only the difference travels**

You can try this in Node, because the `zlib` module accepts a dictionary too. Take a large text, change one line, and compress it with and without knowledge of the old version.

```javascript
// Approach: use version 1 as the dictionary for version 2.
import { deflateSync, inflateSync } from "node:zlib";
import { createHash } from "node:crypto";

const line = (i) => `export const item${i} = "${createHash("md5").update(String(i)).digest("hex")}";`;
const v1 = Buffer.from(Array.from({ length: 400 }, (_, i) => line(i)).join("\n"));
const v2 = Buffer.from(v1.toString().replace("item200 =", "renamed200 ="));

const alone = deflateSync(v2, { level: 9 });
const delta = deflateSync(v2, { level: 9, dictionary: v1 });
console.log("full size:", v2.length, "| alone:", alone.length, "| with dictionary:", delta.length);
// full size: 23492 | alone: 8737 | with dictionary: 212
console.log("same result:", inflateSync(delta, { dictionary: v1 }).equals(v2));  // same result: true
// Trade-off: browser and server must have exactly the same old version. That is what the hash in the header is for.
```

> **Interactive animation:** `q-delta`

3. After switching on compression, the streamed page appears all at once

```text
Before: header after 100 ms, content after 900 ms.
After:  nothing until 900 ms, then everything.
```

#### 1. Flush After Each Part **The compressor must not wait**

A compressor collects data, because more data means more repetitions. For a stream you have to tell it: hand out what you have, now. Compare when the first bytes come out.

```javascript
// Approach: write one part, look whether something comes out, then flush.
import { createGzip } from "node:zlib";
const gzip = createGzip();
let bytes = 0;
gzip.on("data", (chunk) => (bytes += chunk.length));
const tick = () => new Promise((resolve) => setTimeout(resolve, 20));

gzip.write("<html><head><title>Shop</title></head><body><header>Shop</header>");
await tick();
console.log("content sent without flush:", bytes > 10);   // the first 10 bytes are only the gzip header
// content sent without flush: false
gzip.flush();
await tick();
console.log("content sent after flush:", bytes > 10);  // content sent after flush: true
// Trade-off: many small flushes compress worse. One flush per meaningful part of the page is enough.
```

> **Interactive animation:** `q-flush`

<a id="22-service-workers"></a>

## 22. Service Workers & Offline Speed

### Theory

- **What** `A script between page and network` <!-- ok -->
- **Cache First** `Files with a hash` <!-- great -->
- **Network First** `Data that must be fresh` <!-- good -->
- **Risk** `Old versions that never leave` <!-- bad -->

A **Service Worker** is a script that runs in the browser, but outside of your page. Every request of your pages passes through it, and it may answer from a cache, ask the network or do both. The HTTP cache follows headers, a Service Worker follows *your code*.

1. **Life cycle:** `install` (fill the cache), `activate` (clean up), `fetch` (answer requests).
2. **It works only from the second page view on,** because the first page has already been loaded without it.
3. **A new version waits** until all tabs with the old version are closed, unless you call `skipWaiting()`.
4. **It needs HTTPS** and has no access to the page itself.

#### Four Strategies

```text
Example 1: Who is asked first?

  cache first              cache -> (if empty) network        hashed files, fonts
  network first            network -> (if offline) cache      account, prices
  stale while revalidate   cache AND network for next time    avatars, lists
  network only             network                            payment
```

```javascript
// sw.js
const CACHE = "shell-v3";
const SHELL = ["/offline.html", "/app.3f9a1c.js", "/app.77b0de.css"];

self.addEventListener("install", (event) => {
    event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)));
});

self.addEventListener("activate", (event) => {
    event.waitUntil((async () => {
        await self.registration.navigationPreload?.enable(); // start the request while the worker wakes up
        for (const name of await caches.keys()) if (name !== CACHE) await caches.delete(name);
    })());
});

self.addEventListener("fetch", (event) => {
    if (event.request.mode === "navigate") {
        event.respondWith((async () => {
            try {
                return (await event.preloadResponse) ?? (await fetch(event.request));
            } catch {
                return caches.match("/offline.html");
            }
        })());
    } else if (SHELL.includes(new URL(event.request.url).pathname)) {
        event.respondWith(caches.match(event.request).then((hit) => hit ?? fetch(event.request)));
    }
}); // everything else goes to the network as usual
```

> **Analogy** 🎬
>
> **Picture it — a receptionist**
>
> Without one, you walk to the archive yourself every time. A good receptionist has the frequent forms at the desk and gives them to you at once. A bad one hands out last year's forms for ever, because nobody told them about the new ones.

> **Interactive animation:** `wp-sw-strategies`

#### When to Use It & How to Approach Problems with It

1. **Do visitors come back often?** Then it can pay off. For one-time visitors it does nothing.
2. **Do you need offline?** This is the strongest reason, and nothing else can do it.
3. **Is it only about speed?** Try correct HTTP headers first. They are simpler and safer.
4. **Choose a strategy per type of request,** never one for all.

- **Strength — Full control.** Offline pages, instant start of the app frame, own rules for each URL.
- **Weakness — It can make pages slower.** If the worker is asleep, it has to start first, which often takes 50 ms and more on phones. `navigationPreload` softens this.
- **Weakness — Errors stay for a long time.** A broken worker lives in the browsers of your visitors, not on your server.

> **Warning**
>
> Always have an emergency exit: a tiny new `sw.js` that deletes all caches and unregisters itself. Never give `sw.js` a hash in its name, and never a long cache time.

### Questions

1. Write the four strategies and test them

```text
Cache contains "old". Network answers "new", or fails when offline.
```

#### 1. The Same Two Sources in Another Order **4 small functions**

Every strategy is a combination of two questions: whom do I ask first, and what happens if that fails? With a fake cache and a fake network you can test this without a browser.

```javascript
// Approach: inject cache and network, so the logic can be tested.
const strategies = {
    cacheFirst: async (c, n) => c.get() ?? n(),
    networkFirst: async (c, n) => n().catch(() => c.get()),
    staleWhileRevalidate: async (c, n) => { const fresh = n().then((v) => (c.set(v), v)).catch(() => {}); return c.get() ?? fresh; },
    networkOnly: async (c, n) => n(),
};
for (const online of [true, false]) {
    for (const [name, run] of Object.entries(strategies)) {
        let stored = "old";
        const cache = { get: () => stored, set: (v) => (stored = v) };
        const network = async () => { if (!online) throw new Error("offline"); return "new"; };
        const answer = await run(cache, network).catch((e) => `error: ${e.message}`);
        await null; await null;
        console.log(online ? "online " : "offline", name.padEnd(21), "->", answer, "| cache now:", stored);
    }
}
// online  cacheFirst            -> old | cache now: old
// online  networkFirst          -> new | cache now: old
// online  staleWhileRevalidate  -> old | cache now: new
// online  networkOnly           -> new | cache now: old
// offline cacheFirst            -> old | cache now: old
// offline networkFirst          -> old | cache now: old
// offline staleWhileRevalidate  -> old | cache now: old
// offline networkOnly           -> error: offline | cache now: old
```

> **Interactive animation:** `q-sw-offline`

2. After the release, some visitors are stuck on the old version for days

```text
The worker answers HTML with "cache first". The new sw.js is waiting for all old tabs to close.
```

#### 1. Look at Both Caches **HTML must never be cache first**

There are two reasons on top of each other. The HTML comes from the cache, so it still names the old files. And the new worker is not active yet. Fix the strategy, and decide what should happen with a waiting version.

```javascript
// Approach: simulate which version a visitor sees on each visit.
function visits({ html, skipWaiting }) {
    const seen = [];
    let active = 1, waiting = null, cached = 1;
    for (const release of [1, 2, 2, 2]) {
        seen.push(html === "cache first" ? `v${cached}` : `v${release}`);
        if (release > active) waiting = release;         // new sw.js was found in the background
        if (waiting && skipWaiting) { active = waiting; cached = waiting; waiting = null; }
    }
    return seen.join(" ");
}
console.log("cache first, waiting:    ", visits({ html: "cache first", skipWaiting: false }));
// cache first, waiting:     v1 v1 v1 v1
console.log("cache first, skipWaiting:", visits({ html: "cache first", skipWaiting: true }));
// cache first, skipWaiting: v1 v1 v2 v2
console.log("network first for HTML:  ", visits({ html: "network first" }));
// network first for HTML:   v1 v2 v2 v2
// Trade-off: skipWaiting changes the worker under an open page. Show "New version, please reload" for large apps.
```

> **Interactive animation:** `q-sw-stuck`

3. Does the Service Worker make our page faster or slower?

```text
Share of repeat visits: 30%.  Worker start: 60 ms (when it is asleep, 70% of the cases)
Gain on a repeat visit: 250 ms for files from its cache. HTTP headers are not set yet.
```

#### 1. Compare with the Simple Alternative **Headers first**

Calculate the average gain per visit. Then do the same for the simple solution: correct `Cache-Control` headers, which have no start cost. A tool has to beat the simplest alternative, not only the current state.

```javascript
// Approach: expected gain per visit.
const repeat = 0.3;
const worker = repeat * (250 - 0.7 * 60);
const headers = repeat * 240; // almost the same files, a little less
console.log("Service Worker:", worker.toFixed(1), "ms per visit");  // Service Worker: 62.4 ms per visit
console.log("HTTP headers:  ", headers.toFixed(1), "ms per visit");  // HTTP headers:   72.0 ms per visit
// For speed alone the headers win here. If you also need offline, the worker is the right tool.
```

<a id="23-speculation-bfcache"></a>

## 23. Speculation Rules & the Back/Forward Cache

### Theory

- **Prerender** `Page ready before the click` <!-- great -->
- **Prefetch** `Only the HTML` <!-- good -->
- **bfcache** `Back button in 0 ms` <!-- great -->
- **Price** `Pages nobody opens` <!-- bad -->

The fastest page is one that is already finished when the visitor clicks. Two mechanisms make this possible: one looks forward (**speculation**), one looks back (**bfcache**).

#### Speculation Rules

You describe in JSON which links the browser may prepare. **Prefetch** loads the HTML of the next page. **Prerender** builds the complete page in an invisible tab, including images and scripts, and shows it on click.

```html
<script type="speculationrules">
{
    "prerender": [{
        "where": { "and": [
            { "href_matches": "/products/*" },
            { "not": { "selector_matches": ".no-prerender" } }
        ]},
        "eagerness": "moderate"
    }],
    "prefetch": [{ "where": { "href_matches": "/*" }, "eagerness": "conservative" }]
}
</script>
```

1. **`conservative`:** starts when the visitor presses the button. Hardly any waste, small gain.
2. **`moderate`:** on a computer, starts after the pointer has rested on the link for 200 ms. A good default.
3. **`eager` and `immediate`:** earlier and earlier, with more pages that nobody opens.
4. **Support:** Chrome and Edge do both. Safari from 27.3 does prefetch. Others ignore the block, so it is safe to use.

#### The Back/Forward Cache

When you leave a page, the browser can freeze it completely, with its JavaScript memory, and keep it. The back button then shows it immediately. You do not have to do anything, except not to prevent it.

1. **`unload` handlers** prevent it in many browsers. Use `pagehide` instead.
2. **`Cache-Control: no-store`** on the HTML often prevents it.
3. **Open connections** such as WebSockets can prevent it. Close them in `pagehide` and open them again in `pageshow`.
4. **The Application panel** in DevTools has a "Back/forward cache" test that names the reason.

```javascript
addEventListener("pageshow", (event) => {
    if (event.persisted) refreshCartNumber(); // the page comes from the bfcache and may be old
});

// Do not count a page that was only prerendered.
if (document.prerendering) document.addEventListener("prerenderingchange", startAnalytics, { once: true });
else startAnalytics();
```

> **Analogy** 🎬
>
> **Picture it — a good waiter**
>
> Speculation: the waiter sees that you look at the dessert card and already puts a spoon on the table. bfcache: you go outside for a phone call, and your plate is still there when you come back. Bad guesses cost the kitchen something, a kept plate costs almost nothing.

> **Interactive animation:** `wp-speculation`

#### When to Use It & How to Approach Problems with It

1. **Where do visitors usually go next?** From a list to a detail page, from the cart to the checkout. The better you can guess, the more it pays off.
2. **Is it harmful to open the page?** Exclude `/logout`, "add to cart" links and everything that changes something.
3. **Can your server take the extra load?** Start with prefetch and `moderate`.
4. **Back button slow?** Test the bfcache first. It is often a quick win with a big effect.

- **Strength — LCP close to zero.** No other technique makes a page change feel so immediate.
- **Weakness — It costs data and energy.** Browsers skip it when the visitor saves data or battery.

> **Warning**
>
> A prerendered page really runs. Analytics, ads and timers start too early if you do not check `document.prerendering`.

### Questions

1. Is prerendering worth it? Calculate the waste

```text
Of 100 visitors who rest on a product link, 55 click it. A page costs 900 KB and 1.6 s.
With "immediate", 40 links per list page would be prepared, and 1.2 of them are opened.
```

#### 1. Hit Rate Against Extra Data **moderate wins**

Two numbers decide: how many clicks become instant, and how much data travels for nothing. Compare the wasted megabytes *per instant page*.

```javascript
// Approach: waste per successful guess.
const pageMb = 0.9;
function judge(name, prepared, opened) {
    const wasted = (prepared - opened) * pageMb;
    console.log(`${name}: ${Math.round((opened / prepared) * 100)}% hits, ${(wasted / opened).toFixed(1)} MB wasted per instant page`);
}
judge("moderate ", 100, 55);
judge("immediate", 40, 1.2);
// moderate : 55% hits, 0.7 MB wasted per instant page
// immediate: 3% hits, 29.1 MB wasted per instant page
```

> **Interactive animation:** `q-prerender-waste`

2. Why does the back button reload the whole page?

```text
window.addEventListener("unload", sendStats)
HTML answer: Cache-Control: no-store
A WebSocket for the chat is open.
```

#### 1. Remove the Blockers One by One **Three reasons, three cures**

The browser keeps the page only if *no* reason speaks against it. So removing two of three changes nothing. DevTools and the `notRestoredReasons` property in Chrome give you the list.

```javascript
// Approach: a list of reasons. The page is kept only if the list is empty.
const reasons = (page) => [
    page.unload && "unload handler -> use pagehide",
    page.noStore && "no-store on HTML -> no-cache, if nothing secret is on the page",
    page.socket && "open WebSocket -> close in pagehide, open again in pageshow",
].filter(Boolean);

let page = { unload: true, noStore: true, socket: true };
console.log(reasons(page).join("\n"));
// unload handler -> use pagehide
// no-store on HTML -> no-cache, if nothing secret is on the page
// open WebSocket -> close in pagehide, open again in pageshow
page = { unload: false, noStore: false, socket: true };
console.log("two fixed, kept?", reasons(page).length === 0);  // two fixed, kept? false
page.socket = false;
console.log("all fixed, kept?", reasons(page).length === 0);  // all fixed, kept? true
```

> **Interactive animation:** `q-bfcache-blockers`

3. The page comes from the bfcache and shows an old cart. What now?

```text
Page A: cart 0. The visitor goes to B, adds two items, and presses "back". Page A shows: cart 0.
```

#### 1. Refresh Only the Old Part **Keep the speed, fix the number**

Do not switch off the bfcache because of one number. The page wakes up exactly as it was, so tell it: when you come back, ask again for the parts that may have changed.

```javascript
// Approach: simulate leaving, changing and coming back.
const server = { cart: 0 };
const pageA = { cart: server.cart, listeners: [] };
pageA.listeners.push((event) => { if (event.persisted) pageA.cart = server.cart; });

server.cart = 2;                                    // two items were added on page B
console.log("frozen page shows:", pageA.cart);  // frozen page shows: 0
pageA.listeners.forEach((run) => run({ persisted: true })); // pageshow after "back"
console.log("after pageshow:   ", pageA.cart);  // after pageshow:    2
// The visitor sees the page after 0 ms, and the number is corrected a moment later.
```

> **Interactive animation:** `q-bfcache-cart`

<a id="24-server-time"></a>

## 24. Server Time, Streaming & Server-Timing

### Theory

- **Goal** `HTML ready in under 200 ms` <!-- good -->
- **Usual Suspects** `Queries one by one` <!-- bad -->
- **Streaming** `Send the head first` <!-- great -->
- **Proof** `Server-Timing header` <!-- good -->

After the connection is open, everybody waits for your code. There are three ways to shorten this wait: do the work **faster**, do it **before** (cache), or **send a part** of the page while the rest is still in progress.

1. **Queries one after the other** are the most frequent reason. Start independent ones together with `Promise.all`.
2. **N+1 queries:** one query for a list and then one for each entry. Load all entries in one go.
3. **Missing index:** the database reads the whole table. Fast on your computer with 100 rows, slow with a million.
4. **Cold starts:** a function in the cloud that has to be started first.
5. **Slow foreign services:** set a time limit and show the page without them.

#### Streaming HTML

HTML can be sent in pieces. The head with the styles is always the same, so send it at once. The browser already loads CSS and fonts while the database is still working.

```text
Example 1: The same page, 600 ms of database work

  at once     |-- 600 ms work --|== HTML ==|-- CSS --| paint         TTFB 600
  streaming   |= head =|-- CSS --| paint header                      TTFB  30
              |-- 600 ms work --|= content =| paint content
```

```javascript
import { createServer } from "node:http";
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const server = createServer(async (request, response) => {
    response.setHeader("Content-Type", "text/html");
    response.write("<!doctype html><link rel=stylesheet href=/app.css><header>Shop</header>"); // goes out now
    await wait(200); // the database
    response.end("<main>42 products</main>");
});
await new Promise((resolve) => server.listen(0, resolve));

const answer = await fetch(`http://localhost:${server.address().port}`);
const order = [];
for await (const chunk of answer.body) order.push(Buffer.from(chunk).toString().match(/<(header|main)>/)[1]);
console.log("parts arrive separately:", order);  // parts arrive separately: [ 'header', 'main' ]
server.close();
```

#### Show Where the Time Went

The `Server-Timing` header carries your own measurements to the browser. They appear in the Network panel and in your field data.

```javascript
const timings = { db: 182.4, render: 23.1, cache: 0.4 };
const header = Object.entries(timings).map(([name, ms]) => `${name};dur=${ms}`).join(", ");
console.log("Server-Timing:", header);  // Server-Timing: db;dur=182.4, render;dur=23.1, cache;dur=0.4
```

> **Analogy** 🎬
>
> **Picture it — a restaurant again**
>
> At once: the waiter brings everything together, after the slowest dish is ready. Streaming: bread and drinks come immediately, the main course follows. The kitchen is not faster, but nobody sits in front of an empty table.

> **Interactive animation:** `wp-streaming`

#### When to Use It & How to Approach Problems with It

1. **Split the TTFB with `Server-Timing`** before you optimise. Guessing is usually wrong.
2. **Same work for everybody?** Cache it ([topic 20](#20-caching-depth)).
3. **Several independent steps?** Do them at the same time.
4. **One slow part?** Stream the rest and send this part later.
5. **Look at p75 and p95.** Averages hide cold starts and locked tables.

- **Strength — Streaming needs no cache.** It also helps on personal pages that cannot be stored anywhere.
- **Weakness — The status code is already gone.** After the first byte you cannot send a 404 or a redirect any more. Check those things before.

> **Warning**
>
> Something in between may collect the whole answer and destroy the effect: a proxy with buffering, a compressor without flush, a security scanner. Test it from outside, not on your own computer.

### Questions

1. Four data sources, 620 ms. How fast can it be?

```text
user 80 ms, products 220 ms, prices 150 ms (needs products), reviews 170 ms
```

#### 1. One After the Other **620 ms**

The code reads well, but each `await` stops everything, even if the next step does not need the result.

```javascript
// Approach: the sum of all steps.
const ms = { user: 80, products: 220, prices: 150, reviews: 170 };
console.log("sequential:", Object.values(ms).reduce((a, b) => a + b), "ms");  // sequential: 620 ms
```

#### 2. Start Everything That Can Start **370 ms**

Draw the dependencies as arrows. Only `prices` has an arrow, coming from `products`. The time is the longest path through the drawing, not the sum.

```javascript
// Approach: every task waits only for what it needs. (Times are scaled down by 10 for the demo.)
const sleep = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms / 10, value));
const log = [];
const step = (name, ms) => sleep(ms, name).then((v) => (log.push(v), v));

const products = step("products", 220);
await Promise.all([step("user", 80), products, step("reviews", 170), products.then(() => step("prices", 150))]);
console.log("finished in this order:", log.join(", "));
// finished in this order: user, reviews, products, prices
console.log("longest path: products + prices =", 220 + 150, "ms");  // longest path: products + prices = 370 ms
// Trade-off: more load on the database at the same moment. Next step: stream the page and send prices last.
```

> **Interactive animation:** `q-parallel-queries`

2. A list page is fast with 10 orders and slow with 200

```text
SELECT * FROM orders LIMIT 200                 1 query
for each order: SELECT * FROM customers ...    200 queries, 1.5 ms each
```

#### 1. One Query per Row (N+1) **201 queries**

The loop hides the database calls. With 10 rows nobody notices them.

```javascript
// Approach: count the queries as the list grows.
const queries = (n) => 1 + n;
for (const n of [10, 200, 2000]) console.log(`${n} orders: ${queries(n)} queries, ${queries(n) * 1.5} ms`);
// 10 orders: 11 queries, 16.5 ms
// 200 orders: 201 queries, 301.5 ms
// 2000 orders: 2001 queries, 3001.5 ms
```

#### 2. Collect the IDs and Ask Once **2 queries**

Take all IDs first, remove duplicates, and fetch them together. Then connect the results with a `Map`.

```javascript
// Approach: two queries, no matter how long the list is.
let queries = 0;
const customers = { 1: "Ann", 2: "Bob", 3: "Cem" };
const db = {
    orders: () => (queries++, [{ id: 10, customer: 1 }, { id: 11, customer: 3 }, { id: 12, customer: 1 }]),
    customersByIds: (ids) => (queries++, ids.map((id) => ({ id, name: customers[id] }))), // WHERE id IN (...)
};
const orders = db.orders();
const byId = new Map(db.customersByIds([...new Set(orders.map((o) => o.customer))]).map((c) => [c.id, c.name]));
console.log(orders.map((o) => `${o.id}: ${byId.get(o.customer)}`).join(", "), "|", queries, "queries");
// 10: Ann, 11: Cem, 12: Ann | 2 queries
// A JOIN does the same inside the database. This version also works with two different services.
```

> **Interactive animation:** `q-n-plus-one`

3. The recommendations service sometimes needs 5 seconds. Protect the page

```text
Page without recommendations: 150 ms.  Recommendations: usually 60 ms, in 2% of the cases 5 s.
```

#### 1. Set a Time Limit and Have a Plan B **Never slower than the limit**

Ask: is the page useful without this part? If yes, it must never decide about the speed of the whole page. Race the call against a clock, and return something acceptable when the clock wins.

```javascript
// Approach: Promise.race with a time limit and a fallback.
const withLimit = (promise, ms, fallback) => {
    let timer;
    const limit = new Promise((resolve) => { timer = setTimeout(resolve, ms, fallback); });
    return Promise.race([promise, limit]).finally(() => clearTimeout(timer));
};
const service = (ms) => new Promise((resolve) => setTimeout(resolve, ms, "personal tips").unref());

console.log("normal day:", await withLimit(service(5), 100, "bestsellers"));  // normal day: personal tips
console.log("bad day:   ", await withLimit(service(5000), 100, "bestsellers"));  // bad day:    bestsellers
// Trade-off: 100 ms is a decision, not a law. Use the p95 of the healthy service as a start.
```

> **Interactive animation:** `q-time-limit`

<a id="unit-5"></a>

## Unit 5 — Inside the Browser

How the engine turns changes into pixels and runs your code. When you know these machines, you can predict what is expensive before you measure it.

---

<a id="25-rendering-pipeline"></a>

## 25. Style, Layout, Paint & Composite

### Theory

- **Style** `Which rules apply?` <!-- ok -->
- **Layout** `Where, and how big?` <!-- bad -->
- **Paint** `Which pixels?` <!-- ok -->
- **Composite** `Put layers together` <!-- great -->

After each change the browser goes through a fixed sequence, the **rendering pipeline**. A change enters at a certain step and triggers everything after it. So the question is always: how early does my change enter?

1. **JavaScript or CSS** changes something.
2. **Style:** for each touched element the browser finds out which rules apply. The cost grows with the number of elements and with complicated selectors.
3. **Layout:** sizes and positions. One element can influence many others: a longer headline moves the whole page.
4. **Paint:** the drawing instructions are written down, layer by layer.
5. **Raster and composite:** the layers are turned into pixels in small tiles, often on the graphics chip, and put on top of each other. This happens outside of the main thread.

```text
Example 1: Where does a change enter?

  JS --> Style --> Layout --> Paint --> Composite
                     ^          ^          ^
   width, font-size, |          |          |
   adding an element-+          |          |
   color, background, shadow ---+          |
   transform, opacity ---------------------+     (style runs in every case)
```

#### Layers

An element on its own **layer** can be moved without painting anything again. The browser creates layers for videos, `canvas`, 3D transforms, running transform animations and `will-change`.

1. **A layer costs memory:** width x height x 4 bytes, multiplied by the square of the pixel density.
2. **Elements above a layer** may have to become layers too, because the order must stay right.
3. **The invariant:** moving a layer never changes its content. As soon as the content changes, it has to be painted again.

> **Analogy** 🎬
>
> **Picture it — cartoon film**
>
> Style is the script, layout is the pencil sketch, paint is the ink on transparent sheets, and composite is stacking the sheets in front of the camera. If only one figure moves, you push its sheet. If the sketch changes, everything after it has to be done again.

> **Interactive animation:** `wp-pipeline`

#### When to Use It & How to Approach Problems with It

1. **Record the slow moment** and look which colour dominates: purple is style and layout, green is paint, yellow is JavaScript.
2. **Much purple?** Touch fewer elements, or change properties that need no layout.
3. **Much green?** Switch on "Paint flashing" in the *Rendering* panel. If the whole page flashes, look for the reason.
4. **Many layers?** The *Layers* panel shows them with their memory.

```javascript
// Style changes are collected. The layout is calculated only once, when somebody needs it.
document.body.innerHTML = "<div id=box style='width:100px;height:20px'></div>";
const box = document.querySelector("#box");
box.style.width = "200px";
box.style.width = "300px";
box.style.width = "400px"; // so far only notes, no layout
console.log("asking for the width starts the layout:", box.offsetWidth);
// asking for the width starts the layout: 400
```

- **Strength — The browser is lazy.** A hundred changes in one task lead to one layout and one paint.
- **Weakness — One question can destroy this.** If you ask for a size in between, the layout must be done immediately ([topic 26](#26-layout-thrashing)).

> **Warning**
>
> `will-change` is no magic speed switch. Set it shortly before the movement and remove it afterwards. Permanently on hundreds of elements it fills the memory.

> **Interview**
>
> "What happens between setting a class and seeing the result?" Style, layout, paint, composite. Then say which of them your change needs.

### Questions

1. Which steps does each change need?

```text
a) font-size  b) background-color  c) opacity  d) display: none  e) transform  f) box-shadow
```

#### 1. Ask Two Questions **Moves neighbours? Changes pixels?**

First: can other elements move because of it? Then it needs a layout, and everything after it. Second: do the pixels of the element itself look different? Then it needs a paint. If both answers are no, compositing is enough.

```javascript
// Approach: two questions decide about the entry point.
const changes = {
    "font-size": { moves: true }, "background-color": { pixels: true }, opacity: {},
    "display: none": { moves: true }, transform: {}, "box-shadow": { pixels: true },
};
const steps = ({ moves, pixels }) => ["style", moves && "layout", (moves || pixels) && "paint", "composite"].filter(Boolean);
for (const [name, c] of Object.entries(changes)) console.log(name.padEnd(17), steps(c).join(" > "));
// font-size         style > layout > paint > composite
// background-color  style > paint > composite
// opacity           style > composite
// display: none     style > layout > paint > composite
// transform         style > composite
// box-shadow        style > paint > composite
// opacity and transform skip the paint only if the element has its own layer, as during an animation.
```

> **Interactive animation:** `q-which-steps`

2. "will-change on every card" made the page slower. Why?

```text
120 cards, each 360 x 420 px, phone with density 3
```

#### 1. Calculate the Memory of the Layers **653 MB**

Each layer is a picture without compression: 4 bytes per pixel. On a phone with density 3, every CSS pixel becomes nine real ones.

```javascript
// Approach: pixels x 4 bytes, for all layers together.
const layerMb = (w, h, dpr) => (w * dpr * h * dpr * 4) / 1e6;
const one = layerMb(360, 420, 3);
console.log("one card:", one.toFixed(1), "MB, 120 cards:", Math.round(120 * one), "MB");
// one card: 5.4 MB, 120 cards: 653 MB
console.log("only the card that moves:", one.toFixed(1), "MB");  // only the card that moves: 5.4 MB
// The browser draws only what is near the screen, so the real value is lower. The direction is still right.
```

> **Interactive animation:** `q-layer-memory`

3. A shadow that fades in on hover stutters. Improve it

```text
.card { transition: box-shadow 0.3s }   .card:hover { box-shadow: 0 20px 60px ... }
```

#### 1. Animate the Shadow Itself **A paint in every frame**

`box-shadow` needs a paint, and a soft shadow is expensive to draw. During 0.3 s this happens in every frame.

```javascript
// Approach: count the paints during the animation.
const frames = Math.round(0.3 * 60);
console.log("paints:", frames, "| at 5 ms each:", frames * 5, "ms");  // paints: 18 | at 5 ms each: 90 ms
```

#### 2. Fade a Finished Shadow **One paint, then only opacity**

Draw the strong shadow once on a pseudo-element and leave it invisible. On hover only its `opacity` changes, and the browser fades a finished picture.

```css
.card { position: relative; }
.card::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    box-shadow: 0 20px 60px rgb(0 0 0 / 0.4);
    opacity: 0;
    transition: opacity 0.3s;
    pointer-events: none;
}
.card:hover::after { opacity: 1; }
```

- **Trade-off:** a bit more CSS and one more layer while it is moving. For a small, hard shadow it is not worth it.

> **Interactive animation:** `q-shadow-fade`

<a id="26-layout-thrashing"></a>

## 26. Layout Thrashing & Forced Reflows

### Theory

- **Cause** `Write, read, write, read` <!-- bad -->
- **Cure** `Read everything, then write` <!-- great -->
- **Danger List** `offsetWidth, getBoundingClientRect` <!-- bad -->
- **Best Cure** `Let CSS do it` <!-- great -->

The browser waits with the layout until the end of the task, and that is why many changes are cheap. But if your code *reads* a size after it has *written* something, the browser has to calculate at once, because it must give you the right answer. This is a **forced layout** (also: forced reflow). In a loop it happens again and again: **layout thrashing**.

1. **Writing** makes the layout invalid ("dirty"): `style`, `classList`, `textContent`, `append`.
2. **Reading** needs a valid layout: `offsetWidth`, `offsetTop`, `clientHeight`, `scrollTop`, `getBoundingClientRect()`, `getComputedStyle(...).width`, `innerText`, `focus()`.
3. **Read after write = forced layout.** Read after read costs nothing. Write after write costs nothing.

```text
Example 1: W = write, R = read, L = forced layout

  thrashing     W R(L) W R(L) W R(L) W R(L)      4 layouts, more with each element
  batched       R R R R  W W W W  ...  L         1 layout, at the end of the task
```

#### Count the Layouts

```javascript
// A model of the browser: writing makes the layout dirty, reading cleans it up.
function countLayouts(operations) {
    let dirty = false, layouts = 0;
    for (const op of operations) {
        if (op === "W") dirty = true;
        else if (dirty) { layouts++; dirty = false; }
    }
    return layouts + (dirty ? 1 : 0); // the normal one before the paint
}
console.log("mixed:  ", countLayouts([..."WRWRWRWRWR"]));  // mixed:   5
console.log("batched:", countLayouts([..."RRRRRWWWWW"]));  // batched: 1
```

> **Analogy** 🎬
>
> **Picture it — an accountant**
>
> You change a number and ask "what is the total?". They calculate everything. You change the next number and ask again. After 500 numbers they have calculated the total 500 times. Give them all changes at once, and ask once.

> **Interactive animation:** `wp-thrashing`

#### When to Use It & How to Approach Problems with It

1. **Purple blocks inside a yellow one** in the Performance panel mean forced layout. DevTools names the line of code.
2. **Look for loops** that contain both a size and a style.
3. **Separate the two phases:** first a loop that only reads, then a loop that only writes.
4. **Better: do not read at all.** Flexbox, Grid, `aspect-ratio`, container queries and `position: sticky` have replaced most measurements in JavaScript.
5. **To know a size after a change,** use a `ResizeObserver`. It reports the size after the layout, without forcing one.

- **Strength — The cure is usually a small change.** Two loops instead of one, and 400 ms become 5.
- **Weakness — Hard to see in the code.** The read may hide in a library, or in a function that is called `isVisible()`.

> **Warning**
>
> In development with ten rows nothing is noticeable. The cost grows with rows x layout time, and the layout time also grows with the number of rows.

### Questions

1. Make all cards equally high

```text
const cards = document.querySelectorAll(".card");  // 500 cards
```

#### 1. Read and Write in One Loop **One forced layout per card**

The code sets the height of a card and then reads the next one. Every read finds a dirty layout.

```javascript
// Approach: write and read alternately. We compare it with separate phases, on 500 real elements.
document.body.innerHTML = Array.from({ length: 500 }, (_, i) => `<div class=card>${"text ".repeat(i % 40)}</div>`).join("");
const cards = [...document.querySelectorAll(".card")];
function measure(run) {
    document.body.offsetHeight;          // start with a clean layout
    const start = performance.now();
    run();
    document.body.offsetHeight;          // count the last layout too
    return performance.now() - start;
}

const mixed = measure(() => {
    for (const card of cards) card.style.minHeight = `${card.offsetHeight + 1}px`; // read, write, read, write
});
const batched = measure(() => {
    const heights = cards.map((card) => card.offsetHeight);                        // only reading
    cards.forEach((card, i) => (card.style.minHeight = `${heights[i] + 1}px`));    // only writing
});
console.log("batched is more than 5 times faster:", mixed > 5 * batched);
// batched is more than 5 times faster: true
```

#### 2. Let CSS Do It **No measurement, no layout in JavaScript**

Ask why JavaScript should know the height at all. In a grid row all items are equally high by default. If all rows should be equal, one line is enough.

```css
.cards {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    grid-auto-rows: 1fr;      /* every row is as high as the highest one */
}
```

- **Trade-off:** none worth mentioning. The browser does it in one layout, also when the window changes its size.

> **Interactive animation:** `q-equal-heights`

2. Two independent widgets cause thrashing together. Coordinate them

```text
widget A: reads its width, writes its height      widget B: does the same
Each one is clean on its own. Called one after the other: R W R W R W
```

#### 1. A Small Scheduler for Reads and Writes **All reads first**

Each widget is well-behaved, but the mixture is not. So give both the same place to register their work: one list for reads, one for writes. Once per frame the lists are processed, first all reads and then all writes.

```javascript
// Approach: collect, then run in two phases (in the browser: inside requestAnimationFrame).
const reads = [], writes = [];
let planned = false;
const log = [];
const plan = () => { if (!planned) { planned = true; queueMicrotask(flush); } };
const read = (job) => { reads.push(job); plan(); };
const write = (job) => { writes.push(job); plan(); };
function flush() {
    planned = false;
    reads.splice(0).forEach((job) => job());
    writes.splice(0).forEach((job) => job());
}
for (const id of ["A", "B", "C"]) {
    read(() => {
        log.push(`R${id}`);
        write(() => log.push(`W${id}`));
    });
}
await null;
console.log(log.join(" "));  // RA RB RC WA WB WC
// This is the idea of the small library FastDOM. Trade-off: the result appears one step later.
```

> **Interactive animation:** `q-read-write-queue`

3. This scroll handler stutters. Find the hidden read

```javascript
window.addEventListener("scroll", () => {
    header.classList.toggle("small", window.scrollY > 100);          // write
    progress.style.width = `${(window.scrollY / (document.body.scrollHeight - innerHeight)) * 100}%`; // read, then write
});
```

#### 1. Sort the Lines into R and W **One forced layout per scroll event**

Mark each line. The first one writes (a class), the second one reads (`scrollHeight`). So each event forces a layout, for a value that hardly ever changes. Read it once and update it only when the size changes.

```javascript
// Approach: count forced layouts for 60 scroll events.
const perEvent = { before: ["W", "R", "W"], after: ["W", "W"] };
const forced = (ops) => {
    let dirty = true, n = 0; // the previous event has left a dirty layout
    for (const op of ops) { if (op === "W") dirty = true; else if (dirty) { n++; dirty = false; } }
    return n;
};
console.log("before:", 60 * forced(perEvent.before), "forced layouts per second");
// before: 60 forced layouts per second
console.log("after: ", 60 * forced(perEvent.after), "(scrollHeight comes from a ResizeObserver)");
// after:  0 (scrollHeight comes from a ResizeObserver)
// Even better: a CSS scroll-driven animation (animation-timeline: scroll()) needs no JavaScript at all.
```

<a id="27-containment"></a>

## 27. Containment, content-visibility & Virtual Lists

### Theory

- **content-visibility: auto** `Skip what is off-screen` <!-- great -->
- **contain** `Limit the damage` <!-- good -->
- **Virtual List** `30 rows instead of 10 000` <!-- great -->
- **Large DOM** `over 1400 elements` <!-- bad -->

Large pages are slow because each step of the pipeline has more to do. There are three ways to make the browser do less: tell it that parts are **independent**, let it **skip** what nobody sees, or **do not create** these elements at all.

1. **`contain: layout paint style`** promises: what happens in this box stays in this box. A change inside does not cause a layout of the rest.
2. **`content-visibility: auto`** contains this promise and also skips layout and paint of the content while the box is far away from the screen.
3. **`contain-intrinsic-size`** says how high the skipped box probably is. Without it the box counts as empty and the scroll bar jumps.
4. **A virtual list** creates only the visible rows and exchanges their content while the visitor scrolls.

```css
.comment {
    content-visibility: auto;
    contain-intrinsic-size: auto 180px;  /* "auto": remember the real size once it is known */
}
```

```javascript
// 400 sections: is the content of a far-away one really skipped?
document.body.innerHTML = "<style>section{content-visibility:auto;contain-intrinsic-size:auto 500px}</style>" +
    Array.from({ length: 400 }, (_, i) => `<section><p>Section ${i}</p></section>`).join("");
await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
const seen = (i) => document.querySelectorAll("section p")[i].checkVisibility({ contentVisibilityAuto: true });
console.log("section 0 is rendered:", seen(0), "| section 399:", seen(399));
// section 0 is rendered: true | section 399: false
console.log("place reserved for section 399:", document.querySelectorAll("section")[399].offsetHeight, "px");
// place reserved for section 399: 500 px
```

#### How a Virtual List Works

```text
Example 1: 10 000 rows with 40 px, window 600 px, scrolled to 80 000 px

  box with the full height: 400 000 px     (so the scroll bar is right)
  first row  = floor(80 000 / 40) - 5 = 1995
  last row   = ceil(80 600 / 40) + 5  = 2020
  created: 25 rows, moved down by 1995 x 40 px
```

The rows above and below the window (here 5) are called **overscan**. They prevent white gaps during fast scrolling.

> **Analogy** 🎬
>
> **Picture it — a theatre stage**
>
> The play takes place in 50 rooms, but the stage hands build only the room that the audience sees now, and prepare the next one behind the curtain. `content-visibility` means: the rooms exist, but nobody switches on the light. A virtual list means: the rooms are built only when they are needed.

> **Interactive animation:** `wp-virtual-list`

#### When to Use It & How to Approach Problems with It

1. **A long article or many sections of different kinds?** `content-visibility: auto`. Two lines of CSS, and the content can still be found with the page search.
2. **Thousands of similar rows?** A virtual list, from a library such as TanStack Virtual.
3. **A widget that changes often** inside a large page? `contain: content`.
4. **A few hundred rows?** Do nothing. Or use pages: "Show more" is also a solution.

- **Strength — Large effect on large pages.** The work depends on the size of the window and no longer on the amount of data.
- **Weakness — Virtual lists break things.** Ctrl+F, printing, screen readers and jumping to an anchor see only the rows that exist.

> **Warning**
>
> Do not put `content-visibility: auto` on the first screen. It gives you nothing there and can delay the LCP.

### Questions

1. Calculate the visible rows of a virtual list

```text
rowHeight 40, windowHeight 600, overscan 5, count 10000
Test with scrollTop 0, 80000 and at the very end.
```

#### 1. Divide, Round, Add a Margin, Limit **O(1) per scroll event**

Because all rows are equally high, a division tells you the row at each position. Then add the margin and make sure that you do not leave the list.

```javascript
// Approach: from pixels to row numbers.
function visibleRange({ scrollTop, rowHeight = 40, windowHeight = 600, overscan = 5, count = 10000 }) {
    const first = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan);
    const last = Math.min(count, Math.ceil((scrollTop + windowHeight) / rowHeight) + overscan);
    return { first, last, rows: last - first, offset: first * rowHeight };
}
console.log(visibleRange({ scrollTop: 0 }));  // { first: 0, last: 20, rows: 20, offset: 0 }
console.log(visibleRange({ scrollTop: 80000 }));  // { first: 1995, last: 2020, rows: 25, offset: 79800 }
console.log(visibleRange({ scrollTop: 400000 - 600 }));
// { first: 9980, last: 10000, rows: 20, offset: 399200 }
```

> **Interactive animation:** `q-visible-range`

2. The rows have different heights. How do you find the first visible one?

```text
heights: 40, 120, 60, 40, 200, 40, 80, 40       scrollTop = 300
```

#### 1. Prefix Sums and Binary Search **O(log n) per scroll event**

A division is not possible any more. Add up the heights once, so you know where each row *starts*. These numbers only grow, so you can search in them with halving.

```javascript
// Approach: start positions, then the last start that is <= scrollTop.
const heights = [40, 120, 60, 40, 200, 40, 80, 40];
const starts = [0];
for (const h of heights) starts.push(starts.at(-1) + h);

function rowAt(scrollTop) {
    let low = 0, high = heights.length - 1;
    while (low < high) {
        const mid = Math.ceil((low + high) / 2);
        if (starts[mid] <= scrollTop) low = mid; else high = mid - 1;
    }
    return low;
}
console.log("starts:", starts.join(" "));  // starts: 0 40 160 220 260 460 500 580 620
console.log("row at 300:", rowAt(300), "it starts at", starts[rowAt(300)]);  // row at 300: 4 it starts at 260
// Trade-off: unknown heights are estimated first and corrected after rendering. That is what the libraries do.
```

> **Interactive animation:** `q-variable-rows`

3. Three slow pages: which tool for which one?

```text
A) handbook, 300 sections, visitors search with Ctrl+F
B) log viewer, 200 000 lines, new ones every second
C) dashboard: a clock in the corner updates every second, and each time the whole page gets a layout
```

#### 1. Ask What Causes the Work **Skip, do not create, or limit**

A has much content that must exist. B has more data than any DOM can hold. C has a small change with a large effect. Three reasons, three tools.

```javascript
// Approach: two facts decide.
const tool = ({ elements, mustExist, smallChangeBigLayout }) =>
    smallChangeBigLayout ? "contain: content" : mustExist ? "content-visibility: auto" : elements > 2000 ? "virtual list" : "nothing";
console.log("A:", tool({ elements: 9000, mustExist: true }));  // A: content-visibility: auto
console.log("B:", tool({ elements: 200000 }));  // B: virtual list
console.log("C:", tool({ elements: 800, smallChangeBigLayout: true }));  // C: contain: content
```

> **Interactive animation:** `q-which-containment`

<a id="28-scheduling"></a>

## 28. The Event Loop & Scheduling Work

### Theory

- **Task** `One per turn` <!-- ok -->
- **Microtasks** `All of them, before the paint` <!-- bad -->
- **requestAnimationFrame** `Just before the paint` <!-- good -->
- **scheduler.yield()** `Pause and continue first` <!-- great -->

The **event loop** decides what runs next. It is a simple circle, and the order in it explains many performance problems.

1. **Take one task** from a queue: a click, a timer, a script, a message.
2. **Run all microtasks:** everything after `await`, `then` and `queueMicrotask`. If a microtask creates a new one, this one also runs now.
3. **Perhaps paint:** if it is time for a new frame, run `requestAnimationFrame` callbacks, then style, layout, paint.
4. **Start again.** If there is nothing to do, `requestIdleCallback` gets its chance.

```text
Example 1: One turn of the loop

  [ task ] -> [ microtask ][ microtask ] ... -> ( rAF -> style -> layout -> paint ) -> [ next task ]
                 until the queue is empty            only when a frame is due
```

The invariant: **between two microtasks nothing else can happen.** No click, no paint. That is why `await Promise.resolve()` is not a pause.

#### Tools for Giving Way

1. **`setTimeout(fn, 0)`** puts the rest at the *end* of the queue. Others can overtake it. After five nested calls the browser adds at least 4 ms each time.
2. **`await scheduler.yield()`** also gives way, but the rest of your work continues *before* other waiting tasks of the same priority. Input still comes first.
3. **`scheduler.postTask(fn, { priority })`** knows three levels: `user-blocking`, `user-visible` (default) and `background`.
4. **`requestIdleCallback`** runs only when there is nothing else to do, so it may take very long.

Chrome (from 129) and Firefox (from 142) support `scheduler.yield()`. Safari does not, so you need a fallback.

> **Analogy** 🎬
>
> **Picture it — a doctor's practice**
>
> A task is a patient in the waiting room. Microtasks are the "oh, one more question" of the patient who is already inside: everybody else keeps waiting. `setTimeout` means going back to the end of the line. `scheduler.yield()` means: "Let the emergency go first, but then it is my turn again."

> **Interactive animation:** `wp-event-loop`

#### When to Use It & How to Approach Problems with It

1. **Long loop?** Give way every 50 ms, or more often if somebody is typing.
2. **Work for the next picture?** `requestAnimationFrame`.
3. **Statistics, preparation, saving?** `background` or `requestIdleCallback` with a `timeout`.
4. **New input makes the old work useless?** Then you need a way to cancel it: an `AbortSignal`.

```javascript
// The order puzzle. Write down your answer first.
console.log("1 script");
setTimeout(() => console.log("5 timer"), 0);
Promise.resolve().then(() => {
    console.log("3 microtask");
    queueMicrotask(() => console.log("4 microtask from a microtask"));
});
console.log("2 script ends");
// 1 script
// 2 script ends
// 3 microtask
// 4 microtask from a microtask
// 5 timer
```

- **Strength — No more threads needed.** Good order alone makes a page feel fast.
- **Weakness — Pauses need care.** During a pause the world can change: the data is different, the element is gone.

> **Warning**
>
> A loop with `await` over things that are already finished blocks exactly like a loop without `await`. It creates only microtasks.

> **Interview**
>
> "What is the difference between a task and a microtask?" The browser can paint and handle input between two tasks, but never between two microtasks.

### Questions

1. When can the browser paint? Compare two loops

```javascript
for (const item of items) { work(item); await Promise.resolve(); }  // A
for (const item of items) { work(item); await scheduler.yield(); }  // B
```

#### 1. Let a Timer Play the Role of a Click **A is overtaken by nobody**

A waiting timer behaves like a waiting click: it needs its own task. Start one before the loop and look at which position it gets its turn.

```javascript
// Approach: note when another task gets a chance.
const giveWay = () => new Promise((resolve) => setImmediate(resolve)); // stands for scheduler.yield() in Node
async function loop(pause) {
    const log = [];
    setImmediate(() => log.push("CLICK"));
    for (let i = 1; i <= 4; i++) {
        log.push(i);
        await pause();
    }
    await giveWay();
    return log.join(" ");
}
console.log("A, microtask:", await loop(() => Promise.resolve()));  // A, microtask: 1 2 3 4 CLICK
console.log("B, real pause:", await loop(giveWay));  // B, real pause: 1 CLICK 2 3 4
```

> **Interactive animation:** `q-micro-vs-yield`

2. A search over 200 000 entries, and every letter makes the old search useless

```text
The visitor types "s", "sh", "sho". Each search takes 300 ms in one piece.
```

#### 1. Finish Every Search **900 ms for one useful result**

Without a way to stop, all three searches run to the end, one after the other.

```javascript
// Approach: count the pieces of work.
const pieces = 6; // 300 ms in pieces of 50 ms
console.log("work:", 3 * pieces * 50, "ms, useful:", pieces * 50, "ms");  // work: 900 ms, useful: 300 ms
```

#### 2. Pieces Plus Cancel **Old work stops at the next pause**

Cut the work into pieces and look at an `AbortSignal` after each pause. A new letter cancels the previous search.

```javascript
// Approach: every pause is a chance to stop.
const pause = () => new Promise((resolve) => setImmediate(resolve));
let done = 0;
async function search(text, signal) {
    for (let piece = 1; piece <= 6; piece++) {
        done++;                                  // 50 ms of work
        await pause();
        if (signal.aborted) return `"${text}" stopped after piece ${piece}`;
    }
    return `"${text}" finished`;
}
let controller = new AbortController();
const results = [];
for (const text of ["s", "sh", "sho"]) {
    controller.abort();
    controller = new AbortController();
    results.push(search(text, controller.signal));
    await pause();                               // the visitor types the next letter
}
console.log((await Promise.all(results)).join("\n"));
// "s" stopped after piece 2
// "sh" stopped after piece 2
// "sho" finished
console.log("work:", done * 50, "ms instead of 900 ms");  // work: 500 ms instead of 900 ms
```

> **Interactive animation:** `q-cancel-search`

3. Build a queue with priorities

```text
Jobs: "statistics" (background), "preview" (visible), "answer the click" (blocking), "log" (background)
The order of arrival is as listed. The most important one should run first.
```

#### 1. Always Take the Most Important Waiting Job **One job per turn**

The difference to a normal queue: after each job you choose again. So an important job that arrives late still overtakes the others.

```javascript
// Approach: a small version of scheduler.postTask.
const levels = ["user-blocking", "user-visible", "background"];
const queues = Object.fromEntries(levels.map((l) => [l, []]));
let running = false;
const order = [];

function postTask(job, priority = "user-visible") {
    queues[priority].push(job);
    if (!running) { running = true; setImmediate(turn); }
}
function turn() {
    const job = levels.map((l) => queues[l]).find((q) => q.length)?.shift();
    if (!job) { running = false; return; }
    job();
    setImmediate(turn); // choose again after every job
}
postTask(() => order.push("statistics"), "background");
postTask(() => order.push("preview"));
postTask(() => order.push("answer the click"), "user-blocking");
postTask(() => order.push("log"), "background");
await new Promise((resolve) => setTimeout(resolve, 20));
console.log(order.join(" > "));  // answer the click > preview > statistics > log
// Trade-off: "background" can wait for ever if more important jobs keep coming. Real schedulers have a limit.
```

> **Interactive animation:** `q-priority-queue`

<a id="29-v8"></a>

## 29. How V8 Runs Your Code

### Theory

- **Interpreter** `Starts at once, slow` <!-- ok -->
- **Optimised Code** `Fast, based on bets` <!-- great -->
- **Hidden Class** `The shape of an object` <!-- good -->
- **Broken Bet** `Deoptimisation` <!-- bad -->

JavaScript has no types in its code, and yet it is often nearly as fast as compiled languages. The engine watches what your code really does and bets that it will stay like that. V8, the engine of Chrome, Edge and Node, works in stages.

1. **Parse:** functions are first only skimmed (**lazy parsing**). They are read completely when they are called for the first time.
2. **Ignition** runs the code as bytecode, immediately but slowly, and takes notes: which types arrive here?
3. **Sparkplug and Maglev** produce simple and then better machine code for functions that run often.
4. **TurboFan** produces the fastest code, based on the notes: "`x` was always an integer".
5. **Deoptimisation:** if a bet fails, the engine throws the code away and goes back to the bytecode.

#### Hidden Classes

Engines give each object a **hidden class**, a plan of which property is stored in which place. If all objects have the same plan, reading a property is a single step. If they are different, the engine has to look up the place.

```javascript
import v8 from "node:v8";
v8.setFlagsFromString("--allow-natives-syntax"); // only for experiments
const sameShape = new Function("a", "b", "return %HaveSameMap(a, b)");

const a = { x: 1, y: 2 };
const b = { x: 5, y: 9 };
const c = { y: 2, x: 1 };        // other order
const d = { x: 1 }; d.y = 2;     // same order, one after the other
const e = { x: 1, y: 2 }; delete e.x;
console.log("same order:        ", sameShape(a, b));  // same order:         true
console.log("other order:       ", sameShape(a, c));  // other order:        false
console.log("added later:       ", sameShape(a, d));  // added later:        false
console.log("after delete:      ", sameShape(b, e));  // after delete:       false
```

The third line surprises many people: `d` has the same properties in the same order, but it started its life with only one. A different history means a different plan.

1. **Create objects completely** and always in the same order.
2. **Do not use `delete`** in hot code. Set the value to `undefined`, or use a `Map`.
3. **Do not mix types** in one field: a number stays a number, and "no value" is `null` from the start.

```text
Example 1: How many shapes does one place in the code see?

  1 shape         monomorphic     "it is always there"         fastest
  2 to 4 shapes   polymorphic     check a short list           ok
  more            megamorphic     search in a big table        slow
```

> **Analogy** 🎬
>
> **Picture it — a post office worker**
>
> If every parcel has the address at the top left, the worker sorts without looking for it. With three kinds of parcels they check three places. If each parcel is different, they have to turn every one of them around.

> **Interactive animation:** `wp-v8-tiers`

#### When to Use It & How to Approach Problems with It

1. **First check whether it matters.** For almost all web code, loading and layout are far more important than hidden classes.
2. **It matters in hot code:** loops over many thousands of objects, parsers, games, charts.
3. **Look at the profile first,** then at the algorithm, then at the shapes. An O(N²) loop does not become good because of hidden classes.
4. **For startup:** less code is the only thing that always works. V8 can store compiled code from the second or third visit on (**code cache**), if the file has not changed.

- **Strength — Normal, clean code is already fast.** Same objects, same types: exactly what TypeScript encourages anyway.
- **Weakness — Rules of the engine change.** Many "tricks" from old articles are wrong today. Measure, do not believe.

> **Warning**
>
> Small tests are misleading: the engine may remove code whose result nobody uses, and the first runs are slower. Use a tool such as `mitata` and look at real pages too.

### Questions

1. Which of these loops confuse the engine?

```text
A) users.map(u => u.name)   all users come from the same function
B) the same, but users have optional fields: {name}, {name, age}, {age, name}, {name, city}, {city, name}
```

#### 1. Count the Shapes **1 against 5**

Write down the order of the properties for each object. Every different order is a different shape. Repair it at the place where the objects are created, not in the loop.

```javascript
// Approach: the list of keys in their order stands for the shape.
const shape = (o) => Object.keys(o).join(",");
const kind = (n) => (n === 1 ? "monomorphic" : n <= 4 ? "polymorphic" : "megamorphic");
const count = (list) => { const n = new Set(list.map(shape)).size; return `${n} shapes, ${kind(n)}`; };

const mixed = [{ name: "a" }, { name: "b", age: 1 }, { age: 2, name: "c" }, { name: "d", city: "x" }, { city: "y", name: "e" }];
const createUser = ({ name, age = null, city = null }) => ({ name, age, city }); // always all fields, always this order
console.log("before:", count(mixed));  // before: 5 shapes, megamorphic
console.log("after: ", count(mixed.map(createUser)));  // after:  1 shapes, monomorphic
```

> **Interactive animation:** `q-count-shapes`

2. Why does `includes` in a loop get so slow?

```text
allowed: 20 000 IDs in an array. orders: 20 000. Keep only orders with an allowed ID.
```

#### 1. Array.includes **O(N x M), 200 million comparisons on average**

Each order walks through the array. No engine trick helps if the amount of work is wrong.

```javascript
// Approach: count the comparisons instead of the milliseconds.
const n = 20000;
let comparisons = 0;
for (let i = 0; i < n; i++) comparisons += i + 1; // ID number i is found after i + 1 steps
console.log("comparisons:", comparisons.toLocaleString("en-US"));  // comparisons: 200,010,000
```

#### 2. A Set **O(N + M)**

A `Set` finds an entry in one step on average. Building it costs one pass.

```javascript
// Approach: build once, look up in one step.
const allowed = new Set(Array.from({ length: 20000 }, (_, i) => i * 2));
const orders = Array.from({ length: 20000 }, (_, i) => ({ id: i }));
const kept = orders.filter((o) => allowed.has(o.id));
console.log("kept:", kept.length, "| steps:", (allowed.size + orders.length).toLocaleString("en-US"));
// kept: 10000 | steps: 40,000
// Trade-off: a Set needs more memory. For lists with fewer than about 50 entries an array is just as good.
```

> **Interactive animation:** `q-includes-vs-set`

3. 900 KB of JavaScript: why is the second visit so much faster, even without the network?

```text
First visit:  parse and compile 180 ms.   Third visit: 25 ms.   After each release: 180 ms again.
```

#### 1. The Code Cache and One Big File **Split what changes from what stays**

V8 stores the compiled code together with the file in the HTTP cache. A changed file is a new file, and the cache is lost. If your code and the libraries are in one file, each little fix throws everything away.

```javascript
// Approach: compile time after a release, with one bundle and with two.
const msPerKb = 0.2, cachedShare = 0.14;
const files = { app: 200, libraries: 700 };
const fresh = (kb) => kb * msPerKb, cached = (kb) => kb * msPerKb * cachedShare;
console.log("one bundle: ", fresh(files.app + files.libraries).toFixed(0), "ms");  // one bundle:  180 ms
console.log("two bundles:", (fresh(files.app) + cached(files.libraries)).toFixed(0), "ms");
// two bundles: 60 ms
// The same split also helps the HTTP cache: visitors load 200 KB instead of 900 KB after a release.
```

<a id="30-memory"></a>

## 30. Memory, Leaks & Garbage Collection

### Theory

- **Rule** `Reachable means kept` <!-- ok -->
- **Leak** `Reachable, but useless` <!-- bad -->
- **Young Objects** `Cleaned up cheaply` <!-- good -->
- **Proof** `Compare heap snapshots` <!-- great -->

You do not free memory in JavaScript. The **garbage collector** (GC) does it. It starts at the **roots** (global objects, running functions) and follows all references. What it can reach stays. Everything else is removed.

1. **A leak is something that you do not need any more, but that is still reachable.**
2. **Most objects die young.** So the memory has a small area for new objects, which is cleaned often and quickly, and a large one for those that have survived.
3. **Cleaning takes time.** Most of it runs next to your code, but short pauses remain. Whoever creates a lot of garbage in every frame loses frames.
4. **A growing memory makes everything slower,** and on phones the tab is closed.

#### The Five Usual Leaks

```text
Example 1: Who is still holding the object?

  1. listener on window or document     window -> listener -> component
  2. setInterval that never stops       timer  -> function -> data
  3. Map or array as a cache            module -> Map -> every entry since the start
  4. removed element in a variable      variable -> <div> -> the whole tree around it
  5. observer or subscription           store -> callback -> component
```

#### Clean Up with One Signal

```javascript
// One AbortController per component: everything that was registered goes away together.
const target = new EventTarget(); // stands for window
let calls = 0;

function openDialog() {
    const controller = new AbortController();
    const { signal } = controller;
    target.addEventListener("resize", () => calls++, { signal });
    target.addEventListener("keydown", () => calls++, { signal });
    return () => controller.abort(); // the only cleanup you need
}
const close = openDialog();
target.dispatchEvent(new Event("resize"));
close();
target.dispatchEvent(new Event("resize"));
console.log("calls:", calls);  // calls: 1
```

> **Analogy** 🎬
>
> **Picture it — balloons**
>
> Each object is a balloon, and each reference is a string that somebody holds. If nobody holds a string any more, the balloon flies away. A leak is a hand that nobody remembers, and it still holds a string.

> **Interactive animation:** `wp-reachable`

#### When to Use It & How to Approach Problems with It

1. **The page gets slower the longer it is open?** Suspect a leak.
2. **Three snapshots:** Memory panel, heap snapshot. Then do the action ten times (open and close a dialog), take a snapshot, do it ten more times, take a third one.
3. **Compare 2 and 3** and look for numbers that fit your action: exactly 10 new objects of one kind.
4. **Read the "Retainers"** from bottom to top. They name the hand that holds the string.
5. **In the field:** sudden closing of tabs and growing INP during long visits are the signs.

- **Strength — Most leaks have one line as their reason.** And one line as the cure.
- **Weakness — Not every growth is a leak.** The engine cleans up when it wants to. Click on the bin symbol before you measure.

> **Warning**
>
> Single-page apps suffer most. With normal page changes the browser throws everything away, in an SPA the page lives for hours.

### Questions

1. Prove that this cache leaks, and repair it

```text
const cache = new Map();   cache.set(user, expensiveResult);   // for every user object
```

#### 1. Map: Strong References **Nothing is ever freed**

The `Map` holds its keys. Even if nobody else knows the user object any more, it stays reachable through the module.

```javascript
// Approach: watch an object with a WeakRef. (Run with: node --expose-gc)
const cache = new Map();
let user = { name: "Ann" };
cache.set(user, "result");
const watch = new WeakRef(user);
user = null;                                    // we do not need it any more
await new Promise((resolve) => setTimeout(resolve, 10));
globalThis.gc();
console.log("still in memory:", watch.deref() !== undefined);  // still in memory: true
```

#### 2. WeakMap: the Entry Lives as Long as the Key **Freed automatically**

A `WeakMap` does not hold its keys. When the last other reference disappears, the entry goes too.

```javascript
// Approach: the same test with a WeakMap.
const cache = new WeakMap();
let user = { name: "Ann" };
cache.set(user, "result");
const watch = new WeakRef(user);
user = null;
await new Promise((resolve) => setTimeout(resolve, 10));
globalThis.gc();
console.log("still in memory:", watch.deref() !== undefined);  // still in memory: false
// Trade-off: keys must be objects, and you cannot list the entries or count them.
```

> **Interactive animation:** `q-weakmap`

2. The keys are strings. Limit the cache another way

```text
Search results by text. At most 3 entries. Throw away what has not been used for the longest time.
```

#### 1. LRU with a Map **O(1) per access**

A `Map` remembers the order of insertion. If you remove an entry on each use and insert it again, the oldest one is always at the front.

```javascript
// Approach: the order in the Map is the order of use.
class LRU {
    constructor(max) { this.max = max; this.map = new Map(); }
    get(key) {
        if (!this.map.has(key)) return undefined;
        const value = this.map.get(key);
        this.map.delete(key);
        this.map.set(key, value); // now it is the newest one
        return value;
    }
    set(key, value) {
        this.map.delete(key);
        this.map.set(key, value);
        if (this.map.size > this.max) this.map.delete(this.map.keys().next().value);
    }
}
const cache = new LRU(3);
for (const text of ["shoes", "socks", "hats"]) cache.set(text, `${text}!`);
cache.get("shoes");
cache.set("bags", "bags!");
console.log([...cache.map.keys()].join(", "));  // hats, shoes, bags
// "socks" had to go. Every cache needs a limit or an end, otherwise it is a leak with a nice name.
```

> **Interactive animation:** `q-lru`

3. An animation has small, regular breaks. The profile shows "Minor GC"

```text
In each frame, for 5000 particles:  particle.pos = { x: p.x + vx, y: p.y + vy }
```

#### 1. Count the Garbage and Reuse It **300 000 objects per second become 0**

Every frame creates 5000 objects that live for only 16 ms. Cleaning them is cheap, but it happens very often. Change the existing numbers, or keep them in a typed array.

```javascript
// Approach: one Float32Array instead of thousands of small objects.
const count = 5000, fps = 60;
console.log("objects per second:", (count * fps).toLocaleString("en-US"));  // objects per second: 300,000

const positions = new Float32Array(count * 2); // x0, y0, x1, y1, ...
const speeds = new Float32Array(count * 2).fill(0.5);
function step() { for (let i = 0; i < positions.length; i++) positions[i] += speeds[i]; }
step(); step();
console.log("first particle:", positions[0], positions[1], "| memory:", positions.byteLength / 1000, "KB, once");
// first particle: 1 1 | memory: 40 KB, once
// Trade-off: harder to read. Do this only in code that runs in every frame.
```

> **Interactive animation:** `q-gc-frames`

<a id="31-workers-wasm"></a>

## 31. Web Workers, OffscreenCanvas & WebAssembly

### Theory

- **Worker** `A second thread` <!-- great -->
- **No Access** `to the DOM` <!-- bad -->
- **Copy** `Structured clone` <!-- ok -->
- **Transfer** `Hand over, no copy` <!-- great -->

A **Web Worker** runs JavaScript on another thread. The work takes as long as before, but it does not block anybody: clicks, scrolling and animations go on.

1. **Workers have no DOM.** They receive data, calculate and send back a result.
2. **They talk with messages.** `postMessage` copies the data (**structured clone**). Large objects cost time on *both* sides.
3. **Some objects can be transferred** instead of copied: `ArrayBuffer`, `ImageBitmap`, `OffscreenCanvas`, streams. The sender then loses them.
4. **`OffscreenCanvas`** lets a worker draw, so that even complicated graphics do not block.
5. **Starting costs a few milliseconds and memory.** Start one worker and keep it.

```javascript
// Copy or hand over? structuredClone uses the same mechanism as postMessage.
const image = new Uint8Array(8_000_000);
const copy = structuredClone(image);
console.log("after copying, sender still has", image.byteLength, "bytes, receiver", copy.byteLength);
// after copying, sender still has 8000000 bytes, receiver 8000000

const moved = structuredClone(image, { transfer: [image.buffer] });
console.log("after transfer, sender has", image.byteLength, "bytes, receiver", moved.byteLength);
// after transfer, sender has 0 bytes, receiver 8000000
```

```javascript
// main.js
const worker = new Worker(new URL("./filter.worker.js", import.meta.url), { type: "module" });
worker.postMessage({ pixels }, [pixels.buffer]);          // the second argument hands the memory over
worker.onmessage = ({ data }) => showImage(data.pixels);

// filter.worker.js
self.onmessage = ({ data: { pixels } }) => {
    for (let i = 0; i < pixels.length; i += 4) pixels[i] = 255 - pixels[i]; // red channel
    self.postMessage({ pixels }, [pixels.buffer]);
};
```

#### WebAssembly

**WebAssembly** (Wasm) is a compact format for compiled code from languages such as Rust, C++ or Go. It is not "faster JavaScript" in general.

1. **Good for** long calculations with numbers: images, video, audio, compression, encryption, physics, and existing C++ libraries.
2. **Bad for** working with the DOM and with many small calls between JavaScript and Wasm.
3. **Predictable:** there are no wrong bets of the engine and no garbage collection in the way.

> **Analogy** 🎬
>
> **Picture it — a second cook**
>
> A second cook in another kitchen does not cook faster, but the waiter in front is free again. Everything has to be carried back and forth, so it is not worth it for a boiled egg. To transfer means to hand over the pot itself, not a copy of the soup.

> **Interactive animation:** `wp-worker`

#### When to Use It & How to Approach Problems with It

1. **Is the work long (over 50 ms) and independent of the DOM?** Worker.
2. **Is most of the time spent on the DOM?** A worker does not help. Reduce the DOM work.
3. **How large is the data?** Calculate the copy too. Use transfer or send only what is needed.
4. **Still too slow in the worker, with much arithmetic?** Then think about Wasm.
5. **The library Comlink** makes a worker look like a normal asynchronous function.

- **Strength — The only way to really parallel JavaScript.** Heavy work and a smooth page at the same time.
- **Weakness — More complexity.** Own files, messages, errors on the other side, results that arrive late.

> **Warning**
>
> Large nested objects are slow to copy, and the copy runs on the main thread too. If you send 50 MB of JSON objects into a worker, you have only exchanged one block for another.

### Questions

1. Is a worker worth it here?

```text
A) filter for a photo: 400 ms work, 8 MB pixels       B) sort 100 numbers: 0.1 ms work
C) analyse a JSON tree: 120 ms work, copying takes 45 ms in each direction
```

#### 1. Compare the Block Before and After **What stays on the main thread?**

The total time is not the point. Ask how long the main thread is blocked, with and without the worker. With a transfer almost nothing remains, with a copy it depends on the data.

```javascript
// Approach: the remaining block on the main thread.
const cases = {
    A: { work: 400, copy: 0.1, note: "transfer" }, B: { work: 0.1, copy: 0.2, note: "message costs more than the work" },
    C: { work: 120, copy: 90, note: "copying is almost as bad" },
};
for (const [id, { work, copy, note }] of Object.entries(cases)) {
    console.log(`${id}: block ${work} ms -> ${copy} ms (${note}) ->`, work > 50 && copy < work / 4 ? "worker" : "no worker");
}
// A: block 400 ms -> 0.1 ms (transfer) -> worker
// B: block 0.1 ms -> 0.2 ms (message costs more than the work) -> no worker
// C: block 120 ms -> 90 ms (copying is almost as bad) -> no worker
// For C: load the JSON text inside the worker and send only the small result back. Then the copy disappears.
```

> **Interactive animation:** `q-worker-worth`

2. Turn messages into a function that you can await

```text
const result = await call("square", 7);      // several calls may be on the way at the same time
```

#### 1. A Number for Each Request **Match answers to questions**

Answers can arrive in any order. So every question gets a number, and a `Map` remembers who is waiting for which number.

```javascript
// Approach: IDs plus a Map of waiting promises. (In the browser: new Worker(url).)
import { Worker } from "node:worker_threads";
const worker = new Worker(`
    const { parentPort } = require("node:worker_threads");
    const jobs = { square: (n) => n * n, sum: (list) => list.reduce((a, b) => a + b, 0) };
    parentPort.on("message", ({ id, name, input }) => {
        try { parentPort.postMessage({ id, result: jobs[name](input) }); }
        catch (error) { parentPort.postMessage({ id, error: error.message }); }
    });
`, { eval: true });

let nextId = 0;
const waiting = new Map();
worker.on("message", ({ id, result, error }) => {
    const { resolve, reject } = waiting.get(id);
    waiting.delete(id);
    error ? reject(new Error(error)) : resolve(result);
});
const call = (name, input) => new Promise((resolve, reject) => {
    waiting.set(++nextId, { resolve, reject });
    worker.postMessage({ id: nextId, name, input });
});
console.log(await Promise.all([call("square", 7), call("sum", [1, 2, 3])]));  // [ 49, 6 ]
console.log(await call("unknown", 1).catch((e) => `error: ${e.message}`));
// error: jobs[name] is not a function
await worker.terminate();
```

> **Interactive animation:** `q-worker-rpc`

3. Run a function in WebAssembly from JavaScript

```text
Function: add(a, b) for 32-bit integers. What is different from normal JavaScript?
```

#### 1. The Smallest Possible Module **41 bytes**

A module is a list of bytes with sections: types, functions, exports, code. Normally a compiler writes them. For once by hand, you see that there is no magic, and that the numbers have fixed types.

```javascript
// Approach: write the bytes of a module that adds two i32 numbers.
const bytes = new Uint8Array([
    0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00,                   // "\0asm", version 1
    0x01, 0x07, 0x01, 0x60, 0x02, 0x7f, 0x7f, 0x01, 0x7f,             // type: (i32, i32) -> i32
    0x03, 0x02, 0x01, 0x00,                                           // one function of this type
    0x07, 0x07, 0x01, 0x03, 0x61, 0x64, 0x64, 0x00, 0x00,             // export "add"
    0x0a, 0x09, 0x01, 0x07, 0x00, 0x20, 0x00, 0x20, 0x01, 0x6a, 0x0b, // local.get 0, local.get 1, i32.add
]);
const { instance } = await WebAssembly.instantiate(bytes);
const { add } = instance.exports;
console.log(bytes.length, "bytes:", add(2, 3));  // 41 bytes: 5
console.log("too large for 32 bits:", add(2147483647, 1), "| JavaScript:", 2147483647 + 1);
// too large for 32 bits: -2147483648 | JavaScript: 2147483648
// For one addition the call costs more than the work. Send large blocks of work, not small ones.
```

<a id="unit-6"></a>

## Unit 6 — Mastering the Metrics

Take each Core Web Vital apart, measure real visitors, draw honest conclusions from the numbers, and find the line of code behind them.

---

<a id="32-lcp-depth"></a>

## 32. LCP in Depth: The Four Subparts

### Theory

- **TTFB** `about 40%` <!-- ok -->
- **Load Delay** `under 10%` <!-- great -->
- **Load Duration** `about 40%` <!-- ok -->
- **Render Delay** `under 10%` <!-- great -->

A bad LCP can have very different reasons. So do not optimise "the LCP". Cut it into four parts that follow each other without a gap. Their sum is exactly the LCP.

1. **Time to first byte:** until the HTML starts to arrive.
2. **Resource load delay:** from there until the browser *starts* to load the LCP image.
3. **Resource load duration:** the download of the image.
4. **Element render delay:** the image is there, but it is not visible yet.

```text
Example 1: A typical slow page, LCP = 3.8 s

  |-- TTFB 0.7 --|------ load delay 1.6 ------|- load 0.5 -|---- render delay 1.0 ----|
   server         image is found late          file size    script or CSS still blocks

  Goal: the two delays close to zero. While you wait, something should be loading.
```

The percentages above are a guideline from Google, not a law. The important idea: the two **delays** are pure waste. In the field data of slow sites they are often larger than the download itself.

#### Which Cure for Which Part?

1. **TTFB:** CDN, cache, streaming ([topics 12](#12-cdn-ttfb) and [24](#24-server-time)).
2. **Load delay:** `<img>` in the HTML, no `loading="lazy"`, `fetchpriority="high"`, no foreign domain.
3. **Load duration:** right size, AVIF, CDN.
4. **Render delay:** fewer blocking styles and scripts, no fade-in, no hiding until an A/B test has decided.

If the LCP element is **text**, parts 2 and 3 are zero, and everything that is left is render delay: CSS, fonts, scripts.

#### What Counts as LCP?

1. **Candidates:** `<img>`, images in SVG, the first frame of a `<video>` or its poster, CSS backgrounds with `url()`, and blocks of text.
2. **Reported again and again:** each time a larger element appears, there is a new candidate. The last one counts.
3. **It ends with the first tap, key press or scroll.** After that the visitor is using the page.
4. **Ignored:** invisible elements, and images with so little information that they are probably placeholders.

```javascript
// The browser reports every new, larger candidate.
const image = (w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><path d="${"M0 0L9 9".repeat(2000)}"/></svg>`)}`;
const names = [];
new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) names.push(entry.element.tagName);
}).observe({ type: "largest-contentful-paint", buffered: true });

document.body.innerHTML = "<h1>Summer sale</h1>";
await new Promise((resolve) => setTimeout(resolve, 100));
const photo = new Image(500, 400);
photo.src = image(500, 400);
document.body.append(photo);
await new Promise((resolve) => setTimeout(resolve, 200));
console.log("candidates:", names.join(" -> "));  // candidates: H1 -> IMG
```

> **Analogy** 🎬
>
> **Picture it — a parcel**
>
> How long until it arrives? It has to be packed (TTFB), it lies around until somebody picks it up (load delay), it travels (load duration), and it stands in front of a closed door (render delay). A faster lorry does not help if the parcel lies around for two days.

> **Interactive animation:** `wp-lcp-subparts`

#### When to Use It & How to Approach Problems with It

1. **Find the element first,** in the field data too. It can be a different one on a phone.
2. **Measure the four parts.** The Performance panel shows them as "LCP breakdown".
3. **Take the largest delay,** not the part you know best.
4. **After each change measure again,** because the waste can move to the next part.

- **Strength — No more guessing.** Four numbers point to four different teams and cures.
- **Weakness — Parts can hide each other.** A faster image is worthless as long as a script hides it.

> **Warning**
>
> The time can move instead of getting shorter. If you compress the image but a render-blocking script still runs, "load duration" becomes smaller and "render delay" grows by the same amount.

### Questions

1. Calculate the four parts from time stamps

```text
TTFB 620, image: requestStart 2150, responseEnd 2560, LCP 2640   (ms since the start)
```

#### 1. Three Subtractions **The sum must fit**

Put the four time stamps on a line. Each part is the distance to the previous one. In the end check that the sum is the LCP, then you have not forgotten anything.

```javascript
// Approach: differences between neighbours.
function lcpParts({ ttfb, requestStart, responseEnd, lcp }) {
    const start = Math.max(ttfb, requestStart ?? 0), end = Math.max(start, responseEnd ?? 0); // text: no resource
    return { ttfb, loadDelay: start - ttfb, loadDuration: end - start, renderDelay: lcp - end };
}
const parts = lcpParts({ ttfb: 620, requestStart: 2150, responseEnd: 2560, lcp: 2640 });
console.log(parts, "sum:", Object.values(parts).reduce((a, b) => a + b));
// { ttfb: 620, loadDelay: 1530, loadDuration: 410, renderDelay: 80 } sum: 2640
console.log("text:", lcpParts({ ttfb: 620, lcp: 1900 }));
// text: { ttfb: 620, loadDelay: 0, loadDuration: 0, renderDelay: 1280 }
const [worst] = Object.entries(parts).sort((a, b) => b[1] - a[1])[0];
console.log("start with:", worst);  // start with: loadDelay
```

> **Interactive animation:** `q-lcp-parts`

2. Three pages with an LCP of 3.5 s. Three different cures

```text
        TTFB   load delay   load duration   render delay
A       2400      100            800             200
B        500     2100            700             200
C        500      100            400            2500
```

#### 1. Largest Part, Then the Matching Cure **Same number, different problem**

Look at which column stands out. This is why advice such as "use WebP" without a look at the parts is a lottery ticket.

```javascript
// Approach: compare each part with its share in a healthy page.
const cures = {
    ttfb: "cache the HTML at the CDN, look at the database",
    loadDelay: "put the image into the HTML, remove lazy, add fetchpriority",
    loadDuration: "resize, AVIF",
    renderDelay: "remove blocking scripts, fade-ins and hiding by A/B tools",
};
const healthy = { ttfb: 0.4, loadDelay: 0.1, loadDuration: 0.4, renderDelay: 0.1 };
const pages = { A: [2400, 100, 800, 200], B: [500, 2100, 700, 200], C: [500, 100, 400, 2500] };
for (const [name, values] of Object.entries(pages)) {
    const excess = Object.keys(healthy).map((k, i) => [k, values[i] - healthy[k] * 2500]);
    const [part] = excess.sort((a, b) => b[1] - a[1])[0];
    console.log(`${name}: ${part} -> ${cures[part]}`);
}
// A: ttfb -> cache the HTML at the CDN, look at the database
// B: loadDelay -> put the image into the HTML, remove lazy, add fetchpriority
// C: renderDelay -> remove blocking scripts, fade-ins and hiding by A/B tools
```

> **Interactive animation:** `q-three-lcps`

3. You compress the hero image from 900 to 300 KB. The LCP does not change. Why?

```text
Before: image ready at 2.4 s, LCP at 3.1 s.     After: image ready at 1.6 s, LCP at 3.1 s.
A script shows the page only when the A/B test is loaded (the whole page has opacity 0 until 3.1 s).
```

#### 1. Look for the Last Lock on the Door **The latest condition decides**

The LCP happens when *all* conditions are true: the file is there, the CSS is there, the element is visible. Speeding up a condition that is not the last one changes nothing.

```javascript
// Approach: LCP = the maximum of all conditions.
const lcp = (conditions) => Object.entries(conditions).sort((a, b) => b[1] - a[1])[0];
console.log("before:      ", lcp({ image: 2400, css: 700, visible: 3100 }));
// before:       [ 'visible', 3100 ]
console.log("small image: ", lcp({ image: 1600, css: 700, visible: 3100 }));
// small image:  [ 'visible', 3100 ]
console.log("no hiding:   ", lcp({ image: 1600, css: 700, visible: 700 }));  // no hiding:    [ 'image', 1600 ]
// Trade-off: without hiding, some visitors may see the variant change. Decide A/B tests on the server.
```

> **Interactive animation:** `q-last-lock`

<a id="33-inp-depth"></a>

## 33. INP in Depth & Long Animation Frames

### Theory

- **Counts** `Clicks, taps, keys` <!-- ok -->
- **Not Counted** `Scrolling, hovering` <!-- ok -->
- **Reported** `Nearly the worst one` <!-- bad -->
- **Helper** `LoAF shows the script` <!-- great -->

INP watches *all* interactions of a visit and reports one number for how badly it can go. It is the reason why a page with a fast first impression can still be judged as slow.

1. **An interaction** is a click, a tap or a key press, with all events that belong to it (`pointerdown`, `pointerup`, `click`).
2. **Its duration** goes from the input to the next frame that is painted afterwards.
3. **The slowest one counts.** For every 50 interactions one outlier is ignored.
4. **Then p75 over all visits,** as for the other metrics.

#### Three Parts, Three Kinds of Cures

1. **Input delay:** the thread was busy. During loading this is the script start, later timers and foreign scripts.
2. **Processing duration:** your handlers. Shorten them, or show something first and calculate later.
3. **Presentation delay:** style, layout and paint of a large change, or work in `requestAnimationFrame`.

#### Long Animation Frames (LoAF)

A **long animation frame** is a frame that took more than 50 ms from start to paint. In contrast to the older long tasks it contains the rendering, and above all it tells you **which scripts** were running, with file, function and forced layout time. Chrome and Edge support it from version 123.

```javascript
new PerformanceObserver((list) => {
    for (const frame of list.getEntries()) {
        if (!frame.firstUIEventTimestamp) continue; // only frames in which somebody clicked or typed
        const [slowest] = frame.scripts.toSorted((a, b) => b.duration - a.duration);
        report({
            blocking: frame.blockingDuration,
            file: slowest?.sourceURL,
            fn: slowest?.sourceFunctionName,
            trigger: slowest?.invoker,                           // e.g. "BUTTON#save.onclick"
            forcedLayout: slowest?.forcedStyleAndLayoutDuration,
        });
    }
}).observe({ type: "long-animation-frame", buffered: true });
```

```text
Example 1: An INP of 420 ms, explained by LoAF

  input delay 180 ms      tagmanager.js, timer
  processing  190 ms      app.js, applyFilter, called by BUTTON#filter.onclick (120 ms forced layout)
  presentation 50 ms      style and layout for 900 rows
```

> **Analogy** 🎬
>
> **Picture it — a hotel reception**
>
> You do not remember the nine quick answers, but the one time when you stood there for five minutes. INP asks for this moment. And LoAF is the log book that says who was at the desk then.

> **Interactive animation:** `wp-inp-parts`

#### When to Use It & How to Approach Problems with It

1. **Which element and which kind of interaction** is slow? The field data must tell you, guessing is hopeless.
2. **When does it happen?** During loading: less JavaScript at the start. Later: look at the handler.
3. **Which part dominates?** Choose the cure from the list above.
4. **Reproduce it** with 4x CPU slowdown and the Performance panel.

```javascript
// INP of one visit: the slowest interaction, but ignore one outlier per 50 interactions.
function inp(durations) {
    const sorted = [...durations].sort((a, b) => b - a);
    return sorted[Math.min(sorted.length - 1, Math.floor(durations.length / 50))];
}
console.log("10 interactions:", inp([40, 60, 48, 900, 56, 72, 40, 40, 64, 56]));  // 10 interactions: 900
console.log("60 interactions:", inp([...Array(58).fill(50), 900, 240]));  // 60 interactions: 240
```

- **Strength — It covers the whole visit.** Also the filter after two minutes and the menu that nobody tests.
- **Weakness — One bad element spoils everything.** A single slow filter decides about the number of the page.

> **Warning**
>
> `alert()`, a hidden long loop in an analytics script, or a synchronous `localStorage` with large data are typical surprises. The culprit is often not in your own code.

> **Interview**
>
> "How do you improve INP?" Name the three parts first, then one cure for each. That is a better answer than "use a web worker".

### Questions

1. A text field filters 3000 rows and stutters. Improve it step by step

```text
Per key: read text 1 ms, filter 25 ms, build 3000 rows 180 ms, layout and paint 90 ms
```

#### 1. Everything on Every Key **About 296 ms per key**

The letter itself appears only after the whole list is finished, because both are in the same task.

```javascript
// Approach: add up all three parts.
const cost = { read: 1, filter: 25, build: 180, paint: 90 };
console.log("INP per key:", Object.values(cost).reduce((a, b) => a + b), "ms");  // INP per key: 296 ms
```

#### 2. Letter First, Then a Smaller List **About 9 ms, then small pieces**

Two ideas together: the urgent part (the letter) gets its own frame, and the list creates only what is visible. The list may be a moment late, the letter may not.

```javascript
// Approach: split urgent and not urgent, and shrink the second part (30 instead of 3000 rows).
const share = 30 / 3000;
const letter = 1 + 8;                                  // text plus a small paint
const list = 25 + 180 * share + 90 * share;
console.log("letter visible after", letter, "ms");  // letter visible after 9 ms
console.log("list ready about", Math.round(list), "ms later");  // list ready about 28 ms later
// In React: useDeferredValue plus a virtual list. Without a framework: scheduler.yield() before the filter.
// Trade-off: for some milliseconds the letter and the list do not match. Nobody notices that.
```

> **Interactive animation:** `q-filter-inp`

2. Which script is to blame? Read the LoAF entries

```text
Entries of 1000 visits, only frames with an interaction (duration in ms)
```

#### 1. Add Up by File and Trigger **Frequency x duration**

A single frame says little. Group many visits by script and trigger, and sort by the total time. Then you know what most people suffer from.

```javascript
// Approach: group, add, sort.
const entries = [
    { file: "app.js", invoker: "BUTTON#filter.onclick", ms: 210 }, { file: "chat.js", invoker: "TimerHandler:setInterval", ms: 90 },
    { file: "app.js", invoker: "BUTTON#filter.onclick", ms: 250 }, { file: "chat.js", invoker: "TimerHandler:setInterval", ms: 95 },
    { file: "tags.js", invoker: "Window.onload", ms: 400 }, { file: "chat.js", invoker: "TimerHandler:setInterval", ms: 85 },
];
const groups = Object.groupBy(entries, (e) => `${e.file} | ${e.invoker}`);
const ranking = Object.entries(groups)
    .map(([key, list]) => ({ key, count: list.length, total: list.reduce((s, e) => s + e.ms, 0) }))
    .sort((a, b) => b.total - a.total);
for (const r of ranking) console.log(`${r.total} ms in ${r.count} frames: ${r.key}`);
// 460 ms in 2 frames: app.js | BUTTON#filter.onclick
// 400 ms in 1 frames: tags.js | Window.onload
// 270 ms in 3 frames: chat.js | TimerHandler:setInterval
// The filter comes first. The chat timer is a good second: moving it costs one line.
```

> **Interactive animation:** `q-loaf-ranking`

3. INP is 180 ms on the computer and 480 ms on phones. Is the code different?

```text
Same code. Phone processor: about 4 times slower. Task: 45 ms handler on a computer.
```

#### 1. Set a Budget for the Slow Device **200 ms there is about 50 ms here**

Do not test whether it is fast on your machine. Calculate backwards: which time on your computer corresponds to 200 ms on the phone? Then subtract what the browser needs for painting.

```javascript
// Approach: from the limit on the phone back to your own machine.
const slowdown = 4, limit = 200, paintOnPhone = 40, delayOnPhone = 30;
const handlerOnPhone = limit - paintOnPhone - delayOnPhone;
console.log("your handler may take", handlerOnPhone / slowdown, "ms on your computer");
// your handler may take 32.5 ms on your computer
console.log("today:", 45, "ms ->", 45 * slowdown + paintOnPhone + delayOnPhone, "ms on the phone");
// today: 45 ms -> 250 ms on the phone
```

<a id="34-cls-depth"></a>

## 34. CLS in Depth: Session Windows & Fonts

### Theory

- **Window** `Shifts with gaps under 1 s` <!-- ok -->
- **Maximum** `5 s per window` <!-- ok -->
- **CLS** `The worst window` <!-- bad -->
- **Fonts** `Adjust the fallback` <!-- great -->

A page can be open for hours. If all shifts were simply added up, long visits would always look bad. So the shifts are grouped into **session windows**, and the worst window is the CLS.

1. **A window starts** with a shift.
2. **It goes on** as long as the next shift follows within 1 second.
3. **It ends after 5 seconds** at the latest.
4. **CLS = the largest sum** of all windows of the visit.

```text
Example 1: Shifts of one visit

  time (s)   0.4   0.9   1.5          7.0          20.0  20.6
  score      0.02  0.05  0.03         0.04         0.06  0.02
             |--- window 1 ---|       | w 2 |      |-- w 3 --|
                  0.10                  0.04          0.08         CLS = 0.10
```

#### How the Browser Finds a Shift

It compares the positions of all visible elements between two frames. Moved by more than a few pixels? Then it counts, except if there was an input within the last 500 ms (`hadRecentInput`). `transform` animations do not count.

```javascript
// Provoke a shift and read what the browser says about it. (The window is 1280 x 720 px.)
const shifts = [];
new PerformanceObserver((list) => {
    for (const e of list.getEntries()) shifts.push({ value: e.value, moved: e.sources[0]?.node?.id, expected: e.hadRecentInput });
}).observe({ type: "layout-shift", buffered: true });

const frame = () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 30)));
document.body.style.margin = 0;
document.body.innerHTML = "<div id=banner></div><div id=article style='height:360px;background:#ccc'>text</div>";
await frame();
document.querySelector("#banner").style.height = "72px"; // a late banner
await frame();
const [s] = shifts;
console.log(`moved: #${s.moved}, expected: ${s.expected}, score: ${s.value.toFixed(3)}`);
// moved: #article, expected: false, score: 0.034
console.log("by hand:", (((360 + 72) / 720) * (72 / 1280)).toFixed(3));  // by hand: 0.034
```

The distance is divided by the *larger* side of the window, here the width of 1280 px.

#### Fonts That Do Not Move Anything

Two fonts with the same size in CSS rarely have the same width and height. With `size-adjust`, `ascent-override`, `descent-override` and `line-gap-override` you adjust the fallback so that it takes the same space as the web font. All current browsers support these since Safari 27.3.

> **Analogy** 🎬
>
> **Picture it — an earthquake scale**
>
> Nobody adds up all earthquakes of a year. You report the strongest one, and small aftershocks within a short time belong to it.

> **Interactive animation:** `wp-session-window`

#### When to Use It & How to Approach Problems with It

1. **Lab says 0, field says 0.2?** The shifts happen later: while scrolling, after a click, with a cookie banner.
2. **Collect the element** (`sources`) and the time from the field.
3. **Shift during loading:** size attributes, fonts, banners.
4. **Shift while scrolling:** lazy images without a size, ads, headers that change their height.
5. **Shift after a click:** the answer came after more than 500 ms. Reserve the space at once.

- **Strength — Mostly quick wins.** One rule for all images can halve the CLS of a whole site.
- **Weakness — Hard to see in the lab.** You have to scroll, click and wait like a real person.

> **Warning**
>
> A layout shift inside a foreign `iframe` counts for your page too, because visitors do not care whose element jumps. Google's data contains it, but your own JavaScript cannot see it.

### Questions

1. Calculate the CLS from a list of shifts

#### 1. Go Through the List Once **O(n), one open window**

Keep only one open window: start, last shift, sum. For each new shift ask: does it still belong here? If not, open a new one. Remember the largest sum.

```javascript
// Approach: one pass with the two time rules.
function cls(shifts) {
    let worst = 0, sum = 0, first = -Infinity, last = -Infinity;
    for (const { t, value, recentInput } of shifts) {
        if (recentInput) continue;
        const sameWindow = t - last < 1000 && t - first < 5000;
        if (sameWindow) sum += value;
        else { sum = value; first = t; }
        last = t;
        worst = Math.max(worst, sum);
    }
    return +worst.toFixed(3);
}
const visit = [
    { t: 400, value: 0.02 }, { t: 900, value: 0.05 }, { t: 1500, value: 0.03 }, { t: 7000, value: 0.04 },
    { t: 9000, value: 0.5, recentInput: true }, { t: 20000, value: 0.06 }, { t: 20600, value: 0.02 },
];
console.log("CLS:", cls(visit));  // CLS: 0.1
console.log("simply added up:", visit.reduce((s, x) => s + x.value, 0).toFixed(2));  // simply added up: 0.72
```

> **Interactive animation:** `q-cls-algorithm`

2. Calculate the values for a fallback font

```text
Web font: average letter width 0.52 em, ascent 0.95, descent 0.25 (as a share of the font size)
Arial:    average letter width 0.50 em
```

#### 1. Width First, Then Height **Two steps**

`size-adjust` scales the whole fallback until the width fits. The heights are scaled with it, so divide them by the same factor again.

```javascript
// Approach: factor = width of the web font / width of the fallback.
const web = { width: 0.52, ascent: 0.95, descent: 0.25 }, arial = { width: 0.5 };
const factor = web.width / arial.width;
const percent = (x) => `${(x * 100).toFixed(1)}%`;
console.log(`@font-face {
    font-family: "Brand Fallback";
    src: local("Arial");
    size-adjust: ${percent(factor)};
    ascent-override: ${percent(web.ascent / factor)};
    descent-override: ${percent(web.descent / factor)};
    line-gap-override: 0%;
}`);
// @font-face {
//     font-family: "Brand Fallback";
//     src: local("Arial");
//     size-adjust: 104.0%;
//     ascent-override: 91.3%;
//     descent-override: 24.0%;
//     line-gap-override: 0%;
// }
// You rarely do this by hand: tools such as Fontaine or Next.js generate it from the font file.
```

> **Interactive animation:** `q-font-fallback`

3. Infinite scrolling: the footer jumps again and again. Does it count?

```text
At the end of the list, 20 new entries are inserted. The footer was visible and moves down by 1500 px.
Loading takes 300 ms after scrolling, or 100 ms after a click on "Show more".
```

#### 1. Scroll or Click? **The trigger decides**

The same movement counts in one case and not in the other. Scrolling is no input for this rule. With a button the shift is expected, if it happens within 500 ms.

```javascript
// Approach: the same layout change with different triggers.
const score = (footerHeight, windowHeight) => {
    const impact = footerHeight / windowHeight;      // afterwards it is outside of the window
    return +(impact * 1).toFixed(3);                 // distance is limited to the window
};
const counts = ({ trigger, ms }) => !(trigger === "click" && ms <= 500);
for (const v of [{ trigger: "scroll", ms: 300 }, { trigger: "click", ms: 100 }, { trigger: "click", ms: 900 }]) {
    console.log(`${v.trigger}, ${v.ms} ms:`, counts(v) ? `counts with ${score(120, 800)}` : "does not count");
}
// scroll, 300 ms: counts with 0.15
// click, 100 ms: does not count
// click, 900 ms: counts with 0.15
// Best solution: load the next entries when there are still two screens left. Then the footer is never visible.
```

<a id="35-rum"></a>

## 35. Real User Monitoring

### Theory

- **Collect** `PerformanceObserver` <!-- good -->
- **Library** `web-vitals` <!-- great -->
- **Send** `When the page is hidden` <!-- great -->
- **Attach** `Why, not only how much` <!-- great -->

CrUX tells you *that* a page is slow. Your own monitoring tells you *why*: which element, which script, which release, which country. A small system needs only three parts: a script that measures, an address that receives, and a report.

1. **`PerformanceObserver`** delivers entries as soon as they arise. With `buffered: true` you also get those from before your script started.
2. **The values change until the end.** A larger LCP, a slower click and another shift can always come. So send only when the visitor leaves.
3. **"Leaves" means `visibilitychange` to `hidden`.** On phones pages are often never closed properly, so `unload` and `beforeunload` are not reliable.
4. **`navigator.sendBeacon()`** sends even if the page is just disappearing. It does not block anything.

#### The web-vitals Library

It is made by Google, small, and it handles all the special cases: prerendering, bfcache, session windows. The `attribution` version adds the reasons.

```javascript
import { onLCP, onINP, onCLS } from "web-vitals/attribution";

const queue = new Map();
function collect({ name, value, id, rating, navigationType, attribution: a }) {
    const why = {
        LCP: { element: a.target, delay: a.resourceLoadDelay, render: a.elementRenderDelay },
        INP: { element: a.interactionTarget, input: a.inputDelay, work: a.processingDuration, paint: a.presentationDelay },
        CLS: { element: a.largestShiftTarget },
    }[name];
    queue.set(name, { value, id, rating, navigationType, why }); // a newer value replaces the older one
}
onLCP(collect);
onINP(collect);
onCLS(collect);

addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "hidden" || queue.size === 0) return;
    const body = JSON.stringify({
        page: document.body.dataset.pageType,              // "product", not the full URL
        release: document.body.dataset.release,
        connection: navigator.connection?.effectiveType,   // Chromium only
        metrics: Object.fromEntries(queue),
    });
    navigator.sendBeacon("/rum", body);
    queue.clear();
});
```

```text
Example 1: The way of one measurement

  browser                      your server                    report
  observer -> queue  --beacon--> check, shorten, store  --->  p75 per page type,
             (on hidden)         raw or as histogram          device, country, release
```

> **Analogy** 🎬
>
> **Picture it — a flight recorder**
>
> It runs all the time, needs little space and nobody notices it. Only after a problem do you read it. It is only useful if it also recorded *what* the pilots did, not only the height.

> **Interactive animation:** `wp-rum-flow`

#### When to Use It & How to Approach Problems with It

1. **Start small:** three vitals, page type, device class, release. That answers most questions.
2. **Add the reasons** (`attribution`) as soon as you want to repair something.
3. **Enough traffic?** Measure only a part of the visits (**sampling**), but always decide per visit, not per event.
4. **Look at it by release.** Then you see within hours who made it slower, and not after 28 days.

- **Strength — You see groups that no test covers.** Old tablets, customers behind a company proxy, visitors with a full basket.
- **Weakness — LCP and INP come from nearly all browsers now, CLS only from Chromium.** Do not compare the CLS of Safari visitors with zero, it is simply missing.

> **Warning**
>
> Performance data is still data about people. Do not send full URLs with search terms, IDs or names, and ask your privacy team which consent you need.

> **Tip**
>
> Your monitoring must not be the problem. Load it with `async`, keep it small, and never wait for it.

### Questions

1. Which values reach the server? Test a naive and a correct version

```text
Visit: LCP candidate 900, then 2100. Clicks: 80, then 340. The visitor switches to another app,
comes back, clicks (520) and closes the tab without an event.
```

#### 1. Send Immediately **Many beacons, first values**

The first version sends as soon as something is known. This creates many messages, and the report often takes the first and best value.

```javascript
// Approach: one beacon per event.
const visit = [["LCP", 900], ["LCP", 2100], ["INP", 80], ["INP", 340], ["hidden"], ["visible"], ["INP", 520], ["hidden"]];
const sent = visit.filter(([name]) => name === "LCP" || name === "INP");
console.log(sent.length, "beacons, first LCP:", sent[0][1]);  // 5 beacons, first LCP: 900
```

#### 2. Collect and Send When Hidden **Last value per visit wins**

Keep only the current value for each metric. Send at every change to "hidden", because you never know whether the visitor will come back. The server replaces older values with the same visit ID.

```javascript
// Approach: queue in the browser, "last one wins" on the server.
const visit = [["LCP", 900], ["LCP", 2100], ["INP", 80], ["INP", 340], ["hidden"], ["visible"], ["INP", 520], ["hidden"]];
const server = {};
let queue = {}, beacons = 0;
for (const [name, value] of visit) {
    if (name === "hidden") {
        if (Object.keys(queue).length) { beacons++; Object.assign(server, queue); queue = {}; }
    } else if (value !== undefined) queue[name] = Math.max(queue[name] ?? 0, value);
}
console.log(beacons, "beacons:", server);  // 2 beacons: { LCP: 2100, INP: 520 }
```

> **Interactive animation:** `q-beacon-timing`

2. Traffic is too high. How do you take a sample correctly?

```text
2 million visits per day. 5% are enough. Every visit sends up to three messages.
```

#### 1. Decide by the Visit ID **All or nothing per visit**

If you decide randomly for each message, you get LCP from one visit and INP from another. Calculate a number from the visit ID instead. The same visit always gets the same answer, also after a reload.

```javascript
// Approach: a stable hash of the ID decides.
function inSample(id, percent) {
    let h = 2166136261;                               // FNV-1a, a simple hash
    for (const c of id) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return (h >>> 0) % 100 < percent;
}
const ids = Array.from({ length: 20000 }, (_, i) => `visit-${i}`);
const chosen = ids.filter((id) => inSample(id, 5));
console.log("share:", ((chosen.length / ids.length) * 100).toFixed(1) + "%");  // share: 5.0%
console.log("stable:", chosen.every((id) => inSample(id, 5)));  // stable: true
// Send the rate along (5%), so that you can calculate the total later. Keep errors and very slow visits at 100%
// only if you count them separately, otherwise they distort the percentiles.
```

> **Interactive animation:** `q-sampling`

3. p75 per release: which one made it slower?

#### 1. Group, Then Compare Percentiles **One table per question**

Do not look at a curve over all visits. Group by the field that you have in mind, and calculate the percentile inside each group.

```javascript
// Approach: groupBy plus p75.
const visits = [
    ...[1800, 1900, 2000, 2100, 2200, 2300, 2400, 3000].map((lcp) => ({ release: "41", device: "phone", lcp })),
    ...[1900, 2300, 2800, 3100, 3300, 3500, 3600, 4000].map((lcp) => ({ release: "42", device: "phone", lcp })),
    ...[900, 950, 1000, 1100].map((lcp) => ({ release: "41", device: "desktop", lcp })),
    ...[900, 960, 1010, 1100].map((lcp) => ({ release: "42", device: "desktop", lcp })),
];
const p75 = (list) => list.toSorted((a, b) => a - b)[Math.ceil(0.75 * list.length) - 1];
const groups = Object.groupBy(visits, (v) => `${v.device}, release ${v.release}`);
for (const [name, list] of Object.entries(groups)) console.log(`${name}: ${p75(list.map((v) => v.lcp))} ms (${list.length} visits)`);
// phone, release 41: 2300 ms (8 visits)
// phone, release 42: 3500 ms (8 visits)
// desktop, release 41: 1000 ms (4 visits)
// desktop, release 42: 1010 ms (4 visits)
// Release 42 hurts phones only. Next question: which LCP element do they have?
```

> **Interactive animation:** `q-by-release`

<a id="36-statistics"></a>

## 36. Performance Statistics Without Fooling Yourself

### Theory

- **Typical Shape** `A long tail to the right` <!-- ok -->
- **Never** `Average of percentiles` <!-- bad -->
- **Store** `Histograms` <!-- great -->
- **Before You Cheer** `How big is the noise?` <!-- great -->

Load times are not distributed evenly. Most visits are quick, some are slow, a few are terribly slow. This **long tail** makes many simple methods wrong.

1. **Median (p50)** describes the typical visit. **p75** is the agreed limit for Core Web Vitals. **p95** shows those who suffer.
2. **You cannot calculate with percentiles.** The average of the p75 of Monday and Tuesday is *not* the p75 of both days.
3. **Histograms can be added.** Count how many visits fall into each bucket. Then you can combine days, countries and servers later.
4. **Every number contains noise.** Before you say "8% faster", you must know how much it moves without any change.
5. **Groups can deceive.** If the mixture of visitors changes, the total can get worse although each group gets better (**Simpson's paradox**).

```text
Example 1: The shape of load times

  visits
   |   ##
   |  ####
   |  ######
   | #########
   | ##############  ##  #     #          #
   +-----|----|--------|------------------------> ms
        p50  p75      p95      the tail
```

#### Why You Must Not Average Percentiles

```javascript
const p75 = (list) => list.toSorted((a, b) => a - b)[Math.ceil(0.75 * list.length) - 1];
const monday = [1, 1, 1, 1, 1, 1, 1, 9];                 // many fast visits
const tuesday = [5, 6];                                    // only two visits
console.log("p75 per day:", p75(monday), p75(tuesday), "average:", (p75(monday) + p75(tuesday)) / 2);
// p75 per day: 1 6 average: 3.5
console.log("true p75 of all visits:", p75([...monday, ...tuesday]));  // true p75 of all visits: 5
```

> **Analogy** 🎬
>
> **Picture it — a class test**
>
> "Class A: three quarters have at least a B. Class B: three quarters have at least a D." You cannot say from this what three quarters of *all* pupils have. You need the lists with the marks, or at least how often each mark occurs.

> **Interactive animation:** `wp-histogram`

#### When to Use It & How to Approach Problems with It

1. **Storing data?** Raw values or histograms with fixed buckets, never only finished percentiles.
2. **Comparing two versions?** First compare one version with itself. That is the noise.
3. **The total got worse?** Look at each group before you search for a guilty person.
4. **Few visits?** Then p95 is just chance. As a rough rule you need at least some hundred visits for a stable p75, and many more for p95.

- **Strength — A little statistics saves weeks.** Nobody chases a change that never existed.
- **Weakness — The honest answer is often "we do not know yet".** Collect more data, or accept a smaller claim.

> **Warning**
>
> Do not remove "outliers" because they look strange. In web performance the tail is not an error in measurement. It consists of people.

### Questions

1. Combine two servers without the raw data

```text
Buckets up to:  100  200  500  1000  5000 ms
Server A:        60   25   10     4     1
Server B:         5   10   30    40    15
```

#### 1. Average the Two p75 Values **Wrong**

Each server reports its p75, and somebody takes the middle. The result matches no real visitor.

```javascript
// Approach: read p75 from each histogram, then average (do not do this).
const limits = [100, 200, 500, 1000, 5000];
function percentile(counts, p) {
    const target = p * counts.reduce((a, b) => a + b);
    let seen = 0;
    return limits[counts.findIndex((c) => (seen += c) >= target)];
}
const A = [60, 25, 10, 4, 1], B = [5, 10, 30, 40, 15];
console.log("A:", percentile(A, 0.75), "B:", percentile(B, 0.75), "average:", (percentile(A, 0.75) + percentile(B, 0.75)) / 2);
// A: 200 B: 1000 average: 600
```

#### 2. Add the Buckets First **Exact up to the width of a bucket**

Counts can be added. So first create one common histogram, and then read the percentile from it.

```javascript
// Approach: add, then calculate.
const limits = [100, 200, 500, 1000, 5000];
const A = [60, 25, 10, 4, 1], B = [5, 10, 30, 40, 15];
const all = A.map((count, i) => count + B[i]);
const target = 0.75 * all.reduce((a, b) => a + b);
let seen = 0;
const i = all.findIndex((c) => (seen += c) >= target);
console.log("together:", all.join(" "), "-> p75 is at most", limits[i], "ms");
// together: 65 35 40 44 16 -> p75 is at most 1000 ms
// Trade-off: you only know the bucket. Make the buckets narrow around your limits (for LCP around 2500).
```

> **Interactive animation:** `q-merge-histograms`

2. "Our change made the page 4% faster." Is that true?

```text
Before: 2010 2150 1980 2240 2090 2050 2300 1990    After: 1930 2080 2210 1900 2020 1960 2120 1890
```

#### 1. Mix the Runs and Compare **Permutation test**

Imagine the change has no effect. Then it does not matter which run belongs to "before". So shuffle the 16 numbers many times, divide them again into two groups, and count how often chance alone gives such a difference.

```javascript
// Approach: how often does pure chance produce at least this difference?
const before = [2010, 2150, 1980, 2240, 2090, 2050, 2300, 1990];
const after = [1930, 2080, 2210, 1900, 2020, 1960, 2120, 1890];
const mean = (l) => l.reduce((a, b) => a + b) / l.length;
const real = mean(before) - mean(after);

let seed = 7; // a fixed start value, so that everybody gets the same result
const random = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const all = [...before, ...after];
let atLeast = 0;
const rounds = 20000;
for (let r = 0; r < rounds; r++) {
    for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
    if (mean(all.slice(0, 8)) - mean(all.slice(8)) >= real) atLeast++;
}
console.log("difference:", Math.round(real), "ms =", ((real / mean(before)) * 100).toFixed(1) + "%");
// difference: 88 ms = 4.2%
console.log("by chance in", Math.round((atLeast / rounds) * 100) + "% of the shuffles");
// by chance in 8% of the shuffles
// Usual limit: 5%. This is close, but not convincing. Collect more runs before you tell anybody.
```

> **Interactive animation:** `q-is-it-noise`

3. Every group got faster, but the total got slower. How is that possible?

```text
            before                     after
desktop     900 visits, 1.0 s          500 visits, 0.9 s
phone       100 visits, 4.0 s          500 visits, 3.6 s
```

#### 1. Compare with a Fixed Mixture **Simpson's paradox**

Something else has changed too: far more phones came. Calculate the new total with the *old* mixture. Then you see the effect of your work without the effect of the audience.

```javascript
// Approach: weight the new times with the old shares.
const before = { desktop: [900, 1.0], phone: [100, 4.0] };
const after = { desktop: [500, 0.9], phone: [500, 3.6] };
const total = (times, visits) => {
    const n = Object.values(visits).reduce((s, [count]) => s + count, 0);
    return (Object.keys(times).reduce((s, k) => s + times[k][1] * visits[k][0], 0) / n).toFixed(2);
};
console.log("before:", total(before, before), "s, after:", total(after, after), "s");
// before: 1.30 s, after: 2.25 s
console.log("after, with the old mixture:", total(after, before), "s");  // after, with the old mixture: 1.17 s
// The site became faster. An advertisement brought many phone visitors. Always report by device.
```

> **Interactive animation:** `q-simpson`

<a id="37-devtools"></a>

## 37. Profiling with DevTools

### Theory

- **Width** `Time` <!-- great -->
- **Depth** `Who called whom` <!-- ok -->
- **Self Time** `Work of the function itself` <!-- great -->
- **Own Marks** `performance.measure` <!-- good -->

The **Performance panel** records everything that happens in a page: network, main thread, frames, interactions. It looks confusing at first, because it shows several stories on top of each other. Read it in a fixed order.

1. **Prepare:** incognito window, CPU slowdown, network profile, and record only a few seconds.
2. **Look at the metrics first:** LCP, INP and CLS with the elements they belong to. The *Insights* sidebar already names many causes.
3. **Zoom in on one moment:** the slow click or the time before the LCP.
4. **Look at the main thread.** Each bar is a function. Its *width* is time. The bars below it are the functions that it called.
5. **Ask the wide one:** is the time in the function itself or in those below it?

#### Self Time and Total Time

```text
Example 1: A small flame chart

  0                                                 100 ms
  |-------------------- onClick 100 ----------------|
  |---- filter 30 ----|---------- render 65 --------|
                      |-- createRow 40 --|
  
  onClick   total 100, self   5     (calls others, harmless on its own)
  render    total  65, self  25
  createRow total  40, self  40     <- the actual work
```

1. **Total time** answers: "What do I save if I do not call this function at all?"
2. **Self time** answers: "Where is the processor really working?"
3. **The views below the chart:** *Bottom-up* sorts by self time, *Call tree* by total time, *Event log* by time.

#### Your Own Marks

Give the important sections names. They appear in the *Timings* row, and your monitoring can read them too.

```javascript
performance.mark("filter-start");
let sum = 0;
for (let i = 0; i < 1e5; i++) sum += i;
performance.mark("filter-end");
const measure = performance.measure("filter products", "filter-start", "filter-end");
console.log(measure.entryType, "|", measure.name, "|", measure.duration > 0);
// measure | filter products | true
```

> **Analogy** 🎬
>
> **Picture it — a satellite picture**
>
> You do not start with the single house. First the country (which phase is slow?), then the city (which task?), then the street (which function?). If you zoom in too early, you get lost.

> **Interactive animation:** `wp-flame-chart`

#### When to Use It & How to Approach Problems with It

1. **"The click is slow":** record only this click. Start at the *Interactions* row and go straight down to the main thread.
2. **"Loading is slow":** use "Record and reload". Look at the LCP marker and go to the left.
3. **"Scrolling stutters":** look at the *Frames* row for red ones, then at what lies below.
4. **"Everything is a little slow":** Bottom-up view, sorted by self time, grouped by file or company.

- **Strength — Shows causes, not opinions.** After five minutes everybody in the room agrees.
- **Weakness — Recording costs time itself.** Do not take the milliseconds too seriously, look at the proportions.

> **Warning**
>
> Always profile the production build. Development versions of frameworks are several times slower and show other functions at the top.

> **Tip**
>
> You can save a recording as a file and send it to a colleague. It is worth more than any screenshot in a ticket.

### Questions

1. Calculate self and total time from a tree

```text
onClick [0-100] calls filter [2-32] and render [33-98]; render calls createRow [40-80]
```

#### 1. Total Minus Children **One pass through the tree**

The total time is the length of the bar. Subtract the bars directly below it, and you have the self time. Do not subtract the grandchildren, they are already contained in the children.

```javascript
// Approach: recursion, self = own length - length of the direct children.
const tree = {
    name: "onClick", from: 0, to: 100, calls: [
        { name: "filter", from: 2, to: 32, calls: [] },
        { name: "render", from: 33, to: 98, calls: [{ name: "createRow", from: 40, to: 80, calls: [] }] },
    ],
};
function times({ name, from, to, calls }) {
    const total = to - from;
    const self = total - calls.reduce((s, c) => s + (c.to - c.from), 0);
    return [{ name, total, self }, ...calls.flatMap(times)];
}
const list = times(tree).sort((a, b) => b.self - a.self);
for (const { name, total, self } of list) console.log(`${name}: total ${total}, self ${self}`);
// createRow: total 40, self 40
// filter: total 30, self 30
// render: total 65, self 25
// onClick: total 100, self 5
console.log("sum of self times:", list.reduce((s, x) => s + x.self, 0));  // sum of self times: 100
```

> **Interactive animation:** `q-self-time`

2. A function is called 4000 times and is never wide. How do you find it?

```text
In the chart you see thousands of thin lines "formatPrice", each 0.05 ms.
```

#### 1. Group by Name **Many small ones are one big one**

The flame chart hides work that is spread over many short calls. The *Bottom-up* view adds them up by name. This is exactly what you do here by hand.

```javascript
// Approach: add up self times by function name.
const calls = [
    ...Array.from({ length: 4000 }, () => ({ name: "formatPrice", self: 0.05 })),
    { name: "sortProducts", self: 60 }, { name: "layout", self: 45 },
];
const byName = Object.entries(Object.groupBy(calls, (c) => c.name))
    .map(([name, list]) => ({ name, calls: list.length, self: Math.round(list.reduce((s, c) => s + c.self, 0)) }))
    .sort((a, b) => b.self - a.self);
console.log(byName);
// [
//   { name: 'formatPrice', calls: 4000, self: 200 },
//   { name: 'sortProducts', calls: 1, self: 60 },
//   { name: 'layout', calls: 1, self: 45 }
// ]
```

#### 2. Repair It: Create the Expensive Thing Once **One Intl.NumberFormat instead of 4000**

The usual reason with this name: a new formatter is created in every call. Creating it is expensive, using it is cheap.

```javascript
// Approach: move the creation out of the loop. We count instead of measuring time.
let created = 0;
const makeFormatter = () => { created++; return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }); };

const slow = (price) => makeFormatter().format(price);
[1, 2, 3].map(slow);
console.log("slow version created", created);  // slow version created 3

created = 0;
const formatter = makeFormatter();
console.log([1, 2.5, 3].map((p) => formatter.format(p)).join(" "), "| created", created);
// $1.00 $2.50 $3.00 | created 1
```

> **Interactive animation:** `q-many-small-calls`

3. Read the recording: which of the three phases of this click do you improve?

```text
pointer up 0 | task "timer in stats.js" until 140 | click handler 140-190 | style+layout 190-260 | paint 275
```

#### 1. Cut at the Two Borders **Input delay wins**

Look for two borders: the start of your handler and its end. In front of it is the input delay, behind it the presentation. Then take the longest part and look who owns it.

```javascript
// Approach: three sections of one interaction.
const click = { input: 0, handlerStart: 140, handlerEnd: 190, paint: 275 };
const phases = {
    "input delay": click.handlerStart - click.input,
    processing: click.handlerEnd - click.handlerStart,
    presentation: click.paint - click.handlerEnd,
};
console.log(phases, "INP:", click.paint);  // { 'input delay': 140, processing: 50, presentation: 85 } INP: 275
// Owner of the longest part: a timer in stats.js. Your own handler with its 50 ms is innocent.
```

<a id="38-soft-navigations"></a>

## 38. Soft Navigations & Measuring Single-Page Apps

### Theory

- **Hard Navigation** `New document` <!-- ok -->
- **Soft Navigation** `URL + content change by JavaScript` <!-- ok -->
- **Problem** `Classic vitals miss it` <!-- bad -->
- **New** `Chrome 151 reports them` <!-- great -->

In a **single-page app** (SPA) only the first page is a real page load. After that JavaScript changes the URL and exchanges the content. For the visitor it is a new page, for the browser it is still the old one. This is called a **soft navigation**.

1. **LCP is measured only once,** for the first page. The product page after it can take four seconds, and nobody notices.
2. **INP and CLS collect everything** from the whole visit under the *first* URL. A slow filter on `/search` makes `/home` look bad.
3. **From version 151 Chrome recognises soft navigations** and reports separate values for them. Google publishes them as experimental data in CrUX. The official Core Web Vitals have not changed.

#### When Is It a Soft Navigation?

```text
Example 1: Three conditions, all from one interaction

  1. the visitor does something        click, key press
  2. the URL changes                   history.pushState or the Navigation API
  3. something visible is painted      new content, caused by this interaction

  automatic redirect after 3 s         -> no interaction: does not count
  click opens a dialog, same URL       -> no new URL: does not count
```

```javascript
import { onLCP, onINP, onCLS } from "web-vitals";

// Reports each metric again for every soft navigation (Chromium 151+, others as before).
for (const observe of [onLCP, onINP, onCLS]) {
    observe((m) => send(m.name, m.value, m.navigationType), { reportSoftNavs: true });
} // navigationType is "soft-navigation" for page changes inside the app
```

For browsers without this feature you measure the change yourself: a mark at the click, a mark when the main content is there.

```javascript
// A small timer for route changes. "now" is passed in so that it can be tested.
function routeTimer(report) {
    let current = null;
    return {
        start: (route, now) => (current = { route, now }),
        contentReady: (route, now) => {
            if (current?.route !== route) return;       // the visitor has already gone on
            report(`${route}: ${now - current.now} ms`);
            current = null;
        },
    };
}
const timer = routeTimer((text) => console.log(text));
timer.start("/shoes", 1000);
timer.start("/hats", 1200);                              // changed their mind
timer.contentReady("/shoes", 1500);                      // too late, ignored
timer.contentReady("/hats", 1650);
// /hats: 450 ms
```

> **Analogy** 🎬
>
> **Picture it — a theatre without a curtain**
>
> With real pages the curtain falls between the scenes, and each scene is judged on its own. In an SPA the scenery is changed on the open stage. If the critic only writes down when the *first* scene started, nobody learns about the long breaks.

> **Interactive animation:** `wp-soft-nav`

#### When to Use It & How to Approach Problems with It

1. **You have an SPA and good LCP values?** Look at what the number really covers: only the entry page.
2. **INP is bad on the start page although it does nothing?** The slow interaction happened later, under another URL.
3. **Compare hard and soft separately.** Soft ones should be clearly faster, otherwise what is the SPA for?
4. **Think about an MPA** (normal pages) with speculation rules, bfcache and view transitions. Today that often feels just as smooth and needs less JavaScript.

- **Strength — Now both architectures can be compared.** An SPA no longer gets a good mark for pages that nobody measured.
- **Weakness — Only in Chromium.** Safari and Firefox still report one value per document.

> **Warning**
>
> After a soft navigation TTFB is reported as 0, because no document is requested. Do not mix these zeros with the values of real page loads.

### Questions

1. Which of these events are soft navigations?

```text
A) click on a product, pushState, new content     B) click opens a menu
C) a timer switches to the next slide and changes the URL     D) search field: every key changes ?q= and the list
```

#### 1. Check All Three Conditions **Interaction, URL, paint**

Go through the three questions for each case. D is a nice edge case: formally every key fulfils all conditions, although nobody would call it a page change.

```javascript
// Approach: all three must be true.
const events = {
    A: { interaction: true, url: true, paint: true }, B: { interaction: true, url: false, paint: true },
    C: { interaction: false, url: true, paint: true }, D: { interaction: true, url: true, paint: true },
};
for (const [id, e] of Object.entries(events)) console.log(id, Object.values(e).every(Boolean) ? "soft navigation" : "no");
// A soft navigation
// B no
// C no
// D soft navigation
// For D: use history.replaceState only after a pause in typing, then your report has fewer false page changes.
```

> **Interactive animation:** `q-is-soft-nav`

2. To which page does this INP belong?

```text
/home (hard)   click 60 ms, click 80 ms
/search (soft) key 90 ms, key 410 ms
/item (soft)   click 120 ms
```

#### 1. Everything on the First URL **/home gets 410 ms**

The classic way: one document, one value. The report says "/home is slow", and the team searches in the wrong place.

```javascript
// Approach: one value for the whole visit.
const visit = { "/home": [60, 80], "/search": [90, 410], "/item": [120] };
console.log("/home:", Math.max(...Object.values(visit).flat()), "ms");  // /home: 410 ms
```

#### 2. Start Again at Each Soft Navigation **One value per page**

At each page change the old values are closed and new ones begin. Now the number points to the right place.

```javascript
// Approach: one value per route.
const visit = { "/home": [60, 80], "/search": [90, 410], "/item": [120] };
for (const [route, list] of Object.entries(visit)) console.log(route, Math.max(...list), "ms");
// /home 80 ms
// /search 410 ms
// /item 120 ms
// Trade-off: more pages with less data each. Group by page type ("/item/*"), not by single URLs.
```

> **Interactive animation:** `q-inp-per-route`

3. Would normal pages be faster here? Compare SPA and MPA

```text
SPA: first page 3.2 s, each further one 0.7 s       MPA: first page 1.6 s, each further one 1.1 s
```

#### 1. Find the Break-Even Point **How many pages per visit?**

Write down the total waiting time as a function of the number of pages. The SPA pays at the entrance and saves later. The question is whether your visitors stay long enough.

```javascript
// Approach: total time for n pages.
const spa = (n) => 3.2 + (n - 1) * 0.7, mpa = (n) => 1.6 + (n - 1) * 1.1;
for (const n of [1, 3, 5, 8]) console.log(`${n} pages: SPA ${spa(n).toFixed(1)} s, MPA ${mpa(n).toFixed(1)} s`);
// 1 pages: SPA 3.2 s, MPA 1.6 s
// 3 pages: SPA 4.6 s, MPA 3.8 s
// 5 pages: SPA 6.0 s, MPA 6.0 s
// 8 pages: SPA 8.1 s, MPA 9.3 s
const mpaPrerendered = (n) => 1.6 + (n - 1) * (0.5 * 1.1 + 0.5 * 0.1); // half of the clicks are prerendered
console.log("5 pages, MPA with prerendering:", mpaPrerendered(5).toFixed(1), "s");
// 5 pages, MPA with prerendering: 4.0 s
// A shop with 3 pages per visit and a tool that is open all day need different answers.
```

> **Interactive animation:** `q-spa-mpa`

<a id="unit-7"></a>

## Unit 7 — Application Architecture

Decisions that are hard to change later: what goes into the bundle, where the HTML is made, which foreign scripts you allow, how data and media travel, and for which devices you build.

---

<a id="39-bundles"></a>

## 39. Bundles in Depth: Tree Shaking, Barrels & Budgets

### Theory

- **Tree Shaking** `Needs ES modules` <!-- good -->
- **sideEffects: false** `Allows whole files to go` <!-- great -->
- **Barrel Files** `Often pull in too much` <!-- bad -->
- **Look Inside** `Bundle analyzer` <!-- great -->

A **bundler** follows all imports from the entry file and packs what it finds. Your job is to make it easy for the bundler to leave things out.

1. **Tree shaking** removes exports that nobody imports. It works only with `import`/`export`, because these can be understood without running the code. `require()` can depend on anything.
2. **Side effects** prevent it: a module that does something while it is loaded (registers itself, changes a global object) must stay.
3. **`"sideEffects": false`** in `package.json` promises: my files do nothing on their own. Then the bundler may leave out whole files.
4. **Chunks** are the resulting files. Code that several pages need goes into a shared chunk.

#### See It with a Real Bundler

```javascript
import { build } from "esbuild";

// Three virtual files, so that you can run the example without a project.
const files = {
    "entry.js": `import { add } from "math.js"; console.log(add(1, 2));`,
    "math.js": `export const add = (a, b) => a + b;
                export const bigTable = () => "a very large table that nobody uses";`,
    "registry.js": `globalThis.plugins = ["registered"]; export const unused = 1;`,
};
const virtual = { name: "virtual", setup(b) {
    b.onResolve({ filter: /.*/ }, ({ path }) => ({ path, namespace: "v" }));
    b.onLoad({ filter: /.*/, namespace: "v" }, ({ path }) => ({ contents: files[path] }));
} };
const bundle = async () => {
    const result = await build({ entryPoints: ["entry.js"], bundle: true, write: false, minify: true, format: "esm", plugins: [virtual] });
    return result.outputFiles[0].text.trim();
};
console.log(await bundle());  // var o=(e,t)=>e+t;console.log(o(1,2));

files["entry.js"] = `import { unused } from "registry.js"; ` + files["entry.js"];
console.log(await bundle());  // globalThis.plugins=["registered"];var o=(e,t)=>e+t;console.log(o(1,2));
```

The first result contains nothing of `bigTable`. In the second one `unused` is gone, but the line with `globalThis` has to stay, because it is a side effect.

#### Barrel Files

A **barrel** is an `index.js` that only passes on other files: `export * from "./button"; export * from "./chart"`. It is comfortable, but one import can bring in all files, in development always, and in the build if there are side effects.

```text
Example 1: One import, 40 files

  import { Button } from "./components"
        -> components/index.js -> button.js, table.js, chart.js -> chart library (180 KB) ...

  import { Button } from "./components/button"
        -> button.js
```

> **Analogy** 🎬
>
> **Picture it — moving boxes**
>
> Tree shaking means going through the box and taking only the things that you use. That works if every item stands on its own. If everything is glued together (side effects), you have to take the whole box.

> **Interactive animation:** `wp-tree-shaking`

#### When to Use It & How to Approach Problems with It

1. **Look before you optimise.** `rollup-plugin-visualizer`, `webpack-bundle-analyzer` or `esbuild --analyze` show the contents as a map.
2. **Search for three things:** the same library in two versions, a large library for one small function, code that belongs to other pages.
3. **Find out who brings it in:** `npm ls <package>`, or the "importers" in the analyzer.
4. **Compile for modern browsers.** Old targets add helper functions and polyfills that hardly anybody needs any more.

- **Strength — The savings are permanent.** One removed library helps every visitor on every page.
- **Weakness — It grows back.** Without a limit in CI the bundle is as large as before after half a year ([topic 46](#46-budgets-ci)).

> **Warning**
>
> `sideEffects: false` is a promise, not a check. If a file imports CSS or registers something, it has to be listed as an exception, otherwise it silently disappears from the build.

### Questions

1. One import adds 70 KB. Which form is right?

```text
import _ from "lodash"            import { debounce } from "lodash"
import debounce from "lodash/debounce"            import { debounce } from "lodash-es"
```

#### 1. Ask Whether the Bundler Can See the Border **CommonJS or ES modules**

`lodash` is written with CommonJS: one large object. The bundler cannot safely take it apart, so the first two forms load everything. A direct path or the ES module version loads only one function and its helpers.

```javascript
// Approach: simulate the decision for each form.
const forms = {
    'import _ from "lodash"': { esm: false, single: false },
    'import { debounce } from "lodash"': { esm: false, single: false },
    'import debounce from "lodash/debounce"': { esm: false, single: true },
    'import { debounce } from "lodash-es"': { esm: true, single: false },
};
for (const [code, { esm, single }] of Object.entries(forms)) console.log(esm || single ? "small:" : "all:  ", code);
// all:   import _ from "lodash"
// all:   import { debounce } from "lodash"
// small: import debounce from "lodash/debounce"
// small: import { debounce } from "lodash-es"
```

#### 2. Do You Need the Library at All? **10 lines instead of a dependency**

For one small function it is often enough to write it yourself, with a test. That is no general rule: nobody should write their own date library.

```javascript
// Approach: a small debounce of your own.
function debounce(fn, ms) {
    let timer;
    return (...args) => { clearTimeout(timer); timer = setTimeout(fn, ms, ...args); };
}
const search = debounce((text) => console.log("search:", text), 20);
search("s"); search("sh"); search("shoe");
await new Promise((resolve) => setTimeout(resolve, 60));
// search: shoe
// Trade-off: you maintain it yourself. The library also knows "leading", "maxWait" and "cancel".
```

> **Interactive animation:** `q-lodash`

2. How should 40 modules be distributed into chunks?

```text
Pages: home, list, item, checkout. React: all pages. Chart: only list. Payment: only checkout.
Date helper: list and item (4 KB). Design system: all pages.
```

#### 1. Group by Who Needs It and How Often It Changes **Four kinds of chunks**

Two questions per module: on how many pages is it needed, and how often does it change? Rarely changing code for all pages gets its own chunk and stays in the cache. Tiny shared pieces may be duplicated.

```javascript
// Approach: rules from top to bottom.
const modules = [
    { name: "react", pages: 4, kb: 60, changes: "rarely" }, { name: "design-system", pages: 4, kb: 40, changes: "weekly" },
    { name: "chart", pages: 1, kb: 180, changes: "rarely" }, { name: "payment", pages: 1, kb: 70, changes: "weekly" },
    { name: "date-helper", pages: 2, kb: 4, changes: "rarely" },
];
const chunkFor = ({ pages, kb, changes }) =>
    pages === 1 ? "with its page, or on demand" : kb < 10 ? "duplicate it in both pages" : changes === "rarely" ? "vendor chunk" : "shared chunk";
for (const m of modules) console.log(`${m.name}: ${chunkFor(m)}`);
// react: vendor chunk
// design-system: shared chunk
// chart: with its page, or on demand
// payment: with its page, or on demand
// date-helper: duplicate it in both pages
// Most frameworks do this for you. Interfere only when the analyzer shows a real problem.
```

> **Interactive animation:** `q-chunks`

3. The build contains the same library twice. How does that happen?

```text
your app needs   ui-kit@2 and date-lib@3          ui-kit@2 needs date-lib@2
```

#### 1. Compare the Version Ranges **Two copies if they do not overlap**

npm installs one copy if a version exists that satisfies everybody. If not, there are two, and the bundler packs both. So the cure is a common version, not a bundler option.

```javascript
// Approach: collect who wants which major version.
const wants = [["app", "date-lib", 3], ["ui-kit", "date-lib", 2], ["app", "react", 19], ["ui-kit", "react", 19]];
const versions = Object.groupBy(wants, ([, lib]) => lib);
for (const [lib, list] of Object.entries(versions)) {
    const majors = [...new Set(list.map(([, , v]) => v))];
    console.log(`${lib}: ${majors.length} copies`, majors.length > 1 ? `(${list.map(([who, , v]) => `${who} wants ${v}`).join(", ")})` : "");
}
// date-lib: 2 copies (app wants 3, ui-kit wants 2)
// react: 1 copies
// Cures, in this order: update ui-kit, "npm dedupe", or "overrides" in package.json (test it well!).
```

<a id="40-rendering-strategies"></a>

## 40. CSR, SSR, SSG, Streaming & Islands

### Theory

- **CSR** `Empty HTML, all in JavaScript` <!-- bad -->
- **SSG** `Finished HTML from the CDN` <!-- great -->
- **SSR** `HTML per request` <!-- good -->
- **Islands** `JavaScript only where needed` <!-- great -->

Where and when is the HTML created? This decision influences all metrics at once, and it is expensive to change later.

1. **CSR (client-side rendering):** the server sends an empty page. JavaScript builds everything. The first content waits for HTML, script and data.
2. **SSR (server-side rendering):** the server builds the HTML for each request. The first content is quick, the TTFB depends on the data.
3. **SSG (static generation):** the HTML is built once at the release and lies on the CDN. The fastest TTFB, but the same for everybody.
4. **ISR:** SSG that is refreshed in the background after a time. The idea is `stale-while-revalidate` for pages.
5. **Streaming SSR:** the frame at once, slow parts later ([topic 24](#24-server-time)).

#### The Hidden Bill: Hydration

With SSR the visitor sees the page before it works. The framework has to load all components again as JavaScript, run them, and connect the event handlers. This is called **hydration**. Until then buttons look alive but are dead.

```text
Example 1: What the visitor gets, and when

            sees content            can use it
  CSR       |......................|x                late, but both at once
  SSR       |.....|x---- dead ----|x                early, then a gap
  SSG       |..|x------ dead -----|x                very early, the same gap
  Islands   |..|x-|x                                 only small parts need JavaScript
```

1. **Partial hydration, islands:** only interactive parts are hydrated (Astro, Fresh).
2. **Server Components:** components that stay on the server and send no JavaScript (Next.js).
3. **Later hydration:** a component is hydrated when it becomes visible or is touched.
4. **Resumability:** the server sends the state with the HTML, and nothing is run twice (Qwik).

> **Analogy** 🎬
>
> **Picture it — furniture**
>
> CSR: you get wood, screws and instructions, and build it at home. SSR: it is built in the shop when you order it. SSG: it stands ready in the warehouse next door. Hydration: the finished cupboard arrives, but you have to put on every handle yourself, also those on doors that you never open.

> **Interactive animation:** `wp-render-strategies`

#### When to Use It & How to Approach Problems with It

1. **Same content for everybody, changes rarely?** SSG: blog, documentation, product pages.
2. **Same for everybody, changes every hour?** ISR, or SSR with a CDN cache.
3. **Personal or always fresh, and search engines or first impressions matter?** Streaming SSR.
4. **Behind a login, very interactive, open all day?** CSR is fine.
5. **Decide per page,** not for the whole project.

```javascript
// The decision as a function, page by page.
function strategy({ personal, changesPerDay, publicPage }) {
    if (!publicPage) return "CSR";
    if (personal) return "streaming SSR";
    return changesPerDay === 0 ? "SSG" : "ISR / cached SSR";
}
console.log("help page:   ", strategy({ publicPage: true, changesPerDay: 0 }));  // help page:    SSG
console.log("product page:", strategy({ publicPage: true, changesPerDay: 24 }));
// product page: ISR / cached SSR
console.log("start page with recommendations:", strategy({ publicPage: true, personal: true }));
// start page with recommendations: streaming SSR
console.log("admin tool:  ", strategy({ publicPage: false }));  // admin tool:   CSR
```

- **Strength — HTML first is robust.** Content appears even if a script is slow or fails.
- **Weakness — Servers cost money and attention.** A static file never has a cold start.

> **Warning**
>
> SSR can make INP worse: the visitor sees buttons earlier and presses them during hydration, when the main thread is busy.

> **Interview**
>
> "SSR or CSR?" Ask back: who visits the page, how personal is it, how often does it change? Then choose per page and mention the cost of hydration.

### Questions

1. Calculate when content is visible and when it is usable

```text
CDN 40 ms, server render 250 ms (with data), HTML transfer 50 ms, JS load 600 ms, JS run 300 ms, API 250 ms
```

#### 1. Write Each Strategy as a Chain **Two results each**

Note for each strategy which steps lie before "visible" and which before "usable". Then you see what a strategy really improves.

```javascript
// Approach: add up the chains.
const cdn = 40, server = 250, transfer = 50, load = 600, run = 300, api = 250;
const strategies = {
    CSR: { visible: cdn + transfer + load + run + api, usable: cdn + transfer + load + run + api },
    SSR: { visible: server + transfer, usable: server + transfer + load + run },
    SSG: { visible: cdn + transfer, usable: cdn + transfer + load + run },
    "SSG + islands": { visible: cdn + transfer, usable: cdn + transfer + load * 0.1 + run * 0.1 },
};
for (const [name, { visible, usable }] of Object.entries(strategies)) {
    console.log(`${name}: visible ${visible}, usable ${usable}, gap ${usable - visible}`);
}
// CSR: visible 1240, usable 1240, gap 0
// SSR: visible 300, usable 1200, gap 900
// SSG: visible 90, usable 990, gap 900
// SSG + islands: visible 90, usable 180, gap 90
```

> **Interactive animation:** `q-visible-usable`

2. The product page is static, but the price is personal. What now?

```text
95% of the page is the same for everybody. The price depends on the customer.
```

#### 1. Make Everything Personal **SSR for one number**

Because of one number the whole page is built on the server for every request. The CDN cannot help any more.

```javascript
// Approach: share of requests that the origin has to answer.
const requests = 1_000_000;
console.log("origin answers:", requests.toLocaleString("en-US"), "full pages");
// origin answers: 1,000,000 full pages
```

#### 2. Static Frame with a Hole **The price comes separately**

Keep the page static and reserve a place for the price. Fill the hole with a small request, or let the server stream it into the static frame (in Next.js this is called *Partial Prerendering*).

```javascript
// Approach: the page from the CDN, only the price from the origin.
const page = '<main><h1>Shoe</h1><img src="shoe.avif"><span id="price" style="min-width:6ch"></span></main>'; // cached
const prices = { ann: "49.00", bob: "44.10" };                                                             // small API
const fill = (html, user) => html.replace(/(id="price"[^>]*>)/, `$1${prices[user]}`);
console.log(fill(page, "bob").match(/<span.*span>/)[0]);  // <span id="price" style="min-width:6ch">44.10</span>
// min-width reserves the space, so the price does not move anything when it arrives.
// Trade-off: the price appears a moment later. Show a quiet placeholder and no jumping spinner.
```

> **Interactive animation:** `q-static-hole`

3. Visitors click during hydration, and nothing happens. Reduce the gap

```text
Page: header, article, 40 comments, newsletter form, footer.  Hydration of everything: 380 ms on a phone.
Only the menu button, "Like" and the form need JavaScript.
```

#### 1. Hydrate Only What Reacts, When It Is Needed **380 ms becomes 45 ms**

For each part ask: does it react at all? Does it have to react *now*? Text needs no JavaScript. The form further down can wait until it becomes visible.

```javascript
// Approach: filter by need and by moment.
const parts = [
    { name: "menu button", ms: 25, reacts: true, visible: true }, { name: "article", ms: 110, reacts: false },
    { name: "like button", ms: 20, reacts: true, visible: true }, { name: "comments", ms: 170, reacts: false },
    { name: "newsletter form", ms: 40, reacts: true, visible: false }, { name: "footer", ms: 15, reacts: false },
];
const sum = (list) => list.reduce((s, p) => s + p.ms, 0);
console.log("everything:", sum(parts), "ms");  // everything: 380 ms
console.log("at the start:", sum(parts.filter((p) => p.reacts && p.visible)), "ms");  // at the start: 45 ms
console.log("when visible:", sum(parts.filter((p) => p.reacts && !p.visible)), "ms");  // when visible: 40 ms
```

> **Interactive animation:** `q-hydration-gap`

<a id="41-react-performance"></a>

## 41. React Performance

### Theory

- **Main Cost** `Rendering too much` <!-- bad -->
- **First Tool** `React Profiler` <!-- great -->
- **React Compiler** `Memoises for you` <!-- great -->
- **Best Fix** `Move state down` <!-- great -->

React calls your components again when state changes, compares the result with the old one and changes the DOM. Calling a component is called **rendering**. It is usually cheap, but thousands of unnecessary renders add up.

1. **A component renders** when its own state changes, when its *parent* renders, or when a context that it uses changes.
2. **So the place of the state decides.** State high up in the tree renders everything below it.
3. **Rendering is not the same as changing the DOM.** React often renders and then finds nothing to do.
4. **`memo`** skips a component if its props are the same as before. `useMemo` and `useCallback` keep values and functions the same, so that this works.
5. **The React Compiler** (stable since October 2025) adds these automatically during the build. With it you hardly ever write them by hand.

#### Running the Examples

The examples of this topic use this small helper, so you can run them in the terminal (`npm install react react-dom jsdom`).

```javascript
// lab.mjs - React in the terminal
import { JSDOM } from "jsdom";
const { window } = new JSDOM('<div id="root"></div>');
globalThis.window = window;
globalThis.document = window.document;
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const { act } = await import("react");
const { createRoot } = await import("react-dom/client");
const root = createRoot(document.querySelector("#root"));

export const render = (element) => act(() => root.render(element));
export const click = (selector) =>
    act(() => document.querySelector(selector).dispatchEvent(new window.MouseEvent("click", { bubbles: true })));
```

#### Move State Down

```jsx
import { useState } from "react";
import { render, click } from "./lab.mjs";
const counts = { before: 0, after: 0 };
const SlowList = ({ kind }) => { counts[kind]++; return <ul />; };

function PageBefore() { // the state lives in the page, so the list renders with every click
    const [open, setOpen] = useState(false);
    return <><button id="a" onClick={() => setOpen(!open)}>menu</button><SlowList kind="before" /></>;
}
function Menu() { // the state lives where it is needed
    const [open, setOpen] = useState(false);
    return <button id="b" onClick={() => setOpen(!open)}>menu</button>;
}
const PageAfter = () => <><Menu /><SlowList kind="after" /></>;

await render(<PageBefore />);
for (let i = 0; i < 5; i++) await click("#a");
await render(<PageAfter />);
for (let i = 0; i < 5; i++) await click("#b");
console.log("list rendered:", counts);
// list rendered: { before: 6, after: 1 }
```

> **Analogy** 🎬
>
> **Picture it — a company**
>
> A small change in one department should not lead to a meeting of the whole company. Moving state down means: the department decides on its own. `memo` is the doorman who asks: "Is there anything new for you? No? Then keep on working."

> **Interactive animation:** `wp-react-rerender`

#### When to Use It & How to Approach Problems with It

1. **Measure with the Profiler** (React Developer Tools), with "Record why each component rendered".
2. **Structure first:** move state down, or pass slow parts as `children`.
3. **Then less work:** a virtual list ([topic 27](#27-containment)), pages, a smaller DOM.
4. **Then order:** `useDeferredValue` or `startTransition` for everything that may come later.
5. **Then memoise,** best with the compiler.
6. **Loading problems** are not solved by any of these. There only less JavaScript helps ([topic 11](#11-js-cost)).

- **Strength — Most problems have a simple structure as their cure.** One moved line of state often beats ten `useMemo`.
- **Weakness — Memoising costs too.** Comparing, memory, code that is harder to read. For cheap components it is not worth it.

> **Warning**
>
> `<List style={{ margin: 8 }} />` creates a new object in each render. Without the compiler, `memo` on `List` is then useless, because the prop is never "the same".

### Questions

1. `memo` does not work. Why?

```jsx
const Row = memo(function Row({ item, onSelect }) { /* slow */ });
items.map((item) => <Row key={item.id} item={item} onSelect={() => select(item.id)} />);
```

#### 1. Compare the Props Like React Does **Object.is for each prop**

`memo` compares each prop with the old value. The arrow function is created again in every render, so it is never the same. Pass a stable function and give it the ID as an argument.

```jsx
// Approach: count the renders with an unstable and with a stable function.
import { memo, useCallback, useState } from "react";
import { render, click } from "./lab.mjs";
const counts = { unstable: 0, stable: 0 };
const Row = memo(function Row({ kind, item, onSelect }) {
    counts[kind]++;
    return <li>{item}</li>;
});
const items = ["a", "b", "c"];

function List({ kind }) {
    const [, setSelected] = useState(null);
    const [n, setN] = useState(0);
    const select = useCallback((item) => setSelected(item), []);
    return <>
        <button onClick={() => setN(n + 1)}>{n}</button>
        {items.map((item) => <Row key={item} kind={kind} item={item}
            onSelect={kind === "stable" ? select : () => setSelected(item)} />)}
    </>;
}
for (const kind of ["unstable", "stable"]) {
    await render(<List key={kind} kind={kind} />);
    await click("button");
    await click("button");
}
console.log(counts);
// { unstable: 9, stable: 3 }
// First render 3, then two clicks. With the React Compiler the first version would be stable too.
```

> **Interactive animation:** `q-memo-props`

2. A theme context makes the whole app render when the user name changes

```text
<AppContext value={{ user, theme, cart }}>   200 components use only "theme"
```

#### 1. One Context per Speed of Change **Split it**

Every component that reads a context renders when its value changes, no matter which part it uses. So separate what changes often from what changes rarely.

```jsx
// Approach: count the renders of a component that needs only the theme.
import { createContext, memo, use, useState } from "react";
import { render, click } from "./lab.mjs";
const All = createContext(), Theme = createContext(), Cart = createContext();
const counts = { together: 0, separate: 0 };
const ButtonA = memo(() => { counts.together++; return <i>{use(All).theme}</i>; });
const ButtonB = memo(() => { counts.separate++; return <i>{use(Theme)}</i>; });

function Together() {
    const [cart, setCart] = useState(0);
    return <All value={{ theme: "dark", cart }}><button onClick={() => setCart(cart + 1)} /><ButtonA /></All>;
}
function Separate() {
    const [cart, setCart] = useState(0);
    return <Theme value="dark"><Cart value={cart}><button onClick={() => setCart(cart + 1)} /><ButtonB /></Cart></Theme>;
}
for (const App of [Together, Separate]) {
    await render(<App />);
    for (let i = 0; i < 4; i++) await click("button");
}
console.log("renders of the theme button:", counts);
// renders of the theme button: { together: 5, separate: 1 }
// For values that change very often, a store with selectors (Zustand, Redux) is the better tool.
```

> **Interactive animation:** `q-context-split`

3. Typing in a search field stutters because of a slow result list

#### 1. Render the List Later **The input stays urgent**

`useDeferredValue` gives the list the old text first. React shows the new letter immediately and renders the list afterwards. If another letter comes, the unfinished work is thrown away.

```jsx
// Approach: write down in which order React renders.
import { memo, useDeferredValue, useState } from "react";
import { render, click } from "./lab.mjs";
const log = [];
const Results = memo(({ text }) => { log.push(`list "${text}"`); return <p>{text}</p>; }); // memo is necessary here

function Search() {
    const [text, setText] = useState("sho");
    const later = useDeferredValue(text);
    log.push(`field "${text}"`);
    return <><button onClick={() => setText("shoe")}>{text}</button><Results text={later} /></>;
}
await render(<Search />);
log.length = 0;
await click("button");
console.log(log.join(" -> "));
// field "shoe" -> field "shoe" -> list "shoe"
// First the field alone with the new text, then once more with the list. Without memo the list would render twice.
// Trade-off: the list is not cheaper, only less urgent. Virtualise it as well if it is long.
```

> **Interactive animation:** `q-deferred`

<a id="42-third-party"></a>

## 42. Third-Party Scripts

### Theory

- **Typical Page** `Many foreign scripts` <!-- bad -->
- **Rule** `Nobody loads before the content` <!-- great -->
- **Facade** `A picture until the click` <!-- great -->
- **Off Switch** `For each script` <!-- good -->

Analytics, tag managers, advertising, chat, A/B tests, videos, maps: these scripts run in your page with full rights and use your main thread, but others decide what is in them. They are often the largest part of the JavaScript, and the least controlled.

1. **They cost connections:** each provider has its own domain.
2. **They cost main thread time,** often exactly when the visitor starts to click.
3. **They bring friends:** a tag manager loads more scripts that nobody in your team knows.
4. **They can fail.** If a blocking script does not answer, your page stays white.

```text
Example 1: Four levels of loading

  1. before the content     only if the page makes no sense without it   (almost nothing)
  2. async / defer          analytics, error reports
  3. after the page is idle chat, surveys, advertising below the first screen
  4. on interaction         video, map, comments: show a facade first
```

#### The Facade

A video player costs about one megabyte, even if nobody starts the video. So show a picture with a play button that looks the same, and load the player with the click. This is called a **facade**.

```javascript
// <button class="video" data-id="abc123"><img src="preview.avif" alt="Watch: how the shoe is made"></button>
document.addEventListener("click", (event) => {
    const facade = event.target.closest(".video");
    if (!facade) return;
    const player = Object.assign(document.createElement("iframe"), {
        src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(facade.dataset.id)}?autoplay=1`,
        allow: "autoplay; fullscreen",
        title: facade.querySelector("img").alt,
    });
    facade.replaceWith(player);
});
```

> **Analogy** 🎬
>
> **Picture it — guests at your party**
>
> Each script is a guest that somebody brought along. Some are useful, some only eat. Decide who comes at the beginning, who comes after dinner and who waits outside until somebody asks for them. And somebody must know who invited whom.

> **Interactive animation:** `wp-third-party`

#### When to Use It & How to Approach Problems with It

1. **Make a list** (*inventory*): script, purpose, owner in your company, cost, date of the last check.
2. **Measure the cost** by blocking the domains in DevTools ("Block request domain") and loading the page again.
3. **For each one ask:** remove, delay, replace with a facade, host it yourself, or keep?
4. **Set a rule for new ones:** no script without an owner and an expiry date.

```javascript
// Whoever has no owner or no benefit goes first. (Time on the main thread in ms.)
const scripts = [
    { name: "analytics", ms: 60, owner: "Marketing", used: true, needed: "async" },
    { name: "old heatmap", ms: 210, owner: null, used: false },
    { name: "chat", ms: 340, owner: "Support", used: true, needed: "click" },
    { name: "video", ms: 280, owner: "Content", used: true, needed: "click" },
];
const action = (s) => (!s.used || !s.owner ? "remove" : s.needed === "click" ? "facade" : "load async");
for (const s of scripts) console.log(`${s.name}: ${action(s)}`);
// analytics: load async
// old heatmap: remove
// chat: facade
// video: facade
```

- **Strength — Fast success.** Removing something that nobody uses costs nothing and always helps.
- **Weakness — It is a question of people.** The scripts belong to other departments. Bring numbers, not reproaches.

> **Warning**
>
> A foreign script can read everything on your page, including passwords. Performance and security have the same interest here: as few as possible, with a Content Security Policy.

### Questions

1. The provider of the chat is down. What happens to your page?

```text
Version 1: <script src="https://chat.example/w.js"> in the head      Version 2: the same with async
The server accepts the connection but never answers. The browser gives up after 30 s or later.
```

#### 1. Follow the Parser **White page or no difference**

Look at who has to wait. With version 1 the parser waits for the script, and there is nothing to paint. With version 2 nobody waits, only the chat is missing. The content is finished after 0.8 s.

```javascript
// Approach: when does the content appear?
const content = 0.8, timeout = 30;
const visible = (mode) => (mode === "blocking" ? timeout + content : content);
console.log("blocking:", visible("blocking"), "s");  // blocking: 30.8 s
console.log("async:   ", visible("async"), "s");  // async:    0.8 s
// Such a script is called a "single point of failure". You can test this: block the domain in DevTools.
```

> **Interactive animation:** `q-spof`

2. Load the chat only when it is useful

```text
2% of the visitors use the chat. The script costs 340 ms on the main thread and 400 KB.
```

#### 1. After Loading, for Everybody **98% pay for nothing**

```javascript
// Approach: cost for 1000 visitors.
const users = 1000, share = 0.02, kb = 400;
console.log("transferred:", (users * kb) / 1000, "MB, useful:", (users * share * kb) / 1000, "MB");
// transferred: 400 MB, useful: 8 MB
```

#### 2. Your Own Button, Load on First Contact **Only those who want it pay**

Draw a chat button yourself, a few hundred bytes. Load the real script when the pointer comes close, and open the window on click. Take care that it is loaded only once.

```javascript
// Approach: remember the promise, so that it is loaded only once.
let loads = 0;
const loadScript = async () => { loads++; return { open: () => "chat is open" }; }; // stands for the real script
let chat;
const prepare = () => (chat ??= loadScript());
const onPointerEnter = () => prepare();
const onClick = async () => (await prepare()).open();

onPointerEnter();
onPointerEnter();
console.log(await onClick(), "| loaded", loads, "time");  // chat is open | loaded 1 time
// Trade-off: the first opening takes a moment. Show at once that something is happening.
```

> **Interactive animation:** `q-chat-facade`

3. Marketing wants another tag manager. How do you react without a fight?

```text
Cost in a test: LCP +120 ms, INP +60 ms (180 -> 240).
```

#### 1. Turn Milliseconds into a Decision **A budget and three options**

A plain "no" does not help. Show what it costs in terms of the agreed goal, and offer alternatives. The person who wants something then chooses.

```javascript
// Approach: compare each option with the common limits.
const limits = { LCP: 2500, INP: 200 };
const today = { LCP: 2300, INP: 180 };
const options = {
    "add it": { LCP: 120, INP: 60 },
    "add it, remove the old heatmap": { LCP: 40, INP: -20 },
    "send the events from the server": { LCP: 0, INP: 0 },
};
for (const [name, cost] of Object.entries(options)) {
    const broken = Object.keys(limits).filter((m) => today[m] + cost[m] > limits[m]);
    console.log(`${name}: ${broken.length ? `${broken.join(", ")} fails` : "within the limits"}`);
}
// add it: INP fails
// add it, remove the old heatmap: within the limits
// send the events from the server: within the limits
```

<a id="43-data-fetching"></a>

## 43. Fast Data: Waterfalls, Payloads & APIs

### Theory

- **Worst Pattern** `Component loads, then its child` <!-- bad -->
- **Load Early** `Before rendering` <!-- great -->
- **Send Less** `Only the fields you show` <!-- great -->
- **Feel Instant** `Optimistic update` <!-- good -->

An application is often fast as code and slow as a conversation. It asks, waits, asks again, waits again. The network part of your data is decided by three numbers: how many round trips **one after the other**, how many bytes, and how long the server thinks.

1. **Client waterfall:** a component loads its data, and only when it is shown does its child start to load. Each level costs a round trip.
2. **Overfetching:** the API sends 60 fields, you show five.
3. **Underfetching:** you need three requests for one screen.
4. **Double loading:** two components ask for the same thing.

```text
Example 1: A page with three levels, RTT 100 ms

  waterfall     user |---|  orders |---|  details |---|       3 round trips
  parallel      user |---|
                orders |---|                                   1 to 2 round trips
                details |---|   (if the IDs are known)
  one request   page-data |----|                               1 round trip, built on the server
```

#### Cures, from Simple to Larger

1. **Start together:** `Promise.all`, or start the loading in the router *before* the components are rendered.
2. **Put it into the HTML:** the server already knows the data of the first screen.
3. **One endpoint per screen** (**BFF**, backend for frontend), or GraphQL with stored queries.
4. **A cache in the client** (TanStack Query, SWR): remove duplicates, show old data at once and refresh it.
5. **Load ahead:** when the pointer rests on a link.

> **Analogy** 🎬
>
> **Picture it — shopping for a dinner**
>
> Waterfall: you go to the shop, come home, notice that the salt is missing, go again. A shopping list turns three trips into one. And if you buy a whole pallet of milk for one cup of coffee, you have a problem too: overfetching.

> **Interactive animation:** `wp-data-waterfall`

#### When to Use It & How to Approach Problems with It

1. **Look at the Network panel, filter "Fetch/XHR".** Stairs? Then change the order.
2. **Look at the size and content of the answers.** How much of it appears on the screen?
3. **Long lists?** Cut into pages, best with a cursor.
4. **Still not fast enough?** Make it *feel* faster: old data, skeletons, optimistic updates.

```javascript
// Two components, one request: a tiny version of what TanStack Query does.
let requests = 0;
const fetchUser = async (id) => { requests++; return { id, name: "Ann" }; };
const cache = new Map();
const query = (key, load) => {
    if (!cache.has(key)) cache.set(key, load());
    return cache.get(key);
};
const [header, sidebar] = await Promise.all([query("user:1", () => fetchUser(1)), query("user:1", () => fetchUser(1))]);
console.log(header.name, sidebar.name, "| requests:", requests);  // Ann Ann | requests: 1
```

- **Strength — Often the largest reserve in apps.** From five round trips to one saves half a second everywhere, and more in the countryside.
- **Weakness — One endpoint per screen couples both sides.** The front end and the back end have to change together.

> **Warning**
>
> Optimistic updates need a way back. If the server refuses, show the old state again and say why.

### Questions

1. Repair a client waterfall

```javascript
const user = await api("/user");                      // 100 ms
const orders = await api(`/orders?user=${user.id}`);  // 100 ms, needs the user ID
const news = await api("/news");                      // 100 ms, needs nothing
```

#### 1. Parallelise What Is Independent **300 becomes 200 ms**

`news` waits for nobody. Start it first and collect it at the end.

```javascript
// Approach: count the levels, not the requests.
const levels = { sequential: ["user", "orders", "news"], parallel: [["user", "news"], "orders"] };
for (const [name, steps] of Object.entries(levels)) console.log(name, "=", steps.length * 100, "ms");
// sequential = 300 ms
// parallel = 200 ms
```

#### 2. Change the Question **100 ms**

Why does the browser need the user ID? The server knows it from the session. With `/my/orders` the dependency disappears, and everything can start together. The best cure for a dependency is to remove it.

```javascript
// Approach: no request needs the result of another one any more.
const started = [];
const api = async (path) => { started.push(path); await null; return path; };
const all = Promise.all(["/my/profile", "/my/orders", "/news"].map(api));
console.log("started before the first answer:", started.length);  // started before the first answer: 3
await all;
// Next step: the server puts this data directly into the HTML. Then it is 0 extra round trips.
```

> **Interactive animation:** `q-remove-dependency`

2. The list endpoint sends 1.3 MB. Reduce it

```text
500 products with 60 fields each. The list shows 5 fields and the first 20 products.
```

#### 1. Fewer Fields, Fewer Rows **Multiply the two savings**

Two independent questions: which fields are visible, and how many rows? The savings multiply. Smaller JSON also saves parsing and memory.

```javascript
// Approach: build a realistic product and measure real JSON sizes.
const product = (i) => ({
    id: i, name: `Product ${i}`, price: 4900 + i, image: `/img/${i}.avif`, rating: 4.5,
    ...Object.fromEntries(Array.from({ length: 55 }, (_, k) => [`internal_field_${k}`, `some longer value ${i * k}`])),
});
const all = Array.from({ length: 500 }, (_, i) => product(i));
const kb = (data) => (JSON.stringify(data).length / 1000).toFixed(1) + " KB";
const slim = ({ id, name, price, image, rating }) => ({ id, name, price, image, rating });
console.log("everything:", kb(all));  // everything: 1274.2 KB
console.log("5 fields:  ", kb(all.map(slim)));  // 5 fields:   40.7 KB
console.log("+ 20 rows: ", kb(all.slice(0, 20).map(slim)));  // + 20 rows:  1.6 KB
```

> **Interactive animation:** `q-slim-payload`

3. Offset or cursor for a long list?

```text
Page 5000 of a list with 20 entries per page. New entries are added at the top all the time.
```

#### 1. OFFSET **The database counts 100 000 rows**

`OFFSET 99980 LIMIT 20` sounds like a jump. But the database reads all rows before it and throws them away. And if a new entry arrives in the meantime, one entry appears twice.

```javascript
// Approach: rows that are read for one page.
const read = (page, size = 20) => (page - 1) * size + size;
console.log("page 1:", read(1), "| page 5000:", read(5000).toLocaleString("en-US"));
// page 1: 20 | page 5000: 100,000
```

#### 2. Cursor (Keyset) **Always 20 rows**

Remember the last entry and ask for what comes after it: `WHERE id < 812 ORDER BY id DESC LIMIT 20`. With an index the database goes straight to this place. New entries at the top disturb nobody.

```javascript
// Approach: compare both when a new entry arrives between two pages.
let rows = [10, 9, 8, 7, 6, 5];
const byOffset = (offset) => rows.slice(offset, offset + 2);
const byCursor = (last) => rows.filter((id) => id < last).slice(0, 2);
const first = byOffset(0);
rows = [11, ...rows]; // somebody adds an entry
console.log("page 1:", first, "offset, page 2:", byOffset(2), "cursor, page 2:", byCursor(first.at(-1)));
// page 1: [ 10, 9 ] offset, page 2: [ 9, 8 ] cursor, page 2: [ 8, 7 ]
// Trade-off: no jump to "page 5000". For endless lists nobody misses it.
```

> **Interactive animation:** `q-offset-cursor`

<a id="44-media-depth"></a>

## 44. Images & Video in Depth

### Theory

- **AVIF** `Best for photos` <!-- great -->
- **Decoding** `Costs time and memory too` <!-- bad -->
- **Video Instead of GIF** `often 10x smaller` <!-- great -->
- **Poster** `Can be the LCP` <!-- good -->

[Topic 9](#9-images) covers the basics. Now the questions that come afterwards: which quality, what does decoding cost, how do you handle hundreds of images, and what about video?

1. **Lossy and lossless.** Photos: AVIF, WebP or JPEG. Screenshots and graphics with few colours: lossless WebP or PNG. Shapes: SVG.
2. **Quality numbers cannot be compared.** AVIF 50 is not WebP 50. Compare by eye, or with a measure such as SSIMULACRA2 or DSSIM.
3. **JPEG XL** is technically strong. Safari has supported it since version 17, and Chrome (155) and Firefox (158) followed in 2026. Use it only with a fallback for now.
4. **Decoding:** a file of 200 KB with 4000 x 3000 pixels becomes 48 MB in memory. For memory only the number of pixels counts, not the file size.

#### Decoding and Priority

```html
<!-- Main image: early and important -->
<img src="hero.avif" width="1200" height="600" fetchpriority="high" alt="...">
<!-- Gallery: late, and decoded without holding up other content -->
<img src="g1.avif" width="300" height="200" loading="lazy" decoding="async" alt="...">
<!-- Lazy images: the browser takes the size from the layout -->
<img srcset="g2-300.avif 300w, g2-600.avif 600w" sizes="auto, 300px" loading="lazy" width="300" height="200" alt="...">
```

#### Video

1. **An animated GIF** is the worst video format. The same as `<video autoplay muted loop playsinline>` is usually many times smaller.
2. **`preload="none"` or `"metadata"`,** plus a `poster` image, for all videos that do not start by themselves.
3. **Long videos** are cut into pieces of a few seconds in several qualities (**HLS**, **DASH**). The player chooses the quality according to the network (**adaptive bitrate**).
4. **Codecs:** H.264 plays everywhere, AV1 is much smaller but needs newer devices. Offer both with `<source>`.

```text
Example 1: Adaptive bitrate, one row per quality

  1080p   .    .    [3]  [4]  .    .    [7]
  720p    .    [2]  .    .    [5]  .    .
  480p    [1]  .    .    .    .    [6]  .        the network gets worse at piece 5
          start low, then go up as long as the buffer is full enough
```

> **Analogy** 🎬
>
> **Picture it — a tin of paint**
>
> The file is the closed tin: small and handy. Decoding is painting the wall: for a wall of 12 square metres you need the same amount of paint, no matter how small the tin was made to look on the shelf.

> **Interactive animation:** `wp-abr`

#### When to Use It & How to Approach Problems with It

1. **Memory or stuttering on phones with many images?** Count pixels, not kilobytes.
2. **Large catalog?** An image CDN creates sizes and formats from the URL and reads the `Accept` header.
3. **Background video?** Short, without sound, below about 1 to 2 MB, not on phones with data saving. The poster must look good alone.
4. **Placeholders?** A colour or a tiny blurred preview of about 20 to 30 bytes is enough (ThumbHash, BlurHash).

```javascript
// Memory after decoding: 4 bytes per pixel. The file size does not appear in this formula.
const decodedMb = (width, height) => (width * height * 4) / 1e6;
console.log("4000 x 3000:", decodedMb(4000, 3000), "MB");  // 4000 x 3000: 48 MB
console.log(" 600 x  450:", decodedMb(600, 450), "MB");  //  600 x  450: 1.08 MB
```

- **Strength — Images are predictable.** Unlike scripts they can be improved completely automatically.
- **Weakness — Encoding AVIF is slow.** Do it in the build or once per image, never for each request.

> **Warning**
>
> A `poster` has no `srcset`, and a video element has no `loading="lazy"` in all browsers. For large videos below the first screen use an `IntersectionObserver` or a facade.

### Questions

1. Which quality do you choose for product photos?

```text
quality:      40    50    60    70    80    90
KB:           28    38    52    74   118   210
visible flaws 30%   9%    2%    1%    1%    0%      (share of testers who saw a difference)
```

#### 1. Find the Knee of the Curve **Where more bytes stop helping**

Do not look for "perfect". Go through the steps and ask: how much visible quality do I get for each additional kilobyte? Stop where the gain almost disappears.

```javascript
// Approach: gain in quality per extra KB between neighbours.
const steps = [[40, 28, 30], [50, 38, 9], [60, 52, 2], [70, 74, 1], [80, 118, 1], [90, 210, 0]];
for (let i = 1; i < steps.length; i++) {
    const [q, kb, flaws] = steps[i], [, kbBefore, flawsBefore] = steps[i - 1];
    const more = kb - kbBefore, better = flawsBefore - flaws;
    console.log(`${q}: +${more} KB, ${better} points better, ${(better / more).toFixed(2)} per KB`);
}
// 50: +10 KB, 21 points better, 2.10 per KB
// 60: +14 KB, 7 points better, 0.50 per KB
// 70: +22 KB, 1 points better, 0.05 per KB
// 80: +44 KB, 0 points better, 0.00 per KB
// 90: +92 KB, 1 points better, 0.01 per KB
// From 60 on the gain is close to zero. Better: tools that search this point for each image on their own.
```

> **Interactive animation:** `q-quality-knee`

2. A tab with a photo wall crashes on phones, although all files are small

```text
120 photos, 80 KB each, 3000 x 2000 px, shown at 180 px (density 2)
```

#### 1. Calculate Pixels Instead of Kilobytes **2.9 GB against 41 MB**

The files together have only 9.6 MB. But a decoded image needs 4 bytes for each pixel.

```javascript
// Approach: memory = pixels x 4 bytes x number.
const total = (w, h, n) => ((w * h * 4 * n) / 1e6).toFixed(0) + " MB";
console.log("original size:", total(3000, 2000, 120));  // original size: 2880 MB
console.log("360 px wide:  ", total(360, 240, 120).padStart(7), "in memory");
// 360 px wide:     41 MB in memory
// Browsers free images that are far away, but during fast scrolling that is not enough.
```

> **Interactive animation:** `q-decode-memory`

3. Write the decision of a video player: which quality comes next?

```text
Qualities: 0.8, 2.5, 5 Mbit/s (480p, 720p, 1080p). Known: measured bandwidth and seconds in the buffer.
```

#### 1. Bandwidth with a Reserve, Buffer as a Brake **Two rules**

Take the best quality that fits into about 80% of the measured bandwidth. If the buffer is nearly empty, safety comes first: take the lowest one. Pauses annoy more than a slightly blurred picture.

```javascript
// Approach: a simple rule for adaptive bitrate.
const qualities = [{ name: "480p", mbit: 0.8 }, { name: "720p", mbit: 2.5 }, { name: "1080p", mbit: 5 }];
function next({ mbit, buffer }) {
    if (buffer < 4) return qualities[0].name;
    return (qualities.findLast((q) => q.mbit <= mbit * 0.8) ?? qualities[0]).name;
}
const trip = [{ mbit: 4, buffer: 0 }, { mbit: 8, buffer: 8 }, { mbit: 8, buffer: 14 }, { mbit: 2, buffer: 10 }, { mbit: 2, buffer: 3 }];
console.log(trip.map(next).join(" -> "));  // 480p -> 1080p -> 1080p -> 480p -> 480p
// Trade-off: too many changes look nervous. Real players change up slowly and down quickly.
```

<a id="45-slow-devices"></a>

## 45. Slow Devices & Bad Networks

### Theory

- **Your Laptop** `is not normal` <!-- bad -->
- **Budget Phone** `4 to 10 times slower` <!-- bad -->
- **Core First** `Works without JavaScript` <!-- great -->
- **Signals** `Save-Data, media queries` <!-- good -->

Most developers have fast devices, good networks and empty tabs. Many visitors have a phone from three years ago with a full memory, in a train. Performance for them is no luxury, it decides whether the page works *at all*.

1. **Processor:** cheap phones run JavaScript many times slower than a laptop, and they slow down further when they get hot.
2. **Memory:** the browser closes tabs in the background. Coming back means loading again.
3. **Network:** high latency, changing quality, short interruptions ("lie-fi": connected, but nothing arrives).
4. **Energy and money:** each megabyte costs battery, and in many countries noticeable money.

#### Progressive Enhancement

Build in layers. Each layer works without the next one.

```text
Example 1: A search form in three layers

  1. HTML          <form action="/search"><input name="q"><button>       works everywhere
  2. CSS           looks good, large buttons                             optional
  3. JavaScript    suggestions while typing, result without reload       optional

  If layer 3 fails, does not arrive or is too slow, layer 1 still finds shoes.
```

#### Adapt to the Situation

1. **`Save-Data: on`** is a request header (Chromium). The visitor asks for less.
2. **`navigator.connection` and `navigator.deviceMemory`** give hints, also only in Chromium. Treat them as hints, not as truth.
3. **`prefers-reduced-motion`** works everywhere.
4. **The simplest solution is often the best one:** a page that is light for everybody needs no switches.

```javascript
// Decide on the server, from request headers. No header means: normal version.
function assetsFor(headers) {
    const save = headers["save-data"] === "on";
    return { imageWidth: save ? 480 : 960, video: !save, prefetch: !save };
}
console.log(assetsFor({ "save-data": "on" }));  // { imageWidth: 480, video: false, prefetch: false }
console.log(assetsFor({}));  // { imageWidth: 960, video: true, prefetch: true }
```

> **Analogy** 🎬
>
> **Picture it — an escalator**
>
> If an escalator breaks down, it becomes a staircase. It is slower, but you still get to the top. A lift that breaks down is a closed box. Build escalators.

> **Interactive animation:** `wp-slow-device`

#### When to Use It & How to Approach Problems with It

1. **Find out what your visitors have:** device classes and countries from your own field data.
2. **Buy a cheap Android phone** for about 150 euros and use your page with it once a week.
3. **Test bad networks:** Slow 4G in DevTools, offline in the middle of an action, a tunnel during the payment.
4. **Set the budget for the slow device** ([topic 33](#33-inp-depth)).

- **Strength — What is good for slow devices is good for everybody.** Fast phones use the reserve to save battery.
- **Weakness — Two versions are expensive.** Avoid separate "lite" sites. They get old and forgotten.

> **Warning**
>
> Emulation is not a real phone. DevTools slow down the processor, but not the memory, the graphics chip or the heat.

### Questions

1. How much JavaScript can you afford?

```text
Goal: usable after 5 s on slow 4G (1.6 Mbit/s, RTT 150 ms) with a cheap phone.
Phone: 100 KB compressed JavaScript cost about 200 ms on the main thread (assumption, measure your own).
```

#### 1. Calculate Backwards from the Goal **Time - connection - rest = budget**

Start with the 5 seconds and subtract what is fixed: connection, HTML, CSS, font. What remains is shared by download and execution.

```javascript
// Approach: solve "download + execution = remaining time" for the size.
const goal = 5000, rtt = 150, kbPerMs = 1.6 / 8;            // 0.2 KB per ms
const connection = 4 * rtt;                                  // DNS, TCP, TLS, request
const htmlCssFont = (20 + 25 + 40) / kbPerMs;
const rest = goal - connection - htmlCssFont;
const msPerKb = 1 / kbPerMs + 200 / 100;                     // download + main thread
console.log("fixed:", connection + htmlCssFont, "ms, rest:", rest, "ms");  // fixed: 1025 ms, rest: 3975 ms
console.log("JavaScript budget:", Math.floor(rest / msPerKb), "KB compressed, for everything");
// JavaScript budget: 567 KB compressed, for everything
// Images share the line too. So in reality the budget is smaller, often around 300 KB.
```

> **Interactive animation:** `q-js-budget`

2. The network disappears for 20 seconds during "Save". Do not lose anything

```text
fetch fails, or it hangs for ever. The visitor closes the tab in the meantime.
```

#### 1. Try Again Immediately, for Ever **Makes it worse**

If everybody tries again at once, a weak server or network gets a wave of requests at the worst moment.

```javascript
// Approach: requests in the first 20 s with an attempt every 100 ms.
console.log("attempts per visitor:", 20000 / 100);  // attempts per visitor: 200
```

#### 2. Limit, Growing Pauses, Same Key **Safe to repeat**

Three building blocks: a time limit for each attempt, pauses that double and contain a little randomness (**jitter**), and a key that tells the server "this is the same order as before".

```javascript
// Approach: retry with exponential backoff and an idempotency key.
async function send(attempt, { tries = 5, base = 500, wait, random = Math.random }) {
    const key = "order-7f3a"; // created once per order, not once per attempt
    for (let i = 0; i < tries; i++) {
        try { return await attempt(key); }           // with fetch: signal: AbortSignal.timeout(8000)
        catch { if (i < tries - 1) await wait(base * 2 ** i * (0.5 + random() / 2)); }
    }
    return "saved on the device, will be sent later";
}
const pauses = [];
const wait = async (ms) => pauses.push(ms);
const orders = new Set();
let n = 0;
const flaky = async (key) => { if (n !== 2) orders.add(key); if (n++ < 3) throw new Error("network"); return "saved"; };
console.log(await send(flaky, { wait, random: () => 1 }), pauses, "orders on the server:", orders.size);
// saved [ 500, 1000, 2000 ] orders on the server: 1
// The server received the order several times, but thanks to the key there is only one.
```

> **Interactive animation:** `q-backoff`

3. Decide with real numbers: is a lighter page for India worth it?

```text
Visits: 40% India (p75 LCP 5.1 s, buy rate 0.9%), 60% Germany (2.1 s, 2.4%)
Test in India: lighter page, 3.2 s, buy rate 1.1%
```

#### 1. Calculate the Difference per Month **Visits x change in rate**

Not the seconds are the argument, but what changes because of them. And be careful: use the numbers from an experiment ([topic 47](#47-experiments)), not from comparing the countries.

```javascript
// Approach: additional orders per month.
const visits = 500_000 * 0.4;
const extra = visits * (0.011 - 0.009);
console.log("additional orders per month:", Math.round(extra), `(+${Math.round((0.011 / 0.009 - 1) * 100)}%)`);
// additional orders per month: 400 (+22%)
// Do not compare India with Germany: prices, delivery and habits differ too. Only the test in one country counts.
```

<a id="unit-8"></a>

## Unit 8 — Staying Fast & Toolkit

A fast page gets slow again if nobody guards it. How to protect the result, how to prove its value, one complete rescue from start to finish, and the tools for your own problems.

---

<a id="46-budgets-ci"></a>

## 46. Performance Budgets & CI

### Theory

- **Budget** `A limit that everybody knows` <!-- great -->
- **Bundle Size** `Exact, check every commit` <!-- great -->
- **Lab Times** `Noisy, compare medians` <!-- ok -->
- **Field Data** `Alarm after the release` <!-- great -->

Pages rarely become slow because of one mistake. They become slow by 20 KB here and 30 ms there, for years. A **performance budget** is a limit that stops this: if you go over it, the build fails, or somebody has to decide.

1. **Three kinds of budgets:** amounts (KB of JavaScript, number of requests), times (LCP, INP in the field), rules (no script in the head without `defer`).
2. **Amounts are exact.** The same commit gives the same size. That is ideal for an automatic check.
3. **Times are noisy.** Use several runs, medians and a tolerance.
4. **Field data comes late,** but it is the truth. Use it for alarms, not for blocking a commit.

```text
Example 1: Three nets, one after the other

  commit          lint rules, bundle size            seconds, exact        blocks
  pull request    Lighthouse, 5 runs, median         minutes, noisy        warns or blocks
  production      p75 of your own visitors, hourly   hours, true           wakes somebody up
```

#### A Budget You Can Use Tomorrow

```json
{
    "ci": {
        "collect": { "url": ["http://localhost:3000/", "http://localhost:3000/product/1"], "numberOfRuns": 5 },
        "assert": {
            "assertions": {
                "largest-contentful-paint": ["error", { "maxNumericValue": 2500, "aggregationMethod": "median" }],
                "total-blocking-time": ["error", { "maxNumericValue": 200, "aggregationMethod": "median" }],
                "cumulative-layout-shift": ["error", { "maxNumericValue": 0.1 }],
                "resource-summary:script:size": ["error", { "maxNumericValue": 170000 }]
            }
        }
    }
}
```

This is the file `lighthouserc.json`. The command `npx lhci autorun` reads it.

> **Analogy** 🎬
>
> **Picture it — a household budget**
>
> Nobody goes bankrupt because of one coffee. It is the many small amounts that nobody writes down. A budget does not forbid the coffee. It makes you ask: "What do we give up for it?"

> **Interactive animation:** `wp-budget-nets`

#### When to Use It & How to Approach Problems with It

1. **Start with today's value,** not with a dream. The first rule is: it must not get worse.
2. **Tighten it after each improvement,** so that the success is locked in.
3. **Few limits, for the most important pages.** Twenty limits are ignored after a week.
4. **Write down what happens when it fails:** optimise, remove something else, or make an exception with a name and an expiry date.

```javascript
// Check a build in a few lines: sizes against limits, with a clear message.
const budget = { "app.js": 120, "vendor.js": 60, "app.css": 30 };
const build = { "app.js": 131, "vendor.js": 58, "app.css": 21, "chat.js": 45 };

const problems = Object.entries(build).flatMap(([file, kb]) => {
    if (!(file in budget)) return [`${file}: ${kb} KB, but there is no budget for it. Who owns it?`];
    return kb > budget[file] ? [`${file}: ${kb} KB, limit ${budget[file]} KB (+${kb - budget[file]})`] : [];
});
console.log(problems.length ? problems.join("\n") : "all within budget");
// app.js: 131 KB, limit 120 KB (+11)
// chat.js: 45 KB, but there is no budget for it. Who owns it?
```

- **Strength — The discussion happens before the release.** "Is this feature worth 40 KB?" is a good question in a pull request.
- **Weakness — False alarms destroy trust.** If the check fails without a reason twice a week, somebody will switch it off.

> **Warning**
>
> Test the test. Build in an artificial delay of 500 ms and see whether the check really turns red. Many never do.

### Questions

1. A Lighthouse check fails randomly every third time. Repair it

```text
Limit 2500 ms. Real value of the page about 2420 ms, runs vary by about 200 ms.
```

#### 1. One Run, Hard Limit **Fails by chance**

If the value is close to the limit, a single run is like tossing a coin.

```javascript
// Approach: simulate 1000 builds of the same, unchanged page.
let seed = 11;
const random = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const run = () => 2420 + (random() + random() + random() - 1.5) * 270; // roughly bell-shaped, +/- 200 ms
const builds = 1000;
const failed = Array.from({ length: builds }, run).filter((ms) => ms > 2500).length;
console.log("red for no reason:", Math.round((failed / builds) * 100) + "%");  // red for no reason: 29%
```

#### 2. Median of Several Runs, Compared with main **Noise goes down, meaning goes up**

Two changes: take the median of nine runs, and do not compare with a fixed number but with the main branch on the same machine. The question is then "does this commit make it slower?".

```javascript
// Approach: median of 9 for both branches, alarm only above a tolerance.
let seed = 11;
const random = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const run = (base) => base + (random() + random() + random() - 1.5) * 270;
const median = (base) => Array.from({ length: 9 }, () => run(base)).sort((a, b) => a - b)[4];
const alarms = (slower) => {
    let n = 0;
    for (let i = 0; i < 1000; i++) if (median(2420 + slower) - median(2420) > 120) n++;
    return Math.round(n / 10) + "%";
};
console.log("alarm without a change:", alarms(0), "| with +100 ms:", alarms(100), "| with +300 ms:", alarms(300));
// alarm without a change: 6% | with +100 ms: 40% | with +300 ms: 99%
// Trade-off: small regressions pass. They are caught by the exact size budget and by the field data.
```

> **Interactive animation:** `q-flaky-check`

2. p75 of the field data rises. When do you wake somebody up?

```text
Hourly p75 LCP: 2100 2150 2080 2900 2120 2110 2600 2650 2700 2720 2690
```

#### 1. Not at the First Spike **Several hours in a row**

A single high value can have many causes. A step that stays has one. So wait until several values in a row are clearly above the normal value.

```javascript
// Approach: normal value = median of the past, alarm after 3 values in a row above it by 15%.
const values = [2100, 2150, 2080, 2900, 2120, 2110, 2600, 2650, 2700, 2720, 2690];
const median = (l) => l.toSorted((a, b) => a - b)[Math.floor(l.length / 2)];
let inARow = 0;
values.forEach((v, hour) => {
    if (hour < 3) return;                                     // first collect some history
    const normal = median(values.slice(0, hour).slice(0, 6)); // the calm period
    inARow = v > normal * 1.15 ? inARow + 1 : 0;
    if (inARow === 1) console.log(`hour ${hour}: ${v}, watch it`);
    if (inARow === 3) console.log(`hour ${hour}: ${v}, ALARM (normal ${normal})`);
});
// hour 3: 2900, watch it
// hour 6: 2600, watch it
// hour 8: 2700, ALARM (normal 2120)
// Trade-off: three hours of delay. Mark releases in the chart, then you see immediately which one it was.
```

> **Interactive animation:** `q-alarm`

3. Your LCP goal is 2.5 s. Divide it among the teams

```text
Teams: platform (server, CDN), design system (CSS, fonts), product (image), marketing (tags)
```

#### 1. Split It Along the LCP Parts **Everybody owns a part**

A common goal without parts belongs to nobody. Use the four LCP parts, give each team its own number and keep a reserve.

```javascript
// Approach: parts with an owner, the sum must be below the goal.
const goal = 2500;
const share = {
    "platform: TTFB": 800, "product: image starts late": 100, "product: image download": 700,
    "design system: blocking CSS and fonts": 300, "marketing: scripts before the content": 0,
};
const used = Object.values(share).reduce((a, b) => a + b);
console.log("planned:", used, "ms, reserve:", goal - used, "ms");  // planned: 1900 ms, reserve: 600 ms
const today = { ...share, "platform: TTFB": 950, "marketing: scripts before the content": 600 };
for (const [part, ms] of Object.entries(today)) if (ms > share[part]) console.log(`${part}: ${ms - share[part]} ms over`);
// platform: TTFB: 150 ms over
// marketing: scripts before the content: 600 ms over
```

<a id="47-experiments"></a>

## 47. Experiments & the Business Case

### Theory

- **Correlation** `Fast visits buy more` <!-- ok -->
- **Proof** `A/B test` <!-- great -->
- **Clever Trick** `Slow down on purpose` <!-- good -->
- **Language** `Money and people` <!-- great -->

Sooner or later somebody asks: "What does it bring us?" There are weak and strong answers.

1. **Weak: other companies' numbers.** "Company X earned 8% more." Different customers, different site.
2. **Medium: correlation in your own data.** Fast visits convert better. But people with fast devices often also have more money.
3. **Strong: an experiment.** Divide visitors by chance into two groups. Only the speed is different. Then the difference in behaviour comes from the speed.

#### The Slowdown Experiment

You want to know what 200 ms are worth *before* you spend months on them? Slow down the page for a small group on purpose, by 200 ms. If they buy 1% less, then becoming 200 ms faster will probably bring something similar. This costs a little for a short time, and it saves projects that are not worth it.

```text
Example 1: From the test to the decision

  group         visits     orders    rate
  normal        200 000    4 800     2.40%
  +200 ms       200 000    4 610     2.31%      -> 0.09 points for 200 ms
  a year:       24 million visits x 0.095 points = 22 800 orders
```

> **Analogy** 🎬
>
> **Picture it — a medicine**
>
> "Whoever takes vitamins is healthier" can also mean that healthy people like to buy vitamins. Only when chance decides who gets the pill do you learn what the pill does.

> **Interactive animation:** `wp-experiment`

#### When to Use It & How to Approach Problems with It

1. **Choose one metric for the decision** before you start, for example orders per visit.
2. **Calculate how many visits you need.** Small effects need very many.
3. **Run it for whole weeks,** because weekends are different.
4. **Check the technique:** does the test tool itself make the page slower? Decide the group on the server.
5. **Tell the result as a story:** "Every tenth visitor from a phone had to wait more than 5 seconds. Now it is every thirtieth."

```javascript
// How many visits per group do you need? (80% chance to see the effect, 5% error, usual formula)
function visitsPerGroup(rate, change) {
    const p1 = rate, p2 = rate * (1 + change);
    const variance = p1 * (1 - p1) + p2 * (1 - p2);
    return Math.ceil(((1.96 + 0.84) ** 2 * variance) / (p2 - p1) ** 2);
}
for (const change of [0.1, 0.05, 0.01]) {
    console.log(`2.4% rate, ${change * 100}% change: ${visitsPerGroup(0.024, change).toLocaleString("en-US")} visits`);
}
// 2.4% rate, 10% change: 66,868 visits
// 2.4% rate, 5% change: 261,274 visits
// 2.4% rate, 1% change: 6,407,625 visits
```

- **Strength — Ends endless discussions.** After a test nobody argues about opinions.
- **Weakness — Small sites do not have enough visitors.** Then use early signals: bounce rate, pages per visit, completed searches.

> **Warning**
>
> Do not stop the test as soon as the numbers look good. If you look every day and stop at the first success, you will find "effects" that do not exist.

### Questions

1. "Fast visits buy twice as often. So let us become faster." What is wrong?

```text
            fast visits: buy rate     slow visits: buy rate     share of fast visits
desktop            3.0%                      3.0%                     80%
phone              1.0%                      1.0%                     20%
```

#### 1. Look at Each Group on Its Own **The effect disappears**

In this example speed has no effect at all. Fast visits are simply more often desktop visits, and those buy more. The device influences both. This is called a **confounder**.

```javascript
// Approach: first everything together, then per device.
const visits = [
    { device: "desktop", fast: true, n: 8000, rate: 0.03 }, { device: "desktop", fast: false, n: 2000, rate: 0.03 },
    { device: "phone", fast: true, n: 2000, rate: 0.01 }, { device: "phone", fast: false, n: 8000, rate: 0.01 },
];
const rate = (list) => ((list.reduce((s, v) => s + v.n * v.rate, 0) / list.reduce((s, v) => s + v.n, 0)) * 100).toFixed(1) + "%";
console.log("all: fast", rate(visits.filter((v) => v.fast)), "slow", rate(visits.filter((v) => !v.fast)));
// all: fast 2.6% slow 1.4%
for (const d of ["desktop", "phone"]) {
    const of = (fast) => rate(visits.filter((v) => v.device === d && v.fast === fast));
    console.log(`${d}: fast ${of(true)} slow ${of(false)}`);
}
// desktop: fast 3.0% slow 3.0%
// phone: fast 1.0% slow 1.0%
// In real data there usually is an effect left. Only an experiment shows how large it is.
```

> **Interactive animation:** `q-confounder`

2. Is the difference in the test real?

```text
normal: 200 000 visits, 4 800 orders      slowed down: 200 000 visits, 4 610 orders
```

#### 1. Compare the Difference with the Expected Noise **z = difference / standard error**

Ask: how much do two *equal* groups differ just by chance? Divide the measured difference by this value. Above 1.96 chance is unlikely (less than 5%).

```javascript
// Approach: z-test for two proportions.
function zTest(n1, orders1, n2, orders2) {
    const p1 = orders1 / n1, p2 = orders2 / n2, p = (orders1 + orders2) / (n1 + n2);
    const standardError = Math.sqrt(p * (1 - p) * (1 / n1 + 1 / n2));
    return { difference: ((p1 - p2) * 100).toFixed(3) + " points", z: +((p1 - p2) / standardError).toFixed(2) };
}
console.log("200 000 visits:", zTest(200000, 4800, 200000, 4610));
// 200 000 visits: { difference: '0.095 points', z: 1.98 }
console.log(" 20 000 visits:", zTest(20000, 480, 20000, 461));
//  20 000 visits: { difference: '0.095 points', z: 0.63 }
// The first one is just convincing, the second one is not, although the rates are the same.
```

> **Interactive animation:** `q-z-test`

3. Which of three projects do you do first?

```text
A) images from an image service   gain 300 ms, 2 weeks     B) new framework   gain 500 ms, 30 weeks
C) remove the old heatmap         gain 120 ms, 2 days      100 ms are worth 20 000 euros per year (your own test)
```

#### 1. Benefit per Week **Small and quick comes first**

Divide the yearly value by the effort. The largest gain often has the worst ratio, and it also carries the largest risk.

```javascript
// Approach: value per week of work.
const perMs = 20000 / 100;
const projects = { A: { ms: 300, weeks: 2 }, B: { ms: 500, weeks: 30 }, C: { ms: 120, weeks: 0.4 } };
Object.entries(projects)
    .map(([id, { ms, weeks }]) => ({ id, value: ms * perMs, perWeek: Math.round((ms * perMs) / weeks) }))
    .sort((a, b) => b.perWeek - a.perWeek)
    .forEach((p) => console.log(`${p.id}: ${p.value.toLocaleString("en-US")} euros a year, ${p.perWeek.toLocaleString("en-US")} per week of work`));
// C: 24,000 euros a year, 60,000 per week of work
// A: 60,000 euros a year, 30,000 per week of work
// B: 100,000 euros a year, 3,333 per week of work
// Gains cannot simply be added: after C and A, project B may bring much less. Measure again in between.
```

<a id="48-case-study"></a>

## 48. Case Study: Rescuing a Slow Shop

### Theory

- **Start** `LCP 5.2 s, INP 480 ms, CLS 0.31` <!-- bad -->
- **Goal** `All three good` <!-- ok -->
- **Method** `Largest avoidable part first` <!-- great -->
- **Result** `1.9 s, 140 ms, 0.03` <!-- great -->

Everything from this course on one example. The shop "Northfoot" sells shoes. 70% of the visitors come with a phone. The numbers are invented but typical. Read each step first, and think about what you would do before you read on.

#### Step 1: Understand the Situation

1. **Which page?** The product page has most visits and the worst values.
2. **For whom?** Phones, p75: LCP 5.2 s, INP 480 ms, CLS 0.31.
3. **What does the business want?** More completed orders from phones.

```text
Example 1: The waterfall of the product page (phone, p75)

  0 ms      1000      2000      3000      4000      5000
  |--TTFB 1400---|
                 |-css-|
                 |---- vendor.js 900 ----|run|
                 |- tag manager in the head -|
                                             |-API 500-|
                                                       |--photo 1000 (JPEG, 1.1 MB)--|
                                                                                 LCP 5200
```

#### Step 2: Take the LCP Apart

1. **TTFB 1400:** the server builds each page anew, with 60 queries, one after the other.
2. **Load delay 2700:** the photo is known only after JavaScript and the API.
3. **Load duration 1000:** 1.1 MB for a screen of 390 px.
4. **Render delay 100.**

The largest avoidable part is the load delay. So that comes first, although "compress the image" would be the first idea of most people.

#### Step 3: The Plan

```javascript
// Every step: which part of the LCP does it change? (values in ms)
let lcp = { ttfb: 1400, loadDelay: 2700, loadDuration: 1000, renderDelay: 100 };
const steps = [
    ["img in the server HTML, high priority", { loadDelay: 300 }],
    ["tag manager async, vendor.js with defer", { loadDelay: 50 }],
    ["AVIF, 780 px instead of 3000", { loadDuration: 250 }],
    ["cache HTML at the CDN for 60 s, queries in parallel", { ttfb: 500 }],
];
const total = () => Object.values(lcp).reduce((a, b) => a + b);
console.log("start:", total());  // start: 5200
for (const [name, change] of steps) {
    lcp = { ...lcp, ...change };
    console.log(`${name}: ${total()}`);
}
// img in the server HTML, high priority: 2800
// tag manager async, vendor.js with defer: 2550
// AVIF, 780 px instead of 3000: 1800
// cache HTML at the CDN for 60 s, queries in parallel: 900
```

The lab says 900 ms. In the field it became 1.9 s, because real visitors have worse networks, empty caches and more scripts. A gap like this is normal.

#### Step 4: INP and CLS

1. **INP 480 ms:** the size selector rendered the whole page again, including 200 reviews. State moved down, reviews with `content-visibility: auto`: 190 ms. Then a pause before the statistics call: 140 ms.
2. **CLS 0.31:** the photo without a size (0.12), the late voucher banner (0.14), the font (0.05). With `width`/`height`, a reserved line for the banner and an adjusted fallback font, 0.03 was left.

#### Step 5: Keep It

1. **Budget:** 170 KB JavaScript, checked in every pull request.
2. **Alarm:** p75 per page type, three hours in a row.
3. **Rule:** new tags need an owner and an expiry date.

> **Interactive animation:** `wp-case-timeline`

#### When to Use It & How to Approach Problems with It

1. **Copy the order, not the measures:** situation, parts, largest avoidable part, one change, measure, protect.
2. **Write down each step with a number before and after.** This list is your best argument for the next project.
3. **Stop when all three are good** and the next step costs more than it brings.

- **Strength — Four changes did most of the work.** None of them needed a new framework.
- **Weakness — The first weeks were organisation.** Finding the owner of each script took longer than the code.

> **Interview**
>
> "Tell me about a performance project." Use this structure: situation, metric, analysis, decision, result, and what you would do differently.

### Questions

1. The team wanted to start with image compression. Compare the two orders

```text
Release every two weeks. After each release the visitors profit immediately.
```

#### 1. Add Up the Time That Visitors Save **Large effects early**

The end result is the same. But if the big step comes first, all visitors profit from it for longer. Compare the area under the curve, as with the Speed Index in [topic 1](#1-why-speed).

```javascript
// Approach: saved ms, added up over 4 periods of two weeks.
const gain = { image: 750, html: 2400, scripts: 250, server: 900 };
const saved = (order) => {
    let level = 0, sum = 0;
    for (const step of order) { level += gain[step]; sum += level; }
    return sum;
};
console.log("image first:    ", saved(["image", "scripts", "server", "html"]));  // image first:     7950
console.log("largest first:  ", saved(["html", "server", "image", "scripts"]));  // largest first:   14050
```

> **Interactive animation:** `q-order-matters`

2. After step 1 the LCP got *worse* for some visitors. Find out why

```text
Field data after "img in the HTML":  phones -1.9 s,  desktop -1.2 s,  visitors with an empty search result +0.4 s
```

#### 1. Look for the Group with Another LCP Element **A different element, a different story**

Always split the data after a release. For the empty search result there is no product photo. There the LCP element is a text, and a `preload` for the photo, which was added to the common template in the same release, now competes with the font that this text needs.

```javascript
// Approach: which element is the LCP for each group, and does the change help it?
const groups = {
    phones: { element: "photo", change: -1900 }, desktop: { element: "photo", change: -1200 },
    "empty search": { element: "headline (web font)", change: +400 },
};
for (const [name, { element, change }] of Object.entries(groups)) {
    console.log(`${name}: ${element}, ${change > 0 ? "worse -> remove the image preload on this template" : "better"}`);
}
// phones: photo, better
// desktop: photo, better
// empty search: headline (web font), worse -> remove the image preload on this template
// Lesson: a hint belongs to a page type and not into the layout of the whole site.
```

3. Three months later the LCP is back at 2.8 s. Nobody changed anything big. What do you check?

```text
JavaScript 168 -> 169 KB. HTML 38 -> 96 KB. CDN hit rate 91% -> 62%. Tags: 4 -> 7.
```

#### 1. Compare Then and Now, One Line per Part **The unguarded parts have moved**

Do not search in the code. Put the numbers of the good day next to today's and calculate what each difference costs. The bundle was guarded and has not changed. The things without a guard have moved.

```javascript
// Approach: estimate the cost of each change.
const ttfb = (hit) => hit * 120 + (1 - hit) * 1100;
const costs = {
    "JavaScript +1 KB": 5,
    "HTML +58 KB": Math.round(58 / 0.2),                       // slow 4G: 0.2 KB per ms
    "hit rate 91% -> 62%": Math.round(ttfb(0.62) - ttfb(0.91)),
    "3 more async tags": 90,
};
for (const [what, ms] of Object.entries(costs).sort((a, b) => b[1] - a[1])) console.log(`${what}: about ${ms} ms`);
// HTML +58 KB: about 290 ms
// hit rate 91% -> 62%: about 284 ms
// 3 more async tags: about 90 ms
// JavaScript +1 KB: about 5 ms
// Two reasons in this story: a large menu was copied into every HTML page, and a new parameter ?campaign= got into
// the cache key (topic 20). Neither HTML size nor hit rate had a budget.
```

> **Interactive animation:** `q-regression`

<a id="49-approach"></a>

## 49. How to Approach Different Kinds of Performance Problems

### Theory

This topic turns the course into a method. Almost every performance problem belongs to one of eight types. Each one has signs, a first question and a proven way.

#### The Workflow for Every Problem

1. **Describe it as an experience.** Who waits, for what, how long?
2. **Choose the metric** that fits this experience.
3. **Reproduce it** under the conditions of the people concerned.
4. **Split the time** into parts without gaps.
5. **Take the largest avoidable part** and ask why it exists.
6. **Change one thing,** measure again, and protect the result.

#### Type 1: Everything Starts Late

- **Signs:** high TTFB, white page, also for tiny pages.
- **First question:** distance or work?
- **Way:** `Server-Timing`, CDN, cache, queries in parallel, streaming ([topics 12](#12-cdn-ttfb), [20](#20-caching-depth), [24](#24-server-time)).

#### Type 2: HTML Is There, but Nothing Is Visible

- **Signs:** good TTFB, bad FCP.
- **First question:** what blocks the first paint?
- **Way:** `defer`, less CSS, HTML from the server ([topics 6](#6-critical-path), [40](#40-rendering-strategies)).

#### Type 3: The Main Content Comes Last

- **Signs:** good FCP, bad LCP.
- **First question:** when did the browser *learn* about the LCP element?
- **Way:** four parts, `<img>` in the HTML, priority, size ([topics 9](#9-images), [19](#19-resource-hints), [32](#32-lcp-depth)).

#### Type 4: It Does Not React

- **Signs:** bad INP or TBT.
- **First question:** which of the three parts is long?
- **Way:** cut tasks, paint first, smaller DOM, worker ([topics 13](#13-main-thread), [28](#28-scheduling), [33](#33-inp-depth)).

#### Type 5: It Jumps

- **Signs:** bad CLS, wrong clicks.
- **First question:** what appeared *above* the thing that moved?
- **Way:** reserve space, fallback fonts ([topics 14](#14-layout-stability), [34](#34-cls-depth)).

#### Type 6: It Stutters

- **Signs:** choppy scrolling and animation.
- **First question:** which step of the pipeline runs in every frame?
- **Way:** `transform`, no forced layout, virtual lists ([topics 15](#15-smooth-motion), [26](#26-layout-thrashing), [27](#27-containment)).

#### Type 7: It Gets Slower over Time

- **Signs:** fast after a reload, slow after an hour. Or: fast in January, slow in June.
- **First question:** what grows?
- **Way:** heap snapshots for hours ([topic 30](#30-memory)), budgets for months ([topic 46](#46-budgets-ci)).

#### Type 8: Only Some People Suffer

- **Signs:** good median, bad p75 or p95.
- **First question:** what do these visitors have in common?
- **Way:** split the field data, then copy their conditions ([topics 35](#35-rum), [36](#36-statistics), [45](#45-slow-devices)).

> **Interactive animation:** `wp-problem-types`

```javascript
// The types as a decision: four measured values in, the type out.
function classify({ ttfb, fcp, lcp, inp, cls }) {
    if (ttfb > 800) return "1: starts late -> distance or work?";
    if (fcp - ttfb > 1000) return "2: nothing visible -> what blocks the first paint?";
    if (lcp > 2500) return "3: main content last -> when was it discovered?";
    if (inp > 200) return "4: does not react -> which of the three parts?";
    if (cls > 0.1) return "5: jumps -> what appeared above it?";
    return "vitals are good -> ask the visitors, look at p95";
}
console.log(classify({ ttfb: 1900, fcp: 2400, lcp: 3600, inp: 90, cls: 0 }));
// 1: starts late -> distance or work?
console.log(classify({ ttfb: 300, fcp: 2600, lcp: 2900, inp: 90, cls: 0 }));
// 2: nothing visible -> what blocks the first paint?
console.log(classify({ ttfb: 300, fcp: 900, lcp: 3900, inp: 90, cls: 0 }));
// 3: main content last -> when was it discovered?
console.log(classify({ ttfb: 300, fcp: 900, lcp: 1800, inp: 420, cls: 0.02 }));
// 4: does not react -> which of the three parts?
```

> **Tip**
>
> In an interview, say the type aloud and then the first question. "FCP is fine and LCP is bad, so I would check when the browser learned about the image." It shows a method, not a list of tricks.

### Questions

1. "Our dashboard is slow." Go through the workflow

```text
Internal tool, 40 people, open all day. TTFB 200 ms, LCP 1.4 s, INP 90 ms after a reload and 600 ms after 3 hours.
```

#### 1. The Time Dimension Gives It Away **Type 7: what grows?**

Most values are good, so the usual list does not help. The only strange thing is "after 3 hours". Do not optimise the loading. Look for something that grows: memory, listeners, rows, a store.

```javascript
// Approach: measure several quantities twice and compare the growth.
const after = { reload: { heapMb: 60, domNodes: 2100, listeners: 340 }, threeHours: { heapMb: 410, domNodes: 2150, listeners: 9340 } };
for (const key of Object.keys(after.reload)) {
    const factor = after.threeHours[key] / after.reload[key];
    console.log(`${key}: x${factor.toFixed(1)}${factor > 2 ? "  <- grows" : ""}`);
}
// heapMb: x6.8  <- grows
// domNodes: x1.0
// listeners: x27.5  <- grows
// Listeners without DOM nodes: they hang on window or on a store. Live updates register again and again (topic 30).
```

> **Interactive animation:** `q-dashboard`

2. Design: a news page for 50 million readers per day. What do you decide first?

```text
Articles are the same for everybody. Peaks when something happens. Advertising pays for it. Many old phones.
```

#### 1. From the Constraints to the Architecture **One sentence per decision**

Go through the facts and derive one decision from each. Say the price of each decision too. This is what a good design discussion looks like.

```javascript
// Approach: fact -> decision -> price.
const design = [
    ["same for everybody", "static HTML at the CDN, s-maxage=30 + stale-while-revalidate", "up to 30 s old"],
    ["peaks", "request collapsing and stale-if-error, origin sees one request per article", "old copy during a failure"],
    ["old phones", "no framework for articles, islands for comments", "two ways of building"],
    ["advertising", "reserved slots, loaded after the text, at most 3 providers", "less income per page, more pages per visit"],
    ["breaking news", "purge by tag when an article changes", "the editorial system must send the signal"],
];
for (const [fact, decision, price] of design) console.log(`${fact} -> ${decision} (price: ${price})`);
// same for everybody -> static HTML at the CDN, s-maxage=30 + stale-while-revalidate (price: up to 30 s old)
// peaks -> request collapsing and stale-if-error, origin sees one request per article (price: old copy during a failure)
// old phones -> no framework for articles, islands for comments (price: two ways of building)
// advertising -> reserved slots, loaded after the text, at most 3 providers (price: less income per page, more pages per visit)
// breaking news -> purge by tag when an article changes (price: the editorial system must send the signal)
```

> **Interactive animation:** `q-news-design`

<a id="50-mental-models"></a>

## 50. Mental Models & Visualisation Guide

### Theory

Experts do not know more tricks by heart. They have better pictures in their heads. These are the nine pictures of this course: when to draw them, and which sentence must stay true in each. That sentence is called the **invariant**.

#### Picture 1: The Staircase

**For:** loading, waterfalls. **Draw:** one bar per file, arrows from the finder to the found. **Invariant:** nothing can start before somebody has named it.

```text
  html ==
       css ==
            font ===        3 steps. Which one can be named earlier?
```

#### Picture 2: The Line of Four Parts

**For:** LCP, INP, TTFB. **Draw:** one line without gaps, cut into parts. **Invariant:** the parts add up to the total.

```text
  |-- TTFB --|---- load delay ----|- load -|- render delay -|  = LCP
```

#### Picture 3: The Single Lane

**For:** main thread, INP. **Draw:** tasks as blocks on one line, clicks as arrows from above. **Invariant:** only one block at a time, and nobody can interrupt it.

```text
  [ parse ][ ####### long task ####### ][click][paint]
                 ^ the tap waits from here to there
```

#### Picture 4: The Assembly Line

**For:** rendering, animation. **Draw:** style, layout, paint, composite. Mark where the change enters. **Invariant:** everything to the right of the entry has to run again.

#### Picture 5: The Chain of Warehouses

**For:** caches. **Draw:** browser, edge, shield, server, database, with key and lifetime at each. **Invariant:** the visitor waits only as far as the first copy.

```text
  browser --> edge --> shield --> server --> database
    0 ms      20 ms     60 ms     200 ms      ...
```

#### Picture 6: The Shared Pipe

**For:** priorities, preload, HTTP/2. **Draw:** a pipe with a fixed width and the files in their order. **Invariant:** whatever goes first pushes something else back.

#### Picture 7: The Strings and the Balloons

**For:** memory. **Draw:** objects and who holds them, starting at `window`. **Invariant:** what can be reached stays.

#### Picture 8: The Long Tail

**For:** statistics. **Draw:** a histogram with p50, p75 and p95. **Invariant:** there are people behind every point on the right.

#### Picture 9: The Two Clocks

**For:** SSR, hydration, optimistic updates. **Draw:** one line for "visible", one for "usable". **Invariant:** the distance between them is the time in which the page lies.

```text
  visible  |....x=============
  usable   |...........x======
                ^^^^^^^ dead buttons
```

> **Interactive animation:** `wp-pictures`

#### When the Picture Changes

A small change in the conditions can make a picture useless. Notice when this happens.

1. **"The second visit is slow too"** → away from the staircase, to the warehouses.
2. **"But the image is tiny"** → away from the file size, to the four parts.
3. **"Only after an hour"** → away from the single lane, to the balloons.
4. **"Only for 10%"** → away from the waterfall, to the long tail.

```javascript
// Which picture for which word? A small exercise.
const pictures = [
    [/after an hour|crash|memory/, "balloons: who still holds it?"],
    [/stutter|animation|scroll/, "assembly line: where does the change enter?"],
    [/tap|click|typing/, "single lane: what is in front of me?"],
    [/some users|only in|p95/, "long tail: what do they have in common?"],
    [/after the release|old version/, "warehouses: which copy is this?"],
];
const draw = (text) => pictures.find(([signs]) => signs.test(text))?.[1] ?? "staircase: who named the file?";
for (const text of ["the click on Filter is slow", "only in Brazil", "the hero image is late", "old version after the release"]) {
    console.log(`"${text}" -> ${draw(text)}`);
}
// "the click on Filter is slow" -> single lane: what is in front of me?
// "only in Brazil" -> long tail: what do they have in common?
// "the hero image is late" -> staircase: who named the file?
// "old version after the release" -> warehouses: which copy is this?
```

> **Key idea**
>
> Draw before you change anything. Two minutes with a pencil show more than an hour of trying things out.

### Questions

1. Draw the single lane for this click and calculate the INP

```text
t=0 task A (120 ms) starts, t=30 click, handler 40 ms, a promise in the handler: 60 ms, layout and paint 25 ms
```

#### 1. Blocks on One Line **The microtask belongs to the handler**

Put the blocks one after the other. The trap is the promise: its code runs as a microtask directly after the handler, before the paint. So it counts in full.

```javascript
// Approach: blocks in order, the click waits for everything before the paint.
const click = 30;
const blocks = [["task A", 120], ["handler", 40], ["microtask", 60], ["layout + paint", 25]];
let t = 0;
for (const [name, ms] of blocks) { console.log(`${String(t).padStart(3)} - ${t + ms}  ${name}`); t += ms; }
//   0 - 120  task A
// 120 - 160  handler
// 160 - 220  microtask
// 220 - 245  layout + paint
console.log("INP:", t - click, "ms");  // INP: 215 ms
console.log("with a real pause before the 60 ms:", 120 + 40 + 25 - click, "ms");
// with a real pause before the 60 ms: 155 ms
```

> **Interactive animation:** `q-single-lane`

2. The condition changes: the article page now needs a login. Which pictures are affected?

```text
Until now: static at the CDN, TTFB 40 ms, LCP 1.2 s.
```

#### 1. Go Through the Warehouses **The copy near the visitor is gone**

With personal pages the shared copy at the edge disappears, and the TTFB grows to the distance plus the work. Then ask how much of the page is really personal. Mostly it is only the permission, not the text.

```javascript
// Approach: three designs, each with its TTFB.
const edge = 40, distance = 180, work = 200, checkAtEdge = 5;
const designs = {
    "everything from the origin": distance + work,
    "edge checks the login token, article stays cached": edge + checkAtEdge,
    "static frame, article loaded by JavaScript": edge, // but the LCP then waits for JS and API
};
for (const [name, ttfb] of Object.entries(designs)) console.log(`${name}: TTFB ${ttfb} ms`);
// everything from the origin: TTFB 380 ms
// edge checks the login token, article stays cached: TTFB 45 ms
// static frame, article loaded by JavaScript: TTFB 40 ms
// The second one keeps both: the copy stays near, and only the permission is checked per visitor.
// The third one looks best in the TTFB and is the worst for the LCP. One number is never enough.
```

<a id="51-tips"></a>

## 51. Tips, Heuristics & Common Pitfalls

### Theory

A collection for your daily work: rules of thumb, quick checks, and the mistakes that nearly everybody makes once.

#### Rules of Thumb

1. **A round trip costs more than a few kilobytes.** Remove steps before you compress.
2. **First less, then later, then faster.** Leave it out, delay it, and only then optimise it.
3. **50 ms per task, 200 ms per click, 2.5 s for the main content.**
4. **Phones are at least four times slower** than your computer.
5. **Every hint has a price.** At most two or three `preload`, one `fetchpriority="high"`.
6. **HTML is the best place for everything that is important immediately.**
7. **If CSS can do it, do not use JavaScript.**
8. **A copy near the visitor beats a fast server far away.**

#### Quick Checks (Under a Minute Each)

1. **Is compression on?** `curl -sI -H "Accept-Encoding: br" URL | grep -i encoding`
2. **Does the CDN answer?** Look for `age` or `x-cache` in the headers.
3. **Is the LCP image in the HTML?** *View source*, search for its file name.
4. **Is it lazy by mistake?** Search for `loading="lazy"` in the first `<img>`.
5. **What blocks the first paint?** Lighthouse, "Render blocking requests".
6. **How much JavaScript is unused?** DevTools, "Coverage".
7. **Does the page come back from the bfcache?** DevTools, Application, "Back/forward cache".
8. **Does it work without the third-party scripts?** Block their domains.

> **Interactive animation:** `wp-less-later-faster`

#### Measuring Mistakes

1. **Testing with a full cache,** on a fast computer, on office Wi-Fi.
2. **One run before, one run after,** and then celebrating the noise.
3. **Averages instead of percentiles,** or averaging percentiles.
4. **Development build** instead of production build.
5. **Browser extensions** in the measurement.
6. **Only the start page,** although most visitors arrive somewhere else.
7. **The score as the goal.** Visitors do not see scores.

#### Implementation Mistakes

1. **`loading="lazy"` on everything,** also on the LCP image.
2. **`preload` for ten files,** or without `crossorigin` for fonts.
3. **A `max-age` of one year for a file without a hash** in its name.
4. **`Vary: User-Agent`** or tracking parameters in the cache key.
5. **Reading and writing the layout alternately** in a loop.
6. **`await` in a loop** as an imagined pause, or for independent requests.
7. **`will-change` everywhere.**
8. **An anti-flicker script that hides the whole page** until the A/B test is there.
9. **Barrel files and "just one more library".**
10. **An `unload` handler,** and with it no bfcache.

```javascript
// Some of these mistakes can be found automatically. A tiny linter for HTML:
function lint(html) {
    const found = [];
    const firstImg = html.match(/<img[^>]*>/)?.[0] ?? "";
    if (/loading="lazy"/.test(firstImg)) found.push("first image is lazy");
    for (const [tag] of html.matchAll(/<img[^>]*>/g)) {
        if (!/width=/.test(tag) || !/height=/.test(tag)) found.push(`no size: ${tag.match(/src="([^"]*)/)?.[1]}`);
    }
    const head = html.split("</head>")[0];
    for (const [tag, src] of head.matchAll(/<script[^>]*src="([^"]*)"[^>]*>/g)) {
        if (!/defer|async|type="module"/.test(tag)) found.push(`blocks the parser: ${src}`);
    }
    for (const [tag] of head.matchAll(/<link[^>]*as="font"[^>]*>/g)) {
        if (!/crossorigin/.test(tag)) found.push("font preload without crossorigin");
    }
    return found;
}
console.log(lint(`<head><script src="/tags.js"></script><script defer src="/app.js"></script>
<link rel="preload" as="font" href="/f.woff2"></head>
<img src="/hero.avif" loading="lazy" width="800" height="400"><img src="/logo.png">`).join("\n"));
// first image is lazy
// no size: /logo.png
// blocks the parser: /tags.js
// font preload without crossorigin
```

#### Edge Cases for Every Change

1. **First visit** and tenth visit.
2. **Back button** and a page from the bfcache.
3. **Prerendered** page that nobody opens.
4. **Offline** in the middle of it, and a request that hangs.
5. **An empty list** and one with 10 000 entries.
6. **Logged in** and logged out.
7. **A tab that stays open** all day.
8. **An error in a foreign script.**

> **Warning**
>
> Do not optimise what nobody notices. If all three vitals are good at p75 and nobody complains, a new feature is probably worth more than another 50 ms.

> **Tip**
>
> Write a short performance diary: date, change, number before, number after. After half a year it is the most valuable document in the team.

<a id="52-cheat-sheet"></a>

## 52. Cheat Sheet, Templates & Where to Go Next

### Theory

The whole course for looking things up. Read it before an interview or keep it open next to your work.

#### Numbers to Remember

1. **LCP** good up to 2.5 s, poor above 4 s. **INP** 200 and 500 ms. **CLS** 0.1 and 0.25. Always p75.
2. **TTFB** good up to 0.8 s, **FCP** up to 1.8 s, **TBT** up to 200 ms (lab).
3. **Long task** 50 ms, **frame** 16.7 ms at 60 Hz, 8.3 ms at 120 Hz.
4. **First answer on a new connection** about 14 KB. New HTTPS connection: 2 round trips, QUIC: 1.
5. **Lighthouse weights:** TBT 30, LCP 25, CLS 25, FCP 10, Speed Index 10.
6. **Shift after input** is free for 500 ms. **CLS window:** gap 1 s, at most 5 s.

#### The Head of a Fast Page

```html
<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Red running shoe</title>
    <link rel="preload" href="/fonts/brand.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="/app.4f1c9a.css">
    <script type="module" src="/app.77b0de.js"></script>
    <script async src="/stats.js"></script>
    <script type="speculationrules">
    { "prefetch": [{ "where": { "href_matches": "/*" }, "eagerness": "moderate" }] }
    </script>
</head>
<body>
    <img src="/shoe-800.avif" srcset="/shoe-400.avif 400w, /shoe-800.avif 800w" sizes="(min-width: 900px) 50vw, 100vw"
         width="800" height="600" fetchpriority="high" alt="Red running shoe">
</body>
</html>
```

#### Cache-Control Recipes

1. **File with a hash:** `public, max-age=31536000, immutable`
2. **HTML, same for everybody:** `public, max-age=0, s-maxage=60, stale-while-revalidate=600`
3. **HTML, personal:** `private, no-cache`
4. **Secret:** `no-store`

#### Which Loading Attribute?

1. **Own script:** `defer` or `type="module"`. **Independent script:** `async`.
2. **Main image:** `fetchpriority="high"`. **All others:** `loading="lazy"`, `width`, `height`.
3. **Needed on this page, found late:** `preload`. **Other domain:** `preconnect`. **Next page:** `prefetch` or speculation rules.

#### Templates

```javascript
// 1. Cut long work into pieces
const pause = () => globalThis.scheduler?.yield?.() ?? new Promise((resolve) => setTimeout(resolve, 0));
async function inPieces(items, work, budget = 50) {
    let start = performance.now();
    for (const item of items) {
        work(item);
        if (performance.now() - start > budget) { await pause(); start = performance.now(); }
    }
}

// 2. Paint first, then the rest
button.addEventListener("click", async () => {
    showPressed();
    await pause();
    expensiveWork();
});

// 3. Read first, then write
const heights = cards.map((c) => c.offsetHeight);
cards.forEach((c, i) => (c.style.height = `${heights[i]}px`));

// 4. Load a heavy part on demand
const editor = () => import("./editor.js"); // the module system remembers it, so it loads only once
button.addEventListener("pointerenter", editor, { once: true });
button.addEventListener("click", async () => (await editor()).open());

// 5. Measure your own visitors
import { onLCP, onINP, onCLS } from "web-vitals/attribution";
for (const observe of [onLCP, onINP, onCLS]) observe((m) => queue.set(m.name, m));
addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") navigator.sendBeacon("/rum", JSON.stringify([...queue.values()]));
});
```

```css
/* 6. Stable and cheap by default */
img, video { max-width: 100%; height: auto; }
.below-the-fold { content-visibility: auto; contain-intrinsic-size: auto 500px; }
.menu { transform: translateX(-100%); transition: transform 0.2s; }
```

#### When You See X, Use Y

1. **Stairs in the waterfall** → name the file earlier. Watch out for too many preloads.
2. **Long wait before the first byte** → CDN, cache, parallel queries. Watch out for personal data.
3. **Image late, but small** → it was found late. Watch out for `lazy`.
4. **Click without an answer** → paint first, cut the work. Watch out for microtasks.
5. **Purple in the profile** → separate reading and writing. Watch out for reads hidden in libraries.
6. **Thousands of rows** → virtual list or `content-visibility`. Watch out for Ctrl+F.
7. **Slower every hour** → heap snapshots. Watch out for listeners on `window`.
8. **Good lab, bad field** → split by device and country. Watch out for cookie banners.
9. **Bad hit rate** → look at the cache key. Watch out for parameters that really matter.

#### Checklist Before a Release

1. Field values and lab values are written down, before and after.
2. The LCP image stands in the HTML, with a size and a high priority.
3. Everything below the first screen is `lazy` and has a size.
4. No script without `defer`, `async` or `type="module"` in the head.
5. Text is compressed, files with a hash live for a year, HTML is checked.
6. JavaScript is within the budget.
7. The most important click takes less than 200 ms with a CPU slowdown of 4x.
8. Nothing jumps while you scroll slowly to the end of the page.
9. The back button works from the bfcache.
10. Every foreign script has an owner.

#### Easily Confused Terms

1. **Latency and bandwidth:** how long until something arrives, and how much per second.
2. **TBT and INP:** blocked time in the lab, and real reactions in the field.
3. **FCP and LCP:** the first content, and the largest.
4. **`no-cache` and `no-store`:** ask before using, and never keep.
5. **`max-age` and `s-maxage`:** for browsers, and for shared caches.
6. **`async` and `defer`:** as soon as it arrives, and at the end in order.
7. **`preload` and `prefetch`:** this page, and the next one.
8. **Minify and compress:** change the code, and pack it for the journey.
9. **Task and microtask:** a pause is possible between them, and it is not.
10. **Layout and paint:** where it is, and what it looks like.
11. **Self time and total time:** the function alone, and with everything that it calls.
12. **SSR and hydration:** HTML on the server, and connecting it in the browser.
13. **Lab and field:** why, and what for whom.

> **Interactive animation:** `wp-final-map`

#### Where to Go Next

1. [All Web Performance courses](web-performance-courses.html): the catalog of this topic.
2. [Networking](../networking/networking-courses.html): DNS, TCP, TLS and HTTP from the ground up.
3. [HTML & CSS](../html-css/html-css-courses.html): layout, containment and responsive images.
4. [React Stack](../react-stack/react-stack-courses.html): rendering, Server Components and caching in Next.js.
5. [High-Level Design](../hld/hld-courses.html): CDNs, caches and load at the scale of large systems.
6. [web.dev: Web Vitals](https://web.dev/articles/vitals): the official guide to the Core Web Vitals.
7. [Chrome DevTools: Performance](https://developer.chrome.com/docs/devtools/performance): the reference for the profiler.
8. [MDN: Web performance](https://developer.mozilla.org/en-US/docs/Web/Performance): explanations independent of a browser maker.
9. [Web Almanac: Performance](https://almanac.httparchive.org/en/2025/performance): how the web is really built, new every year.

> **Tip**
>
> Choose one site that you like and make it your exercise: measure it, draw its waterfall, find the largest avoidable part, and write down what you would change. Do this once a month with another site.

> **Key idea**
>
> Browsers and tools change every year. The ideas stay: fewer steps, less work, close to the visitor, important things first, and always measure with real people.
