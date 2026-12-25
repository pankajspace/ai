<!--
Source: mern-stack-course.html
Title: MERN Stack Course | TechToday
Description: A complete MERN course built around one online bookshop: Basic covers Node.js, async JavaScript, REST, Express 5, middleware, validation, MongoDB, Mongoose, data modelling, React with an API, login and deployment; Advanced covers the event loop, streams, workers, aggregation, indexes and explain, transactions, replication, sharding, JWT and refresh rotation, OAuth and passkeys, API security, uploads, TanStack Query, SSE and Socket.IO, Redis, queues, testing, observability, Docker, CI/CD, scaling and a checkout case study, plus playbooks and a cheat sheet, with interactive animations and runnable JavaScript code.
Theme-color: #0b0d10
Stylesheets: mern-stack-study.css, ../../site-header.css
Scripts: mern-stack-viz.js, mern-stack-study.js
Back-href: mern-stack-courses.html
Back-label: MERN Stack Courses
Footer: MERN Stack Course
-->

Navigation: [TechToday](../../index.html) · [← MERN Stack Courses](mern-stack-courses.html)

<a id="mern-stack-course"></a>

# MERN Stack

MERN is four tools that together make a complete web app: MongoDB stores the data, Express and Node.js answer requests, and React draws the page. The whole course builds one app, an online bookshop. Start with **Basic** (18 topics) to build and deploy a full app with login, then continue to **Advanced** (38 topics) for how Node and MongoDB work inside, production-ready APIs, security, real time, caching, queues, testing and operations, a checkout case study and a problem-solving toolkit. The examples use Node.js 26, Express 5, MongoDB 8, Mongoose 9 and React 19, and their output comes from real runs. Expand any topic, solution or animation to explore it step by step.

<a id="table-of-contents"></a>

## Table of Contents

**Basic**

1. [What MERN Is & How a Request Travels](#1-what-mern-is)
2. [Project Setup: Client, Server & Database](#2-setup)
3. [Node.js Essentials: Modules, npm & Environment](#3-node-essentials)
4. [Async JavaScript on the Server](#4-async)
5. [HTTP & REST](#5-http-rest)
6. [Express: Routes, Parameters & Responses](#6-express-routes)
7. [Middleware](#7-middleware)
8. [Validation & Error Handling](#8-validation-errors)
9. [Documents, Collections & CRUD](#9-documents-crud)
10. [Query & Update Operators](#10-operators)
11. [Mongoose: Schemas & Models](#11-mongoose)
12. [Modelling Relationships: Embed or Reference](#12-embed-reference)
13. [React Essentials for MERN](#13-react-essentials)
14. [Connecting React to the API: fetch, Proxy & CORS](#14-calling-api)
15. [A Complete CRUD Feature, End to End](#15-crud-feature)
16. [Login Basics: Password Hashes & Session Cookies](#16-login)
17. [Your First Deployment](#17-deploy)
18. [Basic Recap](#18-basic-recap)

**Advanced**

19. [The Event Loop in Depth](#19-event-loop)
20. [Streams & Backpressure](#20-streams)
21. [CPU Work: Worker Threads & Cluster](#21-workers)
22. [Memory, Leaks & Profiling](#22-memory)
23. [The Aggregation Pipeline](#23-aggregation)
24. [$lookup, Facets & Window Functions](#24-lookup)
25. [Indexes & the ESR Rule](#25-indexes)
26. [Reading Query Plans with explain](#26-explain)
27. [Schema Patterns & Anti-Patterns](#27-schema-patterns)
28. [Atomic Updates & Transactions](#28-transactions)
29. [Replica Sets, Read & Write Concerns](#29-replication)
30. [Sharding: Splitting Data Across Servers](#30-sharding)
31. [Mongoose in Depth: Hooks, Populate & lean](#31-mongoose-depth)
32. [Search, Vector Search & Change Streams](#32-search-streams)
33. [Express 5 Internals: Routing & the next() Chain](#33-express-internals)
34. [Layered Architecture: Routes, Services & Data](#34-architecture)
35. [API Design: Pagination, Versioning & Idempotency](#35-api-design)
36. [Sessions, JWT & Refresh Token Rotation](#36-sessions-jwt)
37. [Authorization: Roles, Ownership & Policies](#37-authorization)
38. [OAuth, OpenID Connect & Passkeys](#38-oauth-passkeys)
39. [API Security: Injection, XSS, CSRF & Rate Limits](#39-security)
40. [File Uploads & Object Storage](#40-uploads)
41. [Client Cache & Optimistic Updates](#41-client-cache)
42. [Real Time: Polling, SSE & Socket.IO](#42-realtime)
43. [Caching with Redis](#43-redis)
44. [Background Jobs, Queues & Email](#44-jobs)
45. [Monorepo, Shared Schemas & Rendering Choices](#45-monorepo)
46. [Testing the Whole Stack](#46-testing)
47. [Logs, Metrics & Traces](#47-observability)
48. [Docker for a MERN App](#48-docker)
49. [CI/CD, Migrations & Graceful Shutdown](#49-cicd)
50. [Scaling: Pools, Replicas & Load](#50-scaling)
51. [Debugging Production Incidents](#51-debugging)
52. [Case Study: The Bookshop Checkout](#52-case-study)
53. [How to Approach Different Kinds of MERN Problems](#53-playbook)
54. [Mental Models & Visualisation Guide](#54-mental-models)
55. [Tips, Heuristics & Common Pitfalls](#55-tips)
56. [Cheat Sheet, Templates & Where to Go Next](#56-cheat-sheet)

---

<a id="basic"></a>

## Basic

The everyday toolkit: a Node server, an Express API, a MongoDB database and a React client that work together. After Basic you can build a complete web app with login and put it online.

<a id="unit-1"></a>

## Unit 1 — The Stack & Node.js

What each letter of MERN does, how a click travels through all of them, and the JavaScript you need on the server. Everything else hangs on this picture.

---

<a id="1-what-mern-is"></a>

## 1. What MERN Is & How a Request Travels

### Theory

- **M** `MongoDB stores the data` <!-- great -->
- **E** `Express answers requests` <!-- great -->
- **R** `React draws the screen` <!-- great -->
- **N** `Node.js runs the server` <!-- great -->

**MERN** is four tools that together make a complete web app. You write JavaScript in all of them. React runs in the browser and shows the page. Express runs on a server inside Node.js and answers the browser's requests. MongoDB keeps the data when the server is switched off.

1. **Three separate programs.** The browser, the server and the database are three programs, often on three computers. They share nothing. They can only send each other messages.
2. **The browser never talks to the database.** Every request goes through your Express server. That is where you check who is asking and what they may do.
3. **JSON is the common language.** The browser and the server exchange text in JSON format. MongoDB stores documents that look almost the same.
4. **The server is the only place you can trust.** Anyone can change the code in their own browser. Rules that matter must be checked on the server.
5. **The parts are replaceable.** You can swap React or MongoDB for something else and keep the rest. The idea of client, API and database stays.

#### The Path of One Click

```text
Example 1: A visitor clicks "Add review"

  Browser (React)      POST /api/books/dune/reviews  { "stars": 5 }
        |                        |
  Server (Express)     1. who are you?   2. is 5 a valid number of stars?
        |              3. save it
  Database (MongoDB)   insertOne({ book: "dune", stars: 5 })
        |
  Server               201 Created  { "stars": 5, "book": "dune" }
        |
  Browser              React adds the review to the page
```

#### The Project of This Course

All examples belong to one app: an **online bookshop**. It has books, reviews, customers, a cart and orders. It starts as a list of books in Basic. In Advanced it gets indexes, transactions, login, live updates and a checkout that survives failures ([topic 52](#52-case-study)).

> **Analogy** 🎬
>
> **Picture it — a restaurant**
>
> The menu and the table are React: what the guest sees. The waiter is Express: takes the order, checks it and brings the food. The storeroom is MongoDB. Guests never walk into the storeroom themselves. Node.js is the building in which the waiter works.

> **Interactive animation:** `mern-request-trip`

#### When to Use It & How to Approach Problems with It

1. **Forms, lists, accounts, dashboards?** MERN fits well. One language and one data format cover the whole app.
2. **A site that is mostly text?** Plain HTML or a static site generator is simpler.
3. **Heavy reports over strongly connected data?** A relational database such as PostgreSQL is often a better home for the data. Express and React stay the same.
4. **Something is broken?** Ask first *in which of the three programs*. The browser's Network tab shows what was sent and what came back, and that splits the problem in half.

```javascript
// The same book in all three places of the stack.
const inMongo = { _id: "dune", title: "Dune", price: 9.5, addedAt: new Date("2026-01-05") };
const overTheWire = JSON.stringify(inMongo);  // Express sends text
const inReact = JSON.parse(overTheWire);      // the browser turns it back into an object

console.log(overTheWire);
// {"_id":"dune","title":"Dune","price":9.5,"addedAt":"2026-01-05T00:00:00.000Z"}
console.log(inReact.title, typeof inReact.addedAt);  // Dune string
```

The date came back as a string. JSON has no date type, so this happens in every MERN app. Turn it back with `new Date(text)` where you need it.

- **Strength — One language.** You use JavaScript, and even the same validation code, on both sides.
- **Strength — One data shape.** An object in React, a JSON body and a MongoDB document look alike.
- **Strength — A large community.** Almost every problem has a known package and a known answer.
- **Weakness — Many decisions.** Express gives you very little structure. You choose folders, validation and login yourself.
- **Weakness — Three things to run.** Even a small app needs a client, a server and a database.

> **Key idea**
>
> Draw three boxes: browser, server, database. For every feature ask: what travels on each arrow, and who checks it?

> **Interview**
>
> "Is the M in MERN important?" The document model fits data that is read together. If the interviewer asks for heavy joins or strict relations, say openly that a relational database may fit better.

### Questions

1. Where does each rule belong: browser, server or database?

```text
A) The email field turns red while the user types
B) A customer may only see their own orders
C) No two accounts may have the same email address
D) The price in an order must be the real price
```

#### 1. Put Everything in the React Form **Easy to bypass**

The form is the first place that comes to mind. But a request can also be sent without your page. Anyone can open a terminal and call the API directly.

```javascript
// Approach: only the browser checks. Then someone skips the browser.
const reactForm = ({ price }) => (price === 9.5 ? "sent" : "blocked: wrong price");
const naiveServer = (order) => `order saved, total ${order.price}`;

console.log(reactForm({ price: 0.01 }));  // blocked: wrong price
console.log(naiveServer({ price: 0.01 }));  // called directly, for example with curl
// order saved, total 0.01
// Trade-off: friendly for honest users, no protection against anyone else.
```

#### 2. Ask Who Must Not Be Able to Break It **One home per rule**

For each rule ask: *what happens if someone skips this check?* If the answer is "only a worse experience", the browser is enough. If data could be stolen or wrong, the server must check. If two requests at the same moment could break the rule, only the database can guarantee it.

```javascript
// Approach: two questions give every rule its home.
function home({ harmful, race }) {
    if (race) return "database (unique index)";
    return harmful ? "server (check on every request)" : "browser (nice to have)";
}

console.log("A", home({ harmful: false, race: false }));  // A browser (nice to have)
console.log("B", home({ harmful: true, race: false }));  // B server (check on every request)
console.log("C", home({ harmful: true, race: true }));  // C database (unique index)
console.log("D", home({ harmful: true, race: false }));  // D server (check on every request)
// Trade-off: some checks exist twice, in the browser for comfort and on the server for safety.
```

> **Interactive animation:** `q-where-rule`

2. The book list stays empty. Which of the three programs is guilty?

```text
The page loads, the heading is there, but no books appear.
You have the browser's Network tab, the server log and mongosh.
```

#### 1. Cut the Path in Half **2 looks**

Start in the middle: look at the response of `/api/books` in the Network tab. It tells you on which side the mistake is. Then cut that side in half again.

```javascript
// Approach: one observation removes half of the suspects.
function suspect(response) {
    if (!response) return "browser: no request was sent (effect or URL)";
    if (response.status >= 500) return "server: read the log";
    if (response.status >= 400) return "request: wrong URL, not logged in or bad input";
    if (response.body.length === 0) return "database: run the same query in mongosh";
    return "browser: the data arrived, so check the rendering";
}

console.log(suspect(null));  // browser: no request was sent (effect or URL)
console.log(suspect({ status: 500 }));  // server: read the log
console.log(suspect({ status: 200, body: [] }));  // database: run the same query in mongosh
console.log(suspect({ status: 200, body: [{ title: "Dune" }] }));
// browser: the data arrived, so check the rendering
// Trade-off: none. This takes ten seconds and saves an hour of guessing.
```

> **Interactive animation:** `q-empty-list`

<a id="2-setup"></a>

## 2. Project Setup: Client, Server & Database

### Theory

- **Folders** `client/ + server/` <!-- great -->
- **Client** `Vite on port 5173` <!-- good -->
- **Server** `Express on port 3000` <!-- good -->
- **Database** `MongoDB on port 27017` <!-- good -->

A MERN project is **two small projects in one folder**: `client` is a React app, and `server` is a Node app. The database runs beside them. During development you start all three on your computer, and each one listens on its own port.

1. **Each side has its own `package.json`.** React does not belong on the server, and the MongoDB driver does not belong in the browser.
2. **MongoDB is a program, not a package.** `npm install mongodb` gives you only the driver, which is the code that talks to it. The database itself runs in Docker, as a local installation, or in the cloud (MongoDB Atlas).
3. **Use ES modules.** With `"type": "module"` in `package.json` you write `import` and `export` on the server, just like in React.
4. **`node --watch` restarts the server** when you save a file. You no longer need `nodemon`.
5. **Settings live in the environment.** The database address differs between your computer and production, so it goes into `.env` and never into the code.

```bash
mkdir bookshop && cd bookshop

# 1. the database, as a replica set with one member (needed for transactions later)
docker run -d --name mongo -p 27017:27017 mongo:8 --replSet rs0
docker exec mongo mongosh --quiet --eval 'rs.initiate({ _id: "rs0", members: [{ _id: 0, host: "127.0.0.1:27017" }] })'

# 2. the server
mkdir server && cd server && npm init -y && npm pkg set type=module
npm install express mongoose mongodb zod
cd ..

# 3. the client
npm create vite@latest client -- --template react
cd client && npm install
```

#### What the Folders Contain

```text
Example 1: The bookshop on the first day

  bookshop/
    client/                 React, runs in the browser
      src/main.jsx            start of the page
      src/App.jsx             first component
      vite.config.js          sends /api to the server (topic 14)
    server/                 Express, runs in Node
      src/server.js           starts everything
      src/app.js              routes and middleware
      src/models/Book.js      shape of the data
      .env                    MONGO_URL=...   (never commit this file)
    .gitignore              node_modules, dist, .env
```

```javascript
// server/src/server.js - connect first, then accept requests
import mongoose from "mongoose";
import { app } from "./app.js";

const { MONGO_URL, PORT = 3000 } = process.env;

await mongoose.connect(MONGO_URL);
app.listen(PORT, () => console.log(`API ready on http://localhost:${PORT}`));
```

```json
{
  "type": "module",
  "scripts": {
    "dev": "node --watch --env-file=.env src/server.js",
    "start": "node src/server.js"
  }
}
```

#### Running the Examples of This Course

Every example prints its result, and the comments show the real output. To run them yourself, put these two files into the `server` folder and start an example with `node run.js example.js`. The helper gives you an empty database and a way to call an Express app without a browser.

```javascript
// lab.js - small helpers for the examples of this course
import { MongoClient } from "mongodb";
import mongoose from "mongoose";

const MONGO = process.env.MONGO_URL ?? "mongodb://127.0.0.1:27017/?replicaSet=rs0";
const name = `lab_${process.pid}`;

// An empty database for one example, with the plain driver ...
export async function freshDb() {
    const client = await new MongoClient(MONGO).connect();
    await client.db(name).dropDatabase();
    return client.db(name);
}

// ... or with Mongoose.
export async function freshMongoose() {
    await mongoose.connect(MONGO, { dbName: name });
    await mongoose.connection.dropDatabase();
    return mongoose;
}

// Start an Express app on a free port.
export const listen = (app) => new Promise((resolve) => {
    const server = app.listen(0, () => resolve({ server, url: `http://127.0.0.1:${server.address().port}` }));
});

// Send one request: await call(app, "POST /books", { title: "Dune" })
export async function call(app, line, body, headers = {}) {
    const { server, url } = await listen(app);
    const [method, path] = line.split(" ");
    const response = await fetch(url + path, {
        method,
        redirect: "manual",
        headers: { ...(body && { "Content-Type": "application/json" }), ...headers },
        body: body && JSON.stringify(body),
    });
    const text = await response.text();
    server.close();
    const isJson = response.headers.get("content-type")?.includes("json");
    const result = { status: response.status, body: isJson ? JSON.parse(text) : text };
    // Headers stay out of console.log, but result.headers.get("etag") works.
    return Object.defineProperty(result, "headers", { value: response.headers });
}

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
```

```javascript
// run.js - run one example, then stop (open connections would keep Node alive)
import { pathToFileURL } from "node:url";

await import(pathToFileURL(process.argv[2]));
process.exit();
```

The React examples (marked JSX) need a tiny browser for the terminal. Install it once, add `ui.js`, and start them with `node --import tsx run.js example.jsx`.

```bash
npm install react react-dom @tanstack/react-query
npm install -D tsx jsdom global-jsdom @testing-library/react @testing-library/dom @testing-library/user-event
echo '{ "compilerOptions": { "jsx": "react-jsx", "allowJs": true } }' > tsconfig.json
```

```javascript
// ui.js - a tiny browser for the React examples
import "global-jsdom/register";
globalThis.FormData = globalThis.$jsdom.window.FormData;  // the version of the browser, not of Node
import userEvent from "@testing-library/user-event";

export { render, screen, waitFor, act } from "@testing-library/react";
export const user = userEvent.setup();
export const text = () => document.body.textContent;
export const html = () => document.body.querySelector(":scope > div").innerHTML;
```

> **Analogy** 🎬
>
> **Picture it — a shop with a storeroom**
>
> `client` is the shop window, `server` is the counter and the database is the storeroom next door. You can repaint the window without touching the storeroom. Each has its own door, and the door number is the port.

> **Interactive animation:** `mern-dev-ports`

#### When to Use It & How to Approach Problems with It

1. **Learning or a small team?** One repository with `client` and `server` is enough.
2. **Shared code between both sides?** Move to npm workspaces ([topic 45](#45-monorepo)).
3. **`ECONNREFUSED 127.0.0.1:27017`?** The database program is not running. Your code is fine.
4. **`Cannot use import statement outside a module`?** `"type": "module"` is missing.

- **Strength — Clear borders.** You always know on which side a file runs.
- **Strength — Everything is local.** You can develop on a train, without a cloud account.
- **Weakness — Three terminals.** Database, server and client must all run. A `docker compose` file helps ([topic 48](#48-docker)).

> **Warning**
>
> Add `.env` to `.gitignore` before the first commit. A password that was committed once stays in the history, even if you delete the file. If it happens, change the password.

> **Tip**
>
> Run `node -v` before you start. This course uses Node.js 26 and works with 24 too.

### Questions

1. The server starts before the database. What should happen?

```text
Sometimes the server is faster than MongoDB, for example after a reboot.
Compare: accept requests at once, or connect first.
```

#### 1. Listen First, Connect Later **First users get errors**

The port is open, so the outside world thinks that the server is ready. Each request that needs data now waits or fails.

```javascript
// Approach: open the shop before the storeroom is unlocked.
let db = null;
const handle = () => (db ? "200 books" : "500 no database yet");

console.log(handle());  // 500 no database yet
db = "connected";
console.log(handle());  // 200 books
// Trade-off: starts fast, but "started" does not mean "working".
```

#### 2. Connect with Retries, Then Listen **Ready means ready**

Wait for the database, and try again a few times with growing pauses. If it still fails, stop the process with an error. Whoever started it, such as Docker or your hosting service, sees the failure and can react.

```javascript
// Approach: retry with longer and longer pauses, then give up loudly.
import { sleep } from "./lab.js";

async function connectWithRetry(connect, tries = 4) {
    for (let i = 1; i <= tries; i++) {
        try {
            await connect();
            return `connected at try ${i}`;
        } catch (error) {
            if (i === tries) throw error;
            await sleep(2 ** i * 5);  // 10, 20, 40 ms here; use seconds in real life
        }
    }
}

let calls = 0;
const slowDatabase = async () => {
    if (++calls < 3) throw new Error("ECONNREFUSED");
};

console.log(await connectWithRetry(slowDatabase));  // connected at try 3
// Trade-off: a slower start, but no user ever meets a half-ready server.
```

> **Interactive animation:** `q-start-order`

2. Which files and settings may the browser see?

```text
VITE_API_URL=/api
MONGO_URL=mongodb+srv://admin:secret@...
SESSION_SECRET=long-random-text
VITE_STRIPE_KEY=sk_live_...
```

#### 1. Follow the Prefix **VITE_ means public**

Vite copies every variable that starts with `VITE_` into the JavaScript files that all visitors download. So the prefix is not a detail. It is a decision to publish the value.

```javascript
// Approach: list what would be published, then look for secrets in it.
const env = {
    VITE_API_URL: "/api",
    MONGO_URL: "mongodb+srv://admin:secret@...",
    SESSION_SECRET: "long-random-text",
    VITE_STRIPE_KEY: "sk_live_123",
};

const published = Object.entries(env).filter(([key]) => key.startsWith("VITE_"));
for (const [key, value] of published) {
    console.log(key, /secret|sk_|password/i.test(value) ? "DANGER: a secret is public" : "ok");
}
// VITE_API_URL ok
// VITE_STRIPE_KEY DANGER: a secret is public
// Fix: rename it, use it only on the server, and replace the key, because it has leaked.
```

- **Tip:** Stripe has two keys on purpose. The one that starts with `pk_` is made for the browser, and `sk_` is for the server only.

<a id="3-node-essentials"></a>

## 3. Node.js Essentials: Modules, npm & Environment

### Theory

- **What It Is** `JavaScript outside the browser` <!-- great -->
- **Modules** `import / export` <!-- good -->
- **Settings** `process.env` <!-- good -->
- **Missing** `window, document` <!-- ok -->

**Node.js** runs JavaScript without a browser. It uses the same engine as Chrome (V8). There is no page, so `document` and `window` do not exist. Instead, Node can open files, listen for network requests and start other programs.

1. **A module is a file.** What it exports can be imported elsewhere. Everything else stays private.
2. **Three kinds of import.** `node:fs` is built in, `express` comes from `node_modules`, and `./db.js` is your own file. For your own files, the ending `.js` is required.
3. **A module runs once.** The second import gets the same result. That is why one shared database connection in `db.js` works.
4. **`package.json` is the contract.** It lists the packages. `package-lock.json` fixes the exact versions, so commit both.
5. **`process` is your window to the outside.** `process.env` has the settings, `process.argv` the arguments, and `process.exit(1)` stops with an error.

```javascript
import { readFile, writeFile, rm } from "node:fs/promises";
import path from "node:path";
import os from "node:os";

const file = path.join(os.tmpdir(), "books.json");
await writeFile(file, JSON.stringify([{ title: "Dune" }]));

const books = JSON.parse(await readFile(file, "utf8"));
console.log(books[0].title, path.basename(file));  // Dune books.json
console.log(typeof window, typeof process);  // undefined object
await rm(file);
```

#### Versions in package.json

```text
Example 1: What does "^5.3.0" allow?

  5.3.0   =  major . minor . patch
             |       |       fixes only
             |       new features, old code keeps working
             something may break

  "^5.3.0"   5.3.1 yes    5.9.0 yes    6.0.0 no      (the default)
  "~5.3.0"   5.3.1 yes    5.4.0 no     6.0.0 no
  "5.3.0"    exactly this version
```

- `npm install` may change the lock file. `npm ci` installs exactly what it says, so use `npm ci` on servers.
- Packages that you only need while developing go into `devDependencies` with `npm install -D`.

#### Reading Settings Safely

Everything in `process.env` is a **string**. `"false"` is a string with five letters, and so it counts as true. Read all settings in one place, convert them, and stop at the start if one is missing.

```javascript
// config.js - read and check once, at the start
import { z } from "zod";

const Config = z.object({
    PORT: z.coerce.number().default(3000),
    MONGO_URL: z.string().startsWith("mongodb"),
    DEBUG: z.stringbool().default(false),
});

const good = Config.parse({ PORT: "8080", MONGO_URL: "mongodb://localhost/shop", DEBUG: "false" });
console.log(good);  // { PORT: 8080, MONGO_URL: 'mongodb://localhost/shop', DEBUG: false }

const bad = Config.safeParse({ PORT: "abc" });
console.log(bad.error.issues.map((i) => i.path[0]));  // [ 'PORT', 'MONGO_URL' ]
```

> **Analogy** 🎬
>
> **Picture it — a workshop**
>
> Built-in modules are the tools that hang on the wall. npm packages are tools you ordered. Your own modules are the jigs you made yourself. `package-lock.json` is the exact order list, so a colleague can build the same workshop.

> **Interactive animation:** `mern-module-once`

#### When to Use It & How to Approach Problems with It

1. **Need files, paths, hashes, a test runner?** Look for a `node:` module before you install a package.
2. **Choosing a package?** Check the last release, the number of open issues and how many other packages it pulls in.
3. **"Works on my computer"?** Compare `node -v` and delete `node_modules`, then run `npm ci`.

- **Strength — Batteries included.** `fetch`, `--watch`, `--env-file` and `node --test` need no package.
- **Strength — The same language as the client.** Helpers and checks can be shared.
- **Weakness — Many small packages.** Each dependency is code from strangers that runs on your server.

> **Warning**
>
> `if (process.env.DEBUG)` is true for `DEBUG=false`. Convert first, then compare.

> **Tip**
>
> Run `npm audit` and `npm outdated` once a month. Small updates often are easier than one large jump per year.

### Questions

1. Two files import the database connection. How many connections open?

```text
db.js      export const pool = openPool();
books.js   import { pool } from "./db.js";
orders.js  import { pool } from "./db.js";
```

#### 1. Trust the Module Cache **1 connection pool**

Node runs `db.js` only the first time it is imported. Every later import gets the same finished module. To see it, we import one module twice and once more with a different address.

```javascript
// Approach: a module that counts how often it runs.
const source = "globalThis.runs = (globalThis.runs ?? 0) + 1; export const pool = { id: globalThis.runs };";
const url = "data:text/javascript," + encodeURIComponent(source);

const books = await import(url);
const orders = await import(url);
console.log(books.pool === orders.pool, globalThis.runs);  // true 1

const other = await import(url + "//2");  // a different address is a different module
console.log(other.pool === books.pool, globalThis.runs);  // false 2
// Trade-off: one shared object is ideal for a pool, and a danger for data of one single user.
```

- **Warning:** a variable at the top of a module is shared by **all requests of all users**. Never store the "current user" there.

> **Interactive animation:** `q-shared-variable`

2. The app crashes in production with "Cannot read properties of undefined"

```text
const url = process.env.MONGO_URL;
...200 lines later...
url.replace("mongodb://", "")   // TypeError, at 3 a.m., on the first order
```

#### 1. Fail at the First Line **Error at the start**

The mistake was made at deployment, but it shows up hours later. Move the check to the first second of the program. A server that refuses to start is easy to notice.

```javascript
// Approach: one function that demands a setting.
function required(name, env) {
    const value = env[name];
    if (!value) throw new Error(`Missing setting ${name}. See .env.example`);
    return value;
}

const env = { PORT: "3000" };
try {
    const url = required("MONGO_URL", env);
    console.log(url);
} catch (error) {
    console.log(error.message);
}
// Missing setting MONGO_URL. See .env.example
// Trade-off: a stricter start. In return, a wrong setup never reaches a customer.
```

<a id="4-async"></a>

## 4. Async JavaScript on the Server

### Theory

- **Threads for Your Code** `1` <!-- ok -->
- **Waiting** `Costs almost nothing` <!-- great -->
- **Calculating** `Blocks everybody` <!-- bad -->
- **Tool** `async / await` <!-- great -->

A server spends most of its time **waiting**: for the database, for files, for other services. Node does not stand still during that time. It starts the job, serves other requests, and comes back when the answer is there. In code you write this with **promises** and `async`/`await`.

1. **A promise is a receipt.** It stands for a result that comes later. It is *pending*, then either *fulfilled* with a value or *rejected* with an error.
2. **`await` pauses one function, not the server.** Other requests go on.
3. **An `async` function always returns a promise.** Forgetting `await` gives you the receipt instead of the food.
4. **Errors travel like in normal code.** A rejected promise makes `await` throw, so `try`/`catch` works.
5. **There is only one thread for your JavaScript.** A long calculation cannot be paused. While it runs, every visitor waits ([topic 19](#19-event-loop)).

```javascript
import { sleep } from "./lab.js";

async function loadBook(id) {
    await sleep(10);  // stands for a database call
    if (id === "none") throw new Error("not found");
    return { id, title: "Dune" };
}

console.log(loadBook("dune"));        // forgot await: only the receipt
// Promise { <pending> }
console.log(await loadBook("dune"));  // { id: 'dune', title: 'Dune' }

try {
    await loadBook("none");
} catch (error) {
    console.log("caught:", error.message);
}
// caught: not found
```

#### One After the Other, or All at Once

```text
Example 1: Three calls of 100 ms each

  await a; await b; await c;            300 ms
  |---- a ----|---- b ----|---- c ----|

  await Promise.all([a, b, c])          100 ms
  |---- a ----|
  |---- b ----|
  |---- c ----|
```

1. **`Promise.all`**: everything must succeed. The first error ends the wait.
2. **`Promise.allSettled`**: wait for all and look at each result, even if some fail.
3. **`Promise.race`** and **`AbortSignal.timeout(ms)`**: stop waiting after a time limit.

> **Analogy** 🎬
>
> **Picture it — a waiter with many tables**
>
> One waiter can serve twenty tables, because the kitchen does the cooking. The waiter brings the order and walks on. But if the waiter starts to peel potatoes at one table, all other tables wait. Peeling potatoes is a long calculation in your JavaScript.

> **Interactive animation:** `mern-one-waiter`

#### When to Use It & How to Approach Problems with It

1. **Do the calls need each other's results?** Then `await` them one by one.
2. **Are they independent?** Start them together with `Promise.all`.
3. **Are there hundreds?** Limit how many run at the same time, or you flood the database.
4. **Calling another company's service?** Always set a time limit.

- **Strength — Many users with little memory.** One Node process can hold thousands of waiting requests.
- **Strength — Readable code.** `await` reads from top to bottom.
- **Weakness — One slow calculation hurts all.** Resizing images or huge JSON files needs another solution ([topic 21](#21-workers)).
- **Weakness — Forgotten awaits.** The code looks right, and the error appears somewhere else.

> **Warning**
>
> A rejected promise that nobody handles **stops the Node process**. Either `await` a promise inside a `try`, or add `.catch()`.

> **Interview**
>
> "Is Node single-threaded?" Your JavaScript is. File access, DNS and some crypto run on background threads, and the operating system watches the network.

### Questions

1. Speed up a product page that makes three database calls

```text
book      30 ms
reviews   30 ms   (needs only the book id from the URL)
author    30 ms   (needs book.authorId)
```

#### 1. Await Line by Line **3 round trips**

The obvious way. Each line waits for the one before, even if it does not need its result.

```javascript
// Approach: strictly one after the other. We count "rounds" of waiting.
import { sleep } from "./lab.js";
let clock = 0;
const db = async (name) => { const start = clock; await sleep(30); clock = Math.max(clock, start + 30); return name; };

await db("book");
await db("reviews");
await db("author");
console.log(clock, "ms");  // 90 ms
// Trade-off: simple, but the user pays for every line.
```

#### 2. Draw the Dependencies **2 round trips**

Ask for each call: *what does it need?* `reviews` needs only the ID, so it can start together with `book`. `author` needs the book, so it must wait. The longest chain decides the time.

```javascript
// Approach: start independent calls together and wait only where data is needed.
import { sleep } from "./lab.js";
let clock = 0;
const db = async (name) => { const start = clock; await sleep(30); clock = Math.max(clock, start + 30); return name; };

const [book, reviews] = await Promise.all([db("book"), db("reviews")]);
const author = await db("author of " + book);
console.log(clock, "ms", [book, reviews, author]);  // 60 ms [ 'book', 'reviews', 'author of book' ]
// Trade-off: a little more thinking. One database query could even join all three (topic 24).
```

> **Interactive animation:** `q-three-calls`

2. Send 1,000 emails without breaking the mail service

```text
await Promise.all(users.map(sendMail))   starts 1,000 at once: "429 Too Many Requests"
for (...) await sendMail(user)           works, but takes 1,000 x 200 ms
```

#### 1. Everything at Once **1,000 open connections**

`map` starts all calls immediately. `Promise.all` only waits for them. It does not limit anything.

```javascript
// Approach: measure how many run at the same time.
import { sleep } from "./lab.js";
let running = 0, peak = 0;
const sendMail = async () => { peak = Math.max(peak, ++running); await sleep(1); running--; };

await Promise.all(Array.from({ length: 1000 }, sendMail));
console.log("peak:", peak);  // peak: 1000
// Trade-off: the fastest way to get blocked by the other side.
```

#### 2. A Small Team of Workers **Never more than 5**

Start five workers. Each takes the next user from the same list until the list is empty. The invariant: never more calls in the air than workers.

```javascript
// Approach: N loops share one iterator.
import { sleep } from "./lab.js";
let running = 0, peak = 0, sent = 0;
const sendMail = async () => { peak = Math.max(peak, ++running); await sleep(1); running--; sent++; };

async function forEachLimit(items, limit, fn) {
    const queue = items.values();  // one shared iterator: no item is taken twice
    const worker = async () => { for (const item of queue) await fn(item); };
    await Promise.all(Array.from({ length: limit }, worker));
}

await forEachLimit(Array.from({ length: 100 }, (_, i) => i), 5, sendMail);
console.log({ sent, peak });  // { sent: 100, peak: 5 }
// Trade-off: if the server restarts in the middle, the rest is lost. Topic 44 solves that with a queue.
```

> **Interactive animation:** `q-limit`

<a id="unit-2"></a>

## Unit 2 — APIs with Express

How browser and server talk, and how to build an API that is predictable, checks its input and gives useful errors.

---

<a id="5-http-rest"></a>

## 5. HTTP & REST

### Theory

- **Request** `method + path + body` <!-- great -->
- **Response** `status + body` <!-- great -->
- **Reads** `GET` <!-- good -->
- **Writes** `POST, PUT, PATCH, DELETE` <!-- good -->

**HTTP** is the language in which browser and server talk. The browser sends a **request**, the server sends one **response**, and then both forget each other. **REST** is a style for designing these requests: URLs name *things*, and methods say *what to do* with them.

1. **The URL is a noun.** `/books` is the collection, `/books/dune` is one book. Do not write `/getBook` or `/deleteBook`.
2. **The method is the verb.** `GET` reads, `POST` creates, `PATCH` changes some fields, `PUT` replaces the whole thing, and `DELETE` removes it.
3. **The status code is the result in one number.** Programs read it first, so it must be honest. An error with status 200 confuses every client.
4. **Headers are the notes on the envelope.** They say what format the body has, who is asking, and how long an answer may be cached.
5. **HTTP is stateless.** The server does not remember the last request. That is why each request must bring its own proof of who is asking, usually a cookie.

#### The Status Codes You Need

1. **200 OK** and **201 Created** (after `POST`). **204 No Content** means success without a body.
2. **400 Bad Request**: the input is wrong. Some APIs use **422** for well-formed but invalid data. Choose one and stay with it.
3. **401 Unauthorized**: I do not know who you are. **403 Forbidden**: I know you, and you may not do this.
4. **404 Not Found** and **409 Conflict** (for example, the email is already taken).
5. **429 Too Many Requests**: slow down.
6. **500 Internal Server Error**: a bug on the server. **503**: temporarily unavailable.

```text
Example 1: One request and its response, as text

  POST /api/books HTTP/1.1              HTTP/1.1 201 Created
  Host: shop.example                    Location: /api/books/dune
  Content-Type: application/json        Content-Type: application/json
  Cookie: sid=8f3a...
                                        { "id": "dune", "title": "Dune" }
  { "title": "Dune", "price": 9.5 }
```

#### Safe and Idempotent

A method is **safe** if it changes nothing on the server. It is **idempotent** if doing it twice has the same effect as doing it once. This matters because networks fail. If the answer gets lost, the client does not know whether the request arrived, so it wants to try again.

- `GET` is safe. Repeat it as often as you like.
- `PUT` and `DELETE` are idempotent. "The price is 9" said twice is still 9.
- `POST` is neither. Repeating it may create a second order. [topic 35](#35-api-design) shows how to fix this.

> **Analogy** 🎬
>
> **Picture it — letters**
>
> The method and the URL are the address and the reason for writing. Headers are the notes on the envelope, and the body is the letter. Each letter must be complete, because the clerk who answers has never heard of you.

> **Interactive animation:** `mern-http-exchange`

#### When to Use It & How to Approach Problems with It

1. **Designing a feature?** List the nouns first (book, review, order). Then ask which of the five methods each one needs.
2. **An action that is not a noun, such as "cancel the order"?** Turn it into a thing (`POST /orders/7/cancellation`) or change a field (`PATCH /orders/7` with `{ "status": "cancelled" }`).
3. **Not sure about a status code?** Ask who must act. 4xx means the client must change something. 5xx means the server must.

```javascript
import { createServer } from "node:http";
import { listen } from "./lab.js";

// A server without Express, to see the raw parts.
const app = createServer((req, res) => {
    const found = req.method === "GET" && req.url === "/books/dune";
    res.writeHead(found ? 200 : 404, { "Content-Type": "application/json" });
    res.end(JSON.stringify(found ? { title: "Dune" } : { error: "Not found" }));
});

const { url } = await listen(app);
for (const path of ["/books/dune", "/books/nope"]) {
    const response = await fetch(url + path);
    console.log(response.status, response.ok, await response.json());
}
// 200 true { title: 'Dune' }
// 404 false { error: 'Not found' }
```

- **Strength — Everyone knows it.** Browsers, caches, proxies and tools understand methods and status codes.
- **Strength — Easy to test.** One `curl` command is enough.
- **Weakness — Several trips.** A page that shows five things may need five requests.

> **Warning**
>
> Never change data in a `GET` route. Browsers, search engines and link previews call `GET` addresses on their own. A `GET /delete/7` link will be "clicked" by a robot.

> **Interview**
>
> "401 or 403?" 401 asks "who are you?" and logging in may help. 403 means "I know who you are, and the answer is no".

### Questions

1. Design the URLs for books, reviews and a wishlist

```text
Needs: list books, filter by author, read one book, add a review to a book,
       delete a review, put a book on my wishlist, remove it again
```

#### 1. One Verb per URL **7 unrelated names**

This works, but each new feature invents a new name. The client developer must look up everything.

```javascript
// Approach: name the function in the URL.
const routes = ["GET /getBooks", "GET /booksByAuthor", "POST /addReview", "GET /deleteReview", "POST /toggleWish"];

const verbs = /get|by|add|delete|toggle/i;
console.log(routes.filter((r) => verbs.test(r.split(" ")[1])).length, "of", routes.length, "are verbs");
// 5 of 5 are verbs
// Trade-off: nothing to plan, nothing to guess. And one of them deletes with GET.
```

#### 2. Nouns, Nesting and Filters **Guessable**

A review belongs to a book, so it is created below that book. Once it has its own ID, it can be deleted directly. A filter is a question about a list, so it goes into the query string. The wishlist uses `PUT`: adding the same book twice changes nothing.

```javascript
// Approach: collection, item, sub-collection, filter.
const api = {
    "list, filter": "GET /books?author=herbert",
    "read one": "GET /books/dune",
    "add review": "POST /books/dune/reviews",
    "delete review": "DELETE /reviews/r1",
    "wish": "PUT /me/wishlist/dune",
    "unwish": "DELETE /me/wishlist/dune",
};
console.log(Object.values(api).every((r) => !/get|add|delete/.test(r.split(" ")[1])));  // true

const wishlist = new Set();
wishlist.add("dune");
wishlist.add("dune");  // a repeated PUT
console.log(wishlist.size);  // 1
// Trade-off: you must think in things, not in actions. After a week it is automatic.
```

- **Tip:** do not nest deeper than one level. `/books/dune/reviews/r1/comments/c3` makes every client build long addresses.

2. Which status code does each case deserve?

```text
A) Price is "abc"             B) Not logged in
C) Logged in, not an admin    D) The book does not exist
E) The email is taken         F) The database is unreachable
```

#### 1. Ask Who Must Act **4xx or 5xx**

First decide the family. Can the client fix it? Then it is 4xx. Otherwise it is 5xx. Then choose the number that tells the client *how* to fix it.

```javascript
// Approach: each code answers "what should the client do now?"
const answer = {
    400: "correct the input",
    401: "log in",
    403: "give up, you may not",
    404: "check the address",
    409: "resolve the conflict",
    503: "try again later",
};
const cases = { A: 400, B: 401, C: 403, D: 404, E: 409, F: 503 };

for (const [name, code] of Object.entries(cases)) console.log(name, code, answer[code]);
// A 400 correct the input
// B 401 log in
// C 403 give up, you may not
// D 404 check the address
// E 409 resolve the conflict
// F 503 try again later
// Trade-off: for C, many APIs answer 404, so that strangers cannot learn that the thing exists.
```

> **Interactive animation:** `q-status`

<a id="6-express-routes"></a>

## 6. Express: Routes, Parameters & Responses

### Theory

- **Package** `express 5` <!-- great -->
- **Route** `app.get(path, handler)` <!-- great -->
- **Input** `params, query, body` <!-- good -->
- **Output** `res.status().json()` <!-- good -->

**Express** is a small library that connects a method and a path with a function. That function is called a **handler**. It gets two objects: `req` is what came in, and `res` is how you answer.

1. **The first matching route wins.** Express checks routes from top to bottom, so put `/books/new` above `/books/:id`.
2. **Three places for input.** `req.params` holds parts of the path, `req.query` the part after `?`, and `req.body` the JSON body.
3. **`express.json()` fills `req.body`.** Without that line, `req.body` is `undefined`.
4. **Everything from the URL is text.** `?page=2` gives the string `"2"`.
5. **Answer exactly once.** Without an answer the browser waits for ever. A second answer throws "Cannot set headers after they are sent".

```javascript
import express from "express";
import { call } from "./lab.js";

const books = [{ id: "dune", title: "Dune", price: 9.5 }];

const app = express();
app.use(express.json());

app.get("/books", (req, res) => res.json(books));

app.get("/books/:id", (req, res) => {
    const book = books.find((b) => b.id === req.params.id);
    if (!book) return res.status(404).json({ error: "Book not found" });
    res.json(book);
});

app.post("/books", (req, res) => {
    const book = { id: req.body.title.toLowerCase(), ...req.body };
    books.push(book);
    res.status(201).location(`/books/${book.id}`).json(book);
});

console.log(await call(app, "GET /books/dune"));
// { status: 200, body: { id: 'dune', title: 'Dune', price: 9.5 } }
console.log(await call(app, "GET /books/nope"));  // { status: 404, body: { error: 'Book not found' } }
console.log(await call(app, "POST /books", { title: "Emma", price: 7 }));
// { status: 201, body: { id: 'emma', title: 'Emma', price: 7 } }
```

#### Routers Keep Files Small

A **router** is a small app for one topic. You build it in its own file and hang it under a path. Inside, the paths start from there.

```javascript
import express, { Router } from "express";
import { call } from "./lab.js";

// routes/books.js
const books = Router();
books.get("/", (req, res) => res.json(["Dune", "Emma"]));
books.get("/:id/reviews", (req, res) => res.json({ reviewsOf: req.params.id, page: req.query.page ?? "1" }));

// app.js
const app = express();
app.use("/api/books", books);

console.log((await call(app, "GET /api/books")).body);  // [ 'Dune', 'Emma' ]
console.log((await call(app, "GET /api/books/dune/reviews?page=2")).body);
// { reviewsOf: 'dune', page: '2' }
```

#### New in Express 5

1. **Errors in `async` handlers are caught.** They go to the error handler ([topic 8](#8-validation-errors)). In Express 4 you needed a wrapper.
2. **Wildcards need a name.** Write `/*path` instead of `*`, and `/books{/:id}` instead of `/books/:id?`.
3. **`req.query` is read-only** and simpler: `?a[b]=1` is no longer turned into an object.
4. **`req.body` is `undefined`** if nothing was parsed. It used to be `{}`.

```text
Example 1: Which route answers GET /books/new ?

  Wrong order                         Right order
  1. /books/:id    match, id="new"    1. /books/new    match
  2. /books/new    never reached      2. /books/:id
```

> **Analogy** 🎬
>
> **Picture it — a reception desk**
>
> The receptionist goes down a list from top to bottom: "Do you want the dentist? Room 2." As soon as a line fits, the visitor is sent there, and the rest of the list is not read.

> **Interactive animation:** `mern-route-match`

#### When to Use It & How to Approach Problems with It

1. **Building an endpoint?** Always in the same order: read the input, check it, do the work, answer.
2. **More than about five routes in a file?** Make a router for each noun.
3. **The request hangs?** Some path through your handler has no `res.` call.
4. **`req.body` is `undefined`?** `express.json()` is missing, stands below the route, or the client did not send `Content-Type: application/json`.

- **Strength — Tiny and clear.** You can read the whole idea in five lines.
- **Strength — Everything fits.** Thousands of middleware packages exist for it.
- **Weakness — No structure given.** Without your own rules, `app.js` grows to 2,000 lines ([topic 34](#34-architecture) helps).

> **Warning**
>
> Always write `return` before an early `res.status(404)...`. Without it the function runs on and tries to answer twice.

> **Tip**
>
> Fastify, Hono and NestJS are alternatives. The ideas of this unit (routes, middleware, validation, errors) are the same in all of them.

### Questions

1. "/books/sale" returns "Book not found"

```text
app.get("/books/:id", ...)     // finds a book by id
app.get("/books/sale", ...)    // list of discounted books
```

#### 1. Read the List Like Express Does **Order decides**

`:id` fits any text, also "sale". Express takes the first match and never looks at the second route. Put fixed paths above paths with parameters.

```javascript
// Approach: the same two routes in both orders.
import express from "express";
import { call } from "./lab.js";

const byId = (app) => app.get("/books/:id", (req, res) => res.json(`one book: ${req.params.id}`));
const sale = (app) => app.get("/books/sale", (req, res) => res.json("sale list"));

const wrong = express();
byId(wrong); sale(wrong);
console.log((await call(wrong, "GET /books/sale")).body);  // one book: sale

const right = express();
sale(right); byId(right);
console.log((await call(right, "GET /books/sale")).body);  // sale list
// Trade-off: none. If you do not want to depend on the order, use /books?sale=true.
```

2. Read a page number and a sort field from the URL safely

```text
GET /books?page=2&sort=price     fine
GET /books?page=abc              ?
GET /books?sort=password         ?
GET /books?page=1&page=2         ?
```

#### 1. Use the Query Directly **Strings and surprises**

`req.query.page` is text or, if it appears twice, an array. Calculating with it gives strange numbers.

```javascript
// Approach: no conversion. Look what arrives.
import express from "express";
import { call } from "./lab.js";

const app = express();
app.get("/books", (req, res) => res.json({ page: req.query.page, skip: (req.query.page - 1) * 20 }));

console.log((await call(app, "GET /books?page=2")).body);  // { page: '2', skip: 20 }
console.log((await call(app, "GET /books?page=abc")).body);  // { page: 'abc', skip: null }
console.log((await call(app, "GET /books?page=1&page=2")).body);  // { page: [ '1', '2' ], skip: null }
// Trade-off: short, but strange input reaches the database.
```

#### 2. Convert and Allow Only Known Values **Always valid**

Turn the page into a number inside a range, and accept only sort fields from a list. Whatever the visitor types, the rest of the code sees clean values.

```javascript
// Approach: one function that always returns something usable.
const SORTS = new Set(["title", "price", "newest"]);

function listOptions(query) {
    const page = Math.min(Math.max(Number.parseInt(query.page, 10) || 1, 1), 1000);
    const sort = SORTS.has(query.sort) ? query.sort : "title";
    return { page, sort, skip: (page - 1) * 20 };
}

console.log(listOptions({ page: "2", sort: "price" }));  // { page: 2, sort: 'price', skip: 20 }
console.log(listOptions({ page: "abc", sort: "password" }));  // { page: 1, sort: 'title', skip: 0 }
console.log(listOptions({ page: ["1", "2"] }));  // { page: 1, sort: 'title', skip: 0 }
// Trade-off: silently correcting is friendly for lists. For writes, answer 400 instead (topic 8).
```

> **Interactive animation:** `q-query`

<a id="7-middleware"></a>

## 7. Middleware

### Theory

- **Shape** `(req, res, next) => ...` <!-- great -->
- **Order** `Top to bottom` <!-- great -->
- **Continue** `next()` <!-- good -->
- **Stop** `Send a response` <!-- good -->

**Middleware** is a function that runs between the request and your handler. It can read the request, add something to it, stop it, or pass it on. Logging, login checks, JSON parsing and security headers are all middleware. A route handler is simply the last one in the line.

1. **Two ways out.** Call `next()` to pass the request on, or send a response to stop. If you do neither, the request hangs.
2. **The order in the file is the order of execution.** Parse the body first, then find the user, then run the routes.
3. **Middleware can add data.** `req.user = ...` in one function is available in all later ones.
4. **It can be local or global.** `app.use(fn)` runs for everything, `app.use("/admin", fn)` for one part, and `app.get(path, fn, handler)` for one route.
5. **Four parameters mean error handler.** Express counts them: `(err, req, res, next)`.

```javascript
import express from "express";
import { call } from "./lab.js";

const log = [];
const app = express();

app.use((req, res, next) => {
    log.push("1 logger in");
    res.on("finish", () => log.push(`4 logger out ${res.statusCode}`));  // runs after the answer
    next();
});
app.use((req, res, next) => { log.push("2 find user"); req.user = { name: "Ann" }; next(); });
app.get("/me", (req, res) => { log.push("3 handler"); res.json(req.user); });

console.log((await call(app, "GET /me")).body);  // { name: 'Ann' }
console.log(log);  // [ '1 logger in', '2 find user', '3 handler', '4 logger out 200' ]
```

#### The Usual Order

```text
Example 1: A sensible app.js, from top to bottom

  helmet()                 security headers on every answer
  requestLogger            write down what comes in
  cors(...)                only if the client has another origin (topic 14)
  express.json()           fill req.body, with a size limit
  session / findUser       who is asking? fills req.user
  rateLimit on /login      slow down password guessing
  /api routes              the real work
  notFound                 nothing matched: 404
  errorHandler             four parameters, always the last one
```

#### Middleware with Settings

Often you want the same check with different values. Write a function that *returns* a middleware. You already use this pattern: `express.json({ limit: "100kb" })` works that way.

```javascript
import express from "express";
import { call } from "./lab.js";

// A factory: the outer function takes settings, the inner one is the middleware.
const requireRole = (role) => (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: "Please log in" });
    if (req.user.role !== role) return res.status(403).json({ error: `Only for ${role}` });
    next();
};

const app = express();
app.use((req, res, next) => {
    const role = req.get("X-Demo-Role");  // only for this demo; real login follows in topic 16
    if (role) req.user = { role };
    next();
});
app.delete("/books/:id", requireRole("admin"), (req, res) => res.sendStatus(204));

console.log((await call(app, "DELETE /books/dune")).status);  // 401
console.log((await call(app, "DELETE /books/dune", null, { "X-Demo-Role": "customer" })).status);
// 403
console.log((await call(app, "DELETE /books/dune", null, { "X-Demo-Role": "admin" })).status);  // 204
```

> **Analogy** 🎬
>
> **Picture it — airport security**
>
> Every passenger goes through the same stations in the same order: ticket, passport, bag check, gate. Each station either waves you through (`next()`) or sends you away (a response). If one station forgets to do either, the queue stands still.

> **Interactive animation:** `mern-middleware-chain`

#### When to Use It & How to Approach Problems with It

1. **The same three lines at the start of many handlers?** That is a middleware waiting to be written.
2. **Needed in only one route?** Put it into that route, not into `app.use`.
3. **A request hangs?** Look for a middleware that forgets `next()` on one of its paths.
4. **`req.user` is `undefined` in a route?** The login middleware stands below the route.

- **Strength — One place for one concern.** Logging or login is written once.
- **Strength — Easy to combine.** A route reads like a list of conditions.
- **Weakness — Hidden order.** Moving one line can switch off a security check without any error.
- **Weakness — Hidden data.** It is not obvious where `req.user` came from.

> **Warning**
>
> Order is security. A route that is registered **above** the login check is open to everybody.

> **Key idea**
>
> A request walks down one line of functions. Each one answers or calls `next()`. There is no third option.

### Questions

1. Measure how long each request takes

```text
Goal: "GET /books 200 12ms" for every request, without touching any handler.
```

#### 1. Log Before next() **Too early**

The time is taken before the work begins. The status is not known yet either.

```javascript
// Approach: write the line immediately. The result is always the same.
import express from "express";
import { call } from "./lab.js";

const app = express();
app.use((req, res, next) => { console.log(req.method, req.path, res.statusCode); next(); });
app.get("/books", (req, res) => res.status(503).json({ error: "closed" }));

await call(app, "GET /books");
// GET /books 200
// Trade-off: the log says 200, but the visitor got 503.
```

#### 2. Listen for the End **Correct status and time**

The response object tells you when it is finished: it emits the event `finish`. Start the clock before `next()` and stop it in that event.

```javascript
// Approach: remember the start and write the line when the answer is out.
import express from "express";
import { call, sleep } from "./lab.js";

const app = express();
app.use((req, res, next) => {
    const start = performance.now();
    res.on("finish", () => {
        const ms = performance.now() - start;
        console.log(req.method, req.path, res.statusCode, ms >= 19 && ms < 60 ? "about 20 ms" : "surprise");
    });
    next();
});
app.get("/books", async (req, res) => { await sleep(20); res.status(503).json({ error: "closed" }); });

await call(app, "GET /books");
await sleep(5);
// GET /books 503 about 20 ms
// Trade-off: if the visitor closes the tab, only "close" fires. Listen to that event if you need every case.
```

> **Interactive animation:** `q-timing`

2. An admin route works without login. Find the mistake

```text
app.use("/api", bookRoutes);
app.use("/api/admin", adminRoutes);
app.use(requireLogin);
app.use("/api/orders", orderRoutes);
```

#### 1. Walk Down the List **Protected only below the line**

Follow a request to `/api/admin` from the top. It is answered in line 2. It never reaches `requireLogin` in line 3.

```javascript
// Approach: print which functions a request meets.
const chain = [
    { path: "/api/books", name: "bookRoutes", answers: true },
    { path: "/api/admin", name: "adminRoutes", answers: true },
    { path: "/", name: "requireLogin", answers: false },
    { path: "/api/orders", name: "orderRoutes", answers: true },
];

function walk(url) {
    const met = [];
    for (const step of chain) {
        if (!url.startsWith(step.path)) continue;
        met.push(step.name);
        if (step.answers) break;
    }
    return met.join(" -> ");
}

console.log(walk("/api/admin"));  // adminRoutes
console.log(walk("/api/orders"));  // requireLogin -> orderRoutes
// Fix: put requireLogin above adminRoutes, or better, directly on it.
```

#### 2. Protect Where You Mount **Cannot be moved apart**

Write the check into the same line as the routes. Then nobody can separate them by moving a line.

```javascript
// Approach: app.use(path, guard, router)
import express, { Router } from "express";
import { call } from "./lab.js";

const requireLogin = (req, res, next) => (req.get("Cookie") ? next() : res.sendStatus(401));
const admin = Router().get("/stats", (req, res) => res.json({ sales: 42 }));

const app = express();
app.use("/api/admin", requireLogin, admin);

console.log((await call(app, "GET /api/admin/stats")).status);  // 401
console.log((await call(app, "GET /api/admin/stats", null, { Cookie: "sid=1" })).status);  // 200
// Trade-off: the guard is written more than once. That is good: you can see it on every protected part.
```

<a id="8-validation-errors"></a>

## 8. Validation & Error Handling

### Theory

- **Rule** `Never trust input` <!-- great -->
- **Check** `A Zod schema` <!-- great -->
- **Bad Input** `400 + list of fields` <!-- good -->
- **Bugs** `500 + log, no details` <!-- good -->

Two things go wrong in an API: **the input is bad**, or **something breaks**. Both need a plan. Bad input is normal, so check it at the door with a schema and answer 400 with a list of the wrong fields. Everything unexpected goes to one **error handler** at the end, which logs the details and tells the visitor only "something went wrong".

1. **Check at the border, once.** After the check, the rest of your code can rely on the data.
2. **A schema describes the allowed shape.** [Zod](https://zod.dev/) checks the types, converts text to numbers and returns a clean object.
3. **Unknown fields are removed.** If someone sends `"role": "admin"` in a sign-up form, it must not reach the database.
4. **Two kinds of errors.** *Expected* ones (not found, already taken) have a clear message for the user. *Unexpected* ones are bugs, and their details belong only in the log.
5. **Express 5 collects errors for you.** Whatever is thrown in a handler, also after an `await`, goes to the error handler.

```javascript
import express from "express";
import { z } from "zod";
import { call } from "./lab.js";

const NewBook = z.object({
    title: z.string().trim().min(1, "Title is required"),
    price: z.number().positive("Price must be above 0"),
    tags: z.array(z.string()).max(5).default([]),
});

// One middleware for every schema.
const validate = (schema) => (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
        const fields = Object.fromEntries(result.error.issues.map((i) => [i.path.join("."), i.message]));
        return res.status(400).json({ error: "Invalid input", fields });
    }
    req.body = result.data;  // clean, converted, without unknown fields
    next();
};

const app = express();
app.use(express.json());
app.post("/books", validate(NewBook), (req, res) => res.status(201).json(req.body));

console.log(await call(app, "POST /books", { title: "  Dune ", price: 9.5, role: "admin" }));
// { status: 201, body: { title: 'Dune', price: 9.5, tags: [] } }
console.log(await call(app, "POST /books", { title: "", price: -1 }));
// {
//   status: 400,
//   body: {
//     error: 'Invalid input',
//     fields: { title: 'Title is required', price: 'Price must be above 0' }
//   }
// }
```

#### One Error Handler for the Whole App

```javascript
import express from "express";
import { call } from "./lab.js";

// An error with a status is expected. Everything else is a bug.
class HttpError extends Error {
    constructor(status, message) {
        super(message);
        this.status = status;
    }
}

const app = express();
app.get("/books/:id", async (req) => {
    if (req.params.id === "bug") null.title;              // a mistake in our code
    throw new HttpError(404, "Book not found");           // an expected case
});
app.use((req, res) => res.status(404).json({ error: "No such address" }));

const serverLog = [];
app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);                // too late to answer: let Express close it
    if (err.status && err.status < 500) return res.status(err.status).json({ error: err.message });
    serverLog.push(err.message);                          // the details stay here
    res.status(500).json({ error: "Something went wrong" });
});

console.log(await call(app, "GET /books/x"));  // { status: 404, body: { error: 'Book not found' } }
console.log(await call(app, "GET /nowhere"));  // { status: 404, body: { error: 'No such address' } }
console.log(await call(app, "GET /books/bug"));
// { status: 500, body: { error: 'Something went wrong' } }
console.log(serverLog);  // [ "Cannot read properties of null (reading 'title')" ]
```

```text
Example 1: The path of an error

  handler  --throw-->  (all normal middleware is skipped)  -->  errorHandler
                                                                   |
                       expected (has status 4xx)  <----------------+-------> unexpected
                       message goes to the visitor                 log everything,
                                                                   send "Something went wrong"
```

> **Analogy** 🎬
>
> **Picture it — a nightclub door**
>
> The doorman checks everybody once, at the entrance. Inside, nobody asks for a ticket again. The error handler is the emergency exit: one place, always at the end, and it leads outside safely.

> **Interactive animation:** `mern-error-path`

#### When to Use It & How to Approach Problems with It

1. **Any route that writes?** It needs a schema. Also check `params` and `query`.
2. **The same `try`/`catch` in every handler?** Delete them. Throw, and let the error handler answer. Catch only where you can do something useful, such as trying again.
3. **Which HTTP status?** Decide where you throw, not in the error handler.

- **Strength — Handlers become short.** They contain only the normal case.
- **Strength — The same error shape everywhere.** The React client needs one function to show errors.
- **Weakness — Rules in two places.** The form should also check. [topic 45](#45-monorepo) shares the schema between both sides.

> **Warning**
>
> Never send `err.message` or `err.stack` of an unexpected error to the visitor. It can contain table names, file paths or even passwords.

> **Tip**
>
> Limit the body: `express.json({ limit: "100kb" })` is the default. Raise it only for the route that needs more.

### Questions

1. A user made themselves an administrator. How?

```text
app.patch("/me", async (req, res) => {
    await users.updateOne({ _id: req.user.id }, { $set: req.body });
    res.sendStatus(204);
});
```

#### 1. See What the Route Accepts **Mass assignment**

The route writes *whatever* was sent. The form has only a name field, but a request does not need the form. This hole has a name: **mass assignment**.

```javascript
// Approach: send one field that the form does not have.
const user = { name: "Mallory", role: "customer" };
const body = { name: "Mallory", role: "admin" };

Object.assign(user, body);  // the same as $set: req.body
console.log(user);  // { name: 'Mallory', role: 'admin' }
// Trade-off: very short code, and the visitor decides what is in your database.
```

#### 2. Allow a List of Fields **Only known fields pass**

Describe the fields that may be changed. Zod removes everything else, or complains with `z.strictObject`.

```javascript
// Approach: the schema is the list of allowed fields.
import { z } from "zod";

const body = { name: "Mallory", role: "admin" };
const Profile = z.object({ name: z.string().max(80) }).partial();
console.log(Profile.parse(body));  // { name: 'Mallory' }

const Strict = z.strictObject({ name: z.string().max(80) });
console.log(Strict.safeParse(body).error.issues[0].message);  // Unrecognized key: "role"
// Trade-off: each new field must be added to the schema. That is the point.
```

> **Interactive animation:** `q-mass-assignment`

2. An error is thrown, but the visitor waits for ever

```text
app.get("/report", (req, res) => {
    setTimeout(() => { throw new Error("boom"); }, 10);
});
```

#### 1. Know Which Errors Express Can See **Only the returned promise**

Express can catch what your handler *throws* or what the promise that it *returns* rejects with. A callback runs later, when the handler is long finished. Nobody catches that error, and Node stops the process.

```javascript
// Approach: turn the callback into a promise and return it.
import express from "express";
import { setTimeout as delay } from "node:timers/promises";
import { call } from "./lab.js";

const app = express();
app.get("/report", async (req, res) => {
    await delay(10);           // awaited, so its errors belong to this handler
    throw new Error("boom");
});
app.use((err, req, res, next) => res.status(500).json({ error: "Something went wrong" }));

console.log(await call(app, "GET /report"));
// { status: 500, body: { error: 'Something went wrong' } }
// Trade-off: none. Use the promise version of an API whenever there is one.
```

- **Tip:** the same trap exists with a forgotten `await`: `saveOrder(order);` starts work whose error belongs to nobody.
- **Tip:** register `process.on("unhandledRejection", ...)` only to log and then stop. After an unknown error the process may be in a bad state.

<a id="unit-3"></a>

## Unit 3 — MongoDB & Mongoose

How to store data as documents, find and change it, describe its shape, and decide what belongs together. Good decisions here make every later feature easier.

---

<a id="9-documents-crud"></a>

## 9. Documents, Collections & CRUD

### Theory

- **Document** `A JSON-like object` <!-- great -->
- **Collection** `A list of documents` <!-- great -->
- **Key** `_id, always unique` <!-- good -->
- **Size Limit** `16 MB per document` <!-- ok -->

**MongoDB** stores **documents**. A document looks like a JavaScript object: it has fields, nested objects and arrays. Documents live in **collections**, and collections live in a **database**. You do not have to declare the fields first. Every document may look a little different.

1. **Every document has an `_id`.** If you do not give one, the driver creates an `ObjectId`. It begins with the time of creation, so sorting by `_id` roughly means sorting by age.
2. **More types than JSON.** Real dates, integers, exact decimals and binary data. The format is called **BSON**.
3. **A filter is an object that describes what you look for.** `{ author: "Herbert" }` means "all documents where the author is Herbert". `{}` means all.
4. **A write to one document is atomic.** Other readers see it completely or not at all.
5. **`find` returns a cursor**, not an array. It fetches the results in portions. `toArray()` collects them all.

```javascript
import { freshDb } from "./lab.js";
const books = (await freshDb()).collection("books");

// Create
await books.insertMany([
    { _id: "dune", title: "Dune", author: "Herbert", price: 9.5, stock: 3 },
    { _id: "emma", title: "Emma", author: "Austen", price: 7, stock: 0 },
    { _id: "ubik", title: "Ubik", author: "Dick", price: 8, stock: 5 },
]);

// Read
console.log(await books.findOne({ _id: "dune" }));
// { _id: 'dune', title: 'Dune', author: 'Herbert', price: 9.5, stock: 3 }
console.log(await books.find({ price: { $lt: 9 } }).sort({ price: 1 }).project({ title: 1 }).toArray());
// [ { _id: 'emma', title: 'Emma' }, { _id: 'ubik', title: 'Ubik' } ]

// Update
const update = await books.updateOne({ _id: "emma" }, { $set: { stock: 10 } });
console.log(update.matchedCount, update.modifiedCount);  // 1 1

// Delete
console.log((await books.deleteOne({ _id: "ubik" })).deletedCount, await books.countDocuments());
// 1 2
```

#### Relational Words, MongoDB Words

```text
Example 1: The same book in both worlds

  table: books                         collection: books
  id | title | author_id               {
  1  | Dune  | 7                         _id: "dune",
                                         title: "Dune",
  table: authors                         author: { name: "Frank Herbert", born: 1920 },
  7  | Frank Herbert | 1920              tags: ["sf", "classic"]
                                       }
  table: book_tags
  1  | sf                              row    -> document
  1  | classic                         column -> field
                                       join   -> often not needed, or $lookup
```

#### Exact Money

`0.1 + 0.2` is not `0.3` in JavaScript, and MongoDB stores normal numbers the same way. For money, store **whole cents** as integers: `priceCents: 950`. This course uses small decimal prices in short examples, and cents wherever money is added up.

> **Analogy** 🎬
>
> **Picture it — a filing cabinet**
>
> A collection is a drawer, and a document is a folder with everything about one book: the data sheet, the author's card, the tags. You take out one folder and have everything in your hands. In a relational database you would collect the sheets from several drawers.

> **Interactive animation:** `mern-crud`

#### When to Use It & How to Approach Problems with It

1. **Data that belongs together is read together?** Documents shine: a book page, a profile, an order.
2. **You need one thing?** Use `findOne` with `_id`. It is the fastest query there is.
3. **A list for the screen?** Always use `limit`, and `project` only the fields you show.
4. **Quick question to the database?** Open `mongosh` or MongoDB Compass and try the filter there first.

- **Strength — No mapping.** The object in your code is the document in the database.
- **Strength — Flexible.** New fields need no migration on the first day.
- **Weakness — Flexible for mistakes too.** A typing error such as `prise: 9` is saved without complaint. A schema helps ([topic 11](#11-mongoose)).

> **Warning**
>
> `updateOne(filter, { stock: 10 })` without `$set` is refused by the driver. With `replaceOne`, the same object **replaces the whole document**, and all other fields are gone.

> **Interview**
>
> "Is MongoDB schemaless?" The database does not force one by default, but your code always expects certain fields. So a schema exists anyway, in Mongoose, in a validator or only in your head.

### Questions

1. Read a book, change the stock, write it back. What can go wrong?

```text
const book = await books.findOne({ _id: "dune" });   // stock: 3
book.stock = book.stock - 1;
await books.replaceOne({ _id: "dune" }, book);
```

#### 1. Read, Change, Write **A sale gets lost**

Two customers buy at the same time. Both read 3, both write 2. Two books are sold, but the stock went down by one. This is called a **lost update**.

```javascript
// Approach: let two buyers read before either of them writes.
import { freshDb } from "./lab.js";
const books = (await freshDb()).collection("books");
await books.insertOne({ _id: "dune", stock: 3 });

const [ann, bob] = await Promise.all([books.findOne({ _id: "dune" }), books.findOne({ _id: "dune" })]);
await books.replaceOne({ _id: "dune" }, { ...ann, stock: ann.stock - 1 });
await books.replaceOne({ _id: "dune" }, { ...bob, stock: bob.stock - 1 });

console.log(await books.findOne());  // { _id: 'dune', stock: 2 }
// Trade-off: looks natural, and works in every test with one user.
```

#### 2. Send the Change, Not the Result **Always correct**

Tell the database *what to do*: "subtract one". It does this for one request after the other. The condition `stock: { $gt: 0 }` in the filter makes sure that nobody buys the last book twice.

```javascript
// Approach: $inc in one atomic step, with the rule inside the filter.
import { freshDb } from "./lab.js";
const books = (await freshDb()).collection("books");
await books.insertOne({ _id: "dune", stock: 3 });

const buy = () => books.updateOne({ _id: "dune", stock: { $gt: 0 } }, { $inc: { stock: -1 } });
const results = await Promise.all([buy(), buy(), buy(), buy(), buy()]);

console.log("sold:", results.filter((r) => r.modifiedCount === 1).length);  // sold: 3
console.log(await books.findOne());  // { _id: 'dune', stock: 0 }
// Trade-off: none. If your change depends on the old value, do it inside the database.
```

> **Interactive animation:** `q-lost-update`

2. Which fields does the browser really need?

```text
GET /api/users returns { name, email, passwordHash, resetToken, ... }
The page shows only the names.
```

#### 1. Choose the Fields in the Query **Projection**

Ask only for what you show. That is less work for the database and the network, and secrets do not leave the database at all. List the fields you *want*. A list of fields to *hide* is out of date as soon as someone adds a new one.

```javascript
// Approach: compare "hide one" with "show two" after a new secret field was added.
import { freshDb } from "./lab.js";
const users = (await freshDb()).collection("users");
await users.insertOne({ _id: 1, name: "Ann", email: "ann@x.io", passwordHash: "$argon2...", resetToken: "t0k3n" });

console.log(await users.findOne({}, { projection: { passwordHash: 0 } }));
// { _id: 1, name: 'Ann', email: 'ann@x.io', resetToken: 't0k3n' }
console.log(await users.findOne({}, { projection: { name: 1 } }));  // { _id: 1, name: 'Ann' }
// Trade-off: you must extend the list for each new column on the page. That is a feature.
```

<a id="10-operators"></a>

## 10. Query & Update Operators

### Theory

- **Compare** `$gt $gte $lt $lte $ne $in` <!-- great -->
- **Arrays** `$elemMatch $all $size` <!-- good -->
- **Change** `$set $inc $push $pull` <!-- great -->
- **Create if Missing** `upsert: true` <!-- good -->

A plain filter such as `{ author: "Dick" }` asks for equality. For everything else there are **operators**, which begin with `$`. Query operators describe *which* documents you want. Update operators describe *how* to change them.

1. **Several fields mean AND.** `{ author: "Dick", price: { $lt: 9 } }` needs both. For OR, write `$or: [...]` or, for one field, `$in: [...]`.
2. **A dot reaches inside.** `"author.name"` is a field of a nested object. It needs quotes.
3. **Arrays match if any element matches.** `{ tags: "sf" }` finds each book whose tags contain "sf".
4. **`$elemMatch` ties conditions to the same element.** Without it, two different elements may each fulfil one condition.
5. **Update operators change only what you name.** `$set` leaves all other fields alone.

```javascript
import { freshDb } from "./lab.js";
const books = (await freshDb()).collection("books");
await books.insertMany([
    { _id: "dune", author: { name: "Herbert" }, price: 9, tags: ["sf", "classic"] },
    { _id: "emma", author: { name: "Austen" }, price: 7, tags: ["classic"] },
    { _id: "ubik", author: { name: "Dick" }, price: 8, tags: ["sf"] },
]);
const ids = async (filter) => (await books.find(filter).sort({ _id: 1 }).toArray()).map((b) => b._id).join(" ");

console.log(await ids({ price: { $gte: 8 } }));  // dune ubik
console.log(await ids({ "author.name": { $in: ["Austen", "Dick"] } }));  // emma ubik
console.log(await ids({ tags: "sf", price: { $lt: 9 } }));  // ubik
console.log(await ids({ $or: [{ price: 7 }, { tags: { $all: ["sf", "classic"] } }] }));  // dune emma
console.log(await ids({ title: { $exists: false } }));  // dune emma ubik
```

#### Changing Documents

```javascript
import { freshDb } from "./lab.js";
const books = (await freshDb()).collection("books");
await books.insertOne({ _id: "dune", price: 9, tags: ["sf"], reviews: [{ by: "ann", stars: 3 }, { by: "bob", stars: 5 }] });

await books.updateOne({ _id: "dune" }, {
    $set: { "author.name": "Herbert" },     // create or change a field
    $inc: { views: 1 },                     // add to a number, starts at 0
    $addToSet: { tags: "classic" },         // add only if it is not there yet
});
await books.updateOne({ _id: "dune", "reviews.by": "ann" }, { $set: { "reviews.$.stars": 4 } });  // the matched one
await books.updateOne({ _id: "dune" }, { $pull: { reviews: { by: "bob" } }, $unset: { price: "" } });

console.log(await books.findOne());
// {
//   _id: 'dune',
//   tags: [ 'sf', 'classic' ],
//   reviews: [ { by: 'ann', stars: 4 } ],
//   author: { name: 'Herbert' },
//   views: 1
// }
```

#### findOneAndUpdate and Upsert

1. **`findOneAndUpdate`** changes a document and gives it back in one step. Add `returnDocument: "after"` to see the new version.
2. **`upsert: true`** creates the document if nothing matches. Good for counters and settings.
3. **`$setOnInsert`** sets fields only when the document is created.

```text
Example 1: Why $elemMatch matters

  { scores: [ { subject: "math", points: 40 }, { subject: "art", points: 95 } ] }

  { "scores.subject": "math", "scores.points": { $gt: 90 } }
     math?  yes, element 0        > 90?  yes, element 1      -> found, but wrong!

  { scores: { $elemMatch: { subject: "math", points: { $gt: 90 } } } }
     one element must fulfil both                            -> not found, correct
```

> **Analogy** 🎬
>
> **Picture it — a shop assistant**
>
> A filter tells the assistant which shelf to go to. An update operator is the instruction: "add two of these", "remove the red one", "write a new price tag". You do not carry the whole shelf home, change it and bring it back.

> **Interactive animation:** `mern-operators`

#### When to Use It & How to Approach Problems with It

1. **Text input from a user as a filter?** Convert it to a string or number first (see the second question).
2. **Search inside text?** `$regex` is fine for small lists. For real search use a search index ([topic 32](#32-search-streams)).
3. **Growing array?** Keep it short: `$push` with `$slice: -50` holds only the last 50 ([topic 27](#27-schema-patterns)).
4. **A condition for a write?** Put it into the filter. Then checking and changing are one step.

- **Strength — Precise.** Small changes send little data and cannot overwrite the changes of others.
- **Strength — Rules inside the write.** Filter plus update replaces many transactions.
- **Weakness — Its own language.** The nesting of `$` operators takes practice.

> **Warning**
>
> `{ price: { $lt: 9 } }` does **not** find `price: "8"`. MongoDB compares only values of the same type. One text among the numbers makes a document invisible.

### Questions

1. Count page views, also for pages that were never visited before

```text
views: { _id: "/books/dune", count: 41, firstSeen: ... }
The document may not exist yet. Two visitors may arrive together.
```

#### 1. Look First, Then Decide **A race**

Search for the counter. If it is missing, insert it, otherwise add one. Between the two steps, another request can do the same.

```javascript
// Approach: find, then insert or update. Both visitors see "missing".
import { freshDb } from "./lab.js";
const views = (await freshDb()).collection("views");

const count = async (page) => {
    const found = await views.findOne({ _id: page });
    if (found) return views.updateOne({ _id: page }, { $inc: { count: 1 } });
    return views.insertOne({ _id: page, count: 1 });
};
const results = await Promise.allSettled([count("/dune"), count("/dune")]);
const failed = results.find((r) => r.status === "rejected");
console.log(failed.reason.code, failed.reason.message.slice(0, 26));
// 11000 E11000 duplicate key error
// Trade-off: two trips to the database, and an error for the second visitor.
```

#### 2. Upsert **One step**

Say what should be true afterwards, and let the database do it in one step. `$inc` starts at zero if the field is missing.

```javascript
// Approach: update or create in a single command.
import { freshDb } from "./lab.js";
const views = (await freshDb()).collection("views");

const count = (page) => views.findOneAndUpdate(
    { _id: page },
    { $inc: { count: 1 }, $setOnInsert: { firstSeen: "2026-01-05" } },
    { upsert: true, returnDocument: "after" },
);
await count("/dune");
console.log(await count("/dune"));  // { _id: '/dune', count: 2, firstSeen: '2026-01-05' }
// Trade-off: if the filter uses another field than _id, that field needs a unique index (topic 25).
```

2. The login accepts any password. What did the attacker send?

```text
const user = await users.findOne({ email: req.body.email, token: req.body.token });
Body: { "email": "ann@x.io", "token": { "$ne": "" } }
```

#### 1. See the Object as a Filter **NoSQL injection**

You expected a string. The attacker sent an object, and MongoDB reads it as an operator: "token is not empty". That is true for Ann.

```javascript
// Approach: run the attack against a harmless copy.
import { freshDb } from "./lab.js";
const users = (await freshDb()).collection("users");
await users.insertOne({ _id: 1, email: "ann@x.io", token: "s3cret" });

const body = { email: "ann@x.io", token: { $ne: "" } };
console.log(await users.findOne({ email: body.email, token: body.token }));
// { _id: 1, email: 'ann@x.io', token: 's3cret' }
// Trade-off: none. JSON can contain objects, so never assume a string.
```

#### 2. Check the Type First **Two lines of defence**

A schema with `z.string()` rejects the object. As a second line, `$eq` says: treat this as a value, never as an operator.

```javascript
// Approach: validate, and use $eq for values that come from outside.
import { z } from "zod";
import { freshDb } from "./lab.js";
const users = (await freshDb()).collection("users");
await users.insertOne({ _id: 1, email: "ann@x.io", token: "s3cret" });

const Login = z.object({ email: z.email(), token: z.string() });
const body = { email: "ann@x.io", token: { $ne: "" } };
console.log(Login.safeParse(body).success);  // false
console.log(await users.findOne({ email: body.email, token: { $eq: body.token } }));  // null
// Trade-off: a schema per route. You want one for other reasons anyway (topic 8).
```

> **Interactive animation:** `q-nosql-injection`

<a id="11-mongoose"></a>

## 11. Mongoose: Schemas & Models

### Theory

- **Schema** `The shape and the rules` <!-- great -->
- **Model** `The collection in code` <!-- great -->
- **Document** `An object with save()` <!-- good -->
- **Version** `Mongoose 9` <!-- ok -->

**Mongoose** is a library on top of the MongoDB driver. You describe the shape of a document once in a **schema**. From it you get a **model**, which reads and writes the collection. Mongoose converts types, checks rules and fills default values before anything reaches the database.

1. **Schema:** which fields exist, their types and rules. It is only a description.
2. **Model:** `mongoose.model("Book", schema)` works on the collection `books` (plural, lower case).
3. **Casting:** the text `"9.5"` becomes the number 9.5 if the schema says `Number`. If that is impossible, you get a `CastError`.
4. **Strict mode:** fields that are not in the schema are dropped silently.
5. **`timestamps: true`** adds `createdAt` and `updatedAt` and keeps them correct.

```javascript
import { freshMongoose } from "./lab.js";
const mongoose = await freshMongoose();

const bookSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    format: { type: String, enum: ["paper", "ebook"], default: "paper" },
    tags: [String],
});
const Book = mongoose.model("Book", bookSchema);

const dune = await Book.create({ title: "  Dune ", price: "9.5", colour: "red" });
console.log(dune.title, dune.price, dune.format, dune.colour);  // Dune 9.5 paper undefined

try {
    await Book.create({ price: -1, format: "stone" });
} catch (error) {
    for (const [field, e] of Object.entries(error.errors)) console.log(field, "->", e.message);
}
// title -> Path `title` is required.
// price -> Path `price` (-1) is less than minimum allowed value (0).
// format -> `stone` is not a valid enum value for path `format`.
```

#### Two Ways to Change Data

```text
Example 1: save() or updateOne()?

  const book = await Book.findById(id)     await Book.updateOne({ _id: id },
  book.price = 8                                                { $inc: { stock: -1 } })
  await book.save()

  + rules and hooks run                    + one trip, atomic
  + sends only the changed fields          - rules only with runValidators: true
  - two trips, others may write between    - hooks for save do not run
```

- Editing a form: `save()`. Counting, stock, anything that depends on the old value: `updateOne`.

#### Small Helpers on the Schema

```javascript
import { freshMongoose } from "./lab.js";
const mongoose = await freshMongoose();

const schema = new mongoose.Schema(
    { title: String, priceCents: Number },
    {
        virtuals: { price: { get() { return `${(this.priceCents / 100).toFixed(2)} EUR`; } } },
        methods: { isCheap() { return this.priceCents < 800; } },
        statics: { cheapest() { return this.findOne().sort({ priceCents: 1 }); } },
        toJSON: { virtuals: true, versionKey: false, transform: (doc, json) => { delete json._id; } },
    },
);
const Book = mongoose.model("Book", schema);
await Book.create([{ title: "Dune", priceCents: 950 }, { title: "Emma", priceCents: 700 }]);

const book = await Book.cheapest();
console.log(book.price, book.isCheap());  // 7.00 EUR true
console.log(Object.keys(book.toJSON()).sort());  // [ 'id', 'price', 'priceCents', 'title' ]
```

`id` in the last line is a virtual field that Mongoose adds: the `_id` as text. So the client gets `id` instead of `_id`.

> **Analogy** 🎬
>
> **Picture it — a form with a clerk**
>
> The schema is a printed form with required boxes. The model is the clerk who accepts forms, corrects "nine" to 9 where possible, sends back incomplete ones, and puts the good ones into the right drawer.

> **Interactive animation:** `mern-mongoose-save`

#### When to Use It & How to Approach Problems with It

1. **A normal app with clear data types?** Mongoose saves you a lot of repeated checks.
2. **Many small services or special queries?** The plain driver with Zod is lighter and has no hidden behaviour.
3. **Only reading for a JSON answer?** Add `.lean()`. You get plain objects, which is faster ([topic 31](#31-mongoose-depth)).
4. **The wrong collection is empty?** Check the plural: `Person` becomes `people`. Set the name yourself with the option `collection`.

- **Strength — One description for types, rules and defaults.**
- **Strength — Helpful extras.** Populate, hooks, virtual fields and timestamps.
- **Weakness — Its own magic.** Dropped fields and hooks that do not run can surprise you.
- **Weakness — Extra work per document.** For large lists you notice it.

> **Warning**
>
> `unique: true` is **not a rule** that Mongoose checks. It creates a unique index in the database. A duplicate gives a `MongoServerError` with code 11000, not a `ValidationError`.

> **Tip**
>
> Validate the request with Zod **and** describe the data with Mongoose. The first protects the API and gives friendly messages. The second protects the database from your own mistakes.

### Questions

1. Someone signs up with an email that already exists

```text
Two requests with ann@x.io arrive in the same moment.
The answer should be 409, and there must be only one account.
```

#### 1. Ask First With exists() **Fails under pressure**

Check whether the email exists, and create the account if not. In the gap between the two steps, the other request also sees "free".

```javascript
// Approach: check, then create, twice at the same time and without an index.
import { freshMongoose, sleep } from "./lab.js";
const mongoose = await freshMongoose();
const User = mongoose.model("User", new mongoose.Schema({ email: String }));

const signUp = async (email) => {
    if (await User.exists({ email })) return 409;
    await sleep(50);  // hashing the password takes about this long
    await User.create({ email });
    return 201;
};
await User.init();
console.log(await Promise.all([signUp("ann@x.io"), signUp("ann@x.io")]));  // [ 201, 201 ]
console.log(await User.countDocuments(), "accounts");  // 2 accounts
// Trade-off: gives a nice message in the normal case, but guarantees nothing.
```

#### 2. A Unique Index Decides **The database guarantees it**

Just create the account. The index accepts the first and refuses the second. Translate error code 11000 into 409.

```javascript
// Approach: let the database refuse duplicates and catch the error.
import { freshMongoose } from "./lab.js";
const mongoose = await freshMongoose();
const schema = new mongoose.Schema({ email: { type: String, unique: true, lowercase: true, trim: true } });
const User = mongoose.model("User", schema);
await User.init();  // wait until the index exists

const signUp = async (email) => {
    try {
        await User.create({ email });
        return 201;
    } catch (error) {
        if (error.code === 11000) return 409;
        throw error;
    }
};
console.log((await Promise.all([signUp("ann@x.io"), signUp(" Ann@X.io")])).sort());  // [ 201, 409 ]
console.log(await User.countDocuments(), "account");  // 1 account
// Trade-off: the error arrives late, after the other checks. The guarantee is worth it.
```

> **Interactive animation:** `q-unique-email`

2. The update saved an impossible price. Why did the schema not stop it?

```text
price: { type: Number, min: 0 }
await Book.updateOne({ _id }, { price: -5 });   // no error, price is now -5
```

#### 1. Know Which Path Runs the Rules **save() yes, updateOne() no**

Validation belongs to documents. `create` and `save` have the complete document and check it. `updateOne` sends an instruction directly to the database, so Mongoose only converts types. Switch the check on with `runValidators`.

```javascript
// Approach: the same change on three paths.
import { freshMongoose } from "./lab.js";
const mongoose = await freshMongoose();
const Book = mongoose.model("Book", new mongoose.Schema({ price: { type: Number, min: 0 } }));
const { _id } = await Book.create({ price: 9 });

await Book.updateOne({ _id }, { price: -5 });
console.log("updateOne:", (await Book.findById(_id)).price);  // updateOne: -5

const attempt = (promise) => promise.then(() => "saved", (error) => error.name);
console.log("with validators:", await attempt(Book.updateOne({ _id }, { price: -6 }, { runValidators: true })));
// with validators: ValidationError

const book = await Book.findById(_id);
book.price = -7;
console.log("save:", await attempt(book.save()));  // save: ValidationError
// Trade-off: mongoose.set("runValidators", true) switches it on everywhere. Do that on day one.
```

<a id="12-embed-reference"></a>

## 12. Modelling Relationships: Embed or Reference

### Theory

- **Embed** `Inside the document` <!-- great -->
- **Reference** `Store only the _id` <!-- good -->
- **Question 1** `Read together?` <!-- great -->
- **Question 2** `Can it grow for ever?` <!-- ok -->

In a relational database you split the data first and think about queries later. In MongoDB it is the other way round: **look at your screens first**, then store together what is shown together. There are two tools. **Embedding** puts data inside the document. **Referencing** stores the `_id` of another document, like a phone number.

1. **Embed what is read together and belongs to only one parent.** The lines of an order, the address of a delivery.
2. **Reference what lives its own life or is shared.** The customer of an order, the author of many books.
3. **Never embed a list without an upper limit.** A document may have 16 MB, and long arrays are slow much earlier.
4. **Copy what must not change later.** An order keeps the price of that day, even if the book gets more expensive.
5. **Keep a small copy of what you always show.** The author's name inside the book saves a second query. The rest of the author stays in its own document.

```javascript
import { freshDb } from "./lab.js";
const db = await freshDb();

await db.collection("customers").insertOne({ _id: "ann", name: "Ann", email: "ann@x.io" });
await db.collection("orders").insertOne({
    _id: "o1",
    customerId: "ann",                                   // reference: Ann changes on her own
    address: { street: "Elm 4", city: "Bonn" },          // embedded: the address of this delivery
    lines: [                                             // embedded: useless without the order
        { bookId: "dune", title: "Dune", cents: 950, qty: 2 },   // price copied on purpose
        { bookId: "emma", title: "Emma", cents: 700, qty: 1 },
    ],
});

const order = await db.collection("orders").findOne({ _id: "o1" });  // one query, a complete invoice
console.log(order.address.city, order.lines.reduce((sum, l) => sum + l.cents * l.qty, 0));  // Bonn 2600
```

#### One to Few, One to Many, One to Millions

```text
Example 1: How many are on the other side?

  few (1-20)         a person and their addresses      embed the list
  many (100s)        an author and their books         book.authorId  ->  authors
  very many          a book and its 50,000 reviews     review.bookId  ->  books
                                                       + newest 3 reviews copied into the book
  many to many       books and wishlists               a list of ids on the shorter side
```

#### Following a Reference with populate

Mongoose can replace a stored ID with the document behind it. This is called **populate**. It is a *second query*, not magic.

```javascript
import { freshMongoose } from "./lab.js";
const mongoose = await freshMongoose();
const { Schema } = mongoose;

const Author = mongoose.model("Author", new Schema({ name: String, born: Number }));
const Book = mongoose.model("Book", new Schema({ title: String, author: { type: Schema.Types.ObjectId, ref: "Author" } }));

const herbert = await Author.create({ name: "Frank Herbert", born: 1920 });
await Book.create({ title: "Dune", author: herbert._id });

const plain = await Book.findOne({ title: "Dune" });
const full = await Book.findOne({ title: "Dune" }).populate("author", "name");
console.log(plain.author instanceof mongoose.Types.ObjectId, full.author.name, full.author.born);
// true Frank Herbert undefined
```

> **Analogy** 🎬
>
> **Picture it — a suitcase or a phone number**
>
> Embedding is packing something into the suitcase: it is always with you, but the suitcase gets heavier. Referencing is writing down a phone number: light, but you must call to learn more. Pack the toothbrush. Do not pack the whole family.

> **Interactive animation:** `mern-embed-reference`

#### When to Use It & How to Approach Problems with It

1. **Write down the screens first.** For each screen, list the data it shows. Data on the same screen wants to be in the same document.
2. **Ask four questions for each relationship.** Read together? Grows without limit? Changes on its own? Needed on its own?
3. **Two "yes" for embedding and no danger of growth?** Embed. Otherwise reference.
4. **Unsure?** Start with a reference. You can add a small copy later.

- **Strength — Embedding.** One read and one atomic write for the whole thing.
- **Strength — Referencing.** Small documents and no duplicates to update.
- **Weakness — Copies grow old.** If the author changes the name, you must update the copies, or accept the old name.
- **Weakness — References cost trips.** Ten references on one page can mean ten more queries.

> **Warning**
>
> MongoDB does not check references. If you delete an author, the books still point to them. Decide what happens: forbid the deletion, delete the books, or set the field to `null`.

> **Interview**
>
> "Embed or reference?" Never answer with one word. Say: "It depends on how the data is read and how it grows", and then go through the four questions with the example.

### Questions

1. Where do the comments of a popular post belong?

```text
A post usually has 5 comments. A famous one has 80,000.
The page shows the post and the newest 3 comments, with a "show more" button.
```

#### 1. Embed All of Them **Grows without limit**

For most posts this is perfect. For the famous one, each new comment makes the document larger, and each page view reads all 80,000 to show 3.

```javascript
// Approach: measure the size of the document as comments arrive.
import { calculateObjectSize } from "bson";

const comment = { by: "ann", text: "x".repeat(200), at: new Date() };
for (const n of [5, 1000, 80000]) {
    const size = calculateObjectSize({ title: "Post", comments: Array(n).fill(comment) });
    console.log(n, "comments:", (size / 1024 / 1024).toFixed(2), "MB");
}
// 5 comments: 0.00 MB
// 1000 comments: 0.23 MB
// 80000 comments: 18.83 MB
// Trade-off: great for 5, impossible for 80,000. The limit is 16 MB.
```

#### 2. Reference Plus a Small Copy **Fast page, no limit**

Each comment is its own document with a `postId`. The post keeps only the newest three and a counter. The page needs one query, and "show more" reads the comment collection. This is the **subset pattern** ([topic 27](#27-schema-patterns)).

```javascript
// Approach: write the comment, then refresh the little copy inside the post.
import { freshDb } from "./lab.js";
const db = await freshDb();
await db.collection("posts").insertOne({ _id: "p1", title: "Post", commentCount: 0, latest: [] });

async function addComment(postId, by, text) {
    await db.collection("comments").insertOne({ postId, by, text });
    await db.collection("posts").updateOne({ _id: postId }, {
        $inc: { commentCount: 1 },
        $push: { latest: { $each: [{ by, text }], $position: 0, $slice: 3 } },  // newest first, keep 3
    });
}
for (const n of [1, 2, 3, 4, 5]) await addComment("p1", "ann", `no. ${n}`);

const post = await db.collection("posts").findOne();
console.log(post.commentCount, post.latest.map((c) => c.text));  // 5 [ 'no. 5', 'no. 4', 'no. 3' ]
console.log(await db.collection("comments").countDocuments({ postId: "p1" }));  // 5
// Trade-off: two writes per comment. If the second one fails, the copy is out of date (see topic 28).
```

> **Interactive animation:** `q-comments`

2. Yesterday's order shows today's price

```text
orders: { lines: [{ bookId: "dune", qty: 1 }] }
The invoice page looks up the price in the books collection.
Then the shop raises the price of Dune from 9.50 to 12.00.
```

#### 1. Separate Facts from Current Values **Copy at the time of purchase**

"The price of Dune" and "the price Ann paid" are two different facts. The first one changes. The second one is history and must never change. Copy it into the order.

```javascript
// Approach: the server copies title and price when the order is created.
const books = { dune: { title: "Dune", cents: 950 } };

const createOrder = (lines) => ({
    lines: lines.map(({ bookId, qty }) => ({ bookId, qty, title: books[bookId].title, cents: books[bookId].cents })),
});
const order = createOrder([{ bookId: "dune", qty: 2 }]);
books.dune.cents = 1200;  // the price goes up

const byLookup = order.lines.reduce((sum, l) => sum + books[l.bookId].cents * l.qty, 0);
const byCopy = order.lines.reduce((sum, l) => sum + l.cents * l.qty, 0);
console.log({ byLookup, byCopy });  // { byLookup: 2400, byCopy: 1900 }
// Trade-off: the data exists twice. Here that is not duplication, it is history.
```

- **Tip:** the same is true for the delivery address, the tax rate and the text of the terms that the customer accepted.

<a id="unit-4"></a>

## Unit 4 — Joining It Together

React meets the API: load data, send forms, log in, and put everything online. At the end of this unit you have a complete app.

---

<a id="13-react-essentials"></a>

## 13. React Essentials for MERN

### Theory

- **Component** `A function that returns UI` <!-- great -->
- **State** `useState` <!-- great -->
- **Loading Data** `An effect or TanStack Query` <!-- good -->
- **Full Course** `React Stack` <!-- ok -->

This topic is a short version of what a MERN app needs from React. The [React Stack course](../react-stack/react-stack-course.html) explains each part in depth. **React** draws the screen from data: you change the data, and React changes the page.

1. **A component is a function that returns JSX.** JSX looks like HTML and lives inside JavaScript.
2. **Props come from the parent.** A component reads them and never changes them.
3. **State belongs to one component.** `const [value, setValue] = useState(start)`. Calling `setValue` draws the component again.
4. **Never change state in place.** Create a new array or object: `setBooks([...books, newBook])`.
5. **Lists need keys.** Use the `id` from the database, not the position.

```jsx
import { useState } from "react";
import { render, screen, user, text } from "./ui.js";

function BookRow({ book, onBuy }) {
    return (
        <li>
            {book.title} ({book.stock}){" "}
            <button disabled={book.stock === 0} onClick={() => onBuy(book.id)}>Buy {book.title}</button>
        </li>
    );
}

function Shop() {
    const [books, setBooks] = useState([{ id: "dune", title: "Dune", stock: 1 }, { id: "emma", title: "Emma", stock: 4 }]);
    const buy = (id) => setBooks((list) => list.map((b) => (b.id === id ? { ...b, stock: b.stock - 1 } : b)));
    return <ul>{books.map((b) => <BookRow key={b.id} book={b} onBuy={buy} />)}</ul>;
}

render(<Shop />);
await user.click(screen.getByText("Buy Dune"));
console.log(text(), screen.getByText("Buy Dune").disabled);  // Dune (0) Buy DuneEmma (4) Buy Emma true
```

#### Four States of Every Data Screen

Data from the server is not there on the first drawing. So each screen that loads something has four faces. Design all four.

```text
Example 1: The same list, four situations

  loading     a grey placeholder, no jump when the data arrives
  error       "Could not load the books"  [Try again]
  empty       "No books yet"              [Add the first one]
  success     Dune, Emma, Ubik ...
```

```jsx
import { useEffect, useState } from "react";
import { render, screen, text } from "./ui.js";

function useBooks(load) {
    const [state, setState] = useState({ status: "loading", books: [] });
    useEffect(() => {
        const controller = new AbortController();
        load(controller.signal)
            .then((books) => setState({ status: "success", books }))
            .catch((error) => { if (error.name !== "AbortError") setState({ status: "error", books: [] }); });
        return () => controller.abort();  // the user left the page: stop the request
    }, [load]);
    return state;
}

function BookList({ load }) {
    const { status, books } = useBooks(load);
    if (status === "loading") return <p>Loading...</p>;
    if (status === "error") return <p role="alert">Could not load the books</p>;
    if (books.length === 0) return <p>No books yet</p>;
    return <ul>{books.map((b) => <li key={b.id}>{b.title}</li>)}</ul>;
}

const loadOk = async () => [{ id: 1, title: "Dune" }];
const { unmount } = render(<BookList load={loadOk} />);
console.log(text());  // Loading...
await screen.findByText("Dune");
console.log(text());  // Dune
unmount();

render(<BookList load={async () => { throw new Error("500"); }} />);
console.log((await screen.findByRole("alert")).textContent);  // Could not load the books
```

> **Analogy** 🎬
>
> **Picture it — a scoreboard**
>
> The board shows the current numbers. Nobody paints a new board after a goal. Somebody changes the number, and the board follows. State is the number, and JSX is the board.

> **Interactive animation:** `mern-four-states`

#### When to Use It & How to Approach Problems with It

1. **New screen?** Ask: which data can change, and what does the page look like for each value?
2. **Data from the server?** Use TanStack Query instead of your own effect. It handles caching, repeated requests and races ([topic 41](#41-client-cache)).
3. **Two components need the same state?** Move it to their common parent.

- **Strength — The screen follows the data.** You cannot forget to update a part of it.
- **Strength — Small pieces.** `BookRow` can be used in the shop, the cart and the wishlist.
- **Weakness — First load.** The browser downloads JavaScript before it shows data ([topic 45](#45-monorepo) compares alternatives).

> **Warning**
>
> React shows text safely: `<p>{comment}</p>` never runs HTML from a user. `dangerouslySetInnerHTML` switches this protection off ([topic 39](#39-security)).

> **Key idea**
>
> Server data in the browser is a **copy**. The original is in the database and may already have changed.

### Questions

1. The list does not update after adding a book

```text
function add(book) {
    books.push(book);
    setBooks(books);
}
```

#### 1. Give React a New Array **New reference, new drawing**

React compares the old and the new value with `Object.is`. `push` changes the same array, so for React nothing is new. Create a new array instead.

```jsx
// Approach: click both buttons and see which one changes the page.
import { useState } from "react";
import { render, screen, user } from "./ui.js";

function Shelf() {
    const [books, setBooks] = useState(["Dune"]);
    return (
        <>
            <p data-testid="list">{books.join(", ")}</p>
            <button onClick={() => { books.push("Emma"); setBooks(books); }}>push</button>
            <button onClick={() => setBooks([...books, "Ubik"])}>new array</button>
        </>
    );
}

render(<Shelf />);
await user.click(screen.getByText("push"));
console.log(screen.getByTestId("list").textContent);  // Dune
await user.click(screen.getByText("new array"));
console.log(screen.getByTestId("list").textContent);  // Dune, Emma, Ubik
// Trade-off: a copy per change. For lists on a screen this costs nothing you would notice.
```

- **Tip:** in the second line, "Emma" suddenly appears. The changed array was hidden there all the time. That is why such bugs look random.

2. Fast typing shows the results of an old search

```text
User types "du", then "dune".
Request 1 (du) takes 60 ms, request 2 (dune) takes 10 ms.
```

#### 1. Show Whatever Arrives **The slow answer wins**

Answers do not have to arrive in the order of the questions. The old answer comes last and overwrites the new one.

```javascript
// Approach: write every answer into the state.
import { sleep } from "./lab.js";
const search = async (text) => { await sleep(text === "du" ? 60 : 10); return `results for ${text}`; };

let shown = "";
const onType = async (text) => { shown = await search(text); };
await Promise.all([onType("du"), onType("dune")]);
console.log(shown);  // results for du
// Trade-off: works with a fast network. Your users have a slow one.
```

#### 2. Cancel the Previous Request **Only the newest counts**

Before a new request starts, abort the old one. In React, this belongs into the cleanup function of the effect, as in the example above.

```javascript
// Approach: one AbortController per request.
import { setTimeout as delay } from "node:timers/promises";
const search = async (text, signal) => {
    await delay(text === "du" ? 60 : 10, null, { signal });  // fetch(url, { signal }) works the same way
    return `results for ${text}`;
};

let shown = "";
let current;
const onType = async (text) => {
    current?.abort();
    current = new AbortController();
    try { shown = await search(text, current.signal); }
    catch (error) { console.log(text, "->", error.name); }
};
await Promise.all([onType("du"), onType("dune")]);
// du -> AbortError
console.log(shown);  // results for dune
// Trade-off: the server may still do the old work. Waiting 200 ms before searching (debounce) saves it.
```

> **Interactive animation:** `q-search-race`

<a id="14-calling-api"></a>

## 14. Connecting React to the API: fetch, Proxy & CORS

### Theory

- **Development** `Vite proxy for /api` <!-- great -->
- **Production** `One origin if possible` <!-- great -->
- **Other Origin** `CORS headers` <!-- ok -->
- **Trap** `fetch does not fail on 404` <!-- bad -->

React calls the API with `fetch`. In development there is a catch: the page comes from port 5173 and the API lives on port 3000. For the browser these are two different **origins**. An origin is protocol + host + port. By default, a page may not read answers from another origin. This rule is called the **same-origin policy**, and **CORS** is the way in which a server allows exceptions.

1. **The simplest solution is to have only one origin.** In development, Vite passes `/api` on to Express. In production, one server delivers both.
2. **CORS is a permission from the server, enforced by the browser.** `curl` and other servers ignore it. It protects your *users*, not your API.
3. **Preflight:** before a request with JSON or `DELETE`, the browser asks with `OPTIONS` whether it is allowed.
4. **`fetch` rejects only if there is no answer at all.** A 404 or 500 is an answer. You must check `response.ok`.
5. **Cookies across origins** need two settings: `credentials: "include"` in the browser and `credentials: true` on the server.

```javascript
// client/vite.config.js - the browser only ever sees localhost:5173
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],
    server: { proxy: { "/api": "http://localhost:3000" } },
});
```

#### One Small API Client

Do not write `fetch` with all its options in every component. One function knows the base address, JSON, and how your API reports errors.

```javascript
import express from "express";
import { listen } from "./lab.js";

const app = express();
app.use(express.json());
app.get("/api/books", (req, res) => res.json([{ id: "dune" }]));
app.post("/api/books", (req, res) => res.status(400).json({ error: "Invalid input", fields: { title: "Title is required" } }));
const { url } = await listen(app);

// client/src/api.js  (in the browser, base is "/api")
const base = url + "/api";

class ApiError extends Error {
    constructor(status, body) {
        super(body?.error ?? `Request failed (${status})`);
        Object.assign(this, { status, fields: body?.fields ?? {} });
    }
}

async function api(path, { body, ...options } = {}) {
    const response = await fetch(base + path, {
        ...options,
        headers: body ? { "Content-Type": "application/json" } : {},
        body: body ? JSON.stringify(body) : undefined,
    });
    const data = response.status === 204 ? null : await response.json().catch(() => null);
    if (!response.ok) throw new ApiError(response.status, data);
    return data;
}

console.log(await api("/books"));  // [ { id: 'dune' } ]
try {
    await api("/books", { method: "POST", body: { title: "" } });
} catch (error) {
    console.log(error.status, error.message, error.fields);
}
// 400 Invalid input { title: 'Title is required' }
```

#### CORS, When You Really Need It

```text
Example 1: shop.example calls api.example

  Browser                                     api.example
  OPTIONS /books                        -->
    Origin: https://shop.example
    Access-Control-Request-Method: POST
                                        <--   204
                                              Access-Control-Allow-Origin: https://shop.example
                                              Access-Control-Allow-Methods: POST
  POST /books                           -->   the real request
                                        <--   201 + Access-Control-Allow-Origin again
```

```javascript
import express from "express";
import cors from "cors";
import { call } from "./lab.js";

const app = express();
app.use(cors({ origin: ["https://shop.example"], credentials: true, maxAge: 600 }));
app.get("/books", (req, res) => res.json(["Dune"]));

for (const Origin of ["https://shop.example", "https://evil.example"]) {
    const response = await call(app, "GET /books", null, { Origin });
    console.log(Origin, response.status, response.headers.get("access-control-allow-origin"));
}
// https://shop.example 200 https://shop.example
// https://evil.example 200 null
```

Look at the second line: the server answered with 200. It is the *browser* that hides the answer from the page, because the permission is missing.

> **Analogy** 🎬
>
> **Picture it — a gatekeeper who works for the visitor**
>
> CORS is not a lock on your house. It is a careful assistant of the visitor: "This page wants to read letters from your bank. Did the bank agree?" Someone who comes without the assistant, such as `curl`, is not stopped. Your lock is the login check.

> **Interactive animation:** `mern-proxy-cors`

#### When to Use It & How to Approach Problems with It

1. **Development?** Use the proxy. You do not need the `cors` package at all.
2. **Production?** Deliver the client and `/api` from the same domain ([topic 17](#17-deploy)). Cookies become simple too.
3. **A public API or a separate domain?** Use `cors` with an exact list of origins.
4. **"Blocked by CORS policy", but it worked yesterday?** Look at the status of the request. A server that crashes answers without CORS headers, so a normal 500 looks like a CORS error.

- **Strength — One origin.** No preflight, simple cookies, fewer surprises.
- **Strength — One API client.** Errors look the same everywhere.
- **Weakness — CORS errors tell you little.** The console hides the reason from JavaScript on purpose.

> **Warning**
>
> Never answer with whatever `Origin` was sent, combined with `credentials: true`. Then every website can read data in the name of your logged-in users.

> **Interview**
>
> "Does CORS protect my API?" No. It lets the browser protect the user. Requests from outside a browser do not care about it.

### Questions

1. The page shows "Saved!", but nothing was saved

```text
try {
    await fetch("/api/books", { method: "POST", body: JSON.stringify(book) });
    showMessage("Saved!");
} catch { showMessage("Error"); }
```

#### 1. Check the Answer **response.ok**

There are two mistakes. A 400 does not throw, so "Saved!" always appears. And without the `Content-Type` header, Express does not parse the body, so the server always answers 400.

```javascript
// Approach: repeat the call and look at both problems.
import express from "express";
import { listen } from "./lab.js";

const app = express();
app.use(express.json());
app.post("/api/books", (req, res) => (req.body?.title ? res.sendStatus(201) : res.status(400).json({ error: "no title" })));
const { url } = await listen(app);

const body = JSON.stringify({ title: "Dune" });
const wrong = await fetch(url + "/api/books", { method: "POST", body });
console.log(wrong.status, wrong.ok, "- no exception");  // 400 false - no exception

const right = await fetch(url + "/api/books", { method: "POST", body, headers: { "Content-Type": "application/json" } });
console.log(right.status, right.ok);  // 201 true
// Trade-off: none. Put both into one API client, and nobody can forget them again.
```

2. "Blocked by CORS policy" only for DELETE, while GET works

```text
Server: res.set("Access-Control-Allow-Origin", "http://localhost:5173") in app.get and app.delete
```

#### 1. Remember the Question Before the Request **Preflight**

`GET` is a "simple" request and goes out directly. Before `DELETE`, the browser first sends `OPTIONS`. Your app has no answer with permissions for that, so the real request is never sent.

```javascript
// Approach: send the question of the browser by hand, before and after the fix.
import express from "express";
import cors from "cors";
import { call } from "./lab.js";

const ask = { Origin: "http://localhost:5173", "Access-Control-Request-Method": "DELETE" };
const allowed = async (app) => (await call(app, "OPTIONS /books/1", null, ask)).headers.get("access-control-allow-methods");

const byHand = express();
byHand.delete("/books/:id", (req, res) => res.set("Access-Control-Allow-Origin", "http://localhost:5173").sendStatus(204));
console.log("by hand:", await allowed(byHand));  // by hand: null

const withCors = express();
withCors.use(cors({ origin: "http://localhost:5173" }));  // above the routes, for all methods
console.log("with cors:", await allowed(withCors));  // with cors: GET,HEAD,PUT,PATCH,POST,DELETE
// Trade-off: a preflight is an extra trip. maxAge lets the browser remember the answer.
```

> **Interactive animation:** `q-preflight`

<a id="15-crud-feature"></a>

## 15. A Complete CRUD Feature, End to End

### Theory

- **Order** `Data, API, client, page` <!-- great -->
- **Slices** `One feature at a time` <!-- great -->
- **After a Write** `Update the list` <!-- good -->
- **Errors** `Show them at the field` <!-- good -->

Now all parts come together. A **vertical slice** is one feature that goes through all layers: the model, the routes, the API client and the component. Build one slice completely before you begin the next. You see problems early, and you always have something that works.

1. **Start with the shape of the data.** What does one review look like? Which fields are required?
2. **Then the API.** Method, path, status codes. Test it with `curl` or a REST client *before* you write React.
3. **Then the page.** List, form, delete button, and all four states.
4. **After a write, the list must change.** Either add the returned object to the state, or load the list again.
5. **Errors from the server belong to the field that caused them.**

#### The Server Half

```javascript
import express from "express";
import { z } from "zod";
import { call, freshMongoose } from "./lab.js";
const mongoose = await freshMongoose();

// models/Review.js
const Review = mongoose.model("Review", new mongoose.Schema({
    book: { type: String, required: true, index: true },
    stars: { type: Number, required: true, min: 1, max: 5 },
    text: { type: String, default: "" },
}));

// routes/reviews.js
const NewReview = z.object({ stars: z.number().int().min(1).max(5), text: z.string().trim().max(500).default("") });
const show = (r) => ({ stars: r.stars, text: r.text });

const reviews = express.Router({ mergeParams: true });  // so that :bookId is visible here
reviews.get("/", async (req, res) => {
    const list = await Review.find({ book: req.params.bookId }).sort({ _id: -1 }).limit(20).lean();
    res.json(list.map(show));
});
reviews.post("/", async (req, res) => {
    const input = NewReview.safeParse(req.body);
    if (!input.success) return res.status(400).json({ error: "Invalid input", field: input.error.issues[0].path[0] });
    const review = await Review.create({ ...input.data, book: req.params.bookId });
    res.status(201).json(show(review));
});

const app = express();
app.use(express.json());
app.use("/api/books/:bookId/reviews", reviews);

console.log(await call(app, "POST /api/books/dune/reviews", { stars: 5, text: "Great" }));
// { status: 201, body: { stars: 5, text: 'Great' } }
console.log(await call(app, "POST /api/books/dune/reviews", { stars: 9 }));
// { status: 400, body: { error: 'Invalid input', field: 'stars' } }
console.log((await call(app, "GET /api/books/dune/reviews")).body);  // [ { stars: 5, text: 'Great' } ]
```

#### The Browser Half

This example starts a real Express server and lets React talk to it. Only the database is replaced by an array to keep it short.

```jsx
import express from "express";
import { useEffect, useState } from "react";
import { listen } from "./lab.js";
import { render, screen, user } from "./ui.js";

const saved = [{ id: 1, stars: 4, text: "Good" }];
const app = express();
app.use(express.json());
app.get("/reviews", (req, res) => res.json(saved));
app.post("/reviews", (req, res) => {
    if (!req.body.text) return res.status(400).json({ error: "Please write something" });
    saved.push({ id: saved.length + 1, ...req.body });
    res.status(201).json(saved.at(-1));
});
const { url } = await listen(app);

function Reviews() {
    const [reviews, setReviews] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => { fetch(url + "/reviews").then((r) => r.json()).then(setReviews); }, []);

    async function add(formData) {
        const response = await fetch(url + "/reviews", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ stars: 5, text: formData.get("text") }),
        });
        const data = await response.json();
        if (!response.ok) return setError(data.error);
        setError("");
        setReviews((list) => [...list, data]);  // use what the server returned: it has the id
    }

    if (!reviews) return <p>Loading...</p>;
    return (
        <>
            <ul>{reviews.map((r) => <li key={r.id}>{r.text}</li>)}</ul>
            <form action={add}>
                <input name="text" aria-label="Your review" />
                <button>Send</button>
                {error && <p role="alert">{error}</p>}
            </form>
        </>
    );
}

render(<Reviews />);
await screen.findByText("Good");
await user.click(screen.getByText("Send"));
console.log((await screen.findByRole("alert")).textContent);  // Please write something

await user.type(screen.getByLabelText("Your review"), "Loved it");
await user.click(screen.getByText("Send"));
await screen.findByText("Loved it");
console.log(screen.getAllByRole("listitem").map((li) => li.textContent), saved.length);
// [ 'Good', 'Loved it' ] 2
```

> **Analogy** 🎬
>
> **Picture it — a slice of cake**
>
> You can bake all the bottom layers first, then all the cream, then all the icing. For weeks nobody can eat anything. Or you cut one narrow slice through all layers. It is small, but it is cake.

> **Interactive animation:** `mern-crud-slice`

#### When to Use It & How to Approach Problems with It

1. **New feature?** Write one sentence: "A customer can add a review to a book." Then build data, API, client and page for exactly that.
2. **Something fails in the middle?** Test each layer alone: mongosh, then curl, then the page.
3. **Load again or change the state?** Changing the state is faster. Loading again is always correct. TanStack Query makes loading again so cheap that it is the better default ([topic 41](#41-client-cache)).

- **Strength — You see results early.** After one day, one thing really works.
- **Strength — Problems appear while they are small.** A bad data shape hurts after one feature, not after ten.
- **Weakness — Some repetition.** The second slice shows you what is worth sharing. Extract it then, not before.

> **Tip**
>
> Use the same names in all layers. If the field is called `stars` in MongoDB, `rating` in the API and `score` in React, each bug takes three times as long.

### Questions

1. The deleted review comes back after a reload

```text
async function remove(id) {
    setReviews(reviews.filter((r) => r.id !== id));
    fetch(`/api/reviews/${id}`, { method: "DELETE" });
}
```

#### 1. Change the Page First and Hope **Page and database differ**

The row disappears at once, which feels fast. But nobody looks at the answer. If the server says 403, the page tells a lie until the next reload.

```javascript
// Approach: ignore the answer of the server.
let page = ["Good", "Bad"];
const database = ["Good", "Bad"];
const server = async () => ({ ok: false, status: 403 });

page = page.filter((r) => r !== "Bad");
await server();
console.log({ page, database });  // { page: [ 'Good' ], database: [ 'Good', 'Bad' ] }
// Trade-off: feels instant, but the page may show something that is not true.
```

#### 2. Wait for the Answer, or Undo **Always true in the end**

Either wait for the answer and remove the row then. Or remove it at once, but keep the old list and restore it if the server refuses. The second way is called an **optimistic update**.

```javascript
// Approach: remember the old state, and go back if it fails.
let page = ["Good", "Bad"];
const server = async () => ({ ok: false, status: 403 });

async function remove(text) {
    const before = page;
    page = page.filter((r) => r !== text);
    const response = await server();
    if (!response.ok) {
        page = before;
        return `Could not delete (${response.status})`;
    }
}
console.log(await remove("Bad"), page);  // Could not delete (403) [ 'Good', 'Bad' ]
// Trade-off: more code. For a delete button, waiting 100 ms with a disabled button is often good enough.
```

> **Interactive animation:** `q-delete-returns`

2. Two users edit the same book. The first change disappears

```text
Ann opens the edit form (price 9). Bob opens it too (price 9).
Ann saves the title. Bob saves the price, and his form also sends the old title.
```

#### 1. Send Only What Changed **Fewer collisions**

With `PATCH`, the form sends only the changed fields. Ann's title and Bob's price no longer touch each other. If both change the *same* field, the last one still wins.

```javascript
// Approach: compare the form with the loaded book.
const loaded = { title: "Dun", price: 9 };
const changed = (before, after) => Object.fromEntries(Object.entries(after).filter(([k, v]) => v !== before[k]));

const inDatabase = { ...loaded };
Object.assign(inDatabase, changed(loaded, { title: "Dune", price: 9 }));  // Ann
Object.assign(inDatabase, changed(loaded, { title: "Dun", price: 8 }));   // Bob
console.log(inDatabase);  // { title: 'Dune', price: 8 }
// Trade-off: does not notice when both change the same field.
```

#### 2. Check a Version Number **409 instead of silent loss**

Each document has a version. The form sends back the version that it loaded. The update matches only if nobody else has saved since then. This is called **optimistic locking**.

```javascript
// Approach: the version is part of the filter and grows with each save.
import { freshDb } from "./lab.js";
const books = (await freshDb()).collection("books");
await books.insertOne({ _id: "dune", title: "Dun", version: 1 });

async function save(id, version, fields) {
    const result = await books.updateOne({ _id: id, version }, { $set: fields, $inc: { version: 1 } });
    return result.modifiedCount === 1 ? 200 : 409;
}
console.log("Ann", await save("dune", 1, { title: "Dune" }));  // Ann 200
console.log("Bob", await save("dune", 1, { title: "DUNE!" }));  // Bob 409
console.log(await books.findOne());  // { _id: 'dune', title: 'Dune', version: 2 }
// Trade-off: Bob must load the new version and decide again. But nothing is lost in silence.
```

<a id="16-login"></a>

## 16. Login Basics: Password Hashes & Session Cookies

### Theory

- **Password** `Store only a slow hash` <!-- great -->
- **Proof** `Random session id in a cookie` <!-- great -->
- **Cookie** `HttpOnly, Secure, SameSite` <!-- great -->
- **Never** `Tokens in localStorage` <!-- bad -->

HTTP forgets everything, so after the login the browser needs a **proof** that it can show with each request. The classic and still best way for a web app is a **session**: the server creates a long random number, stores it with the user's ID, and sends it to the browser in a **cookie**. The browser returns the cookie automatically.

1. **Never store the password.** Store a **hash**, a fingerprint that cannot be turned back. At login, hash again and compare.
2. **The hash must be slow and salted.** `scrypt` or Argon2id, not SHA-256. The **salt** is a random value per user, so equal passwords get different hashes.
3. **`HttpOnly`**: JavaScript cannot read the cookie, so an injected script cannot steal it.
4. **`Secure`**: only over HTTPS. **`SameSite=Lax`**: other websites cannot send it along with their `POST` requests.
5. **Logout deletes the session on the server.** Then a stolen cookie is worthless too.

```javascript
import { randomBytes, scrypt as scryptCb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
const scrypt = promisify(scryptCb);
const OPTIONS = { N: 2 ** 17, r: 8, p: 1, maxmem: 256 * 2 ** 20 };  // slow on purpose

async function hashPassword(password) {
    const salt = randomBytes(16);
    const hash = await scrypt(password, salt, 32, OPTIONS);
    return `${salt.toString("hex")}:${hash.toString("hex")}`;
}

async function checkPassword(password, stored) {
    const [salt, hash] = stored.split(":").map((part) => Buffer.from(part, "hex"));
    return timingSafeEqual(hash, await scrypt(password, salt, 32, OPTIONS));
}

const stored = await hashPassword("correct horse");
console.log(stored.length, stored === (await hashPassword("correct horse")));  // 97 false
console.log(await checkPassword("correct horse", stored), await checkPassword("wrong", stored));
// true false
```

#### Login, Session, Logout

```javascript
import express from "express";
import cookieParser from "cookie-parser";
import { randomBytes } from "node:crypto";
import { call, freshDb } from "./lab.js";
const db = await freshDb();
const sessions = db.collection("sessions");
await sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });  // MongoDB deletes old ones

const COOKIE = { httpOnly: true, secure: true, sameSite: "lax", maxAge: 7 * 24 * 3600 * 1000 };
const checkLogin = async ({ email, password }) => (email === "ann@x.io" && password === "correct horse" ? "ann" : null);

const app = express();
app.use(express.json(), cookieParser());

app.use(async (req, res, next) => {  // who is asking?
    const id = req.cookies.sid;
    const session = id && (await sessions.findOne({ _id: id, expiresAt: { $gt: new Date() } }));
    if (session) req.userId = session.userId;
    next();
});
app.post("/login", async (req, res) => {
    const userId = await checkLogin(req.body);
    if (!userId) return res.status(401).json({ error: "Email or password is wrong" });
    const sid = randomBytes(32).toString("base64url");  // always a new id at login
    await sessions.insertOne({ _id: sid, userId, expiresAt: new Date(Date.now() + COOKIE.maxAge) });
    res.cookie("sid", sid, COOKIE).json({ userId });
});
app.post("/logout", async (req, res) => {
    await sessions.deleteOne({ _id: req.cookies.sid });
    res.clearCookie("sid").sendStatus(204);
});
app.get("/me", (req, res) => (req.userId ? res.json({ userId: req.userId }) : res.sendStatus(401)));

const login = await call(app, "POST /login", { email: "ann@x.io", password: "correct horse" });
const [cookie, ...flags] = login.headers.get("set-cookie").split("; ");
console.log(flags.filter((f) => !f.startsWith("Expires")).join("; "));
// Max-Age=604800; Path=/; HttpOnly; Secure; SameSite=Lax
console.log((await call(app, "GET /me")).status, (await call(app, "GET /me", null, { Cookie: cookie })).body);
// 401 { userId: 'ann' }

await call(app, "POST /logout", null, { Cookie: cookie });
console.log("after logout:", (await call(app, "GET /me", null, { Cookie: cookie })).status);
// after logout: 401
```

```text
Example 1: What an attacker finds in a stolen database

  stored as            what they can do
  plain text           log in as everyone, also on other sites
  SHA-256              try billions of guesses per second
  SHA-256 + salt       still billions, one user at a time
  scrypt / Argon2id    a handful of guesses per second, each needs 128 MB of memory
```

> **Analogy** 🎬
>
> **Picture it — a cloakroom**
>
> You hand in your coat (the password check) and get a numbered tag (the session ID). The number means nothing outside. Inside, it stands for your coat. When you leave, the entry is crossed out, and an old tag brings nothing.

> **Interactive animation:** `mern-login-session`

#### When to Use It & How to Approach Problems with It

1. **A normal web app with your own server?** Sessions with cookies. Start here.
2. **Mobile apps or many services?** Access tokens such as JWT may fit better ([topic 36](#36-sessions-jwt) compares them).
3. **You do not want to handle passwords at all?** Offer "Sign in with Google" or passkeys ([topic 38](#38-oauth-passkeys)).
4. **In production?** `express-session` with `connect-mongo`, or a library such as Better Auth, does the same with fewer mistakes. Build it once yourself to understand it.

- **Strength — You can end a session at any time, on all devices.**
- **Strength — The browser does the work.** Cookies are sent automatically and kept away from scripts.
- **Weakness — One database read per request.** It is small, and Redis makes it smaller ([topic 43](#43-redis)).
- **Weakness — Cookies are sent automatically.** That is why `SameSite` and CSRF protection matter ([topic 39](#39-security)).

> **Warning**
>
> Answer the same for "unknown email" and "wrong password". Otherwise strangers can find out who has an account.

> **Tip**
>
> Limit login attempts from the first day: `rateLimit({ windowMs: 15 * 60_000, limit: 10 })` from `express-rate-limit` on `/login`.

### Questions

1. Why not simply put the login token into localStorage?

```text
localStorage.setItem("token", token);
fetch(url, { headers: { Authorization: "Bearer " + localStorage.token } });
```

#### 1. Think Like an Injected Script **localStorage is readable**

Suppose one bad script runs on your page, for example through a hacked npm package. Everything that your JavaScript can read, this script can read as well.

```javascript
// Approach: play the attacker. What can a script see?
const browser = {
    localStorage: { token: "eyJhbGciOi..." },
    cookies: [{ name: "sid", value: "8f3a...", httpOnly: true }, { name: "theme", value: "dark", httpOnly: false }],
    get documentCookie() { return this.cookies.filter((c) => !c.httpOnly).map((c) => `${c.name}=${c.value}`).join("; "); },
};
console.log("stolen from localStorage:", browser.localStorage.token);
// stolen from localStorage: eyJhbGciOi...
console.log("stolen from document.cookie:", browser.documentCookie);
// stolen from document.cookie: theme=dark
// Trade-off: the script can still send requests while the page is open. But it cannot carry the proof away.
```

> **Interactive animation:** `q-token-storage`

2. Login takes 300 ms. Can we make the hash faster?

```text
scrypt with N = 2^17 needs about 300 ms and 128 MB.
A colleague suggests SHA-256: "0.001 ms, same result".
```

#### 1. Slow for You, Impossible for Them **Work factor**

You calculate one hash per login. An attacker with a stolen database must calculate one hash *per guess*. The slowness is the protection. Compare how long a list of 100 million common passwords takes.

```javascript
// Approach: calculate the attacker's time for 100 million guesses against ONE user.
const guesses = 100_000_000;
const speed = { "SHA-256 on one GPU": 20e9, "scrypt 2^17, 100 at a time": 100 / 0.3 };

for (const [name, perSecond] of Object.entries(speed)) {
    const seconds = guesses / perSecond;
    console.log(name, "->", seconds < 1 ? `${seconds * 1000} ms` : `${(seconds / 86400).toFixed(1)} days`);
}
// SHA-256 on one GPU -> 5 ms
// scrypt 2^17, 100 at a time -> 3.5 days
// Trade-off: many logins at once need memory. Rate limits keep that under control.
```

- **Tip:** scrypt runs on Node's background threads, so it does not block other requests. There are only four by default, though.

<a id="17-deploy"></a>

## 17. Your First Deployment

### Theory

- **Client** `npm run build -> static files` <!-- great -->
- **Server** `One Node process` <!-- good -->
- **Database** `MongoDB Atlas` <!-- good -->
- **Needs** `HTTPS, env settings, a health check` <!-- good -->

**Deployment** means that your app runs on a computer that is always on and reachable by everyone. The simplest shape for a MERN app is **one origin**: Express delivers the built React files *and* the API. The database runs as a managed service such as MongoDB Atlas, which makes backups and updates for you.

1. **Build the client once.** `npm run build` creates `client/dist`: HTML, CSS and JavaScript with a fingerprint in the file name.
2. **Express serves these files**, and for every unknown path it sends `index.html`, so that React Router can take over.
3. **API routes come first.** An unknown `/api/...` address must give a JSON 404, not the HTML page.
4. **Settings come from the hosting service**, not from files: `MONGO_URL`, `SESSION_SECRET`, `NODE_ENV=production`.
5. **A health check** is an address like `/health` that says "I am alive". The hosting service restarts your app if it stops answering.

```javascript
import express from "express";
import { mkdtemp, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { call } from "./lab.js";

// Stand-in for the result of "npm run build"
const dist = await mkdtemp(path.join(os.tmpdir(), "dist-"));
await mkdir(path.join(dist, "assets"));
await writeFile(path.join(dist, "index.html"), "<div id=root></div>");
await writeFile(path.join(dist, "assets/app-a1b2.js"), "console.log(1)");

const app = express();
app.set("trust proxy", 1);                                    // the host's proxy handles HTTPS
app.get("/health", (req, res) => res.json({ ok: true }));
app.get("/api/books", (req, res) => res.json(["Dune"]));
app.use("/api", (req, res) => res.status(404).json({ error: "No such address" }));

app.use("/assets", express.static(path.join(dist, "assets"), { immutable: true, maxAge: "1y" }));
app.get("/*path", (req, res) => res.set("Cache-Control", "no-cache").sendFile(path.join(dist, "index.html")));

for (const url of ["/api/books", "/api/nope", "/books/dune", "/assets/app-a1b2.js"]) {
    const r = await call(app, `GET ${url}`);
    console.log(url, r.status, r.headers.get("content-type").split(";")[0], "|", r.headers.get("cache-control"));
}
// /api/books 200 application/json | null
// /api/nope 404 application/json | null
// /books/dune 200 text/html | no-cache
// /assets/app-a1b2.js 200 text/javascript | public, max-age=31536000, immutable
```

#### Why the Cache Settings Differ

```text
Example 1: Two kinds of files

  /assets/app-a1b2.js     the name changes when the content changes
                          -> keep it for a year, never ask again

  /index.html             the name is always the same, the content changes
                          -> ask every time (no-cache), or users keep the old app
```

#### The Steps, in Order

1. Create a cluster on **MongoDB Atlas**, a database user with a long password, and allow access from your server's address.
2. Push the code to GitHub. `.env` is not in it.
3. Create a **web service** at a host such as Render, Railway or Fly.io. Build: `npm ci && npm run build`. Start: `node src/server.js`.
4. Enter the settings, point your domain to the service, and check that HTTPS works.
5. Open the page, create an account, buy a book. Then read the log.

> **Analogy** 🎬
>
> **Picture it — moving from the test kitchen to a restaurant**
>
> In the test kitchen you cook for yourself and taste everything. In the restaurant, strangers come at any hour, the ingredients are delivered, and somebody must notice when the stove goes out. The recipes are the same. What is new is everything around them.

> **Interactive animation:** `mern-deploy`

#### When to Use It & How to Approach Problems with It

1. **First version, small team?** One service for client and API. No CORS, simple cookies.
2. **Visitors all over the world?** Put a CDN in front of the static files. The API can stay where the database is.
3. **It works locally, but not online?** Compare settings, the Node version, upper and lower case in file names, and the access list of Atlas.

- **Strength — One thing to deploy.** Client and API always fit together.
- **Strength — Managed database.** Backups and security updates are done for you.
- **Weakness — A restart interrupts requests.** [topic 49](#49-cicd) shows how to stop gracefully.
- **Weakness — One region.** The far side of the world waits longer.

> **Warning**
>
> Do not run `npm run dev` or the Vite dev server in production. It is slow, not optimised and not made to be attacked.

> **Key idea**
>
> Put the API and the database in the **same region**. A page with ten queries and 80 ms per trip needs 800 ms before it does anything.

### Questions

1. Reloading /books/dune gives 404, but clicking there works

```text
Client: React Router with the route /books/:id
Server: express.static("dist") and nothing else
```

#### 1. Who Answers This Address? **Fallback to index.html**

A click is handled by React Router inside the browser. The server is not asked at all. A reload sends `GET /books/dune` to the server, and there is no such file. Send `index.html` for all addresses that are not files and not API routes.

```javascript
// Approach: the server knows files. Everything else belongs to React.
const files = new Set(["/index.html", "/assets/app.js"]);

const withoutFallback = (url) => (files.has(url) ? url : "404");
const withFallback = (url) => {
    if (files.has(url)) return url;
    if (url.startsWith("/api/")) return "404 as JSON";
    return "/index.html";
};
console.log(withoutFallback("/books/dune"));  // 404
console.log(withFallback("/books/dune"), "|", withFallback("/api/nope"), "|", withFallback("/assets/app.js"));
// /index.html | 404 as JSON | /assets/app.js
// Trade-off: a wrong address now also gives 200. Show a "not found" page in React for it.
```

> **Interactive animation:** `q-reload-404`

2. After the release, some users see a white page

```text
Console: Failed to load module script /assets/app-a1b2.js  (404)
A reload with Ctrl+F5 helps.
```

#### 1. Follow the Old index.html **Cache headers**

These users have an old `index.html` in the cache. It asks for `app-a1b2.js`, but the new release contains only `app-c3d4.js`. So `index.html` must always be checked, and old files should stay available for a while.

```javascript
// Approach: simulate a user with a cached page.
const server = { index: "app-c3d4.js", files: new Set(["app-c3d4.js"]) };
const visit = (cachedIndex) => {
    const wanted = cachedIndex ?? server.index;
    return `${wanted} -> ${server.files.has(wanted) ? "ok" : "404, white page"}`;
};
console.log("old index.html from the cache:", visit("app-a1b2.js"));
// old index.html from the cache: app-a1b2.js -> 404, white page
console.log("no-cache, always asks:", visit());  // no-cache, always asks: app-c3d4.js -> ok
server.files.add("app-a1b2.js");  // keep the files of the last release
console.log("old tab, old files kept:", visit("app-a1b2.js"));
// old tab, old files kept: app-a1b2.js -> ok
// Trade-off: keeping old files needs a little space. Deleting them after some days is fine.
```

<a id="18-basic-recap"></a>

## 18. Basic Recap

### Theory

You now know every part of a MERN app and how they fit together. Read this list aloud. If you can explain a line, you own it. If not, go back to that topic.

#### Ten Things to Remember

1. **Three programs, two borders.** Browser, server and database only exchange messages ([topic 1](#1-what-mern-is)).
2. **Settings come from the environment** and are checked at the start ([topic 3](#3-node-essentials)).
3. **Waiting is cheap, calculating blocks everybody** ([topic 4](#4-async)).
4. **URLs are nouns, methods are verbs, status codes are honest** ([topic 5](#5-http-rest)).
5. **Middleware runs from top to bottom.** The order is part of your security ([topic 7](#7-middleware)).
6. **Check input at the door, and handle errors in one place** ([topic 8](#8-validation-errors)).
7. **Change data inside the database** with `$inc` and conditions, not with read and write ([topic 9](#9-documents-crud)).
8. **Store together what is read together,** as long as it cannot grow without limit ([topic 12](#12-embed-reference)).
9. **`fetch` does not throw on 404.** One API client solves it for the whole app ([topic 14](#14-calling-api)).
10. **Slow hashes for passwords, random IDs in HttpOnly cookies for sessions** ([topic 16](#16-login)).

#### The Whole Picture

```text
  Browser                     Server                              Database
  -------                     ------                              --------
  component                   app.js
    state                       middleware (json, session)
    effect / query   JSON     router
    form             <---->     validate (Zod)
  api.js                        handler                 BSON
                                model (Mongoose)       <---->     collections
                                error handler                     indexes
```

> **Interactive animation:** `mern-basic-map`

#### You Can Now ...

- set up a project with a client, a server and a database, and run all three on your computer;
- build an API with routes, validation and useful errors;
- store, find and change documents, and choose between embedding and referencing;
- load data into React, send forms, and show errors where they belong;
- let people sign up, log in and log out;
- put the result online.

> **Tip**
>
> Before you go on, build something small of your own with these pieces: a habit tracker, a recipe box, a book club. One finished small app teaches more than three more tutorials.

> **Key idea**
>
> The rest of the course answers one question for each part: *what happens when there are many users, much data, or something fails?*

<a id="advanced"></a>

## Advanced

What happens with many users, much data and failing parts: Node, MongoDB and Express from the inside, production-ready APIs, full-stack patterns, and running the app day and night.

<a id="unit-5"></a>

## Unit 5 — Inside Node.js

Why one thread can serve thousands of visitors, what makes it stop, and how to handle big data and heavy work without blocking anybody.

---

<a id="19-event-loop"></a>

## 19. The Event Loop in Depth

### Theory

- **Your JavaScript** `1 thread` <!-- ok -->
- **Network** `Watched by the OS` <!-- great -->
- **Files, DNS, scrypt** `Thread pool, 4 threads` <!-- good -->
- **Blocked Loop** `Everybody waits` <!-- bad -->

The **event loop** is the endless loop that Node runs in. In each round it asks: which timers are due, which answers have arrived, which connections are new? For each of these it runs your callback, from start to end, without interruption. The library behind it is called **libuv**.

1. **Run to completion.** A callback is never paused in the middle. Only `await` or the end of the function gives the thread back.
2. **Phases in a fixed order:** timers (`setTimeout`), then **poll** (network and files), then **check** (`setImmediate`), then closing connections.
3. **Microtasks go first.** After each callback, Node empties two queues before it continues: first `process.nextTick`, then finished promises.
4. **The network needs no threads.** The operating system reports which connections have data. That is why 10,000 open connections are fine.
5. **Some work uses the thread pool:** files, `dns.lookup`, `scrypt`, `zlib`. There are 4 threads by default (`UV_THREADPOOL_SIZE`).

```javascript
import { readFile } from "node:fs";

const order = [];
await new Promise((done) => {
    readFile(new URL(import.meta.url), () => {          // we are now in the poll phase
        setTimeout(() => { order.push("timeout"); done(); }, 0);
        setImmediate(() => order.push("immediate"));
        Promise.resolve().then(() => order.push("promise"));
        process.nextTick(() => order.push("nextTick"));
        order.push("sync");
    });
});
console.log(order.join(" -> "));  // sync -> nextTick -> promise -> immediate -> timeout
```

#### One Round of the Loop

```text
Example 1: What Node does in each round

     +-> timers        setTimeout, setInterval that are due
     |   poll          answers from network, database, files  <- waits here if nothing to do
     |   check         setImmediate
     +-- close         "connection closed" callbacks

  After EVERY callback:  1. all process.nextTick   2. all finished promises
```

#### Measuring a Blocked Loop

`monitorEventLoopDelay` measures how late timers are. In a healthy server the delay is a few milliseconds. If it is 200 ms, every single visitor waits at least that long.

```javascript
import { monitorEventLoopDelay } from "node:perf_hooks";
import { sleep } from "./lab.js";

const delay = monitorEventLoopDelay({ resolution: 5 });
delay.enable();
await sleep(50);
const calm = delay.max / 1e6;

const end = performance.now() + 200;
while (performance.now() < end);         // 200 ms of pure calculation
await sleep(20);
console.log("calm:", calm < 100, "| blocked for at least 150 ms:", delay.max / 1e6 > 150);
// calm: true | blocked for at least 150 ms: true
```

> **Analogy** 🎬
>
> **Picture it — a single chef**
>
> One chef cooks alone. The oven, the kettle and the dishwasher work by themselves and ring a bell when they are ready. The chef goes from bell to bell. If the chef chops onions for ten minutes, all the bells ring in vain.

> **Interactive animation:** `mern-event-loop`

#### When to Use It & How to Approach Problems with It

1. **All routes are slow at the same time, even `/health`?** The loop is blocked. Look for calculation, not for slow queries.
2. **Only one route is slow?** It is waiting for something. Look at the database.
3. **A long loop that cannot be avoided?** Split it with `await setImmediate()` from `node:timers/promises`, or move it to a worker ([topic 21](#21-workers)).
4. **Many password checks or zips at once?** The four pool threads are full. Raise `UV_THREADPOOL_SIZE` up to the number of CPU cores.

- **Strength — No locks.** Two callbacks never run at the same time, so a variable cannot change in the middle of a line.
- **Strength — Cheap connections.** Each one needs a few kilobytes, not a thread.
- **Weakness — One slow function is everybody's problem.**
- **Weakness — Races still exist.** Between two `await`s, other code runs and may change shared data.

> **Warning**
>
> The usual suspects for blocking: `JSON.parse` of many megabytes, functions that end in `Sync`, regular expressions on long input, sorting big arrays, and rendering large lists.

> **Interview**
>
> "Is `setTimeout(fn, 0)` or `setImmediate` first?" Inside an I/O callback, always `setImmediate`, because the check phase comes right after poll. In the main script the order is not guaranteed.

### Questions

1. What is the output, and why?

```text
setTimeout(() => log("A"), 0);
(async () => { log("B"); await null; log("C"); })();
process.nextTick(() => log("D"));
log("E");
```

#### 1. Sort into Three Boxes **now, microtasks, later**

Go through the lines and put each output into a box. *Now*: everything synchronous, also the part of an `async` function before the first `await`. *Microtasks*: `nextTick` before promises. *Later*: timers.

```javascript
// Approach: run it inside a callback, where the rules are the same for every module type.
const out = [];
await new Promise((done) => setImmediate(() => {
    setTimeout(() => { out.push("A"); done(); }, 0);
    (async () => { out.push("B"); await null; out.push("C"); })();
    process.nextTick(() => out.push("D"));
    out.push("E");
}));
console.log(out.join(" "));  // B E D C A
// Trade-off: knowing this order helps you to read code. Never build a feature that depends on it.
```

> **Interactive animation:** `q-order-puzzle`

2. One report makes the whole shop slow

```text
GET /report builds statistics from 5,000,000 numbers: 80 ms of calculation.
During this time /health does not answer. The hosting service thinks the server is dead.
```

#### 1. One Long Loop **Blocks everybody**

While the loop runs, nothing else can. Not even the smallest request.

```javascript
// Approach: count how often another task gets a turn during the calculation.
const work = () => { let s = 0; for (let i = 0; i < 5_000_000; i++) s += Math.sqrt(i); return Math.round(s); };

let turns = 0;
const other = setInterval(() => turns++, 1);
work();
console.log("turns for others:", turns);  // turns for others: 0
clearInterval(other);
// Trade-off: the report itself is as fast as possible, at the cost of all others.
```

#### 2. Give Way Regularly **Small portions**

Split the work into portions, and let the event loop breathe between them. The report takes a little longer, and the other visitors do not notice it.

```javascript
// Approach: after each portion, wait for setImmediate. Then waiting callbacks get their turn.
import { setImmediate as breathe } from "node:timers/promises";

async function work() {
    let s = 0;
    for (let i = 0; i < 5_000_000; i++) {
        s += Math.sqrt(i);
        if (i % 100_000 === 0) await breathe();
    }
    return Math.round(s);
}

let turns = 0;
const other = setInterval(() => turns++, 1);
await work();
console.log("others got turns:", turns > 5);  // others got turns: true
clearInterval(other);
// Trade-off: still uses the same CPU core. For seconds of work, use a worker or do it at night.
```

> **Interactive animation:** `q-give-way`

3. Two requests add to the cart, and one book is missing

```text
const cart = carts.get(userId);          // shared Map in memory
const book = await findBook(id);
carts.set(userId, [...cart, book]);
```

#### 1. Look for the await Between Read and Write **A race in one thread**

One thread does not protect you across an `await`. Both requests read the same old cart, wait, and write. The second one overwrites the first. Read *after* waiting, so that reading and writing happen without a pause in between.

```javascript
// Approach: the same two requests with the read before and after the await.
import { sleep } from "./lab.js";

async function run(add) {
    const carts = new Map([["ann", []]]);
    await Promise.all([add(carts, "dune"), add(carts, "emma")]);
    return carts.get("ann");
}
const readBefore = async (carts, id) => { const cart = carts.get("ann"); await sleep(5); carts.set("ann", [...cart, id]); };
const readAfter = async (carts, id) => { await sleep(5); const cart = carts.get("ann"); carts.set("ann", [...cart, id]); };

console.log("read before await:", await run(readBefore));  // read before await: [ 'emma' ]
console.log("read after await: ", await run(readAfter));  // read after await:  [ 'dune', 'emma' ]
// Trade-off: works in one process only. With several servers, let the database do it: $push or $inc.
```

<a id="20-streams"></a>

## 20. Streams & Backpressure

### Theory

- **Idea** `Piece by piece` <!-- great -->
- **Memory** `Constant, not the file size` <!-- great -->
- **Tool** `pipeline()` <!-- great -->
- **Danger** `Ignoring backpressure` <!-- bad -->

A **stream** handles data in small pieces (**chunks**) instead of loading everything first. Exporting a million orders, receiving a video, compressing an answer: with streams the server needs the same small amount of memory for 1 MB and for 10 GB.

1. **Three roles.** A *readable* gives data, a *writable* takes it, and a *transform* sits between and changes it.
2. **`pipeline` connects them**, passes errors on and closes everything at the end. Use it instead of `.pipe()`.
3. **Backpressure** means that a slow receiver slows down the sender. Without it, the data piles up in memory.
4. **Everything in HTTP is a stream.** `req` is readable, `res` is writable. A MongoDB cursor can be read as a stream too.
5. **`for await` reads a stream** with a normal loop. The next chunk is requested only when your loop body is done.

```javascript
import { pipeline } from "node:stream/promises";
import { Readable, Transform } from "node:stream";
import { createGzip, gunzipSync } from "node:zlib";

const orders = Readable.from(function* () { for (let i = 1; i <= 3; i++) yield { id: i, total: i * 10 }; }());

const toCsv = new Transform({
    writableObjectMode: true,  // objects come in, text goes out
    construct(done) { this.push("id;total\n"); done(); },
    transform(order, _encoding, done) { done(null, `${order.id};${order.total}\n`); },
});

const chunks = [];
await pipeline(orders, toCsv, createGzip(), async (source) => { for await (const c of source) chunks.push(c); });
console.log(gunzipSync(Buffer.concat(chunks)).toString());
// id;total
// 1;10
// 2;20
// 3;30
//
```

#### Export a Whole Collection

```javascript
import express from "express";
import { pipeline } from "node:stream/promises";
import { call, freshDb } from "./lab.js";
const orders = (await freshDb()).collection("orders");
await orders.insertMany(Array.from({ length: 5000 }, (_, i) => ({ _id: i, total: i % 100 })));

const app = express();
app.get("/orders.csv", async (req, res) => {
    res.type("text/csv").set("Content-Disposition", 'attachment; filename="orders.csv"');
    const lines = async function* (cursor) { for await (const o of cursor) yield `${o._id};${o.total}\n`; };
    await pipeline(orders.find().sort({ _id: 1 }).stream(), lines, res);
});

const { status, body } = await call(app, "GET /orders.csv");
console.log(status, body.split("\n").length - 1, "lines, the last one is", body.trim().split("\n").at(-1));
// 200 5000 lines, the last one is 4999;99
```

```text
Example 1: Backpressure is a full bucket

  readable  ==>  [ buffer 64 KB ]  ==>  writable (slow network)
                      |
        write() returns false        "I am full, please wait"
        event "drain"                "you may continue"

  pipeline() and for await listen to these signals for you.
```

> **Analogy** 🎬
>
> **Picture it — a garden hose**
>
> Loading everything is filling a swimming pool in order to water one plant. A stream is the hose. And if someone stands on it (a slow receiver), you must turn the tap down, or the hose bursts.

> **Interactive animation:** `mern-backpressure`

#### When to Use It & How to Approach Problems with It

1. **The size is unknown or large?** Uploads, exports, backups, logs: stream.
2. **A list of 20 books?** Do not stream. `toArray()` and `res.json()` are simpler.
3. **Reading a file line by line?** `readline.createInterface({ input })` with `for await`.
4. **Memory grows during an export?** Somewhere you collect: `toArray()`, `Buffer.concat` or an ignored `write()` result.

- **Strength — Constant memory, for any size.**
- **Strength — The first bytes arrive early.** The user sees the download start at once.
- **Weakness — Errors in the middle.** Status 200 has already been sent. You can only cut the connection.
- **Weakness — Harder to test and to debug than an array.**

> **Warning**
>
> `.pipe()` does not pass on errors and does not clean up. If the visitor closes the browser, files or cursors stay open. `pipeline()` handles both.

### Questions

1. The export works with 1,000 orders and crashes with 2,000,000

```text
const all = await orders.find().toArray();
res.send(all.map(toLine).join("\n"));
```

#### 1. Everything in Memory **Grows with the data**

The data exists three times: as an array of objects, as an array of lines, and as one long string. (`globalThis.gc()` starts the garbage collector. It exists only with `node --expose-gc`.)

```javascript
// Approach: measure the growth for 200,000 small orders.
globalThis.gc();
const before = process.memoryUsage().heapUsed;
const all = Array.from({ length: 200_000 }, (_, i) => ({ id: i, customer: `customer-${i}`, total: i % 100 }));
const text = all.map((o) => `${o.id};${o.customer};${o.total}`).join("\n");
const mb = (process.memoryUsage().heapUsed - before) / 1e6;
console.log(all.length, text.length > 1e6, "more than 20 MB extra:", mb > 20);
// 200000 true more than 20 MB extra: true
// Trade-off: the shortest code. Fine as long as you know the upper limit.
```

#### 2. One Row at a Time **Constant**

Read one, convert one, send one. Nothing is kept. The invariant: at each moment, only one small portion is in memory.

```javascript
// Approach: a generator keeps nothing. We watch the memory while it runs.
import { pipeline } from "node:stream/promises";
import { Writable } from "node:stream";

globalThis.gc();
const before = process.memoryUsage().heapUsed;
let count = 0, peak = 0;
const rows = function* () { for (let i = 0; i < 200_000; i++) yield { id: i, customer: `customer-${i}`, total: i % 100 }; };
const toLine = async function* (source) { for await (const o of source) yield `${o.id};${o.customer};${o.total}\n`; };
const sink = new Writable({ write(chunk, enc, done) {
    if (++count % 50_000 === 0) { globalThis.gc(); peak = Math.max(peak, process.memoryUsage().heapUsed - before); }
    done();
} });

await pipeline(rows, toLine, sink);
console.log(count, "rows, less than 5 MB extra:", peak / 1e6 < 5);
// 200000 rows, less than 5 MB extra: true
// Trade-off: a little slower per row, and you cannot send a Content-Length in advance.
```

> **Interactive animation:** `q-export-memory`

2. Read write() correctly

```text
for (const chunk of million) res.write(chunk);   // memory explodes with slow clients
```

#### 1. Respect the Return Value **false means wait**

`write()` never refuses. It puts the data into a buffer and returns `false` when the buffer is over its limit. Then wait for `drain`.

```javascript
// Approach: a slow receiver, once ignored and once respected.
import { Writable } from "node:stream";
import { once } from "node:events";

async function send(respect) {
    const slow = new Writable({ highWaterMark: 100, write(chunk, enc, done) { setImmediate(done); } });
    let peak = 0;
    for (let i = 0; i < 1000; i++) {
        const ok = slow.write("0123456789");
        peak = Math.max(peak, slow.writableLength);
        if (!ok && respect) await once(slow, "drain");
    }
    return peak;
}
console.log("ignored:", await send(false), "bytes waiting");  // ignored: 10000 bytes waiting
console.log("respected:", await send(true), "bytes waiting");  // respected: 100 bytes waiting
// Trade-off: none. Better still, let pipeline() do it.
```

3. The visitor closes the tab during a long download. Who tells the database?

```text
The export runs for 5 minutes. After 10 seconds the visitor is gone.
```

#### 1. One Signal for the Whole Chain **pipeline cleans up**

If the response closes, `pipeline` destroys all other parts: the transform and the cursor. So MongoDB stops as well. We check this with a receiver that gives up after three rows.

```javascript
// Approach: end the receiver early and see whether the source is closed.
import { pipeline } from "node:stream/promises";
import { Readable, Writable } from "node:stream";

let produced = 0;
const source = Readable.from(function* () { while (true) yield `row ${++produced}\n`; }(), { highWaterMark: 1 });
let received = 0;
const visitor = new Writable({ highWaterMark: 1, write(chunk, enc, done) {
    if (++received === 3) this.destroy();  // the tab is closed
    done();
} });

try {
    await pipeline(source, visitor);
} catch (error) {
    console.log(error.code, "| source closed:", source.destroyed, "| stopped early:", produced < 10);
}
// ERR_STREAM_PREMATURE_CLOSE | source closed: true | stopped early: true
// Trade-off: this error is normal. Do not log it as a problem.
```

<a id="21-workers"></a>

## 21. CPU Work: Worker Threads & Cluster

### Theory

- **Worker Thread** `Second JS thread, same process` <!-- good -->
- **Cluster / Replicas** `Several processes` <!-- good -->
- **Worth It** `Tasks longer than ~20 ms` <!-- ok -->
- **Not for** `Database calls` <!-- bad -->

Waiting is free in Node, but calculating is not. When a task really needs the CPU (images, PDFs, big calculations), move it off the main thread. There are two tools, for two different goals.

1. **Worker threads** run JavaScript in parallel *inside* one process. Goal: keep the event loop free.
2. **Several processes** (cluster, PM2, or several containers) run the *whole server* more than once. Goal: use all CPU cores.
3. **Workers share nothing by default.** You send messages, and the data is copied. Large buffers can be *transferred* instead.
4. **Starting a worker costs time** (tens of milliseconds and several MB). Use a **pool** of workers that stay alive. The package `piscina` does this.
5. **A worker does not speed up a database query.** That work happens in another program anyway.

```javascript
import { Worker, isMainThread, parentPort } from "node:worker_threads";

const countPrimes = (max) => {
    let count = 0;
    for (let n = 2; n <= max; n++) {
        let prime = true;
        for (let d = 2; d * d <= n; d++) if (n % d === 0) { prime = false; break; }
        if (prime) count++;
    }
    return count;
};

if (!isMainThread) {
    parentPort.on("message", (max) => parentPort.postMessage(countPrimes(max)));
} else {
    const worker = new Worker(new URL(import.meta.url));  // this file again, as a second thread
    let turns = 0;
    const timer = setInterval(() => turns++, 1);          // proves that the main thread stays free

    worker.postMessage(1_000_000);
    const result = await new Promise((resolve) => worker.once("message", resolve));
    clearInterval(timer);
    await worker.terminate();
    console.log(result, "primes; main thread stayed free:", turns > 5);
}
// 78498 primes; main thread stayed free: true
```

#### Which Tool for Which Problem

```text
Example 1: Decide by the kind of work

  The work                              The tool
  waiting for database or network       nothing: await is enough
  5 ms of calculation                   nothing
  80 ms, sometimes                      split it with setImmediate (topic 19)
  300 ms, often                         worker pool
  30 seconds, a PDF or a video          job queue + separate worker process (topic 44)
  too many requests for one core        more processes or containers (topic 50)
```

#### Cluster in One Paragraph

With `node:cluster`, a primary process starts one copy of your server per CPU core. All copies share the port, and the primary hands out connections. Today, containers do the same one level higher: Kubernetes or your host starts more replicas. In both cases the processes **share no memory**. Sessions, caches and rate limits must live in MongoDB or Redis.

> **Analogy** 🎬
>
> **Picture it — a restaurant that grows**
>
> A worker thread is a kitchen helper: the chef hands over the onions and goes on cooking. A second process is a second restaurant with its own chef. The helper is no use if too many guests come, and a second restaurant does not peel faster.

> **Interactive animation:** `mern-worker-pool`

#### When to Use It & How to Approach Problems with It

1. **First measure.** Is the event loop blocked at all ([topic 19](#19-event-loop))?
2. **Look for a library with native code.** `sharp` for images already works on other threads.
3. **Use a pool with about as many workers as CPU cores minus one.**
4. **Can the user wait at all?** If not, answer 202 at once and do the work in a job.

- **Strength — Real parallel work.** Four cores calculate four things at the same time.
- **Strength — Protection.** If a worker crashes, the server goes on.
- **Weakness — Copies cost time.** Sending 100 MB of objects back and forth can take longer than the work.
- **Weakness — More complex.** Errors, timeouts and shutdown are your job.

> **Warning**
>
> A new worker for each request is a trap. Fifty requests start fifty threads, and the server runs out of memory. Always use a pool with a queue.

### Questions

1. Twelve images arrive at once. How many workers?

```text
Each image needs 100 ms of CPU. The machine has 4 cores.
```

#### 1. One Worker per Image **12 threads on 4 cores**

More threads than cores do not make it faster. They take turns, and each needs memory.

```javascript
// Approach: calculate the total time and memory for different numbers of workers.
const cores = 4, images = 12, msPerImage = 100, mbPerWorker = 40;
const plan = (workers) => ({
    workers,
    ms: Math.ceil(images / Math.min(workers, cores)) * msPerImage,
    mb: workers * mbPerWorker,
});
console.log(plan(1));  // { workers: 1, ms: 1200, mb: 40 }
console.log(plan(12));  // { workers: 12, ms: 300, mb: 480 }
console.log(plan(4));  // { workers: 4, ms: 300, mb: 160 }
// Trade-off: beyond the number of cores, you only pay more memory.
```

#### 2. A Fixed Pool with a Queue **Cores decide**

Start as many workers as there are cores (minus one for the main thread in a busy server). Tasks wait in a queue until a worker is free. This is the same idea as the limit in [topic 4](#4-async).

```javascript
// Approach: a tiny pool. Free workers take the next task.
class Pool {
    constructor(size, run) { this.free = Array.from({ length: size }, (_, i) => i + 1); this.run = run; this.waiting = []; }
    async exec(task) {
        if (!this.free.length) await new Promise((resolve) => this.waiting.push(resolve));
        const worker = this.free.shift();
        try { return await this.run(worker, task); }
        finally { this.free.push(worker); this.waiting.shift()?.(); }
    }
}
const done = [];
const pool = new Pool(3, async (worker, task) => { await null; done.push(`w${worker}:${task}`); });
await Promise.all(["a", "b", "c", "d", "e"].map((t) => pool.exec(t)));
console.log(done.join(" "));  // w1:a w2:b w3:c w1:d w2:e
// Trade-off: in real life, take piscina. It also handles errors, timeouts and shutdown.
```

2. The server runs on 4 cores but uses only one

```text
CPU: core 1 at 100 %, cores 2 to 4 at 3 %.
Requests are short, but there are many.
```

#### 1. Which Goal? **More processes, not workers**

No single request is heavy, so workers would not help. You need more copies of the server. But check first what is kept in memory, because it will not be shared.

```javascript
// Approach: find what breaks when requests go to different processes.
const makeServer = () => ({ sessions: new Set() });
const login = (server, user) => server.sessions.add(user);
const isIn = (server, user) => server.sessions.has(user);

const [p1, p2] = [makeServer(), makeServer()];
login(p1, "ann");
console.log("process 1:", isIn(p1, "ann"), "| process 2:", isIn(p2, "ann"));
// process 1: true | process 2: false

const redis = new Set();  // one shared store for all
redis.add("ann");
console.log("shared store:", redis.has("ann"));  // shared store: true
// Trade-off: shared stores cost a network trip, but then you can add as many processes as you like.
```

> **Interactive animation:** `q-shared-nothing`

3. The answer from the worker takes longer than the work

```text
Main thread sends 200 MB of pixels to a worker. Copying: 90 ms. Work: 60 ms.
```

#### 1. Give It Away Instead of Copying **transferList**

An `ArrayBuffer` can be *transferred*: the memory changes its owner, and nothing is copied. Afterwards the sender cannot use it any more.

```javascript
// Approach: transfer a buffer and look at it on both sides.
const { port1, port2 } = new MessageChannel();
const pixels = new Uint8Array(1_000_000).fill(7);
const received = new Promise((resolve) => { port2.onmessage = (event) => resolve(event.data); });

console.log("before:", pixels.length);  // before: 1000000
port1.postMessage(pixels, [pixels.buffer]);  // the second argument is the list of things to give away
console.log("after sending:", pixels.length);  // after sending: 0
console.log("received:", (await received).length);  // received: 1000000
port1.close();
// Trade-off: only for binary data. Objects and strings are always copied.
```

<a id="22-memory"></a>

## 22. Memory, Leaks & Profiling

### Theory

- **Heap** `Your objects` <!-- good -->
- **Garbage Collector** `Deletes what nobody can reach` <!-- great -->
- **Leak** `Memory that only grows` <!-- bad -->
- **Tools** `--inspect, heap snapshot, --cpu-prof` <!-- good -->

JavaScript cleans up by itself: the **garbage collector** removes every object that nobody can reach any more. A **memory leak** is an object that you no longer need but that something still points to, such as an entry in a global `Map`. A browser tab forgives this, because it is closed soon. A server runs for weeks.

1. **Reachable means alive.** Starting from global variables and running functions, everything connected by references stays.
2. **Young and old.** New objects live in a small area that is cleaned often and quickly. Survivors move to the old area. Cleaning that is slower.
3. **A normal curve looks like a saw.** Memory goes up and falls back. A leak is a saw whose *lowest points* rise.
4. **Four classic leaks:** caches without a limit, listeners that are never removed, timers that are never stopped, and closures that hold large objects.
5. **Profile before you optimise.** A CPU profile shows where the time goes. It is almost never where you expect.

```javascript
import { EventEmitter } from "node:events";

const bus = new EventEmitter();
bus.setMaxListeners(0);  // switches off Node's warning; do NOT do this in real code

function handleRequest(leaky) {
    const big = new Array(10_000).fill("x");
    const onChange = () => big.length;      // the closure keeps "big" alive
    bus.on("change", onChange);
    if (!leaky) bus.off("change", onChange);
}

const grow = (leaky) => {
    globalThis.gc();
    const before = process.memoryUsage().heapUsed;
    for (let i = 0; i < 500; i++) handleRequest(leaky);
    globalThis.gc();
    return Math.round((process.memoryUsage().heapUsed - before) / 1e7) * 10;  // rounded to 10 MB
};
console.log("with cleanup:", Math.abs(grow(false)), "MB");  // with cleanup: 0 MB
console.log("leaky:", grow(true), "MB,", bus.listenerCount("change"), "listeners");
// leaky: 40 MB, 500 listeners
```

This example needs `node --expose-gc`, so that it can start the garbage collector by hand.

#### Finding a Leak in Five Steps

1. Watch `process.memoryUsage().heapUsed` over hours. Do the lowest points rise?
2. Start the server with `node --inspect` and open `chrome://inspect` in Chrome.
3. Take a **heap snapshot**. Send 1,000 requests. Take a second one.
4. Choose *Comparison*. Which kind of object has grown by about 1,000?
5. Look at its **retainers**: the chain of references that keeps it alive. The guilty line is in that chain.

```bash
node --cpu-prof src/server.js        # writes a .cpuprofile file when the server stops
node --heapsnapshot-signal=SIGUSR2 src/server.js   # kill -USR2 <pid> writes a snapshot
npx autocannon -c 50 -d 10 http://localhost:3000/api/books   # create load while you measure
```

```text
Example 1: Healthy or leaking?

  healthy   /|  /|  /|  /|          leaking           /|  /|
           / | / | / | / |                   /|  /|  / | / |
          /  |/  |/  |/  |            /|  /| / | / |/  |/
         low points stay level       /  |/  |/  |     low points rise
```

> **Analogy** 🎬
>
> **Picture it — a flat with a helpful cleaner**
>
> The cleaner throws away everything that nobody holds in their hands. If you tie a string to an old newspaper "just in case", it stays. After a year of strings, you cannot get through the door.

> **Interactive animation:** `mern-heap-leak`

#### When to Use It & How to Approach Problems with It

1. **The server restarts every few days with "heap out of memory"?** A leak. More memory only delays it.
2. **Slow, but the CPU is idle?** Not a case for profiling. It is waiting for something: look at queries ([topic 26](#26-explain)).
3. **Slow, and the CPU is at 100 %?** Take a CPU profile under load.
4. **You need a cache?** Always with an upper limit and a lifetime.

- **Strength — Good tools are built in.** Snapshots and profiles need no extra package.
- **Weakness — Snapshots are heavy.** They need twice the memory and stop the process. Take them on one instance only.

> **Warning**
>
> Containers have a memory limit that Node may not hit in time. Set `--max-old-space-size` to about 75 % of the limit, or the system kills the process without an error message.

### Questions

1. The cache makes the shop fast, and kills it after five days

```text
const cache = new Map();
if (!cache.has(url)) cache.set(url, await render(url));
```

#### 1. A Map Without a Limit **Grows for ever**

Each new URL adds an entry, also `?utm_source=...` with a thousand variations. Nothing ever leaves.

```javascript
// Approach: count the entries after many different addresses.
const cache = new Map();
for (let i = 0; i < 100_000; i++) cache.set(`/books?ref=${i}`, "<html>...");
console.log(cache.size, "entries, and counting");  // 100000 entries, and counting
// Trade-off: a cache without a limit is a leak with a good reputation.
```

#### 2. Least Recently Used **Never more than N**

Keep only the last N used entries. A `Map` remembers the order of insertion, so it is easy: on each use, delete the entry and insert it again. The first key is then always the oldest.

```javascript
// Approach: an LRU cache in a few lines.
class LRU {
    #map = new Map();
    constructor(max) { this.max = max; }
    get(key) {
        if (!this.#map.has(key)) return undefined;
        const value = this.#map.get(key);
        this.#map.delete(key);
        this.#map.set(key, value);  // now it is the newest
        return value;
    }
    set(key, value) {
        this.#map.delete(key);
        this.#map.set(key, value);
        if (this.#map.size > this.max) this.#map.delete(this.#map.keys().next().value);  // the oldest
    }
    get keys() { return [...this.#map.keys()]; }
}
const cache = new LRU(3);
for (const k of ["a", "b", "c"]) cache.set(k, 1);
cache.get("a");
cache.set("d", 1);
console.log(cache.keys);  // [ 'c', 'a', 'd' ]
// Trade-off: each process has its own cache. With many servers, use Redis (topic 43).
```

> **Interactive animation:** `q-lru`

2. "MaxListenersExceededWarning: Possible EventEmitter memory leak"

```text
app.get("/events", (req, res) => {
    bus.on("order", (order) => res.write(`data: ${order.id}\n\n`));
});
```

#### 1. Everything You Open, You Must Close **on and off as a pair**

Each visitor adds a listener, and none is removed when the visitor leaves. The dead connections stay in memory, and every event writes to all of them. Remove the listener when the response closes.

```javascript
// Approach: five visitors come and go. Count the listeners afterwards.
import express from "express";
import { EventEmitter } from "node:events";
import { listen, sleep } from "./lab.js";

const bus = new EventEmitter();
const app = express();
app.get("/events", (req, res) => {
    const send = (order) => res.write(`data: ${order.id}\n\n`);
    bus.on("order", send);
    if (req.query.clean) res.on("close", () => bus.off("order", send));
    res.set("Content-Type", "text/event-stream").flushHeaders();
});
const { url } = await listen(app);

async function visit(path) {
    const controller = new AbortController();
    await fetch(url + path, { signal: controller.signal });
    controller.abort();
}
for (let i = 0; i < 5; i++) await visit("/events");
await sleep(50);
console.log("without cleanup:", bus.listenerCount("order"));  // without cleanup: 5

bus.removeAllListeners();
for (let i = 0; i < 5; i++) await visit("/events?clean=1");
await sleep(50);
console.log("with cleanup:", bus.listenerCount("order"));  // with cleanup: 0
// Trade-off: none. Write the "off" line directly after the "on" line, always.
```

3. Where do these 400 ms go?

```text
GET /books takes 400 ms. Guesses in the team: MongoDB, JSON, the network, "Node is slow".
```

#### 1. Measure Each Part **Server-Timing**

Do not guess. Measure each section and send the result along in the header `Server-Timing`. The browser shows it in the Network tab.

```javascript
// Approach: a small helper that measures named sections.
import express from "express";
import { call, sleep } from "./lab.js";

const app = express();
app.use((req, res, next) => {
    const parts = [];
    req.time = async (name, fn) => {
        const start = performance.now();
        try { return await fn(); }
        finally { parts.push([name, performance.now() - start]); res.set("Server-Timing", parts.map(([n, ms]) => `${n};dur=${ms.toFixed(1)}`).join(", ")); }
    };
    next();
});
app.get("/books", async (req, res) => {
    const books = await req.time("db", () => sleep(20).then(() => [1, 2, 3]));
    const list = await req.time("prices", () => sleep(80).then(() => books));  // a forgotten call to another service
    res.json(list);
});

const header = (await call(app, "GET /books")).headers.get("server-timing");
const slowest = header.split(", ").map((p) => p.split(";dur=")).sort((a, b) => b[1] - a[1])[0][0];
console.log("sections:", header.replace(/=[\d.]+/g, ""), "| slowest:", slowest);
// sections: db;dur, prices;dur | slowest: prices
// Trade-off: tells you where, not why. Then take a profile or an explain plan of that part.
```

<a id="unit-6"></a>

## Unit 6 — MongoDB in Depth

Reports, indexes, query plans, data models that last, transactions, and what happens when one database server is not enough.

---

<a id="23-aggregation"></a>

## 23. The Aggregation Pipeline

### Theory

- **Idea** `Documents flow through stages` <!-- great -->
- **Filter Early** `$match first` <!-- great -->
- **Core Stages** `$match $group $sort $project` <!-- good -->
- **Memory** `100 MB per stage, then disk` <!-- ok -->

`find` gives back documents as they are. The **aggregation pipeline** calculates something new: sums, averages, top ten lists, reports. You write an array of **stages**. The documents flow through them, and each stage passes its result to the next, like an assembly line.

1. **`$match`** lets only fitting documents through. It is a normal filter.
2. **`$group`** puts documents with the same key together and calculates per group: `$sum`, `$avg`, `$max`, `$push`. The key is called `_id`.
3. **`$project`**, `$set` and `$unset` shape the fields.
4. **`$unwind`** turns an array with three elements into three documents.
5. **The order matters.** A `$match` at the beginning can use an index and makes all later stages cheaper.

```javascript
import { freshDb } from "./lab.js";
const orders = (await freshDb()).collection("orders");
await orders.insertMany([
    { customer: "ann", status: "paid", lines: [{ book: "dune", qty: 2, cents: 950 }, { book: "emma", qty: 1, cents: 700 }] },
    { customer: "bob", status: "paid", lines: [{ book: "dune", qty: 1, cents: 950 }] },
    { customer: "ann", status: "cancelled", lines: [{ book: "ubik", qty: 9, cents: 800 }] },
]);

const bestsellers = await orders.aggregate([
    { $match: { status: "paid" } },
    { $unwind: "$lines" },
    { $group: {
        _id: "$lines.book",
        sold: { $sum: "$lines.qty" },
        cents: { $sum: { $multiply: ["$lines.qty", "$lines.cents"] } },
    } },
    { $sort: { sold: -1 } },
    { $limit: 10 },
]).toArray();
console.log(bestsellers);
// [
//   { _id: 'dune', sold: 3, cents: 2850 },
//   { _id: 'emma', sold: 1, cents: 700 }
// ]
```

#### Dollar Signs, Explained

```text
Example 1: Three meanings of $

  { $match: ... }          a stage or an operator, as a key
  "$lines.book"            the VALUE of this field, as a string
  "$$NOW"                  a variable of the system
```

#### Expressions

Inside `$project`, `$set` and `$group` you can calculate: `$cond` (if/else), `$dateTrunc` (cut a date to the day or month), `$round`, `$concat`, `$map`, `$filter`, `$reduce`.

```javascript
import { freshDb } from "./lab.js";
const orders = (await freshDb()).collection("orders");
await orders.insertMany([
    { at: new Date("2026-01-05T10:00:00Z"), cents: 2600 },
    { at: new Date("2026-01-20T12:00:00Z"), cents: 950 },
    { at: new Date("2026-02-02T09:00:00Z"), cents: 5000 },
]);

const perMonth = await orders.aggregate([
    { $group: {
        _id: { $dateTrunc: { date: "$at", unit: "month" } },
        orders: { $sum: 1 },
        euros: { $sum: { $divide: ["$cents", 100] } },
        large: { $sum: { $cond: [{ $gte: ["$cents", 2000] }, 1, 0] } },
    } },
    { $sort: { _id: 1 } },
    { $project: { _id: 0, month: { $dateToString: { date: "$_id", format: "%Y-%m" } }, orders: 1, euros: 1, large: 1 } },
]).toArray();
console.log(perMonth);
// [
//   { orders: 2, euros: 35.5, large: 1, month: '2026-01' },
//   { orders: 1, euros: 50, large: 1, month: '2026-02' }
// ]
```

> **Analogy** 🎬
>
> **Picture it — a post office**
>
> Letters run along a belt. The first worker removes everything without a stamp (`$match`). The second opens parcels and takes out the letters (`$unwind`). The third sorts them into boxes by city and counts them (`$group`). The last one lines up the boxes by size (`$sort`).

> **Interactive animation:** `mern-pipeline`

#### When to Use It & How to Approach Problems with It

1. **"How many", "how much", "per month", "top ten"?** Aggregation.
2. **Draw the result first**, as a small table. The rows are your groups, so the first column is the `_id` of `$group`.
3. **Build stage by stage.** Run it after each new stage and look at three documents. MongoDB Compass does this visually.
4. **The report is slow and always the same?** Calculate it once per hour and store it with `$merge` ([topic 27](#27-schema-patterns)).

- **Strength — The work happens where the data is.** Only the small result travels.
- **Strength — Very powerful.** Joins, statistics and running totals are possible.
- **Weakness — Hard to read when long.** Name the parts: `const onlyPaid = { $match: ... }`.
- **Weakness — Typing mistakes are silent.** `"$lines.boook"` is simply `null`.

> **Warning**
>
> `$unwind` removes documents whose array is empty or missing. Use `{ path: "$lines", preserveNullAndEmptyArrays: true }` to keep them.

> **Interview**
>
> "How do you make a pipeline faster?" `$match` and `$sort` first, supported by an index. Then `$limit` as early as possible, and only the needed fields. After a `$group`, no index helps any more.

### Questions

1. Average rating per book, but only for books with at least two reviews

```text
reviews: { book, stars }
Show: book, average with one decimal, number of reviews. Best first.
```

#### 1. Load Everything, Calculate in JavaScript **All reviews travel**

It works and is easy to test. But with a million reviews, a million documents go over the network to give ten lines.

```javascript
// Approach: group in Node.
import { freshDb } from "./lab.js";
const reviews = (await freshDb()).collection("reviews");
await reviews.insertMany([["dune", 5], ["dune", 4], ["emma", 5], ["ubik", 3], ["ubik", 4]].map(([book, stars]) => ({ book, stars })));

const all = await reviews.find().toArray();
const groups = Object.groupBy(all, (r) => r.book);
const result = Object.entries(groups)
    .filter(([, list]) => list.length >= 2)
    .map(([book, list]) => ({ book, avg: list.reduce((s, r) => s + r.stars, 0) / list.length, count: list.length }))
    .sort((a, b) => b.avg - a.avg);
console.log(all.length, "documents sent for", result.length, "lines:", result);
// 5 documents sent for 2 lines: [
//   { book: 'dune', avg: 4.5, count: 2 },
//   { book: 'ubik', avg: 3.5, count: 2 }
// ]
// Trade-off: fine for a few hundred documents that you have loaded anyway.
```

#### 2. $match Before and After $group **Only the result travels**

A `$match` before `$group` filters *reviews*. A `$match` after it filters *groups*. In SQL these are `WHERE` and `HAVING`.

```javascript
// Approach: group first, then filter the groups.
import { freshDb } from "./lab.js";
const reviews = (await freshDb()).collection("reviews");
await reviews.insertMany([["dune", 5], ["dune", 4], ["emma", 5], ["ubik", 3], ["ubik", 4]].map(([book, stars]) => ({ book, stars })));

console.log(await reviews.aggregate([
    { $group: { _id: "$book", avg: { $avg: "$stars" }, count: { $sum: 1 } } },
    { $match: { count: { $gte: 2 } } },
    { $sort: { avg: -1, _id: 1 } },
    { $project: { _id: 0, book: "$_id", avg: { $round: ["$avg", 1] }, count: 1 } },
]).toArray());
// [
//   { count: 2, book: 'dune', avg: 4.5 },
//   { count: 2, book: 'ubik', avg: 3.5 }
// ]
// Trade-off: reads all reviews on each call. For a page with many visitors, store average and count in the book.
```

2. Why is the total of this report too high?

```text
orders: { _id: 1, shipping: 5, lines: [ {...}, {...}, {...} ] }
$unwind lines, then $group with $sum: "$shipping"   -> 15 instead of 5
```

#### 1. Count How Often a Document Exists **$unwind makes copies**

After `$unwind`, the order exists three times, and each copy carries `shipping: 5`. Values of the order must be summed *before* unwinding. Or do not unwind at all, and calculate inside the array.

```javascript
// Approach: compare the wrong sum with a calculation inside the array.
import { freshDb } from "./lab.js";
const orders = (await freshDb()).collection("orders");
await orders.insertOne({ shipping: 5, lines: [{ sum: 10 }, { sum: 20 }, { sum: 30 }] });

const wrong = await orders.aggregate([
    { $unwind: "$lines" },
    { $group: { _id: null, shipping: { $sum: "$shipping" }, goods: { $sum: "$lines.sum" } } },
]).next();
const right = await orders.aggregate([
    { $set: { goods: { $sum: "$lines.sum" } } },   // $sum over an array, no $unwind
    { $group: { _id: null, shipping: { $sum: "$shipping" }, goods: { $sum: "$goods" } } },
]).next();
console.log("wrong:", wrong);  // wrong: { _id: null, shipping: 15, goods: 60 }
console.log("right:", right);  // right: { _id: null, shipping: 5, goods: 60 }
// Trade-off: none. The version without $unwind is also faster.
```

> **Interactive animation:** `q-unwind-copies`

3. Order of the stages: which pipeline is faster?

```text
A) $sort -> $match -> $limit         B) $match -> $limit -> $sort
C) $match -> $sort -> $limit         Goal: the 10 newest paid orders
```

#### 1. First Correct, Then Fast **C, with an index**

B is fast and wrong: it takes *any* ten paid orders and sorts those. A and C give the same result. MongoDB's optimiser even moves `$match` before `$sort` on its own. Still write C, because it says what you mean. With an index on `{ status: 1, at: -1 }`, only ten documents are read.

```javascript
// Approach: run all three on 100 orders and compare result and work.
import { freshDb } from "./lab.js";
const orders = (await freshDb()).collection("orders");
await orders.insertMany(Array.from({ length: 100 }, (_, i) => ({ _id: i, at: i, status: i % 2 ? "paid" : "open" })));
await orders.createIndex({ status: 1, at: -1 });

const M = { $match: { status: "paid" } }, S = { $sort: { at: -1 } }, L = { $limit: 10 };
for (const [name, stages] of Object.entries({ A: [S, M, L], B: [M, L, S], C: [M, S, L] })) {
    const first = (await orders.aggregate(stages).toArray())[0]._id;
    const plan = await orders.aggregate(stages).explain("executionStats");
    const stats = plan.executionStats ?? plan.stages[0].$cursor.executionStats;
    console.log(name, "newest:", first, "| documents read:", stats.totalDocsExamined);
}
// A newest: 99 | documents read: 10
// B newest: 99 | documents read: 10
// C newest: 99 | documents read: 10
// Trade-off: here B even gives the right answer by chance, because the index is already sorted. Never rely on that.
```

<a id="24-lookup"></a>

## 24. $lookup, Facets & Window Functions

### Theory

- **Join** `$lookup` <!-- good -->
- **Several Reports at Once** `$facet` <!-- good -->
- **Rank, Running Total** `$setWindowFields` <!-- great -->
- **Alternative** `Embed what you always join` <!-- great -->

These three stages do the things for which people think they need SQL. **`$lookup`** joins documents from another collection. **`$facet`** runs several pipelines over the same input. **`$setWindowFields`** calculates over neighbours: ranks, running totals, moving averages.

1. **`$lookup` always returns an array**, even if there is only one match. Follow it with `$unwind` or `$first`.
2. **It is a left join.** Documents without a partner stay, with an empty array.
3. **It needs an index on the foreign field.** Otherwise each document causes a scan of the other collection.
4. **Filter first, join later.** Joining ten documents is cheap. Joining a million and then taking ten is not.
5. **If you join on every page view, your model is asking for a change.** Embed the two fields that you need ([topic 12](#12-embed-reference)).

```javascript
import { freshDb } from "./lab.js";
const db = await freshDb();
await db.collection("authors").insertMany([{ _id: 7, name: "Herbert" }, { _id: 8, name: "Austen" }]);
await db.collection("books").insertMany([
    { _id: "dune", authorId: 7, price: 9 }, { _id: "emma", authorId: 8, price: 7 }, { _id: "anon", authorId: 99, price: 5 },
]);

console.log(await db.collection("books").aggregate([
    { $sort: { price: -1 } },
    { $lookup: { from: "authors", localField: "authorId", foreignField: "_id", as: "author" } },
    { $set: { author: { $ifNull: [{ $first: "$author.name" }, "unknown"] } } },
    { $unset: "authorId" },
]).toArray());
// [
//   { _id: 'dune', price: 9, author: 'Herbert' },
//   { _id: 'emma', price: 7, author: 'Austen' },
//   { _id: 'anon', price: 5, author: 'unknown' }
// ]
```

#### Lists with a Total: $facet

```javascript
import { freshDb } from "./lab.js";
const books = (await freshDb()).collection("books");
await books.insertMany(["dune", "emma", "ubik", "momo", "solaris"].map((t, i) => ({ _id: t, format: i % 2 ? "ebook" : "paper", price: 5 + i })));

const [page] = await books.aggregate([
    { $match: { price: { $gte: 6 } } },
    { $facet: {
        items: [{ $sort: { price: 1 } }, { $limit: 2 }, { $project: { price: 1 } }],
        byFormat: [{ $sortByCount: "$format" }],
        total: [{ $count: "n" }],
    } },
]).toArray();
console.log(page);
// {
//   items: [ { _id: 'emma', price: 6 }, { _id: 'ubik', price: 7 } ],
//   byFormat: [ { _id: 'paper', count: 2 }, { _id: 'ebook', count: 2 } ],
//   total: [ { n: 4 } ]
// }
```

#### Windows: Look at the Neighbours

A `$group` makes one line out of many. A **window** keeps all lines and adds a value that comes from the neighbours.

```javascript
import { freshDb } from "./lab.js";
const sales = (await freshDb()).collection("sales");
await sales.insertMany([["jan", 1, 100], ["feb", 2, 50], ["mar", 3, 90]].map(([_id, month, euros]) => ({ _id, month, euros })));

console.log(await sales.aggregate([
    { $setWindowFields: {
        sortBy: { month: 1 },
        output: {
            soFar: { $sum: "$euros", window: { documents: ["unbounded", "current"] } },
            change: { $shift: { output: "$euros", by: -1 } },
        },
    } },
    { $set: { change: { $subtract: ["$euros", "$change"] } } },
    { $unset: "month" },
]).toArray());
// [
//   { _id: 'jan', euros: 100, soFar: 100, change: null },
//   { _id: 'feb', euros: 50, soFar: 150, change: -50 },
//   { _id: 'mar', euros: 90, soFar: 240, change: 40 }
// ]
```

```text
Example 1: Group or window?

  $group                         $setWindowFields
  jan 100 \                      jan 100   soFar 100
  feb  50  > total 240           feb  50   soFar 150
  mar  90 /                      mar  90   soFar 240
  three lines become one         three lines stay three lines
```

> **Analogy** 🎬
>
> **Picture it — index cards on a table**
>
> `$lookup` puts the matching author card next to each book card. `$facet` lets three people look at the same cards, each with a different question. A window function walks along the row of cards and writes on each one what it has seen so far.

> **Interactive animation:** `mern-lookup`

#### When to Use It & How to Approach Problems with It

1. **An admin page or a report?** `$lookup` is fine.
2. **A public page with many visitors?** Embed a copy of the needed fields.
3. **"The top 3 per category" or "difference to last month"?** `$setWindowFields`.
4. **More than two `$lookup`s in one pipeline?** The data is strongly connected. Think again about the model, or about a relational database for this part.

- **Strength — One trip instead of many.**
- **Strength — Reports without another system.**
- **Weakness — `$lookup` is slow on large inputs.** MongoDB is not built around joins.
- **Weakness — `$facet` cannot use indexes inside.** Only the `$match` before it can.

> **Warning**
>
> The result of `$facet` is one document, so all its lists together must stay under 16 MB. Always put a `$limit` into each list.

### Questions

1. The three most expensive books of each category

```text
books: { _id, category, price }     Expected: up to 3 lines per category
```

#### 1. One Query per Category **N + 1 trips**

First ask for the categories, then ask once for each of them. With 40 categories that is 41 trips.

```javascript
// Approach: loop over the categories and count the queries.
import { freshDb } from "./lab.js";
const books = (await freshDb()).collection("books");
await books.insertMany([["a", "sf", 9], ["b", "sf", 8], ["c", "sf", 7], ["d", "sf", 6], ["e", "art", 30], ["f", "art", 20]]
    .map(([_id, category, price]) => ({ _id, category, price })));

let trips = 1;
const result = {};
for (const category of await books.distinct("category")) {
    trips++;
    result[category] = (await books.find({ category }).sort({ price: -1 }).limit(3).toArray()).map((b) => b._id);
}
console.log(trips, result);  // 3 { art: [ 'e', 'f' ], sf: [ 'a', 'b', 'c' ] }
// Trade-off: simple, and fast with an index as long as there are few categories.
```

#### 2. A Rank per Partition **1 trip**

`partitionBy` cuts the documents into categories. In each one, `$documentNumber` counts from the most expensive. Then keep the numbers 1 to 3.

```javascript
// Approach: number the books inside each category, then filter by the number.
import { freshDb } from "./lab.js";
const books = (await freshDb()).collection("books");
await books.insertMany([["a", "sf", 9], ["b", "sf", 8], ["c", "sf", 7], ["d", "sf", 6], ["e", "art", 30], ["f", "art", 20]]
    .map(([_id, category, price]) => ({ _id, category, price })));

console.log(await books.aggregate([
    { $setWindowFields: { partitionBy: "$category", sortBy: { price: -1 }, output: { rank: { $documentNumber: {} } } } },
    { $match: { rank: { $lte: 3 } } },
    { $group: { _id: "$category", top: { $push: "$_id" } } },
    { $sort: { _id: 1 } },
]).toArray());
// [
//   { _id: 'art', top: [ 'e', 'f' ] },
//   { _id: 'sf', top: [ 'a', 'b', 'c' ] }
// ]
// Trade-off: $documentNumber gives ties different numbers. Use $rank or $denseRank if equal prices share a place.
```

> **Interactive animation:** `q-top-per-group`

2. A list of 100 orders needs 101 queries

```text
const orders = await Order.find().limit(100);
for (const order of orders) order.customer = await Customer.findById(order.customerId);
```

#### 1. Recognise the N+1 Problem **1 + N trips**

One query for the list, and one more for each line. On your computer a trip takes 0.2 ms, and nobody notices. With 5 ms per trip in production, the page needs half a second.

```javascript
// Approach: count the trips of the loop.
const customers = new Map(Array.from({ length: 10 }, (_, i) => [i, { name: `c${i}` }]));
const orders = Array.from({ length: 100 }, (_, i) => ({ id: i, customerId: i % 10 }));

let trips = 1;
for (const order of orders) { trips++; order.customer = customers.get(order.customerId); }
console.log(trips, "trips x 5 ms =", trips * 5, "ms");  // 101 trips x 5 ms = 505 ms
// Trade-off: the number of trips grows with the list.
```

#### 2. Collect the IDs, Ask Once **2 trips**

Collect all IDs, ask once with `$in`, and put the results together with a `Map`. This is exactly what Mongoose's `populate` does for you.

```javascript
// Approach: two queries, no matter how long the list is.
import { freshDb } from "./lab.js";
const db = await freshDb();
await db.collection("customers").insertMany(Array.from({ length: 10 }, (_, i) => ({ _id: i, name: `c${i}` })));
await db.collection("orders").insertMany(Array.from({ length: 100 }, (_, i) => ({ _id: i, customerId: i % 10 })));

const orders = await db.collection("orders").find().sort({ _id: 1 }).toArray();
const ids = [...new Set(orders.map((o) => o.customerId))];
const customers = await db.collection("customers").find({ _id: { $in: ids } }).toArray();
const byId = new Map(customers.map((c) => [c._id, c]));
for (const order of orders) order.customer = byId.get(order.customerId).name;

console.log(ids.length, "ids,", orders.length, "orders, order 42:", orders[42]);
// 10 ids, 100 orders, order 42: { _id: 42, customerId: 2, customer: 'c2' }
// Trade-off: a few more lines than a loop. $lookup does it in one trip, inside the database.
```

> **Interactive animation:** `q-n-plus-one`

3. Every product page runs the same $lookup. Is that a problem?

```text
GET /books/:id  ->  books + $lookup authors   (needs only the name)
500 requests per second. Authors change their name about never.
```

#### 1. Compare Reads and Writes **Copy the name**

The question is not "is `$lookup` slow?", but "how often do we read, how often do we write?". Here, 43 million reads per day stand against one write per year. Keep a copy of the name in the book, and update the copies when it changes.

```javascript
// Approach: the rare write does more work, so that every read does less.
import { freshDb } from "./lab.js";
const db = await freshDb();
const authors = db.collection("authors"), books = db.collection("books");
await authors.insertOne({ _id: 7, name: "F. Herbert", born: 1920 });
await books.insertMany([1, 2, 3].map((n) => ({ _id: n, author: { _id: 7, name: "F. Herbert" } })));

async function renameAuthor(id, name) {
    await authors.updateOne({ _id: id }, { $set: { name } });
    return (await books.updateMany({ "author._id": id }, { $set: { "author.name": name } })).modifiedCount;
}
console.log("copies updated:", await renameAuthor(7, "Frank Herbert"));  // copies updated: 3
console.log(await books.findOne({ _id: 2 }));  // { _id: 2, author: { _id: 7, name: 'Frank Herbert' } }
// Trade-off: for a moment, some books show the old name. For a name that is fine, for a price in the cart it is not.
```

<a id="25-indexes"></a>

## 25. Indexes & the ESR Rule

### Theory

- **Without Index** `O(n), reads all` <!-- bad -->
- **With Index** `O(log n)` <!-- great -->
- **Order of Fields** `Equality, Sort, Range` <!-- great -->
- **Price** `Slower writes, more memory` <!-- ok -->

An **index** is a sorted list of some fields, with a pointer to each document. Without one, MongoDB must read every document (**collection scan**). With one, it jumps to the right place, like you do in a dictionary. Technically it is a **B-tree**. For 100 million entries, about four or five steps are enough.

1. **`_id` always has an index.** All others you create yourself.
2. **A compound index has several fields, and their order is decisive.** `{ status: 1, at: -1 }` is sorted by status, and inside each status by date.
3. **The prefix rule.** An index on `{ a, b, c }` also serves queries on `a` and on `a, b`, but not on `b` alone.
4. **ESR:** first the fields with **E**quality, then the field for the **S**ort, then the **R**ange.
5. **Each index costs.** Every write must update it, and it should fit into memory. Unused indexes are pure cost.

```javascript
import { freshDb } from "./lab.js";
const orders = (await freshDb()).collection("orders");
await orders.insertMany(Array.from({ length: 10_000 }, (_, i) => ({ _id: i, status: i % 10 ? "paid" : "open", at: i, total: (i * 37) % 500 })));

const examine = async (label) => {
    const plan = await orders.find({ status: "open" }).sort({ at: -1 }).limit(20).explain("executionStats");
    console.log(label, "| documents read:", plan.executionStats.totalDocsExamined, "for", plan.executionStats.nReturned);
};
await examine("no index          ");
await orders.createIndex({ status: 1 });
await examine("{ status }        ");
await orders.createIndex({ status: 1, at: -1 });
await examine("{ status, at: -1 }");
// no index           | documents read: 10000 for 20
// { status }         | documents read: 1000 for 20
// { status, at: -1 } | documents read: 20 for 20
```

#### Why Equality, Sort, Range

```text
Example 1: status = "paid" AND total > 100, newest first

  index { status, at, total }  (E, S, R)       index { status, total, at }  (E, R, S)

  paid | day 9 | 250   <- take                 paid | 101 | day 3   <- take
  paid | day 8 |  40      skip                 paid | 180 | day 9   <- take
  paid | day 7 | 180   <- take                 paid | 250 | day 1   <- take
  already in the order of the dates            ordered by total, NOT by date:
  stop after 20 hits                           collect all, then sort in memory
```

#### Special Indexes

1. **Unique:** `{ unique: true }` allows each value once.
2. **Partial:** only some documents. `{ partialFilterExpression: { status: "open" } }` keeps the index tiny if only open orders matter.
3. **TTL:** `{ expireAfterSeconds: 0 }` deletes documents after their date. Good for sessions.
4. **Multikey:** an index on an array field has one entry per element. It happens automatically.
5. **Text and geo:** for words and for positions ([topic 32](#32-search-streams)).

```javascript
import { freshDb } from "./lab.js";
const carts = (await freshDb()).collection("carts");

// Each customer may have one OPEN cart, but as many finished ones as they like.
await carts.createIndex({ customer: 1 }, { unique: true, partialFilterExpression: { status: "open" } });
await carts.insertMany([{ customer: "ann", status: "done" }, { customer: "ann", status: "done" }, { customer: "ann", status: "open" }]);
try {
    await carts.insertOne({ customer: "ann", status: "open" });
} catch (error) {
    console.log(error.code, error.keyValue);
}
// 11000 { customer: 'ann' }
console.log((await carts.indexes()).map((i) => i.name));  // [ '_id_', 'customer_1' ]
```

> **Analogy** 🎬
>
> **Picture it — a phone book**
>
> It is sorted by last name, then by first name. "All Millers" is quick. "Anna Miller" is quick. "All Annas" means reading the whole book: the first name alone is not a prefix. And a new entry must be squeezed into the right place, which is more work than writing it at the end.

> **Interactive animation:** `mern-btree`

#### When to Use It & How to Approach Problems with It

1. **Collect your most frequent queries.** Indexes are made for queries, not for fields.
2. **For each query, write down E, S and R**, and build one compound index in this order.
3. **Look for overlaps.** `{ a: 1 }` is not needed if `{ a: 1, b: 1 }` exists.
4. **Check with `explain`** ([topic 26](#26-explain)). An index that you did not see in a plan does not count.

- **Strength — From seconds to milliseconds, without changing any code.**
- **Strength — Rules can live in an index.** Unique, partial, time to live.
- **Weakness — Slower writes.** Ten indexes mean eleven writes for each insert.
- **Weakness — They need memory.** If the indexes do not fit into RAM, everything gets slow.

> **Warning**
>
> `$ne`, `$nin` and `$regex` without `^` at the beginning can hardly use an index. `{ status: { $ne: "done" } }` reads almost everything. Ask for what you want instead: `{ status: { $in: ["open", "paid"] } }`.

> **Interview**
>
> "Why not index every field?" Because a query normally uses *one* index. Ten single indexes do not replace one good compound index, but each of them makes every write slower.

### Questions

1. Find the best index for this query

```text
find({ shop: "berlin", total: { $gte: 50 } }).sort({ at: -1 }).limit(10)
```

#### 1. Range Before Sort **Sorting in memory**

It is tempting to put both filter fields first. But after a range, the dates are mixed. MongoDB must collect all matches and sort them, just to give you ten.

```javascript
// Approach: { shop, total, at } - equality, range, sort.
import { freshDb } from "./lab.js";
const orders = (await freshDb()).collection("orders");
await orders.insertMany(Array.from({ length: 10_000 }, (_, i) => ({ shop: i % 2 ? "berlin" : "bonn", total: (i * 37) % 100, at: i })));
await orders.createIndex({ shop: 1, total: 1, at: -1 });

const plan = await orders.find({ shop: "berlin", total: { $gte: 50 } }).sort({ at: -1 }).limit(10).explain("executionStats");
console.log("entries read:", plan.executionStats.totalKeysExamined, "| sorted in memory:", JSON.stringify(plan).includes('"stage":"SORT"'));
// entries read: 2500 | sorted in memory: true
// Trade-off: better than no index. The work grows with the number of matches.
```

#### 2. Equality, Sort, Range **Stops after ten hits**

Inside "berlin", the entries are already sorted by date. MongoDB walks from the newest entry, skips the small totals, and stops at the tenth hit.

```javascript
// Approach: { shop, at, total } - ESR.
import { freshDb } from "./lab.js";
const orders = (await freshDb()).collection("orders");
await orders.insertMany(Array.from({ length: 10_000 }, (_, i) => ({ shop: i % 2 ? "berlin" : "bonn", total: (i * 37) % 100, at: i })));
await orders.createIndex({ shop: 1, at: -1, total: 1 });

const plan = await orders.find({ shop: "berlin", total: { $gte: 50 } }).sort({ at: -1 }).limit(10).explain("executionStats");
console.log("entries read:", plan.executionStats.totalKeysExamined, "| sorted in memory:", JSON.stringify(plan).includes('"stage":"SORT"'));
// entries read: 20 | sorted in memory: false
// Trade-off: if the range matches almost nothing, the order E, R, S can win. Test with your real data.
```

> **Interactive animation:** `q-esr`

2. Which of these indexes can go?

```text
1) { customer: 1 }                 2) { customer: 1, at: -1 }
3) { customer: 1, status: 1 }      4) { at: -1 }
5) { createdBy: 1 }                (0 uses since the start of the server)
```

#### 1. Prefixes and Usage **1 and 5**

Index 1 is the beginning of index 2 (and 3), so it adds nothing. For index 5, ask the database: `$indexStats` counts how often each index was used.

```javascript
// Approach: find prefixes in code, then ask for the usage.
import { freshDb } from "./lab.js";
const orders = (await freshDb()).collection("orders");
for (const keys of [{ customer: 1 }, { customer: 1, at: -1 }, { customer: 1, status: 1 }, { at: -1 }, { createdBy: 1 }]) await orders.createIndex(keys);

const all = (await orders.indexes()).map((i) => Object.entries(i.key).join(";"));
console.log("prefix of another:", all.filter((a) => all.some((b) => b !== a && b.startsWith(a + ";"))));
// prefix of another: [ 'customer,1' ]

await orders.find({ customer: "ann" }).sort({ at: -1 }).toArray();
await orders.find().sort({ at: -1 }).toArray();
const stats = await orders.aggregate([{ $indexStats: {} }]).toArray();
console.log("used:", stats.filter((s) => s.accesses.ops > 0).map((s) => s.name).sort());
// used: [ 'at_-1', 'customer_1_at_-1' ]
// Trade-off: "unused" since last night is no proof. Wait for a month-end report, and hide the index before you drop it.
```

- **Tip:** `hideIndex` makes an index invisible for queries but keeps it up to date. If something becomes slow, unhide it in a second.

3. The search for an email ignores the index

```text
Index: { email: 1 }        Query: { email: { $regex: /^ann@x.io$/i } }
```

#### 1. Store What You Search For **Normalised field**

An index is sorted by exact characters. "Ann" and "ann" are in different places. With `i`, MongoDB must look at every entry. Store the email in lower case, or use an index with a **collation** that treats both as equal.

```javascript
// Approach: compare three ways on 5,000 users.
import { freshDb } from "./lab.js";
const users = (await freshDb()).collection("users");
await users.insertMany(Array.from({ length: 5000 }, (_, i) => ({ email: `User${i}@x.io`, emailLower: `user${i}@x.io` })));
await users.createIndex({ email: 1 });
await users.createIndex({ emailLower: 1 });
const insensitive = { locale: "en", strength: 2 };
await users.createIndex({ email: 1 }, { name: "email_ci", collation: insensitive });

const keys = async (cursor) => (await cursor.explain("executionStats")).executionStats.totalKeysExamined;
console.log("regex with i:   ", await keys(users.find({ email: { $regex: /^user42@x\.io$/i } })));
// regex with i:    5000
console.log("lower case copy:", await keys(users.find({ emailLower: "USER42@x.io".toLowerCase() })));
// lower case copy: 1
console.log("collation index:", await keys(users.find({ email: "USER42@x.io" }).collation(insensitive)));
// collation index: 1
// Trade-off: with a collation, every query must name the same collation, or the index is not used.
```

<a id="26-explain"></a>

## 26. Reading Query Plans with explain

### Theory

- **Command** `.explain("executionStats")` <!-- great -->
- **Bad Sign** `COLLSCAN` <!-- bad -->
- **Bad Sign** `SORT in memory` <!-- bad -->
- **Goal** `read ≈ returned` <!-- great -->

`explain` shows how MongoDB answers a query: which index it uses, how many entries it reads, and how many documents it returns. It turns "the page is slow" into a number that you can improve.

1. **A plan is a tree.** Read it from the inside out. Data comes from the innermost stage.
2. **`IXSCAN`** walks through an index, **`FETCH`** loads the documents, **`COLLSCAN`** reads everything, and **`SORT`** sorts in memory.
3. **Compare three numbers:** `totalKeysExamined`, `totalDocsExamined` and `nReturned`. In an ideal plan they are about equal.
4. **The planner tests candidates.** If several indexes fit, MongoDB tries them for a short time and remembers the winner.
5. **A covered query** needs no documents. All requested fields are in the index, so `totalDocsExamined` is 0.

```javascript
import { freshDb } from "./lab.js";
const books = (await freshDb()).collection("books");
await books.insertMany(Array.from({ length: 1000 }, (_, i) => ({ _id: i, tag: `t${i % 50}`, price: i % 90, text: "x".repeat(200) })));
await books.createIndex({ tag: 1, price: 1 });

function read({ queryPlanner, executionStats: e }) {
    const stages = [];
    for (let s = queryPlanner.winningPlan; s; s = s.inputStage) stages.push(s.stage);
    return `${stages.reverse().join(" -> ")} | keys ${e.totalKeysExamined}, docs ${e.totalDocsExamined}, returned ${e.nReturned}`;
}
const explain = async (query, options) => read(await books.find(query, options).explain("executionStats"));

console.log(await explain({ tag: "t7" }));  // IXSCAN -> FETCH | keys 20, docs 20, returned 20
console.log(await explain({ price: 7 }));  // COLLSCAN | keys 0, docs 1000, returned 12
console.log(await explain({ tag: "t7" }, { projection: { _id: 0, tag: 1, price: 1 } }));
// IXSCAN -> PROJECTION_COVERED | keys 20, docs 0, returned 20
```

#### Finding the Slow Queries First

1. **The profiler** writes slow operations into the collection `system.profile`: `db.setProfilingLevel(1, { slowms: 50 })`.
2. **The server log** contains every operation above 100 ms.
3. **Atlas** shows a list in *Performance Advisor* and suggests indexes.
4. Sort by **count × time**, not by time alone. A query of 20 ms that runs 500 times per second hurts more than one report at night.

```text
Example 1: From symptom to repair

  keys 0,     docs 1,000,000, returned 20      COLLSCAN          -> create an index
  keys 40,000, docs 40,000,   returned 20      index too broad   -> add fields (ESR)
  keys 40,000, docs 20,       returned 20      range before sort -> change the order
  keys 20,    docs 20,        returned 20      perfect           -> look elsewhere
```

> **Analogy** 🎬
>
> **Picture it — a route planner**
>
> The query says where you want to go. The plan is the route. `COLLSCAN` rings at every door in the city. `explain` is the travel log: how many doors, and how many of them were right.

> **Interactive animation:** `mern-explain`

#### When to Use It & How to Approach Problems with It

1. **Before each release with new queries:** run `explain` once with realistic amounts of data.
2. **A query is slow:** look at `docs / returned`. Above 10, an index is missing or in the wrong order.
3. **The plan is perfect, and it is still slow?** Then it is the network, too many trips, or a full connection pool ([topic 50](#50-scaling)).

- **Strength — Facts instead of opinions.**
- **Weakness — Test data deceives.** With 50 documents, every plan is fast. Fill in 100,000.

> **Warning**
>
> `explain` in the default mode only shows the plan and does not run it. Only `"executionStats"` gives the numbers.

### Questions

1. Read this plan. What is wrong?

```text
stage: SORT  ->  FETCH  ->  IXSCAN { status: 1 }
totalKeysExamined: 80000   totalDocsExamined: 80000   nReturned: 20
Query: find({ status: "paid" }).sort({ at: -1 }).limit(20)
```

#### 1. From the Inside Out **Two problems, one index**

The index finds 80,000 paid orders. All of them are loaded, then sorted, and 20 are returned. The index is used, and still it is a bad plan. Add the sort field to the index, and both problems disappear.

```javascript
// Approach: before and after on 10,000 orders, 8,000 of them paid.
import { freshDb } from "./lab.js";
const orders = (await freshDb()).collection("orders");
await orders.insertMany(Array.from({ length: 10_000 }, (_, i) => ({ status: i % 5 ? "paid" : "open", at: i })));

const run = async (label) => {
    const { queryPlanner, executionStats: e } = await orders.find({ status: "paid" }).sort({ at: -1 }).limit(20).explain("executionStats");
    console.log(label, "|", queryPlanner.winningPlan.stage, "on top | docs", e.totalDocsExamined, "-> returned", e.nReturned);
};
await orders.createIndex({ status: 1 });
await run("{ status }    ");
await orders.createIndex({ status: 1, at: -1 });
await run("{ status, at }");
// { status }     | SORT on top | docs 8000 -> returned 20
// { status, at } | LIMIT on top | docs 20 -> returned 20
// Trade-off: one more index. The old one { status: 1 } is now a prefix and can be dropped.
```

> **Interactive animation:** `q-read-plan`

2. Which query should you repair first?

```text
A) Monthly report      9,000 ms     1 x per day
B) Book list             45 ms     400 x per second
C) Admin search         800 ms     50 x per day
```

#### 1. Count Times Time **Total load**

The report looks worst. But what loads the database is the product of duration and frequency.

```javascript
// Approach: seconds of database work per day.
const queries = [
    { name: "A report", ms: 9000, perDay: 1 },
    { name: "B book list", ms: 45, perDay: 400 * 86_400 },
    { name: "C admin search", ms: 800, perDay: 50 },
];
for (const q of queries) q.seconds = (q.ms * q.perDay) / 1000;
queries.sort((a, b) => b.seconds - a.seconds);
console.log(queries.map((q) => `${q.name}: ${q.seconds.toLocaleString("en-US")} s/day`));
// [
//   'B book list: 1,555,200 s/day',
//   'C admin search: 40 s/day',
//   'A report: 9 s/day'
// ]
// Trade-off: a slow page for an important customer can still come first. Load is not the only reason.
```

3. The same query is fast for one customer and slow for another

```text
find({ customer: X, status: "open" })
Index: { customer: 1 }.   Ann has 12 orders. The company account "acme" has 60,000, 3 of them open.
```

#### 1. Look at the Distribution **Skewed data**

The index leads to the customer, but then all their orders must be loaded to look at the status. For Ann these are 12, for acme 60,000. An average hides this. Put the second condition into the index.

```javascript
// Approach: explain for both customers, with both indexes.
import { freshDb } from "./lab.js";
const orders = (await freshDb()).collection("orders");
await orders.insertMany([
    ...Array.from({ length: 12 }, (_, i) => ({ customer: "ann", status: i < 3 ? "open" : "done" })),
    ...Array.from({ length: 6000 }, (_, i) => ({ customer: "acme", status: i < 3 ? "open" : "done" })),
]);
const docs = async (customer) => (await orders.find({ customer, status: "open" }).explain("executionStats")).executionStats.totalDocsExamined;

await orders.createIndex({ customer: 1 });
console.log("{ customer }        ann:", await docs("ann"), "acme:", await docs("acme"));
// { customer }        ann: 12 acme: 6000
await orders.createIndex({ customer: 1, status: 1 });
console.log("{ customer, status } ann:", await docs("ann"), "acme:", await docs("acme"));
// { customer, status } ann: 3 acme: 3
// Trade-off: always test with your largest customer, not with a typical one.
```

<a id="27-schema-patterns"></a>

## 27. Schema Patterns & Anti-Patterns

### Theory

- **Subset** `Keep the newest few inside` <!-- great -->
- **Bucket** `One document per time span` <!-- good -->
- **Computed** `Store the result` <!-- great -->
- **Anti-Pattern** `Arrays without a limit` <!-- bad -->

Many teams had the same modelling problems before you. Their solutions have names. A **pattern** is not a rule, but an answer to one specific question about reading and writing.

1. **Subset:** embed the newest or most important elements, and keep the rest in another collection. *Answers: "The page shows three of ten thousand."*
2. **Extended reference:** store the ID plus the two or three fields that you always show. *Answers: "We join only to get a name."*
3. **Computed:** store sums and averages, and update them on write. *Answers: "We calculate the same thing on every read."*
4. **Bucket:** collect many small measurements in one document per hour or day. *Answers: "Millions of tiny documents."* For measurements, MongoDB has **time series collections**, which do this for you.
5. **Schema version:** a field `v: 2` tells the code which shape it is reading. *Answers: "How do we change the shape without downtime?"*
6. **Polymorphic:** similar things with a `kind` field in one collection. *Answers: "Paper books, e-books and audio books in one list."*

#### The Computed Pattern

```javascript
import { freshDb } from "./lab.js";
const db = await freshDb();
const books = db.collection("books");
await books.insertOne({ _id: "dune", title: "Dune", ratings: { count: 0, sum: 0, avg: null } });

// An update with a pipeline can use the old values of the same document.
const rate = (id, stars) => books.updateOne({ _id: id }, [
    { $set: { "ratings.count": { $add: ["$ratings.count", 1] }, "ratings.sum": { $add: ["$ratings.sum", stars] } } },
    { $set: { "ratings.avg": { $round: [{ $divide: ["$ratings.sum", "$ratings.count"] }, 1] } } },
]);
await Promise.all([rate("dune", 5), rate("dune", 4), rate("dune", 4)]);
console.log((await books.findOne()).ratings);  // { count: 3, sum: 13, avg: 4.3 }
```

#### Changing the Shape Later

```text
Example 1: name  ->  { first, last }  without downtime

  step 1   code writes the new shape and can READ both        (deploy)
  step 2   a script converts old documents in small batches   (hours, in the background)
  step 3   code reads only the new shape                      (deploy)
  step 4   remove the old field

  At no moment does running code meet a shape that it does not understand.
```

```javascript
// Read both versions, always hand out the new one.
const upgrade = (user) => {
    if ((user.v ?? 1) >= 2) return user;
    const [first, ...rest] = user.name.split(" ");
    return { _id: user._id, v: 2, name: { first, last: rest.join(" ") } };
};
console.log(upgrade({ _id: 1, name: "Ann Lee" }));
// { _id: 1, v: 2, name: { first: 'Ann', last: 'Lee' } }
console.log(upgrade({ _id: 2, v: 2, name: { first: "Bob", last: "Ray" } }));
// { _id: 2, v: 2, name: { first: 'Bob', last: 'Ray' } }
```

#### Anti-Patterns

1. **Unbounded arrays.** The list of all orders in the customer.
2. **Bloated documents.** Large fields that are loaded but rarely shown, such as a full PDF text.
3. **Too many collections.** One collection per customer means thousands of indexes.
4. **Unnecessary indexes** ([topic 25](#25-indexes)).
5. **Separating what is always read together.** A relational model copied one to one.
6. **Searching without regard to upper and lower case** without a fitting index ([topic 25](#25-indexes)).

> **Analogy** 🎬
>
> **Picture it — packing for a trip**
>
> The *subset* is the day bag: the few things you need all the time. The *computed* value is the shopping total you keep in your head. A *bucket* is a pill box with one compartment per day. And the unbounded array is the suitcase that you keep filling until the zip breaks.

> **Interactive animation:** `mern-patterns`

#### When to Use It & How to Approach Problems with It

1. **Write down the numbers:** reads per second, writes per second, size of the list today and in three years.
2. **Reads far more than writes?** Do the work on writing: computed, extended reference.
3. **Many small writes?** Buckets or time series.
4. **Do not add a pattern before you have the problem.** Each one brings copies that must be kept in step.

- **Strength — Fast pages, because the data already has the shape of the screen.**
- **Strength — Names help the team.** "Let us use the subset pattern" saves ten minutes.
- **Weakness — Copies can differ.** You need a plan to update and repair them.

> **Warning**
>
> Computed values drift. A bug or a crash in between makes a counter wrong for ever. Recalculate them once per night from the original data.

### Questions

1. Store 1,000 temperature values per second

```text
{ sensor: "s1", at: ..., value: 21.5 }
86 million documents per day. Queries: "sensor s1, last hour, average per minute"
```

#### 1. One Document per Value **86 million index entries**

Every small value brings its own `_id`, field names and index entries. The overhead is larger than the data.

```javascript
// Approach: compare the size of data and packaging.
import { calculateObjectSize, ObjectId } from "bson";

const one = calculateObjectSize({ _id: new ObjectId(), sensor: "s1", at: new Date(), value: 21.5 });
const bucket = calculateObjectSize({ _id: new ObjectId(), sensor: "s1", minute: new Date(), values: Array(60).fill(21.5) });
console.log("60 values, 60 documents:", one * 60, "bytes");  // 60 values, 60 documents: 3840 bytes
console.log("60 values, 1 bucket:    ", bucket, "bytes");  // 60 values, 1 bucket:     776 bytes
// Trade-off: single documents are simple, and fine for a few thousand values per day.
```

#### 2. A Time Series Collection **Buckets, built in**

Tell MongoDB which field is the time and which one names the source. It builds compressed buckets inside, and you go on working with single documents.

```javascript
// Approach: create the collection with the option timeseries and use it as usual.
import { freshDb } from "./lab.js";
const db = await freshDb();
const temps = await db.createCollection("temps", {
    timeseries: { timeField: "at", metaField: "sensor", granularity: "seconds" },
    expireAfterSeconds: 30 * 24 * 3600,  // delete after 30 days
});
const start = Date.parse("2026-01-05T10:00:00Z");
await temps.insertMany(Array.from({ length: 180 }, (_, i) => ({ at: new Date(start + i * 1000), sensor: "s1", value: 20 + (i % 60) / 10 })));

console.log(await temps.aggregate([
    { $match: { sensor: "s1" } },
    { $group: { _id: { $dateToString: { date: "$at", format: "%H:%M" } }, avg: { $avg: "$value" }, n: { $sum: 1 } } },
    { $sort: { _id: 1 } },
    { $set: { avg: { $round: ["$avg", 2] } } },
]).toArray());
// [
//   { _id: '10:00', avg: 22.95, n: 60 },
//   { _id: '10:01', avg: 22.95, n: 60 },
//   { _id: '10:02', avg: 22.95, n: 60 }
// ]
// Trade-off: made for writing once and reading often. Changing single values is limited.
```

2. Follow and unfollow: where do followers live?

```text
Most users have 200 followers. Some have 5 million.
Screens: "do I follow X?", "whom do I follow?", "how many followers does X have?"
```

#### 1. An Edge Collection Plus Counters **One document per arrow**

"A follows B" is an arrow. Store each arrow as one tiny document. Its `_id` made of both names prevents duplicates. The number of followers is a computed value in the profile.

```javascript
// Approach: arrows as documents, counters in the profile, change both only if the arrow is new.
import { freshDb } from "./lab.js";
const db = await freshDb();
const follows = db.collection("follows"), users = db.collection("users");
await follows.createIndex({ to: 1 });
await users.insertMany([{ _id: "ann", followers: 0 }, { _id: "bob", followers: 0 }]);

async function follow(from, to) {
    const result = await follows.updateOne({ _id: `${from}>${to}` }, { $setOnInsert: { from, to } }, { upsert: true });
    if (result.upsertedCount) await users.updateOne({ _id: to }, { $inc: { followers: 1 } });
}
await Promise.all([follow("bob", "ann"), follow("bob", "ann"), follow("cem", "ann")]);  // bob clicks twice

console.log(await users.findOne({ _id: "ann" }));  // { _id: 'ann', followers: 2 }
console.log("bob follows ann:", (await follows.countDocuments({ _id: "bob>ann" })) === 1);
// bob follows ann: true
// Trade-off: a list of names needs a second query. No limit, and no document that everybody writes to.
```

3. Books, e-books and audio books: one collection or three?

```text
Common: title, price, author.   Paper: pages, weight.   Audio: minutes, speaker.
The shop page shows all of them in one list, sorted by price.
```

#### 1. One Collection with a kind **Discriminators**

They appear in the same list, so they belong together. A field `kind` tells them apart. In Mongoose this is called a **discriminator**: one base schema, plus a schema for each kind.

```javascript
// Approach: a base model and two special ones that share the collection.
import { freshMongoose } from "./lab.js";
const mongoose = await freshMongoose();
const { Schema } = mongoose;

const Product = mongoose.model("Product", new Schema({ title: String, price: Number }, { discriminatorKey: "kind", versionKey: false }));
const Paper = Product.discriminator("paper", new Schema({ pages: { type: Number, required: true } }));
const Audio = Product.discriminator("audio", new Schema({ minutes: { type: Number, required: true } }));

await Paper.create({ title: "Dune", price: 9, pages: 600 });
await Audio.create({ title: "Emma", price: 7, minutes: 900 });

console.log(await Product.find().sort({ price: 1 }).select("-_id").lean());
// [
//   { title: 'Emma', price: 7, kind: 'audio', minutes: 900 },
//   { title: 'Dune', price: 9, kind: 'paper', pages: 600 }
// ]
console.log("only audio:", await Audio.countDocuments());  // only audio: 1
console.log(await Audio.create({ title: "Ubik" }).catch((e) => e.message));
// audio validation failed: minutes: Path `minutes` is required.
// Trade-off: if the kinds never appear together and share nothing, three collections are clearer.
```

<a id="28-transactions"></a>

## 28. Atomic Updates & Transactions

### Theory

- **One Document** `Always atomic` <!-- great -->
- **Several Documents** `withTransaction` <!-- good -->
- **Needs** `A replica set` <!-- ok -->
- **First Choice** `A model that needs none` <!-- great -->

A change is **atomic** if it happens completely or not at all. In MongoDB, each write to *one* document is atomic, even if it changes twenty fields. If several documents must change together, such as stock and order, you need a **transaction**.

1. **First try to do it in one document.** The filter holds the rule, the update makes the change ([topic 10](#10-operators)).
2. **A transaction bundles several operations.** Either all become visible at the same moment, or none.
3. **Each operation needs the `session`.** If you forget it, that write runs *outside* the transaction. There is no error message.
4. **`withTransaction` tries again** when two transactions get in each other's way. So its function can run more than once.
5. **Keep it short.** By default, a transaction is stopped after 60 seconds, and locked documents make others wait.

```javascript
import { freshDb } from "./lab.js";
const db = await freshDb();
const books = db.collection("books"), orders = db.collection("orders");
await books.insertMany([{ _id: "dune", stock: 5 }, { _id: "emma", stock: 0 }]);
await db.createCollection("orders");

async function placeOrder(customer, lines) {
    return db.client.withSession((session) => session.withTransaction(async () => {
        for (const { book, qty } of lines) {
            const result = await books.updateOne({ _id: book, stock: { $gte: qty } }, { $inc: { stock: -qty } }, { session });
            if (result.modifiedCount === 0) throw new Error(`${book} is sold out`);  // undoes everything
        }
        await orders.insertOne({ customer, lines }, { session });
        return "ok";
    }));
}

console.log(await placeOrder("ann", [{ book: "dune", qty: 2 }]));  // ok
console.log(await placeOrder("bob", [{ book: "dune", qty: 1 }, { book: "emma", qty: 1 }]).catch((e) => e.message));
// emma is sold out
console.log(await books.find().sort({ _id: 1 }).toArray(), await orders.countDocuments());
// [ { _id: 'dune', stock: 3 }, { _id: 'emma', stock: 0 } ] 1
```

Bob's order had already taken one copy of Dune. The error undid it: the stock is 3, not 2.

#### Outside the Database There Is No Undo

```text
Example 1: What does not belong into a transaction

  withTransaction(async () => {
      updateOne(stock)          can be undone
      insertOne(order)          can be undone
      sendMail(customer)        CANNOT be undone, and may be sent twice (retry!)
      stripe.charge(card)       CANNOT be undone, and takes seconds
  })

  Instead: write a note into an "outbox" collection INSIDE the transaction.
  A separate process reads the notes and sends the mails (topic 44).
```

> **Analogy** 🎬
>
> **Picture it — a shopping list for two shops**
>
> "Buy the frame *and* the picture, or nothing." You put the frame on hold, go to the second shop, and only when both are certain do you pay. If the picture is gone, you give the frame back. A letter that you have posted, however, cannot be taken back.

> **Interactive animation:** `mern-transaction`

#### When to Use It & How to Approach Problems with It

1. **Can the rule live in one document?** Then you need no transaction. This is true surprisingly often.
2. **Money, stock, or anything where "half" is wrong?** Use a transaction.
3. **A copy that may be a little late?** No transaction. Update it afterwards and repair it at night.
4. **Another system is involved** (mail, payment)? Outbox and idempotency ([topic 35](#35-api-design), [topic 44](#44-jobs)).

- **Strength — All or nothing, across collections.**
- **Strength — Retries are built in with `withTransaction`.**
- **Weakness — Slower.** More trips, and conflicts force repetitions.
- **Weakness — Tempting.** If every request needs a transaction, your data is probably split too finely.

> **Warning**
>
> In Mongoose, pass the session everywhere, also to `create([doc], { session })`, with an **array**. Or set `mongoose.set("transactionAsyncLocalStorage", true)`: then operations inside `connection.transaction()` find the session on their own.

> **Interview**
>
> "Does MongoDB support ACID?" Yes. Single documents always did, and several documents do since version 4.0 with replica sets and 4.2 with sharded clusters.

### Questions

1. Transfer 10 euros from Ann to Bob

```text
accounts: { _id: "ann", cents: 1500 }, { _id: "bob", cents: 200 }
The server may crash between the two updates.
```

#### 1. Two Separate Updates **Money can disappear**

First subtract, then add. If the process dies in between, the money is gone from Ann and never reaches Bob.

```javascript
// Approach: crash exactly between the two steps.
import { freshDb } from "./lab.js";
const accounts = (await freshDb()).collection("accounts");
await accounts.insertMany([{ _id: "ann", cents: 1500 }, { _id: "bob", cents: 200 }]);

try {
    await accounts.updateOne({ _id: "ann" }, { $inc: { cents: -1000 } });
    throw new Error("power failure");
    await accounts.updateOne({ _id: "bob" }, { $inc: { cents: 1000 } });
} catch {}
const total = (await accounts.find().toArray()).reduce((s, a) => s + a.cents, 0);
console.log("total before: 1700, after:", total);  // total before: 1700, after: 700
// Trade-off: fast and simple. Not for things that must add up.
```

#### 2. One Transaction **The sum never changes**

Both updates get the same session. The rule "never below zero" is in the filter. The invariant: the sum of all accounts is the same before and after.

```javascript
// Approach: the same crash inside withTransaction.
import { freshDb } from "./lab.js";
const db = await freshDb();
const accounts = db.collection("accounts");
await accounts.insertMany([{ _id: "ann", cents: 1500 }, { _id: "bob", cents: 200 }]);

const transfer = (from, to, cents, crash) => db.client.withSession((session) => session.withTransaction(async () => {
    const taken = await accounts.updateOne({ _id: from, cents: { $gte: cents } }, { $inc: { cents: -cents } }, { session });
    if (!taken.modifiedCount) throw new Error("not enough money");
    if (crash) throw new Error("power failure");
    await accounts.updateOne({ _id: to }, { $inc: { cents } }, { session });
}));

await transfer("ann", "bob", 1000, true).catch(() => {});
console.log("after the crash:", await accounts.find().toArray());
// after the crash: [ { _id: 'ann', cents: 1500 }, { _id: 'bob', cents: 200 } ]
await transfer("ann", "bob", 1000);
console.log("after success:  ", await accounts.find().toArray());
// after success:   [ { _id: 'ann', cents: 500 }, { _id: 'bob', cents: 1200 } ]
// Trade-off: a few milliseconds more. For money there is nothing to discuss.
```

> **Interactive animation:** `q-transfer`

2. The transaction counter shows 3, but there was only one order

```text
let attempts = 0;
await session.withTransaction(async () => { attempts++; ... });
```

#### 1. Expect Repetition **The function must be repeatable**

Two transactions change the same document. One wins, the other gets a `WriteConflict`, and `withTransaction` starts its function again. So nothing in it may have an effect outside the database.

```javascript
// Approach: provoke a conflict and count the runs.
import { freshDb, sleep } from "./lab.js";
const db = await freshDb();
const books = db.collection("books");
await books.insertOne({ _id: "dune", stock: 10 });

let runs = 0, mails = 0;
const buy = () => db.client.withSession((session) => session.withTransaction(async () => {
    runs++;
    await books.findOne({ _id: "dune" }, { session });
    await sleep(30);
    await books.updateOne({ _id: "dune" }, { $inc: { stock: -1 } }, { session });
    mails++;  // stands for: send a mail. Wrong place!
}));
await Promise.all([buy(), buy()]);
console.log("stock:", (await books.findOne()).stock, "| function ran more than twice:", runs > 2);
// stock: 8 | function ran more than twice: true
// Trade-off: the data is right in any case. Everything else in the function may happen again.
```

3. Is a transaction needed here?

```text
A) Change the title and price of one book
B) Move a task from list "todo" to list "done" (both lists in one board document)
C) Create an order and reduce the stock of three books
D) Save a review and update the average in the book
```

#### 1. Count the Documents, Then Ask About "Half" **Only C**

A and B change one document, so they are atomic already. C touches four documents, and a half-finished order is wrong. D touches two, but if the average is late for a moment, nobody is harmed.

```javascript
// Approach: B in one atomic update, without any transaction.
import { freshDb } from "./lab.js";
const boards = (await freshDb()).collection("boards");
await boards.insertOne({ _id: 1, todo: ["write", "test"], done: ["plan"] });

await boards.updateOne({ _id: 1, todo: "write" }, { $pull: { todo: "write" }, $push: { done: "write" } });
console.log(await boards.findOne());  // { _id: 1, todo: [ 'test' ], done: [ 'plan', 'write' ] }

const needsTransaction = ({ documents, halfIsHarmful }) => documents > 1 && halfIsHarmful;
console.log({ C: needsTransaction({ documents: 4, halfIsHarmful: true }), D: needsTransaction({ documents: 2, halfIsHarmful: false }) });
// { C: true, D: false }
// Trade-off: "a little late" must really be acceptable. Ask the people who use the data.
```

<a id="29-replication"></a>

## 29. Replica Sets, Read & Write Concerns

### Theory

- **Replica Set** `1 primary + secondaries` <!-- great -->
- **Writes** `Only the primary` <!-- good -->
- **Failover** `Typically under 12 s` <!-- good -->
- **Default** `w: "majority"` <!-- great -->

One database server will fail one day. A **replica set** is a group of usually three servers with the same data. One of them is the **primary** and takes all writes. The **secondaries** copy every change. If the primary dies, the others elect a new one.

1. **The oplog** is a list of all changes. Secondaries read it and repeat each change. Change streams use it too ([topic 32](#32-search-streams)).
2. **Replication takes time.** The delay is called **lag**. It is usually milliseconds, but under load it can be seconds.
3. **Write concern** says when a write counts as done. `w: 1` means the primary has it. `w: "majority"` means that most members have it, so it survives a failover.
4. **Read preference** says who answers: `primary` (default, always fresh) or `secondary` (maybe old).
5. **An election needs a majority.** With three members, one may fail. Two members are no better than one.

```javascript
import { MongoClient } from "mongodb";
import { freshDb } from "./lab.js";
const db = await freshDb();

const hello = await db.command({ hello: 1 });
console.log({ set: hello.setName, primary: hello.isWritablePrimary, members: hello.hosts.length });
// { set: 'rs0', primary: true, members: 1 }

// Settings can stand in the address, on the client, or on one operation.
const client = new MongoClient("mongodb://a,b,c/shop?replicaSet=rs0&w=majority&readPreference=secondaryPreferred&retryWrites=true");
console.log(client.writeConcern.w, client.readPreference.mode, client.options.retryWrites);
// majority secondaryPreferred true

const result = await db.collection("orders").insertOne({ _id: 1 }, { writeConcern: { w: "majority", wtimeoutMS: 5000 } });
console.log(result.acknowledged);  // true
```

#### What w Means When Something Breaks

```text
Example 1: The primary dies right after the write

  w: 1            primary has it       -> client hears "ok"  -> primary dies
                  no secondary has it  -> new primary        -> the write is LOST
                                                                (rolled back)
  w: "majority"   primary + 1 secondary have it -> "ok"      -> primary dies
                  the new primary is one that has it         -> nothing is lost
```

#### What Your Code Must Do

- **Retry:** the driver repeats a single failed write once (`retryWrites`) and also reads (`retryReads`). Most elections are over before your user notices.
- **Read concern:** `majority` returns only data that cannot be rolled back.
- **Causal consistency:** inside one session with majority read and write concern, you always see your own writes, even on a secondary.

> **Analogy** 🎬
>
> **Picture it — a class with a blackboard**
>
> Only the teacher (primary) writes on the board. The pupils (secondaries) copy it into their notebooks. If you ask a pupil, the last line may still be missing. If the teacher becomes ill, the class chooses a pupil with the most complete notes.

> **Interactive animation:** `mern-replica-set`

#### When to Use It & How to Approach Problems with It

1. **Money, orders, accounts?** Read and write on the primary, `w: "majority"`. These are the defaults since MongoDB 5.
2. **Reports that may be some seconds old?** `readPreference: "secondary"` takes load from the primary.
3. **A page after saving shows old data?** Someone reads from a secondary.
4. **More write load?** A replica set does not help, because all members do all writes. See sharding ([topic 30](#30-sharding)).

- **Strength — Survives the loss of a server without human help.**
- **Strength — Updates without downtime.** One member after the other is restarted.
- **Weakness — Costs three servers.**
- **Weakness — It is no backup.** A wrong `deleteMany` is copied to all members in milliseconds.

> **Warning**
>
> Do not use secondaries to make a slow query fast. They have the same data and the same missing index, plus old answers.

### Questions

1. "I saved my address, and the page shows the old one"

```text
PUT /me/address   -> primary, w: 1
GET /me           -> readPreference: secondaryPreferred
```

#### 1. Follow the Copy **Read your own writes**

The write went to the primary. The read went to a secondary that had not received the change yet. For data that the user has just changed, read from the primary. Everything else may come from a secondary.

```javascript
// Approach: a small model of a replica set with a delay.
class ReplicaSet {
    primary = {}; secondary = {}; oplog = [];
    write(key, value) { this.primary[key] = value; this.oplog.push([key, value]); }
    replicate() { for (const [k, v] of this.oplog.splice(0)) this.secondary[k] = v; }
    read(key, from = "primary") { return this[from][key]; }
}
const rs = new ReplicaSet();
rs.write("address", "Elm 4"); rs.replicate();
rs.write("address", "Oak 9");  // just saved, not copied yet

console.log("secondary:", rs.read("address", "secondary"), "| primary:", rs.read("address"));
// secondary: Elm 4 | primary: Oak 9
rs.replicate();
console.log("a moment later:", rs.read("address", "secondary"));  // a moment later: Oak 9
// Trade-off: reading on the primary costs capacity there. For personal data it is the right price.
```

> **Interactive animation:** `q-read-own-write`

2. Choose the write concern

```text
A) An order with payment      B) "This user is typing..." every second
C) A page view counter        D) A new password
```

#### 1. What If It Is Lost? **majority or 1**

Ask what a lost write would mean. For A and D it would be a disaster: the customer has seen "ok". For B and C nobody would notice.

```javascript
// Approach: one question per case.
const concern = (lossIsHarmful) => (lossIsHarmful ? { w: "majority" } : { w: 1 });
const cases = { "A order": true, "B typing": false, "C views": false, "D password": true };
console.log(Object.entries(cases).map(([name, harmful]) => `${name}: ${concern(harmful).w}`));
// [
//   'A order: majority',
//   'B typing: 1',
//   'C views: 1',
//   'D password: majority'
// ]
// Trade-off: majority waits for one more server, about 1 ms in the same region. Keep it as the default.
```

3. How many members, and where?

```text
Plan 1: 2 members    Plan 2: 3 members in one data centre
Plan 3: 3 members in three zones    Plan 4: 4 members
```

#### 1. Count the Majority **n / 2 + 1**

An election needs more than half of all members, including the dead ones. Calculate how many may fail.

```javascript
// Approach: failures allowed = members - majority.
for (const n of [2, 3, 4, 5]) {
    const majority = Math.floor(n / 2) + 1;
    console.log(`${n} members: majority ${majority}, may fail: ${n - majority}`);
}
// 2 members: majority 2, may fail: 0
// 3 members: majority 2, may fail: 1
// 4 members: majority 3, may fail: 1
// 5 members: majority 3, may fail: 2
// Trade-off: an even number costs more and gives nothing. Three members in three zones (plan 3) also survive a fire.
```

<a id="30-sharding"></a>

## 30. Sharding: Splitting Data Across Servers

### Theory

- **Goal** `More writes and more data` <!-- good -->
- **Router** `mongos` <!-- good -->
- **Key Decision** `The shard key` <!-- bad -->
- **When** `Later than you think` <!-- great -->

A replica set copies *all* data to each member. If the data or the write load is too large for one machine, you split it: each **shard** (itself a replica set) holds one part. Which part a document belongs to is decided by its **shard key**. A router called **mongos** sends each query to the right shard.

1. **Queries with the shard key go to one shard.** That is fast and scales.
2. **Queries without it go to all shards** (**scatter-gather**). The slowest shard decides the time.
3. **A good key has many values, spreads writes evenly, and appears in your queries.**
4. **Keys that always grow are dangerous.** Dates and ObjectIds send all new documents to the same shard. A **hashed** key spreads them out.
5. **Try everything else first.** Indexes, a better model, a larger machine, an archive for old data. One machine can handle a lot.

```javascript
import { createHash } from "node:crypto";
const SHARDS = 3;
const hash = (v) => createHash("md5").update(String(v)).digest().readUInt32BE(0);

// 3,000 new orders of today, written with two different keys
const orders = Array.from({ length: 3000 }, (_, i) => ({ id: 90_000 + i, customer: `c${i % 500}` }));
const count = (shardOf) => {
    const load = Array(SHARDS).fill(0);
    for (const order of orders) load[shardOf(order)]++;
    return load;
};
const byRangeOfId = (o) => Math.min(Math.floor(o.id / 30_000), SHARDS - 1);  // 0-30k, 30k-60k, 60k and more

console.log("range of a growing id:", count(byRangeOfId));  // range of a growing id: [ 0, 0, 3000 ]
console.log("hash of the customer: ", count((o) => hash(o.customer) % SHARDS));
// hash of the customer:  [ 1038, 912, 1050 ]
```

This is a small model of the idea. A real cluster splits the key range into chunks, and a **balancer** moves them between the shards.

#### Choosing a Shard Key for the Bookshop

```text
Example 1: Orders. Most frequent query: "my orders"

  { at: 1 }                all new orders hit one shard          bad
  { status: 1 }            only 4 values, at most 4 shards       bad
  { _id: "hashed" }        spread evenly, but "my orders"
                           asks every shard                      medium
  { customerId: 1, _id: 1 }  "my orders" asks one shard,
                           large customers can still be split    good
```

```javascript
// In mongosh, connected to mongos
sh.enableSharding("shop");
db.orders.createIndex({ customerId: 1, _id: 1 });
sh.shardCollection("shop.orders", { customerId: 1, _id: 1 });
db.orders.getShardDistribution();
```

> **Analogy** 🎬
>
> **Picture it — a library in several buildings**
>
> If books are distributed by the first letter of the author, you know at once which building to go to. If they are distributed by date of purchase, all new books pile up in one building. And if you only know the title, you must run through all of them.

> **Interactive animation:** `mern-sharding`

#### When to Use It & How to Approach Problems with It

1. **Is the working set larger than the RAM of the largest sensible machine,** or are writes at the limit? Only then think about sharding.
2. **List your five most frequent queries.** The shard key must be in most of them.
3. **Unsure about the key?** `analyzeShardKey` evaluates a candidate with your real queries. Since version 5, `reshardCollection` can change the key later, but at a high cost.

- **Strength — Grows with the number of machines, for writes and storage too.**
- **Strength — Zones.** Data of European customers can stay on shards in Europe.
- **Weakness — More parts.** Config servers, routers and at least two replica sets.
- **Weakness — Transactions and unique indexes across shards are limited or slower.**

> **Warning**
>
> Monotonic keys are the classic mistake: `{ createdAt: 1 }` sounds natural and makes one shard do all the work.

### Questions

1. 12 shards, and the list "my orders" is slower than before

```text
Shard key: { _id: "hashed" }     Query: find({ customerId })
```

#### 1. Count the Shards per Query **Scatter-gather**

The router does not know where Ann's orders are, so it asks all twelve and waits for the slowest. More shards make it *worse*. With the customer in the key, exactly one shard is asked.

```javascript
// Approach: how often do we meet at least one slow shard?
const slowChance = 0.01;  // each shard is slow in 1 % of all cases
for (const shards of [1, 3, 12, 50]) {
    const oneIsSlow = 1 - (1 - slowChance) ** shards;
    console.log(`${shards} shards asked: ${(oneIsSlow * 100).toFixed(1)} % of the queries are slow`);
}
// 1 shards asked: 1.0 % of the queries are slow
// 3 shards asked: 3.0 % of the queries are slow
// 12 shards asked: 11.4 % of the queries are slow
// 50 shards asked: 39.5 % of the queries are slow
// Trade-off: a key with the customer can create an uneven load if one customer is huge. Hence { customerId, _id }.
```

> **Interactive animation:** `q-scatter`

2. Is it time for sharding?

```text
400 GB of data, 64 GB RAM, 2,000 writes per second, CPU at 35 %.
Slow queries: 12 % without an index. 300 GB are orders older than two years.
```

#### 1. The Cheap Steps First **Order of measures**

Go through the measures by price. Indexes cost minutes. An archive costs days. Sharding costs weeks and stays for ever.

```javascript
// Approach: a checklist in the order of cost.
const facts = { dataGB: 400, oldGB: 300, ramGB: 64, cpu: 0.35, withoutIndex: 0.12 };
const steps = [
    ["add missing indexes", facts.withoutIndex > 0.01],
    ["move old data to an archive", facts.oldGB / facts.dataGB > 0.5],
    ["buy more RAM", (facts.dataGB - facts.oldGB) * 0.2 > facts.ramGB],
    ["shard", facts.cpu > 0.8],
];
for (const [step, needed] of steps) console.log(needed ? "do it  " : "not yet", step);
// do it   add missing indexes
// do it   move old data to an archive
// not yet buy more RAM
// not yet shard
// Trade-off: waiting too long is bad as well. Start planning when a machine is at 60 % on normal days.
```

3. Email must be unique, but the collection is sharded by customerId

```text
Unique indexes work only if they begin with the shard key,
because each shard can only check its own documents.
```

#### 1. A Second Collection as a Guard **_id is the email**

Create a small collection whose `_id` is the email. Reserve the email there first. If this works, create the user. This trick works for all kinds of reservations.

```javascript
// Approach: reserve in one place, then create.
import { freshDb } from "./lab.js";
const db = await freshDb();
const emails = db.collection("emails"), users = db.collection("users");

async function signUp(id, email) {
    try {
        await emails.insertOne({ _id: email.toLowerCase(), userId: id });
    } catch (error) {
        if (error.code === 11000) return "email is taken";
        throw error;
    }
    await users.insertOne({ _id: id, email });
    return "created";
}
console.log(await signUp("u1", "ann@x.io"), "|", await signUp("u2", "Ann@x.io"));
// created | email is taken
// Trade-off: if the server crashes in between, a reservation without a user remains. Clean up, or use a transaction.
```

<a id="31-mongoose-depth"></a>

## 31. Mongoose in Depth: Hooks, Populate & lean

### Theory

- **lean()** `Plain objects, faster` <!-- great -->
- **populate()** `A second query with $in` <!-- good -->
- **Hooks** `pre / post, async only` <!-- ok -->
- **autoIndex** `Switch off in production` <!-- good -->

Mongoose adds a layer between your code and the driver. This topic opens that layer: what a query object really is, what happens on `save`, what `populate` sends to the database, and where the time goes.

1. **A query runs only when you wait for it.** `Book.find()` builds an object. `await` or `.exec()` sends it. Until then you can add `.sort()`, `.limit()` and more.
2. **A document is a heavy object.** It tracks changes, runs getters and has methods. For reading only, `.lean()` skips all that.
3. **`save()` sends only the changed fields.** Mongoose remembers what you touched.
4. **Hooks** (`pre("save")`, `post("save")`) run around operations. Since Mongoose 9, there is no `next` any more: use `async` functions and throw errors.
5. **`updateOne` does not run `save` hooks.** A password hash in `pre("save")` is skipped if you change the password with `updateOne`.

```javascript
import { freshMongoose } from "./lab.js";
const mongoose = await freshMongoose();

const schema = new mongoose.Schema({ title: String, slug: String, views: { type: Number, default: 0 } }, { versionKey: false });
schema.pre("save", async function () {
    if (this.isModified("title")) this.slug = this.title.toLowerCase().replaceAll(" ", "-");
});
const Book = mongoose.model("Book", schema);

const sent = [];
mongoose.set("debug", (collection, method, ...args) => sent.push(`${method} ${JSON.stringify(args.at(method === "updateOne" ? 1 : 0))}`));

const book = await Book.create({ title: "Dune Messiah" });
book.views = 5;
await book.save();                                          // only "views" is sent
await Book.updateOne({ _id: book._id }, { title: "Emma" }); // the hook does not run
mongoose.set("debug", false);

console.log(sent.filter((s) => s.startsWith("updateOne")));
// [
//   'updateOne {"$set":{"views":5}}',
//   'updateOne {"$set":{"title":"Emma"}}'
// ]
console.log(await Book.findOne().select("-_id").lean());
// { title: 'Emma', views: 5, slug: 'dune-messiah' }
```

#### populate, Seen from the Database

```javascript
import { freshMongoose } from "./lab.js";
const mongoose = await freshMongoose();
const { Schema } = mongoose;
const Author = mongoose.model("Author", new Schema({ _id: Number, name: String }));
const Book = mongoose.model("Book", new Schema({ _id: Number, title: String, author: { type: Number, ref: "Author" } }));
await Author.create([{ _id: 7, name: "Herbert" }, { _id: 8, name: "Austen" }]);
await Book.create([{ _id: 1, title: "Dune", author: 7 }, { _id: 2, title: "Emma", author: 8 }, { _id: 3, title: "Dosadi", author: 7 }]);

const sent = [];
mongoose.set("debug", (collection, method, filter) => sent.push(`${collection}.${method} ${JSON.stringify(filter)}`));
const books = await Book.find().sort({ _id: 1 }).populate("author", "name").lean();
mongoose.set("debug", false);

console.log(sent);  // [ 'books.find {}', 'authors.find {"_id":{"$in":[7,8]}}' ]
console.log(books.map((b) => `${b.title} by ${b.author.name}`));
// [ 'Dune by Herbert', 'Emma by Austen', 'Dosadi by Herbert' ]
```

```text
Example 1: What lean() leaves out

  Book.findOne()                          Book.findOne().lean()
  -> Document                             -> { _id, title, price }
     .title  (getter)                        a plain object
     .save()
     .isModified()                           no save(), no virtuals,
     .populated()                            no defaults for missing fields
     virtuals, methods, toJSON               no changes to JSON output
```

> **Analogy** 🎬
>
> **Picture it — a rented car with a driver**
>
> The driver logs every kilometre, opens doors and knows shortcuts. That is a Mongoose document. For a trip around the corner you take the bike: `lean()`. And hooks are the habits of the driver: useful, as long as you know about them.

> **Interactive animation:** `mern-populate`

#### When to Use It & How to Approach Problems with It

1. **`GET` routes:** `.lean()` as the default. **Forms and rules:** full documents.
2. **`populate` of large lists?** Name the fields and set a `limit`. For filters on the other collection you need `$lookup`.
3. **Side effects such as sending mail in a hook?** Better in the code of the use case, where everybody sees it ([topic 34](#34-architecture)).
4. **In production:** `autoIndex: false`, and create indexes with `Model.syncIndexes()` or a migration, not at the start of every server.

- **Strength — Less code for defaults, conversion and rules.**
- **Strength — `lean()` gives the speed back where you need it.**
- **Weakness — Hidden queries.** `populate` in a loop or nested over three levels becomes slow quietly.
- **Weakness — Two sets of rules.** Hooks run for `save`, but not for `updateOne`.

> **Warning**
>
> `mongoose.connect()` buffers: queries wait up to 10 seconds if there is no connection. A wrong address therefore looks like a slow database. Connect first, and only then listen ([topic 2](#2-setup)).

### Questions

1. The list of 5,000 books takes much longer than the query itself

```text
explain: 6 ms.   Route: 90 ms.   Code: res.json(await Book.find().limit(5000))
```

#### 1. Do Not Build What You Throw Away **lean()**

For each row, Mongoose creates a document with change tracking, only to turn it into JSON immediately. `lean()` leaves this out.

```javascript
// Approach: compare the time in the same process. We print only the comparison.
import { freshMongoose } from "./lab.js";
const mongoose = await freshMongoose();
const Book = mongoose.model("Book", new mongoose.Schema({ title: String, price: Number, tags: [String], author: { name: String } }));
await Book.insertMany(Array.from({ length: 5000 }, (_, i) => ({ title: `Book ${i}`, price: i, tags: ["a", "b"], author: { name: "x" } })));

const time = async (fn) => { const t = performance.now(); JSON.stringify(await fn()); return performance.now() - t; };
await time(() => Book.find()); await time(() => Book.find().lean());  // warm up
const full = await time(() => Book.find());
const lean = await time(() => Book.find().lean());
console.log("lean is faster:", lean < full, "| at least twice as fast:", full / lean > 2);
// lean is faster: true | at least twice as fast: true
// Trade-off: no virtuals and no toJSON changes. And better still: do not send 5,000 rows (topic 35).
```

2. After a password reset, the password is in the database in plain text

```text
schema.pre("save", hashPassword)
resetPassword: await User.updateOne({ email }, { password: newPassword });
```

#### 1. One Door for the Sensitive Thing **A method instead of a hook**

The hook only watches `save`. Any other way around it writes plain text. For something so important, do not rely on a hidden habit. Make one function that hashes, and never offer a field called `password`.

```javascript
// Approach: the schema has only passwordHash, and one method that fills it.
import { randomBytes, scryptSync } from "node:crypto";
import { freshMongoose } from "./lab.js";
const mongoose = await freshMongoose();

const schema = new mongoose.Schema({ email: String, passwordHash: { type: String, select: false } }, {
    methods: {
        async setPassword(plain) {
            const salt = randomBytes(16);
            this.passwordHash = `${salt.toString("hex")}:${scryptSync(plain, salt, 32).toString("hex")}`;
            await this.save();
        },
    },
});
const User = mongoose.model("User", schema);
const user = await User.create({ email: "ann@x.io" });
await user.setPassword("new secret");

await User.updateOne({ email: "ann@x.io" }, { password: "oops" });  // unknown field: dropped
const raw = await User.findOne().select("+passwordHash").lean();
console.log("password" in raw, raw.passwordHash.length, "| normal find:", (await User.findOne().lean()).passwordHash);
// false 97 | normal find: undefined
// Trade-off: you must call the method. But forgetting it leads to an error, not to a leak.
```

> **Interactive animation:** `q-hook-bypass`

3. findById(req.params.id) crashes with a CastError

```text
GET /books/abc   ->  500 "Cast to ObjectId failed for value abc"
```

#### 1. Wrong Address Is Not a Server Error **404**

"abc" cannot be an ObjectId, so such a book cannot exist: 404. Check it once with `router.param`, for all routes with `:id`.

```javascript
// Approach: one check for the whole router.
import express from "express";
import { call, freshMongoose } from "./lab.js";
const mongoose = await freshMongoose();
const Book = mongoose.model("Book", new mongoose.Schema({ title: String }));
const { id } = await Book.create({ title: "Dune" });

const app = express();
app.param("id", (req, res, next, value) =>
    mongoose.isObjectIdOrHexString(value) ? next() : res.status(404).json({ error: "Not found" }));
app.get("/books/:id", async (req, res) => {
    const book = await Book.findById(req.params.id).lean();
    book ? res.json(book.title) : res.status(404).json({ error: "Not found" });
});

console.log(await call(app, `GET /books/${id}`));  // { status: 200, body: 'Dune' }
console.log(await call(app, "GET /books/abc"));  // { status: 404, body: { error: 'Not found' } }
console.log((await call(app, `GET /books/${"0".repeat(24)}`)).status);  // 404
// Trade-off: isValidObjectId() also accepts any text with 12 characters. isObjectIdOrHexString() is stricter.
```

<a id="32-search-streams"></a>

## 32. Search, Vector Search & Change Streams

### Theory

- **Text Index** `Whole words, built in` <!-- ok -->
- **MongoDB Search** `Typos, ranking, highlights` <!-- great -->
- **Vector Search** `By meaning` <!-- good -->
- **Change Stream** `React to every write` <!-- great -->

Three abilities that make MongoDB more than a store. **Search** finds documents by words, even with typing errors. **Vector search** finds documents with a similar *meaning*. **Change streams** tell your program about every change, as soon as it happens.

1. **`$regex` is not a search engine.** `/dune/i` reads all entries, and it finds neither "dunes" for "dune's" nor the best hit first.
2. **A text index** knows whole words and word stems. It is simple and available everywhere.
3. **MongoDB Search** (`$search`) is based on Lucene. It handles typos, suggestions while typing, and facets. It runs in Atlas, and for self-managed servers as a separate process called `mongot`.
4. **Vectors:** an AI model turns a text into a list of numbers, an **embedding**. Similar meanings get similar numbers. `$vectorSearch` finds the nearest ones.
5. **A change stream reads the oplog.** It needs a replica set and can continue after an interruption with a **resume token**.

```javascript
import { freshDb } from "./lab.js";
const books = (await freshDb()).collection("books");
await books.insertMany([
    { _id: 1, title: "Dune", text: "A desert planet and its giant worms" },
    { _id: 2, title: "Desert Cooking", text: "Cooking outdoors" },
    { _id: 3, title: "Emma", text: "A match maker in a small town" },
]);
await books.createIndex({ title: "text", text: "text" }, { weights: { title: 5, text: 1 } });

const search = (q) => books.find({ $text: { $search: q } }, { projection: { _id: 0, title: 1, score: { $meta: "textScore" } } })
    .sort({ score: { $meta: "textScore" } }).toArray();
console.log(await search("deserts"));   // the stem "desert" matches
// [
//   { title: 'Desert Cooking', score: 3.75 },
//   { title: 'Dune', score: 0.625 }
// ]
console.log(await search("desrt"));     // a typo finds nothing
// []
```

#### The Same with MongoDB Search and Vectors

These two pipelines need a search index and were **not run** for this course, because they need Atlas or a `mongot` process.

```javascript
// Words, with tolerance for typing errors
db.books.aggregate([
    { $search: { index: "default", text: { query: "desrt", path: ["title", "text"], fuzzy: { maxEdits: 1 } } } },
    { $limit: 10 },
    { $project: { title: 1, score: { $meta: "searchScore" } } },
]);

// Meaning: "sand and big animals" can find Dune, although no word is the same
db.books.aggregate([
    { $vectorSearch: { index: "vec", path: "embedding", queryVector: await embed("sand and big animals"), numCandidates: 200, limit: 10 } },
]);
```

#### Change Streams

```javascript
import { freshDb } from "./lab.js";
const db = await freshDb();
await db.createCollection("orders");
const orders = db.collection("orders");

const stream = orders.watch([{ $match: { operationType: { $in: ["insert", "update"] } } }], { fullDocument: "updateLookup" });
const next = stream.next();                       // start listening
await orders.insertOne({ _id: 1, status: "open" });
const first = await next;
await orders.updateOne({ _id: 1 }, { $set: { status: "paid" } });
const second = await stream.next();

console.log(first.operationType, first.fullDocument);  // insert { _id: 1, status: 'open' }
console.log(second.operationType, second.updateDescription.updatedFields);  // update { status: 'paid' }
await stream.close();
```

```text
Example 1: Which tool for which question

  "books with isbn 978..."              normal index
  "titles that start with Du"           regex /^Du/ with an index
  "dune herbert", with ranking          text index or $search
  "dnue" should find Dune               $search with fuzzy
  "a book that comforts me"             vector search
  "tell me when the stock changes"      change stream
```

> **Analogy** 🎬
>
> **Picture it — three helpers in a library**
>
> The first one knows the exact shelf (index). The second one listens to a few badly pronounced words and still brings the right book (search). The third one listens to your mood (vectors). And a fourth one stands at the entrance and calls out whenever a new book arrives (change stream).

> **Interactive animation:** `mern-change-stream`

#### When to Use It & How to Approach Problems with It

1. **Start small.** For an admin list, a prefix regex or a text index is enough.
2. **Search is a central feature of your product?** Use `$search`, or a special engine such as Elasticsearch, Typesense or Meilisearch.
3. **"By meaning" or an AI assistant over your own texts?** Vector search. In practice, combining both kinds (**hybrid search**) gives the best hits.
4. **Other systems must follow your data** (search index, cache, live pages)? Change streams, so that no code path can forget to report something.

- **Strength — No second system to keep in step, if you use the built-in tools.**
- **Strength — Change streams see every write, also from scripts and other services.**
- **Weakness — Search indexes are a little late.** A new book appears after about a second.
- **Weakness — One change stream per browser tab does not scale.** Open one per server and distribute from there ([topic 42](#42-realtime)).

> **Warning**
>
> Store the resume token *after* you have processed an event. If you store it before, a crash loses that event. In return, an event can come twice, so your processing must tolerate repetitions.

### Questions

1. Suggestions while typing: "du" should show "Dune"

```text
60,000 titles. The user types letter by letter. Answer within 50 ms.
```

#### 1. Regex Without an Anchor **Reads all titles**

`/du/i` can match anywhere, so every entry must be checked, for each letter that the user types.

```javascript
// Approach: count the entries that are read.
import { freshDb } from "./lab.js";
const books = (await freshDb()).collection("books");
await books.insertMany(Array.from({ length: 6000 }, (_, i) => ({ title: `Title ${i}`, titleLower: `title ${i}` })).concat({ title: "Dune", titleLower: "dune" }));
await books.createIndex({ title: 1 });

const { executionStats } = await books.find({ title: { $regex: "du", $options: "i" } }).explain("executionStats");
console.log("read:", executionStats.totalKeysExamined, "found:", executionStats.nReturned);
// read: 6001 found: 1
// Trade-off: also finds "du" in the middle of a word. The price is a full scan per letter.
```

#### 2. A Range on a Lower-Case Field **Reads only the hits**

In a sorted list, all titles that begin with "du" stand next to each other. So ask for the range from "du" up to the last possible text with "du" at the front. This needs no regex at all, and special characters in the input cannot do any harm.

```javascript
// Approach: lower case, range, limit.
import { freshDb } from "./lab.js";
const books = (await freshDb()).collection("books");
await books.insertMany(Array.from({ length: 6000 }, (_, i) => ({ titleLower: `title ${i}` })).concat({ titleLower: "dune" }, { titleLower: "dubliners" }));
await books.createIndex({ titleLower: 1 });

const startsWith = (text) => ({ $gte: text, $lt: text + "\uffff" });
const suggest = (input) => books.find({ titleLower: startsWith(input.toLowerCase()) }).limit(5);
const { executionStats } = await suggest("Du").explain("executionStats");
console.log("read:", executionStats.totalKeysExamined, "found:", (await suggest("Du").toArray()).map((b) => b.titleLower));
// read: 2 found: [ 'dubliners', 'dune' ]
// Trade-off: finds only the beginning of the title. For words in the middle, use $search with autocomplete.
```

- **Tip:** `/^du/` uses the index as well. But `RegExp.escape("du")` writes the first letter as `\x64`, and then MongoDB no longer recognises the fixed beginning and reads the whole index. A look at `explain` shows this at once.

> **Interactive animation:** `q-prefix`

2. Find similar books without the same words

```text
Embeddings (simplified to 3 numbers: space, love, cooking)
Dune [0.9, 0.2, 0.0]   Emma [0.0, 0.9, 0.1]   Solaris [0.8, 0.4, 0.0]
```

#### 1. Compare Directions **Cosine similarity**

Two lists of numbers are similar if they point in the same direction. The cosine measures this: 1 means the same direction, 0 means nothing in common. Real embeddings have several hundred numbers, but the calculation is the same.

```javascript
// Approach: compare the query with each book, best first.
const books = { Dune: [0.9, 0.2, 0], Emma: [0, 0.9, 0.1], Solaris: [0.8, 0.4, 0], "Pasta Basics": [0, 0.1, 0.9] };
const dot = (a, b) => a.reduce((sum, x, i) => sum + x * b[i], 0);
const cosine = (a, b) => dot(a, b) / Math.sqrt(dot(a, a) * dot(b, b));

const query = [1, 0.3, 0];  // "adventure on another planet"
const ranked = Object.entries(books).map(([title, v]) => [title, Number(cosine(query, v).toFixed(2))]).sort((a, b) => b[1] - a[1]);
console.log(ranked);
// [
//   [ 'Dune', 1 ],
//   [ 'Solaris', 0.99 ],
//   [ 'Emma', 0.29 ],
//   [ 'Pasta Basics', 0.03 ]
// ]
// Trade-off: comparing with every book is O(n). $vectorSearch uses a graph index that finds almost always the nearest ones.
```

3. The server was down for ten minutes. Which changes did we miss?

```text
A change stream updates the search index. During a deployment nobody was listening.
```

#### 1. Continue Where You Stopped **Resume token**

Every event has an `_id`, the resume token. Store the last one you have processed. After a restart, pass it to `resumeAfter`, and MongoDB delivers everything that happened in between.

```javascript
// Approach: process one event, "crash", miss two writes, and catch up.
import { freshDb } from "./lab.js";
const db = await freshDb();
await db.createCollection("books");
const books = db.collection("books");
const seen = [];

let stream = books.watch();
let next = stream.next();
await books.insertOne({ _id: "dune" });
let event = await next;
seen.push(event.documentKey._id);
const saved = event._id;             // store this in the database
await stream.close();                // deployment starts

await books.insertOne({ _id: "emma" });
await books.insertOne({ _id: "ubik" });

stream = books.watch([], { resumeAfter: saved });
for (let i = 0; i < 2; i++) seen.push((await stream.next()).documentKey._id);
await stream.close();
console.log(seen);  // [ 'dune', 'emma', 'ubik' ]
// Trade-off: the oplog has a limited size. After a very long break the token is too old, and you must start over.
```

<a id="unit-7"></a>

## Unit 7 — Production-Ready APIs

How Express works inside, how to keep a growing code base in order, and how to build APIs that survive retries, attackers and large files.

---

<a id="33-express-internals"></a>

## 33. Express 5 Internals: Routing & the next() Chain

### Theory

- **Express Is** `A list of layers` <!-- great -->
- **A Layer** `path pattern + function` <!-- good -->
- **next()** `Go to the next layer` <!-- great -->
- **next(err)** `Jump to error layers` <!-- good -->

Express looks like magic, but it is a **list with a loop**. `app.use` and `app.get` append entries, called **layers**. For each request, Express walks through the list, compares the path, and calls the function. `next()` simply continues the loop. If you have built a small version yourself, no behaviour of Express will surprise you any more.

1. **A layer** consists of a path pattern, optionally a method, and a function.
2. **`use` matches beginnings, `get` matches the whole path.** `/api` in `app.use` also catches `/api/books`.
3. **A router is itself a function** `(req, res, next)`. That is why routers fit into routers. The matched beginning is cut off from `req.url` in between.
4. **After an error, only functions with four parameters are considered.** Express reads `fn.length`.
5. **Express 5 looks at the return value.** If it is a promise that fails, its error goes to `next(err)`.

```javascript
// A mini Express in 30 lines
import { createServer } from "node:http";
import { call } from "./lab.js";

function miniExpress() {
    const layers = [];
    const app = (req, res) => {
        let i = 0;
        const next = (err) => {
            const layer = layers[i++];
            if (!layer) { res.statusCode = err ? 500 : 404; return res.end(err ? "error" : "not found"); }
            const pathOk = layer.exact ? req.url === layer.path : req.url.startsWith(layer.path);
            const methodOk = !layer.method || layer.method === req.method;
            const isErrorLayer = layer.fn.length === 4;
            if (!pathOk || !methodOk || Boolean(err) !== isErrorLayer) return next(err);
            Promise.try(() => (err ? layer.fn(err, req, res, next) : layer.fn(req, res, next))).catch(next);
        };
        next();
    };
    app.use = (path, fn) => layers.push(typeof path === "function" ? { path: "/", fn: path } : { path, fn });
    app.get = (path, fn) => layers.push({ path, fn, method: "GET", exact: true });
    app.listen = (...args) => createServer(app).listen(...args);
    return app;
}

const app = miniExpress();
app.use((req, res, next) => { res.setHeader("X-Mini", "yes"); next(); });
app.get("/hello", (req, res) => res.end("hi"));
app.get("/fail", async () => { throw new Error("boom"); });
app.use((err, req, res, next) => { res.statusCode = 500; res.end(`caught ${err.message}`); });

for (const path of ["/hello", "/fail", "/none"]) {
    const r = await call(app, `GET ${path}`);
    console.log(path, r.status, r.body, r.headers.get("x-mini"));
}
// /hello 200 hi yes
// /fail 500 caught boom yes
// /none 404 not found yes
```

#### Path Patterns in Express 5

```javascript
import express from "express";
import { call } from "./lab.js";
const app = express();

app.get("/files/*path", (req, res) => res.json(req.params));           // wildcard with a name: an array
app.get("/books{/:id}", (req, res) => res.json({ id: req.params.id ?? "all" }));  // optional part
app.get(/^\/v(\d+)$/, (req, res) => res.json({ version: req.params[0] }));  // a real regular expression

for (const path of ["/files/a/b.txt", "/books", "/books/7", "/v2"]) console.log(path, (await call(app, `GET ${path}`)).body);
// /files/a/b.txt { path: [ 'a', 'b.txt' ] }
// /books { id: 'all' }
// /books/7 { id: '7' }
// /v2 { version: '2' }
try { app.get("/old/*", () => {}); } catch (error) { console.log(error.message.split(":")[0]); }
// Missing parameter name at index 6
```

```text
Example 1: What happens with req.url inside a router

  app.use("/api", api)              req.url = "/api/books/7"
      api.use("/books", books)      req.url = "/books/7"     req.baseUrl = "/api"
          books.get("/:id", ...)    req.url = "/7"           req.baseUrl = "/api/books"
```

> **Analogy** 🎬
>
> **Picture it — a relay with a list**
>
> A messenger carries a letter along a list of names. At each door they ask: "Is this for you?" Some write a note on it and send the messenger on. One of them answers, and the round ends. If somebody shouts "fire", the messenger skips all normal doors and runs to the next one with a red sign.

> **Interactive animation:** `mern-mini-express`

#### When to Use It & How to Approach Problems with It

1. **A middleware does not run?** Print the list: `app.router.stack.map((l) => l.name)`. Is it below the route that answered?
2. **The error handler is ignored?** Count its parameters. With three it is a normal middleware.
3. **Performance?** The list is walked for each request. A few hundred layers do not matter. Your database query is a thousand times slower.

- **Strength — Very little to understand.** A list, a loop, one callback.
- **Strength — Works together with everything that has the form `(req, res, next)`.**
- **Weakness — No help with structure, types or documentation.** Fastify and NestJS offer more of that.

> **Tip**
>
> Moving from Express 4 to 5: run `npx codemod@latest @expressjs/v5-migration-recipe`, then search for `*` in paths, for `req.body` without a parser, and for `res.send(status)`.

> **Interview**
>
> "How does `next()` work?" Explain the list and the index `i`. That shows more understanding than any definition.

### Questions

1. A handler answers, and then "Cannot set headers after they are sent" appears

```text
app.get("/books/:id", async (req, res, next) => {
    const book = await find(req.params.id);
    if (!book) res.status(404).json({ error: "Not found" });
    res.json(book);
});
```

#### 1. Two Answers on One Path **return ends the function**

`res.json` sends the response, but it does not end your function. The code goes on and tries to send again. Express 5 catches this error, but the visitor has already received the first answer.

```javascript
// Approach: record how often the handler tries to answer.
import express from "express";
import { call } from "./lab.js";

const errors = [];
const build = (withReturn) => {
    const app = express();
    app.get("/books/:id", async (req, res) => {
        if (withReturn) return res.status(404).json({ error: "Not found" });
        res.status(404).json({ error: "Not found" });
        res.json(null);
    });
    app.use((err, req, res, next) => { errors.push(err.code); });
    return app;
};
console.log((await call(build(false), "GET /books/1")).status, errors);
// 404 [ 'ERR_HTTP_HEADERS_SENT' ]
errors.length = 0;
console.log((await call(build(true), "GET /books/1")).status, errors);  // 404 []
// Trade-off: none. A linter rule or the habit "return res..." prevents it.
```

2. The error handler sends the HTML page of Express instead of JSON

```text
app.use((err, req, res) => {
    res.status(500).json({ error: "Something went wrong" });
});
```

#### 1. Express Counts Parameters **Four, even if unused**

This function has three parameters. For Express it is a normal middleware `(req, res, next)`, and it is skipped when there is an error. The names do not matter, only the number.

```javascript
// Approach: the same handler with three and with four parameters.
import express from "express";
import { call } from "./lab.js";

const run = async (handler) => {
    const app = express();
    app.set("env", "test");
    app.get("/", () => { throw new Error("boom"); });
    app.use(handler);
    const r = await call(app, "GET /");
    return `${handler.length} parameters -> ${r.headers.get("content-type").split(";")[0]}`;
};
console.log(await run((err, req, res) => res.status(500).json({ error: "sorry" })));
// 3 parameters -> text/html
console.log(await run((err, req, res, next) => res.status(500).json({ error: "sorry" })));
// 4 parameters -> application/json
// Trade-off: a linter may complain about the unused next. Switch off that rule for this line.
```

> **Interactive animation:** `q-four-params`

3. Pass the user's ID to a logger deep inside the code

```text
route -> service -> repository -> log("query took 50 ms")   // for which request?
Passing requestId through ten functions is ugly.
```

#### 1. Hand It Through Everywhere **Honest, but noisy**

Each function gets one more parameter, although only the last one needs it.

```javascript
// Approach: an extra parameter in every function.
const repository = (id, ctx) => `[${ctx.requestId}] find ${id}`;
const service = (id, ctx) => repository(id, ctx);
console.log(service("dune", { requestId: "r1" }));  // [r1] find dune
// Trade-off: clear and easy to test. Unpleasant with many layers.
```

#### 2. AsyncLocalStorage **A variable per request**

Node has a box that belongs to one chain of asynchronous calls. A middleware puts the request ID in, and any function that runs *because of this request* can read it, also after ten `await`s.

```javascript
// Approach: two requests at the same time, and nothing gets mixed up.
import express from "express";
import { AsyncLocalStorage } from "node:async_hooks";
import { call, sleep } from "./lab.js";

const context = new AsyncLocalStorage();
const lines = [];
const log = (text) => lines.push(`[${context.getStore()?.requestId ?? "-"}] ${text}`);

const repository = async (id) => { await sleep(id === "dune" ? 20 : 5); log(`find ${id}`); };

const app = express();
app.use((req, res, next) => context.run({ requestId: req.get("X-Request-Id") }, next));
app.get("/books/:id", async (req, res) => { await repository(req.params.id); res.sendStatus(204); });

await Promise.all([
    call(app, "GET /books/dune", null, { "X-Request-Id": "r1" }),
    call(app, "GET /books/emma", null, { "X-Request-Id": "r2" }),
]);
console.log(lines);  // [ '[r2] find emma', '[r1] find dune' ]
// Trade-off: invisible input. Good for logs and traces, bad for business rules.
```

<a id="34-architecture"></a>

## 34. Layered Architecture: Routes, Services & Data

### Theory

- **Route** `HTTP in, HTTP out` <!-- good -->
- **Service** `The rules of the business` <!-- great -->
- **Repository** `The queries` <!-- good -->
- **Direction** `Always inwards` <!-- great -->

In a small app everything stands in the route handler. With forty routes this becomes a problem: the same rule exists three times, and to test it you need a running server and a database. **Layers** separate three questions: *What does HTTP want?* *What does the business want?* *How is it stored?*

1. **The route (controller)** reads the request, calls one function, and turns the result into a status and JSON.
2. **The service** contains the rules: "an order needs at least one line", "gold customers pay no shipping". It knows neither `req` nor MongoDB.
3. **The repository** contains the queries. Only it knows collections and indexes.
4. **Dependencies are passed in.** The service *gets* its repository as a parameter. In a test it gets a simple object instead.
5. **Folders by feature,** not by kind. `orders/` contains the route, service, repository and test of the orders.

```javascript
import express from "express";
import { call, freshDb } from "./lab.js";

// orders/errors.js
class DomainError extends Error { constructor(code, message) { super(message); this.code = code; } }

// orders/service.js - pure rules. No req, no res, no MongoDB.
const createOrderService = ({ books, orders }) => ({
    async place(customerId, lines) {
        if (!lines.length) throw new DomainError("EMPTY_ORDER", "An order needs at least one book");
        const found = await books.findMany(lines.map((l) => l.bookId));
        const cents = lines.reduce((sum, l) => sum + found.get(l.bookId).cents * l.qty, 0);
        const shipping = cents >= 3000 ? 0 : 490;
        return orders.add({ customerId, lines, cents, shipping });
    },
});

// orders/repository.js - the only place with queries
const createRepositories = (db) => ({
    books: { findMany: async (ids) => new Map((await db.collection("books").find({ _id: { $in: ids } }).toArray()).map((b) => [b._id, b])) },
    orders: { add: async (order) => { await db.collection("orders").insertOne({ _id: "o1", ...order }); return { id: "o1", ...order }; } },
});

// orders/routes.js - translates between HTTP and the service
const STATUS = { EMPTY_ORDER: 400 };
const createApp = (service) => {
    const app = express();
    app.use(express.json());
    app.post("/orders", async (req, res) => res.status(201).json(await service.place("ann", req.body.lines)));
    app.use((err, req, res, next) => res.status(STATUS[err.code] ?? 500).json({ error: STATUS[err.code] ? err.message : "Something went wrong" }));
    return app;
};

// main.js - the only place that knows everything
const db = await freshDb();
await db.collection("books").insertOne({ _id: "dune", cents: 950 });
const app = createApp(createOrderService(createRepositories(db)));

const ok = await call(app, "POST /orders", { lines: [{ bookId: "dune", qty: 2 }] });
console.log(ok.status, ok.body.cents, ok.body.shipping);  // 201 1900 490
console.log(await call(app, "POST /orders", { lines: [] }));
// { status: 400, body: { error: 'An order needs at least one book' } }
```

```text
Example 1: Folders by feature

  src/
    orders/    routes.js  service.js  repository.js  service.test.js
    books/     routes.js  service.js  repository.js
    users/     ...
    shared/    errors.js  logger.js  db.js
    app.js     puts the routers together
    server.js  settings, connection, listen
```

> **Analogy** 🎬
>
> **Picture it — a hotel**
>
> The reception speaks all languages and fills in forms (route). The manager decides who gets a discount (service). The warehouse knows where the towels are (repository). The manager does not care whether the guest came by phone or by email, and never walks to the warehouse.

> **Interactive animation:** `mern-layers`

#### When to Use It & How to Approach Problems with It

1. **Three routes and simple CRUD?** No layers. A route with Mongoose is honest and short.
2. **A rule appears in a second place, or you are afraid to change something?** Extract a service.
3. **A repository for every query?** Only if you have many or complicated queries, or want to test the service without a database.
4. **Several teams?** Draw borders between features and let them call each other only through services. This is called a **modular monolith**, and is often better than microservices.

- **Strength — Rules can be tested in milliseconds, without a server or database.**
- **Strength — A new entry point is cheap.** A job or a command line tool calls the same service.
- **Weakness — More files.** For simple CRUD, three files that only pass data along are noise.
- **Weakness — Discipline.** One `import mongoose` in a service, and the border is gone.

> **Warning**
>
> Do not pass `req` into the service. It is tempting ("I only need the user"), and from then on, no test and no background job can call it without a fake request.

> **Key idea**
>
> Rules in the middle, technology at the edge, and the edge may know the middle, but never the other way round.

### Questions

1. Where does this line belong?

```text
A) if (order.status === "shipped") throw new DomainError("TOO_LATE", ...)
B) res.set("Location", `/orders/${id}`)
C) .find({ customerId }).sort({ at: -1 }).limit(20)
D) const { page } = PageQuery.parse(req.query)
```

#### 1. Ask What Would Change It **One reason per layer**

Imagine three changes. *We use GraphQL instead of REST*: B and D change, so they are in the route. *We use PostgreSQL*: C changes, so it is in the repository. *Orders can be cancelled until delivery*: A changes, so it is in the service.

```javascript
// Approach: name the reason for a change, and you get the layer.
const layerFor = { "HTTP changes": "route", "database changes": "repository", "business changes": "service" };
const lines = { A: "business changes", B: "HTTP changes", C: "database changes", D: "HTTP changes" };
console.log(Object.entries(lines).map(([line, reason]) => `${line}: ${layerFor[reason]}`).join(" | "));
// A: service | B: route | C: repository | D: route
// Trade-off: there are borderline cases, such as "at most 20 per page". Decide once and stay with it.
```

2. Test "no shipping costs from 30 euros" without a database

```text
The rule is in the service. The test must not need more than a millisecond.
```

#### 1. Pass In a Simple Object **Fake repository**

The service only knows that `books.findMany` exists. In the test, a `Map` does the job. No mocking library is needed.

```javascript
// Approach: build the service with fakes and look at the border values.
import assert from "node:assert/strict";

const createOrderService = ({ books, orders }) => ({
    async place(lines) {
        const found = await books.findMany(lines.map((l) => l.bookId));
        const cents = lines.reduce((sum, l) => sum + found.get(l.bookId).cents * l.qty, 0);
        return orders.add({ cents, shipping: cents >= 3000 ? 0 : 490 });
    },
});
const shippingFor = async (cents) => {
    const service = createOrderService({
        books: { findMany: async () => new Map([["b", { cents }]]) },
        orders: { add: async (order) => order },
    });
    return (await service.place([{ bookId: "b", qty: 1 }])).shipping;
};

assert.equal(await shippingFor(2999), 490);
assert.equal(await shippingFor(3000), 0);
console.log("both border values are right");  // both border values are right
// Trade-off: the fake can differ from the real repository. So test the repository once against a real database (topic 46).
```

> **Interactive animation:** `q-fake-repo`

3. Cancel an order: from the page, from a nightly job, and by email reply

```text
The code is in the route: app.post("/orders/:id/cancel", (req, res) => { 40 lines })
```

#### 1. One Use Case, Three Doors **The service is the shared part**

If the forty lines are in the route, the job must send an HTTP request to its own server, or copy the code. In a service, all three doors lead into the same room.

```javascript
// Approach: one function, called from three places.
const createCancel = (orders) => (orderId, reason) => {
    const order = orders.get(orderId);
    if (order.status === "shipped") return { ok: false, why: "already shipped" };
    order.status = "cancelled";
    order.reason = reason;
    return { ok: true };
};

const orders = new Map([["o1", { status: "open" }], ["o2", { status: "shipped" }], ["o3", { status: "open" }]]);
const cancel = createCancel(orders);

const route = (req) => (cancel(req.params.id, "customer").ok ? 204 : 409);
const nightlyJob = () => [...orders].filter(([, o]) => o.status === "open").map(([id]) => cancel(id, "not paid").ok);
const emailReply = (text) => cancel(text.match(/o\d/)[0], "email");

console.log("route:", route({ params: { id: "o1" } }), "| email:", emailReply("please cancel o2"), "| job:", nightlyJob());
// route: 204 | email: { ok: false, why: 'already shipped' } | job: [ true ]
// Trade-off: one more file. It pays off from the second door on.
```

<a id="35-api-design"></a>

## 35. API Design: Pagination, Versioning & Idempotency

### Theory

- **Page Lists** `Cursor, not offset` <!-- great -->
- **Repeatable Writes** `Idempotency-Key` <!-- great -->
- **Changes** `Add, never remove` <!-- good -->
- **Errors** `One shape everywhere` <!-- good -->

An API is a promise. Once others use it, you cannot simply change it. This topic collects the decisions that are cheap on the first day and expensive in the second year: how lists are cut into pages, how writes survive a bad network, and how the API can grow without breaking anyone.

1. **Every list needs a limit.** Without one, the answer grows until something breaks.
2. **Offset pagination** (`skip` 10,000, `limit` 20) reads and throws away 10,000 entries. It also shows entries twice when something new is added at the top.
3. **Cursor pagination** says: "20 after *this* one". It is equally fast on every page.
4. **An idempotency key** makes `POST` repeatable. The client invents an ID for the *intention*, and the server does the work only once.
5. **Adding is safe, removing and renaming is not.** New fields do not disturb old clients.

```javascript
import express from "express";
import { call, freshDb } from "./lab.js";
const books = (await freshDb()).collection("books");
await books.insertMany(Array.from({ length: 7 }, (_, i) => ({ _id: i + 1, title: `Book ${i + 1}`, price: [5, 9, 5, 7, 9, 5, 7][i] })));
await books.createIndex({ price: 1, _id: 1 });

const encode = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const decode = (s) => JSON.parse(Buffer.from(s, "base64url"));

const app = express();
app.get("/books", async (req, res) => {
    const limit = Math.min(Number(req.query.limit) || 20, 100);
    const after = req.query.cursor && decode(req.query.cursor);
    // same price: continue by _id. Otherwise: a higher price.
    const filter = after ? { $or: [{ price: after.price, _id: { $gt: after._id } }, { price: { $gt: after.price } }] } : {};
    const rows = await books.find(filter).sort({ price: 1, _id: 1 }).limit(limit + 1).toArray();
    const items = rows.slice(0, limit);
    const last = items.at(-1);
    res.json({ items: items.map((b) => `${b.price}/${b._id}`), next: rows.length > limit ? encode({ price: last.price, _id: last._id }) : null });
});

let cursor = "";
do {
    const { body } = await call(app, `GET /books?limit=3&cursor=${cursor}`);
    console.log(body.items, body.next ? "more" : "end");
    cursor = body.next;
} while (cursor);
// [ '5/1', '5/3', '5/6' ] more
// [ '7/4', '7/7', '9/2' ] more
// [ '9/5' ] end
```

One extra document (`limit + 1`) tells you whether there is a next page, without counting. In a public API, also check the decoded cursor with a schema.

#### Idempotency: The Same Order Only Once

```text
Example 1: Why it is needed

  App    POST /orders   Idempotency-Key: 7f3a   --->  order is created
         <---  X   the connection breaks, the answer is lost
  App    "Did it work?"  tries again, same key  --->  key is known: no second order,
         <---  201 with the FIRST order               give back the stored answer
```

#### Growing Without Breaking

1. **Allowed at any time:** a new endpoint, a new optional field in the request, a new field in the answer.
2. **A break:** removing or renaming a field, changing its type, making something required, a new meaning for an old value.
3. **If a break is necessary:** `/v2/books` beside `/v1/books`. Both call the same service. Announce the end with the headers `Deprecation` and `Sunset`, and watch who still uses the old one.
4. **Document with OpenAPI.** Zod 4 can produce the JSON Schema: `z.toJSONSchema(NewBook)`.

> **Analogy** 🎬
>
> **Picture it — a bookmark**
>
> Offset is "I was on page 214". If someone tears out or adds pages, you are in the wrong place, and you have to count from the start. A cursor is a bookmark: it lies at a certain sentence, no matter what happens in front of it.

> **Interactive animation:** `mern-pagination`

#### When to Use It & How to Approach Problems with It

1. **Endless scrolling, feeds, large tables, exports?** Cursor.
2. **An admin table with page numbers and few thousand rows?** Offset is fine and simpler.
3. **A `POST` that costs money or sends something?** Always with an idempotency key.
4. **An API only for your own React app, deployed together?** You need no versions. Change both sides, and mind the old tabs ([topic 49](#49-cicd)).

- **Strength — Cursors.** Constant speed, nothing twice, nothing missed.
- **Strength — Idempotency.** "try again" becomes safe, for users and for programs.
- **Weakness — No jumping to page 57 with cursors, and no cheap total number.**

> **Warning**
>
> The sort order must be **unique**. If you sort only by price, books with the same price can get lost at the border of a page. Always add `_id` as the last sort field.

> **Interview**
>
> "Design the pagination for a feed." Say cursor, explain the second sort field, mention the index `{ createdAt: -1, _id: -1 }`, and why you load one more than you show.

### Questions

1. Page 5,000 takes 4 seconds. Page 1 takes 5 ms

```text
find().sort({ _id: 1 }).skip((page - 1) * 20).limit(20)
```

#### 1. skip Counts, It Does Not Jump **O(skip)**

An index can jump to a value, but not to "the hundred-thousandth entry". So `skip` walks over all entries before it.

```javascript
// Approach: count the index entries for both ways, deep in the list.
import { freshDb } from "./lab.js";
const books = (await freshDb()).collection("books");
await books.insertMany(Array.from({ length: 10_000 }, (_, i) => ({ _id: i })));
const keys = async (cursor) => (await cursor.explain("executionStats")).executionStats.totalKeysExamined;

console.log("skip 9000:     ", await keys(books.find().sort({ _id: 1 }).skip(9000).limit(20)));
// skip 9000:      9020
console.log("after _id 8999:", await keys(books.find({ _id: { $gt: 8999 } }).sort({ _id: 1 }).limit(20)));
// after _id 8999: 20
// Trade-off: with a cursor you can only go on, not jump. Nobody clicks on page 5,000 anyway. Offer a filter instead.
```

2. The customer clicked "Pay" twice

```text
Two POST /orders within 80 ms. Disabling the button helps against double clicks,
but not against a lost answer and an automatic retry.
```

#### 1. The Key as a Unique Document **Exactly one winner**

The client creates a random key when the *page* opens, not on each click. The server first tries to store this key. If that works, it is the first one and does the work. If not, it returns the stored answer. A unique `_id` makes sure that there can be only one winner.

```javascript
// Approach: reserve the key, do the work, store the answer under the key.
import express from "express";
import { call, freshDb, sleep } from "./lab.js";
const db = await freshDb();
const keys = db.collection("idempotency"), orders = db.collection("orders");

const app = express();
app.use(express.json());
app.post("/orders", async (req, res) => {
    const key = req.get("Idempotency-Key");
    if (!key) return res.status(400).json({ error: "Idempotency-Key is missing" });
    try {
        await keys.insertOne({ _id: key, state: "running", createdAt: new Date() });
    } catch (error) {
        if (error.code !== 11000) throw error;
        const first = await keys.findOne({ _id: key });
        if (first.state === "running") return res.status(409).json({ error: "Still working on it" });
        return res.status(first.status).json(first.body);
    }
    await sleep(20);  // payment and so on
    const body = { order: (await orders.countDocuments()) + 1 };
    await orders.insertOne({ ...body });
    await keys.updateOne({ _id: key }, { $set: { state: "done", status: 201, body } });
    res.status(201).json(body);
});

const headers = { "Idempotency-Key": "7f3a" };
const both = await Promise.all([call(app, "POST /orders", {}, headers), call(app, "POST /orders", {}, headers)]);
console.log(both.map((r) => r.status).sort());  // [ 201, 409 ]
console.log("retry later:", await call(app, "POST /orders", {}, headers), "| orders:", await orders.countDocuments());
// retry later: { status: 201, body: { order: 1 } } | orders: 1
// Trade-off: one more write per order. Delete old keys after a day with a TTL index.
```

- **Warning:** if the process dies while the state is `running`, the key is stuck. Give it a time limit, or write the key and the order in one transaction.

> **Interactive animation:** `q-idempotency`

3. Rename "name" to "title" without breaking the mobile app

```text
Old app versions live on phones for years. They read book.name.
```

#### 1. Expand, Move, Contract **Three releases**

First *add*: the answer contains both fields. Then wait until nobody reads the old one. Your log tells you which app versions still come. Only then *remove* it.

```javascript
// Approach: the same answer in three phases, seen by an old and a new client.
const book = { title: "Dune" };
const phases = {
    expand: (b) => ({ title: b.title, name: b.title }),
    contract: (b) => ({ title: b.title }),
};
const oldApp = (json) => json.name ?? "BLANK";
const newApp = (json) => json.title ?? "BLANK";

for (const [phase, view] of Object.entries(phases)) console.log(phase, "| old app:", oldApp(view(book)), "| new app:", newApp(view(book)));
// expand | old app: Dune | new app: Dune
// contract | old app: BLANK | new app: Dune
// Trade-off: a double field for months. Compared with a broken app on 50,000 phones, that is cheap.
```

<a id="36-sessions-jwt"></a>

## 36. Sessions, JWT & Refresh Token Rotation

### Theory

- **Session** `Server remembers` <!-- great -->
- **JWT** `The token carries the data` <!-- good -->
- **Access Token** `5 to 15 minutes` <!-- good -->
- **Refresh Token** `Used once, then replaced` <!-- great -->

There are two ways to prove who you are. With a **session** ([topic 16](#16-login)), the token is a random number, and the server looks it up. With a **JWT** (JSON Web Token), the token itself contains the data, and a **signature** proves that nobody changed it. The server checks it without asking a database, but it can no longer take it back.

1. **A JWT has three parts:** header, payload and signature, separated by dots. The payload is *readable* by anyone. It is signed, not encrypted.
2. **Without a lookup there is no logout.** A stolen JWT works until it expires. So it must live only a few minutes.
3. **A refresh token** fetches new access tokens. It is long-lived, is stored in the database, and is used **only once**: each use gives a new one (**rotation**).
4. **Reuse means theft.** If an old refresh token appears again, two people have it. Then end the whole family of tokens.
5. **For one web app with one server, sessions are simpler and safer.** JWTs make sense when many services must check a token.

```javascript
import { createHmac, timingSafeEqual } from "node:crypto";

// A JWT by hand, to see that there is no magic. In real code, use the package "jose" or "jsonwebtoken".
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const mac = (text, secret) => createHmac("sha256", secret).update(text).digest("base64url");
const sign = (payload, secret) => { const body = `${b64({ alg: "HS256", typ: "JWT" })}.${b64(payload)}`; return `${body}.${mac(body, secret)}`; };
function verify(token, secret, now) {
    const [header, payload, signature] = token.split(".");
    const expected = Buffer.from(mac(`${header}.${payload}`, secret));
    if (signature.length !== expected.length || !timingSafeEqual(Buffer.from(signature), expected)) return "bad signature";
    const data = JSON.parse(Buffer.from(payload, "base64url"));
    return data.exp < now ? "expired" : data;
}

const token = sign({ sub: "ann", role: "customer", exp: 1000 }, "s3cret");
console.log("anyone can read:", Buffer.from(token.split(".")[1], "base64url").toString());
// anyone can read: {"sub":"ann","role":"customer","exp":1000}

const [h, , s] = token.split(".");
const forged = `${h}.${b64({ sub: "ann", role: "admin", exp: 9999 })}.${s}`;
console.log(verify(token, "s3cret", 900).role, "|", verify(forged, "s3cret", 900), "|", verify(token, "s3cret", 2000));
// customer | bad signature | expired
```

#### Rotation with Theft Detection

```javascript
import { createHash, randomBytes } from "node:crypto";
import { freshDb } from "./lab.js";
const tokens = (await freshDb()).collection("refreshTokens");
const hash = (t) => createHash("sha256").update(t).digest("hex");  // fast hash is fine: the token is random

async function issue(userId, family = randomBytes(8).toString("hex")) {
    const token = randomBytes(32).toString("base64url");
    await tokens.insertOne({ _id: hash(token), userId, family, used: false, expiresAt: new Date(Date.now() + 30 * 86_400_000) });
    return token;
}

async function refresh(token) {
    // Mark as used in one atomic step, so that two parallel requests cannot both win.
    const row = await tokens.findOneAndUpdate({ _id: hash(token), used: false, expiresAt: { $gt: new Date() } }, { $set: { used: true } });
    if (row) return { ok: true, next: await issue(row.userId, row.family) };
    const old = await tokens.findOne({ _id: hash(token) });
    if (old) await tokens.deleteMany({ family: old.family });  // used twice: somebody stole it
    return { ok: false };
}

const first = await issue("ann");
const second = (await refresh(first)).next;           // Ann's browser, normal use
console.log("thief uses the old token:", (await refresh(first)).ok);  // thief uses the old token: false
console.log("Ann must log in again:  ", (await refresh(second)).ok);  // Ann must log in again:   false
console.log("tokens left:", await tokens.countDocuments());  // tokens left: 0
```

```text
Example 1: Session or JWT?

                         session            JWT access token
  check costs            1 lookup           a calculation
  logout                 at once            when it expires
  change of role         at once            when it expires
  size of the cookie     40 bytes           300 to 1,000 bytes
  several services       shared store       only the public key
```

> **Analogy** 🎬
>
> **Picture it — a hotel key card and a passport**
>
> A key card (session) is only a number. The reception can block it in a second. A passport (JWT) contains your data and a seal. Any border can check it without calling your country, but if it is stolen, it stays valid until its date. That is why such passports should be valid for only ten minutes.

> **Interactive animation:** `mern-refresh-rotation`

#### When to Use It & How to Approach Problems with It

1. **One React app and one API?** Session cookie. Finished.
2. **Several services or partners that check tokens on their own?** JWT with a public key (RS256 or ES256), 5 to 15 minutes, plus refresh tokens.
3. **A mobile app?** Refresh token in the secure storage of the phone.
4. **"JWT scales better"?** One lookup in Redis takes less than a millisecond. This is almost never the real problem.

- **Strength — JWT.** Services can check without a shared database.
- **Strength — Rotation.** A theft is noticed, instead of lasting for months.
- **Weakness — JWT.** No recall without a block list, and then you have a lookup again.
- **Weakness — Two tokens mean more code.** Expiry, renewal, parallel requests.

> **Warning**
>
> Always say which algorithm you accept: `jwt.verify(token, key, { algorithms: ["HS256"] })`. Otherwise an attacker may choose one that suits them. And never put secrets into the payload.

> **Interview**
>
> "Where do you store the tokens in the browser?" Refresh token in an `HttpOnly`, `Secure`, `SameSite=Strict` cookie with `Path=/auth`. Access token only in memory. Or simply a session cookie.

### Questions

1. An employee is dismissed, but can still log in for hours

```text
Access token: JWT, valid for 8 hours, contains { role: "admin" }
The account was blocked at 10:00. The token is valid until 17:00.
```

#### 1. Trust the Token Completely **Valid until 17:00**

The server only checks signature and date. It does not notice that something has changed.

```javascript
// Approach: calculate how long a blocked user stays inside.
const minutesInside = ({ tokenMinutes, lookup }) => (lookup ? 0 : tokenMinutes);
console.log("8 h token:       ", minutesInside({ tokenMinutes: 480 }), "min");
// 8 h token:        480 min
console.log("10 min token:    ", minutesInside({ tokenMinutes: 10 }), "min");
// 10 min token:     10 min
console.log("session / lookup:", minutesInside({ lookup: true }), "min");  // session / lookup: 0 min
// Trade-off: the lifetime of the token is exactly the time in which you have no control.
```

#### 2. Short Lifetime Plus a Version Number **At most 10 minutes, or none**

Keep access tokens short, and check the account at each refresh. For critical actions, compare a `tokenVersion` with the database. If you increase this number in the user, all old tokens are invalid at once.

```javascript
// Approach: critical routes compare the version from the token with the one in the database.
import jwt from "jsonwebtoken";
const users = new Map([["eve", { blocked: false, tokenVersion: 1 }]]);
const KEY = "a-long-random-secret-from-the-environment";

const login = (id) => jwt.sign({ sub: id, v: users.get(id).tokenVersion }, KEY, { expiresIn: "10m" });
function check(token, { critical = false } = {}) {
    const { sub, v } = jwt.verify(token, KEY, { algorithms: ["HS256"] });
    if (critical && users.get(sub).tokenVersion !== v) return "401 token was withdrawn";
    return "200";
}

const token = login("eve");
users.get("eve").tokenVersion++;  // dismissed: withdraw everything
console.log("read a list:   ", check(token));  // read a list:    200
console.log("delete a user: ", check(token, { critical: true }));
// delete a user:  401 token was withdrawn
// Trade-off: one lookup on critical routes. If all your routes are critical, use sessions.
```

2. Five requests at once get 401, and the user is logged out

```text
The access token expires. The page starts 5 requests, all get 401,
all 5 use the same refresh token -> "used twice: theft!" -> logout
```

#### 1. One Refresh for All **Share the promise**

The protection against theft hits your own app. Make sure that only one refresh runs at a time, and let all others wait for the same promise.

```javascript
// Approach: remember the running refresh and hand it to everybody.
import { sleep } from "./lab.js";

let refreshCalls = 0;
const server = { token: "old", async refresh() { refreshCalls++; await sleep(10); return (this.token = "new"); } };
let accessToken = "expired";
let running = null;

const refreshOnce = () => (running ??= server.refresh().then((t) => { accessToken = t; }).finally(() => { running = null; }));

async function request(name) {
    if (accessToken !== server.token) await refreshOnce();
    return `${name}: ok`;
}
console.log(await Promise.all(["books", "cart", "me", "orders", "news"].map(request)));
// [ 'books: ok', 'cart: ok', 'me: ok', 'orders: ok', 'news: ok' ]
console.log("refresh calls:", refreshCalls);  // refresh calls: 1
// Trade-off: works inside one tab. Between tabs, use navigator.locks or a short grace period on the server.
```

> **Interactive animation:** `q-refresh-once`

3. Is this token safe?

```text
{ "sub": "ann", "email": "ann@x.io", "plan": "pro", "cardLast4": "4242", "internalNote": "difficult customer" }
"It is OK, the token is signed."
```

#### 1. Signed Is Not Encrypted **Everyone can read it**

A signature protects against *changes*, not against *reading*. The token lies in the browser, in logs and in proxies. Put in only what every service needs: the ID, perhaps the role, and the expiry.

```javascript
// Approach: decode without knowing the key.
import jwt from "jsonwebtoken";
const token = jwt.sign({ sub: "ann", internalNote: "difficult customer" }, "very-secret-key", { noTimestamp: true });

console.log(jwt.decode(token));  // no key needed
// { sub: 'ann', internalNote: 'difficult customer' }
const small = jwt.sign({ sub: "ann" }, "very-secret-key", { noTimestamp: true });
console.log(token.length, "characters ->", small.length);  // 147 characters -> 99
// Trade-off: with fewer fields, a service must look up details itself. These details are then also up to date.
```

<a id="37-authorization"></a>

## 37. Authorization: Roles, Ownership & Policies

### Theory

- **Authentication** `Who are you?` <!-- good -->
- **Authorization** `May you do this?` <!-- great -->
- **Top Risk** `Missing ownership check` <!-- bad -->
- **Rule** `Deny by default` <!-- great -->

Logging in proves *who* someone is. **Authorization** decides *what they may do*. Broken access control has been number one in the OWASP Top 10 since 2021, and the typical mistake is simple: the route checks that you are logged in, but not that the order is *yours*.

1. **Roles (RBAC):** groups with fixed rights, such as customer, editor, admin. Good for areas of an app.
2. **Ownership:** you may edit *your own* review. A role cannot express this. You need the object.
3. **Attributes (ABAC):** rules with several conditions: "editors may change books of their own publisher until they are published".
4. **Put the condition into the query.** `findOne({ _id, customerId: me })` cannot return somebody else's order.
5. **Deny by default.** What is not explicitly allowed is forbidden, also for new routes and new roles.

```javascript
import express from "express";
import { call, freshDb } from "./lab.js";
const orders = (await freshDb()).collection("orders");
await orders.insertMany([{ _id: "o1", customer: "ann", total: 26 }, { _id: "o2", customer: "bob", total: 99 }]);

const app = express();
app.use((req, res, next) => { req.userId = req.get("X-Demo-User"); next(); });  // stands for the session

app.get("/unsafe/orders/:id", async (req, res) => res.json(await orders.findOne({ _id: req.params.id })));

app.get("/orders/:id", async (req, res) => {
    const order = await orders.findOne({ _id: req.params.id, customer: req.userId });  // the rule is in the query
    order ? res.json(order) : res.status(404).json({ error: "Not found" });
});

const ann = { "X-Demo-User": "ann" };
console.log("unsafe:", (await call(app, "GET /unsafe/orders/o2", null, ann)).body);
// unsafe: { _id: 'o2', customer: 'bob', total: 99 }
console.log("safe:  ", (await call(app, "GET /orders/o2", null, ann)).body, (await call(app, "GET /orders/o1", null, ann)).body);
// safe:   { error: 'Not found' } { _id: 'o1', customer: 'ann', total: 26 }
```

This hole is called **IDOR** (insecure direct object reference) or BOLA. The answer is 404, not 403, so that nobody can find out which order numbers exist.

#### Policies in One Place

If rules are spread over forty routes, nobody knows them all. Write them as functions in one file: who, does what, with which object.

```javascript
// policy.js - every rule is one line. What is not here is forbidden.
const rules = {
    "review:read": () => true,
    "review:edit": (user, review) => user.id === review.author,
    "review:delete": (user, review) => user.id === review.author || user.role === "moderator",
    "book:edit": (user, book) => user.role === "admin" || (user.role === "editor" && user.publisher === book.publisher && !book.published),
};
const can = (user, action, object) => Boolean(user && rules[action]?.(user, object));

const ann = { id: "ann", role: "customer" };
const mod = { id: "mia", role: "moderator" };
const review = { author: "ann" };

console.log(can(ann, "review:edit", review), can(mod, "review:edit", review), can(mod, "review:delete", review));
// true false true
console.log(can(ann, "book:destroy", {}), can(null, "review:edit", review));  // false false
```

```text
Example 1: Three questions, always in this order

  1. Do I know you?               no  -> 401
  2. May you use this function?   no  -> 403     (role)
  3. Is this object yours?        no  -> 404     (ownership, inside the query)
```

> **Analogy** 🎬
>
> **Picture it — a block of flats**
>
> The key to the front door proves that you live here (authentication). It does not open the neighbour's flat (ownership). The caretaker has a key to the cellar (role). IDOR is a building where each key opens all flats, and people only trust that nobody tries.

> **Interactive animation:** `mern-idor`

#### When to Use It & How to Approach Problems with It

1. **For each route with `:id` ask:** "What happens if I put in the number of someone else?"
2. **Two or three fixed groups?** Roles in the user document are enough.
3. **Rules depend on the object?** Policy functions like the ones above, or a library such as CASL.
4. **Several customers (companies) in one database?** Every document has a `tenantId`, and every query includes it. Build this into the repository so that nobody can forget it.

- **Strength — Conditions in the query are fast and cannot be forgotten in an `if`.**
- **Strength — One policy file can be read by everyone, and tested line by line.**
- **Weakness — Rights in the interface must be mirrored.** Hide the button, but never rely on it.

> **Warning**
>
> Lists, exports, search results and file downloads need the same check as the single object. That is where it is usually forgotten.

> **Interview**
>
> "RBAC or ABAC?" Start with roles plus ownership. Go to attributes when you begin to invent roles such as "editor-berlin-readonly".

### Questions

1. Find the hole in this route

```text
app.delete("/reviews/:id", requireLogin, async (req, res) => {
    await Review.deleteOne({ _id: req.params.id });
    res.sendStatus(204);
});
```

#### 1. Swap the ID **Ownership is missing**

Any logged-in user can delete any review. Move the rule into the filter. Moderators get a filter without the restriction.

```javascript
// Approach: build the filter from the user, then look whether something was deleted.
import { freshDb } from "./lab.js";
const reviews = (await freshDb()).collection("reviews");
await reviews.insertMany([{ _id: 1, author: "ann" }, { _id: 2, author: "bob" }, { _id: 3, author: "bob" }]);

async function remove(user, id) {
    const filter = user.role === "moderator" ? { _id: id } : { _id: id, author: user.id };
    return (await reviews.deleteOne(filter)).deletedCount ? 204 : 404;
}
console.log("ann, own:", await remove({ id: "ann" }, 1));  // ann, own: 204
console.log("ann, bob's:", await remove({ id: "ann" }, 2));  // ann, bob's: 404
console.log("moderator:", await remove({ id: "mia", role: "moderator" }, 3));  // moderator: 204
// Trade-off: the user cannot tell "does not exist" from "not yours". That is intended.
```

2. A new developer forgets the tenant filter. How do you prevent it?

```text
Two companies in one database. db.collection("invoices").find({ status: "open" })
shows the invoices of both.
```

#### 1. A Repository That Adds It **Cannot be forgotten**

Do not give the raw collection to the code of the routes. Give it an object that already knows the tenant and adds it to every filter and every new document.

```javascript
// Approach: a wrapper bound to one tenant.
import { freshDb } from "./lab.js";
const invoices = (await freshDb()).collection("invoices");

const forTenant = (collection, tenantId) => ({
    find: (filter = {}) => collection.find({ $and: [filter, { tenantId }] }).toArray(),
    insert: (doc) => collection.insertOne({ ...doc, tenantId }),  // tenantId last: it wins
});
const acme = forTenant(invoices, "acme");
const zeta = forTenant(invoices, "zeta");
await acme.insert({ _id: 1, status: "open" });
await zeta.insert({ _id: 2, status: "open", tenantId: "acme" });  // an attempt to cheat

console.log(await acme.find({ status: "open" }));  // [ { _id: 1, status: 'open', tenantId: 'acme' } ]
console.log(await acme.find({ tenantId: "zeta" }));  // []
// Trade-off: aggregate, update and delete need the same treatment. A Mongoose plugin can do it for all of them.
```

> **Interactive animation:** `q-tenant`

3. Hide the "Delete" button, or not?

```text
The React page needs to know which buttons to show.
Copying the rules into the client means two places that can differ.
```

#### 1. The Server Sends the Rights Along **permissions in the answer**

The server knows the rules. It calculates them once per object and sends the result along. The page shows buttons, and the route checks again when it is called.

```javascript
// Approach: one policy, used for the answer and for the check.
const rules = {
    edit: (user, review) => user.id === review.author,
    delete: (user, review) => user.id === review.author || user.role === "moderator",
};
const withRights = (user, review) => ({
    ...review,
    can: Object.fromEntries(Object.entries(rules).map(([action, rule]) => [action, rule(user, review)])),
});
console.log(withRights({ id: "ann" }, { id: 1, author: "ann" }));
// { id: 1, author: 'ann', can: { edit: true, delete: true } }
console.log(withRights({ id: "mia", role: "moderator" }, { id: 1, author: "ann" }));
// { id: 1, author: 'ann', can: { edit: false, delete: true } }
// Trade-off: a few more bytes per object. In return, the rules exist only once.
```

<a id="38-oauth-passkeys"></a>

## 38. OAuth, OpenID Connect & Passkeys

### Theory

- **OAuth 2.0** `May this app access my data?` <!-- good -->
- **OpenID Connect** `Who is this?` <!-- great -->
- **PKCE** `Protects the code` <!-- great -->
- **Passkeys** `Login without passwords` <!-- great -->

"Sign in with Google" saves you from storing passwords. Behind it are two standards. **OAuth 2.0** lets a user give an app limited access to their data at another service. **OpenID Connect** (OIDC) adds an **ID token** that says who the user is. **Passkeys** go a step further: a key pair on the phone or laptop replaces the password completely.

1. **Your app never sees the Google password.** The user types it only at Google.
2. **The code comes through the browser, the tokens do not.** Google sends back a short-lived **code**. Your *server* exchanges it for tokens.
3. **`state`** is a random value that proves that the answer belongs to a login *you* started. It prevents CSRF.
4. **PKCE** binds the code to the browser that began. A stolen code is useless without the `code_verifier`.
5. **At the end you create your own session** ([topic 16](#16-login)). Google's tokens are not the session of your app.

```javascript
import { createHash, randomBytes } from "node:crypto";

// Step 1: your server prepares the trip to the provider.
const random = () => randomBytes(32).toString("base64url");
const challengeOf = (verifier) => createHash("sha256").update(verifier).digest("base64url");

function startLogin(session) {
    session.state = random();
    session.verifier = random();
    session.nonce = random();
    return "https://accounts.google.com/o/oauth2/v2/auth?" + new URLSearchParams({
        client_id: "my-app", redirect_uri: "https://shop.example/auth/callback", response_type: "code",
        scope: "openid email profile", state: session.state, nonce: session.nonce,
        code_challenge: challengeOf(session.verifier), code_challenge_method: "S256",
    });
}
const session = {};
const url = new URL(startLogin(session));
console.log([...url.searchParams.keys()].join(" "));
// client_id redirect_uri response_type scope state nonce code_challenge code_challenge_method

// Step 2: the provider checks PKCE when your server exchanges the code.
const challenge = url.searchParams.get("code_challenge");
console.log("real app:", challengeOf(session.verifier) === challenge, "| thief with the code only:", challengeOf("guess") === challenge);
// real app: true | thief with the code only: false
```

#### The Callback on Your Server

This part needs a real account at a provider, so it was **not run** for this course. The library [openid-client](https://github.com/panva/openid-client) does the checks.

```javascript
import * as oidc from "openid-client";
const google = await oidc.discovery(new URL("https://accounts.google.com"), process.env.GOOGLE_ID, process.env.GOOGLE_SECRET);

app.get("/auth/callback", async (req, res) => {
    const { state, verifier, nonce } = req.session.login;          // saved in step 1
    const tokens = await oidc.authorizationCodeGrant(google, new URL(req.originalUrl, process.env.BASE_URL), {
        expectedState: state, pkceCodeVerifier: verifier, expectedNonce: nonce,
    });
    const { sub, email, email_verified, name } = tokens.claims();
    const user = await users.findOneAndUpdate(
        { google: sub },                                            // sub never changes, the email can
        { $setOnInsert: { name, email, emailVerified: email_verified } },
        { upsert: true, returnDocument: "after" },
    );
    await startSession(res, user._id);                              // our own cookie, as in topic 16
    res.redirect("/");
});
```

#### Passkeys in Four Sentences

```text
Example 1: A login with a passkey

  Registration  the device creates a key pair FOR THIS WEBSITE
                private key stays in the device, public key goes to your server
  Login         server sends a random challenge
                user confirms with fingerprint, device signs the challenge
                server checks the signature with the public key
```

Nothing secret is stored on your server. And because the key belongs to one domain, a fake website gets nothing: passkeys cannot be phished. Use the package `@simplewebauthn/server`.

> **Analogy** 🎬
>
> **Picture it — a hotel and an ID card**
>
> You do not give the hotel the key to your house to prove your name. You go to the town hall (Google), prove there who you are, and get a sealed letter. The hotel checks the seal and then gives you *its own* room key: the session.

> **Interactive animation:** `mern-oauth`

#### When to Use It & How to Approach Problems with It

1. **A consumer app?** Offer Google and Apple, plus email login. Add passkeys.
2. **Customers are companies?** They want single sign-on through OIDC or SAML with their own directory.
3. **You do not want to run this yourself?** Services such as Auth0, Clerk or Cognito, or a library such as Better Auth or Keycloak on your own server.
4. **Only login?** Ask for the scopes `openid email` and nothing else. Every additional right costs trust.

- **Strength — No passwords, no "forgot password", no stolen hashes.**
- **Strength — Second factor and protection against robots are done by the provider.**
- **Weakness — Dependence.** If the provider blocks an account, your user is locked out. Offer a second way.
- **Weakness — Several steps.** Errors in the redirect address are the most common problem in the beginning.

> **Warning**
>
> Do not connect accounts automatically by email address unless `email_verified` is true *and* you trust the provider. Otherwise someone creates an account there with a foreign address and gets into your user's account.

### Questions

1. What does "state" protect you from?

```text
An attacker starts a login with THEIR Google account, stops before the callback,
and sends Ann the link /auth/callback?code=attackers-code
```

#### 1. Without state, Ann Ends Up in the Wrong Account **Login CSRF**

If Ann opens the link, her browser completes the login of the attacker. She is now in *their* account, and saves her credit card there. The `state` in Ann's session does not match, so your server refuses.

```javascript
// Approach: compare the state from the address with the one in the session.
function callback(session, query, { checkState }) {
    if (checkState && (!session.state || session.state !== query.state)) return "403 this login was not started here";
    return `logged in as ${query.code.split("-")[0]}`;
}
const annsSession = {};  // Ann has not started a login
const evilLink = { code: "attacker-code", state: "xyz" };

console.log("without check:", callback(annsSession, evilLink, { checkState: false }));
// without check: logged in as attacker
console.log("with check:   ", callback(annsSession, evilLink, { checkState: true }));
// with check:    403 this login was not started here
// Trade-off: none. Libraries do it for you, if you hand over the expected value.
```

> **Interactive animation:** `q-oauth-state`

2. Which field identifies the user?

```text
ID token: { sub: "1098...", email: "ann@old-company.com", name: "Ann Lee" }
Ann changes her job. Her address is given to a new Ann.
```

#### 1. sub, Not email **Stable identity**

`sub` is the permanent number of the user at this provider. Addresses change and are given to others. Store the pair of provider and `sub`, and treat the email as contact data.

```javascript
// Approach: look up the new employee with both strategies.
const users = [{ id: 1, name: "old Ann", google: "1098", email: "ann@company.com" }];
const newEmployee = { sub: "7777", email: "ann@company.com" };

const byEmail = users.find((u) => u.email === newEmployee.email);
const bySub = users.find((u) => u.google === newEmployee.sub);
console.log("by email:", byEmail?.name ?? "new account", "| by sub:", bySub?.name ?? "new account");
// by email: old Ann | by sub: new account
// Trade-off: a user with Google AND Apple has two identities. Let them connect both while logged in.
```

3. Build the heart of a passkey login

```text
Show with Node's crypto why the server needs no secret, and why an old answer is worthless.
```

#### 1. Sign the Challenge **Public key on the server**

The device signs a random number. The server checks the signature with the public key. For each login there is a new number, so a recorded answer does not help.

```javascript
// Approach: key pair, challenge, signature, check.
import { generateKeyPairSync, randomBytes, sign, verify } from "node:crypto";

const device = generateKeyPairSync("ed25519");
const server = { publicKey: device.publicKey, challenge: null };

const login = (answer) => verify(null, server.challenge, server.publicKey, answer);

server.challenge = randomBytes(32);
const answer = sign(null, server.challenge, device.privateKey);  // after the fingerprint
console.log("login:", login(answer));  // login: true

server.challenge = randomBytes(32);                               // the next login
console.log("recorded answer:", login(answer));  // recorded answer: false
const thief = generateKeyPairSync("ed25519");
console.log("other device:", login(sign(null, server.challenge, thief.privateKey)));
// other device: false
// Trade-off: real WebAuthn also signs the domain and a counter. Use a library, never this sketch.
```

<a id="39-security"></a>

## 39. API Security: Injection, XSS, CSRF & Rate Limits

### Theory

- **Injection** `Data becomes a command` <!-- bad -->
- **XSS** `Foreign script on your page` <!-- bad -->
- **CSRF** `Foreign page uses your cookie` <!-- bad -->
- **Defence** `Several simple layers` <!-- great -->

Security is not one big wall but many small, boring habits. This topic goes through the attacks that hit MERN apps, and gives one or two habits against each. The principle is **defence in depth**: when one layer fails, the next one holds.

1. **NoSQL injection:** an object arrives where you expected a text ([topic 10](#10-operators)). *Habit: a schema for every input.*
2. **XSS:** a user saves `<img onerror=...>`, and other visitors run it. *Habit: let React print text, and set a Content Security Policy.*
3. **CSRF:** a foreign page sends a form to your server, and the browser adds the cookie. *Habit: `SameSite` cookies and an origin check.*
4. **Brute force:** thousands of passwords per minute. *Habit: rate limits per IP address and per account.*
5. **SSRF:** your server fetches an address that a user gave it, and it is an internal one. *Habit: allow only known hosts.*
6. **Supply chain:** an npm package turns evil. *Habit: few packages, `npm ci`, updates with a delay, no install scripts without need.*

```javascript
import express from "express";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import { call, listen } from "./lab.js";

const app = express();
app.disable("x-powered-by");
app.use(helmet({ contentSecurityPolicy: { directives: { defaultSrc: ["'self'"], imgSrc: ["'self'", "https://img.shop.example"] } } }));
app.use(express.json({ limit: "50kb" }));

// Changing requests must come from our own page.
app.use((req, res, next) => {
    const site = req.get("Sec-Fetch-Site");
    const foreign = site && !["same-origin", "none"].includes(site);
    if (foreign && !["GET", "HEAD", "OPTIONS"].includes(req.method)) return res.status(403).json({ error: "Foreign origin" });
    next();
});
app.post("/login", rateLimit({ windowMs: 60_000, limit: 3 }), (req, res) => res.sendStatus(401));
app.post("/email", (req, res) => res.sendStatus(204));

app.get("/page", (req, res) => res.send("<h1>Shop</h1>"));

const h = (await call(app, "GET /page")).headers;
console.log(h.get("content-security-policy").split(";").slice(0, 2), h.get("x-content-type-options"), h.get("x-powered-by"));
// [ "default-src 'self'", "base-uri 'self'" ] nosniff null
console.log("foreign page:", (await call(app, "POST /email", {}, { "Sec-Fetch-Site": "cross-site" })).status);
// foreign page: 403
console.log("own page:    ", (await call(app, "POST /email", {}, { "Sec-Fetch-Site": "same-origin" })).status);
// own page:     204

const { url } = await listen(app);
const codes = [];
for (let i = 0; i < 5; i++) codes.push((await fetch(url + "/login", { method: "POST" })).status);
console.log("login attempts:", codes);  // login attempts: [ 401, 401, 401, 429, 429 ]
```

`Sec-Fetch-Site` is a header that all current browsers set and that JavaScript cannot fake. Programs without a browser do not send it, but they have no foreign cookies either.

#### XSS in React

```jsx
import { render, html } from "./ui.js";

const review = `<img src=x onerror="steal()">Great book`;
const link = "javascript:steal()";
const safeUrl = (url) => (/^https?:\/\//.test(url) ? url : "#");

render(
    <article>
        <p>{review}</p>
        <a href={safeUrl(link)}>Homepage</a>
    </article>
);
console.log(html());
// <article><p>&lt;img src=x onerror="steal()"&gt;Great book</p><a href="#">Homepage</a></article>
```

- React escapes text. It does **not** protect `dangerouslySetInnerHTML` and addresses that begin with `javascript:` in every case, so check links yourself.
- If you must show HTML from users, clean it with `DOMPurify`, on output and not only on input.

```text
Example 1: What each layer stops

  Schema          objects instead of text, extra fields, huge input
  Escaping        script in text
  CSP             scripts that got through anyway
  SameSite        cookies on requests from foreign pages
  Ownership       other people's data (topic 37)
  Rate limit      guessing, and expensive requests in a row
  Logs            what happened, when something got through
```

> **Analogy** 🎬
>
> **Picture it — a castle**
>
> Moat, wall, gate, guards, a locked treasury. Nobody says "we have a moat, so we can leave the treasury open". Each obstacle takes time and makes noise. That is enough to make most attackers go to somebody else's castle.

> **Interactive animation:** `mern-csrf`

#### When to Use It & How to Approach Problems with It

1. **A new route?** Four questions: Who may call it? What input is allowed? How often? What would it cost me if someone calls it a million times?
2. **Before the first release:** `helmet`, body limits, rate limits, `npm audit`, no secrets in the client.
3. **A user can enter an address or a file?** Read about SSRF and [topic 40](#40-uploads) before you begin.

- **Strength — Most layers cost one line each.**
- **Weakness — No layer is perfect.** Whoever relies on a single one has none.

> **Warning**
>
> Behind a proxy, all visitors seem to have the same IP address, and one attacker locks everybody out. Set `app.set("trust proxy", 1)` to the *exact* number of your proxies, never to `true`.

> **Tip**
>
> The [OWASP Cheat Sheets](https://cheatsheetseries.owasp.org/) are short and concrete. Read the ones about Node.js, sessions and passwords.

### Questions

1. An evil page changes the email of your logged-in user. How?

```text
<form action="https://shop.example/me/email" method="POST"> <input name="email" value="evil@x.io"> </form>
<script>document.forms[0].submit()</script>
```

#### 1. See Who Adds the Cookie **The browser does**

The form goes to your server, and the browser adds your cookie, if it is allowed to. With `SameSite=None` this works for each foreign page. `Lax` leaves the cookie out on foreign `POST` requests. A check of the origin is the second layer.

```javascript
// Approach: a model of the browser's decision.
const sendsCookie = ({ sameSite, foreignPage, method }) =>
    !foreignPage || sameSite === "None" || (sameSite === "Lax" && method === "GET");

const attack = { foreignPage: true, method: "POST" };
for (const sameSite of ["None", "Lax", "Strict"]) console.log(sameSite.padEnd(6), "cookie sent:", sendsCookie({ ...attack, sameSite }));
// None   cookie sent: true
// Lax    cookie sent: false
// Strict cookie sent: false
console.log("Lax + GET link:", sendsCookie({ foreignPage: true, method: "GET", sameSite: "Lax" }));
// Lax + GET link: true
// Trade-off: Lax allows GET links, so that a link from an email finds you logged in. That is why GET must never change anything.
```

2. Limit the login per IP address or per account?

```text
Attack A: one computer tries 10,000 passwords for ann.
Attack B: 10,000 computers try the password "123456" for 10,000 different accounts.
Attack C: 10,000 computers try passwords for ann.
```

#### 1. Both, with Different Limits **Two counters**

An IP limit stops A, but not C. An account limit stops A and C, but not B. B is stopped only by a combination: forbid common passwords, watch the overall rate of failures, and offer a second factor.

```javascript
// Approach: count both and look which attack gets stuck where.
function simulate(attempts, { perIp = 20, perAccount = 10 }) {
    const ip = new Map(), account = new Map();
    let passed = 0;
    for (const a of attempts) {
        ip.set(a.ip, (ip.get(a.ip) ?? 0) + 1);
        account.set(a.user, (account.get(a.user) ?? 0) + 1);
        if (ip.get(a.ip) <= perIp && account.get(a.user) <= perAccount) passed++;
    }
    return passed;
}
const n = 10_000;
const attack = (f) => Array.from({ length: n }, (_, i) => f(i));
console.log("A:", simulate(attack(() => ({ ip: 1, user: "ann" })), {}), "of", n);  // A: 10 of 10000
console.log("B:", simulate(attack((i) => ({ ip: i, user: `u${i}` })), {}), "of", n);
// B: 10000 of 10000
console.log("C:", simulate(attack((i) => ({ ip: i, user: "ann" })), {}), "of", n);  // C: 10 of 10000
// Trade-off: a hard lock per account lets an attacker lock Ann out. Better: slow down, or ask for a second factor.
```

> **Interactive animation:** `q-rate-limit`

3. The server should show a preview of any link. What can go wrong?

```text
POST /preview { "url": "http://169.254.169.254/latest/meta-data/" }
This address gives cloud servers their own secret keys.
```

#### 1. Your Server Is Inside **SSRF**

From the outside, nobody reaches your internal network. But your server is already in there and fetches whatever it is told to. Allow only `https`, resolve the name, and refuse private addresses.

```javascript
// Approach: check protocol and the resolved IP address.
import { BlockList, isIP } from "node:net";

const internal = new BlockList();
for (const [net, bits] of [["10.0.0.0", 8], ["172.16.0.0", 12], ["192.168.0.0", 16], ["127.0.0.0", 8], ["169.254.0.0", 16], ["0.0.0.0", 8]]) internal.addSubnet(net, bits);

const dns = { "news.example": "93.184.215.14", "evil.example": "10.0.0.5" };  // stands for a DNS lookup
function allowed(input) {
    const url = new URL(input);
    if (url.protocol !== "https:") return "no: only https";
    const ip = isIP(url.hostname) ? url.hostname : dns[url.hostname];
    return !ip || internal.check(ip) ? "no: internal or unknown address" : "ok";
}
for (const u of ["https://news.example/a", "http://169.254.169.254/x", "https://127.0.0.1/", "https://evil.example/"]) console.log(u, "->", allowed(u));
// https://news.example/a -> ok
// http://169.254.169.254/x -> no: only https
// https://127.0.0.1/ -> no: internal or unknown address
// https://evil.example/ -> no: internal or unknown address
// Trade-off: a name can change between check and request, and redirects need the same check. IPv6 too. For high risk, use a separate proxy.
```

<a id="40-uploads"></a>

## 40. File Uploads & Object Storage

### Theory

- **Store Files** `Object storage (S3, R2)` <!-- great -->
- **Store in MongoDB** `Only the key and metadata` <!-- good -->
- **Large Files** `Presigned URL, direct upload` <!-- great -->
- **Trust** `Neither name nor type` <!-- bad -->

Images, PDFs and videos do not belong in MongoDB and not on the disk of the server. The disk is gone at the next deployment, and a second server does not see it. Put files into **object storage** such as Amazon S3 or Cloudflare R2, and keep only their key, size and type in the database.

1. **Two ways to upload.** *Through your server*: simple, you can check everything, but every byte passes through Node. *Directly to storage*: the server only signs a permission, a **presigned URL**.
2. **Files arrive as `multipart/form-data`.** `express.json()` cannot read this. The package `multer` can.
3. **Never use the name of the user.** `../../app.js` is also a name. Create your own random key.
4. **The `Content-Type` is a claim.** Look at the first bytes (**magic numbers**) of the file.
5. **Limits before everything:** size, number, type, and who may upload at all.

```javascript
import express from "express";
import multer from "multer";
import { randomUUID } from "node:crypto";
import { listen } from "./lab.js";

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 1000, files: 1 } });
const isPng = (buffer) => buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));

const app = express();
app.post("/covers", upload.single("cover"), (req, res) => {
    if (!req.file || !isPng(req.file.buffer)) return res.status(400).json({ error: "Please send a PNG image" });
    const key = `covers/${randomUUID()}.png`;                      // our name, not the user's
    res.status(201).json({ keyLength: key.length, size: req.file.size });  // here: save to storage, key to MongoDB
});
app.use((err, req, res, next) => res.status(err.code === "LIMIT_FILE_SIZE" ? 413 : 500).json({ error: err.message }));

const { url } = await listen(app);
async function send(bytes, name) {
    const form = new FormData();
    form.append("cover", new Blob([bytes], { type: "image/png" }), name);
    const response = await fetch(url + "/covers", { method: "POST", body: form });
    return [name, response.status, await response.json()];
}
const png = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3];
console.log(await send(new Uint8Array(png), "dune.png"));
// [ 'dune.png', 201, { keyLength: 47, size: 11 } ]
console.log(await send("<script>alert(1)</script>", "evil.png"));
// [ 'evil.png', 400, { error: 'Please send a PNG image' } ]
console.log(await send(new Uint8Array(2000), "huge.png"));
// [ 'huge.png', 413, { error: 'File too large' } ]
```

#### Direct Upload with a Presigned URL

Your server signs: "Whoever has this address may put exactly this file at this place within five minutes." Then the browser sends the bytes directly to the storage. This needs a storage account and was **not run** here.

```javascript
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
const s3 = new S3Client({ region: "eu-central-1" });

app.post("/uploads", requireLogin, validate(NewUpload), async (req, res) => {
    const { size, type } = req.body;                               // schema: at most 5 MB, only image types
    const key = `incoming/${req.userId}/${randomUUID()}`;
    const url = await getSignedUrl(s3, new PutObjectCommand({ Bucket: "shop", Key: key, ContentType: type, ContentLength: size }), { expiresIn: 300 });
    await files.insertOne({ _id: key, owner: req.userId, state: "waiting", createdAt: new Date() });
    res.status(201).json({ key, url });
});
// Browser: await fetch(url, { method: "PUT", body: file, headers: { "Content-Type": file.type } })
```

The idea behind a signature is small enough to try it out:

```javascript
import { createHmac } from "node:crypto";
const SECRET = "only-the-server-and-the-storage-know-this";
const mac = (text) => createHmac("sha256", SECRET).update(text).digest("hex").slice(0, 16);

const presign = (key, maxBytes, expires) => ({ key, maxBytes, expires, signature: mac(`${key}|${maxBytes}|${expires}`) });
function storageAccepts({ key, maxBytes, expires, signature }, bytes, now) {
    if (mac(`${key}|${maxBytes}|${expires}`) !== signature) return "403 changed";
    if (now > expires) return "403 expired";
    return bytes > maxBytes ? "413 too large" : "200 stored";
}
const permit = presign("covers/a1.png", 5000, 100);
console.log(storageAccepts(permit, 4000, 50), "|", storageAccepts(permit, 4000, 101), "|", storageAccepts({ ...permit, key: "covers/other.png" }, 10, 50));
// 200 stored | 403 expired | 403 changed
```

```text
Example 1: What MongoDB knows about a file

  { _id: "covers/5b2e...png", owner: "ann", type: "image/png", size: 48213,
    state: "ready", width: 600, height: 900, createdAt: ... }

  The bytes are in the storage. The page gets an address, with a CDN in front.
```

> **Analogy** 🎬
>
> **Picture it — a coat check at a concert**
>
> You could carry each coat through the hall yourself (upload through the server). Or you give the guests a numbered ticket, and they bring the coats to the cloakroom on their own (presigned URL). You only keep the list of numbers.

> **Interactive animation:** `mern-presigned`

#### When to Use It & How to Approach Problems with It

1. **Small images, few users?** `multer` through the server, then to the storage. Simple and easy to check.
2. **Large files or many users?** Presigned URLs. Your server does not see a single byte.
3. **Thumbnails, virus scan, video conversion?** A background job after the upload ([topic 44](#44-jobs)).
4. **Private files?** Presigned URLs for *reading* as well, valid for a few minutes.

- **Strength — Storage is cheap, practically unlimited and very safe.**
- **Strength — Direct uploads take the load off your server.**
- **Weakness — More steps.** An upload can remain unfinished. Clean up files in the state "waiting" every night.
- **Weakness — The check comes after the upload.** So show a file only when it is `ready`.

> **Warning**
>
> Never deliver user files from your own domain without care: an HTML or SVG file can run scripts there. Use a separate domain, `Content-Disposition: attachment` and `X-Content-Type-Options: nosniff`.

### Questions

1. Attack your own upload

```text
Code: fs.writeFile("./uploads/" + req.file.originalname, req.file.buffer)
```

#### 1. The Name Is Input Too **Path traversal**

The name can contain `../`. Then the file leaves the folder and overwrites your code. (Multer cuts off folders by default. Other libraries, or Multer with `preservePath`, do not.) And two users may both send `cover.png`. Checking for `..` is a race against tricks. A name of your own has no such problem.

```javascript
// Approach: see where the file would end up.
import path from "node:path";
import { randomUUID } from "node:crypto";

const target = (name) => path.posix.join("/app/uploads", name);
console.log(target("cover.png"));  // /app/uploads/cover.png
console.log(target("../server.js"));  // /app/server.js

const EXTENSIONS = { "image/png": "png", "image/jpeg": "jpg" };
const safeTarget = (type) => EXTENSIONS[type] && `/app/uploads/${randomUUID()}.${EXTENSIONS[type]}`;
console.log(safeTarget("image/png").replace(/[0-9a-f-]{36}/, "<uuid>"), safeTarget("text/html"));
// /app/uploads/<uuid>.png undefined
// Trade-off: the original name is lost. Store it in MongoDB as a text and show it, escaped, on the page.
```

2. 200 users upload 100 MB each. The server dies

```text
multer.memoryStorage(), limit 100 MB, container with 1 GB of memory
```

#### 1. Count the Bytes in Memory **Size x simultaneous uploads**

With memory storage, each file stands completely in RAM. Ten at the same time fill the container. Streams make it small and constant, and a direct upload makes it zero.

```javascript
// Approach: memory needed for each way.
const users = 200, fileMB = 100, chunkMB = 0.064;
const needed = { memoryStorage: users * fileMB, "stream to storage": users * chunkMB, "presigned URL": 0 };
for (const [way, mb] of Object.entries(needed)) console.log(way.padEnd(18), `${Math.round(mb)} MB`, mb > 1000 ? "crash" : "ok");
// memoryStorage      20000 MB crash
// stream to storage  13 MB ok
// presigned URL      0 MB ok
// Trade-off: with a stream you cannot check the whole file before you store it. Check the first bytes and the size on the way.
```

> **Interactive animation:** `q-upload-memory`

3. The database says "ready", but the image does not exist

```text
1. browser gets a presigned URL    2. database: { state: "waiting" }
3. browser uploads (or not!)       4. browser says "done"
```

#### 1. Do Not Believe the Browser **Check, then set the state**

"Done" comes from the browser, so it is a claim. Ask the storage whether the file is there, with the right size and first bytes. Only then set `ready`. S3 can also inform you itself by an event.

```javascript
// Approach: a small state machine: waiting -> ready or rejected.
const storage = new Map([["a", { size: 4000, head: "89504e47" }], ["b", { size: 10, head: "3c68746d" }]]);
const files = new Map(["a", "b", "c"].map((key) => [key, { state: "waiting" }]));

function confirm(key) {
    const object = storage.get(key);
    const file = files.get(key);
    if (file.state !== "waiting") return file.state;       // repeating does no harm
    if (!object) return "409 nothing was uploaded";
    file.state = object.head === "89504e47" ? "ready" : "rejected";
    return file.state;
}
console.log(["a", "b", "c", "a"].map(confirm));
// [ 'ready', 'rejected', '409 nothing was uploaded', 'ready' ]
// Trade-off: one more request to the storage. Show a placeholder until the state is ready.
```

<a id="unit-8"></a>

## Unit 8 — Full-Stack Patterns

What happens between the layers: caches in the browser and in Redis, live updates, work in the background, and code that both sides share.

---

<a id="41-client-cache"></a>

## 41. Client Cache & Optimistic Updates

### Theory

- **Tool** `TanStack Query 5` <!-- great -->
- **Key** `["books", { page: 2 }]` <!-- great -->
- **Fresh** `staleTime` <!-- good -->
- **After a Write** `invalidateQueries` <!-- great -->

Data from the server in your React app is a **copy with a date**. Someone must decide when the copy is too old, when it is loaded again, and what happens if ten components want it at once. **TanStack Query** does exactly this. You give each piece of data a **key**, and it manages the cache.

1. **The key names the data.** Same key, same cache entry. Everything that changes the answer belongs into the key: page, filter, user.
2. **`staleTime`** says how long data counts as fresh. While it is fresh, nothing is loaded. The default is 0.
3. **Stale data is shown and renewed at the same time.** The user sees something at once, and it is updated in the background.
4. **After a write, call `invalidateQueries`.** This marks entries as old, and visible ones are loaded again.
5. **Optimistic update:** change the cache immediately, keep the old value, and go back if the server refuses.

```jsx
import express from "express";
import { QueryClient, QueryClientProvider, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { listen } from "./lab.js";
import { render, screen, user } from "./ui.js";

// A real server with a counter for requests
let reads = 0;
const reviews = ["Good"];
const app = express();
app.use(express.json());
app.get("/reviews", (req, res) => { reads++; res.json(reviews); });
app.post("/reviews", (req, res) => { reviews.push(req.body.text); res.sendStatus(201); });
const { url } = await listen(app);

const reviewsQuery = { queryKey: ["reviews"], queryFn: () => fetch(url + "/reviews").then((r) => r.json()), staleTime: 60_000 };

const Count = () => <b>{useQuery(reviewsQuery).data?.length ?? "?"} reviews</b>;
const List = () => <ul>{useQuery(reviewsQuery).data?.map((r) => <li key={r}>{r}</li>)}</ul>;

function Add() {
    const client = useQueryClient();
    const { mutate } = useMutation({
        mutationFn: (text) => fetch(url + "/reviews", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) }),
        onSuccess: () => client.invalidateQueries({ queryKey: ["reviews"] }),
    });
    return <button onClick={() => mutate("Great")}>Add</button>;
}

render(<QueryClientProvider client={new QueryClient()}><Count /><List /><Add /></QueryClientProvider>);
await screen.findByText("1 reviews");
console.log("two components, requests:", reads);  // two components, requests: 1

await user.click(screen.getByText("Add"));
await screen.findByText("2 reviews");
console.log("after adding, requests:", reads, screen.getAllByRole("listitem").map((li) => li.textContent));
// after adding, requests: 2 [ 'Good', 'Great' ]
```

#### An Optimistic Update, Step by Step

```text
Example 1: A "Like" that feels instant

  onMutate    1. cancel running requests for this key
              2. remember the old value
              3. write the new value into the cache        <- the user sees it now
  request     ... 200 ms ...
  onError     put the old value back, show a message
  onSettled   invalidate: the truth comes from the server
```

```jsx
import { QueryClient, QueryClientProvider, useMutation, useQuery } from "@tanstack/react-query";
import { sleep } from "./lab.js";
import { render, screen, user, waitFor } from "./ui.js";

const client = new QueryClient();
const key = ["likes", "dune"];
const server = { likes: 10, async like() { await sleep(30); throw new Error("503"); } };  // refuses

function Like() {
    const { data } = useQuery({ queryKey: key, queryFn: async () => server.likes, staleTime: Infinity });
    const like = useMutation({
        mutationFn: () => server.like(),
        onMutate: async () => {
            await client.cancelQueries({ queryKey: key });
            const before = client.getQueryData(key);
            client.setQueryData(key, before + 1);
            return { before };
        },
        onError: (_error, _input, context) => client.setQueryData(key, context.before),
        onSettled: () => client.invalidateQueries({ queryKey: key }),
    });
    return <button onClick={() => like.mutate()}>{data} likes</button>;
}

render(<QueryClientProvider client={client}><Like /></QueryClientProvider>);
await user.click(await screen.findByText("10 likes"));
await screen.findByText("11 likes");
console.log("right after the click:", screen.getByRole("button").textContent);
// right after the click: 11 likes
await waitFor(() => screen.getByText("10 likes"));
console.log("after the error:      ", screen.getByRole("button").textContent);
// after the error:       10 likes
```

> **Analogy** 🎬
>
> **Picture it — a noticeboard**
>
> The noticeboard in the hall shows a copy of the timetable with the date of printing. You read it and trust it for a while. If somebody changes the timetable, they put a note on it: "out of date". The next person who comes by fetches a new copy.

> **Interactive animation:** `mern-stale-time`

#### When to Use It & How to Approach Problems with It

1. **Data from an API in React?** TanStack Query. Not `useEffect`, not Redux.
2. **How long is it fresh?** Ask: "How bad is it if the user sees the value from X seconds ago?" Categories: hours. Stock: seconds.
3. **After a mutation:** first `invalidateQueries`. Optimistic only for small, frequent actions that almost always succeed.
4. **Form fields?** Not into the cache. They are local state.

- **Strength — Less code.** Loading, errors, retries and caching are done.
- **Strength — Feels fast.** Going back shows the list immediately.
- **Weakness — Another cache to think about.** Wrong keys show wrong data.

> **Warning**
>
> If the user is missing in the key, or the cache is not emptied at logout, the next user on the same computer sees foreign data. Call `queryClient.clear()` at logout.

> **Key idea**
>
> Server data is not state of your app. It is a cache of somebody else's state.

### Questions

1. Page 2 shows the books of page 1

```text
useQuery({ queryKey: ["books"], queryFn: () => fetchBooks(page) })
```

#### 1. Everything That Changes the Answer **Complete key**

The key is the same for both pages, so the cache finds an entry and gives it back. Think of the key as the arguments of the function.

```javascript
// Approach: use the cache directly, once with a short and once with a complete key.
import { QueryClient } from "@tanstack/react-query";
const client = new QueryClient({ defaultOptions: { queries: { staleTime: Infinity } } });
const fetchBooks = async (page) => `books of page ${page}`;

const short = (page) => client.fetchQuery({ queryKey: ["books"], queryFn: () => fetchBooks(page) });
await short(1);
console.log("short key, page 2:   ", await short(2));  // short key, page 2:    books of page 1

const complete = (page) => client.fetchQuery({ queryKey: ["books", { page }], queryFn: () => fetchBooks(page) });
await complete(1);
console.log("complete key, page 2:", await complete(2));  // complete key, page 2: books of page 2
// Trade-off: none. The ESLint plugin of TanStack Query reports missing parts.
```

2. Which queries must be invalidated after a new review?

```text
Keys: ["books", { page: 1 }]   ["books", "dune"]   ["books", "dune", "reviews"]   ["me"]
The new review belongs to dune and changes its average.
```

#### 1. Keys Are Built Like Folders **Prefix matching**

`invalidateQueries({ queryKey: ["books", "dune"] })` hits this key and everything below it. So order keys from general to special. The list shows the average too, so it is also affected.

```javascript
// Approach: look which entries become invalid.
import { QueryClient } from "@tanstack/react-query";
const client = new QueryClient();
const keys = [["books", { page: 1 }], ["books", "dune"], ["books", "dune", "reviews"], ["me"]];
const reset = () => { client.clear(); keys.forEach((k) => client.setQueryData(k, "data")); };
const invalid = () => keys.filter((k) => client.getQueryState(k).isInvalidated).map((k) => JSON.stringify(k));

reset(); await client.invalidateQueries({ queryKey: ["books", "dune"] });
console.log("books, dune:", invalid());
// books, dune: [ '["books","dune"]', '["books","dune","reviews"]' ]
reset(); await client.invalidateQueries({ queryKey: ["books"] });
console.log("books:      ", invalid());
// books:       [
//   '["books",{"page":1}]',
//   '["books","dune"]',
//   '["books","dune","reviews"]'
// ]
// Trade-off: invalidating too much costs a few requests. Too little shows wrong data. When in doubt, more.
```

> **Interactive animation:** `q-invalidate`

3. Optimistic: yes or no?

```text
A) Like a review    B) Pay an order    C) Move a card on a board    D) Change the password
```

#### 1. Three Questions **Frequent, harmless, reversible**

An optimistic update shows something that is not yet true. That is fine if the action almost always works, if a mistake is harmless, and if it is easy to undo. With money, the user wants the truth and not speed.

```javascript
// Approach: all three must be "yes".
const optimistic = ({ almostAlwaysWorks, harmless, reversible }) => almostAlwaysWorks && harmless && reversible;
const cases = {
    "A like": { almostAlwaysWorks: true, harmless: true, reversible: true },
    "B pay": { almostAlwaysWorks: false, harmless: false, reversible: false },
    "C move card": { almostAlwaysWorks: true, harmless: true, reversible: true },
    "D password": { almostAlwaysWorks: false, harmless: false, reversible: true },
};
for (const [name, c] of Object.entries(cases)) console.log(name, "->", optimistic(c) ? "optimistic" : "wait for the server");
// A like -> optimistic
// B pay -> wait for the server
// C move card -> optimistic
// D password -> wait for the server
// Trade-off: for all others, a disabled button with a small spinner is honest and simple.
```

<a id="42-realtime"></a>

## 42. Real Time: Polling, SSE & Socket.IO

### Theory

- **Simplest** `Polling` <!-- good -->
- **Server to Browser** `SSE` <!-- great -->
- **Both Directions** `WebSocket / Socket.IO` <!-- good -->
- **Several Servers** `Redis between them` <!-- ok -->

HTTP only answers when it is asked. For a live order status, a chat or a dashboard, the server must speak first. There are three ways. Choose the simplest one that is good enough.

1. **Polling:** ask every ten seconds. Works everywhere, needs nothing new.
2. **Server-Sent Events (SSE):** an answer that never ends. The server writes line by line. The browser reconnects on its own.
3. **WebSocket:** a permanent connection in both directions. **Socket.IO** is built on it and adds rooms, reconnection and confirmations.
4. **The connection belongs to *one* server process.** If you have several, they must tell each other about events: Redis pub/sub, or a change stream in each process.
5. **Every live connection breaks sometimes.** After a reconnection, the client must be able to catch up.

```javascript
import express from "express";
import { EventEmitter } from "node:events";
import { listen, sleep } from "./lab.js";

const bus = new EventEmitter();
const history = [];
const publish = (status) => { const event = { id: history.length + 1, status }; history.push(event); bus.emit("order", event); };

const app = express();
app.get("/orders/live", (req, res) => {
    res.set({ "Content-Type": "text/event-stream", "Cache-Control": "no-cache" }).flushHeaders();
    const send = (e) => res.write(`id: ${e.id}\ndata: ${JSON.stringify(e.status)}\n\n`);
    const since = Number(req.get("Last-Event-ID") ?? 0);
    history.filter((e) => since && e.id > since).forEach(send);   // catch up after a break
    bus.on("order", send);
    res.on("close", () => bus.off("order", send));
});
const { url } = await listen(app);

async function open(lastId, count) {                               // in the browser: new EventSource(url)
    const controller = new AbortController();
    const headers = lastId ? { "Last-Event-ID": String(lastId) } : {};
    const { body } = await fetch(url + "/orders/live", { headers, signal: controller.signal });
    const seen = (async () => {
        let text = "";
        for await (const chunk of body.pipeThrough(new TextDecoderStream())) {
            text += chunk;
            if (text.split("\n\n").length > count) break;
        }
        controller.abort();
        return text.trim().split("\n\n").map((e) => e.replace("\ndata:", ""));
    })();
    return { seen };
}

const first = await open(0, 2);
publish("paid"); publish("packed");
console.log(await first.seen);  // [ 'id: 1 "paid"', 'id: 2 "packed"' ]
publish("shipped");                                                // nobody is listening now
const second = await open(2, 1);
console.log("after reconnecting:", await second.seen);  // after reconnecting: [ 'id: 3 "shipped"' ]
```

#### Socket.IO: Rooms and Confirmations

```javascript
import { createServer } from "node:http";
import { Server } from "socket.io";
import { io as connect } from "socket.io-client";
import { once } from "node:events";
import { listen } from "./lab.js";

const http = createServer();
const io = new Server(http);
io.use((socket, next) => (socket.handshake.auth.user ? next() : next(new Error("please log in"))));
io.on("connection", (socket) => {
    socket.on("join", (book, done) => { socket.join(book); done("ok"); });
    socket.on("message", (book, text) => socket.to(book).emit("message", `${socket.handshake.auth.user}: ${text}`));
});
const { url } = await listen(http);

const stranger = connect(url, { reconnection: false });
const [error] = await once(stranger, "connect_error");
const ann = connect(url, { auth: { user: "ann" } });
const bob = connect(url, { auth: { user: "bob" } });
console.log("stranger:", error.message, "| join:", await ann.emitWithAck("join", "dune"), await bob.emitWithAck("join", "dune"));
// stranger: please log in | join: ok ok

const received = once(bob, "message");
ann.emit("message", "dune", "Did you like the end?");
console.log("bob reads:", (await received)[0]);  // bob reads: ann: Did you like the end?
io.close();
```

```text
Example 1: Which way for which feature?

  "Is my export ready?"              polling every 3 s, stops when done
  order status, stock, dashboard     SSE
  notifications                      SSE
  chat, games, common editing        WebSocket / Socket.IO
  live, but 5 s late is fine         polling with refetchInterval: 5000
```

> **Analogy** 🎬
>
> **Picture it — asking for a parcel**
>
> Polling: you walk to the door every ten minutes. SSE: you leave the window open and hear when the postman calls. WebSocket: you are on the phone with him the whole time, and both can speak. For most parcels, an open window is enough.

> **Interactive animation:** `mern-realtime`

#### When to Use It & How to Approach Problems with It

1. **Start with polling.** `refetchInterval` in TanStack Query is one line. Often this is enough for ever.
2. **Only the server speaks?** SSE. It is normal HTTP, with cookies, and works through most proxies.
3. **Both speak often?** WebSocket.
4. **An event arrives in the browser?** Do not send the whole data. Send "order 7 has changed", and call `invalidateQueries`. Then there is only one way in which data reaches the page.

- **Strength — SSE.** Tiny, robust, reconnects by itself.
- **Strength — Socket.IO.** Rooms, confirmations and fallback are included.
- **Weakness — Open connections cost memory, and make updates harder.** At each release, all of them reconnect.
- **Weakness — Several servers need a shared channel.**

> **Warning**
>
> Check permissions for each room, not only when connecting. Otherwise `socket.emit("join", "orders-of-bob")` is an IDOR with live transmission ([topic 37](#37-authorization)).

> **Interview**
>
> "How does live update work with ten servers?" The browser is connected to server 3, and the change happens on server 8. So server 8 publishes to Redis, all servers listen, and server 3 passes it on.

### Questions

1. Half of the users do not see new messages since there are two servers

```text
io.to("dune").emit(...) reaches only sockets that are connected to this process.
```

#### 1. A Shared Channel **Redis pub/sub**

Each process knows only its own connections. Let every process publish to a common channel and listen to it. For Socket.IO there is a ready-made Redis adapter, which does the same.

```javascript
// Approach: two "servers", each with its own users, joined by Redis.
import { createClient } from "redis";
import { sleep } from "./lab.js";
const channel = `chat-${process.pid}`;

async function makeServer(name, users) {
    const inbox = [];
    const deliver = (text) => users.forEach((user) => inbox.push(`${user} got "${text}"`));
    const pub = await createClient().connect();
    const sub = await pub.duplicate().connect();  // a listening connection can do nothing else
    await sub.subscribe(channel, deliver);
    return { inbox, sendLocal: deliver, sendAll: (text) => pub.publish(channel, text) };
}
const s1 = await makeServer("s1", ["ann"]);
const s2 = await makeServer("s2", ["bob"]);

s1.sendLocal("hello");
console.log("only local:", s1.inbox, s2.inbox);  // only local: [ 'ann got "hello"' ] []
s1.inbox.length = 0;
await s1.sendAll("hello");
await sleep(50);
console.log("via Redis: ", s1.inbox, s2.inbox);
// via Redis:  [ 'ann got "hello"' ] [ 'bob got "hello"' ]
// Trade-off: pub/sub forgets. Whoever is not connected at this moment gets nothing. Catch up from the database.
```

> **Interactive animation:** `q-two-servers`

2. After the train tunnel, three messages are missing in the chat

```text
The connection was gone for 40 seconds. Socket.IO reconnected on its own.
```

#### 1. Ask for What You Missed **A number per message**

A new connection is not a repaired one. The client remembers the last message it has seen and asks for everything after it. The database is the truth, and the live channel is only the fast lane.

```javascript
// Approach: numbers from the database, and one query after each reconnection.
import { freshDb } from "./lab.js";
const messages = (await freshDb()).collection("messages");
const counters = new Map();
const save = async (room, text) => {
    const nr = (counters.get(room) ?? 0) + 1;     // in real life: $inc on a counter document
    counters.set(room, nr);
    await messages.insertOne({ _id: `${room}/${nr}`, room, nr, text });
};

const client = { lastSeen: 0, shown: [] };
const show = (m) => { if (m.nr > client.lastSeen) { client.shown.push(m.text); client.lastSeen = m.nr; } };

await save("dune", "Hi"); show({ nr: 1, text: "Hi" });
await save("dune", "Anyone here?"); await save("dune", "I am");   // in the tunnel
const missed = await messages.find({ room: "dune", nr: { $gt: client.lastSeen } }).sort({ nr: 1 }).toArray();
missed.forEach(show);
show({ nr: 3, text: "I am" });                                      // arrives late a second time
console.log(client.shown);  // [ 'Hi', 'Anyone here?', 'I am' ]
// Trade-off: one query per reconnection. After a release, all clients come at once: spread them with a random delay.
```

3. 10,000 users look at a page with live stock. What does polling cost?

```text
Polling every 5 s, or an open SSE connection per user. The stock changes 2 times per minute.
```

#### 1. Count Requests and Connections **Compare in numbers**

```javascript
// Approach: requests per second for both ways.
const users = 10_000, changesPerMinute = 2;
const polling = users / 5;
const sse = { openConnections: users, messagesPerSecond: Math.round((users * changesPerMinute) / 60) };
const pollingCached = 1;  // all users ask for the same thing, so the CDN may answer for 1 s

console.log("polling:", polling, "requests/s, useful:", `${((changesPerMinute / 12) * 100).toFixed(0)} %`);
// polling: 2000 requests/s, useful: 17 %
console.log("polling behind a CDN with max-age=1:", pollingCached, "request/s at your server");
// polling behind a CDN with max-age=1: 1 request/s at your server
console.log("SSE:", sse);  // SSE: { openConnections: 10000, messagesPerSecond: 333 }
// Trade-off: SSE is faster and quieter, but holds 10,000 connections. Public data that is the same for all: polling + CDN.
```

- **Tip:** before you build anything live, ask how old the data may be. "One minute" makes the whole topic disappear.

<a id="43-redis"></a>

## 43. Caching with Redis

### Theory

- **Redis** `A shared store in memory` <!-- great -->
- **Pattern** `Cache-aside` <!-- great -->
- **Always** `An expiry time (TTL)` <!-- great -->
- **Hard Part** `Invalidation` <!-- bad -->

**Redis** is a small, very fast database that keeps its data in memory. All your server processes share it. In a MERN app it has five typical jobs: cache, sessions, rate limits, locks and queues. As a cache it stores the result of slow work, so that the next request gets it in less than a millisecond.

1. **Cache-aside:** look into the cache. If it is there (**hit**), done. If not (**miss**), ask the database and store the answer with a lifetime.
2. **Every key gets a TTL.** Even if you forget to delete it, a mistake heals by itself.
3. **On a write, delete the key.** Do not write the new value into it. Deleting is always right, and writing can lose a race.
4. **Name keys clearly:** `book:dune:v2`. With the version in the name, a new release does not read old shapes.
5. **The cache may disappear at any time.** Your app must also work without it, only slower.

```javascript
import { createClient } from "redis";
import { freshDb } from "./lab.js";
const redis = await createClient().connect();
const books = (await freshDb()).collection("books");
await books.insertOne({ _id: "dune", price: 9 });
const key = (id) => `t${process.pid}:book:${id}`;

let dbReads = 0;
async function getBook(id) {
    const cached = await redis.get(key(id));
    if (cached) return JSON.parse(cached);
    dbReads++;
    const book = await books.findOne({ _id: id });
    await redis.set(key(id), JSON.stringify(book), { EX: 60 });   // gone after 60 seconds
    return book;
}
async function setPrice(id, price) {
    await books.updateOne({ _id: id }, { $set: { price } });      // first the truth ...
    await redis.del(key(id));                                     // ... then delete the copy
}

await getBook("dune"); await getBook("dune"); await getBook("dune");
console.log("3 reads, database asked:", dbReads);  // 3 reads, database asked: 1
await setPrice("dune", 12);
console.log(await getBook("dune"), "| database asked:", dbReads, "| ttl over 0:", (await redis.ttl(key("dune"))) > 0);
// { _id: 'dune', price: 12 } | database asked: 2 | ttl over 0: true
```

#### More Than a Cache

```javascript
import { createClient } from "redis";
const redis = await createClient().connect();
const p = `t${process.pid}:`;

// 1. Rate limit shared by all servers: count per minute
async function allowed(ip, limit) {
    const k = `${p}rate:${ip}`;
    const count = await redis.incr(k);
    if (count === 1) await redis.expire(k, 60);
    return count <= limit;
}
console.log([await allowed("1.2.3.4", 2), await allowed("1.2.3.4", 2), await allowed("1.2.3.4", 2)]);
// [ true, true, false ]

// 2. A lock: only one server does the job
const lock = (owner) => redis.set(`${p}lock:report`, owner, { NX: true, PX: 5000 });
console.log(await lock("server-1"), await lock("server-2"));  // OK null

// 3. A ranking
await redis.zAdd(`${p}top`, [{ value: "dune", score: 12 }, { value: "emma", score: 30 }, { value: "ubik", score: 7 }]);
console.log(await redis.zRangeWithScores(`${p}top`, 0, 1, { REV: true }));
// [ { value: 'emma', score: 30 }, { value: 'dune', score: 12 } ]
```

```text
Example 1: Where a response can be cached

  Browser       Cache-Control: max-age=60        free, but you cannot take it back
  CDN           s-maxage=300                     for data that is the same for everybody
  Redis         your own rules                   shared by all servers, can be deleted
  Process       a Map with a limit (LRU)         fastest, but each server has its own
  MongoDB       its own memory (working set)     you get this without doing anything
```

> **Analogy** 🎬
>
> **Picture it — the note on the fridge**
>
> Instead of going to the cellar each time to see how much juice is left, you write it on a note at the fridge. That saves many trips. But whoever takes a bottle must throw the note away. And because somebody will forget, the note is thrown away every evening anyway (TTL).

> **Interactive animation:** `mern-cache-aside`

#### When to Use It & How to Approach Problems with It

1. **First the query, then the cache.** A missing index costs ten minutes. A cache costs you invalidation for ever.
2. **Good candidates:** read often, changed rarely, expensive to calculate, the same for many users.
3. **Bad candidates:** stock at checkout, account balances, permissions.
4. **How long?** Ask the business: "How old may this be?" The answer is your TTL.

- **Strength — Takes load off the database, often by 90 % and more.**
- **Strength — One tool for sessions, limits, locks and queues.**
- **Weakness — Two truths.** Sometimes a user sees old data.
- **Weakness — One more server that can fail.** Decide what happens then.

> **Warning**
>
> Never build a key without the user or tenant if the answer depends on it. `cache:/me` delivers the profile of the first visitor to everybody.

> **Interview**
>
> "Name the hard problems of caching." Invalidation, the **stampede** when a popular key expires, and keys that never exist (**penetration**). And have a solution for each.

### Questions

1. At 12:00 the best-seller list expires, and the database collapses

```text
2,000 requests per second read one key. It expires.
In the next 300 ms, 600 requests miss and all run the same heavy query.
```

#### 1. Everybody Calculates **Stampede**

Each request checks on its own, sees "missing", and starts the expensive work.

```javascript
// Approach: 100 requests hit an empty cache at the same time.
import { sleep } from "./lab.js";
let queries = 0;
const heavyQuery = async () => { queries++; await sleep(20); return "list"; };
const cache = new Map();

const get = async () => { if (!cache.has("top")) cache.set("top", await heavyQuery()); return cache.get("top"); };
await Promise.all(Array.from({ length: 100 }, get));
console.log("queries:", queries);  // queries: 100
// Trade-off: simple, and harmless for keys that few people read.
```

#### 2. One Calculates, the Others Wait **Single flight**

Store the *promise* of the running query. Whoever comes later waits for the same one. This works per process: with ten servers there are at most ten queries. If even that is too many, use a Redis lock, or renew the key shortly *before* it expires.

```javascript
// Approach: a map of running calls.
import { sleep } from "./lab.js";
let queries = 0;
const heavyQuery = async () => { queries++; await sleep(20); return "list"; };
const cache = new Map(), running = new Map();

async function get(key) {
    if (cache.has(key)) return cache.get(key);
    if (!running.has(key)) {
        running.set(key, heavyQuery().then((v) => { cache.set(key, v); return v; }).finally(() => running.delete(key)));
    }
    return running.get(key);
}
await Promise.all(Array.from({ length: 100 }, () => get("top")));
console.log("queries:", queries);  // queries: 1
// Trade-off: if the one query fails, all waiting requests fail. Also add a random part to the TTL, so that keys do not expire together.
```

> **Interactive animation:** `q-stampede`

2. After a price change, the old price is in the cache for an hour

```text
Order in the code:  1. redis.del(key)   2. books.updateOne(price)
```

#### 1. The Order of Delete and Write **Database first**

Between step 1 and step 2, another request finds the empty cache, reads the *old* price from the database, and stores it again. If you write first and delete afterwards, this window almost disappears.

```javascript
// Approach: let a reader run exactly between the two steps.
async function scenario(order) {
    const db = { price: 9 }, cache = new Map([["dune", 9]]);
    const read = () => { if (!cache.has("dune")) cache.set("dune", db.price); };
    const steps = { delete: () => cache.delete("dune"), write: () => { db.price = 12; } };
    steps[order[0]](); read(); steps[order[1]](); read();
    return { database: db.price, cache: cache.get("dune") };
}
console.log("delete, then write:", await scenario(["delete", "write"]));
// delete, then write: { database: 12, cache: 9 }
console.log("write, then delete:", await scenario(["write", "delete"]));
// write, then delete: { database: 12, cache: 12 }
// Trade-off: a very small race remains (read old, pause, delete, store old). The TTL limits the damage.
```

3. Redis is down. What does the shop do?

```text
redis.get() throws or waits. Should /books answer 500?
```

#### 1. A Cache Is an Extra **Short timeout, then the database**

The cache is there to be faster, not to be a condition. Wrap the access: a short time limit, and on an error go to the database. But mind that the database then gets the full load. Sessions and rate limits need their own decision.

```javascript
// Approach: treat every problem with the cache like a miss.
import { sleep } from "./lab.js";
const deadRedis = { get: async () => { await sleep(500); return "never"; } };
const database = { find: async () => ({ title: "Dune" }) };

const withTimeout = (promise, ms) => Promise.race([promise, sleep(ms).then(() => { throw new Error("cache too slow"); })]);
async function getBook() {
    try {
        const hit = await withTimeout(deadRedis.get("dune"), 20);
        if (hit) return { from: "cache", hit };
    } catch (error) { /* log and count, but go on */ }
    return { from: "database", book: await database.find("dune") };
}
const start = performance.now();
console.log(await getBook(), "| under 200 ms:", performance.now() - start < 200);
// { from: 'database', book: { title: 'Dune' } } | under 200 ms: true
// Trade-off: test it. Switch off Redis in the test environment and look whether the shop still works.
```

<a id="44-jobs"></a>

## 44. Background Jobs, Queues & Email

### Theory

- **Rule** `Answer first, work later` <!-- great -->
- **Tool** `BullMQ on Redis` <!-- good -->
- **Delivery** `At least once` <!-- ok -->
- **Needs** `Jobs that can run twice` <!-- great -->

Sending an email takes 500 ms, creating an invoice 3 seconds, converting a video 5 minutes. The customer should not wait for that. Put the work into a **queue** and answer at once. A **worker**, a separate Node process, takes the jobs one after the other. If something fails, it tries again.

1. **The producer** (your API) adds a job: a name and a little data.
2. **The queue** stores it safely until it is done.
3. **The worker** processes it. You can start more workers if the queue gets long.
4. **Retry with backoff:** after an error, wait 1, 2, 4, 8 seconds. After the last attempt, the job lands in the list of failed jobs, where a human looks at it.
5. **At least once:** if a worker dies after the work but before the confirmation, the job runs again. So every job must be **idempotent**.

```javascript
import { Queue, QueueEvents, Worker } from "bullmq";
const connection = { host: "127.0.0.1", port: 6379, maxRetriesPerRequest: null };
const name = `mail-${process.pid}`;

const queue = new Queue(name, { connection });
const events = new QueueEvents(name, { connection });
await events.waitUntilReady();

const log = [];
const worker = new Worker(name, async (job) => {                 // normally in its own process
    log.push(`${job.data.to}, attempt ${job.attemptsMade + 1}`);
    if (job.data.to === "bob" && job.attemptsMade < 2) throw new Error("mail server busy");
    return `sent to ${job.data.to}`;
}, { connection, concurrency: 1 });

const options = { attempts: 5, backoff: { type: "exponential", delay: 20 }, removeOnComplete: 1000 };
const ann = await queue.add("welcome", { to: "ann" }, options);
console.log(await ann.waitUntilFinished(events));  // sent to ann
const bob = await queue.add("welcome", { to: "bob" }, options);
console.log(await bob.waitUntilFinished(events));  // sent to bob
console.log(log);
// [
//   'ann, attempt 1',
//   'bob, attempt 1',
//   'bob, attempt 2',
//   'bob, attempt 3'
// ]
await worker.close(); await queue.obliterate({ force: true });
```

#### The Outbox: Never Lose a Mail

The order is saved in MongoDB, and the job is put into Redis. What if the server dies in between? Then there is an order without an email. The **outbox pattern** solves this: write the order and a note "mail to be sent" in *one* transaction. A small process carries the notes into the queue. If it dies halfway, a note stays in the state `taken`. So notes that are `taken` for more than a minute are set back to `new`.

```javascript
import { freshDb } from "./lab.js";
const db = await freshDb();
await db.createCollection("orders"); await db.createCollection("outbox");

const placeOrder = (id) => db.client.withSession((session) => session.withTransaction(async () => {
    await db.collection("orders").insertOne({ _id: id }, { session });
    await db.collection("outbox").insertOne({ _id: `mail:${id}`, type: "confirmation", orderId: id, state: "new" }, { session });
}));

const sent = new Set();
async function relay() {                                            // runs every second, or on a change stream
    let note;
    while ((note = await db.collection("outbox").findOneAndUpdate({ state: "new" }, { $set: { state: "taken", takenAt: new Date() } }))) {
        sent.add(note._id);                                         // queue.add(..., { jobId: note._id }) avoids duplicates
        await db.collection("outbox").updateOne({ _id: note._id }, { $set: { state: "done" } });
    }
}
await placeOrder("o1"); await placeOrder("o2");
console.log("before:", await db.collection("outbox").countDocuments({ state: "new" }), "notes");
// before: 2 notes
await relay(); await relay();
console.log("sent:", [...sent], "| open:", await db.collection("outbox").countDocuments({ state: { $ne: "done" } }));
// sent: [ 'mail:o1', 'mail:o2' ] | open: 0
```

```text
Example 1: The life of a job

  waiting -> active -> completed
                |
                +-- error -> delayed (backoff) -> waiting -> ...   up to 5 attempts
                                 |
                                 +-- last attempt failed -> failed   (alarm, a human looks)
```

> **Analogy** 🎬
>
> **Picture it — a laundry**
>
> You hand in your clothes, get a ticket, and go. You do not stand beside the washing machine. If a machine breaks down, your bag goes into another one. And if the staff is not sure whether a shirt was washed, they wash it again. Washing twice does no harm: that is idempotent.

> **Interactive animation:** `mern-queue`

#### When to Use It & How to Approach Problems with It

1. **The user does not need the result right now?** Job. Email, invoice, thumbnails, search index, statistics.
2. **The user needs the result, but it takes 30 seconds?** Answer 202 with an address for the status, then polling or SSE ([topic 42](#42-realtime)).
3. **Every night at three?** `queue.upsertJobScheduler`. Not `setInterval` in the server, because with three servers it runs three times.
4. **No Redis yet, and few jobs?** A queue in MongoDB with `findOneAndUpdate`, like the outbox above, goes a long way.

- **Strength — Fast answers, and peaks are smoothed out.**
- **Strength — Failures of others become delays instead of errors.**
- **Weakness — "Done" now means "accepted".** The page must show this honestly.
- **Weakness — Another process to run and to watch.**

> **Warning**
>
> Put only IDs into the job, not whole objects. By the time the job runs, the order may have changed. Load it fresh.

> **Tip**
>
> Watch one number: the age of the oldest waiting job. If it grows, you need more workers or have a problem.

### Questions

1. The customer got the same email three times

```text
The worker sends the mail, and then crashes before it reports "done". The queue tries again.
```

#### 1. Remember What Was Done **A unique note per effect**

Before sending, write a note with a unique ID, such as `order o1, confirmation`. If the note exists, the mail has been sent, or is being sent. Many mail services also accept an idempotency key: use it, because then the last gap is closed too.

```javascript
// Approach: the same job runs three times, the mail goes out once.
import { freshDb } from "./lab.js";
const sentMails = (await freshDb()).collection("sentMails");
let mails = 0;

async function sendConfirmation({ orderId }) {
    try {
        await sentMails.insertOne({ _id: `confirmation:${orderId}`, at: new Date() });
    } catch (error) {
        if (error.code === 11000) return "skipped";
        throw error;
    }
    mails++;
    return "sent";
}
const job = { orderId: "o1" };
console.log([await sendConfirmation(job), await sendConfirmation(job), await sendConfirmation(job)], "mails:", mails);
// [ 'sent', 'skipped', 'skipped' ] mails: 1
// Trade-off: if the process dies between note and mail, the mail is missing. Choose: rather twice, or rather never?
```

2. The mail service is down for an hour. What do the retries do?

```text
5,000 jobs wait. Retry immediately, 3 attempts.
```

#### 1. Immediately Again **All lost in a second**

Three attempts within milliseconds hit the same failure. After that, all jobs are in the failed list.

```javascript
// Approach: when do the attempts take place, and does one hit the time after the repair?
const attempts = (n, delay) => { let t = 0; return Array.from({ length: n }, (_, i) => (t += i === 0 ? 0 : delay(i))); };
const repairedAfter = 3600;
const survives = (times) => times.some((t) => t >= repairedAfter);

const immediate = attempts(3, () => 0);
console.log("immediate:", immediate, survives(immediate));  // immediate: [ 0, 0, 0 ] false
// Trade-off: only useful for tiny hiccups.
```

#### 2. Exponential Backoff with Jitter **Covers hours with few attempts**

Double the pause each time. Twelve attempts then cover more than an hour. Add a random part (**jitter**), so that 5,000 jobs do not all come back in the same second.

```javascript
// Approach: 2, 4, 8, 16 ... seconds.
const attempts = (n, delay) => { let t = 0; return Array.from({ length: n }, (_, i) => (t += i === 0 ? 0 : delay(i))); };
const exponential = attempts(12, (i) => 2 ** i);
console.log("seconds:", exponential.join(" "));  // seconds: 0 2 6 14 30 62 126 254 510 1022 2046 4094
console.log("still trying after one hour:", exponential.some((t) => t >= 3600));
// still trying after one hour: true

const jitter = (seconds, random) => Math.round(seconds / 2 + (random * seconds) / 2);
console.log("8 s with jitter:", [0, 0.25, 0.5, 1].map((r) => jitter(8, r)));
// 8 s with jitter: [ 4, 5, 6, 8 ]
// Trade-off: a mail that is an hour late. For a login code that is useless: then set a maximum age for the job.
```

> **Interactive animation:** `q-backoff`

3. The nightly job runs three times since there are three servers

```text
setInterval(sendReport, 24 * 60 * 60 * 1000)   // in server.js
```

#### 1. Only One May Win **A document per day**

Let all three try, but let the database choose one: insert a document whose `_id` is the date. Only one insert can succeed.

```javascript
// Approach: three servers wake up at the same time.
import { freshDb } from "./lab.js";
const runs = (await freshDb()).collection("runs");
const reports = [];

async function nightly(server) {
    const won = await runs.insertOne({ _id: "report:2026-01-05", server }).then(() => true, () => false);
    if (won) reports.push("report sent");
}
await Promise.all(["s1", "s2", "s3"].map(nightly));
console.log(reports);  // [ 'report sent' ]
// Trade-off: if the winner crashes, nobody does the work that night. A job queue with a scheduler also covers that.
```

<a id="45-monorepo"></a>

## 45. Monorepo, Shared Schemas & Rendering Choices

### Theory

- **Workspaces** `client, server, shared` <!-- great -->
- **Share** `Schemas, constants, pure functions` <!-- great -->
- **Do Not Share** `Models, secrets, server code` <!-- bad -->
- **Rendering** `SPA first, SSR if needed` <!-- good -->

The client and the server use the same language, so they can use the same **code**. The best candidate is the validation schema: one description of a new book, used by the form *and* by the route. With **npm workspaces**, several packages live in one repository and import each other.

1. **Three packages:** `client`, `server` and `shared`. Each has its own `package.json`. One `npm install` in the root sets up all of them.
2. **`shared` contains only code that runs everywhere:** Zod schemas, constants, price calculation. No `node:fs`, no Mongoose, no secrets.
3. **The form uses the schema for comfort, the route for safety.** The same rules and the same messages.
4. **Mongoose models stay on the server.** They are the internal shape. The schema in `shared` is the contract.
5. **Where is HTML created?** In a MERN app usually in the browser (**SPA**). For pages that search engines and first-time visitors see, the server can do it (**SSR**).

```json
{
  "name": "bookshop",
  "private": true,
  "workspaces": ["client", "server", "shared"],
  "scripts": {
    "dev": "concurrently \"npm run dev -w server\" \"npm run dev -w client\"",
    "test": "npm test --workspaces --if-present"
  }
}
```

```javascript
import express from "express";
import { z } from "zod";
import { call } from "./lab.js";

// shared/review.js - used by both sides
const NewReview = z.object({
    stars: z.coerce.number().int().min(1, "Choose 1 to 5 stars").max(5, "Choose 1 to 5 stars"),
    text: z.string().trim().min(10, "Please write at least 10 characters"),
});
const errorsOf = (result) => (result.success ? {} : z.flattenError(result.error).fieldErrors);

// client: check while typing, before anything is sent
const form = { stars: "5", text: "Great" };
console.log("form: ", errorsOf(NewReview.safeParse(form)));
// form:  { text: [ 'Please write at least 10 characters' ] }

// server: the same check, because the form can be bypassed
const app = express();
app.use(express.json());
app.post("/reviews", (req, res) => {
    const result = NewReview.safeParse(req.body);
    result.success ? res.status(201).json(result.data) : res.status(400).json({ errors: errorsOf(result) });
});
console.log("route:", (await call(app, "POST /reviews", form)).body.errors);
// route: { text: [ 'Please write at least 10 characters' ] }
console.log((await call(app, "POST /reviews", { stars: "4", text: "Great until the last page" })).body);
// { stars: 4, text: 'Great until the last page' }
```

The package `concurrently` starts client and server at the same time. `npm test --workspaces` runs the tests of all packages one after the other.

#### Where Is the HTML Created?

```text
Example 1: Four ways, seen by the first visitor

  SPA (Vite)     empty page -> JavaScript -> data -> content        login areas, tools
  SSG            finished HTML from the build                       docs, blog
  SSR            HTML with data, created per request                shop, news
  Hybrid         Next.js or React Router: per page what fits        public + login area
```

```jsx
// The same component, once as HTML on the server. This is the core of SSR.
import { renderToString } from "react-dom/server";

function BookPage({ book }) {
    return <main><h1>{book.title}</h1><p>{book.price} EUR</p></main>;
}
const spa = '<div id="root"></div>';
const ssr = `<div id="root">${renderToString(<BookPage book={{ title: "Dune", price: 9.5 }} />)}</div>`;
console.log("SPA sends:", spa);  // SPA sends: <div id="root"></div>
console.log("SSR sends:", ssr);
// SSR sends: <div id="root"><main><h1>Dune</h1><p>9.5<!-- --> EUR</p></main></div>
```

> **Analogy** 🎬
>
> **Picture it — a contract in two copies**
>
> Tenant and landlord have the same contract. If each wrote down their own version from memory, they would argue about every detail. `shared` is the one contract. What the landlord does in his office (models, queries) is not part of it.

> **Interactive animation:** `mern-shared-schema`

#### When to Use It & How to Approach Problems with It

1. **The same rule on both sides?** Into `shared`.
2. **"It would be practical to have the Mongoose model in the client"?** No. It would pull the database library into the browser and reveal your internal structure.
3. **Public pages that must be found by Google and load fast on a phone?** SSR or SSG for these pages. For everything behind the login, a SPA is enough.
4. **Next.js with an Express server?** Possible: Next.js for the pages, Express for the API that the mobile app uses as well.

- **Strength — One change, both sides.** A new required field appears in the form and in the API at once.
- **Strength — One pull request changes client and server together.**
- **Weakness — The build must know the packages.** Vite and Node handle workspaces well, some tools do not.
- **Weakness — Shared code couples.** Share contracts, not convenience.

> **Warning**
>
> Everything in `shared` lands in the browser. A comment with a password, an internal discount rule or a list of all customers is public there.

### Questions

1. The price on the page is 26.86, the price in the order is 26.85

```text
Client:  (price * qty * 0.9).toFixed(2)      Server: Math.round(price * 100 * 0.9) / 100 * qty
```

#### 1. One Function, Used Twice **Shared calculation in cents**

Two calculations will differ one day. Write one pure function in cents and use it on both sides. The client *shows* the result, and the server *decides*.

```javascript
// Approach: compare two private versions with one shared function.
const clientOwn = (price, qty) => (price * qty * 0.9).toFixed(2);
const serverOwn = (price, qty) => ((Math.round(price * 100 * 0.9) / 100) * qty).toFixed(2);
console.log("own versions:", clientOwn(9.95, 3), "and", serverOwn(9.95, 3));
// own versions: 26.86 and 26.85

// shared/price.js
const totalCents = (cents, qty, discount = 0.1) => Math.round(cents * qty * (1 - discount));
const show = (cents) => (cents / 100).toFixed(2);
console.log("shared:      ", show(totalCents(995, 3)), "and", show(totalCents(995, 3)));
// shared:       26.87 and 26.87
// Trade-off: the discount rule becomes visible in the browser. If it is secret, let the server calculate and send the result.
```

2. The bundle of the client contains Mongoose. How did it get there?

```text
shared/index.js:  export * from "./review.js";  export * from "./models/Book.js";
client:           import { NewReview } from "shared";
```

#### 1. Follow the Imports **Clean border**

A file that collects everything (**barrel file**) pulls in everything. Move the model to the server, and forbid the wrong direction with a rule. A simple check can also run in CI.

```javascript
// Approach: walk through the import graph from the client and look for forbidden packages.
const imports = {
    "client/main": ["shared/index"],
    "shared/index": ["shared/review", "shared/models/Book"],
    "shared/review": ["zod"],
    "shared/models/Book": ["mongoose"],
};
function reach(start, graph, path = [start]) {
    return [path, ...(graph[start] ?? []).flatMap((next) => reach(next, graph, [...path, next]))];
}
const forbidden = new Set(["mongoose", "node:fs"]);
const bad = () => reach("client/main", imports).filter((p) => forbidden.has(p.at(-1))).map((p) => p.join(" -> "));

console.log(bad());  // [ 'client/main -> shared/index -> shared/models/Book -> mongoose' ]
imports["shared/index"] = ["shared/review"];  // the model moves to server/
console.log(bad());  // []
// Trade-off: a few more import paths. ESLint's no-restricted-imports does this check while you type.
```

> **Interactive animation:** `q-import-graph`

3. SPA or SSR for these four pages?

```text
A) Book page, found by Google     B) Admin statistics
C) Shopping cart                  D) Terms and conditions
```

#### 1. Public? Changing? **Two questions**

Does somebody without an account come here from a search engine or a shared link? Then HTML must come first. Does the content change per request? Then SSR, otherwise SSG. Everything else may be drawn in the browser.

```javascript
// Approach: two questions, three answers.
const rendering = ({ publicEntry, changesOften }) => (!publicEntry ? "SPA" : changesOften ? "SSR (or cached HTML)" : "SSG");
const pages = {
    "A book": { publicEntry: true, changesOften: true },
    "B admin": { publicEntry: false, changesOften: true },
    "C cart": { publicEntry: false, changesOften: true },
    "D terms": { publicEntry: true, changesOften: false },
};
for (const [page, facts] of Object.entries(pages)) console.log(page, "->", rendering(facts));
// A book -> SSR (or cached HTML)
// B admin -> SPA
// C cart -> SPA
// D terms -> SSG
// Trade-off: mixing needs a framework such as Next.js or React Router in framework mode. For an internal tool, Vite is enough.
```

<a id="unit-9"></a>

## Unit 9 — Quality & Operations

How to prove that the app works, see what it does, ship it without stopping, let it grow, and find out what is wrong at three in the morning.

---

<a id="46-testing"></a>

## 46. Testing the Whole Stack

### Theory

- **Rules** `Unit tests, milliseconds` <!-- great -->
- **API + Database** `Integration tests` <!-- great -->
- **Journeys** `A few end-to-end tests` <!-- good -->
- **Mock** `Only what you do not own` <!-- ok -->

A test answers one question: *does it still work after my change?* In a MERN app, most mistakes happen **between** the parts: a query that does not match, a middleware in the wrong place, a field with another name. So tests that run a request through Express and a *real* MongoDB give you the most.

1. **Unit tests** for pure rules: prices, permissions, state changes. No server, no database ([topic 34](#34-architecture)).
2. **Integration tests** for each route: send a request, check the status, the body *and* the database.
3. **End-to-end tests** for the three or four journeys that earn money: sign up, search, buy. With a real browser (Playwright).
4. **Use a real MongoDB,** in Docker or with `mongodb-memory-server`. A mocked `find` tells you only that your mock works.
5. **Mock what belongs to others:** payment, mail, the clock, randomness.

```javascript
// orders.test.js - run with: node --test
import { after, beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { createApp } from "./app.js";
import { db, client } from "./db.js";

const sentMails = [];
const app = createApp({ db, mailer: { send: async (mail) => sentMails.push(mail) } });

beforeEach(async () => {
    sentMails.length = 0;
    await db.dropDatabase();
    await db.collection("books").insertOne({ _id: "dune", cents: 950, stock: 1 });
});
after(() => client.close());

test("an order reduces the stock and sends a mail", async () => {
    const response = await request(app).post("/orders").send({ bookId: "dune" }).expect(201);
    assert.equal(response.body.cents, 950);
    assert.equal((await db.collection("books").findOne({ _id: "dune" })).stock, 0);
    assert.equal(sentMails.length, 1);
});

test("the last book is sold only once", async () => {
    const buy = () => request(app).post("/orders").send({ bookId: "dune" });
    const statuses = (await Promise.all([buy(), buy()])).map((r) => r.status).sort();
    assert.deepEqual(statuses, [201, 409]);
});
```

`createApp` is an app like the one in [topic 34](#34-architecture), with one route `POST /orders`. This is the output of a real run:

```bash
node --test
# ✔ an order reduces the stock and sends a mail (45.07454ms)
# ✔ the last book is sold only once (111.483188ms)
# ℹ tests 2
# ℹ pass 2
# ℹ fail 0
```

#### What Belongs in Which Kind of Test

```text
Example 1: The same feature, three kinds of tests

  unit          price(3000) has no shipping                 0.1 ms   many
  integration   POST /orders twice -> 201 and 409,          20 ms    one or more per route
                stock is 0 in the database
  end to end    Ann searches, buys, sees "Thank you"        5 s      three to five
```

#### Speed and Independence

1. **Each test starts with its own data.** Never rely on the order of the tests.
2. **Parallel files need separate databases:** `test_${process.pid}`.
3. **Freeze time** with `mock.timers` from `node:test`, instead of waiting.
4. **A flaky test is a bug,** in the test or in the app. Repair it or delete it. A suite that is sometimes red is soon ignored.

```javascript
import { mock } from "node:test";
import { setTimeout as delay } from "node:timers/promises";

// A coupon is valid for 24 hours. We do not want to wait for a day.
mock.timers.enable({ apis: ["Date"], now: new Date("2026-01-05T10:00:00Z") });
const coupon = { validUntil: Date.now() + 24 * 3600_000 };
const valid = () => Date.now() < coupon.validUntil;

console.log("now:", valid());  // now: true
mock.timers.tick(24 * 3600_000 - 1);
console.log("one millisecond before:", valid());  // one millisecond before: true
mock.timers.tick(1);
console.log("after 24 hours:", valid());  // after 24 hours: false
mock.timers.reset();
```

> **Analogy** 🎬
>
> **Picture it — testing a car**
>
> You test the brake pads on a bench (unit). You test the brake with pedal, tube and wheel together (integration). And at the end you drive around the block once (end to end). Nobody drives around the block for every single screw.

> **Interactive animation:** `mern-test-levels`

#### When to Use It & How to Approach Problems with It

1. **New route?** Write four integration tests: success, bad input, not logged in, somebody else's object.
2. **A bug was reported?** First write a test that is red, and then repair it.
3. **Hard to test?** This is a hint about the code. Usually a dependency is not passed in.
4. **React components?** Testing Library with MSW, see the [React Stack course](../react-stack/react-stack-course.html).

- **Strength — You can change things without fear, also after a year.**
- **Strength — Integration tests survive refactoring, because they test behaviour.**
- **Weakness — They need care.** Test data and Docker in CI cost some setup time.

> **Warning**
>
> Never let tests run against an address from `.env`. Check at the start that the database name contains `test`, before you call `dropDatabase`.

> **Interview**
>
> "What test coverage do you want?" Say that the number is a by-product. Important are the risky parts: money, permissions, and competing requests.

### Questions

1. The test is green, but the route is broken

```text
Book.find = mock.fn(async () => [{ title: "Dune" }]);
await request(app).get("/books?author=herbert").expect(200);     // green
The route uses { autor: req.query.author }                       // typo!
```

#### 1. The Mock Agrees with Everything **A false green**

The mock always returns Dune, no matter which filter it gets. A real database finds nothing with the wrong field name.

```javascript
// Approach: the same wrong route with a mock and with a real database.
import { freshDb } from "./lab.js";
const listBooks = (collection, author) => collection.find({ autor: author }).toArray();  // the typo

const mocked = { find: () => ({ toArray: async () => [{ title: "Dune" }] }) };
console.log("mock:", (await listBooks(mocked, "herbert")).length === 1 ? "green" : "red");
// mock: green

const real = (await freshDb()).collection("books");
await real.insertMany([{ title: "Dune", author: "herbert" }, { title: "Emma", author: "austen" }]);
console.log("real:", (await listBooks(real, "herbert")).length === 1 ? "green" : "red");  // real: red
// Trade-off: the real database costs some milliseconds per test. It checks query, index, types and rules at once.
```

> **Interactive animation:** `q-mock-lies`

2. Which four tests does this route need?

```text
DELETE /reviews/:id      only the author or a moderator
```

#### 1. One Per Way Out **Status and database**

Write down all ways out of the route: success, not logged in, not allowed, does not exist. Do not check only the status. The important question for the second and third case is: *is the review still there?*

```javascript
// Approach: a table of cases, each with its own fresh data.
import express from "express";
import { call, freshDb } from "./lab.js";
const reviews = (await freshDb()).collection("reviews");

const app = express();
app.delete("/reviews/:id", async (req, res) => {
    const user = req.get("X-Demo-User");
    if (!user) return res.sendStatus(401);
    const { deletedCount } = await reviews.deleteOne({ _id: req.params.id, author: user });
    res.sendStatus(deletedCount ? 204 : 404);
});

const cases = [
    { name: "author deletes", user: "ann", id: "r1", status: 204, left: 0 },
    { name: "not logged in", user: null, id: "r1", status: 401, left: 1 },
    { name: "somebody else", user: "bob", id: "r1", status: 404, left: 1 },
    { name: "unknown id", user: "ann", id: "r9", status: 404, left: 1 },
];
for (const c of cases) {
    await reviews.deleteMany({});
    await reviews.insertOne({ _id: "r1", author: "ann" });
    const { status } = await call(app, `DELETE /reviews/${c.id}`, null, c.user ? { "X-Demo-User": c.user } : {});
    const ok = status === c.status && (await reviews.countDocuments()) === c.left;
    console.log(ok ? "pass" : "FAIL", c.name);
}
// pass author deletes
// pass not logged in
// pass somebody else
// pass unknown id
// Trade-off: a table is short, but keep the names clear, so that a red test explains itself.
```

3. Test a payment without paying

```text
placeOrder() calls Stripe. The tests must not need the internet and must also cover "card declined".
```

#### 1. Hide the Service Behind a Small Interface **Two answers, no network**

Your code should know only `payments.charge(cents)`. The real version calls Stripe, the test version answers what the test needs. Then "declined" and "timeout" are as easy to test as success.

```javascript
// Approach: pass in the payment service, and let the test decide its answer.
const createCheckout = ({ payments }) => async (cents) => {
    const result = await payments.charge(cents).catch(() => ({ status: "unknown" }));
    return { paid: "order confirmed", declined: "please use another card", unknown: "we are checking your payment" }[result.status];
};
const fake = (answer) => ({ charge: async () => { if (answer instanceof Error) throw answer; return { status: answer }; } });

for (const answer of ["paid", "declined", new Error("timeout")]) {
    console.log(answer.message ?? answer, "->", await createCheckout({ payments: fake(answer) })(950));
}
// paid -> order confirmed
// declined -> please use another card
// timeout -> we are checking your payment
// Trade-off: the fake can be wrong about Stripe. Run a few tests against Stripe's test mode once per night.
```

<a id="47-observability"></a>

## 47. Logs, Metrics & Traces

### Theory

- **Logs** `What happened?` <!-- good -->
- **Metrics** `How much, how often?` <!-- great -->
- **Traces** `Where was the time spent?` <!-- great -->
- **Alarm On** `What users feel` <!-- great -->

In production you cannot set a breakpoint. The app must *tell* you how it is doing. This is called **observability**, and it has three sources. **Logs** are single events with details. **Metrics** are numbers over time. **Traces** show the path of one request through all parts.

1. **Structured logs.** Write JSON, not sentences: `{"level":"error","orderId":"o7","msg":"payment failed"}`. Then you can search and count.
2. **A request ID in every line.** So you find all lines of one request, also in the worker ([topic 33](#33-express-internals) shows `AsyncLocalStorage`).
3. **Never log secrets:** passwords, cookies, tokens, card data. Set up redaction.
4. **Percentiles instead of averages.** p95 = 800 ms means that 5 of 100 requests take longer. An average hides them.
5. **The four golden signals:** latency, traffic, errors, saturation (how full is it?).

```javascript
import pino from "pino";
const lines = [];
const log = pino(
    { base: null, timestamp: false, redact: ["req.headers.cookie", "*.password"] },  // base and timestamp only off for this demo
    { write: (line) => lines.push(line.trim()) },
);

const requestLog = log.child({ requestId: "r-42" });
requestLog.info({ user: { id: "ann", password: "secret" } }, "login");
requestLog.error({ orderId: "o7", err: new RangeError("card declined") }, "payment failed");
requestLog.debug("not shown: the level is info");

console.log(lines[0]);
// {"level":30,"requestId":"r-42","user":{"id":"ann","password":"[Redacted]"},"msg":"login"}
const { err, ...rest } = JSON.parse(lines[1]);
console.log(rest, err.type, err.message);
// { level: 50, requestId: 'r-42', orderId: 'o7', msg: 'payment failed' } RangeError card declined
```

#### Metrics with Prometheus

```javascript
import express from "express";
import client from "prom-client";
import { call, sleep } from "./lab.js";

const duration = new client.Histogram({
    name: "http_request_seconds", help: "Duration of requests", labelNames: ["method", "route", "status"], buckets: [0.05, 0.2, 1],
});
const app = express();
app.use((req, res, next) => {
    const end = duration.startTimer();
    res.on("finish", () => end({ method: req.method, route: req.route?.path ?? "none", status: res.statusCode }));
    next();
});
app.get("/books/:id", async (req, res) => { await sleep(req.params.id === "slow" ? 100 : 1); res.json({}); });

for (const id of ["dune", "emma", "slow"]) await call(app, `GET /books/${id}`);
await sleep(20);
const text = await client.register.getSingleMetricAsString("http_request_seconds");
console.log(text.split("\n").filter((l) => /bucket|count/.test(l)).join("\n"));
// http_request_seconds_bucket{le="0.05",method="GET",route="/books/:id",status="200"} 2
// http_request_seconds_bucket{le="0.2",method="GET",route="/books/:id",status="200"} 3
// http_request_seconds_bucket{le="1",method="GET",route="/books/:id",status="200"} 3
// http_request_seconds_bucket{le="+Inf",method="GET",route="/books/:id",status="200"} 3
// http_request_seconds_count{method="GET",route="/books/:id",status="200"} 3
```

The label is the *pattern* `/books/:id`, not the address. Otherwise each book creates its own time series, and your metrics server runs out of memory.

```text
Example 1: From alarm to cause in three steps

  metric   p95 of POST /orders is 4 s since 14:05             WHAT is wrong, since WHEN
  trace    POST /orders 4.1 s
             |- find books            6 ms
             |- payment.charge     4,020 ms   <---            WHERE
             |- insert order          9 ms
  log      requestId r-88: "payment: retry 3, timeout"        WHY
```

> **Analogy** 🎬
>
> **Picture it — a car**
>
> The dashboard shows speed and temperature: metrics. The logbook says "14:05, strange noise at the bridge": logs. The dash cam shows one trip second by second: a trace. The red light is the alarm. It should come on for the oil, not for every bump.

> **Interactive animation:** `mern-observability`

#### When to Use It & How to Approach Problems with It

1. **First day:** structured logs with a request ID, and a service for errors such as Sentry.
2. **First customers:** the four signals as metrics, and one dashboard.
3. **Several services or many queries per request:** traces with **OpenTelemetry**. Its Node package instruments Express, MongoDB and Redis without changes to your code.
4. **Alarms:** only for what users feel ("more than 1 % errors for 5 minutes"). Each alarm needs an answer to "what do I do now?".

- **Strength — Minutes instead of hours when something breaks.**
- **Strength — Decisions with numbers.** You see which route is worth optimising.
- **Weakness — Costs.** Storing everything is expensive. Keep traces of errors and slow requests, and only a sample of the rest.

> **Warning**
>
> Personal data in logs falls under data protection law. An email address in a log line is also a copy that you must delete on request.

> **Tip**
>
> `/health` for "is the process alive" and `/ready` for "can it serve requests" are two different questions. If the database is down, a restart of the app helps nobody ([topic 49](#49-cicd)).

### Questions

1. The average is 120 ms, but customers complain

```text
94 requests take 60 ms, 6 requests take 1,060 ms.
```

#### 1. Average **Hides the pain**

The average describes nobody here: no single request took 120 ms.

```javascript
// Approach: the arithmetic mean.
const times = [...Array(94).fill(60), ...Array(6).fill(1060)];
console.log("average:", times.reduce((a, b) => a + b) / times.length, "ms");  // average: 120 ms
// Trade-off: good for costs and capacity, bad for judging what users feel.
```

#### 2. Percentiles **What 95 of 100 users get**

Sort all times and look at a certain place. p50 is the typical user, p95 and p99 are the unlucky ones. If a page makes ten requests, nearly half of its visitors meet at least one of the slow ones.

```javascript
// Approach: sort and pick.
const times = [...Array(94).fill(60), ...Array(6).fill(1060)].sort((a, b) => a - b);
const percentile = (p) => times[Math.ceil((p / 100) * times.length) - 1];
console.log("p50:", percentile(50), "| p95:", percentile(95), "| p99:", percentile(99));
// p50: 60 | p95: 1060 | p99: 1060

const slowShare = 0.06;
console.log("pages with 10 requests that hit a slow one:", `${Math.round((1 - (1 - slowShare) ** 10) * 100)} %`);
// pages with 10 requests that hit a slow one: 46 %
// Trade-off: percentiles of several servers cannot be averaged. That is why Prometheus counts in buckets.
```

> **Interactive animation:** `q-percentiles`

2. Which alarms should wake you at night?

```text
A) CPU at 85 %        B) 3 % of all requests answer 500 for 5 minutes
C) One failed job     D) Certificate expires in 20 days    E) No order for 30 minutes at 6 p.m.
```

#### 1. Does a User Feel It Now? **Page, ticket or nothing**

Wake somebody only if users suffer *now* and a human can *do* something. Other things can wait until tomorrow as a ticket. A busy CPU alone is no problem as long as the answers are fast.

```javascript
// Approach: two questions decide.
const react = ({ usersFeelIt, canWait }) => (usersFeelIt ? "wake someone" : canWait ? "ticket for tomorrow" : "only on the dashboard");
const alarms = {
    "A CPU 85 %": { usersFeelIt: false, canWait: false },
    "B 3 % errors": { usersFeelIt: true },
    "C one failed job": { usersFeelIt: false, canWait: true },
    "D certificate": { usersFeelIt: false, canWait: true },
    "E no orders": { usersFeelIt: true },
};
for (const [name, facts] of Object.entries(alarms)) console.log(name, "->", react(facts));
// A CPU 85 % -> only on the dashboard
// B 3 % errors -> wake someone
// C one failed job -> ticket for tomorrow
// D certificate -> ticket for tomorrow
// E no orders -> wake someone
// Trade-off: too few alarms miss something, too many are ignored. E is the best one: it measures the business itself.
```

3. Follow one order from the API into the worker

```text
API log:     requestId r-88 "order saved"
Worker log:  "mail failed"              // for which request?
```

#### 1. Take the ID Along **Correlation**

The worker is another process, so `AsyncLocalStorage` ends at the border. Put the request ID into the job, and let the worker begin its context with it. OpenTelemetry does the same with the header `traceparent`.

```javascript
// Approach: the ID travels in the job.
import { AsyncLocalStorage } from "node:async_hooks";
const context = new AsyncLocalStorage();
const lines = [];
const log = (service, msg) => lines.push({ requestId: context.getStore()?.requestId, service, msg });

const queue = [];
const enqueue = (name, data) => queue.push({ name, data, requestId: context.getStore()?.requestId });

context.run({ requestId: "r-88" }, () => { log("api", "order saved"); enqueue("mail", { orderId: "o7" }); });

for (const job of queue) context.run({ requestId: job.requestId }, () => log("worker", `${job.name} failed`));
console.log(lines.filter((l) => l.requestId === "r-88").map((l) => `${l.service}: ${l.msg}`));
// [ 'api: order saved', 'worker: mail failed' ]
// Trade-off: one more field in each job and each call to another service. Do it from the beginning.
```

<a id="48-docker"></a>

## 48. Docker for a MERN App

### Theory

- **Image** `The app as a package` <!-- great -->
- **Container** `A running image` <!-- good -->
- **Trick** `Multi-stage build` <!-- great -->
- **Local** `docker compose up` <!-- great -->

**Docker** packs your app together with everything it needs: the Node version, packages and files. The result is an **image**. It runs the same way on your laptop, in CI and in production. A running image is a **container**. With **Docker Compose** you start client, server, MongoDB and Redis with one command.

1. **Order the lines from rarely to often changed.** Docker keeps finished steps (**layers**). First copy `package*.json`, then install, then copy the code.
2. **Multi-stage:** one stage builds the client with all tools, and the last one takes only the result. This makes the image small.
3. **Do not run as root.** The Node image contains a user named `node`.
4. **Start `node` directly,** not with `npm start`. npm does not pass on the stop signal reliably ([topic 49](#49-cicd)).
5. **A `.dockerignore`** with `node_modules`, `.env` and `.git` belongs to it from the start.

```dockerfile
# syntax=docker/dockerfile:1
FROM node:26-slim AS client
WORKDIR /app/client
COPY client/package*.json ./
RUN npm ci
COPY client/ ./
RUN npm run build

FROM node:26-slim AS deps
WORKDIR /app/server
COPY server/package*.json ./
RUN npm ci --omit=dev

FROM node:26-slim
ENV NODE_ENV=production
WORKDIR /app/server
COPY --from=deps /app/server/node_modules ./node_modules
COPY server/ ./
COPY --from=client /app/client/dist ./public
USER node
EXPOSE 3000
CMD ["node", "src/server.js"]
```

#### Everything Together: Compose

```yaml
services:
  api:
    build: .
    ports: ["3000:3000"]
    environment:
      MONGO_URL: mongodb://mongo:27017/shop?replicaSet=rs0
      REDIS_URL: redis://redis:6379
    depends_on:
      mongo: { condition: service_healthy }
      redis: { condition: service_started }
  mongo:
    image: mongo:8
    command: ["--replSet", "rs0", "--bind_ip_all"]
    volumes: ["mongo-data:/data/db"]
    healthcheck:
      test: >
        mongosh --quiet --eval "try { rs.status().ok }
        catch { rs.initiate({ _id: 'rs0', members: [{ _id: 0, host: 'mongo:27017' }] }).ok }"
      interval: 5s
      retries: 10
  redis:
    image: redis:8
volumes:
  mongo-data:
```

Inside this network, the database is called `mongo`, not `localhost`. The health check also starts the replica set on the first run.

```text
Example 1: Why the order of the lines matters

  COPY . .                       COPY package*.json ./
  RUN npm ci                     RUN npm ci
                                 COPY . .
  you change one letter          you change one letter
  -> everything after COPY       -> package.json is unchanged
     runs again: 60 s            -> npm ci comes from the cache: 2 s
```

> **Analogy** 🎬
>
> **Picture it — a shipping container**
>
> A crane does not care whether there are shoes or bananas inside. Every ship, train and truck can carry it. The image is the packed container. Your laptop, CI and the cloud are only different ships.

> **Interactive animation:** `mern-docker-layers`

#### When to Use It & How to Approach Problems with It

1. **Local development:** run MongoDB and Redis in Docker, and client and server directly on your computer. That is the fastest combination.
2. **Production:** the image from above, at any hosting service for containers.
3. **Several machines, automatic replacement?** An orchestrator such as Kubernetes, or a service that does it for you.

- **Strength — "Works on my computer" disappears, because everybody has the same computer.**
- **Strength — Going back is easy.** Start the previous image.
- **Weakness — One more tool.** For a small app, a host that builds directly from Git is enough.

> **Warning**
>
> Data in a container is gone when the container is removed. The database needs a volume, or better, use a managed one.

> **Tip**
>
> Look into the image with `docker run --rm -it <image> sh` and `docker history <image>`. You will be surprised what is in there, sometimes including `.env`.

### Questions

1. "ECONNREFUSED 127.0.0.1:27017", but only in the container

```text
MONGO_URL=mongodb://localhost:27017/shop       works on the laptop
In docker compose: connection refused. The mongo container is running.
```

#### 1. Whose localhost? **Each container is its own computer**

`localhost` in the `api` container means the `api` container itself, and no database runs there. Compose gives each service a name in a shared network: use `mongo`.

```javascript
// Approach: a little model of the network.
const network = { api: { ports: [3000] }, mongo: { ports: [27017] }, redis: { ports: [6379] } };
function connect(from, address) {
    const { hostname, port } = new URL(address);
    const target = hostname === "localhost" ? from : hostname;
    if (!network[target]) return `ENOTFOUND ${hostname}`;
    return network[target].ports.includes(Number(port)) ? "connected" : `ECONNREFUSED ${hostname}:${port}`;
}
console.log(connect("api", "mongodb://localhost:27017/shop"));  // ECONNREFUSED localhost:27017
console.log(connect("api", "mongodb://mongo:27017/shop"));  // connected
// Trade-off: none. The address comes from the environment, so the code is the same everywhere.
```

> **Interactive animation:** `q-container-localhost`

2. The image is 1.9 GB. Make it small

```text
FROM node:26
COPY . .
RUN npm install
RUN npm run build
```

#### 1. Leave Out What Does Not Run **Three steps**

Look at what is inside: a full operating system, all development packages, the sources of the client, and perhaps `.git`. A slim base image, `--omit=dev` and a multi-stage build each remove one part.

```javascript
// Approach: add up the parts (typical sizes in MB).
const parts = { "base node:26": 1100, "dev packages": 450, "client sources + cache": 200, "server packages": 90, "built client + code": 5 };
const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
console.log("before:", sum(parts), "MB");  // before: 1845 MB

const after = { "base node:26-slim": 220, "server packages": parts["server packages"], "built client + code": 5 };
console.log("after: ", sum(after), "MB");  // after:  315 MB
// Trade-off: slim has fewer tools for debugging. Alpine is smaller still, but uses another C library, which some packages do not like.
```

3. A secret is in the image, although the line was deleted

```text
COPY .env .
RUN npm run build
RUN rm .env
```

#### 1. Layers Do Not Forget **Never copy it in**

Every line creates a layer, and layers are only added. `rm` hides the file in the next layer, but the older one still contains it. Whoever has the image can unpack it. Give secrets only at *start* (environment), or for the build with `--mount=type=secret`.

```javascript
// Approach: model layers as a list of changes.
const layers = [{ add: { ".env": "MONGO_URL=...secret..." } }, { add: { "dist/app.js": "..." } }, { remove: [".env"] }];

const visible = layers.reduce((files, l) => {
    Object.assign(files, l.add);
    for (const f of l.remove ?? []) delete files[f];
    return files;
}, {});
console.log("in the container:", Object.keys(visible));  // in the container: [ 'dist/app.js' ]
console.log("in the image:    ", layers.flatMap((l) => Object.keys(l.add ?? {})));
// in the image:     [ '.env', 'dist/app.js' ]
// Trade-off: none. And if it has happened: replace the secret, a new image is not enough.
```

<a id="49-cicd"></a>

## 49. CI/CD, Migrations & Graceful Shutdown

### Theory

- **CI** `Test every change` <!-- great -->
- **CD** `Ship every green change` <!-- great -->
- **Shutdown** `Finish, then stop` <!-- good -->
- **Data Changes** `Old and new code together` <!-- ok -->

**CI** (continuous integration) checks every change automatically. **CD** (continuous delivery) brings it to production. The goal is that a release is boring: small, frequent, without interruption and easy to take back. For this, the app must be able to **stop politely**, and changes to the data must fit the old *and* the new code.

1. **The pipeline:** install, lint, test with a real MongoDB, build the image, deploy to a test environment, then to production.
2. **A rolling update** starts new containers and stops old ones little by little. So for some minutes, **both versions run at the same time**.
3. **SIGTERM** is the request to stop. The app takes no new connections, finishes running requests, closes the database, and ends.
4. **Migrations** follow "expand, migrate, contract" ([topic 27](#27-schema-patterns)): first add, then convert, and only at the end remove.
5. **Going back must always be possible.** So never delete a field in the same release that stops using it.

```yaml
name: ci
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 26, cache: npm }
      - name: MongoDB as a replica set
        run: |
          docker run -d --name mongo -p 27017:27017 mongo:8 --replSet rs0
          until docker exec mongo mongosh --quiet --eval 'db.hello().ok'; do sleep 1; done
          docker exec mongo mongosh --quiet --eval 'rs.initiate({ _id: "rs0", members: [{ _id: 0, host: "127.0.0.1:27017" }] })'
      - run: npm ci
      - run: npm run lint
      - run: npm test
      - run: docker build -t shop:${{ github.sha }} .
```

#### Stopping Politely

```javascript
import express from "express";
import { listen, sleep } from "./lab.js";

const log = [];
let ready = true;
const app = express();
app.get("/ready", (req, res) => res.sendStatus(ready ? 200 : 503));
app.get("/slow", async (req, res) => { await sleep(80); res.send("finished"); });
const { server, url } = await listen(app);

async function shutdown() {
    ready = false;                                     // 1. tell the load balancer: no more visitors
    await sleep(20);                                   // 2. give it time to notice (5 to 10 s in real life)
    const closed = new Promise((resolve) => server.close(resolve));  // 3. no new connections, finish the old ones
    server.closeIdleConnections();
    setTimeout(() => process.exit(1), 25_000).unref(); // 4. emergency brake
    await closed;
    log.push("server closed");                         // 5. now close MongoDB and Redis, then exit
}
// process.on("SIGTERM", shutdown);

const running = fetch(url + "/slow").then((r) => r.text());
await sleep(10);
const stopping = shutdown();
log.push(`ready: ${(await fetch(url + "/ready")).status}`);
log.push(`running request: ${await running}`);
await stopping;
log.push(await fetch(url + "/ready").then(() => "still open?", () => "new request: refused"));
console.log(log);
// [
//   'ready: 503',
//   'running request: finished',
//   'server closed',
//   'new request: refused'
// ]
```

#### Migrations That Can Run Twice

```javascript
import { freshDb } from "./lab.js";
const db = await freshDb();
await db.collection("users").insertMany([{ _id: 1, name: "Ann Lee" }, { _id: 2, name: "Bob Ray" }]);

const migrations = [
    { id: "001-index", up: (d) => d.collection("users").createIndex({ name: 1 }) },
    { id: "002-first-name", up: (d) => d.collection("users").updateMany(
        { first: { $exists: false } },                                   // only what is not converted yet
        [{ $set: { first: { $first: { $split: ["$name", " "] } } } }]) },
];
async function migrate() {
    const done = [];
    for (const { id, up } of migrations) {
        if (await db.collection("migrations").findOne({ _id: id })) continue;
        await up(db);
        await db.collection("migrations").insertOne({ _id: id, at: new Date() });
        done.push(id);
    }
    return done;
}
console.log(await migrate(), await migrate());  // [ '001-index', '002-first-name' ] []
console.log(await db.collection("users").findOne({ _id: 1 }));
// { _id: 1, name: 'Ann Lee', first: 'Ann' }
```

```text
Example 1: A rolling update with three containers

  time ->
  old A   ########] finish, stop
  old B   ##############] finish, stop
  old C   ####################] finish, stop
  new A         [ start, ready ############
  new B               [ start, ready ######
  new C                     [ start, ready
                ^^^^^^^^^^^^^^^^^ both versions work with the same database
```

> **Analogy** 🎬
>
> **Picture it — a relay race**
>
> The next runner is already running when the baton is handed over. For a few metres both hold it. Nobody stops at the line. A graceful shutdown is the runner who does not drop the baton as soon as they see their colleague.

> **Interactive animation:** `mern-rolling`

#### When to Use It & How to Approach Problems with It

1. **From the first week:** CI with lint and tests. It costs an hour and saves days.
2. **502 errors at each release?** Graceful shutdown is missing, or the readiness check comes too late.
3. **A risky change?** Hide it behind a **feature flag**: ship it switched off, then switch it on for 1 %, 10 %, 100 %.
4. **A change to millions of documents?** In small portions, in the background, able to be interrupted.

- **Strength — Small releases are easy to understand, and an error is found quickly.**
- **Strength — No maintenance window.** You release on a Tuesday morning, not on Sunday night.
- **Weakness — Discipline.** Each change must live together with the version before it.

> **Warning**
>
> Open browser tabs still run the *old* client for days. So the API must keep supporting the previous client for a while ([topic 35](#35-api-design)).

> **Interview**
>
> "How do you deploy without downtime?" Rolling update, readiness, graceful shutdown, changes to data that fit both versions, and a quick way back.

### Questions

1. At each release, some customers see "502 Bad Gateway"

```text
SIGTERM -> process ends immediately. Load balancer notices after 5 seconds.
```

#### 1. Two Gaps **Running requests and late news**

There are two groups of victims. Requests that were *running* are cut off. And requests that arrive *before the load balancer notices* hit a closed door. So first report "not ready", then wait, then close.

```javascript
// Approach: simulate requests every second around the stop at second 10. The balancer notices at 12.
const requests = Array.from({ length: 20 }, (_, i) => ({ start: i, end: i + 2 }));
const failed = ({ closesAt, waitsForRunning }) => requests.filter((r) => {
    const sentToUs = r.start < 12;                     // afterwards the balancer sends them elsewhere
    if (!sentToUs) return false;
    if (r.start >= closesAt) return true;              // door closed
    return !waitsForRunning && r.end > closesAt;       // cut off in the middle
}).length;

console.log("stop at once:            ", failed({ closesAt: 10, waitsForRunning: false }));
// stop at once:             3
console.log("finish running ones:     ", failed({ closesAt: 10, waitsForRunning: true }));
// finish running ones:      2
console.log("not ready, wait, finish: ", failed({ closesAt: 15, waitsForRunning: true }));
// not ready, wait, finish:  0
// Trade-off: a release takes some seconds longer per container.
```

> **Interactive animation:** `q-502`

2. The migration for 40 million documents blocks the database

```text
await orders.updateMany({}, [{ $set: { cents: { $multiply: ["$total", 100] } } }])
```

#### 1. Small Portions with a Memory **Can be stopped at any time**

One huge `updateMany` runs for an hour, fills the oplog, and starts from scratch if it is interrupted. Go through the collection in order of `_id`, 1,000 at a time, remember where you are, and pause between the portions.

```javascript
// Approach: batches along _id, with progress stored in the database.
import { freshDb } from "./lab.js";
const db = await freshDb();
const orders = db.collection("orders"), progress = db.collection("progress");
await orders.insertMany(Array.from({ length: 2500 }, (_, i) => ({ _id: i, total: i / 10 })));

async function run(maxBatches = Infinity) {
    let batches = 0;
    while (batches < maxBatches) {
        const last = (await progress.findOne({ _id: "cents" }))?.last ?? -1;
        const ids = (await orders.find({ _id: { $gt: last } }, { projection: { _id: 1 } }).sort({ _id: 1 }).limit(1000).toArray()).map((o) => o._id);
        if (!ids.length) break;
        await orders.updateMany({ _id: { $in: ids }, cents: { $exists: false } }, [{ $set: { cents: { $round: [{ $multiply: ["$total", 100] }, 0] } } }]);
        await progress.updateOne({ _id: "cents" }, { $set: { last: ids.at(-1) } }, { upsert: true });
        batches++;                       // here: await sleep(100), to let others work
    }
    return batches;
}
console.log("first run, interrupted:", await run(1), "| converted:", await orders.countDocuments({ cents: { $exists: true } }));
// first run, interrupted: 1 | converted: 1000
console.log("second run continues:  ", await run(), "| converted:", await orders.countDocuments({ cents: { $exists: true } }));
// second run continues:   2 | converted: 2500
// Trade-off: takes longer in total. New orders must already be written with cents by the code, or you never finish.
```

3. Is this pull request safe to deploy?

```text
1) Server: field "name" is renamed to "title" in answers and in the database
2) Client: reads "title"
3) Migration: { $rename: { name: "title" } } runs before the start
```

#### 1. Play Through the Mixed Minutes **Four combinations**

During the release, old servers meet new data, and old clients meet new servers. Check each combination. One "undefined" means: not safe.

```javascript
// Approach: old and new code against old and new data.
const book = { old: { name: "Dune" }, new: { title: "Dune" }, both: { name: "Dune", title: "Dune" } };
const server = { old: (b) => b.name, new: (b) => b.title, tolerant: (b) => b.title ?? b.name };

const check = (code, data) => server[code](book[data]) ?? "BROKEN";
console.log("rename in one step: old server, new data ->", check("old", "new"));
// rename in one step: old server, new data -> BROKEN
console.log("rename in one step: new server, old data ->", check("new", "old"));
// rename in one step: new server, old data -> BROKEN
console.log("expand first: ", ["old", "tolerant"].flatMap((s) => ["old", "both"].map((d) => check(s, d))));
// expand first:  [ 'Dune', 'Dune', 'Dune', 'Dune' ]
// Trade-off: three small releases instead of one. Each of them can be taken back without any loss.
```

<a id="50-scaling"></a>

## 50. Scaling: Pools, Replicas & Load

### Theory

- **First** `Find the bottleneck` <!-- great -->
- **Server** `More copies, no state` <!-- great -->
- **Database** `Indexes, cache, larger, shards` <!-- good -->
- **Hidden Limit** `Connection pools` <!-- bad -->

An app becomes slow when *one* resource is full: CPU of the server, connections to the database, memory for the indexes, or an external service. Adding more of everything else does not help. **Scaling** means: find the narrowest place, widen it, and look for the next one.

1. **Vertical:** a larger machine. Simple, quick, and has an end.
2. **Horizontal:** more copies. Works only if the server keeps **no state**: sessions, files and caches must live elsewhere ([topic 21](#21-workers)).
3. **Little's law:** requests in progress = requests per second × duration. 200 per second × 0.1 s = 20 at the same time.
4. **The connection pool** limits how many queries run at once per process (default 100). If it is full, requests wait, and your code does not see why.
5. **Backpressure for the whole system:** it is better to refuse some requests quickly (503) than to answer all of them too late.

```javascript
// How large must the pool be? And how many connections does the database see?
const littlesLaw = (perSecond, seconds) => perSecond * seconds;

const requestsPerSecond = 400;
const queriesPerRequest = 3;
const queryMs = 5;
const inFlight = littlesLaw(requestsPerSecond * queriesPerRequest, queryMs / 1000);
console.log("queries at the same time:", inFlight);  // queries at the same time: 6

const slow = littlesLaw(requestsPerSecond * queriesPerRequest, 250 / 1000);
console.log("the same traffic with slow queries (250 ms):", slow);
// the same traffic with slow queries (250 ms): 300

const connections = (processes, maxPoolSize) => processes * maxPoolSize;
console.log("20 processes x pool 100 =", connections(20, 100), "connections; Atlas M10 allows 1500");
// 20 processes x pool 100 = 2000 connections; Atlas M10 allows 1500
```

Look at the first two numbers: the traffic is the same. Slow queries alone make 50 times as many connections necessary. A full pool is usually a sign of slow queries, not of a small pool.

#### Watching the Pool

```javascript
import { MongoClient } from "mongodb";
const client = new MongoClient("mongodb://127.0.0.1:27017/?replicaSet=rs0", { maxPoolSize: 2, waitQueueTimeoutMS: 100 });
await client.connect();

const books = client.db(`lab_${process.pid}`).collection("books");
await books.insertOne({ _id: "dune" });

const slow = () => books.findOne({ $where: "sleep(300) || true" });     // holds a connection for 300 ms
const fast = () => books.findOne({ _id: "dune" });                      // needs less than 1 ms
const results = await Promise.allSettled([slow(), slow(), fast()]);     // two connections, three queries
console.log(results.map((r) => (r.status === "fulfilled" ? "ok" : r.reason.name)));
// [ 'ok', 'ok', 'MongoWaitQueueTimeoutError' ]
await client.close();
```

```text
Example 1: What to do at which size

  1 server, 1 database        indexes, lean, pagination
  CPU of the server full      2+ copies behind a load balancer, sessions in Redis or MongoDB
  many equal reads            CDN, Redis
  peaks                       queue (topic 44)
  database: reads full        larger machine, reports on a secondary
  database: writes full       better model, then sharding
```

> **Analogy** 🎬
>
> **Picture it — a motorway with a bridge**
>
> The road has four lanes, the bridge has one. A fifth lane on the road only makes the jam in front of the bridge longer. First widen the bridge. Then look for the next narrow place, because there always is one.

> **Interactive animation:** `mern-bottleneck`

#### When to Use It & How to Approach Problems with It

1. **Before the scaling:** measure. Which resource is above 80 %? ([topic 47](#47-observability))
2. **Traffic in waves?** Automatic scaling by number of requests, with an upper limit because of the database connections.
3. **Serverless functions with MongoDB?** Every instance opens its own pool. Set `maxPoolSize` small and create the client outside the handler.
4. **An event with announced peaks** (sale, concert tickets)? Load test before, a queue at the entrance, and prepared switches to turn off expensive features.

- **Strength — Stateless servers can be added and removed at any time.**
- **Weakness — Every step adds parts.** Two servers need a balancer, a shared store and more monitoring.

> **Warning**
>
> More servers can *kill* the database: 10 servers with 100 connections each are 1,000 connections and ten times the queries. Raise the number of servers together with limits.

> **Key idea**
>
> Scaling does not make a request faster. It allows more requests at the same time. A slow query on one server is a slow query on fifty.

### Questions

1. From 200 users on, everything is slow, but all CPUs are bored

```text
Server CPU 15 %, database CPU 20 %, answer time 3 s. maxPoolSize: 5.
```

#### 1. Look for the Waiting Line **Pool too small for the duration**

If nobody works and everybody waits, there is a queue somewhere. Calculate with Little's law how many queries can pass per second.

```javascript
// Approach: throughput = connections / duration of a query.
const throughput = (pool, queryMs) => Math.floor(pool / (queryMs / 1000));
const needed = 200;  // queries per second

for (const [pool, ms] of [[5, 50], [20, 50], [5, 5]]) {
    const max = throughput(pool, ms);
    console.log(`pool ${pool}, query ${ms} ms: at most ${max}/s`, max >= needed ? "ok" : "a queue builds up");
}
// pool 5, query 50 ms: at most 100/s a queue builds up
// pool 20, query 50 ms: at most 400/s ok
// pool 5, query 5 ms: at most 1000/s ok
// Trade-off: both help. The faster query is the better solution, the larger pool the quicker one.
```

> **Interactive animation:** `q-pool`

2. How many servers do you need for the sale?

```text
Expected peak: 3,000 requests/s. One process: 250 requests/s at 60 % CPU (from a load test).
```

#### 1. Calculate with Reserve **Peak, reserve, failure**

Do not plan to be exactly full. Reckon with the peak, a limit of 60 % CPU, and one server that fails. Then check whether the database can take what these servers send.

```javascript
// Approach: from the peak to servers, and from servers to the database.
const peak = 3000, perServerAt60 = 250, queriesPerRequest = 2, cacheHitRate = 0.8, pool = 20;
const servers = Math.ceil(peak / perServerAt60) + 1;  // + 1 may fail
const databaseQueries = peak * queriesPerRequest * (1 - cacheHitRate);

console.log({ servers, connections: servers * pool, databaseQueries: Math.round(databaseQueries) });
// { servers: 13, connections: 260, databaseQueries: 1200 }
console.log("without cache:", peak * queriesPerRequest, "queries/s");  // without cache: 6000 queries/s
// Trade-off: reserve costs money. Scale up before the sale and down again afterwards.
```

3. Overload: answer all late, or some not at all?

```text
Capacity 100 requests/s, 150 arrive. Users give up after 5 seconds.
```

#### 1. Accept Everything **In the end nobody gets anything**

Each second, 50 more wait. After a short time everyone waits longer than five seconds. The server works at full power for people who have already left.

```javascript
// Approach: a queue that grows by 50 per second.
const waitAfter = (seconds, arriving, capacity) => ((arriving - capacity) * seconds) / capacity;
for (const s of [5, 10, 30]) console.log(`after ${s} s: wait ${waitAfter(s, 150, 100)} s`, waitAfter(s, 150, 100) > 5 ? "-> all give up" : "");
// after 5 s: wait 2.5 s
// after 10 s: wait 5 s
// after 30 s: wait 15 s -> all give up
// Trade-off: looks friendly, and is the worst of all solutions.
```

#### 2. Refuse Early **Load shedding**

Set an upper limit for requests in progress. Whoever comes on top gets a quick 503 with `Retry-After`. Two thirds are served well, instead of nobody.

```javascript
// Approach: a middleware that counts the requests in progress.
import express from "express";
import { listen, sleep } from "./lab.js";

const limitInFlight = (max) => {
    let inFlight = 0;
    return (req, res, next) => {
        if (inFlight >= max) return res.set("Retry-After", "2").status(503).json({ error: "Busy, please try again" });
        inFlight++;
        res.on("close", () => inFlight--);
        next();
    };
};
const app = express();
app.use(limitInFlight(10));
app.get("/", async (req, res) => { await sleep(50); res.sendStatus(200); });
const { url } = await listen(app);

const codes = await Promise.all(Array.from({ length: 15 }, () => fetch(url).then((r) => r.status)));
console.log("200:", codes.filter((c) => c === 200).length, "| 503:", codes.filter((c) => c === 503).length);
// 200: 10 | 503: 5
// Trade-off: some users see an error. Exempt important routes such as the checkout, and /health.
```

> **Interactive animation:** `q-shedding`

<a id="51-debugging"></a>

## 51. Debugging Production Incidents

### Theory

- **First** `Stop the damage` <!-- great -->
- **Then** `Understand the cause` <!-- good -->
- **Question 1** `What has changed?` <!-- great -->
- **At the End** `A report without blame` <!-- good -->

An **incident** is a moment in which users suffer. It is not the time for elegant solutions. First **reduce the damage**: roll back, switch off a feature, start more servers. Then look for the cause calmly. Most incidents begin with a change: a release, a setting, or a sudden rise in traffic.

1. **Look at the time.** When exactly did it begin? What happened at that minute?
2. **Look at the pattern.** All users or some? All routes or one? All servers or one?
3. **Form one guess and test it** with a number. If it is wrong, write that down and take the next one.
4. **Change only one thing at a time.** Otherwise you do not know what helped.
5. **Afterwards write a report:** timeline, cause, what helped, what will prevent it. It asks how the *system* allowed it, not who did it.

#### The Map from Symptom to Suspect

```text
Example 1: Six typical pictures

  all routes slow, CPU of Node 100 %      event loop blocked           topic 19
  all routes slow, all CPUs idle          pool full, or a slow service topic 50
  one route slow                          missing index                topic 26
  slow every hour on the hour             job, report, expired cache   topics 43, 44
  memory rises, then a restart            leak                         topic 22
  errors only after a release             the change itself: roll back topic 49
```

```javascript
import http from "node:http";
import { listen, sleep } from "./lab.js";

// A dependency that hangs. Without a time limit, your request hangs as well.
const { url } = await listen(http.createServer(() => {}));  // never answers

async function callService({ timeoutMs, tries }) {
    const errors = [];
    for (let i = 1; i <= tries; i++) {
        try {
            const response = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
            return response.status;
        } catch (error) {
            errors.push(error.name);
            await sleep(5 * i);
        }
    }
    return `gave up after ${errors.length} x ${errors[0]}`;
}
console.log(await callService({ timeoutMs: 40, tries: 2 }));  // gave up after 2 x TimeoutError
```

#### Commands for the First Five Minutes

```javascript
// In mongosh: what is running right now for longer than 2 seconds?
db.currentOp({ active: true, secs_running: { $gt: 2 } }).inprog.map((o) => ({ op: o.op, ns: o.ns, secs: o.secs_running, plan: o.planSummary }));
db.killOp(12345);                                  // stop one of them
db.serverStatus().connections;                     // { current, available, ... }
db.setProfilingLevel(1, { slowms: 100 });          // record slow queries
db.system.profile.find().sort({ ts: -1 }).limit(5);
```

```bash
curl -s -o /dev/null -w "dns %{time_namelookup} connect %{time_connect} first byte %{time_starttransfer} total %{time_total}\n" https://shop.example/api/books
node --inspect=127.0.0.1:9229 src/server.js   # only on 127.0.0.1, through an SSH tunnel
kill -USR1 <pid>                               # opens the inspector of a running process
```

> **Analogy** 🎬
>
> **Picture it — an emergency room**
>
> First stop the bleeding, then make the diagnosis. The doctor asks: "Since when? What did you do before? Does it hurt here, or here?" Nobody begins with a lecture about healthy food. That comes later, and it is important, too.

> **Interactive animation:** `mern-incident`

#### When to Use It & How to Approach Problems with It

1. **Errors after a release?** Roll back immediately, even if you believe that you know the cause. You can think calmly afterwards.
2. **A service of somebody else is slow?** Time limit, few retries, and a **circuit breaker** that stops asking for a while.
3. **You have no idea?** Compare a good and a bad example: request, user, server, time. The difference is the clue.

- **Strength — A fixed procedure works even when you are tired.**
- **Weakness — It must be practised.** Play an incident in the test environment twice a year.

> **Warning**
>
> Retries can make it worse. If each of three layers tries three times, one click becomes 27 requests to a service that is already overloaded.

> **Interview**
>
> "Tell me about a hard bug." Tell it as a timeline: symptom, first guess, the measurement that disproved it, the real cause, and what you changed so that it cannot return.

### Questions

1. The payment service is slow, and the whole shop stands still

```text
POST /pay waits 30 s for the payment service. Soon all pages are slow, even /books.
```

#### 1. Why Does One Slow Part Stop Everything? **Requests pile up**

Every waiting payment holds memory, a socket and perhaps a database session. Hundreds of them eat up what all others need. A time limit keeps the pile small, and a **circuit breaker** stops asking altogether after several failures.

```javascript
// Approach: after 3 failures, answer immediately for a while. Then try once.
class CircuitBreaker {
    failures = 0; openUntil = 0;
    constructor(fn, { max = 3, pauseMs = 1000, now = Date.now }) { Object.assign(this, { fn, max, pauseMs, now }); }
    async call(...args) {
        if (this.now() < this.openUntil) return "open: answered at once";
        try {
            const result = await this.fn(...args);
            this.failures = 0;
            return result;
        } catch (error) {
            if (++this.failures >= this.max) this.openUntil = this.now() + this.pauseMs;
            return `failed: ${error.message}`;
        }
    }
}
let clock = 0, broken = true, asked = 0;
const pay = new CircuitBreaker(async () => { asked++; if (broken) throw new Error("timeout"); return "paid"; }, { now: () => clock });

const log = [];
for (let i = 0; i < 5; i++) log.push(await pay.call());
console.log(log, "| service was asked:", asked);
// [
//   'failed: timeout',
//   'failed: timeout',
//   'failed: timeout',
//   'open: answered at once',
//   'open: answered at once'
// ] | service was asked: 3
broken = false; clock = 1500;
console.log(await pay.call());  // paid
// Trade-off: during the pause, all payments fail quickly. Tell the user: "Please try again in a minute."
```

> **Interactive animation:** `q-breaker`

2. Every day at 12:00 the site is slow for two minutes

```text
Release: none. Traffic: normal. Database CPU jumps from 20 % to 100 %.
```

#### 1. Collect, Compare, Conclude **Guesses with numbers**

What happens at a fixed time? Jobs, reports, expiring caches, backups. For each guess, write down what you *would* see if it were true, and compare it with what you do see.

```javascript
// Approach: a table of guesses and expected traces.
const observed = { sameQueryManyTimes: true, cacheMissesJump: true, longSingleQuery: false, newRelease: false };
const guesses = {
    "nightly job in the wrong time zone": { longSingleQuery: true, cacheMissesJump: false },
    "a release": { newRelease: true },
    "cache key expires at 12:00": { sameQueryManyTimes: true, cacheMissesJump: true, longSingleQuery: false },
};
for (const [guess, expected] of Object.entries(guesses)) {
    const fits = Object.entries(expected).every(([key, value]) => observed[key] === value);
    console.log(fits ? "fits:    " : "excluded:", guess);
}
// excluded: nightly job in the wrong time zone
// excluded: a release
// fits:     cache key expires at 12:00
// Trade-off: writing it down takes two minutes. It prevents running after the first idea for an hour.
```

- **Result:** the best-seller list was written with "valid until noon" for all servers. Solution: single flight and a random lifetime ([topic 43](#43-redis)).

3. Three retries in three layers. What does the database see?

```text
Browser: 3 attempts -> API: 3 attempts -> service: 3 attempts -> database
```

#### 1. Multiply **Retry storm**

Attempts multiply. The database is overloaded, so requests fail, so there are more requests. Retry in only *one* layer, with backoff, and only for errors that can pass.

```javascript
// Approach: count the calls when the last part always fails.
function calls(layers) { return layers.reduce((product, tries) => product * tries, 1); }
console.log("3 x 3 x 3:", calls([3, 3, 3]), "| only the outer layer:", calls([3, 1, 1]));
// 3 x 3 x 3: 27 | only the outer layer: 3

const worthRetrying = (status) => [408, 429, 502, 503, 504].includes(status);
console.log([400, 404, 429, 500, 503].map((s) => `${s}: ${worthRetrying(s) ? "retry" : "do not"}`));
// [
//   '400: do not',
//   '404: do not',
//   '429: retry',
//   '500: do not',
//   '503: retry'
// ]
// Trade-off: with fewer attempts, some requests fail that might have worked. For writes, retry only with an idempotency key.
```

<a id="52-case-study"></a>

## 52. Case Study: The Bookshop Checkout

### Theory

- **Goal** `No lost, no double order` <!-- great -->
- **Heart** `A state machine` <!-- great -->
- **Truth About Money** `The webhook` <!-- good -->
- **Topics Used** `28, 35, 42, 44` <!-- ok -->

The checkout is the most interesting part of a shop: money, stock, a foreign service and impatient people meet there. In this case study we put the pieces of the course together. The question at each step is: **what if the process dies exactly here?**

#### Requirements

1. A customer pays for the books in the cart. The price comes from the server.
2. The last copy must not be sold twice.
3. A double click, a lost answer or a crash must not lead to two orders or two payments.
4. If the payment does not come, the books go back into the shop.
5. The customer sees the state live and gets exactly one confirmation by email.

#### The States of an Order

```text
Example 1: Every order is always in exactly one state

                 payment ok                    parcel leaves
   reserved  ---------------->  paid  --------------------->  shipped
      |
      |  15 minutes without payment, or card declined
      v
   cancelled   (stock is given back)

  Allowed changes are written down once. Everything else is refused.
```

#### Step 1: Reserve

One transaction takes the books out of the stock and creates the order as `reserved`. The idempotency key is the `_id` of the order. So the second click cannot create a second order. The check for an existing order comes *before* the stock: Ann's first click has just taken the last copy, and her second click must not hear "sold out".

```javascript
import { freshDb } from "./lab.js";
const db = await freshDb();
const books = db.collection("books"), orders = db.collection("orders");
await books.insertMany([{ _id: "dune", cents: 950, stock: 1 }, { _id: "emma", cents: 700, stock: 5 }]);
await db.createCollection("orders");

class CheckoutError extends Error {}

async function reserve({ key, customer, cart, now }) {
    try {
        return await db.client.withSession((session) => session.withTransaction(async () => {
            const existing = await orders.findOne({ _id: key }, { session });
            if (existing) return existing;                              // the same key again: the same order
            const order = { _id: key, customer, state: "reserved", lines: [], cents: 0, reservedUntil: new Date(now + 15 * 60_000) };
            for (const { bookId, qty } of cart) {
                const book = await books.findOneAndUpdate({ _id: bookId, stock: { $gte: qty } }, { $inc: { stock: -qty } }, { session });
                if (!book) throw new CheckoutError(`${bookId} is sold out`);
                order.lines.push({ bookId, qty, cents: book.cents });   // price from the database, not from the browser
                order.cents += book.cents * qty;
            }
            await orders.insertOne(order, { session });
            return order;
        }));
    } catch (error) {
        if (error.code === 11000) return orders.findOne({ _id: key });  // the other click was a little faster
        throw error;
    }
}

const now = Date.parse("2026-01-05T10:00:00Z");
const click = () => reserve({ key: "k1", customer: "ann", cart: [{ bookId: "dune", qty: 1 }, { bookId: "emma", qty: 2 }], now });
const clicks = await Promise.all([click(), click()]);                    // a real double click
clicks.push(await click());                                              // and a late retry
console.log(clicks.map((o) => `${o._id} ${o.state} ${o.cents}`), "| orders:", await orders.countDocuments());
// [ 'k1 reserved 2350', 'k1 reserved 2350', 'k1 reserved 2350' ] | orders: 1
console.log(await reserve({ key: "k2", customer: "bob", cart: [{ bookId: "emma", qty: 1 }, { bookId: "dune", qty: 1 }], now }).catch((e) => e.message));
// dune is sold out
console.log(await books.find().toArray());
// [
//   { _id: 'dune', cents: 950, stock: 0 },
//   { _id: 'emma', cents: 700, stock: 3 }
// ]
```

Bob's failed attempt gave Emma back, too: the stock is 3, as it should be.

#### Step 2: Pay, and Believe Only the Webhook

The browser goes to the payment page and comes back with "success". This is a *claim*: anyone can open this address. The payment service reports the truth directly to your server with a **webhook**. It is signed, may arrive late, and may arrive twice.

```javascript
import express from "express";
import { createHmac, timingSafeEqual } from "node:crypto";
import { call, freshDb } from "./lab.js";
const db = await freshDb();
const orders = db.collection("orders");
await db.createCollection("outbox");
await orders.insertOne({ _id: "k1", state: "reserved", cents: 2350 });
const SECRET = "whsec_demo";
const signature = (raw) => createHmac("sha256", SECRET).update(raw).digest("hex");

const app = express();
app.post("/webhooks/payment", express.raw({ type: "application/json" }), async (req, res) => {
    const given = Buffer.from(req.get("X-Signature") ?? "");
    const expected = Buffer.from(signature(req.body));                       // the raw bytes, not the parsed JSON
    if (given.length !== expected.length || !timingSafeEqual(given, expected)) return res.sendStatus(401);

    const { orderId, cents } = JSON.parse(req.body);
    await db.client.withSession((session) => session.withTransaction(async () => {
        const paid = await orders.updateOne({ _id: orderId, state: "reserved", cents }, { $set: { state: "paid" } }, { session });
        if (paid.modifiedCount) await db.collection("outbox").insertOne({ _id: `mail:${orderId}`, state: "new" }, { session });
    }));
    res.sendStatus(200);                                                     // also for repetitions, or it comes again
});

const event = { orderId: "k1", cents: 2350 };
const send = (sig) => call(app, "POST /webhooks/payment", event, { "X-Signature": sig });
console.log("forged:", (await send("abc")).status, (await orders.findOne()).state);
// forged: 401 reserved
console.log("real:  ", (await send(signature(JSON.stringify(event)))).status, (await orders.findOne()).state);
// real:   200 paid
console.log("again: ", (await send(signature(JSON.stringify(event)))).status, "| mails:", await db.collection("outbox").countDocuments());
// again:  200 | mails: 1
```

#### Step 3: Give Back What Was Not Paid

```javascript
import { freshDb } from "./lab.js";
const db = await freshDb();
const books = db.collection("books"), orders = db.collection("orders");
await books.insertOne({ _id: "dune", stock: 0 });
const t0 = Date.parse("2026-01-05T10:00:00Z");
await orders.insertMany([
    { _id: "k1", state: "reserved", reservedUntil: new Date(t0 + 1), lines: [{ bookId: "dune", qty: 1 }] },
    { _id: "k2", state: "paid", reservedUntil: new Date(t0 + 1), lines: [{ bookId: "dune", qty: 1 }] },
]);

async function cancelExpired(now) {                                          // a job, once per minute
    const expired = await orders.find({ state: "reserved", reservedUntil: { $lt: new Date(now) } }).toArray();
    for (const order of expired) {
        await db.client.withSession((session) => session.withTransaction(async () => {
            const changed = await orders.updateOne({ _id: order._id, state: "reserved" }, { $set: { state: "cancelled" } }, { session });
            if (!changed.modifiedCount) return;                              // paid in the meantime
            for (const line of order.lines) await books.updateOne({ _id: line.bookId }, { $inc: { stock: line.qty } }, { session });
        }));
    }
    return expired.length;
}
console.log("cancelled:", await cancelExpired(t0 + 60_000), "| second run:", await cancelExpired(t0 + 60_000));
// cancelled: 1 | second run: 0
console.log((await books.findOne()).stock, (await orders.find().toArray()).map((o) => `${o._id} ${o.state}`));
// 1 [ 'k1 cancelled', 'k2 paid' ]
```

> **Analogy** 🎬
>
> **Picture it — a cinema ticket at the counter**
>
> The seat is held for you while you look for your money. If you take too long, it is free again. The printed ticket appears only when the money is really in the till, not when you say "I have paid". And if you ask twice, you get the same seat, not two.

> **Interactive animation:** `mern-checkout`

#### What Holds If the Process Dies Here?

1. **During the reservation?** The transaction is undone. Nothing has happened.
2. **After the reservation, before the answer?** The client asks again with the same key and gets the same order.
3. **After the payment, before the webhook?** The payment service sends the webhook again, for hours if necessary.
4. **After the webhook, before the email?** The note is in the outbox, and the relay finds it after the restart.
5. **Never paid?** The job returns the books after 15 minutes.

> **Warning**
>
> Paid *after* the cancellation? This happens: the customer pays in minute 16. The update with `state: "reserved"` then matches nothing. Notice this case (`modifiedCount === 0` and state `cancelled`) and pay the money back automatically.

> **Key idea**
>
> A robust process consists of small, repeatable steps. Each one checks the state in its filter, changes it atomically, and leaves a note for the next.

### Questions

1. Webhook and cancellation arrive in the same second. Who wins?

```text
Webhook:  state reserved -> paid        Job:  state reserved -> cancelled + stock back
```

#### 1. The State in the Filter **Exactly one**

Both change the same document and both demand `state: "reserved"`. MongoDB executes changes to one document one after the other. The second one no longer finds the required state and does nothing.

```javascript
// Approach: start both at the same time, many times, and count the results.
import { freshDb } from "./lab.js";
const orders = (await freshDb()).collection("orders");
const change = async (id, to) => (await orders.updateOne({ _id: id, state: "reserved" }, { $set: { state: to } })).modifiedCount;

let both = 0, none = 0;
for (let i = 0; i < 50; i++) {
    await orders.insertOne({ _id: i, state: "reserved" });
    const [paid, cancelled] = await Promise.all([change(i, "paid"), change(i, "cancelled")]);
    if (paid && cancelled) both++;
    if (!paid && !cancelled) none++;
}
console.log({ both, none });  // { both: 0, none: 0 }
// Trade-off: the loser must react. If the payment loses, the money must go back.
```

> **Interactive animation:** `q-state-race`

2. Write down the allowed changes of state in one place

```text
reserved -> paid, cancelled      paid -> shipped, refunded      shipped, cancelled, refunded -> nothing
```

#### 1. A Table Instead of ifs **One function for all changes**

A table shows at one glance what is allowed. The function builds the filter from it: "change to `paid`, if the current state is one of those that may become `paid`".

```javascript
// Approach: derive the filter for the database from the table.
import { freshDb } from "./lab.js";
const orders = (await freshDb()).collection("orders");

const NEXT = { reserved: ["paid", "cancelled"], paid: ["shipped", "refunded"], shipped: [], cancelled: [], refunded: [] };
const mayBecome = (target) => Object.keys(NEXT).filter((from) => NEXT[from].includes(target));

async function transition(id, to) {
    const { modifiedCount } = await orders.updateOne(
        { _id: id, state: { $in: mayBecome(to) } },
        { $set: { state: to }, $push: { history: to } },
    );
    return `${to}: ${modifiedCount ? "ok" : "refused"}`;
}
await orders.insertOne({ _id: 1, state: "reserved", history: [] });
const log = [];
for (const to of ["shipped", "paid", "cancelled", "shipped", "paid"]) log.push(await transition(1, to));
console.log(log);
// [
//   'shipped: refused',
//   'paid: ok',
//   'cancelled: refused',
//   'shipped: ok',
//   'paid: refused'
// ]
console.log(await orders.findOne());  // { _id: 1, state: 'shipped', history: [ 'paid', 'shipped' ] }
// Trade-off: none. The history also answers every later question from support.
```

3. How does the customer see "paid" without reloading?

```text
The browser is back from the payment page. The webhook arrives 1 to 10 seconds later.
```

#### 1. Choose the Simplest Way That Is Good Enough **Polling with an end**

It takes a few seconds and concerns only one person: polling is enough. Ask every second, become slower, and stop when the state is final. For a page that stays open for hours ("where is my parcel?"), use SSE ([topic 42](#42-realtime)).

```javascript
// Approach: poll with growing pauses until the state is final.
const states = ["reserved", "reserved", "reserved", "paid"];
let asked = 0;
const fetchState = async () => states[Math.min(asked++, states.length - 1)];

async function waitForFinal({ maxTries = 10, sleep }) {
    let pause = 1;
    for (let i = 0; i < maxTries; i++) {
        const state = await fetchState();
        if (state !== "reserved") return state;
        await sleep(pause);
        pause = Math.min(pause * 1.5, 5);
    }
    return "still checking, we will send you an email";
}
let waited = 0;
console.log(await waitForFinal({ sleep: async (s) => { waited += s; } }), "| asked:", asked, "| waited:", waited, "s");
// paid | asked: 4 | waited: 4.75 s
// Trade-off: a delay of a second or two. In TanStack Query this is refetchInterval as a function.
```

<a id="unit-10"></a>

## Unit 10 — Problem-Solving Toolkit

A collection for daily work and interviews: how to approach problems, which picture to draw, what to watch out for, and everything important on a few pages.

---

<a id="53-playbook"></a>

## 53. How to Approach Different Kinds of MERN Problems

### Theory

Most tasks in a MERN app belong to one of eight kinds. If you recognise the kind, you know the first step. This topic gives you the signals and the way to go.

#### The Way That Always Works

1. **Restate it in one sentence.** Who does what, and what must be true afterwards?
2. **Write down the numbers.** How many users, documents, requests per second? How old may the data be?
3. **Draw the three boxes** (browser, server, database) and what travels between them.
4. **Build the simplest version** that is correct.
5. **Ask "what if?"** Twice at the same time? The process dies here? The input is evil? A thousand times as much data?
6. **Repair the first real weakness,** measure, and stop when it is good enough.

> **Interactive animation:** `mern-playbook`

#### 1. "Build a New Feature"

- **Signals:** "users should be able to ...", a new form, a new page.
- **Steps:** data shape → route with schema and status codes → tests → API client → page with four states ([topic 15](#15-crud-feature)).
- **When it gets stuck:** the feature is too big. Cut a thinner slice.

#### 2. "How Should I Store This?"

- **Signals:** new relationships, "a user has many ...".
- **Steps:** list the screens → four questions: read together? limited? changes alone? needed alone? → embed or reference ([topic 12](#12-embed-reference)).
- **When it gets stuck:** two screens want opposite things. Store for the more frequent one, and copy a small part for the other ([topic 27](#27-schema-patterns)).

#### 3. "It Is Slow"

- **Signals:** p95 rises, users complain, a time limit is exceeded.
- **Steps:** one route or all? → waiting or calculating? → `explain` or CPU profile → index, fewer trips, less data → only then a cache ([topic 26](#26-explain), [topic 43](#43-redis)).
- **When it gets stuck:** you are guessing. Go back to measuring.

#### 4. "Sometimes It Is Wrong"

- **Signals:** "only now and then", wrong counters, duplicate orders, not reproducible.
- **Steps:** look for read → `await` → write → move the rule into the filter → unique index → transaction ([topic 9](#9-documents-crud), [topic 28](#28-transactions)).
- **When it gets stuck:** write a test that sends 50 requests at the same time.

#### 5. "It Must Not Get Lost"

- **Signals:** money, email, several systems.
- **Steps:** at every step ask "what if it dies here?" → idempotency key → state machine → outbox and queue ([topic 35](#35-api-design), [topic 44](#44-jobs), [topic 52](#52-case-study)).
- **When it gets stuck:** you are looking for "exactly once". That does not exist. Take "at least once" plus repeatable steps.

#### 6. "Who May Do This?"

- **Signals:** `:id` in the path, roles, several companies.
- **Steps:** known? → allowed? → is it theirs? → owner into the query → test with a second user ([topic 37](#37-authorization)).

#### 7. "It Should Be Live"

- **Signals:** "immediately", "without reloading", chat, status.
- **Steps:** how old may it be? → polling → SSE → WebSocket ([topic 42](#42-realtime)).
- **When it gets stuck:** events get lost. Give them numbers and let the client catch up.

#### 8. "More Users Are Coming"

- **Signals:** growth, an announced campaign.
- **Steps:** load test → find the narrowest place → stateless servers → indexes → cache → queue → sharding last ([topic 50](#50-scaling)).

#### How Changed Conditions Change the Solution

```text
  The task                      + the condition               = the pivot

  count views                   100,000 per second            collect in Redis, write once per second
  list with pages               new entries all the time      offset -> cursor
  embedded comments             a famous post                 subset + own collection
  session in memory             second server                 MongoDB or Redis
  send mail in the route        mail server is slow           queue
  one transaction               another company's API          state machine + outbox
  JWT for 8 hours               "block this user now"         session, or 10 minutes + refresh
  search with regex             typing mistakes               search index
```

> **Key idea**
>
> Name the kind of problem aloud before you write code: "This is a race", "This is an N+1", "This is missing ownership". The name brings the solution with it.

> **Interview**
>
> Interviewers do not listen for the perfect answer. They listen for the order: questions, numbers, simple solution, weakness, improvement. Say each step aloud.

<a id="54-mental-models"></a>

## 54. Mental Models & Visualisation Guide

### Theory

Good developers do not remember more code. They have better pictures. For each kind of problem there is one picture to draw and one sentence that must always be true: the **invariant**. If you find the place where the sentence becomes false, you have found the bug.

> **Interactive animation:** `mern-which-picture`

#### Picture 1: Three Boxes and Arrows

Draw it for every feature. *Invariant: the server trusts nothing that comes from the left.*

```text
   Browser              Server               Database
  +--------+   JSON   +--------+   BSON    +--------+
  | state  | -------> | rules  | --------> | truth  |
  | (copy) | <------- |        | <-------- |        |
  +--------+          +--------+           +--------+
```

#### Picture 2: The Line of Functions

Draw it for middleware and errors. *Invariant: each function either answers or calls `next`, and never both.*

```text
  request -> json -> session -> guard -> handler -> answer
                                  |         |
                                 403      throw ---------> error handler
```

#### Picture 3: The Timeline with Two Columns

Draw it for races. One column per request, time runs downwards. *Invariant: between reading and writing, nobody else may write.*

```text
  Request A              Request B
  read stock: 1
                         read stock: 1        <- both have seen 1
  write 0
                         write 0              <- two sold, one was there

  Repair: one line instead of two:  update where stock > 0
```

#### Picture 4: One Lane and the Waiting Room

Draw it for Node's event loop. *Invariant: only one function is in the lane, and it is never interrupted.*

```text
  waiting: [timer] [db answer] [new request]
                     |
                     v
  lane:    ====[ your callback ]====>   the longer it is, the longer everyone waits
```

#### Picture 5: The Sorted List

Draw it for indexes. Write down ten entries, sorted, and put a finger on the first hit. *Invariant: the hits stand next to each other.* If they do not, the order of the fields is wrong.

```text
  { status, at }        open 09  <- start
                        open 07
                        open 03  <- stop
                        paid 08
                        paid 05
```

#### Picture 6: The Document as a Screen

Draw it for data models. Sketch the page, and draw a frame around everything that is loaded together. *Invariant: one screen, one main document, no list without an end.*

```text
  +---------------- book page ----------------+
  |  title, price, author name      <- inside  |
  |  average, number of reviews     <- computed|
  |  newest 3 reviews               <- subset  |
  +-------------------------------------------+
     all 8,000 reviews              <- own collection
```

#### Picture 7: The State Machine

Draw it for orders, payments, uploads, jobs. *Invariant: a thing is in exactly one state, and each change checks the old state.*

```text
  reserved --paid--> paid --sent--> shipped
      |
      +--15 min--> cancelled
```

#### Picture 8: The Copy with a Date

Draw it for every cache: browser, Redis, replica. *Invariant: you know how old the copy may be, and who throws it away.*

```text
  truth: 12 EUR   (MongoDB)
     |  copied at 10:00, valid until 10:01, deleted on every write
     v
  copy:  9 EUR    (Redis)    -> who forgot to delete it?
```

#### Picture 9: The Narrow Bridge

Draw it for load. Write the capacity under each part. *Invariant: the smallest number decides.*

```text
  browser --> server 2,000/s --> pool 400/s --> database 5,000/s
                                  ^^^^^^^^^
```

#### How a New Condition Changes the Picture

1. **One server becomes two:** everything inside the server box becomes private to each. Shared things need a box of their own (Redis).
2. **"Fast" becomes "must not get lost":** the arrow becomes a queue, and a box becomes a state machine.
3. **One user becomes many at the same time:** the picture gets a second column (timeline).
4. **Ten documents become ten million:** the list becomes a sorted index, and `skip` becomes a cursor.

> **Tip**
>
> Draw by hand and quickly. A bad sketch after thirty seconds is worth more than a good one after an hour.

<a id="55-tips"></a>

## 55. Tips, Heuristics & Common Pitfalls

### Theory

These rules come from things that go wrong again and again. They are short on purpose. The topic number leads you to the explanation.

#### Rules of Thumb with Numbers

1. **More than 10 documents read per result?** The index is wrong ([topic 26](#26-explain)).
2. **More than 3 queries per request?** Look for an N+1 ([topic 24](#24-lookup)).
3. **More than 20 ms of calculation?** Off the event loop ([topic 21](#21-workers)).
4. **An array that can grow beyond some hundred entries?** Into its own collection ([topic 27](#27-schema-patterns)).
5. **A request over 1 second?** Answer 202 and work in the background ([topic 44](#44-jobs)).
6. **An access token over 15 minutes?** Too long ([topic 36](#36-sessions-jwt)).
7. **A cache without a lifetime?** A leak that has not been noticed yet ([topic 43](#43-redis)).

> **Interactive animation:** `mern-rules`

#### Twenty Classic Mistakes and Their Repair

1. **`fetch` without `response.ok`** → an API client that throws ([topic 14](#14-calling-api)).
2. **No `await` before `save()`** → the ESLint rule `no-floating-promises` ([topic 4](#4-async)).
3. **`return` missing after `res.json()`** → write `return res...` ([topic 33](#33-express-internals)).
4. **Error handler with three parameters** → always four ([topic 33](#33-express-internals)).
5. **`$set: req.body`** → a schema with allowed fields ([topic 8](#8-validation-errors)).
6. **`findById(id)` without the owner** → owner into the filter ([topic 37](#37-authorization)).
7. **Read, calculate, write** → `$inc` with a condition ([topic 9](#9-documents-crud)).
8. **`unique: true` as if it were validation** → catch code 11000 ([topic 11](#11-mongoose)).
9. **`updateOne` and hooks** → one method as the only door ([topic 31](#31-mongoose-depth)).
10. **`skip` with large numbers** → cursor ([topic 35](#35-api-design)).
11. **`find()` without `limit`** → a limit in every list.
12. **Date as text** → store `Date`, send ISO, format in the browser.
13. **Money as a decimal number** → whole cents ([topic 9](#9-documents-crud)).
14. **Token in `localStorage`** → `HttpOnly` cookie ([topic 16](#16-login)).
15. **CORS with `origin: true` and `credentials`** → an exact list ([topic 14](#14-calling-api)).
16. **Secret in `VITE_...`** → only on the server ([topic 2](#2-setup)).
17. **State in the memory of the server** → MongoDB or Redis ([topic 21](#21-workers)).
18. **Mail inside a transaction** → outbox ([topic 44](#44-jobs)).
19. **`setInterval` for jobs with several servers** → a scheduler in the queue ([topic 44](#44-jobs)).
20. **Mocked database in tests** → a real one ([topic 46](#46-testing)).

#### Debugging Shortcuts

1. **"Cannot read properties of undefined (reading 'map')"** → the first drawing has no data yet. Handle the loading state.
2. **`req.body` is `undefined`** → `express.json()` missing or too late, or the header `Content-Type` is missing.
3. **Request hangs** → a path without `res` or `next`.
4. **`E11000 duplicate key`** → a unique index has done its job. Answer 409.
5. **`CastError`** → a text that is not an ObjectId. Answer 404.
6. **`MongoServerSelectionError`** → wrong address, the database is down, or your IP is not on the list of Atlas.
7. **"Transaction numbers are only allowed on a replica set"** → start MongoDB with `--replSet` ([topic 2](#2-setup)).
8. **"Blocked by CORS policy"** → first look at the status. Often it is a 500 without CORS headers.
9. **Old data after saving** → invalidate the cache of TanStack Query, or somebody reads from a secondary.
10. **Works locally, not online** → compare settings, Node version, upper and lower case.

#### Edge Cases for Every Feature

1. Empty list, one element, very many elements.
2. Empty text, only spaces, emoji, 10,000 characters.
3. Zero, negative, decimal, very large numbers.
4. Twice at the same time, twice one after the other.
5. Not logged in, logged in as somebody else, session expired in the middle.
6. The deleted thing: open in a second tab, linked from another document.
7. Slow network, broken connection, "back" button.
8. Time zones, end of month, change to summer time.

> **Warning**
>
> The most expensive sentence in web development: "This cannot happen, the form does not allow it."

> **Tip**
>
> Keep your own list. After each bug that cost you more than an hour, write down one line: symptom, cause, what would have found it earlier.

<a id="56-cheat-sheet"></a>

## 56. Cheat Sheet, Templates & Where to Go Next

### Theory

Everything for daily use on a few pages. Good for the last two minutes before an interview, too.

#### HTTP in Ten Lines

1. `GET` read · `POST` create · `PUT` replace or set · `PATCH` change · `DELETE` remove.
2. `200` ok · `201` created · `202` accepted, still working · `204` nothing to send.
3. `301`/`308` moved · `304` not changed.
4. `400` bad input · `401` who are you? · `403` not allowed · `404` not there · `409` conflict · `413` too large · `429` too often.
5. `500` our bug · `502`/`504` a server behind us · `503` busy, come back later.

#### MongoDB: Find and Change

```javascript
find({ price: { $gte: 5, $lt: 10 }, tags: "sf" }).sort({ price: 1, _id: 1 }).limit(20).project({ title: 1 })
find({ $or: [{ a: 1 }, { b: 2 }] })                      // or
find({ lines: { $elemMatch: { book: "dune", qty: { $gt: 1 } } } })   // same element

updateOne({ _id, stock: { $gt: 0 } }, { $inc: { stock: -1 } })       // rule in the filter
updateOne({ _id }, { $push: { latest: { $each: [x], $position: 0, $slice: 3 } } })
updateOne({ _id: day }, { $inc: { n: 1 } }, { upsert: true })
findOneAndUpdate(filter, change, { returnDocument: "after" })

aggregate([{ $match }, { $group: { _id: "$key", n: { $sum: 1 } } }, { $sort: { n: -1 } }, { $limit: 10 }])
createIndex({ equality: 1, sort: -1, range: 1 })          // ESR
```

#### Template: Express App

```javascript
const app = express();
app.set("trust proxy", 1);
app.get("/health", (req, res) => res.json({ ok: true }));
app.use(helmet(), requestLogger, express.json({ limit: "100kb" }), cookieParser(), loadSession);
app.use("/api/auth", rateLimit({ windowMs: 60_000, limit: 10 }), authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/orders", requireLogin, orderRoutes);
app.use("/api", (req, res) => res.status(404).json({ error: "No such address" }));
app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    const expected = err.status >= 400 && err.status < 500;
    if (!expected) req.log.error({ err }, "unexpected");
    res.status(expected ? err.status : 500).json({ error: expected ? err.message : "Something went wrong" });
});
```

#### Template: Route with Everything

```javascript
import express from "express";
import { z } from "zod";
import { call, freshDb } from "./lab.js";
const reviews = (await freshDb()).collection("reviews");
await reviews.insertOne({ _id: "r1", author: "ann", stars: 3 });

const Change = z.strictObject({ stars: z.number().int().min(1).max(5) });

const app = express();
app.use(express.json());
app.patch("/reviews/:id", async (req, res) => {
    const user = req.get("X-Demo-User");                                       // 1. who?   (session in real life)
    if (!user) return res.status(401).json({ error: "Please log in" });
    const input = Change.safeParse(req.body);                                  // 2. what?
    if (!input.success) return res.status(400).json({ error: "Invalid input" });
    const review = await reviews.findOneAndUpdate(                             // 3. theirs? and do it
        { _id: req.params.id, author: user }, { $set: input.data }, { returnDocument: "after" });
    review ? res.json(review) : res.status(404).json({ error: "Not found" });  // 4. answer
});

const as = (name) => ({ "X-Demo-User": name });
console.log(await call(app, "PATCH /reviews/r1", { stars: 5 }, as("ann")));
// { status: 200, body: { _id: 'r1', author: 'ann', stars: 5 } }
console.log((await call(app, "PATCH /reviews/r1", { stars: 1 }, as("bob"))).status,
    (await call(app, "PATCH /reviews/r1", { stars: 9 }, as("ann"))).status,
    (await call(app, "PATCH /reviews/r1", { stars: 5 })).status);
// 404 400 401
```

#### Template: Transaction, Retry, Pagination

```javascript
// Transaction: pass the session everywhere, no side effects inside
await client.withSession((session) => session.withTransaction(async () => {
    await a.updateOne(filter, change, { session });
    await b.insertOne(doc, { session });
}));

// Retry with exponential backoff and jitter
async function retry(fn, { tries = 4, base = 200 } = {}) {
    for (let i = 0; ; i++) {
        try { return await fn(); }
        catch (error) {
            if (i === tries - 1 || !error.retryable) throw error;
            await new Promise((r) => setTimeout(r, base * 2 ** i * (0.5 + Math.random() / 2)));
        }
    }
}

// Cursor pagination, newest first
const filter = after ? { _id: { $lt: after } } : {};
const rows = await books.find(filter).sort({ _id: -1 }).limit(limit + 1).toArray();
const page = { items: rows.slice(0, limit), next: rows.length > limit ? rows[limit - 1]._id : null };
```

#### Template: React with TanStack Query

```jsx
const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["books", { page }],
    queryFn: ({ signal }) => api(`/books?page=${page}`, { signal }),
    staleTime: 60_000,
});
const add = useMutation({
    mutationFn: (book) => api("/books", { method: "POST", body: book }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["books"] }),
});
```

#### When You See X, Use Y

1. **"Per month", "top 10"** → `$group`, `$sort`, `$limit`. Watch out: `$unwind` copies.
2. **"Top 3 per category"** → `$setWindowFields`.
3. **Only one may win** → unique `_id` or a condition in the filter.
4. **Several documents, all or nothing** → transaction. Watch out: pass the session.
5. **Several systems, all or nothing** → state machine and outbox.
6. **The same request twice** → idempotency key.
7. **The same answer for many** → CDN, then Redis. Watch out: user in the key.
8. **A large file** → presigned URL, or a stream.
9. **Heavy calculation** → worker or job.
10. **Only the server speaks** → SSE.

#### Numbers Worth Knowing

1. **Memory access in the process:** under 0.001 ms. **Redis in the same network:** about 0.5 ms.
2. **MongoDB by `_id`:** about 1 ms. **Collection scan over a million documents:** about a second.
3. **Trip inside a region:** 1 ms. **Europe to the USA and back:** about 100 ms.
4. **scrypt or Argon2id for a password:** 100 to 500 ms, on purpose.
5. **MongoDB document:** at most 16 MB. **Pool of the driver:** 100 connections. **Transaction:** 60 seconds.
6. **Node:** 4 threads in the pool, one thread for your JavaScript.
7. **One day has 86,400 seconds.** So a million requests per day are only about 12 per second.

These are orders of magnitude for estimates. Measure your own system before you decide anything important.

#### Checklist Before a Release

1. Every route: login, ownership, schema, limit.
2. Every frequent query: seen in `explain`.
3. No secrets in Git, in the image or in `VITE_`.
4. `helmet`, rate limits, `trust proxy` with the right number.
5. Cookies: `HttpOnly`, `Secure`, `SameSite`.
6. Graceful shutdown, `/health` and `/ready`.
7. Logs with request ID, alarm on the error rate.
8. A backup that you have *restored* once as a test.
9. A way back to the last version.

#### Easily Confused Terms

1. **Authentication and authorisation:** who are you, and may you do this?
2. **401 and 403:** please log in, and logging in does not help.
3. **PUT and PATCH:** the whole thing, and some fields.
4. **Safe and idempotent:** changes nothing, and twice is like once.
5. **Schema and model:** the description, and the tool that uses it.
6. **populate and $lookup:** a second query, and a join in the database.
7. **Replication and sharding:** the same data several times, and different data in several places.
8. **Session and JWT:** the server remembers, and the token remembers.
9. **XSS and CSRF:** foreign code on your page, and a foreign page with your cookie.
10. **Concurrency and parallelism:** several things in progress, and several things at the same instant.
11. **`nextTick` and `setImmediate`:** right after this function, and in the next phase. The names are the wrong way round.
12. **Horizontal and vertical:** more machines, and larger machines.

> **Interactive animation:** `mern-final-map`

#### Where to Go Next

1. [All MERN Stack courses](mern-stack-courses.html): the catalog of this topic.
2. [React Stack](../react-stack/react-stack-course.html): React, state, Next.js and testing components in depth.
3. [Databases](../databases/databases-courses.html): what happens inside storage engines, and SQL as a comparison.
4. [High Level Design](../hld/hld-courses.html): the same ideas at the scale of millions of users.
5. [Express](https://expressjs.com/en/guide/routing.html) and [Node.js](https://nodejs.org/en/learn): short official guides.
6. [MongoDB Manual](https://www.mongodb.com/docs/manual/data-modeling/): above all, the chapters on data modelling and indexes.
7. [Mongoose](https://mongoosejs.com/docs/guide.html): the guide, and the migration notes for each major version.
8. [OWASP Cheat Sheets](https://cheatsheetseries.owasp.org/): security in small portions.

> **Tip**
>
> Build the bookshop yourself, without looking. Then break it: send every request twice, stop the database in the middle of an order, change an ID in the address. What survives, you have understood.

> **Key idea**
>
> Three programs, few rules: the server trusts nobody, the database decides races, copies have an expiry date, and every step may happen twice.
