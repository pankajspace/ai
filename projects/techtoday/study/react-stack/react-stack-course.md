<!--
Source: react-stack-course.html
Title: React Stack Course | TechToday
Description: A complete React course: Basic covers Vite, JSX, components, state, forms, refs, effects, custom hooks, context, React Router and TanStack Query; Advanced covers Fiber and reconciliation, the React Compiler, concurrent rendering, Suspense, Actions, Zustand, Redux Toolkit and RTK Query, production forms, TypeScript, accessibility, Vitest and Playwright, Server Components, the Next.js App Router and Cache Components, performance, security, architecture and a task board case study, plus playbooks and a cheat sheet, with interactive animations and runnable JavaScript code.
Theme-color: #0b0d10
Stylesheets: react-stack-study.css, ../../site-header.css
Scripts: react-stack-viz.js, react-stack-study.js
Back-href: react-stack-courses.html
Back-label: React Stack Courses
Footer: React Stack Course
-->

Navigation: [TechToday](../../index.html) · [← React Stack Courses](react-stack-courses.html)

<a id="react-stack-course"></a>

# React Stack

React builds a screen from data: you describe what the page should look like, and React changes it when the data changes. The *stack* is everything around it: routing, server data, stores, forms, styling, tests and Next.js. Start with **Basic** (16 topics) to build and ship a normal React app, then continue to **Advanced** (40 topics) for how React works inside, state and data at scale with Zustand and Redux, quality, server rendering, production and a problem-solving toolkit. The examples use React 19.3, Next.js 16, React Router 8 and TanStack Query 5. Expand any topic, solution or animation to explore it step by step.

<a id="table-of-contents"></a>

## Table of Contents

**Basic**

1. [What React Is & What the "Stack" Adds](#1-what-react-is)
2. [Project Setup with Vite](#2-setup-vite)
3. [JSX & Rendering](#3-jsx)
4. [Components, Props & Composition](#4-components-props)
5. [Lists, Keys & Conditional UI](#5-lists-keys)
6. [Events & State with useState](#6-events-state)
7. [State as a Snapshot: Batching & Immutable Updates](#7-state-snapshot)
8. [Structuring & Lifting State](#8-lifting-state)
9. [Forms: Controlled & Uncontrolled Inputs](#9-forms)
10. [Refs & the DOM](#10-refs)
11. [Effects: Synchronising with the Outside World](#11-effects)
12. [Custom Hooks](#12-custom-hooks)
13. [Context & useReducer](#13-context-reducer)
14. [Routing with React Router](#14-routing)
15. [Server Data with TanStack Query](#15-server-data)
16. [Basic Recap](#16-basic-recap)

**Advanced**

17. [Elements, Fiber & Reconciliation](#17-reconciliation)
18. [Render & Commit: Phases, Lanes & Scheduling](#18-render-commit)
19. [How Hooks Work: Build a Mini React](#19-mini-react)
20. [State Identity: Preserving & Resetting](#20-state-identity)
21. [Effects in Depth: Timing, Races & useEffectEvent](#21-effects-depth)
22. [Memoisation & the React Compiler](#22-memo-compiler)
23. [Concurrent React: Transitions & Deferred Values](#23-concurrent)
24. [Suspense, use() & Error Boundaries](#24-suspense)
25. [Actions: useActionState, useFormStatus & useOptimistic](#25-actions)
26. [Activity, View Transitions, Portals & Fragment Refs](#26-activity-transitions)
27. [Choosing Where State Lives](#27-state-location)
28. [External Stores: useSyncExternalStore & Zustand](#28-external-stores)
29. [Redux Fundamentals](#29-redux-fundamentals)
30. [Redux Toolkit in Practice](#30-redux-toolkit)
31. [Redux Async & RTK Query](#31-redux-async)
32. [TanStack Query in Depth](#32-query-depth)
33. [Router Data APIs & URL State](#33-router-data)
34. [Production Forms: React Hook Form & Zod](#34-production-forms)
35. [Real-Time Data, Pagination & Infinite Lists](#35-realtime-lists)
36. [TypeScript with React](#36-typescript)
37. [Component Patterns: Compound, Headless & Slots](#37-component-patterns)
38. [Styling: CSS Modules, Tailwind & Design Systems](#38-styling)
39. [Accessibility](#39-accessibility)
40. [Testing Components: Vitest, Testing Library & MSW](#40-testing)
41. [End-to-End Testing with Playwright](#41-playwright)
42. [Debugging & Common React Errors](#42-debugging)
43. [CSR, SSR, SSG & Streaming](#43-rendering-strategies)
44. [Hydration & Hydration Mismatches](#44-hydration)
45. [Server & Client Components](#45-server-components)
46. [Next.js App Router](#46-next-app-router)
47. [Server Functions & Mutations](#47-server-functions)
48. [Next.js Caching & Cache Components](#48-next-caching)
49. [Performance: Profiling, Code Splitting & Virtualisation](#49-performance)
50. [Security: XSS, Authentication & Server Function Risks](#50-security)
51. [Project Architecture, Build Tooling & Deployment](#51-architecture)
52. [Case Study: A Collaborative Task Board](#52-case-study)
53. [How to Approach Different Kinds of React Problems](#53-approach)
54. [Mental Models & Visualisation Guide](#54-mental-models)
55. [Tips, Heuristics & Common Pitfalls](#55-tips)
56. [Cheat Sheet, Templates & Where to Go Next](#56-cheat-sheet)

---

<a id="basic"></a>

## Basic

The everyday toolkit: describe a screen with components, keep it alive with state, talk to servers and move between pages. After Basic you can build and ship a normal React app.

<a id="unit-1"></a>

## Unit 1 — Thinking in React

What React does for you, how a project is set up, and how a screen is described with components. Every later topic is built from these pieces.

---

<a id="1-what-react-is"></a>

## 1. What React Is & What the "Stack" Adds

### Theory

- **Core Idea** `UI = f(state)` <!-- great -->
- **You Write** `What the screen looks like` <!-- good -->
- **React Does** `The DOM updates` <!-- great -->
- **Not Included** `Routing, data, build` <!-- ok -->

**React** is a JavaScript library for building user interfaces. You describe what the screen should look like for the current data, and React changes the page to match. When the data changes, you do not touch the page yourself. You change the data and React works out the rest.

1. **Declarative, not step by step.** You write "when the cart is empty, show this", not "find the list, remove the items, then add a message".
2. **Components are the building blocks.** A component is a JavaScript function that returns a piece of screen. Big screens are small components put together.
3. **State drives everything.** State is the data that can change while the user looks at the page. The screen is always calculated from it.
4. **Data flows down.** A parent hands data to its children. Children ask for changes by calling functions that the parent gave them.
5. **React only does the UI.** Routing, server data, forms, styling and builds come from other tools. Together they are called the *React stack*.

#### The Stack Used in This Course

1. **React 19** renders components, and **React DOM** connects them to the browser.
2. **Vite** starts the project, refreshes the page while you type and builds the files for production.
3. **React Router** maps URLs to components.
4. **TanStack Query** loads and caches server data.
5. **Zustand** or **Redux Toolkit** hold shared client state when plain React is not enough.
6. **React Hook Form** and **Zod** handle and check big forms.
7. **Tailwind** or **CSS Modules** style the page, and **Vitest**, **Testing Library** and **Playwright** test it.
8. **Next.js** runs React on the server as well as in the browser.

You do not need all of them. Topics 1 to 13 use React alone, and each tool is added when a real problem asks for it.

```text
Example 1: The same change, two ways of thinking

  By hand (imperative)                 With React (declarative)
  1. find #count                       setCount(count + 1)
  2. read the text, add 1
  3. write the text back               The screen says:
  4. if > 9, find .badge, make red       <b className={count > 9 ? "red" : ""}>
  5. if the cart is empty, hide it         {count}
     ... and never forget a step         </b>
```

> **Analogy** 🎬
>
> **Picture it — a spreadsheet**
>
> In a spreadsheet you never recalculate the total yourself. You change a cell, and every formula that uses it updates. State is the cell, and components are the formulas. If a total looks wrong, you check the cell or the formula. You never repaint the total by hand.

> **Interactive animation:** `rs-ui-of-state`

#### When to Use It & How to Approach Problems with It

1. **The screen changes often and in many places?** React pays off quickly: dashboards, editors, shops, chat.
2. **The page is mostly text that never changes?** Plain HTML is faster and simpler. A framework that prints HTML with small interactive parts also fits.
3. **Facing a new screen?** Ask two questions: "What data can change?" and "What does the screen look like for each value?". The first answer is your state, and the second is your component.

```jsx
import { render, html } from "./lab";

// The screen is a function of its data: same input, same output.
function CartBadge({ count }) {
    return <b className={count > 9 ? "red" : "plain"}>{count} items</b>;
}

const { rerender } = render(<CartBadge count={3} />);
console.log(html());  // <b class="plain">3 items</b>

rerender(<CartBadge count={12} />);
console.log(html());  // <b class="red">12 items</b>
```

The import from `./lab` is a small helper that runs React in the terminal. [topic 2](#2-setup-vite) shows it, so you can run every example of this course.

- **Strength — Fewer forgotten updates.** The whole screen follows from the state, so two parts cannot disagree.
- **Strength — Reuse.** A button, a card or a whole form can be used anywhere, with different data.
- **Strength — A huge ecosystem.** Most problems already have a well-tested library.
- **Weakness — You must choose the rest.** React does not tell you how to route, fetch or style.
- **Weakness — Extra JavaScript.** The browser must download and run React before the page is interactive.

> **Key idea**
>
> Do not ask "how do I change the page?". Ask "which state is this page a picture of?", then change the state.

> **Interview**
>
> "Is React a framework?" It is a library for the UI. Frameworks such as Next.js add routing, server rendering, data loading and builds around it.

### Questions

1. Turn a list of page updates into state

```text
A colleague wrote this plan for a "Like" button:
  on click: if it is grey, make it red and add 1 to the number
            if it is red, make it grey and subtract 1
Find the smallest state and describe the screen from it.
```

#### 1. Store Everything You See **3 values, can disagree**

The first idea is to store what is visible: the colour, the number and the label. It works until one update forgets one of them. Then the button is red and still says "Like".

```javascript
// Approach: one variable per visible thing.
const screen = { colour: "grey", likes: 10, label: "Like" };

function click(s) {
    // The author forgot to change the label.
    return s.colour === "grey"
        ? { ...s, colour: "red", likes: s.likes + 1 }
        : { ...s, colour: "grey", likes: s.likes - 1 };
}

console.log(click(screen));  // { colour: 'red', likes: 11, label: 'Like' }
// Trade-off: every new visible detail must be updated in every handler.
```

#### 2. Store One Fact, Derive the Rest **1 value, cannot disagree**

Ask what really changed. Only one fact did: "I like this" is now true. Colour, number and label can all be calculated from it. The rule to remember: *if you can calculate it, do not store it*.

```javascript
// Approach: keep the smallest fact and compute the picture.
const likesFromOthers = 10;

function view(liked) {
    return {
        colour: liked ? "red" : "grey",
        likes: likesFromOthers + (liked ? 1 : 0),
        label: liked ? "Unlike" : "Like",
    };
}

console.log(view(false));  // { colour: 'grey', likes: 10, label: 'Like' }
console.log(view(true));  // { colour: 'red', likes: 11, label: 'Unlike' }
// Trade-off: a little work on every render, but the parts always agree.
```

> **Interactive animation:** `q-like-state`

2. Your team wants React for three projects. Where does it fit?

```text
A) A documentation site: 200 pages of text, updated weekly
B) A warehouse screen: live stock, filters, 40 users, behind a login
C) A shop: must be found by Google, has a cart and a search box
```

#### 1. Look at Two Things: Interaction and First Load **A decision in 2 questions**

Ask how much the user *does* on the page, and how much a fast and searchable first view matters. Much interaction asks for React. An important first view asks for HTML from the server. The two answers together choose the setup.

```javascript
// Approach: two questions, four corners.
function setup({ interactive, publicFirstView }) {
    if (!interactive) return "static HTML (React optional)";
    return publicFirstView ? "React with server rendering (Next.js)" : "React in the browser (Vite)";
}

console.log("A:", setup({ interactive: false, publicFirstView: true }));  // A: static HTML (React optional)
console.log("B:", setup({ interactive: true, publicFirstView: false }));  // B: React in the browser (Vite)
console.log("C:", setup({ interactive: true, publicFirstView: true }));
// C: React with server rendering (Next.js)
// Trade-off: server rendering helps the first view, but now you also run a server.
```

- **Tip:** the choice is not for ever. Components written for a Vite app mostly work in Next.js too.

<a id="2-setup-vite"></a>

## 2. Project Setup with Vite

### Theory

- **Create** `npm create vite@latest` <!-- great -->
- **Start** `npm run dev` <!-- good -->
- **Ship** `npm run build` <!-- good -->
- **Entry Point** `index.html -> main.jsx` <!-- ok -->

**Vite** is a tool that does two jobs. While you develop, it serves your files and updates the browser almost at once when you save. For production, it packs everything into a few small files. Browsers do not understand JSX, so some tool has to translate it, and Vite does that too.

1. **`index.html` is the real start.** It contains an empty `<div id="root">` and loads `src/main.jsx`.
2. **`main.jsx` starts React.** `createRoot` takes the empty div, and `render` puts your first component into it.
3. **`App.jsx` is your first component.** Everything else hangs below it.
4. **Hot updates keep your state.** When you save a component, Vite swaps only that component. The text in your form stays.
5. **`npm run build` writes `dist/`.** These are plain files that any web server can deliver.

```bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev        # start the development server
npm run build      # write the production files to dist/
npm run preview    # try the production build on your computer
```

#### What the Files Do

```text
Example 1: From an empty page to your first component

  index.html      <div id="root"></div>
                  <script type="module" src="/src/main.jsx"></script>
      |
  src/main.jsx    createRoot(document.getElementById("root")).render(<App />)
      |
  src/App.jsx     function App() { return <h1>Hello</h1>; }
      |
  Browser         <div id="root"><h1>Hello</h1></div>
```

```jsx
// src/main.jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <App />
    </StrictMode>
);
```

`StrictMode` is a helper for development. It runs some of your code twice to make hidden mistakes visible. It does nothing in production. You will see why this is useful in [topic 21](#21-effects-depth).

#### Running the Examples of This Course

Every example prints its result, so you can run it without a browser. Create a folder, add these files and run `npm run demo demo.jsx`. The library [Testing Library](https://testing-library.com/) finds and clicks things like a user would.

```bash
npm init -y && npm pkg set type=module
npm pkg set scripts.demo="tsx --import ./lab.js"
npm install react react-dom
npm install -D tsx jsdom global-jsdom @testing-library/react @testing-library/dom @testing-library/user-event
echo '{ "compilerOptions": { "jsx": "react-jsx", "allowJs": true } }' > tsconfig.json
```

```javascript
// lab.js - a tiny browser for the terminal
import "global-jsdom/register";
globalThis.FormData = globalThis.$jsdom.window.FormData; // use the browser version, not Node's
import userEvent from "@testing-library/user-event";

export { render, renderHook, screen, act, waitFor, fireEvent, within, cleanup } from "@testing-library/react";
export const user = userEvent.setup();
export const html = () => document.body.querySelector(":scope > div").innerHTML;
export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
```

> **Analogy** 🎬
>
> **Picture it — a kitchen and a delivery box**
>
> During development Vite is an open kitchen: each dish comes to you as soon as it is ready. `npm run build` is the delivery box: everything is packed tightly, once, for the journey to the customer.

> **Interactive animation:** `rs-vite-flow`

#### When to Use It & How to Approach Problems with It

1. **An app behind a login, a tool, a prototype?** Start with Vite.
2. **A public site that needs a fast first view or good search results?** Start with a framework such as Next.js ([topic 46](#46-next-app-router)).
3. **"It works in dev but not after the build"?** Run `npm run preview` before you deploy. It shows most of these problems on your own computer.
4. **Do not use Create React App.** It is deprecated, and old tutorials still mention it.

- **Strength — Fast feedback.** The server starts in about a second, because files are translated only when the browser asks for them.
- **Strength — Little configuration.** React support is one plugin.
- **Weakness — Browser only.** Out of the box the server sends an empty page, so the first view waits for JavaScript.
- **Weakness — You assemble the rest.** Router, data and tests are your choice.

> **Warning**
>
> Variables that start with `VITE_` in a `.env` file end up in the files that everybody can download. Never put a password or a secret key there.

> **Tip**
>
> Install the "React Developer Tools" browser extension on the first day. It shows your components with their props and state, which the normal inspector cannot do.

### Questions

1. The page is white and shows nothing. Where do you look first?

```text
npm run dev prints no error. The browser tab is empty.
Possible causes: wrong root id, error in a component, wrong script path,
a component that returns nothing.
```

#### 1. Follow the Chain from HTML to Component **4 checks**

The page is built in a chain: HTML, script, root, component. Check the links in that order and stop at the first broken one. The browser console (F12) usually names it.

```jsx
// Approach: provoke two broken links and read what React says.
import { createRoot } from "react-dom/client";
import { act } from "./lab";

try {
    // Link 3 is broken: index.html says id="root", the code asks for "app".
    createRoot(document.getElementById("app"));
} catch (error) {
    console.log(error);  // Error: Target container is not a DOM element.
}

// Link 4 is broken: the braces swallow the JSX because "return" is missing.
const App = () => {
    <h1>Hello</h1>;
};
document.body.innerHTML = '<div id="root"></div>';
await act(async () => createRoot(document.getElementById("root")).render(<App />));
console.log(document.body.innerHTML);  // <div id="root"></div>
// Trade-off: the first mistake is loud, the second one is silent. An empty root means "look at return".
```

- **Tip:** if the console says that `main.jsx` was not found, the `src` in `index.html` is wrong.

> **Interactive animation:** `q-white-page`

2. Which of these values may go into a `VITE_` variable?

```text
VITE_API_URL=https://api.shop.example
VITE_STRIPE_SECRET_KEY=sk_live_...
VITE_FEATURE_NEW_CART=true
DATABASE_URL=postgres://...
```

#### 1. Assume Everybody Can Read It **Public or not public**

Picture the build as printing: the values are printed into the JavaScript file. Any visitor can open that file. So ask only one question: "Could this stand on a poster?"

```javascript
// Approach: what the build does to import.meta.env, in three lines.
const env = { VITE_API_URL: "https://api.shop.example", VITE_STRIPE_SECRET_KEY: "sk_live_123", DATABASE_URL: "postgres://db" };
const source = 'fetch(import.meta.env.VITE_API_URL); pay(import.meta.env.VITE_STRIPE_SECRET_KEY); db(import.meta.env.DATABASE_URL)';

const bundle = source.replace(/import\.meta\.env\.(\w+)/g, (_, name) =>
    name.startsWith("VITE_") ? JSON.stringify(env[name]) : "undefined"
);
console.log(bundle);  // fetch("https://api.shop.example"); pay("sk_live_123"); db(undefined)
// Verdict: URL and feature flag are fine. The secret key is now public and must be replaced.
```

- **Fix:** keep the secret on a server and let the browser call that server.

<a id="3-jsx"></a>

## 3. JSX & Rendering

### Theory

- **JSX Is** `A function call` <!-- great -->
- **Curly Braces** `Any expression` <!-- good -->
- **Must Return** `One parent` <!-- ok -->
- **Escaped by Default** `Text is safe` <!-- great -->

**JSX** is a way to write markup inside JavaScript. It looks like HTML, but a tool turns every tag into a normal function call. The result is a small object that describes what you want to see. React reads these objects and updates the page.

1. **`{ }` opens a door to JavaScript.** Any *expression* fits: a variable, a calculation, a function call, a ternary. Statements such as `if` or `for` do not fit.
2. **One parent element.** A component returns one thing. If you need two neighbours, wrap them in a *fragment*: `<>...</>`. It adds no element to the page.
3. **Close every tag.** `<img />`, `<br />` and `<input />` need the slash.
4. **Attributes use JavaScript names.** `className` instead of `class`, `htmlFor` instead of `for`, `onClick` instead of `onclick`.
5. **`style` takes an object.** `style={{ marginTop: 8 }}`. The outer braces open JavaScript, and the inner ones are the object.
6. **Capital letters matter.** `<card>` is an HTML tag, `<Card>` is your component.

#### What JSX Becomes

```text
Example 1: From markup to object

  <button className="buy" disabled={false}>Buy</button>
        |  the build tool translates it
  jsx("button", { className: "buy", disabled: false, children: "Buy" })
        |  running it returns
  { type: "button", props: { className: "buy", disabled: false, children: "Buy" } }
        |  React DOM creates
  <button class="buy">Buy</button>
```

#### What Shows Up on the Page

- Strings and numbers are shown, and `0` is shown too.
- `true`, `false`, `null` and `undefined` show nothing.
- Arrays are shown item by item.
- A plain object is an error, because React does not know how to show it.

> **Analogy** 🎬
>
> **Picture it — an order form**
>
> JSX is not the meal, it is the order form. "One button, blue, with the text Buy." The kitchen (React DOM) reads the form and cooks. You can write a hundred forms per second, because paper is cheap. Cooking is what costs time.

> **Interactive animation:** `rs-jsx-pipeline`

#### When to Use It & How to Approach Problems with It

1. **Need a condition?** Use a ternary for "this or that" and `&&` for "this or nothing".
2. **Need more logic?** Calculate it *above* the `return` and put the finished variable into the JSX.
3. **Copied HTML does not work?** Look for `class`, `for`, unclosed tags and `style="..."`.

```jsx
import { render, html } from "./lab";

function Profile({ user }) {
    const initials = user.name.split(" ").map((w) => w[0]).join(""); // logic above, markup below
    return (
        <>
            <h2 className="name">{user.name.toUpperCase()}</h2>
            <span style={{ marginTop: 8 }}>{initials}</span>
            {user.admin ? <b>Admin</b> : null}
        </>
    );
}

console.log(<b id="x">hi</b>.type, <b id="x">hi</b>.props);  // b { id: 'x', children: 'hi' }

render(<Profile user={{ name: "Ada Lovelace", admin: true }} />);
console.log(html());
// <h2 class="name">ADA LOVELACE</h2><span style="margin-top: 8px;">AL</span><b>Admin</b>
```

- **Strength — Markup and logic together.** What belongs to one piece of screen is in one file.
- **Strength — It is just JavaScript.** You use `map`, functions and variables, and learn no template language.
- **Weakness — Small differences to HTML.** `className` and `htmlFor` surprise everybody once.
- **Weakness — Needs a build step.** The browser cannot read JSX directly.

> **Key idea**
>
> JSX creates a *description*. Nothing on the page changes until React has compared it with the previous description.

> **Tip**
>
> React escapes text in `{ }`. A user who calls themselves `<script>` only sees that text. The one exception is `dangerouslySetInnerHTML`, and its name is a warning ([topic 50](#50-security)).

### Questions

1. Why does an empty cart show a "0"?

```text
{cart.length && <p>You have items in your cart</p>}
The cart is empty. The page shows a lonely 0.
```

#### 1. Explain the Value of `&&` **It returns the left side**

`a && b` does not return true or false. It returns `a` when `a` is falsy, and `b` otherwise. Here `a` is the number `0`, and React shows numbers.

```jsx
// Approach: look at the value first, then at the page.
import { render, html } from "./lab";

const cart = [];
console.log(cart.length && "message");  // 0

render(<div>{cart.length && <p>You have items</p>}</div>);
console.log(html());  // <div>0</div>
// Trade-off: && is fine with real booleans, but dangerous with numbers.
```

#### 2. Make the Left Side a Boolean **Shows nothing when empty**

Turn the question into a real yes-or-no question. `cart.length > 0` is `false`, and React shows nothing for `false`. A ternary with `null` works as well.

```jsx
// Approach: a comparison always gives true or false.
import { render, html } from "./lab";

const Cart = ({ items }) => <div>{items.length > 0 && <p>In your cart: {items.length}</p>}</div>;

const { rerender } = render(<Cart items={[]} />);
console.log(html());  // <div></div>
rerender(<Cart items={["book"]} />);
console.log(html());  // <div><p>In your cart: 1</p></div>
// Rule: numbers never stand alone on the left of &&.
```

> **Interactive animation:** `q-zero-bug`

2. Fix five mistakes in this copied HTML

```text
<div class="card">
  <label for="mail">Mail</label>
  <input id="mail" type="email">
  <p style="color: red">Required</p>
</div>
<p>Second paragraph</p>
```

#### 1. Translate Step by Step **5 changes**

Go through the rules in order: names, closing slashes, style object, one parent. The browser shows the same page as before, so compare the output with the original.

```jsx
// Approach: apply the JSX rules one after the other.
// 1. class -> className   2. for -> htmlFor   3. close <input />
// 4. style becomes an object   5. one parent: <>...</>
import { render, html } from "./lab";

const Form = () => (
    <>
        <div className="card">
            <label htmlFor="mail">Mail</label>
            <input id="mail" type="email" />
            <p style={{ color: "red" }}>Required</p>
        </div>
        <p>Second paragraph</p>
    </>
);

render(<Form />);
console.log(html());
// <div class="card"><label for="mail">Mail</label><input id="mail" type="email"><p style="color: red;">Required</p></div><p>Second paragraph</p>
```

- **Tip:** comments inside JSX need braces: `{/* like this */}`.

3. What appears on the page for each of these values?

#### 1. Test All of Them **Predict first, then run**

Cover the output and predict. Only one kind of value is an error: a plain object. This is the reason for the famous message "Objects are not valid as a React child".

```jsx
// Approach: render each value alone and look at the text.
import { render, html, cleanup } from "./lab";

const values = { text: "hi", zero: 0, yes: true, nothing: null, list: ["a", "b"], date: new Date(0).getFullYear() };
for (const [name, value] of Object.entries(values)) {
    render(<p>{value}</p>);
    console.log(name.padEnd(8), html());
    cleanup();
}
// text     <p>hi</p>
// zero     <p>0</p>
// yes      <p></p>
// nothing  <p></p>
// list     <p>ab</p>
// date     <p>1970</p>

try {
    render(<p>{{ name: "Ada" }}</p>);
} catch (error) {
    console.log(error.message.split(". ")[0]);
    // Objects are not valid as a React child (found: object with keys {name})
}
// Fix: show a property, {user.name}, or JSON.stringify(user) while debugging.
```

<a id="4-components-props"></a>

## 4. Components, Props & Composition

### Theory

- **Component** `A function returning JSX` <!-- great -->
- **Props** `Read-only inputs` <!-- good -->
- **children** `Whatever is between the tags` <!-- great -->
- **Direction** `Parent -> child` <!-- good -->

A **component** is a function that takes one object, called **props**, and returns JSX. Props are the settings that the parent hands over. **Composition** means building big components by putting small ones inside each other.

1. **Names start with a capital letter.** This is how JSX tells `<Button>` from `<button>`.
2. **Props are read-only.** A component never changes its props. If something must change, the owner of the data changes it and hands down a new value.
3. **Any value can be a prop.** Strings, numbers, objects, functions and even JSX.
4. **`children` is a normal prop.** It holds whatever stands between the opening and the closing tag.
5. **Components must be pure.** Same props in, same JSX out, and no changes to anything outside while rendering.
6. **Define components at the top level.** Never define one inside another ([topic 20](#20-state-identity) shows the damage).

#### Passing Props

- `<Price amount={9.5} />` passes a number, and `<Price currency="EUR" />` passes a string.
- `<Price sale />` is short for `sale={true}`.
- `function Price({ amount, currency = "EUR" })` takes the props apart and sets a default.
- `<Price {...item} />` passes every property of `item`. Handy, but the reader can no longer see what is passed.

```text
Example 1: A screen as a tree of components

  <ProductPage>
    |-- <Header user={user} />
    |-- <ProductList products={products}>
    |      |-- <ProductCard product={p1} />
    |      `-- <ProductCard product={p2} />
    `-- <Footer />

  Data travels down the lines. Requests for change travel up as function calls.
```

> **Analogy** 🎬
>
> **Picture it — LEGO bricks and picture frames**
>
> A component with props is a brick: you choose the colour and size, and it does the rest. A component with `children` is a picture frame: it does not care which picture you put in. Most good component libraries consist of frames.

> **Interactive animation:** `rs-props-flow`

#### When to Use It & How to Approach Problems with It

1. **Split when a part has its own name.** If you say "the price tag" in a meeting, it can be `<PriceTag>`.
2. **Split when something repeats** or when a file no longer fits on your screen.
3. **Too many true/false props?** `showIcon`, `iconLeft` and `isLoading` together make eight combinations. Pass `children` instead and let the caller decide.
4. **A prop travels through components that do not use it?** Try `children` first, then context ([topic 13](#13-context-reducer)).

```jsx
import { render, html } from "./lab";

function PriceTag({ amount, currency = "EUR", sale = false }) {
    return <b className={sale ? "sale" : undefined}>{amount.toFixed(2)} {currency}</b>;
}

// A frame: it knows about borders and titles, not about prices.
function Card({ title, children }) {
    return <section><h3>{title}</h3>{children}</section>;
}

render(
    <Card title="Notebook">
        <PriceTag amount={9.5} sale />
        <button>Buy</button>
    </Card>
);
console.log(html());
// <section><h3>Notebook</h3><b class="sale">9.50 EUR</b><button>Buy</button></section>
```

- **Strength — Easy to reason about.** To understand a component, read its props and its JSX.
- **Strength — Easy to test.** Give it props and look at the result.
- **Weakness — Prop drilling.** Data that many levels need must be handed through all of them.
- **Weakness — Too many tiny pieces.** Splitting every three lines makes code harder to follow, not easier.

> **Warning**
>
> Do not change an array or object that arrived as a prop. `props.items.sort()` sorts the parent's array too. Use `items.toSorted()` or `[...items].sort()`.

> **Interview**
>
> "Props or state?" Props come from outside and are read-only. State lives inside and changes over time. The state of a parent becomes the props of its child.

### Questions

1. The card has nine boolean props. Make it simpler

```text
<Card title="Pro" showIcon iconRight showFooter footerHasButton buttonIsPrimary ... />
Every new design adds another prop, and every prop adds another if.
```

#### 1. Keep Adding Flags **n flags, 2^n combinations**

It starts harmless. But each flag doubles the number of possible cards, and nobody tests them all. Here are only three flags.

```jsx
// Approach: one prop per wish.
import { render, html } from "./lab";

function Card({ title, showIcon, iconRight, showFooter }) {
    return (
        <section>
            {showIcon && !iconRight && <i>*</i>}
            <h3>{title}</h3>
            {showIcon && iconRight && <i>*</i>}
            {showFooter && <footer>Buy</footer>}
        </section>
    );
}

render(<Card title="Pro" showIcon iconRight showFooter />);
console.log(html());  // <section><h3>Pro</h3><i>*</i><footer>Buy</footer></section>
console.log("combinations with 9 flags:", 2 ** 9);  // combinations with 9 flags: 512
// Trade-off: short to call at first, then a maze.
```

#### 2. Compose with `children` **0 flags, any layout**

Turn the component around. The card offers the frame and the caller fills it. A new design needs no change in `Card`. The picture to keep in mind is a frame with an empty middle.

```jsx
// Approach: small frames, filled by the caller.
import { render, html } from "./lab";

const Card = ({ children }) => <section>{children}</section>;
const CardFooter = ({ children }) => <footer>{children}</footer>;

render(
    <Card>
        <h3>Pro <i>*</i></h3>
        <CardFooter><button>Buy</button></CardFooter>
    </Card>
);
console.log(html());  // <section><h3>Pro <i>*</i></h3><footer><button>Buy</button></footer></section>
// Trade-off: more lines for the caller, but no hidden rules inside Card.
```

> **Interactive animation:** `q-flags-vs-children`

2. This component gives a different result every time. Why?

```text
let guest = 0;
function Seat() { guest = guest + 1; return <p>Seat for guest {guest}</p>; }
```

#### 1. Find the Hidden Input **Not pure**

A pure function depends only on its inputs. `Seat` has a secret input: a variable outside. The result depends on how often React happened to call it. `StrictMode` calls components twice in development, so it exposes this mistake at once.

```jsx
// Approach: render the impure version, then the pure one.
import { StrictMode } from "react";
import { render, html, cleanup } from "./lab";

let guest = 0;
function ImpureSeat() {
    guest = guest + 1;
    return <p>Seat {guest}</p>;
}
render(<StrictMode><ImpureSeat /><ImpureSeat /></StrictMode>);
console.log("impure:", html());  // impure: <p>Seat 2</p><p>Seat 4</p>
cleanup();

const Seat = ({ number }) => <p>Seat {number}</p>;
render(<StrictMode><Seat number={1} /><Seat number={2} /></StrictMode>);
console.log("pure:  ", html());  // pure:   <p>Seat 1</p><p>Seat 2</p>
// Rule: everything a component needs comes from props, state or context.
```

- **Allowed:** changing variables that you created during the same render, for example filling a new array.

<a id="5-lists-keys"></a>

## 5. Lists, Keys & Conditional UI

### Theory

- **Lists** `array.map()` <!-- good -->
- **Key** `A stable, unique ID` <!-- great -->
- **Index as Key** `Only for lists that never change` <!-- bad -->
- **Conditions** `Ternary, &&, early return` <!-- good -->

React has no special command for lists or conditions. You use JavaScript: `map` turns data into elements, and an `if` or a ternary picks what to show. Lists need one extra thing: a **key** that tells React which item is which.

1. **Every item in a list needs a `key`.** It belongs on the outermost element inside `map`.
2. **Keys must be stable.** The same item keeps the same key for ever. IDs from the database are ideal.
3. **Keys must be unique among siblings**, not in the whole app.
4. **Never create keys while rendering.** `key={Math.random()}` makes React throw everything away each time.
5. **A key is not a prop.** The component cannot read it. Pass the ID a second time if you need it.

#### How React Uses Keys

```text
Example 1: "Ann" is removed from the front of the list

  Before          key = index               key = id
  0 Ann           0 Bob  <- was Ann         7 Ann   removed
  1 Bob           1 Cem  <- was Bob         8 Bob   the same, stays
  2 Cem           2      <- removed         9 Cem   the same, stays

  With an index, React thinks the LAST item was removed and the other two changed
  their text. Whatever the user typed into row 0 now belongs to Bob.
```

#### Four Ways to Show Something Conditionally

- **Early return:** `if (!user) return <Login />;` for "completely different screens".
- **Ternary:** `{open ? <Menu /> : <Icon />}` for "this or that".
- **`&&`:** `{isNew && <Badge />}` for "this or nothing". The left side must be a boolean.
- **Lookup object:** `{VIEWS[status]}` for three or more cases.

> **Analogy** 🎬
>
> **Picture it — name tags at a party**
>
> Without name tags you say "the person at the door". After five minutes someone else stands there, and you give them the wrong coat. A key is the name tag. An index is the place in the room.

> **Interactive animation:** `rs-keys`

#### When to Use It & How to Approach Problems with It

1. **Showing data?** Do the work first, with `filter`, `toSorted` and `map`, then write simple JSX.
2. **No ID in the data?** Create one when the item is created, for example with `crypto.randomUUID()`. Do not create it while rendering.
3. **Text jumps to the wrong row after deleting or sorting?** It is almost always the index as key.
4. **Always plan the empty list.** A blank area looks like a bug to the user.

```jsx
import { render, html } from "./lab";

const people = [
    { id: 7, name: "Ann", role: "admin" },
    { id: 8, name: "Bob", role: "guest" },
    { id: 9, name: "Cem", role: "admin" },
];

function Admins({ people }) {
    const admins = people.filter((p) => p.role === "admin");
    if (admins.length === 0) return <p>No admins yet.</p>;
    return <ul>{admins.map((p) => <li key={p.id}>{p.name}</li>)}</ul>;
}

const { rerender } = render(<Admins people={people} />);
console.log(html());  // <ul><li>Ann</li><li>Cem</li></ul>
rerender(<Admins people={[]} />);
console.log(html());  // <p>No admins yet.</p>
```

- **Strength — No new language.** If you know arrays, you know lists in React.
- **Strength — Good keys save work.** Moved rows are moved, not rebuilt.
- **Weakness — Bad keys fail silently.** The warning disappears with `key={index}`, but the bug stays.
- **Weakness — Big lists are slow.** Thousands of rows need virtualisation ([topic 49](#49-performance)).

> **Warning**
>
> React warns about a *missing* key, not about a *wrong* one. Using the index only hides the message.

### Questions

1. The user deletes the first row, and the wrong text disappears

```text
A list of notes, each with a text field. key={index}.
The user types "call mum" into the first row and "buy milk" into the second,
then deletes the first row. The screen still shows "call mum".
```

#### 1. Reproduce It with an Index Key **Wrong row removed**

The text in an uncontrolled `<input>` lives in the page, not in your data. React matches rows by key. Key 0 still exists after the deletion, so React keeps the first input and removes the last.

```jsx
// Approach: type, delete the first item, look at what is left.
import { render, screen, user } from "./lab";

const List = ({ notes }) => <ul>{notes.map((n, i) => <li key={i}>{n.id}<input /></li>)}</ul>;

const { rerender } = render(<List notes={[{ id: "A" }, { id: "B" }]} />);
await user.type(screen.getAllByRole("textbox")[0], "call mum");
await user.type(screen.getAllByRole("textbox")[1], "buy milk");

rerender(<List notes={[{ id: "B" }]} />); // A was deleted
console.log(screen.getByRole("listitem").textContent, "->", screen.getByRole("textbox").value);
// B -> call mum
// Wrong: row B shows the text of row A.
```

#### 2. Use the ID as Key **Right row removed**

Now each row carries its name tag. When the tag "A" disappears, React removes exactly that row, together with its input.

```jsx
// Approach: the same steps, one word changed.
import { render, screen, user } from "./lab";

const List = ({ notes }) => <ul>{notes.map((n) => <li key={n.id}>{n.id}<input /></li>)}</ul>;

const { rerender } = render(<List notes={[{ id: "A" }, { id: "B" }]} />);
await user.type(screen.getAllByRole("textbox")[0], "call mum");
await user.type(screen.getAllByRole("textbox")[1], "buy milk");

rerender(<List notes={[{ id: "B" }]} />);
console.log(screen.getByRole("listitem").textContent, "->", screen.getByRole("textbox").value);
// B -> buy milk
// Rule: if the list can be sorted, filtered or shortened, the index is not a key.
```

> **Interactive animation:** `q-delete-row`

2. Show four states of a page without nested ternaries

```text
status is one of: "loading", "error", "empty", "ready"
First version:
  {loading ? <Spin/> : error ? <Err/> : !items.length ? <Empty/> : <List/>}
```

#### 1. Early Returns **One question per line**

Read the states like a doorman: the strange cases are turned away first, and the normal case walks in at the end. Each line answers one question.

```jsx
// Approach: handle the special cases first, then the normal one.
import { render, html, cleanup } from "./lab";

function Orders({ status, items = [] }) {
    if (status === "loading") return <p>Loading...</p>;
    if (status === "error") return <p role="alert">Something went wrong.</p>;
    if (items.length === 0) return <p>No orders yet.</p>;
    return <ul>{items.map((o) => <li key={o}>{o}</li>)}</ul>;
}

for (const props of [{ status: "loading" }, { status: "error" }, { status: "ready" }, { status: "ready", items: ["#1", "#2"] }]) {
    render(<Orders {...props} />);
    console.log(html());
    cleanup();
}
// <p>Loading...</p>
// <p role="alert">Something went wrong.</p>
// <p>No orders yet.</p>
// <ul><li>#1</li><li>#2</li></ul>
// Trade-off: clear to read, but the shared frame around the states must live in a parent.
```

> **Interactive animation:** `q-four-states`

<a id="unit-2"></a>

## Unit 2 — State & Interaction

How a component remembers things, why state behaves like a photo, where it should live, and how forms and direct access to the page work.

---

<a id="6-events-state"></a>

## 6. Events & State with useState

### Theory

- **Hook** `useState(initial)` <!-- great -->
- **Returns** `[value, setValue]` <!-- good -->
- **Setting State** `Asks for a new render` <!-- great -->
- **Rule** `Hooks at the top level` <!-- ok -->

A normal variable is forgotten when a function ends. **State** is a variable that React keeps for you between renders. `useState` gives you the current value and a function to change it. Calling that function tells React: "the data changed, please draw this component again".

1. **`const [count, setCount] = useState(0)`** declares one state variable. The `0` is used only for the first render.
2. **Event handlers are functions.** Write `onClick={handleClick}`, not `onClick={handleClick()}`. The second one runs while rendering.
3. **Never assign.** `count = 5` changes nothing on the screen. Only `setCount(5)` does.
4. **Each copy has its own state.** Two `<Counter />` elements count separately.
5. **Hooks go at the top level.** Not inside `if`, loops or nested functions, because React recognises hooks by their order ([topic 19](#19-mini-react)).

#### Handling Events

- Read the text of an input with `onChange={(event) => setName(event.target.value)}`.
- Stop a form from reloading the page with `event.preventDefault()`.
- Pass a value along with a small function: `onClick={() => remove(item.id)}`.
- Events travel up from child to parent. `event.stopPropagation()` ends the journey.

```text
Example 1: What happens on one click

  1. The user clicks         -> React calls handleClick
  2. setCount(0 + 1)         -> React notes "count will be 1" and plans a render
  3. React calls Counter()   -> useState now returns 1
  4. New JSX: <button>1      -> compared with the old JSX: <button>0
  5. React changes one text  -> the user sees 1
```

> **Analogy** 🎬
>
> **Picture it — a waiter with a notepad**
>
> The component is a waiter with no memory at all. Every time they come to the table they first read the notepad (`useState`). To change the order they do not shout at the kitchen. They write a new line on the pad, and that starts a new round.

> **Interactive animation:** `rs-state-cycle`

#### When to Use It & How to Approach Problems with It

1. **Does it change over time?** If not, it is a constant.
2. **Can you calculate it from other values?** Then calculate it and do not store it.
3. **Does the screen need it?** If not, a ref is enough ([topic 10](#10-refs)).
4. **Only what survives these three questions is state.**

```jsx
import { useState } from "react";
import { render, screen, user } from "./lab";

function Counter() {
    const [count, setCount] = useState(0);
    return <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>;
}

render(<><Counter /><Counter /></>);
const [first, second] = screen.getAllByRole("button");

await user.click(first);
await user.click(first);
await user.click(second);
console.log(first.textContent, "|", second.textContent);  // Clicked 2 times | Clicked 1 times
```

- **Strength — Local by default.** The state of a component cannot be broken from outside.
- **Strength — Simple.** One value, one function, no setup.
- **Weakness — Lost on removal.** When the component leaves the page, its state is gone.
- **Weakness — Not visible to neighbours.** Sharing means moving the state up ([topic 8](#8-lifting-state)).

> **Warning**
>
> `onClick={remove(item.id)}` calls `remove` during rendering, for every item. If `remove` sets state, React stops with "Too many re-renders".

### Questions

1. The variable changes, but the screen does not. Why?

```text
let count = 0;
function Counter() {
    return <button onClick={() => { count++; console.log(count); }}>{count}</button>;
}
The console prints 1, 2, 3. The button stays at 0.
```

#### 1. Compare Variable and State **Nobody told React**

Two things are missing: a value that React keeps, and a signal that something changed. A normal variable gives no signal, so React has no reason to call the component again.

```jsx
// Approach: click both versions twice.
import { useState } from "react";
import { render, screen, user } from "./lab";

let plain = 0;
const PlainCounter = () => <button onClick={() => plain++}>{plain}</button>;

function StateCounter() {
    const [count, setCount] = useState(0);
    return <button onClick={() => setCount(count + 1)}>{count}</button>;
}

render(<><PlainCounter /><StateCounter /></>);
const [a, b] = screen.getAllByRole("button");
for (const button of [a, a, b, b]) await user.click(button);

console.log("plain variable:", plain, "shown as", a.textContent);  // plain variable: 2 shown as 0
console.log("state shown as:", b.textContent);  // state shown as: 2
// Trade-off: a variable outside is also shared by every copy of the component. State is not.
```

> **Interactive animation:** `q-variable-vs-state`

2. Build a "show details" button for each item of a FAQ list

```text
Three questions. Clicking one opens its answer and leaves the others alone.
```

#### 1. One State per Item **Independent items**

Ask who needs to know. Here nobody but the item itself does. So the state lives in the item, and the list knows nothing about it.

```jsx
// Approach: the smallest component that needs the state owns it.
import { useState } from "react";
import { render, screen, user } from "./lab";

function Faq({ question, answer }) {
    const [open, setOpen] = useState(false);
    return (
        <li>
            <button aria-expanded={open} onClick={() => setOpen(!open)}>{question}</button>
            {open && <p>{answer}</p>}
        </li>
    );
}

render(
    <ul>
        <Faq question="Price?" answer="Free" />
        <Faq question="Limits?" answer="None" />
    </ul>
);
await user.click(screen.getByText("Limits?"));
console.log(screen.getByRole("list").innerHTML);
// <li><button aria-expanded="false">Price?</button></li><li><button aria-expanded="true">Limits?</button><p>None</p></li>
// Trade-off: perfect for independent items. "Only one open at a time" needs the state in the parent.
```

- **Next step:** [topic 8](#8-lifting-state) changes this FAQ so that only one answer is open.

<a id="7-state-snapshot"></a>

## 7. State as a Snapshot: Batching & Immutable Updates

### Theory

- **Inside One Render** `State never changes` <!-- great -->
- **Many Sets** `One render (batching)` <!-- good -->
- **Next from Previous** `setN(n => n + 1)` <!-- great -->
- **Objects** `Copy, never mutate` <!-- ok -->

State does not behave like a normal variable. During one render, its value is fixed, like a photo. Calling `setCount` does not change the photo you are holding. It asks React to take a new one. Two rules follow: use an updater function when the next value depends on the previous one, and give React a *new* object instead of a changed one.

1. **`setCount(count + 1)` does not change `count`.** The line after it still sees the old value.
2. **React collects updates.** All `set` calls in one event lead to a single new render. This is called *batching*.
3. **Updater functions form a queue.** `setCount(c => c + 1)` means "take whatever is there and add one".
4. **React compares with `Object.is`.** If you pass the same object again, React thinks nothing changed.
5. **So copy.** `setUser({ ...user, name: "Bob" })` creates a new object with one difference.

#### Copying Recipes

- **Add:** `[...items, item]`
- **Remove:** `items.filter((i) => i.id !== id)`
- **Change one:** `items.map((i) => (i.id === id ? { ...i, done: true } : i))`
- **Sort:** `items.toSorted(compare)`
- **Nested:** `{ ...user, address: { ...user.address, city: "Rome" } }`

```text
Example 1: Three clicks' worth of code in one handler, count is 0

  setCount(count + 1)  = setCount(0 + 1)     setCount(c => c + 1)   0 -> 1
  setCount(count + 1)  = setCount(0 + 1)     setCount(c => c + 1)   1 -> 2
  setCount(count + 1)  = setCount(0 + 1)     setCount(c => c + 1)   2 -> 3
  result: 1                                  result: 3
```

> **Analogy** 🎬
>
> **Picture it — a photo of the scoreboard**
>
> Your handler holds a photo of the scoreboard from the moment of the render. You can call the operator three times and say "make it one more than on my photo", and each time you ask for the same number. If you say "add one to whatever it shows now", you get three.

> **Interactive animation:** `rs-snapshot`

#### When to Use It & How to Approach Problems with It

1. **The value right after `set` is old?** Calculate the new value first, store it in a variable, and use that variable.
2. **The next value depends on the old one?** Use the updater function.
3. **The screen does not react to a change in an object?** Look for `push`, `sort`, `splice` or `obj.x =` on state.
4. **Copies three levels deep?** Make the state flatter ([topic 8](#8-lifting-state)), or use Immer ([topic 30](#30-redux-toolkit)).

```jsx
import { useState } from "react";
import { render, screen, user } from "./lab";

function Counter() {
    const [count, setCount] = useState(0);
    console.log("render with", count);

    const handleClick = () => {
        setCount(count + 1);
        setCount(count + 1);
        console.log("in the handler, count is still", count);
        setCount((c) => c + 10);
    };
    return <button onClick={handleClick}>{count}</button>;
}

render(<Counter />);
await user.click(screen.getByRole("button"));
console.log("on screen:", screen.getByRole("button").textContent);
// render with 0
// in the handler, count is still 0
// render with 11
// on screen: 11
```

- **Strength — Predictable handlers.** A value cannot change halfway through your function.
- **Strength — Cheap change detection.** React compares one reference instead of a whole tree.
- **Weakness — Surprising at first.** "I set it, why is it old?" is the most common beginner question.
- **Weakness — Copying is wordy.** Deeply nested updates become hard to read.

> **Key idea**
>
> State is a photo, not a window. New values arrive with the next render.

> **Interview**
>
> "Is setState asynchronous?" Better: "It schedules a render. The current render keeps its snapshot, and updates from one event are batched into one render."

### Questions

1. A "+3" button only adds 1

```text
const addThree = () => { add(); add(); add(); };
const add = () => setCount(count + 1);
```

#### 1. Find the Photo **Still +1**

Write down what `count` is in each call. All three calls belong to the same render, so all three see the same number. You ask for the same result three times.

```jsx
// Approach: replace count with its value and read the code again.
import { useState } from "react";
import { render, screen, user } from "./lab";

function Counter() {
    const [count, setCount] = useState(0);
    const add = () => setCount(count + 1); // = setCount(0 + 1), every time
    return <button onClick={() => { add(); add(); add(); }}>{count}</button>;
}

render(<Counter />);
await user.click(screen.getByRole("button"));
console.log(screen.getByRole("button").textContent);  // 1
// Trade-off: setCount(count + 3) would work here, but not if add() is called from different places.
```

#### 2. Use the Updater Queue **Real +3**

Give React a function instead of a number. React puts the three functions in a queue and runs them one after the other, each with the result of the one before.

```jsx
// Approach: describe the step, not the result.
import { useState } from "react";
import { render, screen, user } from "./lab";

function Counter() {
    const [count, setCount] = useState(0);
    const add = () => setCount((current) => current + 1);
    return <button onClick={() => { add(); add(); add(); }}>{count}</button>;
}

render(<Counter />);
await user.click(screen.getByRole("button"));
console.log(screen.getByRole("button").textContent);  // 3
// Rule: next value from previous value -> updater function.
```

> **Interactive animation:** `q-plus-three`

2. The new todo is in the array, but not on the screen

```text
const add = () => { todos.push("buy milk"); setTodos(todos); };
```

#### 1. Mutate and See Nothing **Same reference**

React asks one cheap question: is this the same object as before? `push` changes the inside, but the object is the same, so React does nothing. Picture an envelope: React looks at the envelope, not at the letter.

```jsx
// Approach: compare references like React does.
import { useState } from "react";
import { render, screen, user, html } from "./lab";

function Todos() {
    const [todos, setTodos] = useState(["read"]);
    const wrong = () => { todos.push("buy milk"); setTodos(todos); };
    const right = () => setTodos([...todos, "call mum"]);
    return <><button onClick={wrong}>wrong</button><button onClick={right}>right</button><p>{todos.join(", ")}</p></>;
}

render(<Todos />);
await user.click(screen.getByText("wrong"));
console.log("after push:  ", screen.getByRole("paragraph").textContent);  // after push:   read
await user.click(screen.getByText("right"));
console.log("after spread:", screen.getByRole("paragraph").textContent);
// after spread: read, buy milk, call mum
// Notice: "buy milk" was hidden in the old array and appears later. Such bugs look like ghosts.
```

- **Rule:** treat everything you get from `useState` as read-only.

> **Interactive animation:** `q-push-vs-spread`

3. Mark one todo as done inside a nested state

```text
state = { filter: "all", todos: [{ id: 1, done: false }, { id: 2, done: false }] }
Set todo 2 to done without touching the rest.
```

#### 1. Copy the Path, Keep the Rest **New: 3 objects, reused: 1**

Draw the state as a tree and mark the path from the root to the change. Everything on the path gets a new copy. Everything next to it is reused. That is why copying stays cheap even for big states.

```javascript
// Approach: spread on every level of the path.
const state = { filter: "all", todos: [{ id: 1, done: false }, { id: 2, done: false }] };

const next = {
    ...state,
    todos: state.todos.map((t) => (t.id === 2 ? { ...t, done: true } : t)),
};

console.log(next.todos);  // [ { id: 1, done: false }, { id: 2, done: true } ]
console.log("root is new:   ", next !== state);  // root is new:    true
console.log("todo 1 reused: ", next.todos[0] === state.todos[0]);  // todo 1 reused:  true
console.log("old unchanged: ", state.todos[1].done === false);  // old unchanged:  true
// Trade-off: safe and fast, but wordy when the path is long.
```

<a id="8-lifting-state"></a>

## 8. Structuring & Lifting State

### Theory

- **Golden Rule** `One owner per fact` <!-- great -->
- **Sharing** `Move state to the common parent` <!-- good -->
- **Derived Values** `Calculate, do not store` <!-- great -->
- **Smell** `useEffect that syncs two states` <!-- bad -->

Most React bugs are not about hooks. They come from state in the wrong place or in the wrong shape. Good state is small, has one owner and cannot contradict itself. When two components need the same state, move it up to the closest parent they share. This is called **lifting state up**.

1. **One source of truth.** Each fact lives in exactly one place. Everybody else receives it.
2. **Do not store what you can calculate.** Totals, filtered lists and "is it valid?" are calculated while rendering.
3. **No contradictions.** `isLoading` and `isError` can both be true. One `status` cannot be two things.
4. **No duplicates.** Store `selectedId`, not a copy of the selected object.
5. **Lift only as far as needed.** State at the very top makes everything below render again.

#### How to Lift State

1. Remove the state from the child.
2. Add it to the closest common parent.
3. Pass the value down as a prop.
4. Pass a function down so that the child can ask for a change.

```text
Example 1: Search box and result list

  Before                             After
  <Page>                             <Page>  query lives here
    <Search>  query lives here         <Search query={query} onChange={setQuery} />
    <Results> cannot see it            <Results query={query} />
```

> **Analogy** 🎬
>
> **Picture it — one family calendar**
>
> If every family member keeps their own calendar, dates soon disagree. Hang one calendar in the kitchen, the room everybody passes. All can read it, and whoever wants a change writes on that one. The kitchen is the closest common parent.

> **Interactive animation:** `rs-lift-state`

#### When to Use It & How to Approach Problems with It

1. **Two parts of the screen disagree?** Look for the same fact stored twice.
2. **You write a `useEffect` only to update a state from another state?** Delete it and calculate the value.
3. **Two booleans that cannot both be true?** Replace them with one `status`.
4. **Unsure where state belongs?** List every component that reads it, and find their closest common parent.

```jsx
import { useState } from "react";
import { render, screen, user } from "./lab";

const Search = ({ query, onQuery }) => <input value={query} onChange={(e) => onQuery(e.target.value)} />;
const Results = ({ items }) => <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>;

function Page({ all }) {
    const [query, setQuery] = useState("");                    // the only state
    const visible = all.filter((item) => item.includes(query)); // calculated, not stored
    return <><Search query={query} onQuery={setQuery} /><p>{visible.length} found</p><Results items={visible} /></>;
}

render(<Page all={["apple", "grape", "pear"]} />);
await user.type(screen.getByRole("textbox"), "ap");
console.log(screen.getByRole("paragraph").textContent, "|", screen.getAllByRole("listitem").map((li) => li.textContent));
// 2 found | [ 'apple', 'grape' ]
```

- **Strength — Parts cannot disagree.** There is only one value to show.
- **Strength — Easy to change.** Validation or logging is added in one place.
- **Weakness — More rendering.** A change in the parent runs the children again.
- **Weakness — Long journeys.** State lifted far up must be passed through many levels.

> **Tip**
>
> Before you write `useState`, ask: "Can I calculate this from something I already have?" In practice this removes a surprising amount of state.

### Questions

1. Only one FAQ answer may be open at a time

```text
Each <Faq> has its own `open` state. Clicking a second one leaves the first open.
```

#### 1. Lift "Which One Is Open" to the Parent **1 value instead of n booleans**

"Only one" is a rule about the whole list, so the list must own it. Do not lift n booleans. Lift one value: the ID of the open item, or `null`. With one value, two open items are impossible.

```jsx
// Approach: the parent knows which one, each child gets a yes or no.
import { useState } from "react";
import { render, screen, user } from "./lab";

const Faq = ({ item, open, onToggle }) => (
    <li><button aria-expanded={open} onClick={onToggle}>{item.q}</button>{open && <p>{item.a}</p>}</li>
);

function FaqList({ items }) {
    const [openId, setOpenId] = useState(null);
    return (
        <ul>
            {items.map((i) => (
                <Faq key={i.id} item={i} open={openId === i.id} onToggle={() => setOpenId(openId === i.id ? null : i.id)} />
            ))}
        </ul>
    );
}

render(<FaqList items={[{ id: 1, q: "Price?", a: "Free" }, { id: 2, q: "Limits?", a: "None" }]} />);
await user.click(screen.getByText("Price?"));
await user.click(screen.getByText("Limits?"));
console.log(screen.getAllByRole("button").map((b) => `${b.textContent} ${b.getAttribute("aria-expanded")}`));
// [ 'Price? false', 'Limits? true' ]
// Trade-off: the child is now controlled by its parent and no longer works alone.
```

> **Interactive animation:** `q-one-open`

2. The total in the cart is sometimes wrong

```text
const [items, setItems] = useState([...]);
const [total, setTotal] = useState(30);
useEffect(() => setTotal(items.reduce(...)), [items]);
```

#### 1. Sync with an Effect **2 renders, 1 wrong frame**

The effect runs *after* the screen was updated. So React first shows the new items with the old total, and then renders again. Write down each render and you see the wrong one.

```jsx
// Approach: log every render and look for a contradiction.
import { useEffect, useState } from "react";
import { render, screen, user } from "./lab";

const sum = (items) => items.reduce((a, b) => a + b, 0);
function Cart() {
    const [items, setItems] = useState([10, 20]);
    const [total, setTotal] = useState(30);
    useEffect(() => setTotal(sum(items)), [items]);
    console.log(`items ${items} -> total ${total}`);
    return <button onClick={() => setItems([...items, 5])}>add</button>;
}

render(<Cart />);
await user.click(screen.getByRole("button"));
// items 10,20 -> total 30
// items 10,20,5 -> total 30
// items 10,20,5 -> total 35
// Trade-off: none. This is more code, more renders and a wrong value in between.
```

#### 2. Calculate While Rendering **1 render, always right**

A total is not a fact, it is a result. Results are calculated. The effect and the second state disappear, and with them the bug.

```jsx
// Approach: delete the state, keep the calculation.
import { useState } from "react";
import { render, screen, user } from "./lab";

function Cart() {
    const [items, setItems] = useState([10, 20]);
    const total = items.reduce((a, b) => a + b, 0);
    console.log(`items ${items} -> total ${total}`);
    return <button onClick={() => setItems([...items, 5])}>add</button>;
}

render(<Cart />);
await user.click(screen.getByRole("button"));
// items 10,20 -> total 30
// items 10,20,5 -> total 35
// If the calculation is really slow, useMemo caches it (see the memoisation topic).
```

> **Interactive animation:** `q-derived-total`

3. Three booleans, eight combinations, four of them nonsense

```text
isLoading, isError, isSuccess
What does the screen show when isLoading and isError are both true?
```

#### 1. One Status Instead of Many Flags **4 states, 0 nonsense**

Count the combinations: three booleans allow eight, but the page has only four real situations. Name the situations and store the name. Data that belongs to one situation goes with it.

```javascript
// Approach: name the situations, and make the others impossible.
const flags = [false, true];
const combos = flags.flatMap((l) => flags.flatMap((e) => flags.map((s) => ({ l, e, s }))));
const possible = combos.filter(({ l, e, s }) => l + e + s <= 1);
console.log(`${combos.length} combinations, only ${possible.length} make sense`);
// 8 combinations, only 4 make sense

const states = [
    { status: "idle" },
    { status: "loading" },
    { status: "error", message: "Offline" },
    { status: "success", data: ["a"] },
];
const show = (s) => (s.status === "error" ? s.message : s.status === "success" ? s.data.length : s.status);
console.log(states.map(show));  // [ 'idle', 'loading', 'Offline', 1 ]
// Trade-off: a little more typing per check, but an impossible screen cannot appear.
```

<a id="9-forms"></a>

## 9. Forms: Controlled & Uncontrolled Inputs

### Theory

- **Controlled** `value + onChange` <!-- good -->
- **Uncontrolled** `defaultValue + FormData` <!-- good -->
- **React 19** `<form action={fn}>` <!-- great -->
- **Always** `A label for each input` <!-- great -->

An input already has a memory: the browser keeps what you type. You can leave it there, which is called **uncontrolled**, or let React state be the only memory, which is called **controlled**. Choose controlled when the screen must react to every key. Choose uncontrolled when you only need the values at the end.

1. **Controlled:** `value={name} onChange={(e) => setName(e.target.value)}`. The input shows exactly what is in the state.
2. **Uncontrolled:** `defaultValue="Ann"` sets the start value, and the browser does the rest.
3. **Read a whole form with `FormData`.** Each input needs a `name`.
4. **React 19 accepts a function as `action`.** It receives the `FormData`, and React resets the form afterwards.
5. **Checkboxes use `checked`**, not `value`. File inputs are always uncontrolled.
6. **Never switch.** An input that starts with `value={undefined}` and later gets a string makes React complain.

#### Controlled or Uncontrolled?

- Show an error while typing, count characters, format a number, disable a button: **controlled**.
- Login, contact form, settings with one Save button: **uncontrolled** with `FormData`.
- Thirty fields with rules: a form library ([topic 34](#34-production-forms)).

```text
Example 1: Who remembers the text?

  Controlled                              Uncontrolled
  key "a" -> onChange -> setName("a")     key "a" -> the browser stores "a"
          -> render -> value="a"          ...
  React knows every step                  submit -> new FormData(form) -> { name: "a" }
```

> **Analogy** 🎬
>
> **Picture it — dictation or a letter**
>
> A controlled input is dictation: you say each letter, the writer repeats it, and can correct you at once. An uncontrolled input is a letter: you write in peace, and it is read when you hand it in.

> **Interactive animation:** `rs-controlled`

#### When to Use It & How to Approach Problems with It

1. **Start uncontrolled.** Add state only for the fields that the screen must react to.
2. **You cannot type into the field?** There is a `value` without a working `onChange`.
3. **Validate in the browser for comfort and on the server for safety.** Users can bypass everything in the browser.
4. **Use the right `type`.** `type="email"` brings the right keyboard on phones and a free check.

```jsx
import { useState } from "react";
import { render, screen, user } from "./lab";

function SignUp({ onSave }) {
    const [password, setPassword] = useState("");       // controlled: we react to each key
    const tooShort = password.length < 8;
    return (
        <form action={(data) => onSave(Object.fromEntries(data))}>
            <label>Mail <input name="mail" type="email" /></label>
            <label>Password <input name="password" value={password} onChange={(e) => setPassword(e.target.value)} /></label>
            {tooShort && <p>{8 - password.length} more characters</p>}
            <button disabled={tooShort}>Save</button>
        </form>
    );
}

render(<SignUp onSave={(values) => console.log("saved", values)} />);
await user.type(screen.getByLabelText("Mail"), "ann@example.com");
await user.type(screen.getByLabelText("Password"), "secret");
console.log(screen.getByRole("paragraph").textContent, "| disabled:", screen.getByRole("button").disabled);
await user.type(screen.getByLabelText("Password"), "42!");
await user.click(screen.getByRole("button"));
// 2 more characters | disabled: true
// saved { mail: 'ann@example.com', password: 'secret42!' }
```

- **Strength — Controlled gives full power.** You can format, limit and check while the user types.
- **Strength — Uncontrolled gives little code.** No state, no render per key.
- **Weakness — Controlled renders on every key.** Usually fine, but noticeable in very big forms.
- **Weakness — Uncontrolled is blind.** You cannot react to the text before the form is sent.

> **Warning**
>
> `event.preventDefault()` is needed with `onSubmit`, otherwise the browser reloads the page. With a function in `action`, React does this for you.

> **Tip**
>
> Wrap the input in its `<label>`, or connect them with `htmlFor` and `useId()`. Clicking the text then focuses the field, and screen readers can name it.

### Questions

1. A form with six fields and six `useState` calls

```text
name, street, city, zip, country, phone - only needed when the user presses Save.
```

#### 1. One Object in State **1 state, 1 handler**

If you need the values while typing, one object and one handler are enough. The `name` of the input chooses the property. The square brackets in `[name]: value` mean "use the value of this variable as the key".

```jsx
// Approach: a single handler that works for every field.
import { useState } from "react";
import { render, screen, user } from "./lab";

function Address() {
    const [form, setForm] = useState({ city: "", zip: "" });
    const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
    return (
        <>
            <input aria-label="City" name="city" value={form.city} onChange={change} />
            <input aria-label="Zip" name="zip" value={form.zip} onChange={change} />
            <output>{JSON.stringify(form)}</output>
        </>
    );
}

render(<Address />);
await user.type(screen.getByLabelText("City"), "Rome");
await user.type(screen.getByLabelText("Zip"), "00100");
console.log(screen.getByRole("status").textContent);  // {"city":"Rome","zip":"00100"}
// Trade-off: the whole form renders on each key.
```

#### 2. No State, Read `FormData` **0 states, 0 renders**

Nothing on the screen changes while typing, so no state is needed. Let the browser remember and collect everything at the end.

```jsx
// Approach: names on the inputs, FormData at the end.
import { render, screen, user } from "./lab";

let renders = 0;
function Address({ onSave }) {
    renders++;
    return (
        <form action={(data) => onSave(Object.fromEntries(data))}>
            <input aria-label="City" name="city" defaultValue="Rome" />
            <input aria-label="Zip" name="zip" />
            <button>Save</button>
        </form>
    );
}

render(<Address onSave={(v) => console.log(v, "renders:", renders)} />);
await user.type(screen.getByLabelText("Zip"), "00100");
await user.click(screen.getByRole("button"));
// { city: 'Rome', zip: '00100' } renders: 1
// Trade-off: no live feedback, but it scales to any number of fields.
```

> **Interactive animation:** `q-six-fields`

2. "A component is changing an uncontrolled input to be controlled"

```text
const [user, setUser] = useState({});
<input value={user.name} onChange={...} />
The warning appears as soon as the user types the first letter.
```

#### 1. Give It a Value from the Start **`?? ""`**

`user.name` is `undefined` at first, and `value={undefined}` means "uncontrolled". With the first key the value becomes a string, and the input switches sides. Decide on one side from the first render.

```jsx
// Approach: provoke the warning, then use an empty string as the start value.
import { useState } from "react";
import { render, screen, user, cleanup } from "./lab";

function Field({ safe }) {
    const [person, setPerson] = useState({});
    const value = safe ? person.name ?? "" : person.name;
    return <input value={value} onChange={(e) => setPerson({ name: e.target.value })} />;
}

for (const safe of [false, true]) {
    render(<Field safe={safe} />);
    await user.type(screen.getByRole("textbox"), "A");
    console.log(`safe=${safe}: done`);
    cleanup();
}
// A component is changing an uncontrolled input to be controlled. This is likely caused by the value changing from undefined to a defined value, which ...
// safe=false: done
// safe=true: done
// Rule: a controlled input always gets a string, never undefined or null.
```

> **Interactive animation:** `q-uncontrolled-switch`

<a id="10-refs"></a>

## 10. Refs & the DOM

### Theory

- **useRef** `A box that survives renders` <!-- great -->
- **Changing It** `No render` <!-- ok -->
- **ref={box}** `Access to the element` <!-- good -->
- **React 19** `ref is a normal prop` <!-- good -->

A **ref** is a small box, `{ current: ... }`, that React keeps between renders. Changing it does not draw anything. Refs have two uses: remembering something that the screen does not show, such as a timer ID, and reaching a real element on the page, for example to focus it.

1. **`const box = useRef(null)`** creates the box. Read and write `box.current`.
2. **`<input ref={box} />`** makes React put the real element into the box after it is on the page.
3. **Do not read or write refs while rendering.** Use them in event handlers and effects.
4. **In React 19 a component receives `ref` like any other prop.** `forwardRef` is no longer needed.
5. **A ref can be a function.** React calls it with the element. If it returns a function, React calls that one for cleaning up.

#### State or Ref?

- The user must see it: **state**.
- Only your code needs it (timer, last position, a library object): **ref**.
- You need the element itself (focus, scroll, measure, play a video): **ref**.

```text
Example 1: Two kinds of memory

  useState                          useRef
  change -> new render              change -> nothing happens on screen
  fixed photo per render            always the newest value
  for things the user sees          for things only the code needs
```

> **Analogy** 🎬
>
> **Picture it — a note in your pocket**
>
> State is written on the board in front of the class: when it changes, everyone looks up. A ref is a note in your pocket: you can change it all day, and nobody notices. If the class must know, it belongs on the board.

> **Interactive animation:** `rs-ref-vs-state`

#### When to Use It & How to Approach Problems with It

1. **Focus, scroll, text selection, video, canvas?** Use a ref to the element.
2. **Do you want to change text or classes through a ref?** Stop. That is React's job, so use state.
3. **Using a library that is not made for React,** such as a map or a chart? Give it an element through a ref and set it up in an effect.

```jsx
import { useRef, useState } from "react";
import { render, screen, user } from "./lab";

function SearchBox() {
    const input = useRef(null);
    const clicks = useRef(0);
    const [text, setText] = useState("");

    const clear = () => {
        clicks.current += 1;          // no render because of this line
        setText("");
        input.current.focus();        // a command to the real element
        console.log("cleared", clicks.current, "times");
    };
    return <><input ref={input} value={text} onChange={(e) => setText(e.target.value)} /><button onClick={clear}>Clear</button></>;
}

render(<SearchBox />);
await user.type(screen.getByRole("textbox"), "react");
await user.click(screen.getByRole("button"));
console.log("focus is on", document.activeElement.tagName, "| value:", JSON.stringify(screen.getByRole("textbox").value));
// cleared 1 times
// focus is on INPUT | value: ""
```

- **Strength — An exit door.** You can use every feature of the browser, even if React has no support for it.
- **Strength — No render.** Good for values that change very often, such as a mouse position.
- **Weakness — Outside of React.** React does not know what you changed, and may overwrite it.
- **Weakness — Invisible.** A value in a ref does not update the screen, which confuses beginners.

> **Warning**
>
> `ref.current` is `null` during the first render, because the element does not exist yet.

### Questions

1. The stop button of a stopwatch does nothing

```text
let timer;                       // inside the component
const start = () => { timer = setInterval(tick, 1000); };
const stop = () => clearInterval(timer);
```

#### 1. Keep the Timer ID in a Ref **Survives renders**

Every tick changes the state, so the component runs again and creates a new, empty `timer` variable. `stop` then clears `undefined`. The ID must survive renders but is never shown. That is exactly what a ref is for.

```jsx
// Approach: the shown time is state, the hidden timer ID is a ref.
import { useRef, useState } from "react";
import { render, screen, user, act, sleep } from "./lab";

function Stopwatch() {
    const [ticks, setTicks] = useState(0);
    const timer = useRef(null);
    const start = () => { timer.current = setInterval(() => setTicks((t) => t + 1), 20); };
    const stop = () => clearInterval(timer.current);
    return <><output>{ticks}</output><button onClick={start}>start</button><button onClick={stop}>stop</button></>;
}

render(<Stopwatch />);
await user.click(screen.getByText("start"));
await act(() => sleep(110));
await user.click(screen.getByText("stop"));
const atStop = screen.getByRole("status").textContent;
await act(() => sleep(60));
console.log("counted:", Number(atStop) > 0, "| stopped:", screen.getByRole("status").textContent === atStop);
// counted: true | stopped: true
// Trade-off: clear the timer when the component leaves the page too. That needs an effect (next topic).
```

> **Interactive animation:** `q-stopwatch`

2. Let a parent focus the input inside your own component

```text
<TextField ref={field} /> - the parent calls field.current.focus()
```

#### 1. Pass `ref` Through as a Prop **React 19**

A ref on your own component does not point to anything by itself, because a component is not an element. Since React 19 `ref` arrives like any other prop, so you decide which element gets it.

```jsx
// Approach: take ref from the props and hand it to the right element.
import { useRef } from "react";
import { render, screen, user } from "./lab";

function TextField({ label, ref }) {
    return <label>{label} <input ref={ref} /></label>;
}

function Form() {
    const field = useRef(null);
    return <><TextField label="Name" ref={field} /><button onClick={() => field.current.focus()}>Edit</button></>;
}

render(<Form />);
await user.click(screen.getByRole("button"));
console.log(document.activeElement === screen.getByLabelText("Name"));  // true
// Trade-off: the parent gets the whole element. useImperativeHandle can offer only focus().
```

- **Older code:** before React 19 you had to wrap the component in `forwardRef((props, ref) => ...)`. It still works.

<a id="unit-3"></a>

## Unit 3 — Building an App

Connect React to the outside world, reuse logic, share data, move between pages and load data from a server. After this unit you can build a complete app.

---

<a id="11-effects"></a>

## 11. Effects: Synchronising with the Outside World

### Theory

- **Purpose** `Connect to something outside React` <!-- great -->
- **Runs** `After the screen is updated` <!-- good -->
- **Cleanup** `The returned function` <!-- great -->
- **Most Common Mistake** `Using it for calculations` <!-- bad -->

An **effect** is code that keeps something *outside* React in step with your component: a server connection, a timer, a browser event, the page title. React calls it after it has updated the page. If your effect returns a function, React calls that one to clean up before the next run and when the component leaves the page.

1. **`useEffect(setup, [a, b])`** runs after the first render, and again whenever `a` or `b` has changed.
2. **An empty list `[]`** means: once when the component appears.
3. **No list** means: after every render. You rarely want this.
4. **List every value from the component that the effect uses.** The lint rule `react-hooks/exhaustive-deps` finds the missing ones.
5. **Clean up what you set up.** `addEventListener` needs `removeEventListener`, `connect` needs `disconnect`.
6. **In development, `StrictMode` runs setup, cleanup, setup.** If something breaks, the cleanup is incomplete.

#### You Might Not Need an Effect

- **Calculating something from props or state?** Calculate it while rendering.
- **Reacting to a click?** Put the code into the event handler.
- **Resetting state when a prop changes?** Use a `key` ([topic 20](#20-state-identity)).
- **Loading data?** Use TanStack Query or a framework ([topic 15](#15-server-data)).

```text
Example 1: The life of a chat connection with [roomId]

  render room "music"   -> setup("music")      connect to music
  render, same room     -> nothing             roomId did not change
  render room "travel"  -> cleanup("music")    disconnect from music
                        -> setup("travel")     connect to travel
  component removed     -> cleanup("travel")   disconnect from travel
```

> **Analogy** 🎬
>
> **Picture it — a hotel guest and the room lights**
>
> When you enter a room, you switch on the light. When you change rooms, you first switch off the old light and then switch on the new one. When you leave the hotel, you switch off the last one. Without cleanup, all the lights you ever used are still burning.

> **Interactive animation:** `rs-effect-life`

#### When to Use It & How to Approach Problems with It

1. **Ask "why does this code run?"** "Because the user clicked" means event handler. "Because the component is visible" means effect.
2. **Think in pairs.** Write the cleanup right after the setup.
3. **Endless loop?** The effect sets a state that is in its own list, or the list contains an object that is new on every render.
4. **Do not silence the lint rule.** If a value should not start the effect again, change the code ([topic 21](#21-effects-depth)).

```jsx
import { useEffect, useState } from "react";
import { render, fireEvent } from "./lab";

function WindowWidth() {
    const [width, setWidth] = useState(window.innerWidth);

    useEffect(() => {
        const update = () => setWidth(window.innerWidth);
        window.addEventListener("resize", update);
        console.log("listening");
        return () => {
            window.removeEventListener("resize", update);
            console.log("stopped listening");
        };
    }, []);

    return <p>{width}px</p>;
}

const { container, unmount } = render(<WindowWidth />);
window.innerWidth = 500;
fireEvent.resize(window);
console.log(container.textContent);
unmount();
// listening
// 500px
// stopped listening
```

- **Strength — Connects React with everything else.** Sockets, maps, timers and browser features all work this way.
- **Strength — Setup and cleanup stay together.** You can check at one glance that nothing is left behind.
- **Weakness — Easy to misuse.** Many effects in real projects should be a calculation or an event handler.
- **Weakness — Runs late.** The user has already seen the first picture when the effect starts.

> **Key idea**
>
> An effect is not "code that runs when something changes". It is "keep this outside thing in step with these values".

> **Warning**
>
> A missing cleanup is hard to see in development and shows up as a slow or strange app after hours of use.

### Questions

1. The chat shows messages from two rooms at once

```text
useEffect(() => { connect(roomId); }, [roomId]);
The user moves from "music" to "travel" and still receives music messages.
```

#### 1. Return a Cleanup Function **1 connection at a time**

Follow the light switches. The effect turns on a new light for each room but never turns off an old one. Return a function that reverses exactly what the setup did.

```jsx
// Approach: every setup returns its own undo.
import { useEffect } from "react";
import { render } from "./lab";

const open = new Set();
const connect = (room) => { open.add(room); return () => open.delete(room); };

function Leaky({ room }) {
    useEffect(() => { connect(room); }, [room]);
}
function Chat({ room }) {
    useEffect(() => {
        const disconnect = connect(room);
        return disconnect;
    }, [room]);
}

for (const Component of [Leaky, Chat]) {
    open.clear();
    const { rerender } = render(<Component room="music" />);
    rerender(<Component room="travel" />);
    console.log(Component.name, "is connected to", [...open]);
}
// Leaky is connected to [ 'music', 'travel' ]
// Chat is connected to [ 'travel' ]
```

> **Interactive animation:** `q-two-rooms`

2. This effect runs for ever. Why?

```text
const options = { room };
useEffect(() => { setLog([...log, "connected"]); }, [options]);
```

#### 1. Compare the List Like React Does **A new object every time**

React compares each value in the list with `Object.is`. `{ room }` creates a new object during each render, so it is always "different". The effect sets a state, that renders again, and the circle is closed. Draw the circle once and you will recognise it for ever.

```jsx
// Approach: count the runs, with an emergency brake at 5.
import { useEffect, useState } from "react";
import { render, cleanup } from "./lab";

let runs = 0;
function Loop({ room }) {
    const [, setLog] = useState([]);
    const options = { room }; // a new object in each render
    useEffect(() => { if (++runs < 5) setLog((l) => [...l, "connected"]); }, [options]);
}
render(<Loop room="music" />);
console.log("object in the list:", runs, "runs (stopped by the brake)");
// object in the list: 5 runs (stopped by the brake)
cleanup();

runs = 0;
function Fixed({ room }) {
    const [, setLog] = useState([]);
    useEffect(() => {
        const options = { room }; // created inside, so it is not a dependency
        if (++runs < 5) setLog((l) => [...l, options.room]);
    }, [room]);
}
render(<Fixed room="music" />);
console.log("string in the list:", runs, "run");  // string in the list: 1 run
// Rule: put strings and numbers into the list, and create objects inside the effect.
```

> **Interactive animation:** `q-effect-loop`

3. Effect or event handler? Sort five tasks

```text
1. Send an order when "Buy" is clicked      2. Update document.title with the unread count
3. Calculate the full name                  4. Start a timer while a dialog is visible
5. Show a "Saved" message after saving
```

#### 1. Ask for the Reason **Reason decides the place**

Ask each time: "What is the reason for this code?" A user action belongs in the handler. "It is on the screen" belongs in an effect. "I need a value" belongs in the render.

```javascript
// Approach: one question, three answers.
const place = { action: "event handler", visible: "effect", value: "calculate while rendering" };

const tasks = [
    ["send the order", "action"],
    ["document.title", "visible"],
    ["full name", "value"],
    ["timer in a dialog", "visible"],
    ["show 'Saved'", "action"],
];
for (const [task, reason] of tasks) console.log(`${task.padEnd(18)} -> ${place[reason]}`);
// send the order     -> event handler
// document.title     -> effect
// full name          -> calculate while rendering
// timer in a dialog  -> effect
// show 'Saved'       -> event handler
// Trade-off of getting it wrong: an order sent from an effect is sent twice under StrictMode.
```

- **Tip:** React can write the title for you. Since version 19 you may put `<title>Inbox ({count})</title>` directly into a component.

<a id="12-custom-hooks"></a>

## 12. Custom Hooks

### Theory

- **Name** `Must start with "use"` <!-- ok -->
- **Shares** `Logic, not state` <!-- great -->
- **Can Call** `Other hooks` <!-- good -->
- **Returns** `Whatever you like` <!-- good -->

A **custom hook** is a normal function whose name starts with `use` and that calls other hooks. It takes logic out of a component and gives it a name. Components that use the same hook share the *code*, but each gets its *own* state.

1. **The name is a promise.** `use...` tells people and the lint rule: the rules of hooks apply here.
2. **Two rules of hooks.** Call hooks only at the top level, and only from components or other hooks.
3. **State is not shared.** Two components with `useCounter()` have two counters.
4. **Return what the caller needs.** One value, a pair `[value, toggle]`, or an object with names.
5. **A function without hooks is not a hook.** Call it `formatPrice`, not `useFormatPrice`.

#### Good Names Say What, Not How

- `useOnlineStatus()`, `useCart()`, `useDebouncedValue(text, 300)`: clear.
- `useMount(fn)`, `useEffectOnce(fn)`: these only hide an effect and its missing dependencies.

```text
Example 1: From component to hook

  function Status() {                       function useOnlineStatus() {
    const [online, setOnline] = ...           const [online, setOnline] = ...
    useEffect(() => { ...10 lines }, []);     useEffect(() => { ...10 lines }, []);
    return online ? "on" : "off";             return online;
  }                                         }

                                            function Status() {
                                              const online = useOnlineStatus();
                                              return online ? "on" : "off";
                                            }
```

> **Analogy** 🎬
>
> **Picture it — a recipe**
>
> A hook is a recipe, not a cake. Two people who use the same recipe get two cakes. If you eat a piece of yours, the other cake stays whole. If you want to share *one* cake, you need to lift the state up or use context.

> **Interactive animation:** `rs-hook-recipe`

#### When to Use It & How to Approach Problems with It

1. **The same `useState` + `useEffect` pair appears twice?** Take it out.
2. **A component is full of details about *how* something works?** Give the "how" a name and hide it.
3. **Start from the call.** Write the line you would like to read, `const online = useOnlineStatus()`, and then build the function behind it.

```jsx
import { useEffect, useState } from "react";
import { render, screen, fireEvent } from "./lab";

function useOnlineStatus() {
    const [online, setOnline] = useState(navigator.onLine);
    useEffect(() => {
        const update = (event) => setOnline(event.type === "online");
        window.addEventListener("online", update);
        window.addEventListener("offline", update);
        return () => {
            window.removeEventListener("online", update);
            window.removeEventListener("offline", update);
        };
    }, []);
    return online;
}

const SaveButton = () => <button disabled={!useOnlineStatus()}>Save</button>;

render(<SaveButton />);
console.log("disabled:", screen.getByRole("button").disabled);  // disabled: true
fireEvent.offline(window);
console.log("disabled:", screen.getByRole("button").disabled);  // disabled: true
```

- **Strength — Readable components.** The component says what it needs, and the hook knows how.
- **Strength — Easy to replace.** You can rewrite the inside of the hook without touching a component.
- **Weakness — Too early.** A hook with one user and one line is only a detour.
- **Weakness — Hidden work.** An innocent `useX()` may start connections, so name it honestly.

> **Tip**
>
> Test a hook through a small component, or with `renderHook` from Testing Library when it is a general-purpose tool.

### Questions

1. Search only after the user stops typing

```text
Typing "react" must not send five requests. Wait until 300 ms have passed without a key.
```

#### 1. `useDebouncedValue` **5 keys, 1 request**

Picture a lift door. Each person who enters makes the door wait again, and only when nobody comes does it close. The effect starts a timer, and its cleanup cancels the old one, so only the last timer survives.

```jsx
// Approach: the cleanup of the effect cancels the previous timer.
import { useEffect, useState } from "react";
import { render, screen, user, act, sleep } from "./lab";

function useDebouncedValue(value, delay) {
    const [debounced, setDebounced] = useState(value);
    useEffect(() => {
        const timer = setTimeout(() => setDebounced(value), delay);
        return () => clearTimeout(timer);
    }, [value, delay]);
    return debounced;
}

function Search() {
    const [text, setText] = useState("");
    const query = useDebouncedValue(text, 60);
    useEffect(() => { if (query) console.log("request for", query); }, [query]);
    return <input value={text} onChange={(e) => setText(e.target.value)} />;
}

render(<Search />);
await user.type(screen.getByRole("textbox"), "react");
await act(() => sleep(120));
// request for react
// Trade-off: fewer requests, but each search starts a little later.
```

> **Interactive animation:** `q-debounce`

2. Two components use `useCart()`, but the header does not see new items

```text
function useCart() { const [items, setItems] = useState([]); return { items, add }; }
<Header/> shows useCart().items.length and <Product/> calls useCart().add(...)
```

#### 1. Two Cakes from One Recipe **State must have one owner**

Each call of the hook creates its own state. `Product` fills its own cart, and `Header` looks into another one. If both should see the same data, one component must own it.

```jsx
// Approach: show the two carts, then call the hook once and hand the result down.
import { useState } from "react";
import { render, screen, user, cleanup } from "./lab";

function useCart() {
    const [items, setItems] = useState([]);
    return { items, add: (item) => setItems([...items, item]) };
}

const Header = ({ cart = useCart() }) => <output>{cart.items.length}</output>;
const Product = ({ cart = useCart() }) => <button onClick={() => cart.add("book")}>add</button>;

render(<><Header /><Product /></>);
await user.click(screen.getByRole("button"));
console.log("two calls:", screen.getByRole("status").textContent);  // two calls: 0
cleanup();

function Shop() {
    const cart = useCart(); // one call, one owner
    return <><Header cart={cart} /><Product cart={cart} /></>;
}
render(<Shop />);
await user.click(screen.getByRole("button"));
console.log("one owner:", screen.getByRole("status").textContent);  // one owner: 1
// Next step: when the way down gets long, share the cart with context or a store.
```

> **Interactive animation:** `q-two-carts`

<a id="13-context-reducer"></a>

## 13. Context & useReducer

### Theory

- **Context** `Share without passing props` <!-- great -->
- **Reducer** `(state, action) => next state` <!-- great -->
- **Good For** `Theme, user, language` <!-- good -->
- **Cost** `Every reader renders again` <!-- ok -->

**Context** lets a parent offer a value to everything below it, no matter how deep. **`useReducer`** puts all changes of a complicated state into one function, the *reducer*. The two are often used together: the reducer manages the data, and context brings it to the components.

1. **`createContext(default)`** creates the channel.
2. **`<ThemeContext value={theme}>`** sends a value to everything inside. (Before React 19: `<ThemeContext.Provider>`.)
3. **`useContext(ThemeContext)`** receives the value of the closest provider above.
4. **Each reader renders again when the value changes**, and "changes" is decided with `Object.is`.
5. **`useReducer(reducer, initial)`** returns `[state, dispatch]`. `dispatch({ type: "added" })` describes what happened.
6. **Reducers are pure.** They calculate the next state and do nothing else: no requests, no changes to the old state.

#### useState or useReducer?

- One or two independent values: `useState`.
- Many handlers change the same state, or the next state follows rules: `useReducer`.
- You want to test the logic without a screen: `useReducer`.

```text
Example 1: Without and with context

  props                                 context
  <App theme>                           <App>
    <Page theme>        carries only      <ThemeContext value="dark">
      <Sidebar theme>   carries only        <Page>
        <Button theme>  uses it               <Sidebar>
                                                <Button>   useContext -> "dark"
```

> **Analogy** 🎬
>
> **Picture it — a radio station**
>
> Passing props is handing a letter from person to person until it arrives. Context is a radio station: it sends, and whoever switches on a radio hears it. The people in between are not involved. But when the programme changes, *every* listener is interrupted.

> **Interactive animation:** `rs-context-radio`

#### When to Use It & How to Approach Problems with It

1. **Try simpler things first.** Pass props through two levels, or pass `children`.
2. **Use context for values that change rarely** and that many need: user, theme, language.
3. **For values that change often,** such as a mouse position or a large shared store, use Zustand or Redux ([topic 28](#28-external-stores)).
4. **Split what changes from what does not.** One context for the state, one for `dispatch`.

```jsx
import { createContext, useContext, useReducer } from "react";
import { render, screen, user } from "./lab";

function cartReducer(items, action) {
    switch (action.type) {
        case "added": return [...items, action.item];
        case "removed": return items.filter((i) => i !== action.item);
        default: throw new Error(`Unknown action ${action.type}`);
    }
}
const CartContext = createContext(null);

function CartProvider({ children }) {
    const [items, dispatch] = useReducer(cartReducer, []);
    return <CartContext value={{ items, dispatch }}>{children}</CartContext>;
}
const Badge = () => <output>{useContext(CartContext).items.join(", ") || "empty"}</output>;
function Product({ name }) {
    const { dispatch } = useContext(CartContext);
    return <button onClick={() => dispatch({ type: "added", item: name })}>{name}</button>;
}

render(<CartProvider><Badge /><Product name="book" /><Product name="pen" /></CartProvider>);
await user.click(screen.getByText("book"));
await user.click(screen.getByText("pen"));
console.log(screen.getByRole("status").textContent);  // book, pen
console.log(cartReducer(["book", "pen"], { type: "removed", item: "book" }));  // [ 'pen' ]
```

- **Strength — No prop drilling.** Components in the middle stay simple.
- **Strength — All changes in one place.** Reading the reducer tells you everything that can happen.
- **Weakness — No selection.** A reader gets the whole value and renders on every change of it.
- **Weakness — Harder to reuse.** A component that needs a context does not work without its provider.

> **Tip**
>
> Write a small hook, `useCart()`, that calls `useContext` and throws a clear error when the provider is missing. You will be glad about the message.

> **Interview**
>
> "Is context a state manager?" No. It transports a value. The state itself lives in `useState` or `useReducer`.

### Questions

1. Everything below the provider renders on each click. Why?

```text
<AppContext value={{ user, theme, count, setCount }}>
Only `count` changes, but the components that read `user` render too.
```

#### 1. One Big Context **All readers render**

React sees a new object as the value, so every reader is informed. It does not check which part a reader uses. The radio station has one programme for everything.

```jsx
// Approach: count the renders of a component that needs only the user.
import { createContext, useContext, useState } from "react";
import { render, screen, user } from "./lab";

const AppContext = createContext(null);
let renders = 0;
function UserName() { renders++; return <b>{useContext(AppContext).name}</b>; }

function App({ children }) {
    const [count, setCount] = useState(0);
    return <AppContext value={{ name: "Ann", count }}><button onClick={() => setCount(count + 1)}>+</button>{children}</AppContext>;
}

render(<App><UserName /></App>);
for (let i = 0; i < 3; i++) await user.click(screen.getByRole("button"));
console.log("UserName rendered", renders, "times");  // UserName rendered 4 times
```

#### 2. Split by How Often It Changes **Only the interested ones render**

Open two stations: one for the user and one for the counter. `UserName` listens only to the first. The children themselves are not rendered again, because `children` is the same object as before.

```jsx
// Approach: one context per topic.
import { createContext, useContext, useState } from "react";
import { render, screen, user } from "./lab";

const UserContext = createContext(null);
const CountContext = createContext(0);
let renders = 0;
function UserName() { renders++; return <b>{useContext(UserContext)}</b>; }

function App({ children }) {
    const [count, setCount] = useState(0);
    return (
        <UserContext value="Ann">
            <CountContext value={count}><button onClick={() => setCount(count + 1)}>+</button>{children}</CountContext>
        </UserContext>
    );
}

render(<App><UserName /></App>);
for (let i = 0; i < 3; i++) await user.click(screen.getByRole("button"));
console.log("UserName rendered", renders, "time");  // UserName rendered 1 time
// Trade-off: more providers. With many topics, a store with selectors is easier.
```

> **Interactive animation:** `q-context-split`

2. Turn five handlers into one reducer and test it without a screen

```text
A quiz: start, answer (right or wrong), next question, finish. The score must never
change after the quiz has finished.
```

#### 1. Write the Rules as a Table of Actions **Pure and testable**

List what can happen, not what the buttons do. Each event becomes one `case`. The rule "finished means finished" is then one line at the top, instead of an `if` in five handlers.

```javascript
// Approach: describe events, calculate the next state, test with reduce().
const start = { status: "running", index: 0, score: 0 };

function quiz(state, action) {
    if (state.status === "finished") return state; // the rule, once
    switch (action.type) {
        case "answered": return { ...state, score: state.score + (action.correct ? 1 : 0) };
        case "next": return { ...state, index: state.index + 1 };
        case "finished": return { ...state, status: "finished" };
        default: throw new Error(`Unknown action ${action.type}`);
    }
}

const events = [
    { type: "answered", correct: true },
    { type: "next" },
    { type: "answered", correct: false },
    { type: "finished" },
    { type: "answered", correct: true }, // too late
];
console.log(events.reduce(quiz, start));  // { status: 'finished', index: 1, score: 1 }
// Trade-off: more text than setScore(score + 1), but the rules are in one place and easy to test.
```

> **Interactive animation:** `q-quiz-reducer`

<a id="14-routing"></a>

## 14. Routing with React Router

### Theory

- **Route** `URL -> component` <!-- great -->
- **Link** `Changes page without reload` <!-- good -->
- **useParams** `Values from the path` <!-- good -->
- **Outlet** `Place for the child route` <!-- good -->

A single-page app has one HTML file but many pages. **React Router** looks at the URL and decides which components to show. When the user clicks a `<Link>`, only the content changes. The browser does not reload the page, and the back button still works.

1. **`createBrowserRouter([...])`** takes a list of routes. `<RouterProvider router={router} />` shows the right one.
2. **Routes can be nested.** The parent draws the frame and puts the child into `<Outlet />`.
3. **`:id` in a path is a variable.** `useParams().id` reads it. It is always a string.
4. **`<Link to="/about">` instead of `<a href>`.** A normal link reloads the whole app and loses all state.
5. **`useNavigate()`** changes the page from code, for example after saving.
6. **`path: "*"`** catches everything else: your 404 page.

#### Where to Import From

In React Router 8 everything comes from `react-router`, and `RouterProvider` for the browser comes from `react-router/dom`. The old package `react-router-dom` no longer exists in version 8, but you will still see it in many tutorials.

```text
Example 1: Nested routes for /products/7

  routes                              screen
  { path: "/", Component: Layout,     +--------------------------+
    children: [                       | Layout: menu             |
      { index: true, Home },          |  +--------------------+  |
      { path: "products/:id",         |  | <Outlet />         |  |
        Component: Product },         |  | Product, id = "7"  |  |
      { path: "*", NotFound } ] }     |  +--------------------+  |
                                      +--------------------------+
```

> **Analogy** 🎬
>
> **Picture it — a theatre stage**
>
> The layout is the stage with its curtain and lights. `<Outlet />` is the empty place in the middle. When the URL changes, only the scene in the middle is exchanged. The audience does not have to leave the theatre and come back in.

> **Interactive animation:** `rs-router`

#### When to Use It & How to Approach Problems with It

1. **Should a page be shareable or open in a new tab?** Then it needs its own URL.
2. **Put filters, search text and page numbers into the URL** with `useSearchParams` ([topic 33](#33-router-data)).
3. **"404" after pressing reload on the live site?** The server must answer every path with `index.html`.
4. **Draw the frames first.** Which parts stay the same between pages? Those are your layout routes.

```jsx
import { createMemoryRouter, RouterProvider, Outlet, Link, useParams } from "react-router";
import { render, screen, user, html } from "./lab";

const Layout = () => <><nav><Link to="/">Home</Link> <Link to="/products/7">Book</Link></nav><Outlet /></>;
const Product = () => <h1>Product {useParams().id}</h1>;

const router = createMemoryRouter([ // in the browser: createBrowserRouter
    {
        path: "/",
        Component: Layout,
        children: [
            { index: true, element: <h1>Welcome</h1> },
            { path: "products/:id", Component: Product },
            { path: "*", element: <h1>Not found</h1> },
        ],
    },
]);

render(<RouterProvider router={router} />);
console.log(screen.getByRole("heading").textContent);  // Welcome
await user.click(screen.getByText("Book"));
console.log(router.state.location.pathname, "->", screen.getByRole("heading").textContent);
// /products/7 -> Product 7
```

- **Strength — Fast page changes.** Only the part that differs is drawn again.
- **Strength — Layouts keep their state.** Menu, player and scroll position survive a page change.
- **Weakness — First load.** By default all pages are in one JavaScript file. Split it by route ([topic 49](#49-performance)).
- **Weakness — More to do for search engines.** Without server rendering they see an empty page first.

> **Warning**
>
> `useParams()` returns strings. `"7" === 7` is `false`. Convert with `Number(id)` before you compare.

### Questions

1. Protect the pages behind a login

```text
/account and /orders need a user. Others are sent to /login and return
to the page they wanted after logging in.
```

#### 1. A Layout Route as Doorman **1 check for many pages**

Do not check in every page. Put one route around all protected pages. It either shows its `<Outlet />` or redirects. The wanted address travels along in `state`.

```jsx
// Approach: a parent route without a path, whose only job is the check.
import { createMemoryRouter, RouterProvider, Outlet, Navigate, useLocation, useNavigate } from "react-router";
import { render, screen, user } from "./lab";

let session = null;
function RequireUser() {
    const location = useLocation();
    return session ? <Outlet /> : <Navigate to="/login" state={{ from: location.pathname }} replace />;
}
function Login() {
    const navigate = useNavigate();
    const from = useLocation().state?.from ?? "/";
    return <button onClick={() => { session = "Ann"; navigate(from, { replace: true }); }}>Log in</button>;
}

const router = createMemoryRouter([
    { path: "/login", Component: Login },
    { Component: RequireUser, children: [{ path: "/orders", element: <h1>Orders</h1> }] },
], { initialEntries: ["/orders"] });

render(<RouterProvider router={router} />);
console.log(router.state.location.pathname);  // /login
await user.click(screen.getByText("Log in"));
console.log(router.state.location.pathname, screen.getByRole("heading").textContent);  // /orders Orders
// Warning: this only hides pages. The server must check every request itself.
```

> **Interactive animation:** `q-doorman`

2. Moving from product 7 to product 8 keeps the old quantity

```text
/products/7: the user sets the quantity to 5 and clicks a link to /products/8.
The new page also shows quantity 5.
```

#### 1. Give the Page a Key **New ID, fresh state**

The route is the same, so React sees the same component in the same place and keeps its state. Only the prop changed. Tell React that this is a *different* product: use the ID as `key`.

```jsx
// Approach: key={id} on a small wrapper.
import { useState } from "react";
import { createMemoryRouter, RouterProvider, useParams } from "react-router";
import { render, screen, user, act, cleanup } from "./lab";

function Product({ id }) {
    const [amount, setAmount] = useState(1);
    return <button onClick={() => setAmount(amount + 1)}>product {id}, amount {amount}</button>;
}
const Plain = () => <Product id={useParams().id} />;
const Keyed = () => { const { id } = useParams(); return <Product key={id} id={id} />; };

for (const Page of [Plain, Keyed]) {
    const router = createMemoryRouter([{ path: "/products/:id", Component: Page }], { initialEntries: ["/products/7"] });
    render(<RouterProvider router={router} />);
    await user.click(screen.getByRole("button"));
    await act(() => router.navigate("/products/8"));
    console.log(Page.name, "->", screen.getByRole("button").textContent);
    cleanup();
}
// Plain -> product 8, amount 2
// Keyed -> product 8, amount 1
```

> **Interactive animation:** `q-route-key`

<a id="15-server-data"></a>

## 15. Server Data with TanStack Query

### Theory

- **useQuery** `Read and cache` <!-- great -->
- **useMutation** `Create, change, delete` <!-- good -->
- **queryKey** `The name of the data` <!-- great -->
- **After a Change** `invalidateQueries` <!-- good -->

Data from a server is not like other state. You do not own it. Others can change it, it can be old, and loading it can fail. **TanStack Query** handles all this: it loads, caches, retries and refreshes. You give each piece of data a name, the *query key*, and a function that loads it.

1. **`useQuery({ queryKey, queryFn })`** returns `data`, `isPending`, `error` and more.
2. **The key is an address in the cache.** `["product", 7]` and `["product", 8]` are two entries.
3. **Everything the function uses belongs in the key.** When the key changes, new data is loaded.
4. **Fresh or stale.** With the default `staleTime: 0`, cached data is shown at once and checked again in the background.
5. **`useMutation({ mutationFn })`** changes data on the server.
6. **After a change, call `invalidateQueries`.** It marks the data as old, and visible data is loaded again.

#### Why Not useEffect and fetch?

A correct version needs loading state, error state, protection against slow old answers, a cache, retries and refreshing. The five-line version from many tutorials has none of them ([topic 21](#21-effects-depth) shows the race).

```text
Example 1: Two components, one request

  <Header>  useQuery(["user"]) --+
                                 +--> cache ["user"] ---> GET /user   (once)
  <Profile> useQuery(["user"]) --+

  Later, the user returns to the tab:
    cache has data -> show it at once -> load in the background -> update if different
```

> **Analogy** 🎬
>
> **Picture it — a newspaper stand**
>
> The cache is a newspaper stand next to your house. You get yesterday's paper at once, and the seller sends for today's in the meantime. Without the stand, you wait for the printing house every single time. `staleTime` says how long a paper counts as "today's".

> **Interactive animation:** `rs-query-cache`

#### When to Use It & How to Approach Problems with It

1. **Separate two kinds of state.** Server data goes into TanStack Query, screen state goes into `useState`.
2. **Do not copy `data` into `useState`.** The copy gets old. Calculate from `data` directly.
3. **Too many requests?** Set a `staleTime` that fits the data: seconds for stock, hours for countries.
4. **Handle three cases every time:** pending, error, data.

```jsx
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import { render, screen, sleep } from "./lab";

const api = async (id) => { console.log("request for", id); await sleep(10); return { id, name: "Book" }; };

function Product({ id }) {
    const { data, isPending, error } = useQuery({ queryKey: ["product", id], queryFn: () => api(id) });
    if (isPending) return <p>Loading...</p>;
    if (error) return <p role="alert">{error.message}</p>;
    return <h2>{data.name}</h2>;
}

const client = new QueryClient();
render(
    <QueryClientProvider client={client}>
        <Product id={7} /><Product id={7} />
    </QueryClientProvider>
);
console.log(screen.getAllByText("Loading...").length, "components are waiting");
console.log((await screen.findAllByText("Book")).length, "components show the book");
// request for 7
// 2 components are waiting
// 2 components show the book
```

- **Strength — Much less code.** Loading, errors, caching and retries are done.
- **Strength — Shared data without effort.** Any component can ask for the same key.
- **Weakness — One more concept.** Keys and freshness need to be understood.
- **Weakness — Not for screen state.** "Is the menu open?" does not belong in this cache.

> **Warning**
>
> `fetch` does not fail for a 404 or 500. Check `if (!res.ok) throw new Error(res.status)` in the `queryFn`, otherwise TanStack Query believes that everything went well.

> **Tip**
>
> Install `@tanstack/react-query-devtools`. It shows every key, its age and its data.

### Questions

1. The list does not show the todo that was just added

```text
useQuery(["todos"]) shows the list. A form sends POST /todos. The server
answers 201, but the list on the screen stays as it was.
```

#### 1. Invalidate After the Mutation **Server stays the source of truth**

The cache does not know that the server changed. After a successful change, you tell it: "everything under this key is old". The list is visible, so it is loaded again at once.

```jsx
// Approach: mutate, then mark the related data as old.
import { QueryClient, QueryClientProvider, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { render, screen, user } from "./lab";

const db = ["read"];
const getTodos = async () => [...db];
const addTodo = async (text) => { db.push(text); };

function Todos() {
    const client = useQueryClient();
    const { data = [] } = useQuery({ queryKey: ["todos"], queryFn: getTodos });
    const add = useMutation({
        mutationFn: addTodo,
        onSuccess: () => client.invalidateQueries({ queryKey: ["todos"] }),
    });
    return <><output>{data.join(", ")}</output><button disabled={add.isPending} onClick={() => add.mutate("buy milk")}>add</button></>;
}

render(<QueryClientProvider client={new QueryClient()}><Todos /></QueryClientProvider>);
await screen.findByText("read");
await user.click(screen.getByRole("button"));
console.log((await screen.findByText(/milk/)).textContent);  // read, buy milk
// Trade-off: one extra request, but the screen shows exactly what the server has.
```

> **Interactive animation:** `q-invalidate`

2. The filter changes, but the old products stay

```text
useQuery({ queryKey: ["products"], queryFn: () => getProducts(category) })
```

#### 1. Put Every Input into the Key **Key = name of the data**

"Products" is not a complete name. "Products of the category books" is. If the function uses a value, the value belongs in the key. Then a new value is a new address, and going back finds the old entry in the cache.

```jsx
// Approach: the key contains everything the function depends on.
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import { render, screen } from "./lab";

const requests = [];
const getProducts = async (category) => { requests.push(category); return `all ${category}`; };

function Products({ category }) {
    const { data } = useQuery({
        queryKey: ["products", { category }],
        queryFn: () => getProducts(category),
        staleTime: 60_000, // one minute counts as fresh
    });
    return <p>{data ?? "Loading..."}</p>;
}

const client = new QueryClient();
const ui = (category) => <QueryClientProvider client={client}><Products category={category} /></QueryClientProvider>;
const { rerender } = render(ui("books"));
await screen.findByText("all books");
rerender(ui("pens"));
await screen.findByText("all pens");
rerender(ui("books")); // comes from the cache
console.log(screen.getByRole("paragraph").textContent, "| requests:", requests);
// all books | requests: [ 'books', 'pens' ]
```

> **Interactive animation:** `q-query-key`

<a id="16-basic-recap"></a>

## 16. Basic Recap

### Theory

You now have the complete everyday toolkit. This page repeats the most important idea of each topic, so you can check yourself in five minutes.

1. **UI = f(state).** Change the data and let React change the page.
2. **Vite** starts, refreshes and builds the project. `VITE_` variables are public.
3. **JSX** is a description made of function calls. Numbers never stand alone on the left of `&&`.
4. **Components** are pure functions. Props go down, function calls go up, and `children` beats many flags.
5. **Keys** are stable IDs, not positions.
6. **`useState`** is a value plus a signal. Hooks stay at the top level.
7. **State is a photo.** Use `c => c + 1` for steps, and copy objects instead of changing them.
8. **One owner per fact.** Lift state to the closest common parent, and calculate everything else.
9. **Forms:** controlled for live feedback, `FormData` for a simple Save.
10. **Refs** are a pocket note, or a handle to a real element.
11. **Effects** connect to the outside world, and every setup has a cleanup.
12. **Custom hooks** share logic, not state.
13. **Context** transports a value, and a **reducer** collects the rules.
14. **Routes** map URLs to components, with layouts around them.
15. **Server data** belongs in a query cache with a complete key.

#### The Questions to Ask in Front of Any Screen

1. Which data can change here? Remove everything you can calculate.
2. Who needs each value? Its owner is the closest common parent.
3. Is it server data? Then it goes into the query cache.
4. Should it survive a reload or be shareable? Then it goes into the URL.
5. What does the screen look like while loading, when empty and on error?

```text
Example 1: Where does it go?

  can be calculated          -> const x = ... while rendering
  comes from the server      -> useQuery
  belongs in a link          -> URL (path or ?search)
  one component needs it     -> useState there
  several components need it -> useState in their common parent
  everybody needs it, rarely changes -> context
  not shown on the screen    -> useRef
```

> **Interactive animation:** `rs-basic-map`

#### You Can Now...

- Start a project with Vite and split a design into components.
- Build interactive screens with lists, conditions and forms.
- Load, show and change server data, including loading and error states.
- Move between pages and protect some of them.
- Explain the five classic beginner bugs: the lonely 0, the index key, the stale count, the mutated array and the missing cleanup.

> **Tip**
>
> Before you go on, build something small without a tutorial: a reading list with search, a detail page and a form. Come back when you feel the first real pain. Advanced explains what is happening there.

> **Key idea**
>
> If you remember only one sentence: find the smallest state, give it one owner, and calculate the rest.

---

<a id="advanced"></a>

## Advanced

Everything behind and around the basics: how React works inside, state and data at scale, design and quality, server rendering with Next.js, and running it all in production. Pick a unit when you need it, or read straight through.

<a id="unit-4"></a>

## Unit 4 — How React Works

Look inside the machine: how React compares, schedules and remembers. With this knowledge the strange cases stop being strange.

---

<a id="17-reconciliation"></a>

## 17. Elements, Fiber & Reconciliation

### Theory

- **Element** `Cheap description, new each render` <!-- good -->
- **Fiber** `Long-lived record per component` <!-- great -->
- **Different Type** `Rebuild the subtree` <!-- bad -->
- **Cost** `O(n) instead of O(n^3)` <!-- great -->

Each render creates a new tree of **elements**, the small objects that JSX produces. React also keeps a second tree that lives for a long time: the **fiber** tree. Each fiber is a record for one component or HTML tag, with its state, its effects and a link to the real page. **Reconciliation** is the work of comparing the new elements with the existing fibers and deciding what to keep, change, add or remove.

1. **Same type, same place: keep.** React keeps the fiber and its state and updates only the props that differ.
2. **Different type: rebuild.** `<div>` becomes `<section>`? React throws away the whole subtree with all its state and builds a new one.
3. **In lists, the key decides.** Items are matched by key, no matter where they moved.
4. **These rules are guesses that are nearly always right.** A perfect comparison of two trees needs about n^3 steps. With these rules it is n.
5. **Two trees at a time.** The *current* tree is on the screen, and React builds a *work in progress* tree beside it. When it is finished, they are swapped.

#### What a Fiber Holds

```text
Example 1: One fiber, simplified

  {
    type: Counter,             which function or tag
    key: null,                 the name tag in lists
    memoizedProps: { step: 1 } props of the last render
    memoizedState: hook 1 -> hook 2 -> null     state, refs, effects
    stateNode: <button>        the real element (only for HTML tags)
    child, sibling, return     links to neighbours: React can stop and continue
    alternate                  the twin in the other tree
  }
```

The links to the neighbours are the reason for the name "fiber". React does not need one long recursive call. It can process one fiber, pause, let the browser work, and continue with the next.

#### The Words People Mix Up

- **Component:** the function you wrote.
- **Element:** the description `{ type, props }` that one render returned.
- **Fiber:** the record that React keeps as long as the component is on the page.
- **DOM node:** the real thing in the browser.

> **Analogy** 🎬
>
> **Picture it — renovating a house from a new plan**
>
> Every evening the architect draws a complete new plan (elements). The builder compares it with the house room by room (fibers). Same room, new colour: paint it. A kitchen where the bathroom was: tear it out and build it new. The builder does not check whether the old bathroom could be moved, because searching would take longer than building.

> **Interactive animation:** `rs-reconcile`

#### When to Use It & How to Approach Problems with It

1. **An input loses its text or focus?** Something above it changed its type or its key.
2. **State survives although it should not?** Same type in the same place. Add a `key`.
3. **To predict React, draw the tree** of types before and after, and put the two on top of each other.

```jsx
import { useState } from "react";
import { render, screen, user } from "./lab";

function Note() {
    const [text, setText] = useState("");
    return <input value={text} onChange={(e) => setText(e.target.value)} />;
}
const Page = ({ Frame, title }) => <Frame title={title}><Note /></Frame>;

const { rerender } = render(<Page Frame="div" title="a" />);
await user.type(screen.getByRole("textbox"), "hello");

rerender(<Page Frame="div" title="b" />);
console.log("other prop:", JSON.stringify(screen.getByRole("textbox").value));  // other prop: "hello"
rerender(<Page Frame="section" title="b" />);
console.log("other type:", JSON.stringify(screen.getByRole("textbox").value));  // other type: ""
```

- **Strength — Fast enough for each key press.** Comparing thousands of small objects takes about a millisecond.
- **Strength — Pausable.** Because of the links between fibers, React can stop in the middle of the tree.
- **Weakness — Guesses can be wrong.** Moving a component to another parent always rebuilds it.
- **Weakness — Not free.** Very large trees still need fewer or smaller renders.

> **Key idea**
>
> React never compares the page. It compares two descriptions and touches the page only where they differ.

> **Interview**
>
> "What is the virtual DOM?" The popular name for the element tree that React compares. Say "elements and fibers", and explain the two rules (type and key). That shows you know the mechanism.

### Questions

1. Predict what React keeps in four changes

```text
A) <b>1</b>        -> <b>2</b>
B) <b>1</b>        -> <i>1</i>
C) <A/><B/>        -> <B/>        (no keys)
D) <A key=a/><B key=b/> -> <B key=b/>
```

#### 1. Write the Comparison Yourself **20 lines, O(n)**

A tiny version makes the rules concrete. It compares two lists of children by key, or by position if there is no key, and reports the work.

```javascript
// Approach: match by key or position, then compare the type.
function diff(oldKids, newKids) {
    const id = (kid, i) => kid.key ?? `#${i}`;
    const old = new Map(oldKids.map((kid, i) => [id(kid, i), kid]));
    const work = newKids.map((kid, i) => {
        const before = old.get(id(kid, i));
        old.delete(id(kid, i));
        if (!before) return `create ${kid.type}`;
        if (before.type !== kid.type) return `replace ${before.type} by ${kid.type}`;
        return before.text === kid.text ? `keep ${kid.type}` : `update text of ${kid.type}`;
    });
    return [...work, ...[...old.values()].map((kid) => `remove ${kid.type}`)];
}

console.log("A", diff([{ type: "b", text: 1 }], [{ type: "b", text: 2 }]));  // A [ 'update text of b' ]
console.log("B", diff([{ type: "b", text: 1 }], [{ type: "i", text: 1 }]));  // B [ 'replace b by i' ]
console.log("C", diff([{ type: "A" }, { type: "B" }], [{ type: "B" }]));
// C [ 'replace A by B', 'remove B' ]
console.log("D", diff([{ type: "A", key: "a" }, { type: "B", key: "b" }], [{ type: "B", key: "b" }]));
// D [ 'keep B', 'remove A' ]
// Time: one visit per child. In C, B is rebuilt and loses its state. In D it is kept.
```

> **Interactive animation:** `q-diff-four`

2. The input loses the focus after every letter

```text
function Page() {
    const [text, setText] = useState("");
    const Field = () => <input value={text} onChange={...} />;   // defined inside
    return <Field />;
}
```

#### 1. See the New Type **Rebuilt on each key**

`Field` is a new function in every render. For React that is a new *type*, so rule 2 applies: remove the old input and build a new one. The new input has no focus.

```jsx
// Approach: check whether the element on the page is still the same one.
import { useState } from "react";
import { render, screen, user, cleanup } from "./lab";

const Input = ({ text, onText }) => <input value={text} onChange={(e) => onText(e.target.value)} />;

function Broken() {
    const [text, setText] = useState("");
    const Field = () => <Input text={text} onText={setText} />;
    return <Field />;
}
function Fixed() {
    const [text, setText] = useState("");
    return <Input text={text} onText={setText} />;
}

for (const Page of [Broken, Fixed]) {
    render(<Page />);
    const before = screen.getByRole("textbox");
    await user.type(before, "hello");
    const after = screen.getByRole("textbox");
    console.log(`${Page.name}: text "${after.value}", same element: ${before === after}`);
    cleanup();
}
// Broken: text "h", same element: false
// Fixed: text "hello", same element: true
// Rule: define components at the top level of the file, never inside another component.
```

> **Interactive animation:** `q-inner-component`

3. Why does this toggle throw away the video position?

```text
{wide ? <div className="wide"><Player /></div> : <Player />}
```

#### 1. Keep the Shape of the Tree Stable **Change props, not structure**

Draw both trees. In one, `Player` is the child of a `div`. In the other it stands alone. Different parent, so rebuild. Keep the `div` in both cases and change only its class.

```jsx
// Approach: count how often Player is built.
import { useEffect } from "react";
import { render, cleanup } from "./lab";

let built = 0;
function Player() { useEffect(() => { built++; }, []); return <video />; }

const Structure = ({ wide }) => (wide ? <div className="wide"><Player /></div> : <Player />);
const PropOnly = ({ wide }) => <div className={wide ? "wide" : "small"}><Player /></div>;

for (const View of [Structure, PropOnly]) {
    built = 0;
    const { rerender } = render(<View wide={false} />);
    for (const wide of [true, false, true]) rerender(<View wide={wide} />);
    console.log(View.name, "built the player", built, "time(s)");
    cleanup();
}
// Structure built the player 4 time(s)
// PropOnly built the player 1 time(s)
// Trade-off: one extra div in the page, and the video plays on.
```

> **Interactive animation:** `q-stable-shape`

<a id="18-render-commit"></a>

## 18. Render & Commit: Phases, Lanes & Scheduling

### Theory

- **Render Phase** `Calls components, may be repeated` <!-- ok -->
- **Commit Phase** `Changes the page, never interrupted` <!-- great -->
- **Lanes** `Priorities of updates` <!-- good -->
- **Time Slice** `About 5 ms` <!-- good -->

Every update goes through two phases. In the **render phase** React calls your components and compares the results. It only calculates, so it can be paused, repeated or thrown away. In the **commit phase** React changes the page and runs effects. That happens in one go, so the user never sees half an update.

1. **"Render" does not mean "page changed".** It means "your function was called". Often nothing on the page changes.
2. **A render starts for one of three reasons:** its own state changed, its parent rendered, or a context it reads changed.
3. **Commit has a fixed order:** change the page, run `useLayoutEffect`, let the browser paint, run `useEffect`.
4. **Updates have priorities, called lanes.** A click is urgent. An update inside `startTransition` is not.
5. **Urgent work overtakes.** React can pause a big background render, handle a key press, and start the background work again.

#### Follow One Update

```text
Example 1: From setState to pixels

  setState -> schedule (lane) -> RENDER PHASE           -> COMMIT PHASE
                                 call components           change the DOM
                                 compare                   useLayoutEffect
                                 collect the changes       ---- browser paints ----
                                 (can be interrupted)      useEffect
```

#### What the Phases Mean for Your Code

- Rendering must be pure, because React may call you twice or throw the result away.
- Measure elements in `useLayoutEffect`: the page is ready, and the user has not seen it yet.
- Everything else goes into `useEffect`, so it does not delay the paint.

> **Analogy** 🎬
>
> **Picture it — writing and printing a newspaper**
>
> In the render phase the editors write drafts. They may stop, start again, or throw a page away when breaking news arrives. The commit is the printing press: once it runs, the whole edition is printed. No reader ever sees half a page.

> **Interactive animation:** `rs-two-phases`

#### When to Use It & How to Approach Problems with It

1. **The page flickers after it appears?** An effect changes the layout after painting. Move it to `useLayoutEffect`.
2. **"Why did this render?"** Go through the three reasons. The React DevTools Profiler shows them too.
3. **Typing feels slow?** An urgent update does too much work. Mark the heavy part as a transition ([topic 23](#23-concurrent)).

```jsx
import { useEffect, useLayoutEffect, useState } from "react";
import { render, screen, user } from "./lab";

function Child({ n }) {
    console.log("  render child", n);
    useLayoutEffect(() => {
        console.log("  layout effect", n, "| page says", document.querySelector("b").textContent);
        return () => console.log("  layout cleanup", n);
    }, [n]);
    useEffect(() => { console.log("  effect", n); }, [n]);
    return <b>{n}</b>;
}
function Parent() {
    const [n, setN] = useState(1);
    console.log("render parent");
    return <button onClick={() => setN(2)}><Child n={n} /></button>;
}

render(<Parent />);
console.log("--- click ---");
await user.click(screen.getByRole("button"));
// render parent
//   render child 1
//   layout effect 1 | page says 1
//   effect 1
// --- click ---
// render parent
//   render child 2
//   layout cleanup 1
//   layout effect 2 | page says 2
//   effect 2
```

- **Strength — Consistent pages.** All changes of one update appear together.
- **Strength — Responsive.** Urgent input does not have to wait for a big list.
- **Weakness — Impure components break.** Side effects while rendering run too often or for nothing.
- **Weakness — Harder to follow.** The number of calls to your function is not the number of updates on the screen.

> **Warning**
>
> `useLayoutEffect` blocks the browser from painting. Slow code in it makes the whole page feel slow.

### Questions

1. A parent renders. Do all children render too?

```text
<Parent> has a counter in its state and shows <Heavy /> as a child.
Heavy has no props. Does it render on each click?
```

#### 1. Children Created Inside **Render every time**

Yes. `Parent` runs, creates a new `<Heavy />` element, and React calls `Heavy` again. React does not check whether the props are equal unless you ask for it.

```jsx
// Approach: count the calls.
import { useState } from "react";
import { render, screen, user } from "./lab";

let calls = 0;
const Heavy = () => { calls++; return <p>heavy</p>; };
function Parent() {
    const [n, setN] = useState(0);
    return <div><button onClick={() => setN(n + 1)}>{n}</button><Heavy /></div>;
}

render(<Parent />);
for (let i = 0; i < 3; i++) await user.click(screen.getByRole("button"));
console.log("Heavy was called", calls, "times");  // Heavy was called 4 times
```

#### 2. Children Passed from Outside **Rendered once**

If the element comes in as `children`, it was created by someone who did not render. It is the *same object* as before, and React skips it. This is a free optimisation: move the state down, or pass the heavy part in.

```jsx
// Approach: the component with the state does not create the heavy element.
import { useState } from "react";
import { render, screen, user } from "./lab";

let calls = 0;
const Heavy = () => { calls++; return <p>heavy</p>; };
function Counter({ children }) {
    const [n, setN] = useState(0);
    return <div><button onClick={() => setN(n + 1)}>{n}</button>{children}</div>;
}

render(<Counter><Heavy /></Counter>);
for (let i = 0; i < 3; i++) await user.click(screen.getByRole("button"));
console.log("Heavy was called", calls, "time");  // Heavy was called 1 time
// Trade-off: only possible when the child does not need the state.
```

> **Interactive animation:** `q-who-renders`

2. A tooltip jumps: first in the wrong place, then in the right one

```text
useEffect(() => { setTop(measure(ref.current)); }, []);
```

#### 1. Measure Before Painting **useLayoutEffect**

Look at the order: commit, paint, effect. With `useEffect` the user sees the first, wrong position. `useLayoutEffect` runs between commit and paint. If it sets a state, React renders again *before* the browser paints.

```jsx
// Approach: a MutationObserver reports what the page contains between two tasks.
import { useEffect, useLayoutEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { sleep } from "./lab";

globalThis.IS_REACT_ACT_ENVIRONMENT = false; // schedule like in a real browser

function useTop(effect) {
    const [top, setTop] = useState(0);
    effect(() => setTop(40), []); // 40 stands for the measured position
    return top;
}
const EffectTip = () => <p title={`top ${useTop(useEffect)}`} />;
const LayoutTip = () => <p title={`top ${useTop(useLayoutEffect)}`} />;

for (const Tip of [EffectTip, LayoutTip]) {
    const seen = new Set();
    const box = document.createElement("div");
    new MutationObserver(() => seen.add(box.innerHTML)).observe(box, { childList: true, subtree: true, attributes: true });
    createRoot(box).render(<Tip />);
    await sleep(80);
    console.log(Tip.name, [...seen]);
}
// EffectTip [ '<p title="top 0"></p>', '<p title="top 40"></p>' ]
// LayoutTip [ '<p title="top 40"></p>' ]
```

> **Interactive animation:** `q-tooltip-jump`

3. Put these updates in order of urgency

```text
a) letter typed into an input    b) 5,000 filtered rows below it
c) data arrives for a hidden tab d) a click opens a menu
```

#### 1. Think in Lanes **Urgent, transition, idle**

Ask: "Does the user wait for a direct answer from this?" A key press or a click must react at once, or the app feels broken. Results may come a moment later. React stores the answer as a lane, one bit in a number, so it can compare many updates quickly.

```javascript
// Approach: a tiny scheduler that always takes the most urgent lane.
const LANES = { sync: 0b0001, transition: 0b0100, idle: 0b1000 };
let pending = 0;
const names = {};
const schedule = (lane, name) => { pending |= LANES[lane]; (names[lane] ??= []).push(name); };

schedule("transition", "filter 5000 rows");
schedule("sync", "show typed letter");
schedule("idle", "prepare hidden tab");
schedule("sync", "open menu");

while (pending) {
    const next = pending & -pending;              // the lowest bit = the most urgent lane
    const lane = Object.keys(LANES).find((k) => LANES[k] === next);
    console.log(lane.padEnd(10), names[lane]);    // all updates of one lane are rendered together
    pending &= ~next;
}
// sync       [ 'show typed letter', 'open menu' ]
// transition [ 'filter 5000 rows' ]
// idle       [ 'prepare hidden tab' ]
// Trade-off: a low lane could wait for ever, so React lets old updates expire and then runs them.
```

> **Interactive animation:** `q-lanes`

<a id="19-mini-react"></a>

## 19. How Hooks Work: Build a Mini React

### Theory

- **Hooks Are** `A list per component` <!-- great -->
- **Found By** `Call order` <!-- great -->
- **Therefore** `No hooks in conditions` <!-- ok -->
- **Size** `About 40 lines` <!-- good -->

Hooks look like magic, because a function seems to remember things. The trick is simple. React keeps a **list** for each component. The first hook call uses entry 0, the second one entry 1, and so on. At the start of each render, the counter goes back to 0. In this topic you build that yourself.

1. **Before calling your component,** React notes which fiber is being rendered and sets the hook counter to 0.
2. **Each hook takes the next entry.** On the first render it creates it.
3. **`setState` changes the entry and schedules a render.**
4. **`useEffect` stores its list of values** and compares it with the new one next time.
5. **The names of your variables do not matter.** React knows only "the third hook". So the order must never change.

```text
Example 1: The hook list of one component

  function Profile() {                      entry
    const [name] = useState("Ann");          0   { state: "Ann" }
    const [age] = useState(30);              1   { state: 30 }
    useEffect(save, [name]);                 2   { deps: ["Ann"], cleanup }
  }

  Skip the first call once, and "age" would read entry 0: "Ann".
```

> **Analogy** 🎬
>
> **Picture it — a cloakroom without numbers**
>
> You hand in your things always in the same order: coat, hat, umbrella. The staff put them on hooks 1, 2 and 3. When you come back and ask in the same order, you get the right things. If you skip the hat one day, you get the hat when you ask for the umbrella.

> **Interactive animation:** `rs-hook-list`

#### When to Use It & How to Approach Problems with It

1. **"Rendered fewer hooks than expected"?** There is an early `return` or an `if` before a hook.
2. **Need a hook only sometimes?** Call it always and put the condition inside, or move it into its own component.
3. **`use()` is the exception.** It does not use the list, so it may stand inside conditions ([topic 24](#24-suspense)).

```javascript
// A mini React in the terminal: state, effects and a render loop.
let hooks = [], cursor = 0, Root = null, scheduled = false;

function useState(initial) {
    const i = cursor++;
    hooks[i] ??= { state: initial };
    const setState = (next) => {
        const value = typeof next === "function" ? next(hooks[i].state) : next;
        if (Object.is(value, hooks[i].state)) return;      // nothing changed: no render
        hooks[i].state = value;
        if (!scheduled) { scheduled = true; queueMicrotask(renderRoot); } // batching
    };
    return [hooks[i].state, setState];
}

function useEffect(setup, deps) {
    const i = cursor++;
    const old = hooks[i];
    const changed = !old || !deps || deps.some((d, k) => !Object.is(d, old.deps[k]));
    hooks[i] = { deps, cleanup: old?.cleanup, run: changed ? setup : null };
}

function renderRoot() {
    scheduled = false;
    cursor = 0;                                            // start again at entry 0
    console.log("screen:", Root());                        // render + "commit"
    for (const h of hooks) if (h.run) { h.cleanup?.(); h.cleanup = h.run(); h.run = null; }
}

let click;
Root = function Counter() {
    const [count, setCount] = useState(0);
    useEffect(() => { console.log("effect for", count); return () => console.log("cleanup for", count); }, [count]);
    click = () => { setCount((c) => c + 1); setCount((c) => c + 1); };
    return `count is ${count}`;
};

renderRoot();
click();
await null; // let the microtask run
// screen: count is 0
// effect for 0
// screen: count is 2
// cleanup for 0
// effect for 2
```

- **Strength — Tiny and fast.** No names, no lookups, only a counter.
- **Strength — Composable.** A custom hook simply uses the next entries of the calling component.
- **Weakness — Order matters.** The rule must be learned and checked by a linter.
- **Weakness — Invisible.** Nothing in the code shows that a list exists.

> **Key idea**
>
> State does not live in your function. It lives in a list next to it, and your function reads that list in the same order every time.

### Questions

1. Show what goes wrong with a hook inside an `if`

```text
if (loggedIn) { const [name] = useState("Ann"); }
const [age] = useState(30);
```

#### 1. Break the Mini Version **Entries shift by one**

Real React stops with an error. The mini version does not check, so you can watch the mix-up. Write the entries on paper for both renders and compare.

```javascript
// Approach: the same list, but one call is skipped in the second render.
const hooks = [];
let cursor = 0;
const useState = (initial) => { hooks[cursor] ??= initial; return hooks[cursor++]; };

function Profile(loggedIn) {
    cursor = 0;
    const name = loggedIn ? useState("Ann") : "guest";
    const age = useState(30);
    return `${name} is ${age}`;
}

console.log(Profile(true));  // Ann is 30
console.log(Profile(false));  // guest is Ann
console.log("entries:", hooks);  // entries: [ 'Ann', 30 ]
// Fix: call the hook first, then decide what to do with its value.
```

> **Interactive animation:** `q-hook-in-if`

2. Which error does the real React show?

#### 1. Provoke It **"Rendered fewer hooks"**

React counts the entries that were used. If the number differs from the last render, it stops, because continuing would hand out wrong values. Early returns are the usual reason.

```jsx
// Approach: an early return before the second hook.
import { useState } from "react";
import { render } from "./lab";

function Profile({ user }) {
    const [open] = useState(false);
    if (!user) return <p>Please log in</p>;
    const [tab] = useState("info");
    return <p>{user} {tab} {String(open)}</p>;
}

const { rerender } = render(<Profile user="Ann" />);
try {
    rerender(<Profile user={null} />);
} catch (error) {
    console.log(error.message);
    // Rendered fewer hooks than expected. This may be caused by an accidental early return statement.
}
// Fix: move all hooks above the first return.
```

3. Add `useMemo` and `useRef` to the mini React

#### 1. Reuse What Is There **2 short functions**

Both are special cases of "remember something in my entry". `useRef` keeps one object for ever. `useMemo` keeps a value together with the list it was made from, and calculates again when the list differs.

```javascript
// Approach: one entry per call, exactly like useState.
let hooks = [], cursor = 0;
const useRef = (initial) => (hooks[cursor] ??= { current: initial }, hooks[cursor++]);
function useMemo(create, deps) {
    const old = hooks[cursor];
    const same = old && deps.every((d, i) => Object.is(d, old.deps[i]));
    hooks[cursor] = same ? old : { value: create(), deps };
    return hooks[cursor++].value;
}

function Report(items, title) {
    cursor = 0;
    const renders = useRef(0);
    renders.current++; // fine in this toy; in real React do this in an effect
    const total = useMemo(() => { console.log("  calculating"); return items.reduce((a, b) => a + b, 0); }, [items]);
    return `${title}: ${total} (render ${renders.current})`;
}

const items = [1, 2, 3];
console.log(Report(items, "A"));
console.log(Report(items, "B")); // same array: remembered
console.log(Report([4, 5], "B")); // new array: calculated again
//   calculating
// A: 6 (render 1)
// B: 6 (render 2)
//   calculating
// B: 9 (render 3)
// useCallback(fn, deps) is just useMemo(() => fn, deps).
```

> **Interactive animation:** `q-mini-memo`

<a id="20-state-identity"></a>

## 20. State Identity: Preserving & Resetting

### Theory

- **Identity** `Type + position + key` <!-- great -->
- **Reset** `Change the key` <!-- great -->
- **Keep Hidden** `Activity or lift up` <!-- good -->
- **Anti-Pattern** `Effect that resets state` <!-- bad -->

State does not belong to the JSX you write. It belongs to a **place in the tree**. React asks: "Is there the same type at the same position with the same key?" If so, the state stays. If not, it is gone. When you know this rule, you can keep state or throw it away on purpose.

1. **Same place, same type: state is kept**, even if all props are different.
2. **Another type or key: state is lost**, together with everything below it.
3. **Removed from the tree: state is lost.** `{open && <Panel />}` forgets everything when closed.
4. **`false` and `null` count as places.** `{a && <X />}{b && <Y />}` has two places, whatever is shown.
5. **`key` works outside of lists too.** It is the cleanest way to say "this is a different thing now".

```text
Example 1: One place or two places?

  {isAnn ? <Score name="Ann" /> : <Score name="Bob" />}
  -> one place, same type: Bob inherits Ann's score

  {isAnn && <Score name="Ann" />}
  {!isAnn && <Score name="Bob" />}
  -> two places: each starts at 0

  {isAnn ? <Score key="ann" .../> : <Score key="bob" .../>}
  -> one place, two keys: each starts at 0
```

> **Analogy** 🎬
>
> **Picture it — seats in a theatre**
>
> React remembers the seat, not the face. If Bob sits down on Ann's seat, the staff hand him Ann's coat. A `key` is a name on the ticket: "This is another person, please start again".

> **Interactive animation:** `rs-identity`

#### When to Use It & How to Approach Problems with It

1. **A form shows the values of the previous record?** Put `key={record.id}` on the form.
2. **You write `useEffect(() => setX(initial), [prop])`?** Use a key instead. The effect shows the old value for one frame.
3. **State must survive hiding?** Move it to the parent, or hide with `<Activity>` ([topic 26](#26-activity-transitions)).

```jsx
import { useState } from "react";
import { render, screen, user } from "./lab";

function Draft({ to }) {
    const [text, setText] = useState("");
    return <input aria-label={to} value={text} onChange={(e) => setText(e.target.value)} />;
}
const Chat = ({ to, keyed }) => (keyed ? <Draft key={to} to={to} /> : <Draft to={to} />);

const { rerender } = render(<Chat to="Ann" />);
await user.type(screen.getByRole("textbox"), "I love you");
rerender(<Chat to="Boss" />);
console.log("no key:  ", screen.getByLabelText("Boss").value);  // no key:   I love you

rerender(<Chat to="Ann" keyed />);
await user.type(screen.getByRole("textbox"), "I love you");
rerender(<Chat to="Boss" keyed />);
console.log("with key:", JSON.stringify(screen.getByLabelText("Boss").value));  // with key: ""
```

- **Strength — A reset without code.** One prop replaces an effect and five setters.
- **Strength — Nothing is forgotten.** All state below the key is new, also in components you did not write.
- **Weakness — Everything is rebuilt.** For a big subtree with maps or videos this is expensive.
- **Weakness — Easy to do by accident.** A changing key resets state on every render.

> **Tip**
>
> Read `key` as "identity". `key={user.id}` says: "this form *is* the form of that user".

### Questions

1. The edit form keeps the data of the previous customer

```text
function EditForm({ customer }) {
    const [name, setName] = useState(customer.name);
```

#### 1. Sync with an Effect **1 wrong frame, easy to forget a field**

`useState(customer.name)` reads its argument only once. The first idea is to copy the new prop in an effect. It works, but the wrong name is rendered once, and each new field needs another line.

```jsx
// Approach: log what every render would show.
import { useEffect, useState } from "react";
import { render } from "./lab";

function EditForm({ customer }) {
    const [name, setName] = useState(customer.name);
    useEffect(() => setName(customer.name), [customer.id]);
    console.log(`customer ${customer.id} shows "${name}"`);
    return <input value={name} onChange={(e) => setName(e.target.value)} />;
}

const { rerender } = render(<EditForm customer={{ id: 1, name: "Ann" }} />);
rerender(<EditForm customer={{ id: 2, name: "Bob" }} />);
// customer 1 shows "Ann"
// customer 2 shows "Ann"
// customer 2 shows "Bob"
```

#### 2. Give the Form a Key **0 wrong frames**

Another customer is another form. Say so with the key, and `useState(customer.name)` runs again, because it is a new component.

```jsx
// Approach: identity instead of synchronisation.
import { useState } from "react";
import { render } from "./lab";

function EditForm({ customer }) {
    const [name, setName] = useState(customer.name);
    console.log(`customer ${customer.id} shows "${name}"`);
    return <input value={name} onChange={(e) => setName(e.target.value)} />;
}
const Page = ({ customer }) => <EditForm key={customer.id} customer={customer} />;

const { rerender } = render(<Page customer={{ id: 1, name: "Ann" }} />);
rerender(<Page customer={{ id: 2, name: "Bob" }} />);
// customer 1 shows "Ann"
// customer 2 shows "Bob"
// Trade-off: the inputs are rebuilt, so the focus is lost. For another customer this is what you want.
```

> **Interactive animation:** `q-edit-form`

2. Closing and opening a panel loses the text. Name three ways to keep it

#### 1. Compare the Three **Lift, hide or store**

First: the state lives in the parent, which stays on the page. Second: `<Activity mode="hidden">` keeps the component but takes it out of view. Third: the text lives outside React, for example in the URL or a store. Choose by asking *who else* needs it.

```jsx
// Approach: hide with Activity and check that the text survives.
import { Activity, useState } from "react";
import { render, screen, user } from "./lab";

const Panel = () => <textarea aria-label="note" />;
function App({ keep }) {
    const [open, setOpen] = useState(true);
    return (
        <>
            <button onClick={() => setOpen(!open)}>toggle</button>
            {keep ? <Activity mode={open ? "visible" : "hidden"}><Panel /></Activity> : open && <Panel />}
        </>
    );
}

for (const keep of [false, true]) {
    const { unmount } = render(<App keep={keep} />);
    await user.type(screen.getByLabelText("note"), "draft");
    await user.click(screen.getByText("toggle"));
    await user.click(screen.getByText("toggle"));
    console.log(keep ? "Activity:   " : "conditional:", JSON.stringify(screen.getByLabelText("note").value));
    unmount();
}
// conditional: ""
// Activity:    "draft"
// Trade-off: Activity keeps memory in use. Lifting keeps only the value you choose.
```

> **Interactive animation:** `q-keep-draft`

<a id="21-effects-depth"></a>

## 21. Effects in Depth: Timing, Races & useEffectEvent

### Theory

- **Race** `Old answer overwrites new one` <!-- bad -->
- **Cure** `AbortController or ignore flag` <!-- great -->
- **useEffectEvent** `Read the latest, do not re-run` <!-- great -->
- **Strict Mode** `Setup, cleanup, setup` <!-- good -->

[topic 11](#11-effects) taught setup and cleanup. This topic covers what goes wrong in real projects: answers that arrive in the wrong order, effects that see old values, and effects that run too often because of one value they only want to *read*.

1. **Every render has its own effect** with its own values. An effect started in render 3 sees the state of render 3 for ever.
2. **Requests can overtake each other.** The answer for "re" may arrive after the answer for "react".
3. **`useEffectEvent` separates two roles:** values that should *start* the effect again, and values it only wants to *read*.
4. **An effect event is not a dependency.** Do not put it into the list, and call it only from effects of the same component.
5. **Do not remove a value from the list to stop a re-run.** That creates a stale value, a bug you see much later.

#### The Three Classic Bugs

- **Race:** no cleanup for a request. The slowest answer wins.
- **Stale closure:** an interval with an empty list counts from 0 to 1 and then stays there.
- **Over-reaction:** the chat reconnects because the *theme* changed.

```text
Example 1: A race

  type "re"     request 1 -------------------------------> answer 1 (slow)
  type "react"       request 2 ------> answer 2
                                        ^ correct           ^ overwrites it: WRONG

  with cleanup: starting request 2 cancels request 1
```

> **Analogy** 🎬
>
> **Picture it — two waiters with one table**
>
> You order soup, change your mind and order pasta. Two waiters are now on their way. If the soup waiter is slower, soup lands on the table last and covers the pasta. The cleanup calls after the first waiter: "Forget the soup!".

> **Interactive animation:** `rs-race`

#### When to Use It & How to Approach Problems with It

1. **Any request in an effect needs a cleanup.** Better: let TanStack Query do it.
2. **For each value in the list ask:** "Should a change of this start everything again?" If not, read it in an effect event.
3. **StrictMode shows a problem?** Do not switch it off. It shows today what users would see next month.

```jsx
import { useEffect, useEffectEvent } from "react";
import { render } from "./lab";

function Chat({ room, theme }) {
    const onConnected = useEffectEvent(() => console.log(`toast in ${theme} colours`)); // reads the latest theme

    useEffect(() => {
        console.log("connect", room);
        onConnected();
        return () => console.log("disconnect", room);
    }, [room]); // only the room starts it again

    return null;
}

const { rerender } = render(<Chat room="music" theme="light" />);
rerender(<Chat room="music" theme="dark" />);
console.log("theme changed: nothing happened");
rerender(<Chat room="travel" theme="dark" />);
// connect music
// toast in light colours
// theme changed: nothing happened
// disconnect music
// connect travel
// toast in dark colours
```

- **Strength — Exact control.** You decide which values restart the effect and which are only read.
- **Strength — The linter stays on your side.** No more disabled rules.
- **Weakness — Restricted use.** An effect event may not be passed to other components.
- **Weakness — More to know than a library asks for.** For data, a query library is nearly always better.

> **Warning**
>
> `// eslint-disable-next-line react-hooks/exhaustive-deps` is almost always a hidden bug. When you see it, ask which value is stale.

### Questions

1. Fast typing shows results for the wrong search

```text
useEffect(() => { search(query).then(setResults); }, [query]);
"re" takes 40 ms, "react" takes 10 ms.
```

#### 1. Ignore Old Answers **1 flag**

Each run of the effect has its own `ignore` variable. The cleanup sets the one of the *old* run. When the late answer arrives, it sees that nobody is waiting for it any more.

```jsx
// Approach: the slow answer arrives last. Who wins?
import { useEffect, useState } from "react";
import { render, act, sleep } from "./lab";

const search = async (q) => { await sleep(q === "re" ? 40 : 10); return `results for ${q}`; };

function Results({ query, safe }) {
    const [text, setText] = useState("");
    useEffect(() => {
        let ignore = false;
        search(query).then((t) => { if (!ignore) setText(t); });
        return () => { ignore = safe; };
    }, [query, safe]);
    return <p>{text}</p>;
}

for (const safe of [false, true]) {
    const { container, rerender, unmount } = render(<Results query="re" safe={safe} />);
    rerender(<Results query="react" safe={safe} />);
    await act(() => sleep(60));
    console.log(safe ? "with flag:   " : "without flag:", container.textContent);
    unmount();
}
// without flag: results for re
// with flag:    results for react
// Trade-off: the answer is ignored, but the server has still done the work.
```

#### 2. Cancel the Request **AbortController**

Go one step further and stop the request itself. `fetch` accepts a `signal`. When you abort, it fails with an `AbortError`, which you ignore on purpose.

```javascript
// Approach: one controller per run, abort() in the cleanup.
import { setTimeout as wait } from "node:timers/promises"; // accepts a signal, like fetch

async function search(query, signal) {
    await wait(query === "re" ? 40 : 10, null, { signal });
    return `results for ${query}`;
}

function startEffect(query) { // what useEffect would do
    const controller = new AbortController();
    search(query, controller.signal)
        .then((text) => console.log("show", text))
        .catch((e) => { if (e.name === "AbortError") console.log("cancelled", query); else throw e; });
    return () => controller.abort();
}

const cleanup = startEffect("re");
cleanup();
startEffect("react");
await wait(60);
// cancelled re
// show results for react
// Trade-off: saves work for the server and the network, needs a function that understands signals.
```

> **Interactive animation:** `q-ignore-flag`

2. The interval counts to 1 and stops

```text
useEffect(() => {
    const id = setInterval(() => setCount(count + 1), 1000);
    return () => clearInterval(id);
}, []);
```

#### 1. Find the Old Photo **The first render for ever**

The effect ran once, after the first render. The function inside holds the photo of that render, where `count` is 0. Each second it says "set it to 1". The updater function does not need the photo.

```jsx
// Approach: compare the version with the photo and the version with the updater.
import { useEffect, useState } from "react";
import { render, act, sleep } from "./lab";

function Stale() {
    const [count, setCount] = useState(0);
    useEffect(() => {
        const id = setInterval(() => setCount(count + 1), 10);
        return () => clearInterval(id);
    }, []);
    return count;
}
function Fresh() {
    const [count, setCount] = useState(0);
    useEffect(() => {
        const id = setInterval(() => setCount((c) => c + 1), 10);
        return () => clearInterval(id);
    }, []);
    return count;
}

const a = render(<Stale />), b = render(<Fresh />);
await act(() => sleep(100));
console.log("stale:", a.container.textContent, "| fresh is higher than 3:", Number(b.container.textContent) > 3);
// stale: 1 | fresh is higher than 3: true
```

> **Interactive animation:** `q-stale-interval`

3. Analytics: log each page view with the current cart size, but not each cart change

```text
useEffect(() => { log(url, cart.length); }, [url, cart.length]);
Adding an item to the cart is counted as a page view.
```

#### 1. Read the Cart in an Effect Event **1 log per page**

Two values, two roles. `url` is the reason for the log. `cart.length` is only extra information. Put the second role into an effect event.

```jsx
// Approach: the reason stays in the list, the extra goes into the event.
import { useEffect, useEffectEvent } from "react";
import { render } from "./lab";

function usePageView(url, items) {
    const onVisit = useEffectEvent((visited) => console.log(`visit ${visited} with ${items} items`));
    useEffect(() => { onVisit(url); }, [url]);
}
const Page = ({ url, items }) => usePageView(url, items);

const { rerender } = render(<Page url="/books" items={0} />);
rerender(<Page url="/books" items={1} />);
rerender(<Page url="/books" items={2} />);
rerender(<Page url="/checkout" items={2} />);
// visit /books with 0 items
// visit /checkout with 2 items
// Notice: url is passed as an argument, so the event reports exactly the page that caused it.
```

> **Interactive animation:** `q-page-view`

<a id="22-memo-compiler"></a>

## 22. Memoisation & the React Compiler

### Theory

- **memo** `Skip if props are equal` <!-- good -->
- **useMemo / useCallback** `Keep a value / a function` <!-- ok -->
- **React Compiler** `Does all three for you` <!-- great -->
- **First Step** `Measure` <!-- great -->

A render is usually cheap. When it is not, you can tell React to reuse an old result. This is called **memoisation**. By hand you use `memo` for components, `useMemo` for values and `useCallback` for functions. The **React Compiler** (version 1.0) reads your components while building and adds this for you, more precisely than most people do by hand.

1. **`memo(Component)`** skips the render when all props are equal to the last ones, compared with `Object.is`.
2. **A new object, array or function is never equal.** `<Row style={{}} />` breaks `memo` every time.
3. **`useMemo(() => value, [deps])`** keeps a value until a dependency changes.
4. **`useCallback(fn, [deps])`** keeps the function itself.
5. **The three work only as a team.** `memo` without stable props does nothing.
6. **The compiler needs pure components.** Code that breaks the rules of React is skipped, not optimised.

#### Turning the Compiler On

```javascript
// vite.config.js (plugin-react 6 and later)
import { defineConfig } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";

export default defineConfig({
    plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
});
```

In Next.js set `reactCompiler: true` in `next.config.js` and install `babel-plugin-react-compiler`. The rules from `eslint-plugin-react-hooks` tell you which components the compiler cannot handle.

```text
Example 1: What stops memo from working

  <Row item={item} onSelect={() => select(item.id)} />
        same object    a new function in every render  -> memo: "props differ" -> render

  With useCallback or the compiler: the same function -> memo: "equal" -> skip
```

> **Analogy** 🎬
>
> **Picture it — a translator with a notebook**
>
> A translator writes difficult sentences into a notebook. If exactly the same sentence comes again, they read out the old translation. But each lookup costs a moment too. For "good morning" the notebook is slower than simply translating it.

> **Interactive animation:** `rs-memo`

#### When to Use It & How to Approach Problems with It

1. **New project?** Turn the compiler on and write simple code without `useMemo`.
2. **Old project?** Measure with the Profiler first ([topic 49](#49-performance)). Optimise only what is really slow.
3. **Try structure before memoisation.** Move state down, or pass `children` ([topic 18](#18-render-commit)). It costs nothing.
4. **Never rely on it for correctness.** Your app must work if React throws the remembered value away.

```jsx
import { memo, useCallback, useState } from "react";
import { render, screen, user } from "./lab";

const Row = memo(function Row({ name, onPick }) {
    console.log("  render", name, onPick ? "with a function" : "");
    return <li onClick={onPick}>{name}</li>;
});

function List() {
    const [n, setN] = useState(0);
    const stable = useCallback(() => {}, []);
    return (
        <ul>
            <button onClick={() => setN(n + 1)}>{n}</button>
            <Row name="plain" />
            <Row name="new function" onPick={() => {}} />
            <Row name="stable function" onPick={stable} />
        </ul>
    );
}

render(<List />);
console.log("click");
await user.click(screen.getByRole("button"));
//   render plain
//   render new function with a function
//   render stable function with a function
// click
//   render new function with a function
```

- **Strength — Skips real work.** Long lists, charts and tables can become many times faster.
- **Strength — With the compiler it is free.** No extra code and no forgotten dependency.
- **Weakness — By hand it clutters the code.** And one inline object makes it useless.
- **Weakness — It costs memory and comparisons.** For small components this is slower than rendering.

> **Key idea**
>
> First make the render smaller, then make it rarer, and only then remember its result.

> **Interview**
>
> "Do we still need useMemo?" With the compiler, rarely. It remains useful as an explicit promise, for example when a value is a dependency of an effect.

### Questions

1. `memo` is there, but the row still renders. Find the reason

```text
const Row = memo(({ user, style, onOpen }) => ...);
<Row user={user} style={{ color: "red" }} onOpen={() => open(user.id)} />
```

#### 1. Compare the Props One by One **2 culprits**

Do what `memo` does: go through the props and ask "the same reference as last time?". You can even let the computer do it, with a small debugging hook.

```javascript
// Approach: write the comparison of memo and let it name the guilty props.
const render = (user) => ({ user, style: { color: "red" }, onOpen: () => user.id });

const user = { id: 1 };
const before = render(user), after = render(user);
for (const name of Object.keys(after)) {
    console.log(name.padEnd(7), Object.is(before[name], after[name]) ? "equal" : "DIFFERENT -> render");
}
// user    equal
// style   DIFFERENT -> render
// onOpen  DIFFERENT -> render

const redText = { color: "red" }; // fix 1: constants live outside the component
const again = [user, user].map((u) => ({ user: u, style: redText }));
console.log("style after the fix:", Object.is(again[0].style, again[1].style));
// style after the fix: true
// Fix 2: useCallback, or pass onOpen={open} and let Row call it with its id.
```

> **Interactive animation:** `q-memo-props`

2. Same code, with and without the compiler

```text
A list with a filter. The parent has a second state, a clock, that ticks.
Does the list render on every tick?
```

#### 1. Without Compiler **Renders on every tick**

This is normal code. The tick changes the state of `App`, so `App` and everything it creates renders.

```jsx
// Approach: tick twice and count.
import { useState } from "react";
import { render, screen, user } from "./lab";

function List({ items }) {
    console.log("  render List");
    return <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>;
}
function App({ all }) {
    const [tick, setTick] = useState(0);
    const visible = all.filter((x) => x.length > 3);
    return <><button onClick={() => setTick(tick + 1)}>{tick}</button><List items={visible} /></>;
}

render(<App all={["pear", "fig", "apple"]} />);
for (let i = 1; i <= 2; i++) { console.log("tick", i); await user.click(screen.getByRole("button")); }
//   render List
// tick 1
//   render List
// tick 2
//   render List
```

#### 2. With Compiler **Renders once**

The code is exactly the same. Only the build is different. The compiler saw that `visible` depends only on `all`, and that `<List>` depends only on `visible`, so it stores both.

```jsx
// Approach: the identical file, built with babel-plugin-react-compiler.
import { useState } from "react";
import { render, screen, user } from "./lab";

function List({ items }) {
    console.log("  render List");
    return <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>;
}
function App({ all }) {
    const [tick, setTick] = useState(0);
    const visible = all.filter((x) => x.length > 3);
    return <><button onClick={() => setTick(tick + 1)}>{tick}</button><List items={visible} /></>;
}

render(<App all={["pear", "fig", "apple"]} />);
for (let i = 1; i <= 2; i++) { console.log("tick", i); await user.click(screen.getByRole("button")); }
//   render List
// tick 1
// tick 2
// Trade-off: a longer build, and components that break the rules are silently left alone.
```

> **Interactive animation:** `q-compiler`

3. Is this `useMemo` worth it?

```text
const full = useMemo(() => first + " " + last, [first, last]);
const sorted = useMemo(() => rows.toSorted(byDate), [rows]);     // 20,000 rows
```

#### 1. Measure the Work **Compare milliseconds with nothing**

Time the function itself. As a rough guide: below a tenth of a millisecond, forget it. A frame has only 16 ms, so work of several milliseconds that runs on every key press is worth remembering.

```javascript
// Approach: time both and compare them with the 16 ms of one frame.
const time = (fn, runs) => {
    const start = performance.now();
    for (let i = 0; i < runs; i++) fn();
    return (performance.now() - start) / runs;
};
const rows = Array.from({ length: 20_000 }, (_, i) => ({ date: (i * 7919) % 20_000 }));

const join = time(() => "Ada" + " " + "Lovelace", 1000);
const sort = time(() => rows.toSorted((a, b) => a.date - b.date), 10);

const verdict = (ms) => (ms > 0.1 ? "worth remembering" : "leave it alone");
console.log("joining two names:  ", verdict(join));  // joining two names:   leave it alone
console.log("sorting 20,000 rows:", verdict(sort));  // sorting 20,000 rows: worth remembering
// Trade-off: every useMemo is a line to read and a list to keep correct.
```

<a id="23-concurrent"></a>

## 23. Concurrent React: Transitions & Deferred Values

### Theory

- **startTransition** `This update may wait` <!-- great -->
- **useDeferredValue** `This value may lag behind` <!-- great -->
- **Interruptible** `Typing overtakes` <!-- good -->
- **Not Faster** `Only in a better order` <!-- ok -->

JavaScript in the browser does one thing at a time. A render of 300 ms blocks typing for 300 ms. **Concurrent rendering** lets React work in small slices and look up in between: is there something more urgent? You mark what may wait, and React puts it into the background.

1. **`startTransition(() => setTab("stats"))`** marks an update as not urgent. React keeps the old screen until the new one is ready.
2. **`useTransition()`** returns `[isPending, startTransition]`, so you can show that something is going on.
3. **`useDeferredValue(value)`** returns a copy that may lag behind. Use it when you receive the value and do not control the setter.
4. **An urgent update interrupts a transition.** React throws the half-finished work away and starts again with the newest state.
5. **It does not make code faster.** One component that calculates for 300 ms still blocks, because React can only pause *between* components.

#### Which One?

- You call the setter yourself: `startTransition`.
- The value comes as a prop or from a library: `useDeferredValue`.
- Fewer *requests* are the goal: debounce ([topic 12](#12-custom-hooks)). These two do not save requests.

```text
Example 1: Typing "ab" above a slow list

  normal      |a|####### list(a) #######|b|####### list(b) #######|
               the letter b appears late

  transition  |a|## list(a) ..|b|####### list(b) #######|
                    interrupted ^ the letter b appears at once
```

> **Analogy** 🎬
>
> **Picture it — a cook and a doorbell**
>
> The cook prepares a big menu. When the doorbell rings, they put down the knife, open the door at once and then go on cooking. The menu is not ready any sooner. But no guest stands in the rain.

> **Interactive animation:** `rs-concurrent`

#### When to Use It & How to Approach Problems with It

1. **First ask whether the slow part can be made fast** with virtualisation, memoisation or less data.
2. **Then split the update in two:** the urgent part (the input) and the part that may wait (the results).
3. **The slow component must be memoised,** by hand or by the compiler. Otherwise it also renders in the urgent pass.
4. **Show that the old content is old.** Use `isPending`, or compare `value !== deferred`, and make it slightly transparent.

```jsx
import { memo, useDeferredValue, useState } from "react";
import { render, screen, user } from "./lab";

const Results = memo(function Results({ query }) { // imagine 5,000 rows
    console.log("  heavy render for", JSON.stringify(query));
    return <p>{query}</p>;
});

function Search() {
    const [text, setText] = useState("");
    const deferred = useDeferredValue(text);
    console.log(`input ${JSON.stringify(text)}, list ${JSON.stringify(deferred)}${text !== deferred ? " (old)" : ""}`);
    return <><input value={text} onChange={(e) => setText(e.target.value)} /><Results query={deferred} /></>;
}

render(<Search />);
await user.type(screen.getByRole("textbox"), "a");
// input "", list ""
//   heavy render for ""
// input "a", list "" (old)
// input "a", list "a"
//   heavy render for "a"
```

The log shows the two passes. First the input shows "a" while the list stays old. Then, in the background, the list follows.

- **Strength — The page stays alive.** Typing and clicking work during heavy renders.
- **Strength — No fixed delay.** On a fast computer the list follows at once, unlike with a debounce.
- **Weakness — More renders in total.** The work is done in at least two passes.
- **Weakness — Useless for one slow function.** React cannot pause inside your loop.

> **Warning**
>
> Never put the update of a controlled input into a transition. The input would lag behind the keys.

### Questions

1. Switching to a slow tab freezes the page

```text
Tabs: About, Posts (slow), Contact. A click on Posts by mistake blocks
the page. The user cannot even click on Contact.
```

#### 1. Switch in a Transition **Interruptible, with feedback**

Mark the change of the tab as a transition. The old tab stays visible, `isPending` colours the button, and a click on another tab interrupts everything.

```jsx
// Approach: log the pending state, then the result.
import { useState, useTransition } from "react";
import { render, screen, user } from "./lab";

function Tabs() {
    const [tab, setTab] = useState("about");
    const [isPending, startTransition] = useTransition();
    console.log(`showing ${tab}${isPending ? ", next tab is being prepared" : ""}`);
    return ["about", "posts", "contact"].map((name) => (
        <button key={name} onClick={() => startTransition(() => setTab(name))}>{name}</button>
    ));
}

render(<Tabs />);
await user.click(screen.getByText("posts"));
// showing about
// showing about, next tab is being prepared
// showing posts
// Trade-off: the user sees the old tab a little longer, so feedback with isPending is important.
```

> **Interactive animation:** `q-slow-tab`

2. Debounce, throttle, transition or deferred value? Choose for four cases

```text
1) Send a search request while typing   2) Filter 10,000 local rows while typing
3) Save the scroll position             4) Switch to a heavy dashboard page
```

#### 1. Ask What Is Expensive **Requests or renders**

If the *request* is expensive, wait for a pause (debounce) or limit the rate (throttle). If the *render* is expensive, change the order (transition, deferred). One question separates the two families.

```javascript
// Approach: two questions lead to one of four tools.
function tool({ expensive, trigger }) {
    if (expensive === "request") return trigger === "last value" ? "debounce" : "throttle";
    return trigger === "my setter" ? "startTransition" : "useDeferredValue";
}

console.log("1", tool({ expensive: "request", trigger: "last value" }));  // 1 debounce
console.log("2", tool({ expensive: "render", trigger: "typed value" }));  // 2 useDeferredValue
console.log("3", tool({ expensive: "request", trigger: "steady stream" }));  // 3 throttle
console.log("4", tool({ expensive: "render", trigger: "my setter" }));  // 4 startTransition
// They combine well: debounce the request and defer the list.
```

3. Why does `startTransition` not help here?

```text
startTransition(() => { const big = calculateFor400ms(); setResult(big); });
```

#### 1. Work Slices Only Exist in Rendering **Move or split it**

The function you pass runs *immediately*. Only the render that follows has a low priority. The calculation blocks as before. Either move it into the render of a component, split it, or use a Web Worker.

```jsx
// Approach: log the order to see that the function runs at once.
import { startTransition, useState } from "react";
import { render, screen, user } from "./lab";

function App() {
    const [value, setValue] = useState("old");
    const click = () => {
        console.log("1 before");
        startTransition(() => {
            console.log("2 inside: runs immediately, blocks like any other code");
            setValue("new");
        });
        console.log("3 after");
    };
    console.log("render", value);
    return <button onClick={click}>{value}</button>;
}

render(<App />);
await user.click(screen.getByRole("button"));
// render old
// 1 before
// 2 inside: runs immediately, blocks like any other code
// 3 after
// render new
// Rule: a transition gives low priority to rendering, not to your calculation.
```

> **Interactive animation:** `q-transition-order`

<a id="24-suspense"></a>

## 24. Suspense, use() & Error Boundaries

### Theory

- **Suspense** `Declares the waiting picture` <!-- great -->
- **use(promise)** `Read data while rendering` <!-- good -->
- **Error Boundary** `Declares the error picture` <!-- great -->
- **lazy()** `Load code on demand` <!-- good -->

**Suspense** lets a component say "I am not ready yet". React then shows the `fallback` of the closest `<Suspense>` above it. An **error boundary** does the same for errors. Together they move loading and error handling out of every component into a few frames around your page.

1. **`use(promise)` reads a promise while rendering.** While it is open, the component *suspends*. If it fails, the error goes to the closest error boundary.
2. **The promise must be stable.** Create it outside of the render: in a router loader, a cache, or a Server Component.
3. **`use` may stand inside conditions and loops.** It can read context too.
4. **`lazy(() => import("./Editor"))`** loads the code of a component when it is first shown, and suspends meanwhile.
5. **Boundaries decide what appears together.** One big boundary: all at once. Many small ones: piece by piece.
6. **During a transition the old content stays.** React does not replace visible content by a fallback.

#### What Suspends

- `use(promise)`, `lazy()`, `useSuspenseQuery` from TanStack Query, Server Components that load data.
- A `fetch` in `useEffect` does **not**. Suspense knows nothing about it.

```text
Example 1: Boundaries draw the loading order

  <ErrorBoundary fallback="Could not load the page">
    <Header />                                    at once
    <Suspense fallback={<Skeleton />}>
      <Article />                                 after 200 ms
      <Suspense fallback="Loading comments...">
        <Comments />                              after 900 ms, does not delay the article
      </Suspense>
    </Suspense>
  </ErrorBoundary>
```

> **Analogy** 🎬
>
> **Picture it — a safety net under a circus**
>
> If an artist falls, the closest net catches them. If an act is not ready, the closest curtain stays closed. The artists do not carry nets and curtains themselves. The director decides where to hang them.

> **Interactive animation:** `rs-suspense`

#### When to Use It & How to Approach Problems with It

1. **Draw boxes on the design:** what should appear together? Each box is a boundary.
2. **Put an error boundary around each part that may fail alone:** a widget, a page, the whole app.
3. **The fallback should have the size of the content.** Otherwise the page jumps.
4. **"async/await is not yet supported in Client Components"?** The promise is created inside the component. Move it out.

```jsx
import { Suspense, use } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { render, act, html, sleep } from "./lab";

const load = async (name, ms) => { await sleep(ms); if (name === "ads") throw new Error("ads are down"); return name; };
const Part = ({ promise }) => <b>{use(promise)}</b>;

const article = load("article", 10), comments = load("comments", 300), ads = load("ads", 10);
ads.catch(() => {}); // the boundary handles it

await act(async () => {
    render(
        <>
            <Suspense fallback="..."><Part promise={article} /></Suspense>
            <Suspense fallback={<i>loading comments</i>}><Part promise={comments} /></Suspense>
            <ErrorBoundary fallback={<i>no ads today</i>} onError={(e) => console.log("report:", e.message)}>
                <Suspense fallback="..."><Part promise={ads} /></Suspense>
            </ErrorBoundary>
        </>,
        { onCaughtError: () => {} }
    );
    await sleep(20);
});
console.log("first:", html());
await act(() => sleep(350));
console.log("later:", html());
// report: ads are down
// first: <b>article</b><i>loading comments</i><i>no ads today</i>
// later: <b>article</b><b>comments</b><i>no ads today</i>
```

- **Strength — Simple components.** They only describe the finished state.
- **Strength — Loading by design.** You choose the order of appearance, not the network.
- **Weakness — Waterfalls hide easily.** A child that starts its request only after its parent has loaded waits twice.
- **Weakness — No built-in hook for error boundaries.** You need a class or the small package `react-error-boundary`.

> **Warning**
>
> Error boundaries catch errors while *rendering*, and in functions passed to `startTransition`. They do not catch errors in event handlers or in `setTimeout`.

> **Tip**
>
> Use the `onCaughtError` and `onUncaughtError` options of `createRoot` to send errors to your monitoring tool from one place.

### Questions

1. Two requests of 30 ms take 60 ms. Why?

```text
<User> loads the user with use(), and only then renders <Posts>,
which loads the posts with use().
```

#### 1. Waterfall **30 + 30 ms**

`Posts` does not exist while `User` is suspended. So its request starts late. Draw the requests as bars on a time line, and you see stairs.

```jsx
// Approach: write down when each request starts and ends.
import { Suspense, use } from "react";
import { render, screen, act, sleep, waitFor } from "./lab";

const cache = new Map();
const load = (name) => {
    if (!cache.has(name)) {
        console.log(`${name}: start`);
        cache.set(name, sleep(30).then(() => { console.log(`${name}: ready`); return name; }));
    }
    return cache.get(name);
};
const Posts = () => use(load("posts"));
const User = () => <>{use(load("user"))} <Posts /></>;

await act(async () => { render(<Suspense fallback="..."><User /></Suspense>); });
await waitFor(() => screen.getByText("user posts"));
// user: start
// user: ready
// posts: start
// posts: ready
```

#### 2. Start Early, Read Late **max(30, 30) ms**

Separate starting from reading. Start all requests before rendering, in a loader or in the parent, and hand down the promises. The components only read.

```jsx
// Approach: create the promises first, then render.
import { Suspense, use } from "react";
import { render, act, sleep } from "./lab";

const load = (name) => {
    console.log(`${name}: start`);
    return sleep(30).then(() => { console.log(`${name}: ready`); return name; });
};
const Posts = ({ promise }) => use(promise);
const User = ({ user, posts }) => <>{use(user)} <Posts promise={posts} /></>;

const user = load("user"), posts = load("posts"); // both on their way
await act(async () => { render(<Suspense fallback="..."><User user={user} posts={posts} /></Suspense>); await sleep(60); });
// user: start
// posts: start
// user: ready
// posts: ready
// Trade-off: the parent must know what its children need. Routers with loaders solve exactly this.
```

> **Interactive animation:** `q-waterfall`

2. One broken widget makes the whole page white

```text
A chart gets null instead of an array and throws. The user sees nothing.
```

#### 1. Put a Net Under Each Widget **Only the widget fails**

Without a boundary, React removes the whole app when a render throws, because a half-broken page could show wrong data. A boundary limits the damage. `resetErrorBoundary` gives the user a second chance.

```jsx
// Approach: a boundary per widget, with a button to try again.
import { ErrorBoundary } from "react-error-boundary";
import { render, screen, user, html } from "./lab";

let data = null;
const Chart = () => <p>{data.map((d) => d * 2).join(" ")}</p>;
const Broken = ({ error, resetErrorBoundary }) => <button onClick={resetErrorBoundary}>Chart failed. Retry</button>;

render(
    <>
        <h1>Dashboard</h1>
        <ErrorBoundary FallbackComponent={Broken}><Chart /></ErrorBoundary>
    </>,
    { onCaughtError: (e) => console.log("report:", e.message) }
);
console.log(html());
data = [1, 2, 3]; // the server is back
await user.click(screen.getByRole("button"));
console.log(html());
// report: Cannot read properties of null (reading 'map')
// <h1>Dashboard</h1><button>Chart failed. Retry</button>
// <h1>Dashboard</h1><p>2 4 6</p>
```

> **Interactive animation:** `q-one-widget`

3. The editor is big and rarely used. Load it only when needed

#### 1. lazy + Suspense **Smaller first download**

`lazy` takes a function that imports the file. The build tool sees the `import()` and creates a separate file for it. Start the import on hover, and the user often does not wait at all.

```jsx
// Approach: watch when the "file" is requested.
import { lazy, Suspense, useState } from "react";
import { render, screen, user } from "./lab";

const importEditor = async () => { console.log("downloading editor.js"); return { default: () => <textarea /> }; };
const Editor = lazy(importEditor); // in a real app: lazy(() => import("./Editor.jsx"))

function Page() {
    const [open, setOpen] = useState(false);
    return open ? <Suspense fallback="Loading editor..."><Editor /></Suspense> : <button onClick={() => setOpen(true)}>Edit</button>;
}

render(<Page />);
console.log("page is ready, nothing downloaded yet");
await user.click(screen.getByRole("button"));
console.log("editor visible:", Boolean(await screen.findByRole("textbox")));
// page is ready, nothing downloaded yet
// downloading editor.js
// editor visible: true
// Trade-off: every split point is a possible wait. Split by page and by big, rare features.
```

<a id="25-actions"></a>

## 25. Actions: useActionState, useFormStatus & useOptimistic

### Theory

- **Action** `Async function in a transition` <!-- great -->
- **useActionState** `[state, action, pending]` <!-- great -->
- **useOptimistic** `Show the result at once` <!-- good -->
- **Form Reset** `Automatic after success` <!-- ok -->

Saving something always has the same steps: show "saving", wait, show the result or the error, and avoid double clicks. In React 19 an **Action** is an async function that runs inside a transition, and React does this bookkeeping for you.

1. **`<form action={fn}>`** calls `fn(formData)`. Buttons can have their own `formAction`.
2. **`useActionState(fn, initial)`** returns `[state, formAction, isPending]`. `fn` receives the previous state first and the form data second.
3. **What `fn` returns becomes the new state.** Return error messages as data. Throw only for real accidents.
4. **`useFormStatus()`** tells a component *inside* a form whether the form is being sent. It is made for reusable buttons.
5. **`useOptimistic(value, update)`** shows an expected result until the action has finished. Then the real value takes over.
6. **Calls run one after the other.** With `useActionState` the second call waits for the first.

```text
Example 1: One form, four phases

  user clicks Save
    |- isPending = true          button disabled, "Saving..."
    |- await saveToServer(data)
    |- return { error } or { ok }  -> becomes `state`
    `- isPending = false         the form is reset (uncontrolled fields)
```

> **Analogy** 🎬
>
> **Picture it — ordering at a counter**
>
> You hand over the order (the action) and get a buzzer (`isPending`). When it rings, you get either your meal or an explanation (`state`). An optimistic counter puts an empty plate in front of you at once, because the kitchen almost never fails.

> **Interactive animation:** `rs-action`

#### When to Use It & How to Approach Problems with It

1. **A form with a server call?** Start with `useActionState`.
2. **A like, a tick, a new chat message?** Success is likely and undoing is easy: `useOptimistic`.
3. **A payment?** Do not be optimistic. Show the waiting time.
4. **`useFormStatus` always says `false`?** It was called in the component that *renders* the form. Move it into a child.

```jsx
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { render, screen, user, act, sleep } from "./lab";

function SubmitButton() {
    const { pending } = useFormStatus();
    return <button disabled={pending}>{pending ? "Saving..." : "Save"}</button>;
}

async function rename(previous, formData) {
    const name = formData.get("name").trim();
    await sleep(20); // the server
    return name.length < 3 ? { error: `"${name}" is too short`, name } : { savedAs: name };
}

function Form() {
    const [state, action] = useActionState(rename, {});
    return (
        <form action={action}>
            <input name="name" defaultValue={state.name} />
            <SubmitButton />
            <output>{state.error ?? state.savedAs}</output>
        </form>
    );
}

render(<Form />);
const show = () => console.log(screen.getByRole("button").textContent, "|", screen.getByRole("status").textContent);
for (const name of ["Al", "Alice"]) {
    await user.clear(screen.getByRole("textbox"));
    await user.type(screen.getByRole("textbox"), name);
    await user.click(screen.getByRole("button"));
    show();
    await act(() => sleep(40));
    show();
}
// Saving... |
// Save | "Al" is too short
// Saving... | "Al" is too short
// Save | Alice
```

- **Strength — Less code.** No own states for pending and error, no `preventDefault`.
- **Strength — Works with server functions.** In Next.js the same form can work before JavaScript has loaded ([topic 47](#47-server-functions)).
- **Weakness — The reset surprises people.** Give fields a `defaultValue` from the state if the input was wrong.
- **Weakness — No live validation.** For that you still need controlled inputs or a form library.

> **Warning**
>
> After `await` inside `startTransition`, wrap further `set` calls in `startTransition` again. React cannot yet connect them to the transition by itself.

### Questions

1. A like button should react at once and correct itself if the server fails

#### 1. Optimistic Update **Instant, with automatic rollback**

`useOptimistic` keeps two layers: the real value below and the hoped-for value on top. The top layer exists only while the action runs. If it fails, the layer disappears and the real value is visible again. You write no rollback code.

```jsx
// Approach: record what the user sees at each moment.
import { startTransition, useOptimistic, useState } from "react";
import { render, screen, user, act, sleep } from "./lab";

function Like({ send }) {
    const [likes, setLikes] = useState(10);
    const [shown, addLike] = useOptimistic(likes, (current, n) => current + n);
    const click = () => startTransition(async () => {
        addLike(1);
        try {
            const fromServer = await send();
            startTransition(() => setLikes(fromServer));
        } catch (e) { console.log("server:", e.message); }
    });
    return <button onClick={click}>{shown}</button>;
}

const servers = {
    works: async () => { await sleep(20); return 11; },
    fails: async () => { await sleep(20); throw new Error("500"); },
};
for (const [name, send] of Object.entries(servers)) {
    const { unmount } = render(<Like send={send} />);
    await user.click(screen.getByRole("button"));
    console.log(name, "- at once:", screen.getByRole("button").textContent);
    await act(() => sleep(40));
    console.log(name, "- later:  ", screen.getByRole("button").textContent);
    unmount();
}
// works - at once: 11
// works - later:   11
// fails - at once: 11
// server: 500
// fails - later:   10
```

> **Interactive animation:** `q-optimistic`

2. A double click creates two orders

#### 1. Disable While Pending **And protect the server**

`isPending` is true from the first moment, so the button can be disabled. That is good for people. It is not protection: a slow network or a second tab can still send twice. The server needs an *idempotency key*: a unique number per order that it accepts only once.

```jsx
// Approach: a hidden id per form, checked on the server.
import { useActionState } from "react";
import { render, screen, user, act, sleep } from "./lab";

const orders = new Map();
async function order(prev, data) {
    await sleep(10);
    const id = data.get("id");
    if (orders.has(id)) return "already ordered";
    orders.set(id, data.get("item"));
    return "ordered";
}

function Buy() {
    const [message, action, isPending] = useActionState(order, "");
    return <form action={action}><input type="hidden" name="id" value="order-1" /><input type="hidden" name="item" value="book" /><button disabled={isPending}>Buy</button><output>{message}</output></form>;
}

render(<Buy />);
await user.dblClick(screen.getByRole("button"));
await act(() => sleep(60));
console.log("after a double click:", orders.size, "order,", screen.getByRole("status").textContent);
await user.click(screen.getByRole("button")); // for example a second tab
await act(() => sleep(60));
console.log("same form again:     ", orders.size, "order,", screen.getByRole("status").textContent);
// after a double click: 1 order, ordered
// same form again:      1 order, already ordered
```

> **Interactive animation:** `q-double-click`

3. One form, two buttons: "Save draft" and "Publish"

#### 1. `formAction` per Button **1 form, 2 actions**

HTML already knows the idea: a button can override the target of its form. React lets you pass a function. The fields are shared, and only the action is different.

```jsx
// Approach: the button decides which function receives the data.
import { render, screen, user } from "./lab";

const publish = (data) => console.log("published:", data.get("title"));
const saveDraft = (data) => console.log("draft:", data.get("title"));

render(
    <form action={publish}>
        <input aria-label="Title" name="title" />
        <button formAction={saveDraft}>Save draft</button>
        <button>Publish</button>
    </form>
);
for (const button of ["Save draft", "Publish"]) {
    await user.clear(screen.getByLabelText("Title"));
    await user.type(screen.getByLabelText("Title"), "Hello");
    await user.click(screen.getByText(button));
}
// draft: Hello
// published: Hello
// Alternative: <button name="intent" value="draft"> and one action that reads data.get("intent").
```

<a id="26-activity-transitions"></a>

## 26. Activity, View Transitions, Portals & Fragment Refs

### Theory

- **Activity** `Hide without forgetting` <!-- great -->
- **ViewTransition** `Animate between two states` <!-- good -->
- **createPortal** `Render somewhere else` <!-- good -->
- **Fragment Ref** `A ref without a wrapper` <!-- ok -->

Four tools for the last steps to a polished interface. `<Activity>` (React 19.2) hides a part of the page but keeps its state. `<ViewTransition>` (React 19.3) animates changes with the browser's own animation feature. **Portals** put a dialog outside its parent. **Fragment refs** (React 19.3) give access to several elements without an extra `<div>`.

1. **`<Activity mode="hidden">`** hides its children with CSS, keeps their state and page elements, and cleans up their effects.
2. **Hidden content still renders,** but with low priority. So you can prepare a page before it is opened.
3. **`<ViewTransition>` reacts only to updates in a transition:** `startTransition`, `useDeferredValue`, an Action, or Suspense showing its content.
4. **It knows four cases:** `enter`, `exit`, `update` and `share` (the same `name` disappears in one place and appears in another).
5. **`createPortal(children, element)`** renders into another place of the page, but stays a child for events and context.
6. **`<Fragment ref={ref}>`** offers `focus()`, `addEventListener()`, `observeUsing(observer)` and more for all its children.

```jsx
// A photo that grows from the list into the detail page.
import { startTransition, useState, ViewTransition } from "react";

export function Gallery({ photos }) {
    const [open, setOpen] = useState(null);
    const show = (photo) => startTransition(() => setOpen(photo)); // no transition, no animation

    if (open) {
        return (
            <ViewTransition name={`photo-${open.id}`}>
                <img src={open.large} alt={open.alt} onClick={() => show(null)} />
            </ViewTransition>
        );
    }
    return photos.map((p) => (
        <ViewTransition key={p.id} name={`photo-${p.id}`}>
            <img src={p.small} alt={p.alt} onClick={() => show(p)} />
        </ViewTransition>
    ));
}
```

```css
/* Choose your own animation: <ViewTransition enter="slide-up"> */
::view-transition-new(.slide-up) {
    animation: slide-up 200ms ease-out;
}
@keyframes slide-up {
    from { transform: translateY(20px); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
    ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation: none !important; }
}
```

#### Three Ways to Hide Something

```text
Example 1: What survives?

  {open && <Panel />}            state: lost    effects: cleaned up   memory: free
  <div hidden={!open}>           state: kept    effects: keep running memory: used
  <Activity mode="hidden">       state: kept    effects: cleaned up   memory: used
```

> **Analogy** 🎬
>
> **Picture it — a theatre with several stages**
>
> `{open && ...}` tears down the stage after each show. `hidden` closes the curtain while the actors go on playing and the lights burn. `<Activity>` closes the curtain, switches off lights and sound, and leaves the scenery standing for the next show.

> **Interactive animation:** `rs-activity`

#### When to Use It & How to Approach Problems with It

1. **Tabs and side panels that people open again and again:** `<Activity>`.
2. **Dialogs, menus and tooltips cut off by `overflow: hidden`:** a portal, or the native `<dialog>` element, which needs none.
3. **An animation should explain where something went:** `<ViewTransition>`. If it only decorates, leave it out.
4. **No animation appears?** Check that the update runs in a transition and that the names are unique.

```jsx
import { Activity, useEffect } from "react";
import { render, html } from "./lab";

function Video() {
    useEffect(() => {
        console.log("play");
        return () => console.log("pause");
    }, []);
    return <video />;
}
const App = ({ tab }) => <Activity mode={tab === "video" ? "visible" : "hidden"}><Video /></Activity>;

const { rerender } = render(<App tab="video" />);
rerender(<App tab="info" />);
console.log(html());
rerender(<App tab="video" />);
console.log(html());
// play
// pause
// <video style="display: none !important;"></video>
// play
// <video style=""></video>
```

- **Strength — Better feeling.** Going back is instant, and movements explain what happened.
- **Strength — Few lines.** The browser does the animation work.
- **Weakness — Hidden parts use memory.** Do not keep twenty heavy tabs.
- **Weakness — Support differs.** View transitions need a recent browser. Others simply show no animation.

> **Warning**
>
> An `<Activity>` that is hidden cleans up *effects*, but not what the page elements do by themselves. A playing `<video>` needs an effect whose cleanup pauses it.

### Questions

1. A click inside a dialog also triggers the card behind it

```text
The dialog is rendered with createPortal into document.body, so it is not
inside the card on the page. Still, onClick of the card fires.
```

#### 1. Follow the React Tree, Not the Page **Events bubble to the React parent**

A portal changes the place on the page only. In the React tree the dialog is still a child of the card. Events, context and error boundaries follow the React tree.

```jsx
// Approach: show both trees.
import { createPortal } from "react-dom";
import { render, screen, user } from "./lab";

const Dialog = ({ stop }) =>
    createPortal(
        <div role="dialog" onClick={(e) => stop && e.stopPropagation()}><button>OK</button></div>,
        document.body
    );

for (const stop of [false, true]) {
    const { container, unmount } = render(<div onClick={() => console.log("  the card was clicked")}><Dialog stop={stop} /></div>);
    console.log(`stop=${stop}, on the page inside the card: ${container.contains(screen.getByRole("dialog"))}`);
    await user.click(screen.getByRole("button"));
    unmount();
}
// stop=false, on the page inside the card: false
//   the card was clicked
// stop=true, on the page inside the card: false
// Trade-off: this behaviour is useful for context, and surprising for clicks.
```

> **Interactive animation:** `q-portal-bubble`

2. Focus the first field of a group without adding a wrapper element

#### 1. Fragment Ref **No extra div**

A wrapper `<div>` can break a CSS grid. Since React 19.3 a `Fragment` accepts a ref. The object behind it works on all the elements inside.

```jsx
// Approach: one ref for a group of siblings.
import { Fragment, useRef } from "react";
import { render, screen, user, html } from "./lab";

function Address() {
    const group = useRef(null);
    return (
        <>
            <button onClick={() => group.current.focus()}>Edit address</button>
            <Fragment ref={group}>
                <label>Street <input /></label>
                <label>City <input /></label>
            </Fragment>
        </>
    );
}

render(<Address />);
await user.click(screen.getByRole("button"));
console.log("focused:", document.activeElement === screen.getByLabelText("Street"));  // focused: true
console.log(html());
// <button>Edit address</button><label>Street <input></label><label>City <input></label>
// Trade-off: short and clean, but it needs React 19.3 or newer.
```

3. Which hiding method for these three parts?

```text
A) a help text that is opened once   B) a chat panel with a draft text
C) an audio player that must go on playing when the user changes the tab
```

#### 1. Two Questions: Keep State? Keep Effects? **3 answers**

Ask what must survive. Nothing: remove it. The state: `Activity`. State *and* running effects: it must stay visible to React, so keep it mounted above the tabs, in the layout.

```javascript
// Approach: turn the table of the theory part into a function.
const hide = ({ keepState, keepRunning }) =>
    keepRunning ? "stay mounted in the layout" : keepState ? "<Activity>" : "{open && ...}";

console.log("A", hide({ keepState: false, keepRunning: false }));  // A {open && ...}
console.log("B", hide({ keepState: true, keepRunning: false }));  // B <Activity>
console.log("C", hide({ keepState: true, keepRunning: true }));  // C stay mounted in the layout
```

> **Interactive animation:** `q-hide-how`

<a id="unit-5"></a>

## Unit 5 — State, Data & Forms

Decide where each value lives, then use the right tool: stores, Redux, a query cache, the URL or a form library.

---

<a id="27-state-location"></a>

## 27. Choosing Where State Lives

### Theory

- **Five Homes** `Local, parent, store, URL, cache` <!-- great -->
- **First Question** `Who owns the truth?` <!-- great -->
- **Most Apps Need** `Very little global state` <!-- good -->
- **Smell** `Server data copied into a store` <!-- bad -->

"Which state library should we use?" is the second question. The first is: "What kind of state is this?" Most values in an app belong to the server or to the URL. What is left is often so small that `useState` is enough.

1. **Server state:** products, users, orders. The server owns it, and you only hold a copy. Home: TanStack Query, RTK Query or a framework.
2. **URL state:** filters, page number, open tab, selected ID. Home: path and search parameters.
3. **Form state:** drafts, errors, "touched". Home: the form, or a form library.
4. **Local UI state:** open or closed, hover, current step. Home: `useState` close to its use.
5. **Shared client state:** cart, theme, editor selection, player. Home: a common parent, context, Zustand or Redux.

#### Finding the Home

```text
Example 1: Five questions, first "yes" wins

  Can I calculate it?                        -> no state at all
  Does the server own it?                    -> query cache
  Should a link or a reload bring it back?   -> URL
  Do only one or a few neighbours need it?   -> useState / parent
  Do distant parts need it?
      changes rarely                         -> context
      changes often, or many readers         -> store with selectors
```

#### Context, Zustand or Redux Toolkit?

- **Context:** built in, no selectors. For rarely changing values.
- **Zustand:** very little code, selectors, no provider. For small and medium shared state.
- **Redux Toolkit:** fixed structure, history of actions, strong tools. For large teams and complex rules.

> **Analogy** 🎬
>
> **Picture it — where do you keep things at home?**
>
> The toothbrush is in the bathroom (local), the car key hangs by the door (shared). The library book belongs to the library, and you only borrow it (server). The address is on the envelope, so that others can find it (URL). Nobody keeps everything in one big box in the hall.

> **Interactive animation:** `rs-state-homes`

#### When to Use It & How to Approach Problems with It

1. **A new project:** no store at first. Add one when two distant parts really share something.
2. **An old project with a huge store:** find the server data in it, and move that into a query cache. Often most of the store disappears.
3. **Unsure between two homes?** Choose the smaller one. Moving state up is easy, moving it down is hard.

```javascript
// The five questions as a function.
function home(v) {
    if (v.derived) return "calculate it";
    if (v.server) return "query cache";
    if (v.shareable) return "URL";
    if (!v.distant) return "useState";
    return v.changesOften ? "store" : "context";
}

const values = {
    "sum of the cart": { derived: true },
    "product list": { server: true },
    "search filter": { shareable: true },
    "menu is open": {},
    "language": { distant: true },
    "canvas selection": { distant: true, changesOften: true },
};
for (const [name, v] of Object.entries(values)) console.log(name.padEnd(17), "->", home(v));
// sum of the cart   -> calculate it
// product list      -> query cache
// search filter     -> URL
// menu is open      -> useState
// language          -> context
// canvas selection  -> store
```

- **Strength — Small stores.** Each tool does only what it is good at.
- **Strength — Fewer bugs.** Data with one owner cannot get out of sync.
- **Weakness — Several tools at once.** New people must learn where to look.
- **Weakness — Borders are not always sharp.** A cart can be local, shared or server state, depending on the product.

> **Key idea**
>
> Do not choose a library for "state". Choose a home for each *kind* of state.

> **Interview**
>
> "Redux or Context?" Start with the kind of state. Server data in neither of them. Then compare how often it changes and how many read it.

### Questions

1. Sort the state of a shop into its homes

```text
products, selected category, cart, "cart panel is open", total price,
logged-in user, text in the review form, dark mode
```

#### 1. Go Through the Questions **8 values, 5 homes**

Take each value and stop at the first "yes". Pay attention to the cart: for guests it lives in the browser, for logged-in users on the server. The *product decision* determines the home, not the technology.

```javascript
// Approach: write the owner next to every value.
const homes = {
    "query cache": ["products", "logged-in user", "cart (logged in)"],
    "URL": ["selected category"],
    "useState": ["cart panel is open", "text in the review form"],
    "store + localStorage": ["cart (guest)", "dark mode"],
    "calculated": ["total price"],
};
for (const [place, list] of Object.entries(homes)) console.log(`${place}: ${list.join(", ")}`);
// query cache: products, logged-in user, cart (logged in)
// URL: selected category
// useState: cart panel is open, text in the review form
// store + localStorage: cart (guest), dark mode
// calculated: total price
// Result: only two values are left for a "global store".
```

> **Interactive animation:** `q-shop-state`

2. Redux holds the product list. Editing a product shows old data elsewhere

```text
The list page and the detail page each load products and dispatch them into
two different slices. After an edit, one of the two is old.
```

#### 1. Give the Truth One Owner **The server**

Both slices are copies of something that belongs to the server. Copies get old. A query cache is made for copies: it has one entry per key, knows its age and can mark it as old.

```javascript
// Approach: show the two copies, then one cache entry with two readers.
const server = { 7: { id: 7, price: 10 } };

const store = { list: [{ ...server[7] }], detail: { ...server[7] } }; // two copies
server[7] = { id: 7, price: 12 };
store.detail = { ...server[7] }; // the edit page updates only its own slice
console.log("two copies:", store.list[0].price, "and", store.detail.price);  // two copies: 10 and 12

const cache = new Map();
const read = (id) => cache.get(id) ?? cache.set(id, { ...server[id] }).get(id);
read(7);
server[7] = { id: 7, price: 15 };
cache.delete(7); // invalidate: the next reader loads it again
console.log("one entry: ", read(7).price, "and", read(7).price);  // one entry:  15 and 15
// Rule: a store for what the client owns, a cache for what the server owns.
```

> **Interactive animation:** `q-two-copies`

3. When is it time to leave `useState` in the parent?

#### 1. Watch for Three Signs **Distance, frequency, rules**

Sign one: the value passes through three or more components that do not use it. Sign two: each change renders a big part of the page that does not need it. Sign three: many handlers in different places change it with the same rules. One sign is enough to *think*, two are enough to *act*.

```javascript
// Approach: a small score instead of a gut feeling.
const advise = ({ passThrough, wastedRenders, sharedRules }) => {
    const signs = [passThrough >= 3, wastedRenders, sharedRules].filter(Boolean).length;
    return ["stay with useState", "try children or context", "move to a store", "move to a store"][signs];
};
console.log(advise({ passThrough: 1, wastedRenders: false, sharedRules: false }));  // stay with useState
console.log(advise({ passThrough: 4, wastedRenders: false, sharedRules: false }));
// try children or context
console.log(advise({ passThrough: 4, wastedRenders: true, sharedRules: true }));  // move to a store
```

<a id="28-external-stores"></a>

## 28. External Stores: useSyncExternalStore & Zustand

### Theory

- **Store** `State outside of React` <!-- good -->
- **Selector** `Take only what you need` <!-- great -->
- **Renders When** `The selected value changes` <!-- great -->
- **Zustand Size** `About 1 kB` <!-- good -->

A **store** is an object outside React that holds state and tells its listeners about changes. Components subscribe with a **selector**, a function that picks one part. They render only when *that part* changes. This is what context cannot do. **Zustand** is a very small and popular store library, and `useSyncExternalStore` is the React hook it is built on.

1. **A store has three functions:** read (`getState`), write (`setState`) and listen (`subscribe`).
2. **`useSyncExternalStore(subscribe, getSnapshot)`** connects a component with any store.
3. **The snapshot must be stable.** Return the same reference as long as nothing changed, otherwise you get an endless loop.
4. **In Zustand, `create((set, get) => ({...}))`** makes a store that is also a hook.
5. **Always use a selector:** `useCart((s) => s.items.length)`. Without one, every change renders the component.
6. **Selecting several values?** Wrap the selector in `useShallow`, which compares the content.

```text
Example 1: Store and selectors

               store { items, open, user }
              /            |             \
  s => s.items.length   s => s.open    s => s.user.name
        Badge              Panel            Header

  setState({ open: true })  ->  only Panel renders
```

> **Analogy** 🎬
>
> **Picture it — a notice board with subscriptions**
>
> Context is a loudspeaker: every announcement wakes everybody up. A store is a notice board with a subscription service: "Tell me only when the bus timetable changes". The canteen menu may change ten times, and you hear nothing.

> **Interactive animation:** `rs-store-selectors`

#### When to Use It & How to Approach Problems with It

1. **Many readers, frequent changes, distant components:** use a store.
2. **You also need the state outside of components,** for example in a WebSocket handler: `useCart.getState()`.
3. **"Maximum update depth exceeded" after adding a selector?** It returns a new object or array each time. Use `useShallow`.
4. **Keep stores small.** Several small stores by topic are easier than one for everything.

```jsx
import { create } from "zustand";
import { render, screen, user } from "./lab";

const useCart = create((set) => ({
    items: [],
    open: false,
    add: (item) => set((state) => ({ items: [...state.items, item] })), // set() merges the top level
    toggle: () => set((state) => ({ open: !state.open })),
}));

function Badge() {
    const count = useCart((s) => s.items.length);
    console.log("  render Badge", count);
    return <b>{count}</b>;
}
function Buttons() {
    const { add, toggle } = useCart.getState(); // functions never change
    return <><button onClick={() => add("book")}>add</button><button onClick={toggle}>toggle</button></>;
}

render(<><Badge /><Buttons /></>); // no provider needed
console.log("add");
await user.click(screen.getByText("add"));
console.log("toggle");
await user.click(screen.getByText("toggle"));
console.log("open:", useCart.getState().open);
//   render Badge 0
// add
//   render Badge 1
// toggle
// open: true
```

- **Strength — Exact renders.** A component hears only about the part it selected.
- **Strength — Little code.** No provider, no actions, no reducers unless you want them.
- **Weakness — Global by default.** Tests and server rendering need care, because all users would share one store on the server.
- **Weakness — Free form.** Without agreements, each developer builds their store differently.

> **Warning**
>
> On a server, a store in a module is shared by *all* visitors. Create one store per request and hand it down with context ([topic 45](#45-server-components)).

> **Tip**
>
> `persist` from `zustand/middleware` saves a store in `localStorage`. Use its `partialize` option to save only what makes sense.

### Questions

1. Build your own small store with selectors

#### 1. 15 Lines and `useSyncExternalStore` **O(listeners) per change**

A store is a value and a set of listeners. React gives you the hook that connects both safely, even with concurrent rendering. If you understand these lines, you understand Zustand.

```jsx
// Approach: value + listeners + the official hook.
import { useSyncExternalStore } from "react";
import { render, act } from "./lab";

function createStore(state) {
    const listeners = new Set();
    return {
        get: () => state,
        set: (change) => { state = { ...state, ...change }; listeners.forEach((l) => l()); },
        subscribe: (l) => { listeners.add(l); return () => listeners.delete(l); },
        use(selector) { return useSyncExternalStore(this.subscribe, () => selector(state)); },
    };
}

const store = createStore({ user: "Ann", count: 0 });
const Name = () => { console.log("  Name renders"); return store.use((s) => s.user); };
const Count = () => { console.log("  Count renders"); return store.use((s) => s.count); };

const { container } = render(<><Name /> <Count /></>);
console.log("count changes");
act(() => store.set({ count: 1 }));
console.log(container.textContent);
//   Name renders
//   Count renders
// count changes
//   Count renders
// Ann 1
// All listeners are called, but React renders only where the selected value is different.
```

> **Interactive animation:** `q-own-store`

2. `useCart((s) => ({ items: s.items, total: s.total }))` crashes the page

#### 1. See the Endless Loop **New object each time**

The selector returns a new object at every call. React asks: "Did the snapshot change?" The answer is always yes. So it renders, asks again, and so on until it gives up.

```jsx
// Approach: provoke the error, then compare by content.
import { create } from "zustand";
import { useShallow } from "zustand/react/shallow";
import { render, html, cleanup } from "./lab";

const useCart = create(() => ({ items: ["book"], total: 10, open: false }));
const pick = (s) => ({ items: s.items, total: s.total });

const Bad = () => <p>{useCart(pick).total}</p>;
const Good = () => <p>{useCart(useShallow(pick)).total}</p>;

const error = console.error;
console.error = () => {}; // hide the long warnings
try { render(<Bad />); } catch (e) { console.log(e.message.split(".")[0]); }
// Maximum update depth exceeded
console.error = error;
cleanup();

render(<Good />);
console.log(html());  // <p>10</p>
// Alternative: two calls with one value each. Often the simplest solution.
```

> **Interactive animation:** `q-selector-loop`

3. A WebSocket handler must read and change the state. It is not a component

#### 1. Use the Store Directly **No hook needed**

Hooks work only inside components. A store is a normal object, so any code may use `getState()` and `setState()`. The components follow by themselves.

```jsx
// Approach: the socket writes into the store, the component only reads.
import { create } from "zustand";
import { render, act, html } from "./lab";

const usePrices = create(() => ({ prices: {} }));

function onMessage(event) { // called by the WebSocket
    const { id, price } = JSON.parse(event.data);
    usePrices.setState((s) => ({ prices: { ...s.prices, [id]: price } }));
}

const Price = ({ id }) => <b>{usePrices((s) => s.prices[id]) ?? "-"}</b>;

render(<><Price id="gold" /><Price id="silver" /></>);
act(() => onMessage({ data: '{"id":"gold","price":71}' }));
console.log(html());  // <b>71</b><b>-</b>
console.log(usePrices.getState());  // { prices: { gold: 71 } }
// Trade-off: any code can write. Keep the writing functions in the file of the store.
```

<a id="29-redux-fundamentals"></a>

## 29. Redux Fundamentals

### Theory

- **Store** `One object with all shared state` <!-- good -->
- **Action** `A plain object: what happened` <!-- great -->
- **Reducer** `(state, action) => next state` <!-- great -->
- **Flow** `Always in one direction` <!-- great -->

**Redux** keeps shared state in one store and allows only one way to change it. You *dispatch* an **action**, an object that says what happened. A **reducer**, a pure function, calculates the next state from it. The components that use the changed part render again. The strict way costs some code. In return you can follow every change, repeat it and test it.

1. **One source of truth.** The whole shared state is one tree of plain data.
2. **State is read-only.** Nobody writes `state.x = 1`. Changes go through actions.
3. **Changes are pure functions.** Same state and same action, same result. No requests, no random numbers.
4. **Actions describe events, not setters.** `"cart/itemAdded"` is better than `"cart/setItems"`.
5. **Many reducers can react to one action.** On `"auth/loggedOut"` both cart and profile become empty.

#### The Path of One Click

```text
Example 1: One direction

  Component --dispatch(action)--> middleware --> reducer(state, action)
      ^                                                |
      |                                                v
      +------ useSelector(select) <------------ new state in the store
```

#### Words to Know

- **Action creator:** a function that builds an action: `added("book")`.
- **Slice:** the part of the state, with its reducer, for one topic.
- **Selector:** a function that reads something from the state.
- **Middleware:** code between dispatch and reducer, for logging or requests ([topic 31](#31-redux-async)).

> **Analogy** 🎬
>
> **Picture it — a bank account**
>
> You cannot walk into the vault and change your balance. You fill in a slip: "deposit, 50". The clerk applies fixed rules and writes down the new balance. All slips are kept, so later you can check how each balance came about.

> **Interactive animation:** `rs-redux-flow`

#### When to Use It & How to Approach Problems with It

1. **Many features change the same data by complex rules:** editors, planning tools, trading screens.
2. **You need the history:** undo, exact error reports, "what did the user do before the crash?".
3. **Large teams** profit from one fixed pattern that everybody knows.
4. **Only server data in it?** Then you need a query cache, not Redux.

```javascript
// A complete Redux in 20 lines.
function createStore(reducer) {
    let state = reducer(undefined, { type: "@@init" });
    const listeners = new Set();
    return {
        getState: () => state,
        dispatch(action) {
            state = reducer(state, action);
            listeners.forEach((l) => l());
            return action;
        },
        subscribe: (l) => { listeners.add(l); return () => listeners.delete(l); },
    };
}
const combine = (reducers) => (state = {}, action) =>
    Object.fromEntries(Object.entries(reducers).map(([key, r]) => [key, r(state[key], action)]));

const cart = (items = [], action) =>
    action.type === "cart/added" ? [...items, action.payload] : action.type === "auth/loggedOut" ? [] : items;
const auth = (user = null, action) =>
    action.type === "auth/loggedIn" ? action.payload : action.type === "auth/loggedOut" ? null : user;

const store = createStore(combine({ auth, cart }));
store.subscribe(() => console.log(store.getState()));
store.dispatch({ type: "auth/loggedIn", payload: "Ann" });
store.dispatch({ type: "cart/added", payload: "book" });
store.dispatch({ type: "auth/loggedOut" }); // two reducers react to one event
// { auth: 'Ann', cart: [] }
// { auth: 'Ann', cart: [ 'book' ] }
// { auth: null, cart: [] }
```

- **Strength — Every change has a name.** The DevTools show the list and let you travel back in time.
- **Strength — Logic without a screen.** Reducers are the easiest code in the world to test.
- **Weakness — More ceremony.** A small change touches action, reducer and component.
- **Weakness — Easy to overuse.** "Is the menu open?" does not need a store.

> **Key idea**
>
> Components say *what happened*. Reducers decide *what it means*.

> **Interview**
>
> "Why must reducers be pure?" So that the same list of actions always gives the same state. Time travel, tests and exact error reports depend on it.

### Questions

1. Find what is wrong in this reducer

```text
function todos(state = [], action) {
    if (action.type === "added") { state.push({ id: Math.random(), text: action.text }); }
    return state;
}
```

#### 1. Check the Two Rules: Pure and New **2 mistakes**

First, `push` changes the old state, so the reference stays the same and nobody renders. Second, `Math.random()` makes the result different each time. Replay the actions and you get other IDs. The ID belongs in the *action*, because it is created when the event happens.

```javascript
// Approach: run the same actions twice and compare.
const bad = (state = [], action) => {
    if (action.type === "added") state.push({ id: Math.random(), text: action.text });
    return state;
};
const before = [];
console.log("same reference:", bad(before, { type: "added", text: "a" }) === before);
// same reference: true

const good = (state = [], action) =>
    action.type === "added" ? [...state, { id: action.id, text: action.text }] : state;
const added = (text, id = crypto.randomUUID()) => ({ type: "added", id, text }); // the ID is made here

const history = [added("a"), added("b")];
const replay = () => JSON.stringify(history.reduce(good, []));
console.log("replay is identical:", replay() === replay());  // replay is identical: true
```

> **Interactive animation:** `q-impure-reducer`

2. Add undo to any reducer

#### 1. Wrap the Reducer **A reducer that takes a reducer**

Because all changes go through one function, you can put another function around it. It keeps a list of old states. Picture a stack of photos: each action lays a new photo on top, and undo takes the top one away.

```javascript
// Approach: state becomes { past, present }, and the inner reducer notices nothing.
const undoable = (reducer) => (state = { past: [], present: reducer(undefined, {}) }, action) => {
    if (action.type === "undo") {
        if (state.past.length === 0) return state;
        return { past: state.past.slice(0, -1), present: state.past.at(-1) };
    }
    const present = reducer(state.present, action);
    return present === state.present ? state : { past: [...state.past, state.present], present };
};

const counter = (n = 0, a) => (a.type === "add" ? n + a.by : n);
const actions = [{ type: "add", by: 5 }, { type: "add", by: 3 }, { type: "unknown" }, { type: "undo" }];
let state;
for (const action of actions) {
    state = undoable(counter)(state, action);
    console.log(action.type.padEnd(8), state);
}
// add      { past: [ 0 ], present: 5 }
// add      { past: [ 0, 5 ], present: 8 }
// unknown  { past: [ 0, 5 ], present: 8 }
// undo     { past: [ 0 ], present: 5 }
// Space: one reference per step. Unchanged parts are shared, so this is cheap.
```

> **Interactive animation:** `q-undo`

3. "Setter" actions or "event" actions?

```text
A) dispatch({ type: "setStatus", value: "paid" }); dispatch({ type: "setCart", value: [] });
B) dispatch({ type: "order/paid", orderId: 7 });
```

#### 1. Prefer Events **1 event, n reactions**

With A, the component must know everything that has to change, and forgets the next thing. Between the two dispatches the state is wrong for a moment. With B, each reducer decides for itself. A new reaction needs no change in any component.

```javascript
// Approach: one event, and each slice reacts by itself.
const reducers = {
    orders: (s = {}, a) => (a.type === "order/paid" ? { ...s, [a.orderId]: "paid" } : s),
    cart: (s = ["book"], a) => (a.type === "order/paid" ? [] : s),
    points: (s = 0, a) => (a.type === "order/paid" ? s + 10 : s), // added later, no component changed
};
const root = (state = {}, action) =>
    Object.fromEntries(Object.entries(reducers).map(([k, r]) => [k, r(state[k], action)]));

const start = root(undefined, { type: "init" });
console.log(start);  // { orders: {}, cart: [ 'book' ], points: 0 }
console.log(root(start, { type: "order/paid", orderId: 7 }));
// { orders: { '7': 'paid' }, cart: [], points: 10 }
```

> **Interactive animation:** `q-event-actions`

<a id="30-redux-toolkit"></a>

## 30. Redux Toolkit in Practice

### Theory

- **createSlice** `Reducer + actions in one place` <!-- great -->
- **Immer** `Write state.x = 1, get a copy` <!-- great -->
- **configureStore** `Good defaults and DevTools` <!-- good -->
- **createSelector** `Remember derived data` <!-- good -->

**Redux Toolkit** (RTK) is the official way to write Redux. It removes the ceremony: `createSlice` creates the action types, the action creators and the reducer at once. Inside, a library called **Immer** lets you write changes as if you modified the state, while it produces a correct new copy.

1. **`createSlice({ name, initialState, reducers })`** returns `slice.actions` and `slice.reducer`.
2. **`configureStore({ reducer: { cart, auth } })`** combines slices, adds middleware for async code and connects the DevTools.
3. **"Mutating" is allowed only inside `createSlice` and `createReducer`.** There Immer hands you a *draft*.
4. **`<Provider store={store}>`** makes the store available, **`useSelector`** reads, and **`useDispatch`** sends.
5. **`extraReducers`** lets a slice react to actions of other slices.
6. **`createEntityAdapter`** stores lists as `{ ids, entities }`, so finding an item by ID needs no search.

#### What Immer Does

```text
Example 1: Draft and copy

  state (frozen)      draft (a recording)          new state
  { user: U,          draft.items[1].done = true   { user: U,           <- the same object
    items: [A, B] }                                  items: [A, B'] }   <- only this path is new
```

> **Analogy** 🎬
>
> **Picture it — tracing paper**
>
> Immer lays tracing paper over your drawing. You draw your changes on it as you like. In the end it makes a new drawing: unchanged parts are taken over, changed parts are redrawn. The original stays clean.

> **Interactive animation:** `rs-immer`

#### When to Use It & How to Approach Problems with It

1. **One folder per feature:** `features/cart/cartSlice.js` next to its components.
2. **Select small.** `useSelector((s) => s.cart.items.length)` renders less often than `useSelector((s) => s.cart)`.
3. **Derived lists need `createSelector`.** Otherwise `filter` returns a new array each time, and the component always renders.
4. **Use the DevTools.** They show each action, the difference it made, and the state before and after.

```jsx
import { configureStore, createSlice } from "@reduxjs/toolkit";
import { Provider, useDispatch, useSelector } from "react-redux";
import { render, screen, user } from "./lab";

const cart = createSlice({
    name: "cart",
    initialState: { items: [], coupon: null },
    reducers: {
        added(state, action) {
            const item = state.items.find((i) => i.id === action.payload.id);
            if (item) item.amount += 1;                              // looks like a mutation, is a copy
            else state.items.push({ ...action.payload, amount: 1 });
        },
        couponUsed(state, action) { state.coupon = action.payload; },
    },
});
const { added, couponUsed } = cart.actions;
const store = configureStore({ reducer: { cart: cart.reducer } });

function Cart() {
    const count = useSelector((s) => s.cart.items.reduce((sum, i) => sum + i.amount, 0));
    const dispatch = useDispatch();
    return <button onClick={() => dispatch(added({ id: 7, name: "book" }))}>{count} in cart</button>;
}

render(<Provider store={store}><Cart /></Provider>);
await user.dblClick(screen.getByRole("button"));
console.log(screen.getByRole("button").textContent, store.getState().cart.items);
// 2 in cart [ { id: 7, name: 'book', amount: 2 } ]
console.log(couponUsed("SPRING"));  // { type: 'cart/couponUsed', payload: 'SPRING' }
```

- **Strength — Little ceremony.** One slice replaces three files of old Redux.
- **Strength — Safe by default.** In development it warns you about mutations and about values that cannot be saved as JSON.
- **Weakness — Bigger than Zustand.** About ten times the size, and more concepts.
- **Weakness — Immer has limits.** Do not change the draft *and* return a new value in the same function.

> **Warning**
>
> `state = []` inside a reducer changes nothing. You only give the local variable a new value. Write `return []` or `state.length = 0`.

> **Tip**
>
> Use the ready-made version `createSlice` even for small slices. Handwritten `switch` reducers are now only for learning and for reading old code.

### Questions

1. The component renders on every action, even unrelated ones

```text
const open = useSelector((s) => s.todos.filter((t) => !t.done));
```

#### 1. `filter` Creates a New Array **Always different**

`useSelector` runs after each action and compares with `===`. `filter` always returns a new array. So the answer is always "changed". In development, React Redux even prints a warning about it.

```javascript
// Approach: compare two results of the same selector on the same state.
import { createSelector } from "@reduxjs/toolkit";

const state = { todos: [{ id: 1, done: false }, { id: 2, done: true }], theme: "dark" };

const plain = (s) => s.todos.filter((t) => !t.done);
console.log("plain:     ", plain(state) === plain(state));  // plain:      false

let calculations = 0;
const selectOpen = createSelector([(s) => s.todos], (todos) => { calculations++; return todos.filter((t) => !t.done); });
const first = selectOpen(state);
const second = selectOpen({ ...state, theme: "light" }); // an unrelated change
console.log("remembered:", first === second, "| calculations:", calculations);
// remembered: true | calculations: 1
// Trade-off: a selector remembers one result per set of arguments. Create it outside of the component.
```

> **Interactive animation:** `q-memo-selector`

2. Thousands of items: finding one by ID is slow

#### 1. Store by ID **O(1) instead of O(n)**

A list answers "in which order?", an object answers "which one?". The entity adapter keeps both: `ids` for the order and `entities` for the lookup. It also brings ready-made functions for adding, updating and removing.

```javascript
// Approach: createEntityAdapter keeps an index for you.
import { configureStore, createEntityAdapter, createSlice } from "@reduxjs/toolkit";

const adapter = createEntityAdapter({ sortComparer: (a, b) => a.name.localeCompare(b.name) });
const products = createSlice({
    name: "products",
    initialState: adapter.getInitialState(),
    reducers: { loaded: adapter.setAll, priceChanged: adapter.updateOne, removed: adapter.removeOne },
});
const { loaded, priceChanged, removed } = products.actions;
const store = configureStore({ reducer: { products: products.reducer } });

store.dispatch(loaded([{ id: 7, name: "Pen", price: 2 }, { id: 3, name: "Book", price: 9 }]));
store.dispatch(priceChanged({ id: 7, changes: { price: 3 } }));
console.log(store.getState().products);
// {
//   ids: [ 3, 7 ],
//   entities: {
//     '3': { id: 3, name: 'Book', price: 9 },
//     '7': { id: 7, name: 'Pen', price: 3 }
//   }
// }

const { selectAll, selectById } = adapter.getSelectors((s) => s.products);
store.dispatch(removed(3));
console.log(selectById(store.getState(), 7).price, selectAll(store.getState()).length);  // 3 1
// Trade-off: the shape is less obvious, so read it only through the selectors.
```

> **Interactive animation:** `q-entities`

3. The same cart in Zustand and in Redux Toolkit. Which one do you choose?

#### 1. Compare What You Get **Not the number of lines**

Both are correct. Zustand is shorter and leaves you free. Redux gives each change a name and a place, and a history for free. Ask how many people work on it, how complicated the rules are, and whether "what happened before the error?" is an important question.

```javascript
// Approach: write both, run the same steps, compare what is left behind.
import { create } from "zustand";
import { configureStore, createSlice } from "@reduxjs/toolkit";

const useCart = create((set) => ({
    items: [],
    add: (item) => set((s) => ({ items: [...s.items, item] })),
}));
useCart.getState().add("book");
console.log("zustand:", useCart.getState().items);  // zustand: [ 'book' ]

const history = [];
const cart = createSlice({ name: "cart", initialState: [], reducers: { added: (s, a) => { s.push(a.payload); } } });
const store = configureStore({
    reducer: { cart: cart.reducer },
    middleware: (defaults) => defaults().concat(() => (next) => (action) => { history.push(action.type); return next(action); }),
});
store.dispatch(cart.actions.added("book"));
console.log("redux:  ", store.getState().cart, "history:", history);
// redux:   [ 'book' ] history: [ 'cart/added' ]
// Small team, simple shared state: Zustand. Many teams, complex rules, need for a history: Redux Toolkit.
```

> **Interactive animation:** `q-zustand-vs-redux`

<a id="31-redux-async"></a>

## 31. Redux Async & RTK Query

### Theory

- **Middleware** `Code between dispatch and reducer` <!-- good -->
- **Thunk** `dispatch(async function)` <!-- good -->
- **Listener** `"When X happens, do Y"` <!-- good -->
- **RTK Query** `Server cache inside Redux` <!-- great -->

Reducers must be pure, so a request has to happen somewhere else: in **middleware**. Redux Toolkit includes the *thunk* middleware, which lets you dispatch a function. For server data there is something better: **RTK Query**, a complete query cache that lives in your Redux store.

1. **Middleware has the form `store => next => action => ...`.** Each one can look at an action, change it, delay it or stop it.
2. **A thunk is a function `(dispatch, getState) => ...`.** The thunk middleware calls it instead of passing it on.
3. **`createAsyncThunk`** dispatches `pending`, then `fulfilled` or `rejected`.
4. **`createListenerMiddleware`** reacts to actions: save to `localStorage`, show a message, cancel older work.
5. **RTK Query: `createApi`** describes your endpoints and generates hooks such as `useGetTodosQuery`.
6. **Tags connect reading and writing.** A query *provides* a tag, a mutation *invalidates* it, and the data loads again by itself.

```text
Example 1: Tags

  getTodos   providesTags:    ["Todo"]   <-----+
  addTodo    invalidatesTags: ["Todo"]   ------+  after success: load getTodos again
```

> **Analogy** 🎬
>
> **Picture it — the post room of a company**
>
> Every letter (action) passes the post room (middleware) before it reaches its department (reducer). There it can be stamped, copied or held back. A thunk is a letter that says: "Go to the bank first, and then send another letter".

> **Interactive animation:** `rs-middleware`

#### When to Use It & How to Approach Problems with It

1. **Server data in a Redux app?** RTK Query.
2. **Server data without Redux?** TanStack Query. Do not add Redux only for RTK Query.
3. **A sequence of steps that needs the state?** A thunk.
4. **"Always when this happens"?** A listener. Then no component has to think of it.

```javascript
import { configureStore } from "@reduxjs/toolkit";
import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query";

const db = ["read"];
const api = createApi({
    baseQuery: fakeBaseQuery(),            // in a real app: fetchBaseQuery({ baseUrl: "/api" })
    tagTypes: ["Todo"],
    endpoints: (build) => ({
        getTodos: build.query({
            queryFn: async () => { console.log("GET /todos"); return { data: [...db] }; },
            providesTags: ["Todo"],
        }),
        addTodo: build.mutation({
            queryFn: async (text) => { console.log("POST /todos"); db.push(text); return { data: text }; },
            invalidatesTags: ["Todo"],
        }),
    }),
});
const store = configureStore({
    reducer: { [api.reducerPath]: api.reducer },
    middleware: (defaults) => defaults().concat(api.middleware),
});

const read = store.dispatch(api.endpoints.getTodos.initiate()); // in React: useGetTodosQuery()
console.log((await read).data);
await store.dispatch(api.endpoints.addTodo.initiate("write"));
await new Promise((r) => setTimeout(r, 20)); // the reload runs by itself
console.log(api.endpoints.getTodos.select()(store.getState()).data);
// GET /todos
// [ 'read' ]
// POST /todos
// GET /todos
// [ 'read', 'write' ]
```

- **Strength — One tool for everything.** Client state, server cache and history are in the same DevTools.
- **Strength — Endpoints in one place.** The whole API of your app can be read in one file.
- **Weakness — Only sensible with Redux.** Without it, TanStack Query is smaller and more flexible.
- **Weakness — Tags are coarse.** If you use one tag for all, one change reloads all lists.

> **Warning**
>
> Do not copy the result of a query into a slice. Read it with the hook or with `select()`. Otherwise you have two truths again ([topic 27](#27-state-location)).

### Questions

1. Write a logging middleware and explain its three arrows

#### 1. `store => next => action` **Runs around each action**

Read the arrows as three moments: the store is created, the chain is connected, an action arrives. `next(action)` passes it on. Code before it runs on the way in, code after it runs on the way out, when the state has already changed.

```javascript
// Approach: log before and after next().
import { configureStore } from "@reduxjs/toolkit";

const logger = (store) => (next) => (action) => {
    const before = store.getState().count;
    const result = next(action);
    console.log(`${action.type}: ${before} -> ${store.getState().count}`);
    return result;
};
const onlyPositive = () => (next) => (action) =>
    action.type === "add" && action.by < 0 ? console.log("stopped", action) : next(action);

const store = configureStore({
    reducer: { count: (n = 0, a) => (a.type === "add" ? n + a.by : n) },
    middleware: (defaults) => defaults().concat(onlyPositive, logger),
});
store.dispatch({ type: "add", by: 2 });
store.dispatch({ type: "add", by: -5 });
// add: 0 -> 2
// stopped { type: 'add', by: -5 }
// Order matters: a stopped action never reaches the logger behind it.
```

> **Interactive animation:** `q-logger`

2. Load a user with `createAsyncThunk` and handle all three phases

#### 1. pending, fulfilled, rejected **One status field**

One dispatch creates two actions: `pending` at once, and later `fulfilled` or `rejected`. Store a `status`, not several booleans. `rejectWithValue` passes on the message of the server instead of a general error.

```javascript
// Approach: one status that walks through the phases.
import { configureStore, createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const loadUser = createAsyncThunk("user/load", async (id, { rejectWithValue }) => {
    if (id < 1) return rejectWithValue("no such user");
    return { id, name: "Ann" };
});
const user = createSlice({
    name: "user",
    initialState: { status: "idle" },
    reducers: {},
    extraReducers: (builder) => builder
        .addCase(loadUser.pending, () => ({ status: "loading" }))
        .addCase(loadUser.fulfilled, (_, action) => ({ status: "ready", data: action.payload }))
        .addCase(loadUser.rejected, (_, action) => ({ status: "error", message: action.payload })),
});

const store = configureStore({ reducer: { user: user.reducer } });
store.subscribe(() => console.log(store.getState().user));
await store.dispatch(loadUser(1));
await store.dispatch(loadUser(0));
// { status: 'loading' }
// { status: 'ready', data: { id: 1, name: 'Ann' } }
// { status: 'loading' }
// { status: 'error', message: 'no such user' }
// Trade-off: fine for one-off actions. For data that many screens read, RTK Query needs far less code.
```

> **Interactive animation:** `q-thunk-phases`

3. Save the cart to localStorage after each change, without touching any component

#### 1. A Listener **Rule in one place**

"Always when" is the signal for a listener. It waits for matching actions and runs after the reducer. With `cancelActiveListeners` and `delay` you even get a debounce for free.

```javascript
// Approach: wait for a quiet moment, then save once.
import { configureStore, createListenerMiddleware, createSlice, isAnyOf } from "@reduxjs/toolkit";

const cart = createSlice({
    name: "cart",
    initialState: [],
    reducers: { added: (s, a) => { s.push(a.payload); }, removed: (s, a) => s.filter((i) => i !== a.payload) },
});
const { added, removed } = cart.actions;

const listener = createListenerMiddleware();
listener.startListening({
    matcher: isAnyOf(added, removed),
    effect: async (action, api) => {
        api.cancelActiveListeners(); // a newer change replaces the older plan
        await api.delay(20);
        console.log("save", JSON.stringify(api.getState().cart));
    },
});

const store = configureStore({ reducer: { cart: cart.reducer }, middleware: (d) => d().prepend(listener.middleware) });
store.dispatch(added("book"));
store.dispatch(added("pen"));
store.dispatch(removed("book"));
await new Promise((r) => setTimeout(r, 60));
// save ["pen"]
// Three changes, one save.
```

> **Interactive animation:** `q-listener`

4. RTK Query or TanStack Query?

#### 1. Start from What You Have **Is Redux already there?**

Both cache by key, remove duplicate requests and reload in the background. The difference is the environment. RTK Query thinks in endpoints and tags, TanStack Query in keys and functions.

```javascript
// Approach: three facts decide.
function choose({ reduxInApp, infiniteOrOffline, wantsEndpointFile }) {
    if (!reduxInApp) return "TanStack Query";
    if (infiniteOrOffline) return "TanStack Query is worth a look, RTK Query works too";
    return wantsEndpointFile ? "RTK Query" : "RTK Query (one tool less)";
}
console.log(choose({ reduxInApp: false }));  // TanStack Query
console.log(choose({ reduxInApp: true, wantsEndpointFile: true }));  // RTK Query
console.log(choose({ reduxInApp: true, infiniteOrOffline: true }));
// TanStack Query is worth a look, RTK Query works too
// Never both for the same data: two caches are two truths.
```

<a id="32-query-depth"></a>

## 32. TanStack Query in Depth

### Theory

- **staleTime** `How long data counts as fresh` <!-- great -->
- **gcTime** `How long unused data is kept` <!-- good -->
- **Optimistic** `onMutate + rollback` <!-- good -->
- **queryOptions** `Key and function in one place` <!-- great -->

[topic 15](#15-server-data) showed the basics. In a real app you also decide how old data may be, prepare data before it is needed, and update the screen before the server answers. For that you need a precise picture of what happens to a cache entry.

1. **Two clocks.** `staleTime` (default 0): fresh until then, no new request. `gcTime` (default 5 minutes): how long an entry *without any user* stays in memory.
2. **Stale data is still shown.** It is only checked again when a component appears, the window gets the focus or the network comes back.
3. **`isPending` is not `isFetching`.** The first means "no data at all", the second "a request is running", maybe in the background.
4. **Keys form a hierarchy.** `invalidateQueries({ queryKey: ["todos"] })` also hits `["todos", 7]`.
5. **`queryOptions({...})`** collects key, function and times in one object that hooks, loaders and `prefetchQuery` share.
6. **Failed queries are retried** three times with growing pauses. Mutations are not.

```text
Example 1: The life of an entry (staleTime 1 min, gcTime 5 min)

  0:00  loaded            FRESH    new component -> cache, no request
  1:00  staleTime over    STALE    new component -> cache + background request
  2:00  last user leaves  INACTIVE the 5 minutes of gcTime start
  7:00  nobody came back  removed from memory
```

> **Analogy** 🎬
>
> **Picture it — milk in the fridge**
>
> `staleTime` is the best-before date: before it, you do not check. After it you still use the milk, but you smell it first and buy new. `gcTime` is clearing out: milk that nobody has touched for a while is thrown away.

> **Interactive animation:** `rs-query-life`

#### When to Use It & How to Approach Problems with It

1. **Set a sensible `staleTime` for the whole app,** for example 30 seconds, and adjust single queries.
2. **Flickering "Loading..." when changing pages?** Use `placeholderData: keepPreviousData`.
3. **Links that feel slow?** Call `prefetchQuery` on hover.
4. **A chain of requests?** `enabled: Boolean(user)` waits for the first one. Better: one request on the server.

```jsx
import { QueryClient, QueryClientProvider, queryOptions, useQuery } from "@tanstack/react-query";
import { render, screen, act, sleep } from "./lab";

let version = 0;
const priceQuery = (staleTime) => queryOptions({
    queryKey: ["price", staleTime],
    queryFn: async () => { await sleep(5); return ++version; },
    staleTime,
});
function Price({ staleTime }) {
    const { data, isPending, isFetching } = useQuery(priceQuery(staleTime));
    console.log(`  data ${data ?? "-"}${isPending ? " pending" : ""}${isFetching ? " fetching" : ""}`);
    return <p>{data}</p>;
}

const client = new QueryClient();
for (const staleTime of [0, 60_000]) {
    version = 0;
    for (const visit of ["first visit", "second visit"]) {
        console.log(`staleTime ${staleTime}, ${visit}`);
        const { unmount } = render(<QueryClientProvider client={client}><Price staleTime={staleTime} /></QueryClientProvider>);
        await act(() => sleep(30));
        unmount();
    }
}
// staleTime 0, first visit
//   data - pending fetching
//   data 1
// staleTime 0, second visit
//   data 1 fetching
//   data 2
// staleTime 60000, first visit
//   data - pending fetching
//   data 1
// staleTime 60000, second visit
//   data 1
```

- **Strength — Precise control.** You decide per query how much accuracy you need and how many requests you pay.
- **Strength — Pages that open at once.** Prefetching and cached data hide the network.
- **Weakness — Optimistic updates by hand need care.** Save, change, restore, reload: four steps in the right order.
- **Weakness — Default values surprise.** Reloading on window focus looks like a bug until you know it.

> **Warning**
>
> `invalidateQueries` reloads only entries that are in use at the moment. Others are marked and load when they are needed. Do not "help" by calling `refetch` everywhere.

### Questions

1. A tick in the todo list should appear at once and disappear if saving fails

#### 1. Change the Cache, Keep a Backup **onMutate / onError / onSettled**

Four steps. Stop running requests, so that no old answer overwrites you. Save the old list. Change the cache. If it fails, put the old list back. In every case load again at the end, because the server has the last word.

```jsx
// Approach: the four steps, tested with a server that fails.
import { QueryClient, QueryClientProvider, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { render, screen, user, act, sleep } from "./lab";

const db = [{ id: 1, done: false }];
const save = async () => { await sleep(20); throw new Error("500"); };

function Todo() {
    const client = useQueryClient();
    const key = ["todos"];
    const { data } = useQuery({ queryKey: key, queryFn: async () => structuredClone(db) });
    const tick = useMutation({
        mutationFn: save,
        onMutate: async () => {
            await client.cancelQueries({ queryKey: key });                                 // 1 stop
            const before = client.getQueryData(key);                                       // 2 save
            client.setQueryData(key, (list) => list.map((t) => ({ ...t, done: true })));   // 3 change
            return { before };
        },
        onError: (error, _, context) => client.setQueryData(key, context.before),          // 4 restore
        onSettled: () => client.invalidateQueries({ queryKey: key }),
    });
    return <button onClick={() => tick.mutate()}>{data ? String(data[0].done) : "..."}</button>;
}

render(<QueryClientProvider client={new QueryClient()}><Todo /></QueryClientProvider>);
await screen.findByText("false");
await user.click(screen.getByRole("button"));
console.log("at once:      ", screen.getByRole("button").textContent);
await act(() => sleep(50));
console.log("after failure:", screen.getByRole("button").textContent);
// at once:       true
// after failure: false
// Trade-off: only one place shows the change? Then showing mutation.variables is much simpler.
```

> **Interactive animation:** `q-optimistic-cache`

2. The page number changes and the table disappears for a moment

#### 1. `keepPreviousData` **Old page until the new one is here**

Page 2 has its own key, so its entry is empty at first, and `isPending` is true. `placeholderData` lets you show something in the meantime. `isPlaceholderData` tells you that it is the old page, so you can make it slightly grey.

```jsx
// Approach: log what the table shows during the change.
import { QueryClient, QueryClientProvider, keepPreviousData, useQuery } from "@tanstack/react-query";
import { render, act, sleep } from "./lab";

const getPage = async (page) => { await sleep(10); return `rows of page ${page}`; };
function Table({ page, keep }) {
    const { data, isPlaceholderData } = useQuery({
        queryKey: ["rows", page, keep],
        queryFn: () => getPage(page),
        placeholderData: keep ? keepPreviousData : undefined,
    });
    return <p>{data ?? "Loading..."}{isPlaceholderData ? " (old)" : ""}</p>;
}

for (const keep of [false, true]) {
    const client = new QueryClient();
    const ui = (page) => <QueryClientProvider client={client}><Table page={page} keep={keep} /></QueryClientProvider>;
    const { container, rerender, unmount } = render(ui(1));
    await act(() => sleep(30));
    rerender(ui(2));
    console.log(`keep=${keep}: ${container.textContent}`);
    await act(() => sleep(30));
    console.log(`  then: ${container.textContent}`);
    unmount();
}
// keep=false: Loading...
//   then: rows of page 2
// keep=true: rows of page 1 (old)
//   then: rows of page 2
```

> **Interactive animation:** `q-keep-previous`

3. Which queries does this call mark as old?

```text
Cache: ["todos"], ["todos", 7], ["todos", { done: true }], ["user"]
Call:  invalidateQueries({ queryKey: ["todos"] })
```

#### 1. Think in Folders **Prefix match**

A key is a path, and the filter is a folder. Everything inside is meant. Build your keys from general to special, and one call is enough after a change. `exact: true` hits only the folder itself.

```javascript
// Approach: fill the cache and ask it.
import { QueryClient } from "@tanstack/react-query";

const client = new QueryClient();
const keys = [["todos"], ["todos", 7], ["todos", { done: true }], ["user"]];
const reset = () => keys.forEach((k) => client.setQueryData(k, "data"));
const old = () => client.getQueryCache().getAll().filter((q) => q.state.isInvalidated).map((q) => JSON.stringify(q.queryKey));

reset();
await client.invalidateQueries({ queryKey: ["todos"] });
console.log("folder:", old());  // folder: [ '["todos"]', '["todos",7]', '["todos",{"done":true}]' ]
reset();
await client.invalidateQueries({ queryKey: ["todos"], exact: true });
console.log("exact: ", old());  // exact:  [ '["todos"]' ]
reset();
await client.invalidateQueries({ queryKey: ["todos", 7] });
console.log("item:  ", old());  // item:   [ '["todos",7]' ]
```

> **Interactive animation:** `q-key-folders`

<a id="33-router-data"></a>

## 33. Router Data APIs & URL State

### Theory

- **loader** `Load before the page shows` <!-- great -->
- **action** `Handle a form, then reload` <!-- good -->
- **useSearchParams** `State in ?a=b` <!-- great -->
- **useFetcher** `Send without changing the page` <!-- good -->

React Router can do more than match URLs. A route can have a **loader** that gets the data *before* the page is shown, and an **action** that handles its forms. After each action, the loaders run again, so the page is always up to date. The URL itself becomes a home for state.

1. **`loader({ params, request })`** returns data, and `useLoaderData()` reads it.
2. **All matching loaders start at the same time.** Parent and child do not wait for each other, so there is no waterfall.
3. **`<Form method="post">`** calls the `action` of the route. The browser does not reload.
4. **After an action, all active loaders run again.** You do not invalidate anything by hand.
5. **`redirect("/login")`** can be returned or thrown in loaders and actions.
6. **`useSearchParams()`** works like `useState`, but the value stands in the address bar.

#### Three Ways to Use React Router

- **Declarative:** `<BrowserRouter>` and `<Routes>`. Only maps URLs.
- **Data:** `createBrowserRouter` with loaders and actions. Used in this topic.
- **Framework:** with its Vite plugin, server rendering and generated types. Comparable to Next.js.

```text
Example 1: Loaders remove the waterfall

  fetch in components   [JS] [layout data] [page data] [comments]     one after the other
  loaders               [JS]
                        [layout data]
                        [page data]                                   all at once
                        [comments]
```

> **Analogy** 🎬
>
> **Picture it — a good restaurant with a booking**
>
> Without loaders you sit down, ask for the menu, order, and wait again for each course. With a booking the kitchen knows your table and your menu before you arrive. When you sit down, the food is there.

> **Interactive animation:** `rs-loader`

#### When to Use It & How to Approach Problems with It

1. **Would the user want to send or save this view?** Put its state into the URL.
2. **Every key press in the URL?** Use `replace: true`, or the back button goes through each letter.
3. **Loaders and TanStack Query together:** call `queryClient.ensureQueryData(options)` in the loader and `useSuspenseQuery` in the component. Early start plus cache.
4. **Read numbers carefully.** Everything in the URL is text, and users can change it.

```jsx
import { createMemoryRouter, Form, RouterProvider, useLoaderData, useNavigation } from "react-router";
import { render, screen, user } from "./lab";

const db = ["read"];
function Todos() {
    const todos = useLoaderData();
    const busy = useNavigation().state !== "idle";
    return <Form method="post"><output>{todos.join(", ")}</output><input name="text" /><button disabled={busy}>Add</button></Form>;
}
const router = createMemoryRouter([{
    path: "/",
    Component: Todos,
    HydrateFallback: () => <p>Loading...</p>,
    loader: async () => { console.log("loader"); return [...db]; },
    action: async ({ request }) => {
        const text = (await request.formData()).get("text");
        console.log("action", text);
        db.push(text);
        return { ok: true };
    },
}]);

render(<RouterProvider router={router} />);
await user.type(await screen.findByRole("textbox"), "write");
await user.click(screen.getByText("Add"));
console.log((await screen.findByText(/write/)).textContent);
// loader
// action write
// loader
// read, write
```

- **Strength — No loading states in components.** When the page appears, its data is there.
- **Strength — Little client code.** Loaders and actions replace many effects and states.
- **Weakness — No long-term cache.** Going back runs the loader again, unless you add a query library.
- **Weakness — Tied to the router.** A component with `useLoaderData` works only in its route.

> **Tip**
>
> Give your table a URL such as `?page=2&sort=price`. Reload, bookmark, back button and sharing then work without one more line of code.

### Questions

1. Filters are lost on reload. Move them into the URL

#### 1. `useSearchParams` with Defaults **URL is the state**

Treat the URL as the only owner. Read it, fill in defaults, and calculate the rest. Do not keep a second copy in `useState`. Leave out default values, so the address stays short.

```jsx
// Approach: one reading function, one writing function, no useState.
import { createMemoryRouter, RouterProvider, useSearchParams } from "react-router";
import { render, screen, user } from "./lab";

function useFilters() {
    const [params, setParams] = useSearchParams();
    const page = Number(params.get("page"));
    const filters = { sort: params.get("sort") ?? "name", page: Number.isInteger(page) && page > 0 ? page : 1 };
    const update = (change) => setParams((old) => {
        const next = new URLSearchParams(old);
        for (const [key, value] of Object.entries(change)) value ? next.set(key, value) : next.delete(key);
        return next;
    });
    return [filters, update];
}
function Products() {
    const [filters, update] = useFilters();
    return <button onClick={() => update({ sort: "price", page: null })}>{JSON.stringify(filters)}</button>;
}

const router = createMemoryRouter([{ path: "/products", Component: Products }], { initialEntries: ["/products?page=3&color=red"] });
render(<RouterProvider router={router} />);
console.log(screen.getByRole("button").textContent);  // {"sort":"name","page":3}
await user.click(screen.getByRole("button"));
console.log(router.state.location.search, screen.getByRole("button").textContent);
// ?color=red&sort=price {"sort":"price","page":1}
// Notice: a new sort order goes back to page 1, and the unknown parameter "color" survives.
```

> **Interactive animation:** `q-url-filters`

2. Show that parent and child loaders start together

#### 1. Log the Start Times **max() instead of sum()**

The router knows the URL and all matching routes before it renders anything. So it can call all loaders at once. Components only know their children after rendering.

```jsx
// Approach: two loaders with 30 ms each, logged in order.
import { createMemoryRouter, Outlet, RouterProvider, useLoaderData } from "react-router";
import { render, screen, sleep } from "./lab";

const slow = (name) => async () => {
    console.log(`${name}: start`);
    await sleep(30);
    console.log(`${name}: ready`);
    return name;
};
const router = createMemoryRouter([{
    path: "/",
    loader: slow("layout"),
    HydrateFallback: () => null,
    Component: () => <>{useLoaderData()} <Outlet /></>,
    children: [{ index: true, loader: slow("page"), Component: () => <b>{useLoaderData()}</b> }],
}]);

render(<RouterProvider router={router} />);
await screen.findByText("page");
// layout: start
// page: start
// layout: ready
// page: ready
// Trade-off: the slowest loader decides. Return a promise for slow extras and read it with <Await> or use().
```

> **Interactive animation:** `q-parallel-loaders`

3. A "favourite" star in a list should save without leaving the page

#### 1. `useFetcher` **A form without navigation**

`<Form>` changes the page state for everyone. A *fetcher* is an independent channel: each row has its own, with its own state. `fetcher.formData` shows what is being sent, so you get an optimistic view for free.

```jsx
// Approach: one fetcher per star, optimistic by reading its formData.
import { createMemoryRouter, RouterProvider, useFetcher, useLoaderData } from "react-router";
import { render, screen, user, sleep, act } from "./lab";

let starred = false;
function Star() {
    const fetcher = useFetcher();
    const saved = useLoaderData();
    const on = fetcher.formData ? fetcher.formData.get("on") === "true" : saved;
    return (
        <fetcher.Form method="post">
            <button name="on" value={String(!on)}>{on ? "★" : "☆"} {fetcher.state}</button>
        </fetcher.Form>
    );
}
const router = createMemoryRouter([{
    path: "/",
    Component: Star,
    HydrateFallback: () => null,
    loader: () => starred,
    action: async ({ request }) => { starred = (await request.formData()).get("on") === "true"; await sleep(30); return null; },
}]);

render(<RouterProvider router={router} />);
console.log((await screen.findByRole("button")).textContent);
await user.click(screen.getByRole("button"));
console.log(screen.getByRole("button").textContent);
await act(() => sleep(60));
console.log(screen.getByRole("button").textContent);
// ☆ idle
// ★ submitting
// ★ idle
```

> **Interactive animation:** `q-fetcher`

<a id="34-production-forms"></a>

## 34. Production Forms: React Hook Form & Zod

### Theory

- **React Hook Form** `Uncontrolled, few renders` <!-- great -->
- **Zod** `One schema for all rules` <!-- great -->
- **Share It** `Same schema on the server` <!-- great -->
- **Validate When** `On submit, then on change` <!-- good -->

Big forms need more than `FormData`: rules for each field, messages in the right place, dynamic lists, several steps. **React Hook Form** manages the fields with very few renders, because the inputs stay uncontrolled. **Zod** describes the allowed data in a *schema*. You write the rules once and use them in the browser and on the server.

1. **`register("mail")`** connects an input. Spread it: `<input {...register("mail")} />`.
2. **`handleSubmit(onValid)`** checks first and calls your function only with valid data.
3. **`formState.errors.mail?.message`** contains the message for a field.
4. **`resolver: zodResolver(schema)`** lets Zod do the checking.
5. **`schema.safeParse(data)`** returns `{ success, data }` or `{ success, error }`. It never throws.
6. **`z.coerce.number()`** turns the text of an input into a number.

```text
Example 1: One schema, two guards

  browser                          server
  input -> schema -> errors        request -> schema -> 400 or save
           (comfort)                          (safety)
             \________ the same file ________/
```

> **Analogy** 🎬
>
> **Picture it — the airport**
>
> The check on your own scales at home (browser) saves you trouble. But the airline weighs your bag again (server), because it cannot trust your scales. Both use the same rule: 23 kg.

> **Interactive animation:** `rs-schema`

#### When to Use It & How to Approach Problems with It

1. **Up to about five simple fields:** plain React with an Action ([topic 25](#25-actions)).
2. **More fields, dependencies, lists, steps:** React Hook Form and a schema.
3. **When to show errors?** First on submit, afterwards while typing. Errors in an untouched field annoy people.
4. **Server errors** such as "this mail is taken" come in with `setError("mail", { message })`.

```jsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { render, screen, user, act, sleep } from "./lab";

const schema = z.object({
    mail: z.email("Please enter a valid mail address"),
    age: z.coerce.number().min(18, "You must be 18 or older"),
});

function SignUp({ onSave }) {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) });
    return (
        <form onSubmit={handleSubmit(onSave)} noValidate>
            <input aria-label="Mail" {...register("mail")} aria-invalid={Boolean(errors.mail)} />
            {errors.mail && <p role="alert">{errors.mail.message}</p>}
            <input aria-label="Age" {...register("age")} aria-invalid={Boolean(errors.age)} />
            {errors.age && <p role="alert">{errors.age.message}</p>}
            <button disabled={isSubmitting}>Save</button>
        </form>
    );
}

render(<SignUp onSave={(data) => console.log("valid:", data)} />);
await user.type(screen.getByLabelText("Mail"), "ann@");
await user.type(screen.getByLabelText("Age"), "17");
await user.click(screen.getByRole("button"));
console.log((await screen.findAllByRole("alert")).map((p) => p.textContent));
await user.type(screen.getByLabelText("Mail"), "example.com");
await user.clear(screen.getByLabelText("Age"));
await user.type(screen.getByLabelText("Age"), "30");
await user.click(screen.getByRole("button"));
await act(() => sleep(10));
// [ 'Please enter a valid mail address', 'You must be 18 or older' ]
// valid: { mail: 'ann@example.com', age: 30 }
```

- **Strength — Rules in one place.** Browser, server and types use the same schema.
- **Strength — Fast.** Typing in one field does not render the others.
- **Weakness — One more library.** For a login form it is too much.
- **Weakness — Special components need an adapter.** A date picker without a real input is connected with `Controller`.

> **Warning**
>
> Validation in the browser is only for comfort. Anyone can send a request without your form. The server must check again, every time.

> **Tip**
>
> Connect a message to its field with `aria-describedby`, and move the focus to the first wrong field. React Hook Form does the second one for you.

### Questions

1. "Repeat password" must match, and the error belongs to the second field

#### 1. `refine` with `path` **A rule about two fields**

A rule for one field sits at the field. A rule about several fields sits at the object. `path` says where the message should appear. It also runs when a field breaks a rule such as "too short", but not when a field has the wrong type.

```javascript
// Approach: check the object, attach the message to one field.
import { z } from "zod";

const schema = z.object({
    password: z.string().min(8, "At least 8 characters"),
    repeat: z.string(),
}).refine((d) => d.password === d.repeat, { path: ["repeat"], error: "The passwords are different" });

const check = (data) => {
    const result = schema.safeParse(data);
    return result.success ? "ok" : z.flattenError(result.error).fieldErrors;
};
console.log(check({ password: "short", repeat: "x" }));
// {
//   password: [ 'At least 8 characters' ],
//   repeat: [ 'The passwords are different' ]
// }
console.log(check({ password: "long enough", repeat: "long enuff" }));
// { repeat: [ 'The passwords are different' ] }
console.log(check({ password: "long enough", repeat: "long enough" }));  // ok
```

> **Interactive animation:** `q-refine`

2. An invoice with any number of lines

#### 1. `useFieldArray` **Stable IDs for rows**

Each row needs a stable key, or deleting a row mixes up the inputs ([topic 5](#5-lists-keys)). `useFieldArray` creates an `id` for each row. Use `field.id` as key, never the index.

```jsx
// Approach: add two rows, delete the first, submit.
import { useFieldArray, useForm } from "react-hook-form";
import { render, screen, user } from "./lab";

function Invoice({ onSave }) {
    const { control, register, handleSubmit } = useForm({ defaultValues: { lines: [{ text: "" }] } });
    const { fields, append, remove } = useFieldArray({ control, name: "lines" });
    return (
        <form onSubmit={handleSubmit(onSave)}>
            {fields.map((field, i) => (
                <div key={field.id}>
                    <input {...register(`lines.${i}.text`)} />
                    <button type="button" onClick={() => remove(i)}>remove</button>
                </div>
            ))}
            <button type="button" onClick={() => append({ text: "" })}>add line</button>
            <button>save</button>
        </form>
    );
}

render(<Invoice onSave={(data) => console.log(data)} />);
await user.click(screen.getByText("add line"));
await user.type(screen.getAllByRole("textbox")[0], "design");
await user.type(screen.getAllByRole("textbox")[1], "code");
await user.click(screen.getAllByText("remove")[0]);
await user.click(screen.getByText("save"));
// { lines: [ { text: 'code' } ] }
// type="button" matters: a button without a type submits the form.
```

> **Interactive animation:** `q-field-array`

3. Should this form use a library? Decide for three cases

```text
A) search box   B) contact form with 4 fields   C) insurance claim, 6 steps, 40 fields
```

#### 1. Count Rules, Not Fields **Dependencies decide**

Fields are cheap. What costs you time are rules between fields, dynamic parts, and drafts that must survive. Count those.

```javascript
// Approach: three signs for a library.
const advise = ({ crossRules, dynamicRows, steps, live }) => {
    const signs = [crossRules > 1, dynamicRows, steps > 1].filter(Boolean).length;
    if (signs) return "React Hook Form + Zod";
    return live ? "one controlled input" : "form action + FormData (+ Zod on the server)";
};
console.log("A", advise({ crossRules: 0, dynamicRows: false, steps: 1, live: true }));
// A one controlled input
console.log("B", advise({ crossRules: 0, dynamicRows: false, steps: 1, live: false }));
// B form action + FormData (+ Zod on the server)
console.log("C", advise({ crossRules: 5, dynamicRows: true, steps: 6, live: false }));
// C React Hook Form + Zod
```

<a id="35-realtime-lists"></a>

## 35. Real-Time Data, Pagination & Infinite Lists

### Theory

- **Polling** `Ask every n seconds` <!-- ok -->
- **SSE** `Server sends, one direction` <!-- good -->
- **WebSocket** `Both directions` <!-- good -->
- **Cursor** `Better than page numbers` <!-- great -->

Some lists are too long to load at once, and some change while you look at them. For the first, load in pieces. For the second, let the server tell you about changes. Both are easy if everything flows through one cache.

1. **Offset pages** (`?page=3`) are simple and allow jumping. They repeat or skip rows when new rows arrive.
2. **Cursor pages** (`?after=id_42`) say "continue after this row". They stay correct, but you cannot jump.
3. **`useInfiniteQuery`** stores a list of pages. `getNextPageParam` finds the next cursor in the last answer.
4. **Polling** with `refetchInterval` is the simplest live update, and often good enough.
5. **Server-Sent Events** (`EventSource`) push messages from server to browser and reconnect by themselves.
6. **WebSockets** send in both directions: chat, games, editing together.

#### How to Feed Live Messages into the Cache

- **Message contains the data?** `setQueryData` writes it directly.
- **Message says only "something changed"?** `invalidateQueries`. Simple and always right.

```text
Example 1: Why offset pages repeat a row

  page 1 (offset 0): E D C      a new row F arrives at the top
  page 2 (offset 3): now the list is F E D | C B A -> C appears twice

  cursor: "after C" -> B A      correct, no matter what happens at the top
```

> **Analogy** 🎬
>
> **Picture it — a book with a bookmark**
>
> "Read on from page 200" fails when somebody glues ten new pages in at the front. A bookmark (cursor) stays at the sentence where you stopped.

> **Interactive animation:** `rs-pagination`

#### When to Use It & How to Approach Problems with It

1. **How old may the data be?** Minutes: reload on focus. Seconds: polling. Immediately: SSE or WebSocket.
2. **Who talks?** Only the server: SSE. Both: WebSocket.
3. **Feeds:** cursor and infinite list. **Tables in a back office:** pages with numbers, so people can say "page 4".
4. **After a lost connection** you have missed messages. Invalidate once after reconnecting.

```jsx
import { QueryClient, QueryClientProvider, useInfiniteQuery } from "@tanstack/react-query";
import { render, screen, user } from "./lab";

const rows = ["F", "E", "D", "C", "B", "A"];
const getRows = async (after) => {
    const start = after ? rows.indexOf(after) + 1 : 0;
    const items = rows.slice(start, start + 2);
    return { items, next: start + 2 < rows.length ? items.at(-1) : undefined };
};

function Feed() {
    const { data, fetchNextPage, hasNextPage } = useInfiniteQuery({
        queryKey: ["feed"],
        queryFn: ({ pageParam }) => getRows(pageParam),
        initialPageParam: null,
        getNextPageParam: (lastPage) => lastPage.next, // undefined = no more pages
    });
    const items = data?.pages.flatMap((page) => page.items) ?? [];
    return <><output>{items.join(" ")}</output>{hasNextPage && <button onClick={() => fetchNextPage()}>more</button>}</>;
}

render(<QueryClientProvider client={new QueryClient()}><Feed /></QueryClientProvider>);
for (const text of ["F E", "F E D C"]) {
    await screen.findByText(text);
    console.log(text);
    await user.click(screen.getByText("more"));
}
await screen.findByText("F E D C B A");
console.log("all rows, button is gone:", screen.queryByText("more") === null);
// F E
// F E D C
// all rows, button is gone: true
```

- **Strength — Fast start.** The first twenty rows are enough for the first view.
- **Strength — One cache for everything.** Live messages and requests update the same data.
- **Weakness — Endless lists have no end.** The footer is unreachable, and "where was I?" is hard to answer.
- **Weakness — Open connections cost.** Servers, proxies and phone batteries notice them.

> **Tip**
>
> Load the next piece with an `IntersectionObserver` on an empty element at the end of the list, and keep a real "Load more" button for keyboard users.

### Questions

1. New rows arrive while the user is paging. Show the duplicate and fix it

#### 1. Offset **Repeats a row**

Simulate the server. The user reads page 1, then a new row arrives, then the user asks for page 2.

```javascript
// Approach: insert a row between two requests.
let rows = ["E", "D", "C", "B", "A"];
const byOffset = (offset) => rows.slice(offset, offset + 2);
const byCursor = (after) => { const i = after ? rows.indexOf(after) + 1 : 0; return rows.slice(i, i + 2); };

let page1 = byOffset(0);
rows = ["F", ...rows]; // a new row at the top
console.log("offset:", page1, byOffset(2));  // offset: [ 'E', 'D' ] [ 'D', 'C' ]

rows = ["E", "D", "C", "B", "A"];
page1 = byCursor(null);
rows = ["F", ...rows];
console.log("cursor:", page1, byCursor(page1.at(-1)));  // cursor: [ 'E', 'D' ] [ 'C', 'B' ]
// Trade-off: the cursor needs a stable order with a unique column, for example (created_at, id).
```

> **Interactive animation:** `q-offset-cursor`

2. A price arrives by WebSocket. Write it into the query cache

#### 1. `setQueryData` in One Place **The components notice nothing**

Open the socket once, near the top of the app. Each message changes the cache entry with the same key that the components read. They do not know whether the value came from a request or from a message.

```jsx
// Approach: a fake socket, one effect, one cache.
import { useEffect } from "react";
import { QueryClient, QueryClientProvider, useQuery, useQueryClient } from "@tanstack/react-query";
import { render, screen, act } from "./lab";

const socket = Object.assign(new EventTarget(), { send(data) { this.dispatchEvent(Object.assign(new Event("message"), { data })); } });

function LivePrices() {
    const client = useQueryClient();
    useEffect(() => {
        const onMessage = (event) => {
            const { id, price } = JSON.parse(event.data);
            client.setQueryData(["price", id], price);
        };
        socket.addEventListener("message", onMessage);
        return () => socket.removeEventListener("message", onMessage);
    }, [client]);
    return null;
}
const Price = ({ id }) => <b>{useQuery({ queryKey: ["price", id], queryFn: async () => 70, staleTime: Infinity }).data}</b>;

render(<QueryClientProvider client={new QueryClient()}><LivePrices /><Price id="gold" /></QueryClientProvider>);
console.log("request:", (await screen.findByText("70")).textContent);
await act(async () => socket.send('{"id":"gold","price":71}'));
console.log("message:", (await screen.findByText("71")).textContent);
// request: 70
// message: 71
// staleTime: Infinity, because the socket keeps the data fresh.
```

> **Interactive animation:** `q-socket-cache`

3. Polling, SSE or WebSocket? Choose for four products

```text
A) build status page   B) stock ticker   C) shared whiteboard   D) unread mail counter
```

#### 1. Two Questions: How Fresh, Who Speaks? **The simplest that is enough**

Always take the simplest tool that meets the need. Polling works with every server and every proxy. SSE is plain HTTP. A WebSocket needs the most care: reconnecting, checking the login, scaling.

```javascript
// Approach: from simple to powerful.
const choose = ({ seconds, clientSends }) => (clientSends ? "WebSocket" : seconds >= 10 ? "polling" : "SSE");

const products = {
    "build status": { seconds: 10 },
    "stock ticker": { seconds: 0.5 },
    "whiteboard": { seconds: 0.1, clientSends: true },
    "mail counter": { seconds: 60 },
};
for (const [name, need] of Object.entries(products)) console.log(name.padEnd(13), choose(need));
// build status  polling
// stock ticker  SSE
// whiteboard    WebSocket
// mail counter  polling
```

> **Interactive animation:** `q-live-choice`

<a id="unit-6"></a>

## Unit 6 — Design, Types & Quality

Components that others like to use, types that catch mistakes, styles that scale, and tests that give you the courage to change things.

---

<a id="36-typescript"></a>

## 36. TypeScript with React

### Theory

- **Props** `type Props = { ... }` <!-- great -->
- **Events** `React.ChangeEvent<HTMLInputElement>` <!-- ok -->
- **State** `Mostly inferred` <!-- good -->
- **Best Tool** `Discriminated unions` <!-- great -->

This course uses JavaScript. Most teams, however, write React with **TypeScript**, which checks the types of your values before the code runs. A component without types is a function whose arguments you must guess. With types, the editor tells you which props exist, and it complains when one is missing.

1. **Type the props, infer the rest.** `function Card({ title }: { title: string })` is enough. The return type is found automatically.
2. **`children: React.ReactNode`** stands for everything React can show.
3. **`useState(0)` knows that it is a number.** Help only when the start value says too little: `useState<User | null>(null)`.
4. **Build on HTML elements:** `React.ComponentProps<"button">` contains all props of a real button.
5. **Impossible combinations become type errors** with a *discriminated union*: a common field such as `status` decides which other fields exist.
6. **Types disappear in the build.** Data from outside needs a check at runtime, for example with Zod ([topic 34](#34-production-forms)).

#### The Types You Need Every Day

- Event: `React.ChangeEvent<HTMLInputElement>`, `React.MouseEvent<HTMLButtonElement>`.
- Ref: `useRef<HTMLInputElement>(null)`.
- A setter as a prop: `(next: Filter) => void`. Simpler than `React.Dispatch<React.SetStateAction<Filter>>`.
- Type from data: `z.infer<typeof schema>` or `ReturnType<typeof load>`.

```text
Example 1: Optional props allow nonsense, a union does not

  type A = { loading: boolean; error?: string; data?: User }
           { loading: true, error: "x", data: ann }     allowed!

  type B = { status: "loading" }
         | { status: "error"; error: string }
         | { status: "ready"; data: User }
           { status: "loading", data: ann }             type error
```

> **Analogy** 🎬
>
> **Picture it — plugs and sockets**
>
> JavaScript is a table full of loose wires: you can connect everything, and you notice a mistake when it smokes. TypeScript gives each wire a plug. What does not belong together does not fit, and you notice it before you switch the power on.

> **Interactive animation:** `rs-union-props`

#### When to Use It & How to Approach Problems with It

1. **A new project:** choose the template `react-ts`. Adding types later is more work.
2. **An old project:** rename one file after the other to `.tsx`, starting with shared components.
3. **You are fighting the types?** Look at the shape of the data first. A complicated type often points to a complicated component.
4. **Avoid `any`.** Use `unknown` for foreign data and check it.

```tsx
import type { ComponentProps, ReactNode } from "react";
import { render, html } from "./lab";

type ButtonProps = ComponentProps<"button"> & { variant?: "primary" | "ghost"; icon?: ReactNode };

function Button({ variant = "primary", icon, children, ...rest }: ButtonProps) {
    return <button type="button" className={variant} {...rest}>{icon}{children}</button>;
}

render(<Button variant="ghost" icon="+" disabled aria-label="Add item">Add</Button>);
console.log(html());  // <button type="button" class="ghost" disabled="" aria-label="Add item">+Add</button>

// @ts-expect-error Type '"red"' is not assignable to type '"primary" | "ghost" | undefined'.
const wrong = <Button variant="red">Add</Button>;
```

- **Strength — Safe changes.** Rename a prop, and the editor lists every place that needs work.
- **Strength — Documentation that is always right.** The props of a component are visible while typing.
- **Weakness — Learning costs.** Generics and long error messages slow you down at first.
- **Weakness — Only while building.** Wrong data from an API gets through without a sound.

> **Key idea**
>
> Model the states, not the fields. A good union makes wrong screens impossible to write.

> **Interview**
>
> "`type` or `interface` for props?" Both work. `type` can also describe unions. Be consistent, and move on to a more interesting topic.

### Questions

1. Write a component that accepts a link *or* a button, but not both

#### 1. Discriminated Union of Props **Wrong mixtures do not compile**

A link needs `href`, a button needs `onClick`. With optional props, both or neither would be possible. Two shapes connected with `|` say exactly what you mean. `never` forbids the other field.

```tsx
// Approach: two shapes, and each forbids the field of the other.
import type { ReactNode } from "react";
import { render, html } from "./lab";

type Common = { children: ReactNode };
type AsLink = Common & { href: string; onClick?: never };
type AsButton = Common & { onClick: () => void; href?: never };

function Action(props: AsLink | AsButton) {
    return props.href !== undefined
        ? <a href={props.href}>{props.children}</a>
        : <button onClick={props.onClick}>{props.children}</button>;
}

render(<><Action href="/cart">Cart</Action><Action onClick={() => {}}>Buy</Action></>);
console.log(html());  // <a href="/cart">Cart</a><button>Buy</button>

// @ts-expect-error A link with onClick is not allowed.
const both = <Action href="/cart" onClick={() => {}}>Cart</Action>;
// @ts-expect-error One of the two is required.
const none = <Action>Nothing</Action>;
```

> **Interactive animation:** `q-link-or-button`

2. A `<Select>` that works for any kind of item and keeps its type

#### 1. A Generic Component **`<T>` connects the props**

The component does not care what the items are. But it should promise: what goes in as `items` comes out in `onPick`. The type parameter `T` connects both ends, like a label on a suitcase.

```tsx
// Approach: T is found from "items" and used in "onPick".
import { render, screen, user } from "./lab";

type SelectProps<T> = { items: T[]; label: (item: T) => string; onPick: (item: T) => void };

function PickList<T>({ items, label, onPick }: SelectProps<T>) {
    return <ul>{items.map((item) => <li key={label(item)}><button onClick={() => onPick(item)}>{label(item)}</button></li>)}</ul>;
}

const products = [{ id: 7, name: "Book", price: 9 }, { id: 8, name: "Pen", price: 2 }];
render(<PickList items={products} label={(p) => p.name} onPick={(p) => console.log(p.name, p.price * 2)} />); // p is a product
await user.click(screen.getByText("Pen"));
// Pen 4

// @ts-expect-error Property 'title' does not exist on type '{ id: number; name: string; price: number; }'.
const wrong = <PickList items={products} label={(p) => p.title} onPick={() => {}} />;
```

> **Interactive animation:** `q-generic-list`

3. The API returns something else than the type says

```text
const user = (await res.json()) as User;     // user.name.toUpperCase() crashes
```

#### 1. Check at the Border **Schema first, type from it**

`as User` is a promise you make to the compiler, not a check. Put a guard at the border of your app. The schema checks the data at runtime, and the type is derived from it, so the two cannot differ.

```typescript
// Approach: parse foreign data once, then trust it everywhere.
import { z } from "zod";

const userSchema = z.object({ id: z.number(), name: z.string() });
type User = z.infer<typeof userSchema>;

const greet = (user: User) => `Hello ${user.name.toUpperCase()}`;

const good: unknown = JSON.parse('{ "id": 1, "name": "Ann" }');
const bad: unknown = JSON.parse('{ "id": 1, "full_name": "Ann" }');

console.log(greet(userSchema.parse(good)));  // Hello ANN
const result = userSchema.safeParse(bad);
console.log(result.success ? "ok" : z.prettifyError(result.error));
// ✖ Invalid input: expected string, received undefined
//   → at name
// Trade-off: a few kilobytes and microseconds, in exchange for an error at the right place.
```

> **Interactive animation:** `q-border-check`

<a id="37-component-patterns"></a>

## 37. Component Patterns: Compound, Headless & Slots

### Theory

- **Compound** `<Tabs><Tab/></Tabs>` <!-- great -->
- **Headless** `Behaviour without looks` <!-- great -->
- **Slot** `Pass JSX as a prop` <!-- good -->
- **Controlled or Not** `Offer both` <!-- ok -->

A component that you use once may look any way it likes. A component that thirty people use for years needs a good *interface*. A few patterns have proved themselves. They all answer one question: how much does the component decide, and how much is left to the caller?

1. **Slots:** named places for JSX, `<Card header={...} footer={...}>`.
2. **Compound components:** several parts that share state through context: `<Tabs>`, `<TabList>`, `<Tab>`, `<TabPanel>`.
3. **Headless components or hooks:** they bring behaviour, keyboard control and ARIA, and no styles. Examples: Radix UI, React Aria, Base UI.
4. **Controlled and uncontrolled:** `value` + `onValueChange`, or just `defaultValue`. Good components support both.
5. **Render functions:** `children` as a function. Today a custom hook is usually simpler.

#### shadcn/ui: Copy Instead of Install

shadcn/ui is not a normal library. A command copies finished components, headless parts plus Tailwind classes, into your project. From then on the code belongs to you. You may change everything, and nobody else fixes it for you.

```text
Example 1: From closed to open

  <Tabs items={[{ title, content }]} />       easy to call, hard to adapt
        |
  <Tabs>                                      the caller decides order, layout, extras
    <TabList><Tab id="a">A</Tab> ...</TabList>
    <TabPanel id="a">...</TabPanel>
  </Tabs>
        |
  const { selected, tabProps } = useTabs()    everything is up to the caller
```

> **Analogy** 🎬
>
> **Picture it — a kitchen from the shop**
>
> A ready-made kitchen (one component, many props) is installed quickly, but it fits only one room. Modular cabinets (compound) fit every room and still belong together. A headless library delivers only the hinges and drawer runners in best quality, and you build the fronts yourself.

> **Interactive animation:** `rs-compound`

#### When to Use It & How to Approach Problems with It

1. **Used once?** No pattern. Write it down simply.
2. **Callers want "the same, but with an icon here"?** Open a slot or use `children`.
3. **Several parts must know about each other?** Compound components.
4. **Dialog, menu, combobox, date picker?** Use a headless library. The keyboard and focus rules fill whole books.

```jsx
import { createContext, use, useId, useState } from "react";
import { render, screen, user, html } from "./lab";

const TabsContext = createContext(null);

function Tabs({ defaultValue, children }) {
    const [value, setValue] = useState(defaultValue);
    const base = useId();
    return <TabsContext value={{ value, setValue, base }}>{children}</TabsContext>;
}
const TabList = ({ children }) => <div role="tablist">{children}</div>;
function Tab({ id, children }) {
    const tabs = use(TabsContext);
    const selected = tabs.value === id;
    return <button role="tab" id={`${tabs.base}-${id}`} aria-selected={selected} onClick={() => tabs.setValue(id)}>{children}</button>;
}
function TabPanel({ id, children }) {
    const tabs = use(TabsContext);
    return tabs.value === id && <div role="tabpanel" aria-labelledby={`${tabs.base}-${id}`}>{children}</div>;
}

render(
    <Tabs defaultValue="info">
        <TabList><Tab id="info">Info</Tab> <i>new!</i> <Tab id="price">Price</Tab></TabList>
        <TabPanel id="info">A good book</TabPanel>
        <TabPanel id="price">9 EUR</TabPanel>
    </Tabs>
);
await user.click(screen.getByRole("tab", { name: "Price" }));
console.log(screen.getByRole("tabpanel").textContent);  // 9 EUR
```

- **Strength — Flexible without flags.** New wishes need no new props.
- **Strength — Readable.** The structure of the call looks like the structure on the screen.
- **Weakness — More to write for the caller.** Offer a short version for the most common case.
- **Weakness — Hidden connection.** `<Tab>` works only inside `<Tabs>`. Throw a clear error if the context is missing.

> **Warning**
>
> Do not clone children with `cloneElement` to give them props. It breaks as soon as somebody puts a `<div>` in between. Use context.

### Questions

1. A `<Toggle>` that works alone and can also be controlled

```text
<Toggle defaultOn />                      remembers its state itself
<Toggle on={dark} onChange={setDark} />   the parent decides
```

#### 1. One Hook for Both Modes **`value ?? internal`**

Decide by one question: is `on` given? Then the parent owns the state, and the component only reports wishes. Otherwise it keeps its own. Put this into a hook, because you need it in each input component.

```jsx
// Approach: the prop wins if it exists, and onChange is called in both cases.
import { useState } from "react";
import { render, screen, user, cleanup } from "./lab";

function useControllable({ value, defaultValue, onChange }) {
    const [internal, setInternal] = useState(defaultValue);
    const controlled = value !== undefined;
    const set = (next) => { if (!controlled) setInternal(next); onChange?.(next); };
    return [controlled ? value : internal, set];
}
function Toggle({ on, defaultOn = false, onChange }) {
    const [value, set] = useControllable({ value: on, defaultValue: defaultOn, onChange });
    return <button aria-pressed={value} onClick={() => set(!value)}>{value ? "on" : "off"}</button>;
}

const cases = {
    "uncontrolled": <Toggle defaultOn />,
    "controlled, parent ignores it": <Toggle on={true} onChange={(v) => console.log("  asked for", v)} />,
};
for (const [name, ui] of Object.entries(cases)) {
    render(ui);
    for (let i = 0; i < 2; i++) await user.click(screen.getByRole("button"));
    console.log(name, "->", screen.getByRole("button").textContent);
    cleanup();
}
// uncontrolled -> on
//   asked for false
//   asked for false
// controlled, parent ignores it -> on
```

> **Interactive animation:** `q-controllable`

2. Give three teams the same behaviour with three different looks

#### 1. A Headless Hook **Returns props, not JSX**

Behaviour and looks change for different reasons, so separate them. The hook returns a set of props for each element (a *prop getter*). The caller spreads them on whatever element they like.

```jsx
// Approach: behaviour + ARIA in the hook, looks at the caller.
import { useId, useState } from "react";
import { render, screen, user, html } from "./lab";

function useDisclosure() {
    const [open, setOpen] = useState(false);
    const id = useId();
    return {
        open,
        buttonProps: { "aria-expanded": open, "aria-controls": id, onClick: () => setOpen((o) => !o) },
        panelProps: { id, hidden: !open },
    };
}

function FancyFaq() {
    const { open, buttonProps, panelProps } = useDisclosure();
    return <section className="fancy"><button {...buttonProps}>{open ? "▾" : "▸"} Shipping?</button><p {...panelProps}>Free</p></section>;
}
function PlainFaq() {
    const { buttonProps, panelProps } = useDisclosure();
    return <><button {...buttonProps}>Returns?</button><div {...panelProps}>30 days</div></>;
}

render(<><FancyFaq /><PlainFaq /></>);
await user.click(screen.getByRole("button", { name: /Shipping/ }));
console.log(screen.getByText("Free").hidden, screen.getByText("30 days").hidden);  // false true
console.log(screen.getByRole("button", { name: /Shipping/ }).getAttribute("aria-expanded"));  // true
```

> **Interactive animation:** `q-headless`

3. Which pattern for these four wishes?

```text
A) A page frame with a title and a place for buttons at the top right
B) A combobox with search and keyboard control   C) An accordion for all teams
D) A price label with currency
```

#### 1. Choose the Most Closed One That Works **From props to headless**

Start on the closed side and open only as far as necessary. Each step gives the caller more freedom and more work.

```javascript
// Approach: from closed to open, stop at the first fit.
const pattern = ({ needsAria, partsShareState, foreignContent }) =>
    needsAria ? "headless library + own styles" : partsShareState ? "compound components" : foreignContent ? "slot / children" : "plain props";

console.log("A", pattern({ foreignContent: true }));  // A slot / children
console.log("B", pattern({ needsAria: true }));  // B headless library + own styles
console.log("C", pattern({ partsShareState: true }));  // C compound components
console.log("D", pattern({}));  // D plain props
```

<a id="38-styling"></a>

## 38. Styling: CSS Modules, Tailwind & Design Systems

### Theory

- **CSS Modules** `Normal CSS, local names` <!-- great -->
- **Tailwind 4** `Small classes in the JSX` <!-- great -->
- **CSS-in-JS at Runtime** `Fading out` <!-- bad -->
- **Design Tokens** `CSS variables` <!-- great -->

React does not care how you style. The usual problem is global CSS: `.title` in one file changes the title in another. Today there are two good standard answers. **CSS Modules** keep normal CSS and make each class name unique. **Tailwind** gives you hundreds of tiny classes that you write directly in the JSX.

1. **CSS Modules:** `import styles from "./Card.module.css"`, then `className={styles.title}`. The build turns it into something like `_title_x7k2`.
2. **Tailwind:** `className="rounded-lg p-4 text-sm"`. The build searches your files and writes only the classes you use.
3. **Tailwind 4 is configured in CSS** with `@import "tailwindcss"` and `@theme { ... }`. A JavaScript config file is no longer needed.
4. **Design tokens** are named values: `--color-brand`. Change one variable, and the whole app follows.
5. **Libraries that create styles at runtime** (styled-components, Emotion) cost time while rendering and do not work in Server Components without extra effort. styled-components is in maintenance mode.
6. **Inline `style`** is right for values that are calculated, such as the width of a progress bar.

```css
/* app.css with Tailwind 4 */
@import "tailwindcss";

@theme {
    --color-brand: oklch(62% 0.19 255);   /* creates bg-brand, text-brand, ... */
    --radius-card: 0.75rem;               /* creates rounded-card */
}
```

#### Variants Without Chaos

```text
Example 1: A button as a table of variants

  base      "inline-flex items-center rounded-card font-medium"
  intent    primary -> "bg-brand text-white"      ghost -> "bg-transparent text-brand"
  size      sm      -> "h-8 px-3 text-sm"         md    -> "h-10 px-4"

  <Button intent="ghost" size="sm">  =  base + ghost + sm
```

> **Analogy** 🎬
>
> **Picture it — ingredients and ready meals**
>
> Tailwind is a shelf with ingredients: salt, pepper, oil. You mix them in each dish. CSS Modules are your own recipes with names. A design system is the cookbook of the house: both can follow it, because the *tokens*, the agreed amounts, are the same.

> **Interactive animation:** `rs-css-scope`

#### When to Use It & How to Approach Problems with It

1. **A team that likes writing CSS?** CSS Modules. **Speed and one common language?** Tailwind.
2. **The same long class list in three places?** Make a *component*, not a new CSS class.
3. **Dark mode:** redefine the tokens in one place instead of writing `dark:` everywhere.
4. **Never build class names from pieces.** `"text-" + color` cannot be found by the Tailwind build.

```jsx
import { render, html } from "./lab";

// A tiny version of the popular library "class-variance-authority".
const variants = (base, table, defaults) => (choice = {}) =>
    [base, ...Object.keys(table).map((key) => table[key][choice[key] ?? defaults[key]])].filter(Boolean).join(" ");

const button = variants("inline-flex rounded-card", {
    intent: { primary: "bg-brand text-white", ghost: "bg-transparent text-brand" },
    size: { sm: "h-8 px-3", md: "h-10 px-4" },
}, { intent: "primary", size: "md" });

const Button = ({ intent, size, className = "", ...rest }) => (
    <button className={`${button({ intent, size })} ${className}`.trim()} {...rest} />
);

render(<><Button>Save</Button><Button intent="ghost" size="sm">Cancel</Button></>);
console.log(html());
// <button class="inline-flex rounded-card bg-brand text-white h-10 px-4">Save</button><button class="inline-flex rounded-card bg-transparent text-brand h-8 px-3">Cancel</button>
```

- **Strength — Local by default.** Deleting a component deletes its styles too.
- **Strength — Small files.** With Tailwind the CSS stops growing, because classes are reused.
- **Weakness — Tailwind makes long lines.** The JSX gets harder to read until you split it into components.
- **Weakness — CSS Modules need names.** You switch between two files and think of names all day.

> **Warning**
>
> In Tailwind the order in the `class` attribute does not decide. With `p-4 p-2` the one that comes later in the *generated CSS* wins. The helper `tailwind-merge` removes such conflicts.

### Questions

1. The red colour appears in development but not on the live page

```text
<p className={`text-${error ? "red" : "green"}-600`}>
```

#### 1. Write Whole Class Names **The build searches text**

Tailwind does not run your code. It searches your files for words that look like classes. `text-${...}-600` is not such a word. Write the full names, and let the code only choose between them.

```javascript
// Approach: do what the build does, with a simple search.
const known = new Set(["text-red-600", "text-green-600", "p-4"]);
const scan = (source) => source.split(/[\s"'`{}<>=]+/).filter((word) => known.has(word));

const broken = '<p className={`p-4 text-${error ? "red" : "green"}-600`}>';
const fixed = '<p className={error ? "p-4 text-red-600" : "p-4 text-green-600"}>';

console.log("found in broken:", scan(broken));  // found in broken: [ 'p-4' ]
console.log("found in fixed: ", [...new Set(scan(fixed))]);
// found in fixed:  [ 'p-4', 'text-red-600', 'text-green-600' ]
// In development it worked by accident, because another file used the same class.
```

> **Interactive animation:** `q-tailwind-scan`

2. Add dark mode without touching any component

#### 1. Change the Tokens **1 place**

Components should not know colours, only roles: "surface", "text", "brand". The roles are CSS variables. A theme is then nothing more than another set of values.

```css
:root {
    color-scheme: light;
    --surface: #ffffff;
    --text: #1a1a1a;
}
:root[data-theme="dark"] {
    color-scheme: dark;
    --surface: #14171c;
    --text: #e8eaed;
}
.card { background: var(--surface); color: var(--text); }
```

```jsx
// Approach: one attribute on <html>, everything else follows.
import { useEffect, useState } from "react";
import { render, screen, user } from "./lab";

function ThemeSwitch() {
    const [theme, setTheme] = useState(() => localStorage.getItem("theme") ?? "light");
    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        localStorage.setItem("theme", theme);
    }, [theme]);
    return <button aria-pressed={theme === "dark"} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>Dark mode</button>;
}

render(<ThemeSwitch />);
await user.click(screen.getByRole("button"));
console.log(document.documentElement.outerHTML.slice(0, 24), localStorage.getItem("theme"));
// <html data-theme="dark"> dark
// With server rendering, set the attribute in a small script in <head>, or the page flashes white first.
```

> **Interactive animation:** `q-dark-tokens`

3. Choose a styling solution for three teams

```text
A) Next.js app, 5 developers, no designer   B) design system used by 12 teams
C) old app with 200 global CSS files
```

#### 1. Look at People and Rendering **Not at fashion**

Two questions decide: does it run without JavaScript in the browser (needed for Server Components), and does it fit the people? Everything else is taste.

```javascript
// Approach: exclude what does not fit, then choose by team.
const choose = ({ sharedByTeams, legacyCss, likesUtilities }) =>
    legacyCss ? "CSS Modules, file by file (your CSS stays valid)"
        : sharedByTeams ? "tokens as CSS variables + headless components"
            : likesUtilities ? "Tailwind + shadcn/ui" : "CSS Modules";
console.log("A", choose({ likesUtilities: true }));  // A Tailwind + shadcn/ui
console.log("B", choose({ sharedByTeams: true }));  // B tokens as CSS variables + headless components
console.log("C", choose({ legacyCss: true }));  // C CSS Modules, file by file (your CSS stays valid)
```

<a id="39-accessibility"></a>

## 39. Accessibility

### Theory

- **First Rule** `Use the right HTML element` <!-- great -->
- **Keyboard** `Everything must work without a mouse` <!-- great -->
- **ARIA** `Only when HTML is not enough` <!-- ok -->
- **useId** `Connect label and field` <!-- good -->

**Accessibility** means that people can use your page in different ways: with a keyboard, a screen reader, large text, or one hand. It is required by law in many countries, and it helps everybody. React does not make it harder. But it also does not stop you from turning a `<div>` into a bad button.

1. **Use real elements.** `<button>` can be focused, reacts to Enter and Space, and is announced as "button". A `<div onClick>` does none of this.
2. **Every input needs a name.** Use `<label>`, or `aria-label` for icon buttons.
3. **Focus must be visible and make sense.** When a dialog opens, focus moves in. When it closes, focus goes back.
4. **Announce changes.** `role="status"` for "Saved", `role="alert"` for errors.
5. **Colour alone is not enough.** Red text also needs an icon or a word.
6. **ARIA is a promise.** `role="tab"` says that arrow keys work. You have to build that yourself.

```text
Example 1: What a screen reader hears

  <div class="btn" onclick>X</div>             "X"                (what is that?)
  <button>X</button>                           "X, button"        (better)
  <button aria-label="Close dialog">X</button> "Close dialog, button"
```

> **Analogy** 🎬
>
> **Picture it — a house with a ramp**
>
> A ramp was built for wheelchairs. Then parents with prams used it, travellers with suitcases, and the delivery service. Building it with the house costs little. Adding it later means breaking up stairs.

> **Interactive animation:** `rs-a11y-tree`

#### When to Use It & How to Approach Problems with It

1. **Put the mouse away for five minutes** and use your page with Tab, Enter, Escape and the arrow keys. This finds more than any tool.
2. **Install `eslint-plugin-jsx-a11y`** and run an axe check in your tests. Tools find about a third to a half of the problems.
3. **Complex widgets:** use a headless library ([topic 37](#37-component-patterns)).
4. **After a page change without reload,** set the title and move the focus to the new heading.

```jsx
import { useId } from "react";
import { render, screen } from "./lab";

function Field({ label, error, ...input }) {
    const id = useId();
    return (
        <>
            <label htmlFor={id}>{label}</label>
            <input id={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...input} />
            {error && <p id={`${id}-error`} role="alert">{error}</p>}
        </>
    );
}

render(<><Field label="Mail" type="email" error="Please enter a mail address" /><Field label="Name" /></>);
const mail = screen.getByRole("textbox", { name: "Mail" }); // found by its accessible name
console.log(mail.getAttribute("aria-invalid"), "|", document.getElementById(mail.getAttribute("aria-describedby")).textContent);
// true | Please enter a mail address
```

- **Strength — Better for everybody.** Keyboard users, people in bright sunlight, search engines, your own tests.
- **Strength — Testable.** If Testing Library finds your button by its role, a screen reader does too.
- **Weakness — Not automatic.** Tools do not notice that a focus order is confusing.
- **Weakness — Custom widgets are hard.** A correct combobox takes weeks.

> **Warning**
>
> `outline: none` without a replacement makes your page unusable for keyboard users. Style `:focus-visible` instead.

> **Tip**
>
> Write tests with `getByRole`. Every query that fails shows you a real problem for real people.

### Questions

1. Repair this "button"

```text
<div className="btn" onClick={save}><Icon name="disk" /></div>
```

#### 1. Rebuild It with ARIA **4 things to add by hand**

You can add everything that is missing: role, focus, keys, a name. Count the lines. This is what the browser gives you for free.

```jsx
// Approach: add role, tabIndex, key handling and a name.
import { render, screen, user, cleanup } from "./lab";

const DivButton = ({ onSave }) => <div onClick={onSave}>[disk]</div>;
const AriaButton = ({ onSave }) => (
    <div role="button" tabIndex={0} aria-label="Save" onClick={onSave}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSave(); } }}>[disk]</div>
);
const RealButton = ({ onSave }) => <button aria-label="Save" onClick={onSave}>[disk]</button>;

for (const Button of [DivButton, AriaButton, RealButton]) {
    let saved = 0;
    render(<Button onSave={() => saved++} />);
    await user.tab();
    await user.keyboard("{Enter} ");
    console.log(`${Button.name}: found by role ${Boolean(screen.queryByRole("button", { name: "Save" }))}, saved ${saved}x by keyboard`);
    cleanup();
}
// DivButton: found by role false, saved 0x by keyboard
// AriaButton: found by role true, saved 2x by keyboard
// RealButton: found by role true, saved 2x by keyboard
// The last version is the shortest and the best.
```

> **Interactive animation:** `q-div-button`

2. A dialog that behaves

```text
Requirements: focus moves in, Escape closes, focus returns to the button,
the page behind cannot be reached.
```

#### 1. The Native `<dialog>` **The browser does the work**

`showModal()` gives you focus handling, Escape, the layer above everything and an unreachable background. You only connect it with your state. An effect keeps the element in step with the prop.

```jsx
import { useEffect, useRef } from "react";

export function Dialog({ open, onClose, title, children }) {
    const ref = useRef(null);

    useEffect(() => {
        const dialog = ref.current;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close(); // focus goes back to the opening button
    }, [open]);

    return (
        <dialog ref={ref} onClose={onClose} aria-labelledby="dialog-title">
            <h2 id="dialog-title">{title}</h2>
            {children}
            <button onClick={onClose}>Close</button>
        </dialog>
    );
}
```

- **Escape** triggers the `close` event, so `onClose` also updates your state.
- **No portal needed.** A modal dialog always lies on top, whatever `z-index` or `overflow` the parents have.

> **Interactive animation:** `q-dialog-focus`

3. The search shows "12 results", but the screen reader says nothing

#### 1. A Live Region **Changes are read out**

A screen reader reads what has the focus. The number changes somewhere else. `role="status"` turns an element into a loudspeaker: when its content changes, it is read out, politely, after the current sentence. The element must exist *before* the text changes.

```jsx
// Approach: the region is always there, only its text changes.
import { useState } from "react";
import { render, screen, user } from "./lab";

const all = ["apple", "apricot", "pear"];
function Search() {
    const [query, setQuery] = useState("");
    const hits = all.filter((x) => x.includes(query));
    return (
        <>
            <input aria-label="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
            <p role="status">{query && `${hits.length} result${hits.length === 1 ? "" : "s"}`}</p>
        </>
    );
}

render(<Search />);
const region = screen.getByRole("status"); // exists before the search
await user.type(screen.getByRole("textbox"), "ap");
console.log(region.textContent, "| same element:", region === screen.getByRole("status"));
// 2 results | same element: true
```

> **Interactive animation:** `q-live-region`

<a id="40-testing"></a>

## 40. Testing Components: Vitest, Testing Library & MSW

### Theory

- **Test What** `Behaviour, not details` <!-- great -->
- **Find By** `Role and name` <!-- great -->
- **Network** `Mock with MSW, not fetch` <!-- good -->
- **Runs In** `Node + jsdom, or a real browser` <!-- ok -->

A good test uses your component like a person does: find the button with this name, click it, look at what appears. Then you can rewrite the inside and the test stays green. **Vitest** runs the tests, **Testing Library** finds and clicks, and **MSW** answers requests like a real server.

1. **Search by role and name:** `getByRole("button", { name: "Save" })`. Then by label, then by text. `data-testid` is the last choice.
2. **`getBy` throws, `queryBy` returns null, `findBy` waits.** Use `queryBy` for "is not there" and `findBy` for "appears later".
3. **`userEvent` instead of `fireEvent`.** It performs whole actions: focus, keys, input, click.
4. **Do not test state, props or the number of renders.** The user cannot see them.
5. **MSW intercepts requests at the network.** Your `fetch`, your query cache and your error handling really run.
6. **Many tests of single functions, more tests of whole features, a few end-to-end tests** ([topic 41](#41-playwright)).

```javascript
// vite.config.js
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],
    test: { environment: "jsdom", globals: true, setupFiles: "./setup.js" },
});
// setup.js: import "@testing-library/jest-dom/vitest";
```

```jsx
// Login.test.jsx
import { expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Login } from "./Login";

test("sends the mail address and shows a greeting", async () => {
    const user = userEvent.setup();
    const onLogin = vi.fn().mockResolvedValue({ name: "Ann" });
    render(<Login onLogin={onLogin} />);

    await user.type(screen.getByLabelText("Mail"), "ann@example.com");
    await user.click(screen.getByRole("button", { name: "Log in" }));

    expect(onLogin).toHaveBeenCalledWith("ann@example.com");
    expect(await screen.findByRole("status")).toHaveTextContent("Hello Ann");
});
```

```text
Example 1: Which query?

  must be there now         getByRole      throws a helpful error with all roles
  must not be there         queryByRole    returns null
  appears after a request   findByRole     waits up to 1 second
```

> **Analogy** 🎬
>
> **Picture it — a test drive**
>
> A good car tester gets in, drives, brakes and looks at the speedometer. They do not open the bonnet to count screws. If the engine is replaced by an electric one, the test drive stays the same.

> **Interactive animation:** `rs-test-flow`

#### When to Use It & How to Approach Problems with It

1. **Start with the most important path:** what would cost money or customers if it broke?
2. **Every bug gets a test first.** Write a test that shows the bug, then repair it.
3. **"not wrapped in act(...)"?** Something changed after your test was finished. Wait for the visible result with `findBy`.
4. **A test is hard to write?** Often the component does too much. Take the logic out into a function or a hook.

```jsx
// The same steps, runnable with the helper of this course.
import { useState } from "react";
import { render, screen, user } from "./lab";

function Login({ onLogin }) {
    const [name, setName] = useState(null);
    if (name) return <p role="status">Hello {name}</p>;
    return (
        <form action={async (data) => setName((await onLogin(data.get("mail"))).name)}>
            <label>Mail <input name="mail" /></label>
            <button>Log in</button>
        </form>
    );
}

const calls = [];
render(<Login onLogin={async (mail) => { calls.push(mail); return { name: "Ann" }; }} />);
await user.type(screen.getByLabelText("Mail"), "ann@example.com");
await user.click(screen.getByRole("button", { name: "Log in" }));
console.log((await screen.findByRole("status")).textContent, calls);  // Hello Ann [ 'ann@example.com' ]
console.log("form is gone:", screen.queryByRole("button") === null);  // form is gone: true
```

- **Strength — Courage.** You can change old code, because the tests tell you what breaks.
- **Strength — Documentation.** Test names say what the component promises.
- **Weakness — jsdom is not a browser.** It knows no layout, so sizes, scrolling and real CSS cannot be tested there.
- **Weakness — Wrong tests hinder.** If each small change breaks ten tests, they test the inside.

> **Key idea**
>
> "The more your tests resemble the way your software is used, the more confidence they can give you." This sentence by Kent C. Dodds is the whole philosophy of Testing Library.

### Questions

1. This test breaks at every refactoring. Rewrite it

```text
expect(container.querySelector(".cart > div:nth-child(2) span").textContent).toBe("2");
expect(setCountSpy).toHaveBeenCalledWith(2);
```

#### 1. Test What the User Notices **Same promise, other inside**

The test knows CSS classes, nesting and an internal function. All three may change without anyone noticing anything on the page. Ask: "How would I explain this check to a user?" Then write that.

```jsx
// Approach: run both tests against two versions of the component.
import { useReducer, useState } from "react";
import { render, screen, user, cleanup } from "./lab";

function CartV1() {
    const [n, setN] = useState(1);
    return <div className="cart"><div><button onClick={() => setN(n + 1)}>Add</button></div><div><span role="status">{n} items</span></div></div>;
}
function CartV2() { // rewritten: reducer, other tags, no classes
    const [n, add] = useReducer((x) => x + 1, 1);
    return <section><output>{n} items</output><button onClick={add}>Add</button></section>;
}

const tests = {
    "tests the inside": (c) => c.querySelector(".cart > div:nth-child(2) span")?.textContent === "2 items",
    "tests the behaviour": () => screen.getByRole("status").textContent === "2 items",
};
for (const Cart of [CartV1, CartV2]) {
    for (const [name, check] of Object.entries(tests)) {
        const { container } = render(<Cart />);
        await user.click(screen.getByRole("button", { name: "Add" }));
        console.log(Cart.name, "|", name.padEnd(19), "|", check(container) ? "pass" : "FAIL");
        cleanup();
    }
}
// CartV1 | tests the inside    | pass
// CartV1 | tests the behaviour | pass
// CartV2 | tests the inside    | FAIL
// CartV2 | tests the behaviour | pass
```

> **Interactive animation:** `q-brittle-test`

2. Test loading, data and error of a component with a request

#### 1. Mock the Network with MSW **Three answers, one component**

If you replace your own `api.js`, you do not test it. MSW sits one level deeper: your code sends a real `fetch`, and MSW answers. For a single test you override the answer with `server.use`.

```jsx
// Approach: a normal answer by default, an error for one test.
import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import { render, screen, cleanup } from "./lab";

const url = "http://localhost/api/user";
const server = setupServer(http.get(url, () => HttpResponse.json({ name: "Ann" })));
server.listen({ onUnhandledRequest: "error" });

function Profile() {
    const { data, error, isPending } = useQuery({
        queryKey: ["user"],
        queryFn: async () => { const res = await fetch(url); if (!res.ok) throw new Error(`Server says ${res.status}`); return res.json(); },
    });
    if (isPending) return <p>Loading...</p>;
    return error ? <p role="alert">{error.message}</p> : <h1>{data.name}</h1>;
}
const show = () => render(<QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}><Profile /></QueryClientProvider>);

show();
console.log(screen.getByText("Loading...").textContent, "->", (await screen.findByRole("heading")).textContent);
cleanup();

server.use(http.get(url, () => new HttpResponse(null, { status: 500 })));
show();
console.log((await screen.findByRole("alert")).textContent);
server.close();
// Loading... -> Ann
// Server says 500
// retry: false, otherwise the test waits for three more attempts.
```

> **Interactive animation:** `q-msw`

3. What should you test in a shopping cart, and on which level?

#### 1. Rules, Features, Journeys **Few slow ones, many fast ones**

Pure rules are tested as functions, in microseconds. Connected behaviour is tested as a component. One journey through the real app proves that everything fits together.

```javascript
// Approach: the rule is a function, so the test needs no React.
const total = (items, coupon) => {
    const sum = items.reduce((s, i) => s + i.price * i.amount, 0);
    return coupon === "HALF" ? Math.round(sum / 2 * 100) / 100 : sum;
};
const cases = [
    ["empty cart", [[]], 0],
    ["amount counts", [[{ price: 3, amount: 2 }]], 6],
    ["coupon rounds to cents", [[{ price: 9.99, amount: 1 }], "HALF"], 5],
];
for (const [name, args, expected] of cases) console.log(total(...args) === expected ? "pass" : "FAIL", name);
// pass empty cart
// pass amount counts
// pass coupon rounds to cents
// Component test: "Add" shows the new total. End-to-end test: search, add, pay.
```

> **Interactive animation:** `q-test-levels`

<a id="41-playwright"></a>

## 41. End-to-End Testing with Playwright

### Theory

- **Browser** `Chromium, Firefox, WebKit` <!-- great -->
- **Waiting** `Automatic` <!-- great -->
- **Speed** `Seconds, not milliseconds` <!-- ok -->
- **How Many** `Only the important journeys` <!-- good -->

An **end-to-end test** opens a real browser, loads your real app and goes through a journey: search, add to cart, pay. It is the only test that proves that server, network, routing and layout work *together*. **Playwright** controls the browser and waits by itself until an element is ready.

1. **`page.getByRole(...)`** finds elements as Testing Library does. These are *locators*: they search again each time they are used.
2. **Actions wait automatically** until the element is visible, enabled and no longer moving.
3. **Assertions wait too:** `await expect(locator).toHaveText("2")` tries again for up to five seconds.
4. **Every test gets a fresh browser context:** no cookies and no storage from other tests.
5. **`webServer` in the config** starts your app before the tests.
6. **The trace viewer** shows every step with a picture, network and console. Turn it on for the first retry.

```javascript
// playwright.config.js
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
    testDir: "./e2e",
    use: { baseURL: "http://localhost:4173", trace: "on-first-retry" },
    retries: process.env.CI ? 2 : 0,
    webServer: { command: "npm run build && npm run preview", url: "http://localhost:4173", reuseExistingServer: !process.env.CI },
    projects: [
        { name: "desktop", use: { ...devices["Desktop Chrome"] } },
        { name: "phone", use: { ...devices["iPhone 15"] } },
    ],
});
```

```javascript
// e2e/rename.spec.js
import { expect, test } from "@playwright/test";

test("renames a product", async ({ page }) => {
    await page.goto("/products/1");
    await page.getByLabel("Name").fill("Atlas");
    await page.getByRole("button", { name: "Rename" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Atlas");
});
```

```text
Example 1: Who finds which mistake?

  mistake                               unit   component   end-to-end
  wrong rounding                        yes    yes         too late
  button is not connected               -      yes         yes
  API sends another field name          -      -           yes
  button lies under the cookie banner   -      -           yes
```

> **Analogy** 🎬
>
> **Picture it — a dress rehearsal**
>
> Musicians practise alone (unit) and in small groups (component). Before the concert there is one rehearsal with everybody, on the real stage, with real light. You do not learn your notes there. You find out that the piano does not fit through the door.

> **Interactive animation:** `rs-e2e-wait`

#### When to Use It & How to Approach Problems with It

1. **Choose five to ten journeys** whose failure would be an emergency.
2. **Never write `waitForTimeout(3000)`.** Wait for something visible.
3. **A test that fails sometimes is broken.** The usual reasons are shared data, fixed waiting times and animations.
4. **Log in once** in a setup step, save the cookies with `storageState`, and reuse them.

```javascript
// Why automatic waiting works: ask again until it is true or the time is up.
async function expectText(read, expected, { timeout = 500, interval = 10 } = {}) {
    const end = performance.now() + timeout;
    let last;
    while (performance.now() < end) {
        last = read();
        if (last === expected) return "pass";
        await new Promise((r) => setTimeout(r, interval));
    }
    return `FAIL: expected "${expected}", last seen "${last}"`;
}

let page = "Loading...";
setTimeout(() => { page = "2 items"; }, 60); // the server needs a moment
console.log("fixed look:   ", page === "2 items" ? "pass" : "FAIL");  // fixed look:    FAIL
console.log("patient look: ", await expectText(() => page, "2 items"));  // patient look:  pass
console.log("wrong text:   ", await expectText(() => page, "3 items", { timeout: 50 }));
// wrong text:    FAIL: expected "3 items", last seen "2 items"
```

- **Strength — Real proof.** If the journey works here, it works for the user.
- **Strength — Three browser engines.** Differences in Safari show up without a Mac.
- **Weakness — Slow and expensive.** Ten thousand unit tests run in the time of a few journeys.
- **Weakness — Many reasons to fail.** The cause is harder to find than in a small test.

> **Tip**
>
> `npx playwright codegen http://localhost:5173` opens your app and writes the test while you click. Clean it up afterwards.

### Questions

1. This test fails on every tenth run

```text
await page.click(".submit");
await page.waitForTimeout(2000);
expect(await page.locator(".count").textContent()).toBe("2");
```

#### 1. Replace Time by Condition **Fast when fast, patient when slow**

Two seconds are too long on good days and too short on bad ones. The line `textContent()` reads *once*. `expect(locator)` reads until it fits. The test gets faster *and* more stable.

```javascript
// Approach: simulate 200 runs with a server that is sometimes slow.
const serverTimes = Array.from({ length: 200 }, (_, i) => (i % 10 === 0 ? 2600 : 300)); // ms, every tenth is slow
const runs = {
    "fixed 2000 ms": (t) => ({ ok: t <= 2000, time: 2000 }),
    "until visible": (t) => ({ ok: t <= 5000, time: t + 50 }),
};
for (const [name, run] of Object.entries(runs)) {
    const results = serverTimes.map(run);
    const failed = results.filter((r) => !r.ok).length;
    const minutes = results.reduce((s, r) => s + r.time, 0) / 60_000;
    console.log(`${name}: ${failed} of 200 failed, ${minutes.toFixed(1)} minutes`);
}
// fixed 2000 ms: 20 of 200 failed, 6.7 minutes
// until visible: 0 of 200 failed, 1.9 minutes
```

> **Interactive animation:** `q-flaky`

2. Tests influence each other: "expected 1 order, found 3"

#### 1. Own Data per Test **Independent in any order**

Tests run at the same time and in any order. If two use the same customer, they see each other's orders. Give each test its own data, created through the API and not by clicking.

```javascript
// Approach: a unique customer per test.
const orders = [];
const placeOrder = (customer) => orders.push({ customer });
const count = (customer) => orders.filter((o) => o.customer === customer).length;

const runShared = () => { placeOrder("test@example.com"); return count("test@example.com") === 1; };
console.log("shared customer:", [runShared(), runShared(), runShared()]);
// shared customer: [ true, false, false ]

let n = 0;
const runOwn = () => { const me = `test-${++n}@example.com`; placeOrder(me); return count(me) === 1; };
console.log("own customer:   ", [runOwn(), runOwn(), runOwn()]);  // own customer:    [ true, true, true ]
// Trade-off: a little more setup. Clean up in bulk, for example every night.
```

> **Interactive animation:** `q-shared-data`

3. Pick the journeys for a ticket shop

```text
search, filter by date, choose a seat, pay, refund, change language,
newsletter, FAQ, log in, edit profile picture
```

#### 1. Damage Times Frequency **Top 4**

Multiply how bad a failure is by how many people it hits. Take the top of the list, and test the rest on a lower level.

```javascript
// Approach: score every journey and cut the list.
const journeys = {
    search: [3, 5], pay: [5, 4], "choose seat": [5, 4], "log in": [4, 4], refund: [4, 1],
    "filter by date": [2, 3], language: [2, 1], newsletter: [1, 1], faq: [1, 2], "profile picture": [1, 1],
}; // [damage, how often]
const ranked = Object.entries(journeys).map(([name, [d, f]]) => [name, d * f]).sort((a, b) => b[1] - a[1]);
console.log("end-to-end:", ranked.slice(0, 4).map(([n, s]) => `${n} (${s})`).join(", "));
// end-to-end: pay (20), choose seat (20), log in (16), search (15)
console.log("lower level:", ranked.slice(4).map(([n]) => n).join(", "));
// lower level: filter by date, refund, language, faq, newsletter, profile picture
```

<a id="42-debugging"></a>

## 42. Debugging & Common React Errors

### Theory

- **First Step** `Read the whole message` <!-- great -->
- **Second Step** `Make it small` <!-- great -->
- **Tool 1** `React DevTools: Components` <!-- good -->
- **Tool 2** `React DevTools: Profiler` <!-- good -->

React errors repeat. If you know the ten most common messages, you save hours. For everything else there is a method: make the problem visible, make it small, and change only one thing at a time.

1. **Read the first line and the component stack.** The stack shows which component was being rendered.
2. **Reproduce it reliably.** A bug you can cause at will is half solved.
3. **Follow the data backwards:** wrong screen, wrong prop, wrong state, wrong event. Stop where the value is still right.
4. **Halve the problem.** Remove half of the component. Still there? Go on with this half.
5. **Do not silence, understand.** A key made of the index or a disabled lint rule only hides the bug.

#### The Ten Messages You Will Meet

1. **"Objects are not valid as a React child":** you render an object. Show one of its properties.
2. **"Each child in a list should have a unique key":** add a stable ID.
3. **"Too many re-renders":** you set state while rendering, usually `onClick={set(1)}`.
4. **"Maximum update depth exceeded":** an effect or a selector starts itself again.
5. **"Rendered fewer/more hooks than expected":** a hook stands after a `return` or in an `if`.
6. **"Invalid hook call":** a hook outside of a component, or two copies of React in the project.
7. **"Cannot read properties of undefined (reading 'map')":** the data is not there yet. Handle the loading state.
8. **"Hydration failed":** server and browser rendered different things ([topic 44](#44-hydration)).
9. **"A component is changing an uncontrolled input":** the value was `undefined` first ([topic 9](#9-forms)).
10. **"Element type is invalid ... got: undefined":** wrong import, mostly `{ Card }` and `Card` mixed up.

```text
Example 1: From symptom to suspect

  nothing happens          -> handler not connected? state mutated?
  one step behind          -> read state right after set (snapshot)
  old value                -> stale closure, missing dependency
  runs twice               -> StrictMode (fine) or missing cleanup
  loops                    -> new object in a dependency list or selector
  wrong row                -> index as key
  lost input               -> component type or key changes
```

> **Analogy** 🎬
>
> **Picture it — a doctor**
>
> A doctor does not prescribe pills after the word "headache". They ask when, how often and what changed. Then they rule out one cause after the other. "Restart the server and delete node_modules" is the painkiller among developers.

> **Interactive animation:** `rs-debug-path`

#### When to Use It & How to Approach Problems with It

1. **The screen is wrong:** open the *Components* tab, click on the component, and compare props and state with what you expect.
2. **It is slow:** open the *Profiler*, record, and look for the widest bar and the reason "why did this render?".
3. **It happens only in production:** use source maps and an error service. Messages in production are shortened to numbers, and react.dev explains them.
4. **You are stuck for thirty minutes?** Explain the problem aloud, or build a minimal example. Both work surprisingly often.

```jsx
// Provoke five of the ten messages and read them carefully.
import { useState } from "react";
import { render, cleanup } from "./lab";

const mistakes = {
    "object as child": () => <p>{{ a: 1 }}</p>,
    "set while rendering": function A() { const [, set] = useState(0); set({}); return null; },
    "data not there": ({ items }) => <ul>{items.map((i) => <li>{i}</li>)}</ul>,
    "wrong import": () => { const Card = undefined; return <Card />; },
};
const error = console.error;
console.error = () => {}; // only the thrown message is interesting here
for (const [name, Mistake] of Object.entries(mistakes)) {
    try { render(<Mistake />); } catch (e) { console.log(`${name}: ${e.message.split(/[.(] ?/)[0]}`); }
    cleanup();
}
console.error = error;
try { useState(0); } catch (e) { console.log(`hook outside: ${e.message.split(". ")[0]}`); }
// object as child: Objects are not valid as a React child
// set while rendering: Too many re-renders
// data not there: Cannot read properties of undefined
// wrong import: Element type is invalid: expected a string
// hook outside: Invalid hook call
```

- **Strength — Messages are good.** React errors usually name the cause and link to an explanation.
- **Strength — Tools are free.** React DevTools show everything the page hides.
- **Weakness — Two runs confuse.** StrictMode logs appear twice, the second one greyed out.
- **Weakness — Long traces.** With many libraries, your own line hides between fifty others.

> **Warning**
>
> `console.log(state)` right after `setState` shows the old value. That is no bug, it is the snapshot ([topic 7](#7-state-snapshot)).

> **Tip**
>
> Set *conditional breakpoints* in the browser: a right click on the line number, then for example `item.id === 7`. Better than a hundred logs.

### Questions

1. After two clicks the counter shows 3

```text
Development: 3. Production: 2. The handler contains:
setItems((old) => { old.push(item); return [...old]; });
```

#### 1. StrictMode Shows an Impure Updater **Runs twice on purpose**

React calls updater functions twice in development. A pure function gives the same result both times. This one changes the old array, so the second call adds the item again. (The very first click looks right, because React calculates it in advance with a single call.) StrictMode is not wrong, the function is.

```jsx
// Approach: run both updaters under StrictMode.
import { StrictMode, useState } from "react";
import { render, screen, user, cleanup } from "./lab";

const updaters = {
    impure: (old) => { old.push("book"); return [...old]; },
    pure: (old) => [...old, "book"],
};
for (const [name, update] of Object.entries(updaters)) {
    const Cart = () => {
        const [items, setItems] = useState([]);
        return <button onClick={() => setItems(update)}>{items.length}</button>;
    };
    render(<StrictMode><Cart /></StrictMode>);
    for (let i = 0; i < 2; i++) await user.click(screen.getByRole("button"));
    console.log(name, "->", screen.getByRole("button").textContent);
    cleanup();
}
// impure -> 3
// pure -> 2
```

> **Interactive animation:** `q-strict-double`

2. "The page is slow." Find out why in five minutes

#### 1. Measure, Then Name the Reason **`<Profiler>`**

Do not guess. Record one interaction and ask three questions: which component takes the most time, how often does it render, and why? The DevTools show it as a picture. The `<Profiler>` component gives you the same numbers in code.

```jsx
// Approach: measure the renders of one subtree.
import { Profiler, useState } from "react";
import { render, screen, user } from "./lab";

const log = {};
const onRender = (id, phase, actualDuration) => { (log[id] ??= []).push(`${phase}${actualDuration > 15 ? " SLOW" : ""}`); };

function Slow() { const end = performance.now() + 20; while (performance.now() < end); return <p>chart</p>; }
function Page() {
    const [text, setText] = useState("");
    return (
        <>
            <Profiler id="input" onRender={onRender}><input value={text} onChange={(e) => setText(e.target.value)} /></Profiler>
            <Profiler id="chart" onRender={onRender}><Slow /></Profiler>
        </>
    );
}

render(<Page />);
await user.type(screen.getByRole("textbox"), "ab");
console.log(log);
// {
//   input: [ 'mount', 'update', 'update' ],
//   chart: [ 'mount SLOW', 'update SLOW', 'update SLOW' ]
// }
// The chart does not depend on the text, but it renders for every key. Move the state of the input down.
```

> **Interactive animation:** `q-profiler`

3. Which suspect for each symptom?

```text
A) After sorting, the ticked checkboxes belong to other rows
B) The effect sends requests without end   C) A click has an effect only the second time
```

#### 1. From Symptom to Cause **Know the pictures**

Each class of bug has a typical picture. Say it in one sentence, "the *wrong row*", "*without end*", "*one step behind*", and look it up in the list of the theory part.

```javascript
// Approach: the list as a lookup table.
const suspects = {
    "wrong row": "index as key",
    "without end": "new object or function in a dependency list",
    "one step behind": "state is read right after set (old snapshot)",
    "nothing happens": "state was mutated, or the handler was called instead of passed",
    "lost input": "component defined inside another one, or a changing key",
};
console.log("A:", suspects["wrong row"]);  // A: index as key
console.log("B:", suspects["without end"]);  // B: new object or function in a dependency list
console.log("C:", suspects["one step behind"]);  // C: state is read right after set (old snapshot)
```

<a id="unit-7"></a>

## Unit 7 — Server Rendering & Next.js

Let the server do a part of the work: HTML before JavaScript, components that never reach the browser, mutations without an API, and caching you control.

---

<a id="43-rendering-strategies"></a>

## 43. CSR, SSR, SSG & Streaming

### Theory

- **CSR** `Browser builds the page` <!-- ok -->
- **SSG** `HTML made at build time` <!-- great -->
- **SSR** `HTML made per request` <!-- good -->
- **Streaming** `HTML arrives in pieces` <!-- great -->

Where and when does the HTML come into being? In a Vite app the server sends an empty page, and the browser builds everything. This is **client-side rendering** (CSR). With **server rendering**, the server runs your components and sends finished HTML. The user sees something before the JavaScript has arrived. The strategies differ in one point: *when* the server does this work.

1. **CSR:** in the browser. Cheap to host, slow first view, fine behind a login.
2. **SSG** (static site generation): once, while building. The fastest delivery from a CDN, but the same for everybody.
3. **ISR** (incremental static regeneration): like SSG, but renewed after some time or when something changes.
4. **SSR:** at every request. Always fresh and personal, but the server works for every visitor.
5. **Streaming:** the server sends the finished parts at once and the slow ones later, in the same response.
6. **Partial prerendering:** a static shell from the CDN, with personal parts streamed into it. Next.js does this with Cache Components ([topic 48](#48-next-caching)).

#### What the User Sees, and When

```text
Example 1: One page, slow database query (800 ms)

            0 ms        200 ms            900 ms         1100 ms
  CSR       white page  JS is loading     query runs ... content (1700 ms)
  SSR       waiting ... waiting ...       everything     clickable
  Streaming head + shell                  slow part      clickable
  SSG       everything  clickable
```

> **Analogy** 🎬
>
> **Picture it — a pizza order**
>
> CSR: a box with flour, tomatoes and a recipe arrives, and you bake yourself. SSG: ready-made pizzas from the shelf, at once, but all alike. SSR: the pizza is baked when you order, and you wait. Streaming: the drinks and the salad come right away, and the pizza follows.

> **Interactive animation:** `rs-strategies`

#### When to Use It & How to Approach Problems with It

1. **Decide per page, or better per *part*,** not per app.
2. **The same for everyone and rarely changed?** Static. **Personal or up to the minute?** Per request, streamed.
3. **Does a search engine or a link preview need the content?** Then it must be in the HTML.
4. **Behind a login, a tool for the whole day?** CSR is fine, and simpler.

```jsx
import { Suspense, use } from "react";
import { renderToReadableStream, renderToString } from "react-dom/server";
import { sleep } from "./lab";

const slowQuery = sleep(40).then(() => "3 comments");
const Comments = () => <p>{use(slowQuery)}</p>;
const Page = () => <main><h1>Article</h1><Suspense fallback={<p>Loading comments</p>}><Comments /></Suspense></main>;

console.log("renderToString:", renderToString(<h1>Article</h1>));  // renderToString: <h1>Article</h1>

const stream = await renderToReadableStream(<Page />);
const start = performance.now();
let part = 0;
for await (const chunk of stream.pipeThrough(new TextDecoderStream())) {
    const text = chunk.replace(/<script.*?<\/script>|<!--.*?-->|<template.*?<\/template>/gs, "");
    console.log(`part ${++part}, ${performance.now() - start < 25 ? "at once" : "later  "}:`, text);
}
// part 1, at once: <main><h1>Article</h1><p>Loading comments</p></main>
// part 2, later  : <div hidden id="S:0"><p>3 comments</p></div>
```

- **Strength — Faster first view.** HTML can be shown before any JavaScript has run.
- **Strength — Easy to find.** Search engines and link previews get finished HTML.
- **Weakness — A server to operate.** More cost, more things that can fail, and code that must run in two places.
- **Weakness — Not faster in total.** The page still needs its JavaScript before it reacts ([topic 44](#44-hydration)).

> **Key idea**
>
> Ask *when* the HTML of each part should be made: at build time, at the request, or in the browser.

> **Interview**
>
> "SSR or CSR?" A weak answer names a winner. A good one asks: who sees the page, how personal is it, how fresh must it be, and who operates the servers?

### Questions

1. Which strategy for each page of a shop?

```text
landing page, product page, cart, order history, blog, stock level on the product page
```

#### 1. Freshness and Audience **2 questions per part**

Ask first: the same for everybody? If yes: how old may it be? Notice that the stock level is only a *part* of the product page. The page itself can be static, with one small fresh piece in it.

```javascript
// Approach: audience first, then age.
function strategy({ personal, maxAge }) {
    if (personal) return "per request (streamed)";
    if (maxAge === Infinity) return "static (build time)";
    return maxAge === 0 ? "per request (streamed)" : `cached, renewed after ${maxAge} min`;
}
const parts = {
    "landing page": { maxAge: Infinity }, "blog": { maxAge: 60 }, "product page": { maxAge: 60 },
    "stock level": { maxAge: 0 }, "cart": { personal: true }, "order history": { personal: true },
};
for (const [name, need] of Object.entries(parts)) console.log(name.padEnd(14), strategy(need));
// landing page   static (build time)
// blog           cached, renewed after 60 min
// product page   cached, renewed after 60 min
// stock level    per request (streamed)
// cart           per request (streamed)
// order history  per request (streamed)
```

> **Interactive animation:** `q-shop-strategy`

2. One slow query delays the whole page. Fix it without making the query faster

#### 1. Stream the Slow Part **First view independent of it**

Without a boundary, the server waits for everything before it sends the first byte. A `<Suspense>` around the slow part tells it: "You may send the rest now." Compare when the first byte arrives.

```jsx
// Approach: measure the first byte with and without a boundary.
import { Suspense, use } from "react";
import { renderToReadableStream } from "react-dom/server";
import { sleep } from "./lab";

async function firstByte(withBoundary) {
    const query = sleep(60).then(() => "reviews");
    const Reviews = () => <p>{use(query)}</p>;
    const start = performance.now();
    const stream = await renderToReadableStream(
        <main><h1>Book</h1>{withBoundary ? <Suspense fallback="..."><Reviews /></Suspense> : <Reviews />}</main>
    );
    await stream.getReader().read();
    return performance.now() - start < 40 ? "at once" : "after the query";
}
console.log("without boundary: first byte", await firstByte(false));
// without boundary: first byte after the query
console.log("with <Suspense>:  first byte", await firstByte(true));  // with <Suspense>:  first byte at once
// Trade-off: the status code is sent with the first byte. A late error can no longer become a 404 page.
```

> **Interactive animation:** `q-stream-slow`

3. The manager asks: "Should we rewrite our internal tool with Next.js for speed?"

#### 1. Look for the Real Problem **Often not the first view**

Users open an internal tool once in the morning and work in it for hours. Server rendering makes the *first view* faster. If the tool is slow while working, the reason is somewhere else: big lists, waterfalls, missing caching.

```javascript
// Approach: calculate how much waiting time a change can save per day.
const perDay = ({ firstLoads, firstLoadMs, clicks, clickMs }) => (firstLoads * firstLoadMs + clicks * clickMs) / 1000;
const now = { firstLoads: 2, firstLoadMs: 3000, clicks: 400, clickMs: 700 };

console.log("today:            ", perDay(now), "s of waiting per person");
// today:             286 s of waiting per person
console.log("server rendering: ", perDay({ ...now, firstLoadMs: 1000 }), "s");  // server rendering:  282 s
console.log("caching + preload:", perDay({ ...now, clickMs: 100 }), "s");  // caching + preload: 46 s
// Answer: improve what happens 400 times a day, not what happens twice.
```

<a id="44-hydration"></a>

## 44. Hydration & Hydration Mismatches

### Theory

- **Hydration** `Connecting HTML with React` <!-- great -->
- **Rule** `First client render = server HTML` <!-- great -->
- **Typical Cause** `Date, random, window` <!-- bad -->
- **Escape Hatch** `browser() / useEffect` <!-- ok -->

The server sent HTML. It looks finished, but a click does nothing, because no JavaScript is connected yet. **Hydration** is the step in which React runs your components in the browser, compares the result with the existing HTML and attaches the event handlers. This works only if both sides render *the same thing*.

1. **`hydrateRoot(container, <App />)`** instead of `createRoot`. Frameworks do this for you.
2. **The first render in the browser must give the same HTML as the server.** Differences are called a *mismatch*.
3. **On a mismatch, React throws away the server HTML** up to the closest `<Suspense>` and builds it again. That is slow, and the page may flicker.
4. **Typical causes:** `new Date()`, `Math.random()`, `window` or `localStorage` while rendering, browser extensions, and invalid nesting such as `<p><div>`.
5. **Hydration works in pieces.** Each `<Suspense>` area is hydrated on its own, and the area the user clicks on goes first.

#### Three Clean Ways to Show Browser-Only Values

- **Accept it for one text:** `<time suppressHydrationWarning>`. Only for this element, one level deep.
- **Two passes:** render a neutral value first and set the real one in an effect.
- **`use(browser())` from `react-dom`** (React 19.3): the server skips this part and sends the fallback of the closest `<Suspense>`. The browser renders it.

```text
Example 1: From HTML to app

  server HTML       visible, but dead        <button>0</button>
  JS arrives        React renders <App />    expects <button>0</button>
  compare           equal                    attach onClick, keep the HTML
                    different                throw away and render again
```

> **Analogy** 🎬
>
> **Picture it — a shop window and the shop**
>
> The HTML is the shop window: you see everything, but the door is locked. Hydration unlocks the door and puts the sales staff in place. If the shop inside looks different from the window, the staff first have to rebuild everything.

> **Interactive animation:** `rs-hydration`

#### When to Use It & How to Approach Problems with It

1. **"Hydration failed"?** The message shows both versions as a difference. Look for time, random numbers, `window` and language settings.
2. **`typeof window !== "undefined"` inside the JSX** is the classic cause. It is true in the browser and false on the server.
3. **IDs?** `useId()` gives the same ID on both sides.
4. **Slow hydration?** Send less JavaScript: Server Components, smaller interactive islands.

```jsx
import { useState } from "react";
import { renderToString } from "react-dom/server";
import { hydrateRoot } from "react-dom/client";
import { act } from "./lab";

function Counter({ start }) {
    const [n, setN] = useState(start);
    return <button onClick={() => setN(n + 1)}>{n}</button>;
}

async function visit(serverValue, clientValue) {
    const box = document.createElement("div");
    document.body.append(box);
    box.innerHTML = renderToString(<Counter start={serverValue} />);
    const button = box.firstChild;
    await act(async () => { hydrateRoot(box, <Counter start={clientValue} />, { onRecoverableError: (e) => console.log("  ", e.message.split(".")[0]) }); });
    await act(async () => box.firstChild.click());
    console.log("  after a click:", box.innerHTML, "| server HTML kept:", box.firstChild === button);
}

console.log("same value");
await visit(5, 5);
console.log("different value");
await visit(5, 7);
// same value
//   after a click: <button>6</button> | server HTML kept: true
// different value
//    Hydration failed because the server rendered text didn't match the client
//   after a click: <button>8</button> | server HTML kept: false
```

- **Strength — Best of both.** The page is visible early and works like an app afterwards.
- **Strength — Selective.** React hydrates first what the user touches.
- **Weakness — The gap.** Between visible and clickable there may be seconds on weak phones.
- **Weakness — Everything twice.** Data and components are sent as HTML *and* as JavaScript. Server Components reduce this.

> **Warning**
>
> Do not read `localStorage` in the start value of `useState` in a server-rendered app. The server does not have it, so the first render differs.

### Questions

1. "Hydration failed": the page shows the time

```text
<p>Now: {new Date().toLocaleTimeString()}</p>
```

#### 1. Two Passes **Neutral first, then real**

Server and browser render at different moments and maybe in different time zones. They *cannot* agree. So let them agree on something neutral first. The effect runs only in the browser and brings in the real value.

```jsx
// Approach: check that both first renders are the same.
import { useEffect, useState } from "react";
import { renderToString } from "react-dom/server";
import { hydrateRoot } from "react-dom/client";
import { act } from "./lab";

let clock = "10:00:00";
const Direct = () => <p>{clock}</p>;
function TwoPass() {
    const [time, setTime] = useState(null);
    useEffect(() => setTime(clock), []);
    return <p>{time ?? "--:--"}</p>;
}

for (const App of [Direct, TwoPass]) {
    const box = document.createElement("div");
    clock = "10:00:00";
    box.innerHTML = renderToString(<App />);
    clock = "10:00:02"; // two seconds later in the browser
    let problems = 0;
    await act(async () => { hydrateRoot(box, <App />, { onRecoverableError: () => problems++ }); });
    console.log(`${App.name}: ${box.innerHTML}, mismatches: ${problems}`);
}
// Direct: <p>10:00:02</p>, mismatches: 1
// TwoPass: <p>10:00:02</p>, mismatches: 0
// Trade-off: the user sees the neutral value for a moment. Reserve its space, so nothing jumps.
```

> **Interactive animation:** `q-two-pass`

2. A chart library crashes on the server because it uses `window`

#### 1. Leave the Server Out **`use(browser())`**

Some parts simply make no sense on the server. Since React 19.3 you can say so: `use(browser("reason"))`. On the server the component suspends, and the fallback is sent. In the browser it renders normally. In older versions you would load the component in an effect, or in Next.js with `dynamic(..., { ssr: false })`.

```jsx
// Approach: the same component on both sides.
import { Suspense, use } from "react";
import { browser } from "react-dom";
import { renderToReadableStream } from "react-dom/server";
import { render, html, act } from "./lab";

function Chart() {
    use(browser("the chart measures the window"));
    return <p>chart, {window.innerWidth}px wide</p>;
}
const Page = () => <Suspense fallback={<p>chart is loading</p>}><Chart /></Suspense>;

const stream = await renderToReadableStream(<Page />, { onError: () => {} });
const sent = await new Response(stream).text();
console.log("server:", sent.match(/<p>.*?<\/p>/)[0]);  // server: <p>chart is loading</p>
await act(async () => { render(<Page />); });
console.log("browser:", html());  // browser: <p>chart, 1024px wide</p>
// Trade-off: this part is missing in the HTML, so search engines and slow phones see only the fallback.
```

> **Interactive animation:** `q-browser-only`

3. The page is visible after 1 second but reacts only after 4. Why?

#### 1. Look at the JavaScript, Not at the HTML **Less to hydrate**

Hydration runs *all* client components once. The more there are, the longer it takes, and during a long task the page ignores clicks. Reduce the amount: keep static parts on the server, and split the rest with `<Suspense>` so that it is hydrated in pieces.

```javascript
// Approach: estimate the dead time from the amount of JavaScript.
const deadTime = ({ kb, components }, { mbit, cpuFactor }) => {
    const download = (kb * 8) / mbit;              // ms
    const hydrate = components * 0.05 * cpuFactor; // ms
    return Math.round(download + hydrate);
};
const phone = { mbit: 4, cpuFactor: 6 };
console.log("everything client:    ", deadTime({ kb: 900, components: 4000 }, phone), "ms");
// everything client:     3000 ms
console.log("only islands client:  ", deadTime({ kb: 180, components: 300 }, phone), "ms");
// only islands client:   450 ms
// The numbers are rough, but the direction is always right: less client code, shorter gap.
```

> **Interactive animation:** `q-dead-time`

<a id="45-server-components"></a>

## 45. Server & Client Components

### Theory

- **Server Component** `Runs only on the server` <!-- great -->
- **"use client"** `Border to the browser` <!-- great -->
- **May Be Async** `await in the component` <!-- great -->
- **Cannot** `State, effects, events` <!-- ok -->

**Server Components** run on the server and never reach the browser. They may read the database directly, use secrets and wait with `await`. Only their *result* is sent. **Client Components** are the components you know: they run in the browser and may have state, effects and events. In a framework with Server Components, everything is a Server Component until you write `"use client"`.

1. **`"use client"` at the top of a file marks a border.** This file and everything it imports goes to the browser.
2. **It does not mean "browser only".** Client Components are rendered on the server too, for the first HTML.
3. **Props across the border must be serialisable:** text, numbers, arrays, objects, dates, promises, JSX. Not allowed are normal functions and class instances. Server Functions are the exception ([topic 47](#47-server-functions)).
4. **Client Components cannot import Server Components, but they can receive them** as `children`.
5. **No API needed for reading.** The component itself is the place where data is loaded.
6. **`import "server-only"`** makes the build fail if a file with secrets lands in the browser by mistake.

```jsx
// app/products/page.js - a Server Component
import { db } from "@/lib/db";
import { AddToCart } from "./add-to-cart";

export default async function ProductsPage() {
    const products = await db.product.findMany(); // no fetch, no useEffect, no loading state
    return (
        <ul>
            {products.map((p) => (
                <li key={p.id}>
                    {p.name} <AddToCart id={p.id} />
                </li>
            ))}
        </ul>
    );
}
```

```jsx
// app/products/add-to-cart.js - a Client Component
"use client";
import { useState } from "react";

export function AddToCart({ id }) {
    const [added, setAdded] = useState(false);
    return <button onClick={() => setAdded(true)}>{added ? "In the cart" : "Add to cart"}</button>;
}
```

```text
Example 1: What is sent to the browser

  <ProductsPage>  (server)   -> only its result: <ul><li>Book ...</li></ul>
     db, SQL, password       -> nothing
     date library, 70 kB     -> nothing, if only used here
     <AddToCart>  (client)   -> its JavaScript + props { id: 7 }
```

> **Analogy** 🎬
>
> **Picture it — a restaurant**
>
> Server Components work in the kitchen: they have access to the store, the secret recipes and the big oven. Guests get only the finished plate. Client Components are the waiting staff: they stand at the table, react to your wishes, but cannot see into the store. The door between them is `"use client"`, and only plates pass through it, no cooks.

> **Interactive animation:** `rs-rsc-border`

#### When to Use It & How to Approach Problems with It

1. **Start on the server.** Go to the client only for state, effects, events or browser features.
2. **Push the border down.** Not the whole page is interactive, only the button is.
3. **"Event handlers cannot be passed to Client Component props"?** You are passing a normal function over the border. Move the handler to the client, or make it a Server Function.
4. **A provider (theme, query client) at the top?** Make it a client component that takes `children`. The children stay on the server.

```jsx
// What may cross the border? A small check in the spirit of the real rules.
const canCross = (value) => {
    if (value === null || ["string", "number", "boolean", "undefined", "bigint"].includes(typeof value)) return true;
    if (typeof value === "function") return value.serverFunction === true;
    if (value instanceof Date || value instanceof Promise || value instanceof Map || value instanceof Set) return true;
    if (Array.isArray(value)) return value.every(canCross);
    return Object.getPrototypeOf(value) === Object.prototype && Object.values(value).every(canCross);
};
class User { name = "Ann"; }

const props = {
    "text": "Book", "date": new Date(0), "nested": { ids: [1, 2] }, "promise": Promise.resolve(1),
    "onClick": () => {}, "class instance": new User(), "server function": Object.assign(async () => {}, { serverFunction: true }),
};
for (const [name, value] of Object.entries(props)) console.log(name.padEnd(15), canCross(value) ? "ok" : "NOT ALLOWED");
// text            ok
// date            ok
// nested          ok
// promise         ok
// onClick         NOT ALLOWED
// class instance  NOT ALLOWED
// server function ok
```

- **Strength — Less JavaScript.** Libraries that are used only on the server cost the browser nothing.
- **Strength — Simple data access.** No endpoint, no loading state, no waterfall from browser to server.
- **Weakness — Two worlds.** You always have to know on which side you are.
- **Weakness — Tied to a framework.** Server Components need a bundler and a server that understand them.

> **Warning**
>
> `"use client"` in a file at the very top of your app (a layout, or a file that re-exports everything) turns *everything it imports* into client code. This is the most common reason for big bundles in Next.js.

> **Interview**
>
> "Do Server Components replace SSR?" No. SSR turns components into HTML. Server Components decide which components are sent to the browser at all. They work together.

### Questions

1. A collapsible box needs state, but its content should stay on the server

```text
"use client";
import { ServerArticle } from "./server-article";   // becomes client code!
export function Collapse() { ... <ServerArticle /> ... }
```

#### 1. Pass It as `children` **Border stays thin**

An import pulls code to the client. A *prop* does not: the page (server) creates both, and hands the finished result of the article to the box. The box knows only that it has some `children`.

```jsx
// Approach: the client component has a hole, and the server fills it.
import { useState } from "react";
import { render, screen, user, html } from "./lab";

// collapse.js: "use client"
function Collapse({ title, children }) {
    const [open, setOpen] = useState(false);
    return <section><button onClick={() => setOpen(!open)}>{title}</button>{open && children}</section>;
}
// article.js: a Server Component (imagine a database and a markdown library here)
const Article = () => <article>rendered on the server</article>;
// page.js: a Server Component that connects the two
const Page = () => <Collapse title="Read"><Article /></Collapse>;

render(<Page />);
await user.click(screen.getByRole("button"));
console.log(html());  // <section><button>Read</button><article>rendered on the server</article></section>
// In the browser there is only the JavaScript of Collapse. The article arrives as a finished result.
```

> **Interactive animation:** `q-children-hole`

2. Two components need the same user. Does that mean two database queries?

#### 1. `cache()` per Request **1 query**

Load the data where you need it, and do not pass it through ten levels. `cache` from React remembers the result *for one request*. The next visitor gets their own, so nobody sees foreign data.

```jsx
// lib/user.js
import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { db } from "@/lib/db";

export const getUser = cache(async () => {
    const session = (await cookies()).get("session")?.value;
    return session ? db.user.findBySession(session) : null; // runs once per request
});

// Header and Page both call `await getUser()`.
```

```javascript
// Approach: imitate the behaviour to see the lifetime of the cache.
let queries = 0;
const query = async (id) => { queries++; return { id, name: "Ann" }; };

function handleRequest(render) { // React creates a new, empty memory for every request
    const memory = new Map();
    const getUser = (id) => memory.get(id) ?? memory.set(id, query(id)).get(id);
    return render(getUser);
}
const page = (getUser) => Promise.all([getUser(1), getUser(1), getUser(1)]); // header, page, footer

await handleRequest(page);
console.log("after request 1:", queries, "query");  // after request 1: 1 query
await handleRequest(page);
console.log("after request 2:", queries, "queries");  // after request 2: 2 queries
// For data that several visitors share, use "use cache" (see the caching topic).
```

> **Interactive animation:** `q-request-cache`

3. Server or client? Sort six components

```text
product description, image gallery with swipe, price from the database,
search field with suggestions, footer, "copy link" button
```

#### 1. Ask for State, Events, Browser **One "yes" means client**

```javascript
// Approach: one question with three parts.
const side = ({ state, events, browserApi }) => (state || events || browserApi ? "client" : "server");
const components = {
    "product description": {}, "price": {}, "footer": {},
    "image gallery": { state: true, events: true },
    "search field": { state: true, events: true },
    "copy link": { events: true, browserApi: true },
};
const sorted = Object.groupBy(Object.keys(components), (name) => side(components[name]));
console.log("server:", sorted.server.join(", "));  // server: product description, price, footer
console.log("client:", sorted.client.join(", "));  // client: image gallery, search field, copy link
// Then push the border down: the gallery page is server, only the swiping part is client.
```

<a id="46-next-app-router"></a>

## 46. Next.js App Router

### Theory

- **Folder** `= part of the URL` <!-- great -->
- **page.js** `Makes the URL public` <!-- great -->
- **layout.js** `Stays while navigating` <!-- good -->
- **loading.js / error.js** `Suspense / error boundary` <!-- good -->

**Next.js** is the most widely used framework for React with Server Components. It brings what Vite leaves to you: routing, server rendering, data loading, image and font optimisation, and builds. The **App Router** maps folders in `app/` to URLs, and special file names have special tasks.

1. **`app/products/[id]/page.js`** is the page for `/products/7`. The square brackets are a variable.
2. **`layout.js`** wraps everything below it and keeps its state while the user navigates.
3. **`loading.js`** is a `<Suspense>` fallback, **`error.js`** an error boundary, and **`not-found.js`** the 404 page of this folder.
4. **`params` and `searchParams` are promises.** `const { id } = await params;`
5. **`<Link>`** changes pages without a reload and loads them in advance.
6. **`route.js`** answers requests without a page, for example `GET /api/export`. **`proxy.js`** (called `middleware.js` before version 16) runs before a request, for redirects and simple checks.
7. **Folders in round brackets,** such as `(shop)`, group files without appearing in the URL.

```bash
npx create-next-app@latest shop --js --app
cd shop
npm run dev
```

```jsx
// app/products/[id]/page.js
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import { getProduct } from "@/lib/products";

export async function generateMetadata({ params }) {
    const { id } = await params;
    return { title: (await getProduct(id))?.name ?? "Not found" };
}

export default async function Page({ params }) {
    const { id } = await params;
    const product = await getProduct(id);
    if (!product) notFound(); // shows not-found.js
    return (
        <main>
            <h1>{product.name}</h1>
            <Suspense fallback={<p>Loading your cart...</p>}>
                <Cart />
            </Suspense>
        </main>
    );
}

async function Cart() {
    const count = (await cookies()).get("cart")?.value ?? "0"; // personal: only known at request time
    return <p>Cart: {count}</p>;
}
```

```text
Example 1: From folders to URLs

  app/
    layout.js                    <html>, menu, for all pages
    page.js                      /
    (shop)/products/page.js      /products
    (shop)/products/[id]/
        page.js                  /products/7
        loading.js               shown while page.js is waiting
        error.js                 shown when page.js fails
    api/export/route.js          /api/export    (no page, only an answer)
```

> **Analogy** 🎬
>
> **Picture it — a department store**
>
> The building with its entrance and escalators is the root layout. Each floor has its own decoration (nested layout) and several counters (pages). When you walk to the next counter, nobody tears down the building. If a counter is closed for repairs, a sign stands there (`error.js`), and the rest is open.

> **Interactive animation:** `rs-app-router`

#### When to Use It & How to Approach Problems with It

1. **A public site with content and search:** Next.js fits well. **An internal tool behind a login:** Vite is simpler.
2. **Draw the folders first:** which parts stay (layouts), which change (pages)?
3. **An error in `layout.js` is not caught by `error.js` in the same folder,** because the boundary lies *inside* the layout. The one above catches it.
4. **Alternatives with a similar idea:** React Router in framework mode, and TanStack Start.

```javascript
// How a URL finds its files: a small version of the matching.
const files = ["layout.js", "page.js", "(shop)/layout.js", "(shop)/products/page.js", "(shop)/products/[id]/page.js", "(shop)/products/new/page.js"];

function resolve(url) {
    const parts = url.split("/").filter(Boolean);
    const candidates = files.filter((f) => f.endsWith("page.js")).map((file) => {
        const pattern = file.split("/").slice(0, -1).filter((p) => !p.startsWith("("));
        const fits = pattern.length === parts.length && pattern.every((p, i) => p.startsWith("[") || p === parts[i]);
        return fits && { file, params: Object.fromEntries(pattern.flatMap((p, i) => (p.startsWith("[") ? [[p.slice(1, -1), parts[i]]] : []))) };
    }).filter(Boolean);
    const best = candidates.sort((a, b) => Object.keys(a.params).length - Object.keys(b.params).length)[0]; // fixed names win
    if (!best) return "not-found.js";
    const folders = best.file.split("/").slice(0, -1);
    const layouts = files.filter((f) => f.endsWith("layout.js") && folders.join("/").startsWith(f.replace(/\/?layout\.js$/, "")));
    return [...layouts, best.file, best.params];
}
console.log(resolve("/products/7"));
// [
//   'layout.js',
//   '(shop)/layout.js',
//   '(shop)/products/[id]/page.js',
//   { id: '7' }
// ]
console.log(resolve("/products/new"));
// [ 'layout.js', '(shop)/layout.js', '(shop)/products/new/page.js', {} ]
console.log(resolve("/about"));  // not-found.js
```

- **Strength — Many decisions are made.** Routing, builds, images and fonts work without configuration.
- **Strength — One system.** Server Components, streaming and caching fit together.
- **Weakness — Many concepts at once.** Server, client, shell, caching and proxy have to be understood together.
- **Weakness — Quick changes.** Caching worked differently in versions 14, 15 and 16. Look at the version of every article.

> **Warning**
>
> A check in `proxy.js` is only the first door. Always check permissions again where the data is read or changed ([topic 50](#50-security)).

### Questions

1. The dashboard waits for its slowest widget. Three widgets, 1, 2 and 3 seconds

#### 1. Await One After the Other **6 s**

```javascript
// Approach: three awaits in a row (in hundredths of the real time).
const load = (name, s) => new Promise((r) => setTimeout(() => r(name), s * 10));
const start = performance.now();
const sales = await load("sales", 1);
const stock = await load("stock", 2);
const news = await load("news", 3);
console.log([sales, stock, news], "in about", Math.round((performance.now() - start) / 10), "units");
// [ 'sales', 'stock', 'news' ] in about 6 units
// The requests do not need each other, and still they wait for each other.
```

#### 2. Own Component and Boundary for Each **First after 1 s, all after 3 s**

Give every widget its own async component that loads its own data, and a `<Suspense>` around it. They start together and appear one by one. No `Promise.all` in the page, no waiting for the slowest.

```jsx
// app/dashboard/page.js
import { Suspense } from "react";
import { News, Sales, Stock } from "./widgets"; // each one is async and loads its own data

export default function Dashboard() {
    return (
        <>
            <Suspense fallback={<p>Sales...</p>}><Sales /></Suspense>
            <Suspense fallback={<p>Stock...</p>}><Stock /></Suspense>
            <Suspense fallback={<p>News...</p>}><News /></Suspense>
        </>
    );
}
```

- **Tip:** wrap several widgets in *one* boundary if they should appear together. Three jumps are worse than one.

> **Interactive animation:** `q-dashboard-stream`

2. Where do you put the menu, the login page and the admin area?

```text
Shop pages have a menu and a footer, /login has neither, /admin has a sidebar.
```

#### 1. Route Groups **One layout per group**

Think of frames. Pages with the same frame go into one group. The round brackets do not appear in the URL, so `/login` stays `/login`.

```text
app/
  layout.js              only <html> and <body>
  (shop)/layout.js       menu + footer
  (shop)/page.js                     /
  (shop)/products/page.js            /products
  (auth)/login/page.js               /login      no frame
  admin/layout.js        sidebar, checks the role
  admin/page.js                      /admin
```

- **Watch out:** two groups must not contain the same URL, for example two `page.js` for `/`.

> **Interactive animation:** `q-route-groups`

3. `params.id` is suddenly undefined after an upgrade

#### 1. `params` Is a Promise **await it**

Since Next.js 15 `params`, `searchParams`, `cookies()` and `headers()` are asynchronous, and since version 16 the old direct access is gone. The reason: Next.js can prepare everything that does not depend on the request, and waits only where you write `await`.

```javascript
// Approach: compare the direct access with await.
const props = { params: Promise.resolve({ id: "7" }) };

console.log("direct:", props.params.id);  // direct: undefined
const { id } = await props.params;
console.log("await: ", id);  // await:  7
// In a Client Component you cannot await. Read it with: const { id } = use(params)
```

<a id="47-server-functions"></a>

## 47. Server Functions & Mutations

### Theory

- **"use server"** `Function callable from the browser` <!-- great -->
- **In Truth** `A public POST endpoint` <!-- bad -->
- **Returns** `A value + the new page` <!-- good -->
- **Works Without JS** `With <form action>` <!-- good -->

Server Components read data. **Server Functions** change it. You write a normal async function with `"use server"`, and the browser can call it as if it were local. The framework creates a POST request behind it. When the function is used as the `action` of a form, it is called a *Server Action*.

1. **`"use server"` at the top of a file** makes all exported functions callable from the browser.
2. **Everyone can call them,** with any arguments, without your form. Treat them like a public API.
3. **Three steps at the beginning, always:** Who is it (login)? Are they allowed (permission)? Is the data valid (schema)?
4. **Then change, then refresh:** `updateTag("todos")` or `revalidatePath("/todos")`.
5. **Return expected errors as values,** for `useActionState`. Throw only for real accidents.
6. **`redirect()` works by throwing.** Do not put it into a `try` block.
7. **Next.js runs the actions of one browser one after the other.** They are for changes, not for loading data in parallel.

```javascript
// app/products/[id]/actions.js
"use server";
import { updateTag } from "next/cache";
import { z } from "zod";
import { getUser } from "@/lib/user";
import { db } from "@/lib/db";

const input = z.object({ id: z.coerce.number().int(), name: z.string().trim().min(2, "Name is too short") });

export async function rename(previous, formData) {
    const user = await getUser();
    if (!user) return { error: "Please log in" };                              // 1 who?

    const parsed = input.safeParse(Object.fromEntries(formData));
    if (!parsed.success) return { error: parsed.error.issues[0].message };     // 2 valid?

    const product = await db.product.find(parsed.data.id);
    if (product?.ownerId !== user.id) return { error: "Not allowed" };         // 3 allowed for THIS product?

    await db.product.rename(parsed.data.id, parsed.data.name);
    updateTag(`product-${parsed.data.id}`);                                    // 4 refresh
    return { ok: true };
}
```

```jsx
// app/products/[id]/rename-form.js
"use client";
import { useActionState } from "react";
import { rename } from "./actions";

export function RenameForm({ id }) {
    const [state, action, isPending] = useActionState(rename, {});
    return (
        <form action={action}>
            <input type="hidden" name="id" value={id} />
            <input name="name" aria-label="Name" />
            <button disabled={isPending}>Rename</button>
            {state.error && <p role="alert">{state.error}</p>}
        </form>
    );
}
```

```text
Example 1: One round trip

  browser                              server
  submit --- POST { id, name } ------> check, save, updateTag
                                       render the page again
  new heading <-- result + new UI ---- in ONE response
```

> **Analogy** 🎬
>
> **Picture it — a letterbox in the front door**
>
> A Server Function is a slot in your front door. It is very convenient: guests drop in their wishes. But everybody can throw something in, not only your friends. So whoever opens the letters checks the sender and the content of each one.

> **Interactive animation:** `rs-server-function`

#### When to Use It & How to Approach Problems with It

1. **A change by your own interface:** a Server Function.
2. **An address for others** (mobile app, webhook, partner): `route.js`.
3. **Reading data:** a Server Component. Live search or polling: TanStack Query with a route.
4. **The page shows the old value after saving?** The refresh is missing: `updateTag`, `revalidatePath` or `refresh()`.

```javascript
// The rules can be tested without a framework: put them into a plain function.
import { z } from "zod";

const input = z.object({ id: z.coerce.number().int(), name: z.string().trim().min(2, "Name is too short") });
async function renameProduct(user, raw, db) {
    if (!user) return { error: "Please log in" };
    const parsed = input.safeParse(raw);
    if (!parsed.success) return { error: parsed.error.issues[0].message };
    const product = db[parsed.data.id];
    if (product?.ownerId !== user.id) return { error: "Not allowed" };
    product.name = parsed.data.name;
    return { ok: true };
}

const db = { 1: { ownerId: 5, name: "Book" } };
console.log(await renameProduct(null, { id: "1", name: "Atlas" }, db));  // { error: 'Please log in' }
console.log(await renameProduct({ id: 5 }, { id: "1", name: "A" }, db));  // { error: 'Name is too short' }
console.log(await renameProduct({ id: 9 }, { id: "1", name: "Mine!" }, db));  // { error: 'Not allowed' }
console.log(await renameProduct({ id: 5 }, { id: "1", name: " Atlas " }, db), db[1].name);
// { ok: true } Atlas
```

- **Strength — No API layer.** No URL, no `fetch`, no parsing, and with TypeScript the types reach from form to database.
- **Strength — Progressive.** The form works before the JavaScript has arrived.
- **Weakness — The danger is invisible.** The call looks local, but it is a public endpoint.
- **Weakness — Only for your own app.** The address is not stable, so other clients cannot rely on it.

> **Warning**
>
> A hidden button is no protection. Whoever knows the ID of a Server Function can call it with `curl`. The check belongs *inside* the function.

### Questions

1. Find the security hole

```text
"use server";
export async function deleteInvoice(id) {
    const user = await getUser();
    if (!user) throw new Error("Please log in");
    await db.invoice.delete(id);
}
```

#### 1. Who May Delete *This* Invoice? **Broken object-level authorisation**

There is a login check, but every logged-in user can delete *any* invoice by trying other numbers. This is the most common hole in APIs. The question is never only "Are you logged in?", but "May *you* do *this* with *this object*?".

```javascript
// Approach: attack both versions as user 2.
const makeDb = () => new Map([[1, { owner: 1 }], [2, { owner: 2 }]]);

const unsafe = (user, id, db) => { if (!user) throw new Error("login"); return db.delete(id); };
const safe = (user, id, db) => {
    if (!user) throw new Error("login");
    const invoice = db.get(Number(id));
    if (!invoice || invoice.owner !== user.id) return false; // same answer for "missing" and "forbidden"
    return db.delete(Number(id));
};

for (const deleteInvoice of [unsafe, safe]) {
    const db = makeDb();
    deleteInvoice({ id: 2 }, 1, db); // user 2 attacks the invoice of user 1
    console.log(deleteInvoice.name, "- invoice 1 still exists:", db.has(1));
}
// unsafe - invoice 1 still exists: false
// safe - invoice 1 still exists: true
// Even better: put the owner into the query itself, DELETE ... WHERE id = ? AND owner = ?
```

> **Interactive animation:** `q-object-check`

2. After `createPost` the redirect does not work, and "NEXT_REDIRECT" is in the log

```text
try { const post = await db.post.create(...); redirect(`/posts/${post.id}`); }
catch (e) { return { error: "Could not save" }; }
```

#### 1. Redirect After the Try Block **redirect throws**

`redirect` ends the function by throwing a special error, which Next.js catches further up. Your `catch` gets it first and swallows it. Keep only the risky part in the `try`.

```javascript
// Approach: a model of redirect() that shows who catches it.
const redirect = (to) => { throw Object.assign(new Error("NEXT_REDIRECT"), { to }); };
const framework = async (action) => {
    try { return await action(); } catch (e) { if (e.to) return `browser goes to ${e.to}`; throw e; }
};
const create = async () => ({ id: 7 });

const wrong = async () => {
    try { const post = await create(); redirect(`/posts/${post.id}`); } catch { return { error: "Could not save" }; }
};
const right = async () => {
    let post;
    try { post = await create(); } catch { return { error: "Could not save" }; }
    redirect(`/posts/${post.id}`);
};
console.log("wrong:", await framework(wrong));  // wrong: { error: 'Could not save' }
console.log("right:", await framework(right));  // right: browser goes to /posts/7
```

> **Interactive animation:** `q-redirect`

3. Server Function, route.js or Server Component?

```text
A) show the order list   B) cancel an order   C) webhook from the payment provider
D) suggestions while typing   E) export as CSV
```

#### 1. Direction and Caller **3 tools**

Ask what happens (read or change) and who calls (your page or somebody else).

```javascript
// Approach: caller first, then direction.
const tool = ({ caller, change, live }) =>
    caller !== "own page" ? "route.js" : change ? "Server Function" : live ? "route.js + TanStack Query" : "Server Component";
console.log("A", tool({ caller: "own page" }));  // A Server Component
console.log("B", tool({ caller: "own page", change: true }));  // B Server Function
console.log("C", tool({ caller: "payment provider", change: true }));  // C route.js
console.log("D", tool({ caller: "own page", live: true }));  // D route.js + TanStack Query
console.log("E", tool({ caller: "browser download" }));  // E route.js
```

<a id="48-next-caching"></a>

## 48. Next.js Caching & Cache Components

### Theory

- **Default** `Nothing is cached` <!-- great -->
- **"use cache"** `This result may be reused` <!-- great -->
- **cacheLife** `How long` <!-- good -->
- **cacheTag** `A name for refreshing` <!-- good -->

With **Cache Components** (`cacheComponents: true`, the default for new apps), Next.js caches only what you mark. Each part of a page belongs to one of three groups: *static*, *cached* or *dynamic*. Next.js builds a static shell from the first two and streams the dynamic parts into it. This is called **partial prerendering**.

1. **`"use cache"`** as the first line of an async function or component stores its result.
2. **The arguments are the key.** `getProduct(1)` and `getProduct(2)` are two entries.
3. **`cacheLife("hours")`** sets the lifetime: `seconds`, `minutes`, `hours`, `days`, `weeks`, `max` or your own object.
4. **`cacheTag("product-7")`** gives the entry a name.
5. **`updateTag(tag)`** in a Server Function: expired at once, so users see their own change immediately.
6. **`revalidateTag(tag, "max")`**: the old value is served one more time while the new one is made in the background. Works in `route.js` too.
7. **Whatever reads `cookies()`, `headers()` or uncached data needs a `<Suspense>` above it.** Otherwise the build stops with an error.

```javascript
// next.config.js
export default {
    cacheComponents: true,
    partialPrefetching: true,
};
```

```javascript
// lib/products.js
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/lib/db";

export async function getProduct(id) {
    "use cache";
    cacheLife("hours");
    cacheTag(`product-${id}`);
    return db.product.find(id);
}
```

#### The Three Groups on One Page

```text
Example 1: /products/7, and what the build says about it

  <nav>, <h1>, layout          static    in the shell
  getProduct(7)                cached    in the shell, renewed every hour
  <Cart /> (reads cookies)     dynamic   fallback in the shell, content streamed

  Route (app)
  |- o /                       (Static)             prerendered as static content
  `- ◐ /products/[id]          (Partial Prerender)  static HTML + streamed content
```

> **Analogy** 🎬
>
> **Picture it — a printed menu with a chalkboard**
>
> The restaurant prints its menu once (static shell). The prices are on stickers that are renewed every morning (cached). The dish of the day is written on the board when you come in (dynamic). Nobody prints the whole menu again just because the soup has changed.

> **Interactive animation:** `rs-ppr`

#### When to Use It & How to Approach Problems with It

1. **Go through your page and write static, cached or dynamic next to each part.**
2. **Error "uncached or runtime data"?** Put a `<Suspense>` around the part, or cache its data.
3. **Never read cookies inside `"use cache"`.** Read them outside and pass the value as an argument, and think about who will share the entry.
4. **Own servers instead of a platform?** The default cache lives in the memory of *one* process. With several servers you need a shared `cacheHandler`.

```javascript
// The behaviour of updateTag and revalidateTag in 25 lines.
const entries = new Map();
let source = "v1";

function cached(key, tag) {
    const e = entries.get(key);
    if (!e || e.state === "expired") {
        entries.set(key, { value: source, tag, state: "fresh" });
        return `${source} (loaded, visitor waits)`;
    }
    if (e.state === "stale") {
        const old = e.value;
        entries.set(key, { value: source, tag, state: "fresh" }); // renewed in the background
        return `${old} (old, but at once)`;
    }
    return `${e.value} (from the cache)`;
}
const mark = (state) => (tag) => { for (const e of entries.values()) if (e.tag === tag) e.state = state; };
const updateTag = mark("expired"), revalidateTag = mark("stale");
const visit = () => console.log("  visit:", cached("p7", "product-7"));

visit(); visit();
source = "v2"; revalidateTag("product-7"); console.log("revalidateTag"); visit(); visit();
source = "v3"; updateTag("product-7"); console.log("updateTag"); visit(); visit();
//   visit: v1 (loaded, visitor waits)
//   visit: v1 (from the cache)
// revalidateTag
//   visit: v1 (old, but at once)
//   visit: v2 (from the cache)
// updateTag
//   visit: v3 (loaded, visitor waits)
//   visit: v3 (from the cache)
```

- **Strength — Explicit.** You see in the code what is cached, for how long and under which name.
- **Strength — Fast and fresh.** The shell comes from the CDN, the personal parts are up to date.
- **Weakness — Different from older versions.** In version 14 almost everything was cached automatically, and many articles describe that.
- **Weakness — Wrong keys are dangerous.** A personal value in a shared entry shows foreign data to strangers.

> **Warning**
>
> A cached function must not depend on who is asking, unless that person is part of the *arguments*. Check each `"use cache"` with the question: "May everyone with the same arguments see this result?"

> **Key idea**
>
> Everything is dynamic until you say otherwise. Caching is a decision you write down.

### Questions

1. `updateTag` or `revalidateTag`?

```text
A) The user renames their own product and stays on the page
B) A nightly job imports 5,000 new prices through route.js
```

#### 1. Who Notices the Delay? **Own change: at once**

After their own change people expect to see it. If the old value appears, they click again. For a change in the background, nobody minds if one visitor still gets the old price and the server does not have to calculate 5,000 pages at once.

```javascript
// Approach: two facts decide.
const choose = ({ inServerFunction, userSeesOwnChange }) =>
    inServerFunction && userSeesOwnChange ? "updateTag(tag)" : 'revalidateTag(tag, "max")';
console.log("A", choose({ inServerFunction: true, userSeesOwnChange: true }));  // A updateTag(tag)
console.log("B", choose({ inServerFunction: false, userSeesOwnChange: false }));
// B revalidateTag(tag, "max")
// updateTag only works in Server Functions. In route.js use revalidateTag.
```

> **Interactive animation:** `q-update-revalidate`

2. A visitor sees the name of somebody else. Find the reason

```text
async function Greeting() {
    "use cache";
    const user = await getUserFromSomewhereGlobal();
    return <p>Hello {user.name}</p>;
}
```

#### 1. The Key Is Missing the Person **One entry for all**

The function has no arguments, so there is only one entry. The first visitor fills it, and everybody else gets it. Next.js forbids `cookies()` inside `"use cache"` for exactly this reason, but it cannot see through every detour.

```javascript
// Approach: model the cache key.
const useCache = (fn) => {
    const store = new Map();
    return (...args) => { const key = JSON.stringify(args); return store.get(key) ?? store.set(key, fn(...args)).get(key); };
};
let currentUser;
const wrong = useCache(() => `Hello ${currentUser}`);
const right = useCache((user) => `Hello ${user}`);

for (const name of ["Ann", "Bob"]) {
    currentUser = name;
    console.log(`${name} sees: wrong "${wrong()}", right "${right(name)}"`);
}
// Ann sees: wrong "Hello Ann", right "Hello Ann"
// Bob sees: wrong "Hello Ann", right "Hello Bob"
// Often the best answer: do not cache personal data at all. Stream it.
```

> **Interactive animation:** `q-foreign-cache`

3. Mark each part of this page: static, cached or dynamic

```text
news page: header, article text (edited sometimes), number of readers right now,
"Hello Ann", related articles (calculated every hour), footer
```

#### 1. Two Questions per Part **Personal? How old may it be?**

```javascript
// Approach: the answers lead to the code you write.
const plan = ({ personal, live, changes }) =>
    personal || live ? "dynamic: <Suspense>" : changes ? `cached: "use cache" + ${changes}` : "static: nothing to do";
const parts = {
    header: {}, "article text": { changes: 'cacheTag("article-7")' }, "readers now": { live: true },
    "Hello Ann": { personal: true }, "related articles": { changes: 'cacheLife("hours")' }, footer: {},
};
for (const [name, p] of Object.entries(parts)) console.log(name.padEnd(17), plan(p));
// header            static: nothing to do
// article text      cached: "use cache" + cacheTag("article-7")
// readers now       dynamic: <Suspense>
// Hello Ann         dynamic: <Suspense>
// related articles  cached: "use cache" + cacheLife("hours")
// footer            static: nothing to do
```

> **Interactive animation:** `q-page-plan`

<a id="unit-8"></a>

## Unit 8 — Production & Toolkit

Make it fast, safe and maintainable, build one complete case, and collect everything in playbooks and a cheat sheet you can use at work and in interviews.

---

<a id="49-performance"></a>

## 49. Performance: Profiling, Code Splitting & Virtualisation

### Theory

- **LCP** `Main content visible < 2.5 s` <!-- good -->
- **INP** `Reaction to input < 200 ms` <!-- good -->
- **CLS** `Layout shift < 0.1` <!-- good -->
- **First Rule** `Measure, then change` <!-- great -->

"Slow" has two meanings, and they need different medicine. **Slow to load:** too much JavaScript, big images, requests one after the other. **Slow to react:** too much work per click or key. The Core Web Vitals measure both: LCP for loading, INP for reacting, and CLS for jumping layouts.

1. **Measure real users.** The library `web-vitals` sends the values from their devices. Your laptop is ten times faster than an old phone.
2. **Split the code by page** with `lazy()` or the router. Users download only what they open.
3. **Look into the bundle.** One look at the analyser often finds a library that is there twice, or whole, for one function.
4. **Long lists: virtualise.** Render only the rows that are visible.
5. **Too many renders:** move state down, pass `children`, turn on the compiler ([topic 22](#22-memo-compiler)).
6. **Images:** right size, modern format, `width` and `height` set, `loading="lazy"` below the first screen, and never for the biggest image at the top.

#### From Symptom to Tool

```text
Example 1: Which tool for which pain?

  page appears late        -> Network tab, bundle analyser, Lighthouse
  typing or clicking lags  -> React Profiler, Performance tab
  page jumps               -> Performance tab, "Layout Shifts"
  only some users complain -> web-vitals from real devices
```

> **Analogy** 🎬
>
> **Picture it — moving house**
>
> Loading is the drive with the removal van: take less with you, and go in several trips (splitting). Reacting is looking for things in the flat: with 10,000 books in the living room, each step is hard. Put only those on the shelf that you can see right now (virtualising).

> **Interactive animation:** `rs-perf-split`

#### When to Use It & How to Approach Problems with It

1. **One number first.** Which interaction, on which device, how many milliseconds? Without a number you will not know whether you helped.
2. **Work on the biggest bar.** Halving something that takes 5% of the time gains 2.5%.
3. **Structure before memoisation before tricks.**
4. **Guard the result:** a size limit for the bundle in CI, and the vitals on a dashboard.

```jsx
import { useState } from "react";
import { render, screen, fireEvent } from "./lab";

// Virtualisation in its simplest form: all rows have the same height.
function VirtualList({ items, rowHeight, height, overscan = 2 }) {
    const [top, setTop] = useState(0);
    const first = Math.max(0, Math.floor(top / rowHeight) - overscan);
    const last = Math.min(items.length, Math.ceil((top + height) / rowHeight) + overscan);
    return (
        <div data-testid="box" style={{ height, overflowY: "auto" }} onScroll={(e) => setTop(e.currentTarget.scrollTop)}>
            <ul style={{ height: items.length * rowHeight, position: "relative" }}>
                {items.slice(first, last).map((item, i) => (
                    <li key={item} style={{ position: "absolute", top: (first + i) * rowHeight }}>{item}</li>
                ))}
            </ul>
        </div>
    );
}

const items = Array.from({ length: 10_000 }, (_, i) => `row ${i}`);
render(<VirtualList items={items} rowHeight={30} height={300} />);
const rows = () => screen.getAllByRole("listitem").map((li) => li.textContent);
console.log(rows().length, "of", items.length, "rows on the page:", rows()[0], "to", rows().at(-1));
// 12 of 10000 rows on the page: row 0 to row 11

fireEvent.scroll(screen.getByTestId("box"), { target: { scrollTop: 150_000 } });
console.log("after scrolling:", rows()[0], "to", rows().at(-1));  // after scrolling: row 4998 to row 5011
```

In real projects use `@tanstack/react-virtual`. It also handles rows of different heights.

- **Strength — Often big wins for little work.** Splitting one heavy page or virtualising one table can change everything.
- **Strength — Good tools.** Browser and React show exactly where the time goes.
- **Weakness — Virtual lists break things.** Browser search, printing and some screen readers see only the visible rows.
- **Weakness — Optimised code is harder to read.** Only pay this price where a number justifies it.

> **Tip**
>
> Test with "CPU 4x slowdown" and "Fast 4G" in the DevTools. That is closer to your users than your own computer.

> **Interview**
>
> "How would you speed up a slow React app?" Start with "I would measure which interaction is slow for whom". Then loading or reacting, then the biggest bar. Listing `useMemo` first is the classic mistake.

### Questions

1. The first page loads 1.2 MB of JavaScript. Bring it down

```text
react + router 180 kB, pages 260 kB, chart library 420 kB (only /reports),
editor 280 kB (only "edit"), date library 60 kB
```

#### 1. Split by Page, Then by Feature **1200 -> 273 kB**

Ask for each block: "Does everybody need it on the first page?" Pages become their own files, and so do big, rare features. Preload on hover, so the split is not felt later.

```javascript
// Approach: calculate what the first page really needs.
const blocks = [
    { name: "react + router", kb: 180, needed: "always" },
    { name: "pages", kb: 260, needed: "one of 8" },
    { name: "charts", kb: 420, needed: "/reports" },
    { name: "editor", kb: 280, needed: "on edit" },
    { name: "dates", kb: 60, needed: "always" },
];
const all = blocks.reduce((s, b) => s + b.kb, 0);
const first = blocks.reduce((s, b) => s + (b.needed === "always" ? b.kb : b.needed === "one of 8" ? b.kb / 8 : 0), 0);
const seconds = (kb) => ((kb * 8) / 10_000).toFixed(2); // 10 Mbit/s
console.log(`before: ${all} kB, ${seconds(all)} s`);  // before: 1200 kB, 0.96 s
console.log(`after:  ${Math.round(first)} kB, ${seconds(first)} s`);  // after:  273 kB, 0.22 s
// Next step: a smaller date library, or the built-in Intl.DateTimeFormat.
```

```jsx
// The code behind it: React Router loads each page on demand.
import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
    { path: "/", lazy: () => import("./pages/home.jsx") },
    { path: "/reports", lazy: () => import("./pages/reports.jsx") }, // brings the charts with it
]);
```

> **Interactive animation:** `q-bundle`

2. Typing in a search field above a big table lags

#### 1. Go Down the Ladder **Stop when it is good enough**

There are four steps, from cheap to expensive. First: does the *whole page* render, although only the table must? Second: are too many rows on the page? Third: may the table lag behind the typing? Fourth: is the calculation itself too slow?

```javascript
// Approach: estimate the time per key for each step of the ladder.
const row = 0.02; // ms per rendered row
const steps = {
    "start: page + 5,000 rows": { urgent: 40 + 5000 * row },
    "1 state moved down": { urgent: 5000 * row },
    "2 only visible rows": { urgent: 30 * row },
    "3 or: deferred table": { urgent: 0.5, background: 5000 * row },
};
for (const [name, { urgent, background = 0 }] of Object.entries(steps)) {
    console.log(name.padEnd(26), `${urgent.toFixed(1)} ms until the letter appears`, background ? `(+ ${background} ms in the background)` : "");
}
// start: page + 5,000 rows   140.0 ms until the letter appears
// 1 state moved down         100.0 ms until the letter appears
// 2 only visible rows        0.6 ms until the letter appears
// 3 or: deferred table       0.5 ms until the letter appears (+ 100 ms in the background)
// 16 ms is one picture on a normal screen. Step 2 is far below it, so stop there.
```

> **Interactive animation:** `q-perf-ladder`

3. The page jumps when the image and the advert load. CLS is 0.35

#### 1. Reserve the Space **Below 0.1**

The browser does not know the size of something that has not arrived yet, so it reserves nothing. Then everything below is pushed down. Give each late element its place from the beginning.

```jsx
// Approach: every late part has a known size.
import { render, html } from "./lab";

const Hero = () => <img src="/hero.avif" alt="A red bicycle" width={1200} height={600} fetchPriority="high" />;
const AdSlot = ({ children }) => <div style={{ minHeight: 250 }}>{children}</div>;

render(<><Hero /><AdSlot /></>);
console.log(html());
// <img alt="A red bicycle" width="1200" height="600" fetchpriority="high" src="/hero.avif"><div style="min-height: 250px;"></div>
// With width and height the browser calculates the shape before the file arrives,
// even if CSS shows the image smaller (max-width: 100%; height: auto).
```

> **Interactive animation:** `q-layout-shift`

<a id="50-security"></a>

## 50. Security: XSS, Authentication & Server Function Risks

### Theory

- **Text in { }** `Escaped by React` <!-- great -->
- **dangerouslySetInnerHTML** `Clean it first` <!-- bad -->
- **Session** `HttpOnly cookie` <!-- great -->
- **Every Check** `On the server` <!-- great -->

React protects you from the most common attack without your doing anything: text is escaped. But some doors stay open: raw HTML, links with `javascript:`, tokens that every script can read, and since Server Functions also endpoints that you do not see. One sentence covers most of it: **the browser belongs to the user, and everything in it can be changed.**

1. **XSS** (cross-site scripting): foreign code runs on your page. Cause: unchecked HTML. Cure: escaping, cleaning, a *Content Security Policy*.
2. **`dangerouslySetInnerHTML` only with cleaned HTML.** Use a library such as DOMPurify.
3. **Links from users:** allow only `http:`, `https:` and `mailto:`.
4. **Sessions belong into cookies** with `HttpOnly`, `Secure` and `SameSite=Lax`. Everything in `localStorage` can be read by any script on the page.
5. **Hiding is not protecting.** The admin button may be hidden, but the *server* must refuse.
6. **Update quickly.** In December 2025 a hole in React Server Components (CVE-2025-55182, rated 10 of 10) let strangers run code on servers. Updating was the only real fix.

#### Four Attacks, Four Barriers

```text
Example 1: What stops what?

  attack                              barrier
  <img src=x onerror=steal()>         escaping, DOMPurify, CSP
  href="javascript:steal()"           list of allowed protocols
  form on evil.com posts to you       SameSite cookie + origin check
  POST /orders/8 (not your order)     check the owner on the server
```

> **Analogy** 🎬
>
> **Picture it — a bank branch**
>
> Escaping is the glass in front of the counter. The CSP is the guard who lets in only people on the list. An `HttpOnly` cookie is a key that customers carry in a sealed bag: they can use it, but not copy it. And the check on the server is the vault: even if all other barriers fall, it stays closed.

> **Interactive animation:** `rs-xss`

#### When to Use It & How to Approach Problems with It

1. **For each input ask:** where does this text appear later? As text, as HTML, as a link, in SQL?
2. **For each action ask:** who may do this, with *this* object? And where is it checked?
3. **For each secret ask:** can it get into the bundle? Look for `VITE_` and `NEXT_PUBLIC_`.
4. **Use proven libraries** for login. Writing your own is the most expensive way to save time.

```jsx
import DOMPurify from "dompurify";
import { render, html, cleanup } from "./lab";

const comment = 'Nice! <img src="x" onerror="steal()"> <b>Really</b>';

render(<p>{comment}</p>);
console.log("as text:  ", html());
// as text:   <p>Nice! &lt;img src="x" onerror="steal()"&gt; &lt;b&gt;Really&lt;/b&gt;</p>
cleanup();

const purify = DOMPurify(globalThis.$jsdom.window);
render(<p dangerouslySetInnerHTML={{ __html: purify.sanitize(comment, { ALLOWED_TAGS: ["b", "i", "a"] }) }} />);
console.log("as HTML:  ", html());  // as HTML:   <p>Nice!  <b>Really</b></p>
cleanup();

const safeUrl = (url) => (["http:", "https:", "mailto:"].includes(new URL(url, "https://shop.example").protocol) ? url : "#");
console.log("links:    ", safeUrl("/help"), safeUrl("https://react.dev"), safeUrl("javascript:steal()"));
// links:     /help https://react.dev #
```

- **Strength — Good default.** Text in JSX cannot become code.
- **Strength — Several layers.** If one mistake happens, the CSP or the server still stops the attack.
- **Weakness — One gap is enough.** A single place with raw HTML opens the whole page.
- **Weakness — The supply chain.** You are also responsible for the hundreds of packages you install.

> **Warning**
>
> A JWT in `localStorage` is the most common mistake in React tutorials. One XSS hole, and the attacker takes the token home and uses it for as long as it is valid.

> **Tip**
>
> Let a tool open pull requests for updates (Dependabot, Renovate), and run `npm audit` in CI. For React and Next.js, read the security news in the release notes.

### Questions

1. Where do you keep the login token?

```text
A) localStorage   B) memory (a variable)   C) HttpOnly cookie
Attacks: a script on your page (XSS), and a form on another page (CSRF)
```

#### 1. Compare by Attack **Cookie + SameSite**

Walk through both attacks for each place. A script on your page reads everything that JavaScript can read. A form on another page can make the browser *send* cookies, but `SameSite=Lax` stops this for POST requests.

```javascript
// Approach: which place survives which attack?
const places = {
    "localStorage": { readableByJs: true, sentAutomatically: false, survivesReload: true },
    "memory": { readableByJs: true, sentAutomatically: false, survivesReload: false },
    "HttpOnly cookie": { readableByJs: false, sentAutomatically: true, sameSite: true, survivesReload: true },
};
for (const [name, p] of Object.entries(places)) {
    const xss = p.readableByJs ? "token can be stolen" : "token is safe";
    const csrf = p.sentAutomatically && !p.sameSite ? "open" : "blocked";
    console.log(`${name.padEnd(16)} XSS: ${xss.padEnd(20)} CSRF: ${csrf.padEnd(8)} reload: ${p.survivesReload ? "ok" : "logged out"}`);
}
// localStorage     XSS: token can be stolen  CSRF: blocked  reload: ok
// memory           XSS: token can be stolen  CSRF: blocked  reload: logged out
// HttpOnly cookie  XSS: token is safe        CSRF: blocked  reload: ok
// Even with a cookie, XSS can act in the name of the user while the page is open. So prevent XSS first.
```

> **Interactive animation:** `q-token-place`

2. The admin button is hidden for normal users. Is that safe?

#### 1. Attack Your Own App **The server must say no**

Open the console, copy the request, change the ID, send it again. Everything the browser can do, `curl` can do too. Hide buttons for a friendly interface, and check on the server for safety.

```javascript
// Approach: call the server directly, without the page.
const users = { ann: { role: "admin" }, bob: { role: "user" } };
const showButton = (user) => users[user].role === "admin"; // interface

const serverTrusting = () => "user deleted";
const serverChecking = (user) => (users[user]?.role === "admin" ? "user deleted" : "403 Forbidden");

console.log("Bob sees the button:", showButton("bob"));  // Bob sees the button: false
console.log("Bob calls the trusting server:", serverTrusting("bob"));
// Bob calls the trusting server: user deleted
console.log("Bob calls the checking server:", serverChecking("bob"));
// Bob calls the checking server: 403 Forbidden
```

> **Interactive animation:** `q-hidden-button`

3. A Server Component passes the whole user to a Client Component

```text
<Profile user={await db.user.find(id)} />     // "use client"
```

#### 1. Send Only What Is Shown **Data transfer object**

Everything you pass to a Client Component is in the HTML as text, visible to anyone who opens the source. Also the password hash and the internal notes. Pick the fields on the server. A small function per use makes this a habit.

```javascript
// Approach: name the fields that may leave the house.
const dbUser = { id: 7, name: "Ann", mail: "ann@example.com", passwordHash: "$2b$10$abc", isBlocked: false };
const toProfile = ({ id, name }) => ({ id, name });

console.log("whole object:", JSON.stringify(dbUser));
// whole object: {"id":7,"name":"Ann","mail":"ann@example.com","passwordHash":"$2b$10$abc","isBlocked":false}
console.log("selected:    ", JSON.stringify(toProfile(dbUser)));  // selected:     {"id":7,"name":"Ann"}
// Name what is allowed, not what is forbidden. A new secret column is then safe by default.
```

> **Interactive animation:** `q-leaky-props`

<a id="51-architecture"></a>

## 51. Project Architecture, Build Tooling & Deployment

### Theory

- **Folders** `By feature, not by file type` <!-- great -->
- **Imports** `shared <- features <- app` <!-- great -->
- **Every Push** `Lint, types, tests, build` <!-- good -->
- **Release** `Small, often, reversible` <!-- great -->

A project with ten files needs no architecture. With five hundred files, two questions decide how fast you are: "Where is it?" and "What breaks if I change it?". Good structure answers both. On top of that comes a pipeline that checks every change and brings it to the users without fear.

1. **Group by feature.** `features/cart/` contains the components, hooks, requests and tests of the cart. Folders like `components/`, `hooks/` and `utils/` tear apart what belongs together.
2. **One direction for imports:** `app` may use `features`, `features` may use `shared`. Never the other way round, and never from feature to feature.
3. **Every feature has a public door,** a short list of exports. Everything else is private.
4. **Keep libraries at the edge.** One file wraps the API client, one the analytics. Then a change of library is one file.
5. **CI runs the same steps for every push:** install, lint, types, tests, build, size check.
6. **Deploy the files with a hash in the name for ever, and `index.html` never.** This is the whole secret of caching a Vite app.

```text
Example 1: A structure that grows

  src/
    app/          router, providers, layouts
    features/
      cart/       cart-panel.jsx  use-cart.js  cart-api.js  cart.test.jsx  index.js
      catalog/    ...
    shared/
      ui/         button.jsx  dialog.jsx
      lib/        api-client.js  format.js
```

```bash
# A pipeline for every push, as a list of commands
npm ci
npx eslint .
npx tsc --noEmit
npx vitest run
npm run build
npx playwright test
```

> **Analogy** 🎬
>
> **Picture it — a city**
>
> Sorting by file type means: all beds of the city in one building, all stoves in another. Sorting by feature means houses: each one has a bed, a stove and a door. The streets (`shared`) belong to all, and nobody walks through a neighbour's bedroom.

> **Interactive animation:** `rs-feature-folders`

#### When to Use It & How to Approach Problems with It

1. **Start small.** `app/` and a few files. Create the first feature folder when you start to search.
2. **Something is needed in two features?** Copy it once. The third time, move it to `shared`.
3. **Two features need each other?** Connect them one level higher, in `app`, or join them, because they are one feature.
4. **Several apps with shared components?** A monorepo with workspaces (pnpm, Turborepo). Not before.

```javascript
// A small guard for the import direction. In real projects: eslint-plugin-boundaries or dependency-cruiser.
const level = { shared: 0, features: 1, app: 2 };
function check(from, to) {
    const [a, b] = [from, to].map((path) => path.split("/"));
    if (level[a[0]] < level[b[0]]) return `NO: ${a[0]} must not know ${b[0]}`;
    if (a[0] === "features" && b[0] === "features" && a[1] !== b[1]) return `NO: ${a[1]} reaches into ${b[1]}`;
    return "ok";
}
console.log(check("app/router.jsx", "features/cart/index.js"));  // ok
console.log(check("features/cart/panel.jsx", "shared/ui/button.jsx"));  // ok
console.log(check("features/cart/panel.jsx", "features/catalog/price.js"));
// NO: cart reaches into catalog
console.log(check("shared/ui/button.jsx", "features/cart/index.js"));  // NO: shared must not know features
```

- **Strength — Easy to find, easy to delete.** A feature is one folder.
- **Strength — Teams get in each other's way less often.** Everyone works in their own house.
- **Weakness — Borders need discipline.** Without a lint rule they are gone after three months.
- **Weakness — Too early is harmful.** Five layers for a small app only slow you down.

> **Warning**
>
> After a new release, old tabs ask for files that no longer exist ("Failed to fetch dynamically imported module"). Keep the old files for some days, or catch the error and reload the page once.

### Questions

1. After a deployment some users see a white page

```text
index.html is cached for one hour. It refers to assets/index-a1b2.js.
The new release contains only assets/index-c3d4.js.
```

#### 1. Two Rules for Caching **index.html never, assets for ever**

The name of an asset contains a hash of its content. The same name always means the same content, so it can be cached for ever. `index.html` always has the same name and new content, so it must be checked each time.

```javascript
// Approach: simulate a user with an old index.html.
const cacheHeader = (path) => (path.startsWith("/assets/") ? "public, max-age=31536000, immutable" : "no-cache");
const server = { files: { "/index.html": "a1b2", "/assets/index-a1b2.js": "v1" } };
const deploy = (hash, keepOld) => {
    server.files = { ...(keepOld ? server.files : {}), "/index.html": hash, [`/assets/index-${hash}.js`]: "new" };
};
const open = (html) => (server.files[`/assets/index-${html}.js`] ? "works" : "WHITE PAGE (404)");

const oldTab = server.files["/index.html"];
deploy("c3d4", false);
console.log("old index.html, old files deleted:", open(oldTab));
// old index.html, old files deleted: WHITE PAGE (404)
deploy("c3d4", true);
server.files["/assets/index-a1b2.js"] = "v1"; // kept for a few days
console.log("old index.html, old files kept:   ", open(oldTab));
// old index.html, old files kept:    works
console.log("/index.html ->", cacheHeader("/index.html"), "| /assets/x ->", cacheHeader("/assets/x.js"));
// /index.html -> no-cache | /assets/x -> public, max-age=31536000, immutable
```

> **Interactive animation:** `q-white-after-deploy`

2. A reload on `/products/7` gives 404 on the live server

#### 1. Fallback to index.html **The server does not know your routes**

In development Vite answers every path. A normal file server looks for a file called `products/7` and finds none. Tell it: "If there is no such file, send `index.html`." The router in the browser does the rest.

```javascript
// Approach: the rule that every host calls something else (rewrite, fallback, try_files).
const files = new Set(["/index.html", "/assets/index-a1b2.js", "/logo.svg"]);
const plain = (path) => (files.has(path) ? `200 ${path}` : "404");
const withFallback = (path) => (files.has(path) ? `200 ${path}` : path.startsWith("/assets/") ? "404" : "200 /index.html");

for (const path of ["/logo.svg", "/products/7", "/assets/old.js"]) {
    console.log(path.padEnd(15), "| plain:", plain(path).padEnd(14), "| fallback:", withFallback(path));
}
// /logo.svg       | plain: 200 /logo.svg  | fallback: 200 /logo.svg
// /products/7     | plain: 404            | fallback: 200 /index.html
// /assets/old.js  | plain: 404            | fallback: 404
// Missing assets must stay a 404. Otherwise the browser gets HTML where it expects JavaScript.
```

> **Interactive animation:** `q-spa-fallback`

3. How do you release a risky new checkout?

#### 1. Feature Flag and Gradual Rollout **Deploy is not release**

Separate two things: bringing the code to the server, and showing it to users. A flag switches the new version on for 1%, then 10%, then everybody. If the error rate rises, you switch it off in seconds, without a new build. A user must always get the same version, so calculate it from the ID.

```javascript
// Approach: a stable number from 0 to 99 per user.
const bucket = (id) => [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % 100;
const isOn = (userId, percent) => bucket(userId) < percent;

const users = Array.from({ length: 10_000 }, (_, i) => `user-${i}`);
for (const percent of [1, 10, 50]) {
    console.log(`${percent}%:`, (users.filter((u) => isOn(u, percent)).length / 100).toFixed(1), "% of users see it");
    // 1%: 1.0 % of users see it
    // 10%: 10.0 % of users see it
    // 50%: 49.8 % of users see it
}
console.log("same user, same answer:", isOn("user-42", 50) === isOn("user-42", 50));
// same user, same answer: true
console.log("10% are part of the 50%:", users.filter((u) => isOn(u, 10)).every((u) => isOn(u, 50)));
// 10% are part of the 50%: true
// Afterwards remove the flag and the old code, or you will have a hundred flags in a year.
```

> **Interactive animation:** `q-rollout`

<a id="52-case-study"></a>

## 52. Case Study: A Collaborative Task Board

### Theory

- **Features** `Drag, live updates, undo, filter` <!-- good -->
- **Hard Part** `Two people move one card` <!-- bad -->
- **Key Decision** `Server owns the cards` <!-- great -->
- **Compared** `Zustand and Redux Toolkit` <!-- great -->

A team wants a board like Trello: columns, cards, drag and drop, changes of others appear live, and undo works. Everything from this course meets here. We go through it as you would in a real project or in a system design interview: requirements, state, components, the hard part, then quality.

#### Step 1: Clarify

1. **How many?** 20 people per board, up to 2,000 cards.
2. **How live?** Changes of others within one second.
3. **Offline?** Short interruptions must not lose anything. Real offline work is not needed.
4. **Conflicts?** The last move wins, but nobody may lose a card.
5. **Who may do what?** Members move, guests only look.

#### Step 2: Find a Home for Each Value

```text
Example 1: State of the board

  cards, columns, members       server     -> query cache, fed by a WebSocket
  filter, open card             link       -> URL  /boards/7?label=bug&card=42
  card being dragged            local      -> useState / the drag library
  undo list, selected cards     shared     -> store (Zustand or Redux Toolkit)
  text in the card form         form       -> uncontrolled + action
  "12 cards in this column"     derived    -> calculated
```

#### Step 3: Order Without Renumbering

If positions are 1, 2, 3, moving one card changes all cards behind it. Give each card a *rank* between its neighbours instead. Then a move changes exactly one row. Simple version: the middle of two numbers. When the gap gets too small, renumber the column once.

```javascript
// One move = one changed card.
const rankBetween = (before, after) => ((before?.rank ?? 0) + (after?.rank ?? (before?.rank ?? 0) + 2)) / 2;
const inOrder = (cards, column) => cards.filter((c) => c.column === column).toSorted((a, b) => a.rank - b.rank);

function moveCard(cards, id, column, index) {
    const target = inOrder(cards, column).filter((c) => c.id !== id);
    const rank = rankBetween(target[index - 1], target[index]);
    return cards.map((c) => (c.id === id ? { ...c, column, rank } : c));
}

const cards = [
    { id: "a", column: "todo", rank: 1 }, { id: "b", column: "todo", rank: 2 },
    { id: "c", column: "done", rank: 1 }, { id: "d", column: "done", rank: 2 },
];
const next = moveCard(cards, "a", "done", 1); // between c and d
console.log(inOrder(next, "done").map((c) => `${c.id}:${c.rank}`).join(" "));  // c:1 a:1.5 d:2
console.log("changed cards:", next.filter((c, i) => c !== cards[i]).length);  // changed cards: 1
```

#### Step 4: Architecture

```text
Example 2: Three flows through one cache

  my move       -> change cache at once -> POST /moves -> error? restore : done
  others' move  -> WebSocket message    -> change cache
  reconnect     -> invalidate the board -> load once, nothing is missed

  Board (reads cache) -> Column (memo) -> Card (memo)
```

> **Analogy** 🎬
>
> **Picture it — a whiteboard in a meeting**
>
> Everybody moves sticky notes on one wall. Nobody asks first (optimistic). If two people grab the same note, one of them wins, and both see the result. The wall is the truth, not the photo you took of it an hour ago.

> **Interactive animation:** `rs-board-arch`

- **Strength — One owner for the cards.** My moves, foreign moves and reloads all end in the same cache.
- **Strength — Small messages.** A move is one row, not a whole board.
- **Weakness — Last one wins.** For texts written together this is not enough. There you need CRDTs, for example the library Yjs.
- **Weakness — More moving parts.** Socket, cache and undo have to be tested together.

> **Key idea**
>
> Decide first who owns each value. After that, drag and drop, live updates and undo are three ways of changing the same cache.

> **Interview**
>
> In an interview, say the steps aloud: clarify, state, components, the hard part, failure cases, performance, tests. Most candidates start with the drag library.

### Questions

1. Two people move the same card at the same moment

```text
Ann: card 42 -> "done". Bob: card 42 -> "review". Both screens changed at once.
```

#### 1. Let the Server Decide the Order **Version per card**

The server puts all moves into one order and gives each result a version number. Clients take over a message only if its version is higher than what they have. So everybody ends with the same picture, whatever the order of the messages.

```javascript
// Approach: one order on the server, version check on the client.
const server = { card: { id: 42, column: "todo", version: 1 } };
const apply = (move) => (server.card = { ...server.card, column: move, version: server.card.version + 1 });

const client = (name) => ({
    name,
    card: { id: 42, column: "todo", version: 1 },
    optimistic(column) { this.card = { ...this.card, column }; },
    receive(card) { if (card.version > this.card.version) this.card = card; },
});
const ann = client("Ann"), bob = client("Bob");
ann.optimistic("done"); bob.optimistic("review");
console.log("at once:", ann.card.column, "/", bob.card.column);  // at once: done / review

const first = apply("done"), second = apply("review"); // the server got Ann's move first
ann.receive(second); ann.receive(first); // messages can arrive in the wrong order
bob.receive(first); bob.receive(second);
console.log("in the end:", ann.card.column, "/", bob.card.column, "| version", ann.card.version);
// in the end: review / review | version 3
// Friendly extra: tell Ann "Bob moved this card to review".
```

> **Interactive animation:** `q-same-card`

2. Build the shared client state twice: undo list and selection

#### 1. With Zustand **Short and direct**

An undo entry stores how to go *back*: the card and its old place. Undo sends this as a normal move, so it also reaches the others. The selection is a simple list of IDs.

```javascript
// Approach: one small store with actions inside.
import { create } from "zustand";

const useBoard = create((set, get) => ({
    selected: [],
    undo: [],
    toggle: (id) => set((s) => ({ selected: s.selected.includes(id) ? s.selected.filter((x) => x !== id) : [...s.selected, id] })),
    moved: (entry) => set((s) => ({ undo: [...s.undo, entry].slice(-50) })), // keep 50 steps
    popUndo: () => {
        const last = get().undo.at(-1);
        set((s) => ({ undo: s.undo.slice(0, -1) }));
        return last;
    },
}));

const board = useBoard.getState();
board.toggle("a"); board.toggle("b"); board.toggle("a");
board.moved({ id: "a", from: { column: "todo", index: 0 } });
console.log("selected:", useBoard.getState().selected);  // selected: [ 'b' ]
console.log("undo:", board.popUndo(), "left:", useBoard.getState().undo.length);
// undo: { id: 'a', from: { column: 'todo', index: 0 } } left: 0
```

#### 2. With Redux Toolkit **Every step has a name**

The same behaviour as a slice. A bit more structure, but each step appears in the DevTools, and other slices can react to `moved`. The thunk connects the undo list with the request.

```javascript
// Approach: a slice for the rules, a thunk for the process.
import { configureStore, createSlice } from "@reduxjs/toolkit";

const board = createSlice({
    name: "board",
    initialState: { selected: [], undo: [] },
    reducers: {
        toggled(state, { payload: id }) {
            const i = state.selected.indexOf(id);
            if (i >= 0) state.selected.splice(i, 1);
            else state.selected.push(id);
        },
        moved(state, { payload }) { state.undo.push(payload); if (state.undo.length > 50) state.undo.shift(); },
        undone(state) { state.undo.pop(); },
    },
});
const { toggled, moved, undone } = board.actions;
const undoLast = () => async (dispatch, getState, api) => {
    const last = getState().board.undo.at(-1);
    if (!last) return;
    dispatch(undone());
    await api.move(last.id, last.from);
};

const api = { move: async (id, to) => console.log("POST /moves", id, to) };
const store = configureStore({ reducer: { board: board.reducer }, middleware: (d) => d({ thunk: { extraArgument: api } }) });
for (const id of ["a", "b", "a"]) store.dispatch(toggled(id));
store.dispatch(moved({ id: "a", from: { column: "todo", index: 0 } }));
console.log("selected:", store.getState().board.selected);
await store.dispatch(undoLast());
console.log("left:", store.getState().board.undo.length);
// selected: [ 'b' ]
// POST /moves a { column: 'todo', index: 0 }
// left: 0
// For this board Zustand is enough. If more rules join (roles, automation, audit), Redux pays off.
```

> **Interactive animation:** `q-board-undo`

3. 2,000 cards, and dragging stutters. What do you do?

#### 1. Render Only What Changes **2 columns instead of all**

While you drag, only the position of *one* card changes. It must not be state of the whole board. When the card is dropped, only two columns change. Compare the references: which columns got a new list?

```javascript
// Approach: keep the lists of untouched columns identical, so memo can skip them.
const group = (cards, previous = {}) => {
    const next = {};
    for (const card of cards) (next[card.column] ??= []).push(card);
    for (const [name, list] of Object.entries(next)) {
        const old = previous[name];
        if (old?.length === list.length && old.every((c, i) => c === list[i])) next[name] = old; // reuse
    }
    return next;
};
const cards = Array.from({ length: 2000 }, (_, i) => ({ id: i, column: `col-${i % 8}` }));
const before = group(cards);
const after = group(cards.map((c) => (c.id === 0 ? { ...c, column: "col-1" } : c)), before);

const changed = Object.keys(after).filter((name) => after[name] !== before[name]);
console.log("columns that render:", changed.length, "of", Object.keys(after).length, changed);
// columns that render: 2 of 8 [ 'col-1', 'col-0' ]
// Also: move the dragged card with CSS transform, and virtualise columns with more than 100 cards.
```

> **Interactive animation:** `q-board-render`

4. Which tests protect this board?

#### 1. One Risk, One Level **4 kinds of tests**

Write down what must never happen, and choose the lowest level that can show it.

```javascript
// Approach: a list of fears, each with its test.
const plan = {
    "a move changes the wrong order": "function test for moveCard, many cases",
    "a failed save leaves a wrong board": "component test with MSW, answer 500",
    "messages in the wrong order": "function test for the version check",
    "two people do not see each other": "Playwright with two browser contexts",
    "a guest can move cards": "server test: 403",
    "no mouse, no moving": "component test with the keyboard",
};
for (const [fear, test] of Object.entries(plan)) console.log(`${fear.padEnd(36)} -> ${test}`);
// a move changes the wrong order       -> function test for moveCard, many cases
// a failed save leaves a wrong board   -> component test with MSW, answer 500
// messages in the wrong order          -> function test for the version check
// two people do not see each other     -> Playwright with two browser contexts
// a guest can move cards               -> server test: 403
// no mouse, no moving                  -> component test with the keyboard
```

<a id="53-approach"></a>

## 53. How to Approach Different Kinds of React Problems

### Theory

This topic turns the course into a method. Almost every React problem belongs to one of eight types. Each type has typical signs, a first question and a proven way to solve it.

#### The Workflow for Every Problem

1. **Restate it.** What does the user see, and what should they see?
2. **Name the type** with the help of the list below.
3. **Find the owner** of the data that is wrong or missing.
4. **Build the simplest version** that could work.
5. **Look for the bottleneck or the edge case:** empty, error, twice, fast, slow, somebody else.
6. **Improve only that,** and check it with a number or a test.

#### Type 1: The Screen Is Wrong

- **Signs:** old value, wrong row, one step behind, two parts disagree.
- **First question:** where is the last place at which the value is still right?
- **Way:** follow the data backwards ([topic 42](#42-debugging)). Usual suspects: mutation, index key, copied state, stale closure.

#### Type 2: Where Does This State Go?

- **Signs:** prop drilling, a store full of server data, effects that synchronise.
- **First question:** who owns the truth?
- **Way:** the five questions from [topic 27](#27-state-location).

#### Type 3: Data from a Server

- **Signs:** spinners everywhere, double requests, old lists after saving.
- **First question:** how old may this data be?
- **Way:** query cache with complete keys, invalidation after changes, loaders or Server Components against waterfalls.

#### Type 4: A Form

- **Signs:** many fields, rules between fields, errors from the server.
- **First question:** must the screen react to every key?
- **Way:** action and `FormData`, then React Hook Form and Zod. The server always checks again.

#### Type 5: Something Outside of React

- **Signs:** socket, timer, map, browser event.
- **First question:** what must be undone when the component goes?
- **Way:** effect with cleanup, wrapped in a hook with a good name.

#### Type 6: Too Slow

- **Signs:** typing lags, scrolling stutters, the first view takes long.
- **First question:** loading or reacting?
- **Way:** measure, structure, virtualise, defer, memoise. In this order.

#### Type 7: A Component Others Should Use

- **Signs:** ten flags, copies with small differences, "can we have it with an icon?".
- **First question:** what must the component decide, and what may the caller decide?
- **Way:** `children`, slots, compound components, headless.

#### Type 8: Design a Whole Feature

- **Signs:** "build a chat", "design a news feed", an interview.
- **First question:** how many, how fresh, who may, what if it fails?
- **Way:** clarify, state, components, hard part, failure cases, performance, tests ([topic 52](#52-case-study)).

> **Interactive animation:** `rs-problem-types`

```javascript
// The types as a lookup: signs in, first question out.
const types = [
    { signs: ["old value", "wrong row", "disagree"], type: "wrong screen", ask: "Where is the value still right?" },
    { signs: ["drilling", "sync"], type: "state location", ask: "Who owns the truth?" },
    { signs: ["spinner", "request"], type: "server data", ask: "How old may it be?" },
    { signs: ["socket", "timer"], type: "outside of React", ask: "What must be undone?" },
    { signs: ["lags", "stutters", "slow"], type: "performance", ask: "Loading or reacting?" },
    { signs: ["flags", "copies"], type: "component design", ask: "Who decides what?" },
];
const classify = (text) => types.find((t) => t.signs.some((s) => text.includes(s))) ?? { type: "new", ask: "What does the user see?" };

for (const problem of ["typing lags in the big table", "the list shows the wrong row", "every click sends a request twice"]) {
    const { type, ask } = classify(problem);
    console.log(`"${problem}" -> ${type}: ${ask}`);
}
// "typing lags in the big table" -> performance: Loading or reacting?
// "the list shows the wrong row" -> wrong screen: Where is the value still right?
// "every click sends a request twice" -> server data: How old may it be?
```

> **Tip**
>
> In an interview, say the type aloud: "This is a race between two requests". It shows that you recognise patterns, and it gives you a moment to think.

### Questions

1. "Build an autocomplete." Go through the workflow

```text
The user types, suggestions appear below, arrow keys select, Enter chooses.
```

#### 1. From Naive to Finished **5 steps, each with a reason**

Start with the simplest version, and let each weakness lead to the next step. This is exactly the conversation that interviewers want to hear.

```javascript
// Approach: name the weakness, then the cure.
const steps = [
    ["fetch in onChange", "a request per key", "debounce, 300 ms"],
    ["debounced fetch", "old answers overwrite new ones", "query key contains the text"],
    ["useQuery", "list flickers between two texts", "keepPreviousData"],
    ["stable list", "no mouse, no screen reader", "role=combobox, arrow keys, or a headless library"],
    ["accessible list", "slow network, empty, error", "three clear states"],
];
steps.forEach(([version, weakness, cure], i) => console.log(`${i + 1}. ${version}: ${weakness} -> ${cure}`));
// 1. fetch in onChange: a request per key -> debounce, 300 ms
// 2. debounced fetch: old answers overwrite new ones -> query key contains the text
// 3. useQuery: list flickers between two texts -> keepPreviousData
// 4. stable list: no mouse, no screen reader -> role=combobox, arrow keys, or a headless library
// 5. accessible list: slow network, empty, error -> three clear states
```

> **Interactive animation:** `q-autocomplete-steps`

2. "After saving, the page shows the old name for a second." Solve it with the types

#### 1. Type 3, Then Two Ways **Invalidate or optimistic**

The sign "old list after saving" points to type 3. First question: how old may it be? After my own change: not at all. So either wait for the new data before you say "saved", or show the expected result at once.

```javascript
// Approach: compare what the user sees over time.
const timeline = {
    "nothing": ["old (0 ms)", "saved, still old (200 ms)", "maybe new after a reload"],
    "invalidate": ["old (0 ms)", "button: saving...", "new (400 ms)"],
    "return the promise": ["old (0 ms)", "button: saving... until the list is new", "new (400 ms)"],
    "optimistic": ["new (0 ms)", "confirmed (400 ms), or back to old on an error"],
};
for (const [way, frames] of Object.entries(timeline)) console.log(`${way}: ${frames.join(" -> ")}`);
// nothing: old (0 ms) -> saved, still old (200 ms) -> maybe new after a reload
// invalidate: old (0 ms) -> button: saving... -> new (400 ms)
// return the promise: old (0 ms) -> button: saving... until the list is new -> new (400 ms)
// optimistic: new (0 ms) -> confirmed (400 ms), or back to old on an error
// In TanStack Query: onSuccess: () => client.invalidateQueries(...) with "return", so isPending lasts until the data is new.
```

3. The requirement changes: "It must work offline too." What changes in your design?

#### 1. One Changed Condition, Another Picture **The client becomes a co-owner**

So far the server owned the data, and the client held a copy. Offline, the client must accept changes by itself. Now there are two owners, and that means conflicts. This is no small feature but another architecture: local database, queue of changes, rule for conflicts.

```javascript
// Approach: a queue that survives the interruption and is sent in order.
const server = [];
const queue = [];
let online = false;
const flush = () => { while (online && queue.length) server.push(queue.shift()); };
const change = (c) => { queue.push(c); flush(); };

change("rename board"); change("move card 42");
console.log("offline:", { queue: queue.length, server: server.length });
// offline: { queue: 2, server: 0 }
online = true; flush();
change("add card");
console.log("online: ", { queue: queue.length, server });
// online:  { queue: 0, server: [ 'rename board', 'move card 42', 'add card' ] }
// Missing on purpose: what if somebody else renamed the board meanwhile? That question is the real work.
```

> **Interactive animation:** `q-offline`

<a id="54-mental-models"></a>

## 54. Mental Models & Visualisation Guide

### Theory

Experts do not know more functions by heart. They have better pictures in their heads. Here are the nine pictures of this course: when to draw them, and which sentence must stay true in each. That sentence is called the *invariant*.

#### Picture 1: The Photo

**For:** state, handlers, old values. **Draw:** one box per render, with the values inside. **Invariant:** values in a box never change.

```text
  render 1 [count 0]  --set(1)-->  render 2 [count 1]  --set(2)-->  render 3 [count 2]
       ^ a timer started here sees 0 for ever
```

#### Picture 2: The Tree

**For:** where state lives, who renders, what survives. **Draw:** components as nodes, and mark owner and readers. **Invariant:** data goes down, requests go up.

```text
        Page (owner: query)
        /        \
   Search       Results
   asks up      reads down
```

#### Picture 3: The Name Tag

**For:** lists, resetting forms, lost state. **Draw:** old and new list next to each other, connected by keys. **Invariant:** same type and same key means the same component.

#### Picture 4: The Light Switch

**For:** effects. **Draw:** a time line with "on" and "off". **Invariant:** every "on" has exactly one "off".

```text
  room music   on=========off
  room travel             on=========off
```

#### Picture 5: The Newspaper Stand

**For:** server data. **Draw:** component, cache entry with its age, server. **Invariant:** one key, one entry, any number of readers.

#### Picture 6: The Time Line

**For:** races, waterfalls, loading. **Draw:** one bar per request. **Invariant:** answers may come in any order.

```text
  re     |-------------------------|  arrives last, must be ignored
  react      |---------|
```

#### Picture 7: The Two Phases

**For:** flicker, purity, performance. **Draw:** calculate, change the page, paint, effects. **Invariant:** calculating changes nothing outside.

#### Picture 8: The Border

**For:** Server Components, secrets, security. **Draw:** a wall between server and browser, and write on each arrow what crosses it. **Invariant:** whatever crosses can be read and changed by the user.

#### Picture 9: The State Machine

**For:** loading states, wizards, players. **Draw:** circles for states and arrows for events. **Invariant:** exactly one state at a time.

```text
  idle --submit--> saving --ok--> saved
                     |
                     +--fail--> error --retry--> saving
```

> **Interactive animation:** `rs-pictures`

#### How to Practise

1. **Draw before you type.** Two minutes with a pencil save an hour of debugging.
2. **Say the invariant aloud** and look for the line of code that breaks it.
3. **Change one condition** and see whether the picture still fits. If not, you need another one.

```javascript
// Picture 9 as code: a table instead of ifs. Unknown events are ignored.
const machine = {
    idle: { submit: "saving" },
    saving: { ok: "saved", fail: "error" },
    error: { retry: "saving" },
    saved: {},
};
const step = (state, event) => machine[state][event] ?? state;

const events = ["submit", "submit", "fail", "ok", "retry", "ok"]; // double click, late answer
let state = "idle";
for (const event of events) { const next = step(state, event); console.log(`${state} --${event}--> ${next}${next === state ? " (ignored)" : ""}`); state = next; }
// idle --submit--> saving
// saving --submit--> saving (ignored)
// saving --fail--> error
// error --ok--> error (ignored)
// error --retry--> saving
// saving --ok--> saved
```

> **Key idea**
>
> If you cannot draw it, you do not understand it yet. If you can draw it, the code is usually short.

### Questions

1. Which picture explains each bug?

```text
A) The interval always shows 1           B) The new row shows old text
C) Two sockets are open                  D) The API key is in the bundle
E) Spinner and error are shown together
```

#### 1. Match Bug and Invariant **Which sentence is broken?**

Do not look for the function, look for the broken sentence. It leads you to the picture, and the picture to the repair.

```javascript
// Approach: bug -> broken invariant -> picture.
const diagnosis = {
    A: ["values in a box never change", "photo", "updater function"],
    B: ["same key means the same component", "name tag", "stable ID as key"],
    C: ["every on has exactly one off", "light switch", "cleanup"],
    D: ["what crosses the border can be read", "border", "keep it on the server"],
    E: ["exactly one state at a time", "state machine", "one status field"],
};
for (const [bug, [invariant, picture, repair]] of Object.entries(diagnosis)) console.log(`${bug}: ${picture.padEnd(13)} "${invariant}" -> ${repair}`);
// A: photo         "values in a box never change" -> updater function
// B: name tag      "same key means the same component" -> stable ID as key
// C: light switch  "every on has exactly one off" -> cleanup
// D: border        "what crosses the border can be read" -> keep it on the server
// E: state machine "exactly one state at a time" -> one status field
```

> **Interactive animation:** `q-which-picture`

2. The picture "one key, one entry" meets a new requirement: a list *and* a detail page

#### 1. The Picture Bends **Two entries, one thing**

`["products"]` and `["product", 7]` are two entries for the same product. After a change, both must follow. Either you invalidate both, or you fill the detail entry from the list. Draw both boxes and connect them, and you will not forget the second one.

```javascript
// Approach: draw which entries contain product 7, then refresh all of them.
import { QueryClient } from "@tanstack/react-query";

const client = new QueryClient();
client.setQueryData(["products", "list"], [{ id: 7, price: 9 }, { id: 8, price: 2 }]);
client.setQueryData(["products", "detail", 7], { id: 7, price: 9 });
client.setQueryData(["products", "detail", 8], { id: 8, price: 2 });

const affectedBy = (id) => [["products", "list"], ["products", "detail", id]];
await Promise.all(affectedBy(7).map((queryKey) => client.invalidateQueries({ queryKey })));

for (const q of client.getQueryCache().getAll()) console.log(JSON.stringify(q.queryKey).padEnd(23), q.state.isInvalidated ? "load again" : "still fine");
// ["products","list"]     load again
// ["products","detail",7] load again
// ["products","detail",8] still fine
```

<a id="55-tips"></a>

## 55. Tips, Heuristics & Common Pitfalls

### Theory

Short rules from practice. None of them is a law, but if you break one, you should know why.

#### State

1. Start without state. Add it when something changes.
2. If you can calculate it, do not store it.
3. IDs instead of copies: `selectedId`, not `selectedItem`.
4. One `status` instead of three booleans.
5. Three `useState` that always change together are one object, or a reducer.

#### Effects

1. Before each `useEffect`, finish the sentence: "I synchronise with ...". If you cannot, you do not need it.
2. Effect after a click? Move it into the handler.
3. Cleanup right after the setup, before you write anything else.
4. A disabled dependency rule is a bug with a date.

#### Components

1. A name with "And" (`HeaderAndMenu`) wants to be two components.
2. More than about seven props: look for a missing `children`.
3. Never define components inside components.
4. Spreading `...rest` belongs on the *one* element that the component represents.

#### Data

1. Every screen has at least four states: loading, empty, error, full.
2. Whatever the function uses belongs in the key.
3. Never show an endless spinner. After some seconds offer "try again".
4. Money, time and permissions are calculated by the server.

#### Quality

1. If a test is hard to write, the component is hard to use.
2. Real elements first, ARIA second.
3. Delete code happily. The fastest component is the one that does not exist.

#### Numbers Worth Knowing

- **16 ms** for one picture at 60 Hz. **100 ms** feels immediate. After **1 s** thoughts wander.
- **2.5 s / 200 ms / 0.1** are the limits for LCP, INP and CLS.
- **300 ms** is a good debounce for searching.
- **1,000 simple rows** are usually fine, **10,000** need virtualisation.

> **Interactive animation:** `rs-pitfall-map`

#### Popular Mistakes and Their Repair

```text
Example 1: Before -> after

  useEffect(() => setTotal(sum(items)), [items])   ->  const total = sum(items)
  items.push(x); setItems(items)                   ->  setItems([...items, x])
  setCount(count + 1) in a timer                   ->  setCount((c) => c + 1)
  key={index}                                      ->  key={item.id}
  {list.length && <List />}                        ->  {list.length > 0 && <List />}
  onClick={save()}                                 ->  onClick={save}
  <div onClick>                                    ->  <button>
  const [user] = useState(props.user)              ->  key={user.id} on the component
  localStorage token                               ->  HttpOnly cookie
  if (!res.ok) forgotten                           ->  throw new Error(res.status)
```

```jsx
// Three of these pitfalls in one component, and the repaired version next to it.
import { useState } from "react";
import { render, screen, user, html, cleanup } from "./lab";

function Before({ items }) {
    const [sorted] = useState(items.sort());                      // changes the prop, and stays old
    return <div>{sorted.length && <ul>{sorted.map((x, i) => <li key={i}>{x}</li>)}</ul>}</div>;
}
function After({ items }) {
    const sorted = items.toSorted();
    return <div>{sorted.length > 0 && <ul>{sorted.map((x) => <li key={x}>{x}</li>)}</ul>}</div>;
}
for (const List of [Before, After]) {
    const data = ["b", "a"];
    const { rerender } = render(<List items={data} />);
    rerender(<List items={["d", "c"]} />);
    console.log(`${List.name}: ${html()} | original: ${data}`);
    cleanup();
    render(<List items={[]} />);
    console.log(`${List.name} when empty: ${html()}`);
    cleanup();
}
// Before: <div><ul><li>a</li><li>b</li></ul></div> | original: a,b
// Before when empty: <div>0</div>
// After: <div><ul><li>c</li><li>d</li></ul></div> | original: b,a
// After when empty: <div></div>
```

> **Tip**
>
> Read old code with the question "Which pain did this solve?". Strange lines often have a good reason that nobody wrote down.

> **Warning**
>
> Rules from articles age quickly in the React world. Look at the date and the version before you copy an answer, also one from this course.

### Questions

1. Review this component. Find six problems

```text
function List({ items, filter }) {
  const [visible, setVisible] = useState([]);
  useEffect(() => { setVisible(items.filter((i) => i.name.includes(filter))); }, [items]);
  return <div>{visible.length && visible.map((i, n) =>
    <div key={n} onClick={() => remove(i)}><img src={i.img} />{i.name}</div>)}</div>;
}
```

#### 1. Go Line by Line with the Lists **6 findings, half the code**

State that can be calculated. An effect for it. A missing dependency. A number before `&&`. The index as key. A clickable `div`, plus an image without `alt`. Now write it again.

```jsx
// Approach: calculate, stable keys, real elements.
import { render, screen, user, html } from "./lab";

function List({ items, filter, onRemove }) {
    const visible = items.filter((item) => item.name.includes(filter));
    if (visible.length === 0) return <p>Nothing found.</p>;
    return (
        <ul>
            {visible.map((item) => (
                <li key={item.id}>
                    <img src={item.img} alt="" /> {item.name}
                    <button onClick={() => onRemove(item.id)} aria-label={`Remove ${item.name}`}>x</button>
                </li>
            ))}
        </ul>
    );
}

const items = [{ id: 1, name: "Pen", img: "pen.png" }, { id: 2, name: "Book", img: "book.png" }];
const { rerender } = render(<List items={items} filter="" onRemove={(id) => console.log("remove", id)} />);
rerender(<List items={items} filter="Bo" onRemove={(id) => console.log("remove", id)} />); // the old version ignored this
await user.click(screen.getByRole("button", { name: "Remove Book" }));
console.log(screen.getAllByRole("listitem").length, "row");
rerender(<List items={[]} filter="" />);
console.log(html());
// remove 2
// 1 row
// <p>Nothing found.</p>
```

> **Interactive animation:** `q-review`

2. When may you break the rules?

#### 1. Know the Reason, Then Decide **Rule, reason, exception**

A rule without its reason is superstition. If you know the reason, you also know when it does not apply.

```javascript
// Approach: write the reason next to the rule.
const rules = [
    ["no index as key", "rows move", "a list that never changes and has no inputs"],
    ["no effect for data", "races, no cache", "a tiny tool for yourself"],
    ["no copy of props in state", "it gets old", "a start value for a form (call the prop initialName)"],
    ["no global store", "everything depends on it", "really shared client state"],
];
for (const [rule, reason, exception] of rules) console.log(`${rule} (${reason}) - except: ${exception}`);
// no index as key (rows move) - except: a list that never changes and has no inputs
// no effect for data (races, no cache) - except: a tiny tool for yourself
// no copy of props in state (it gets old) - except: a start value for a form (call the prop initialName)
// no global store (everything depends on it) - except: really shared client state
```

<a id="56-cheat-sheet"></a>

## 56. Cheat Sheet, Templates & Where to Go Next

### Theory

Everything to look up, in one place. Read it before an interview, or keep it open while you work.

#### Hooks in One Line Each

1. `useState(initial)`: remember a value and draw again when it changes.
2. `useReducer(reducer, initial)`: many changes with rules.
3. `useContext(Ctx)` / `use(Ctx)`: read a value from above.
4. `useRef(initial)`: remember without drawing, or reach an element.
5. `useEffect(setup, deps)`: synchronise with the outside, after painting.
6. `useLayoutEffect`: measure before painting.
7. `useEffectEvent(fn)`: read the latest value in an effect without starting it again.
8. `useMemo` / `useCallback`: keep a value or a function. The compiler does it for you.
9. `useTransition()` / `useDeferredValue(v)`: this may wait.
10. `useActionState(fn, initial)`: state, action and pending for forms.
11. `useOptimistic(value, update)`: show the expected result.
12. `useFormStatus()`: is the surrounding form being sent?
13. `useId()`: the same ID on server and browser.
14. `useSyncExternalStore(subscribe, get)`: connect any store.
15. `use(promise)`: read a promise, suspends until it is ready.

#### When You See X, Use Y

1. **Value can be calculated:** `const`, no state.
2. **Next value from the previous one:** `set((old) => ...)`.
3. **Other record in the same form:** `key={record.id}`.
4. **Two siblings need the same value:** state in the parent.
5. **Server data:** `useQuery`, or a Server Component.
6. **Filter, page, tab:** `useSearchParams`.
7. **Distant components, many changes:** Zustand or Redux Toolkit with selectors.
8. **Search while typing:** debounce the request, defer the list.
9. **10,000 rows:** `@tanstack/react-virtual`.
10. **Part of the page may fail or wait:** `<ErrorBoundary>` and `<Suspense>`.
11. **Dialog, menu, combobox:** `<dialog>` or a headless library.
12. **Personal part on a static page:** `<Suspense>` around it.

#### Immutable Updates

```javascript
const items = [{ id: 1, n: 1 }, { id: 2, n: 2 }];
console.log("add:    ", [...items, { id: 3, n: 3 }].length);  // add:     3
console.log("remove: ", items.filter((i) => i.id !== 1));  // remove:  [ { id: 2, n: 2 } ]
console.log("change: ", items.map((i) => (i.id === 2 ? { ...i, n: 9 } : i)));
// change:  [ { id: 1, n: 1 }, { id: 2, n: 9 } ]
console.log("sort:   ", items.toSorted((a, b) => b.n - a.n).map((i) => i.id));  // sort:    [ 2, 1 ]
console.log("replace:", items.with(0, { id: 0, n: 0 })[0]);  // replace: { id: 0, n: 0 }
const { n, ...withoutN } = items[0];
console.log("omit:   ", withoutN);  // omit:    { id: 1 }
```

#### Template: Data on the Screen

```jsx
function Orders() {
    const { data, isPending, error, refetch } = useQuery({
        queryKey: ["orders"],
        queryFn: async ({ signal }) => {
            const res = await fetch("/api/orders", { signal });
            if (!res.ok) throw new Error(`Error ${res.status}`);
            return res.json();
        },
    });
    if (isPending) return <OrdersSkeleton />;
    if (error) return <p role="alert">{error.message} <button onClick={() => refetch()}>Try again</button></p>;
    if (data.length === 0) return <p>No orders yet.</p>;
    return <ul>{data.map((o) => <li key={o.id}>{o.title}</li>)}</ul>;
}
```

#### Template: Form with an Action

```jsx
function Profile({ user, save }) { // save: async (previous, formData) => ({ error }) or ({ ok: true })
    const [state, action, isPending] = useActionState(save, {});
    return (
        <form action={action}>
            <label>Name <input name="name" defaultValue={user.name} required /></label>
            <button disabled={isPending}>{isPending ? "Saving..." : "Save"}</button>
            {state.error && <p role="alert">{state.error}</p>}
        </form>
    );
}
```

#### Template: Hook for an Outside Source

```jsx
function useSocket(url, onMessage) {
    const handle = useEffectEvent(onMessage);
    useEffect(() => {
        const socket = new WebSocket(url);
        socket.addEventListener("message", (event) => handle(JSON.parse(event.data)));
        return () => socket.close();
    }, [url]);
}
```

#### Template: Redux Toolkit Slice

```javascript
const cart = createSlice({
    name: "cart",
    initialState: { items: [] },
    reducers: {
        added(state, action) { state.items.push(action.payload); },
        removed(state, action) { state.items = state.items.filter((i) => i.id !== action.payload); },
    },
    selectors: { selectCount: (state) => state.items.length },
});
export const { added, removed } = cart.actions;
export const { selectCount } = cart.selectors;
```

#### Files in the Next.js App Router

- `page.js` page, `layout.js` frame, `loading.js` waiting, `error.js` error, `not-found.js` 404, `route.js` endpoint, `proxy.js` before the request.
- `"use client"` border to the browser, `"use server"` callable functions, `"use cache"` stored result.
- `cacheLife` how long, `cacheTag` which name, `updateTag` now, `revalidateTag(tag, "max")` in the background.

#### Checklist Before a Release

1. Loading, empty, error and full are designed for every screen.
2. Everything works with the keyboard, and the focus is visible.
3. No `console` errors, no disabled hook rules.
4. Permissions are checked on the server, for each object.
5. No secrets in `VITE_` or `NEXT_PUBLIC_` variables.
6. The bundle is below your limit, and heavy pages are split.
7. The most important journey has an end-to-end test.
8. Errors are reported, and there is a way back.

#### Easily Confused Terms

1. **Render and commit:** calculate, and change the page.
2. **Element and component:** the description, and the function that makes it.
3. **Props and state:** from outside, and from inside.
4. **Controlled and uncontrolled:** React remembers, or the browser does.
5. **`isPending` and `isFetching`:** no data yet, and a request is running.
6. **`staleTime` and `gcTime`:** when to check, and when to forget.
7. **Debounce and defer:** fewer requests, and later rendering.
8. **SSR and Server Components:** HTML from components, and components that never reach the browser.
9. **Hydration and rendering:** connecting existing HTML, and creating it.
10. **`cache` and `"use cache"`:** one request, and many visitors.
11. **`updateTag` and `revalidateTag`:** at once, and in the background.
12. **Authentication and authorisation:** who are you, and may you do this.

> **Interactive animation:** `rs-final-map`

#### Where to Go Next

1. [All React Stack courses](react-stack-courses.html): the catalog of this topic.
2. [JavaScript](../programming-languages/javascript/javascript-course.html): closures, promises and the event loop, the ground under React.
3. [HTML & CSS](../html-css/html-css-courses.html): the platform that React writes to.
4. [Design Patterns](../design-patterns/design-patterns-courses.html): observer, state and composite in general form.
5. [react.dev](https://react.dev/learn): the official course and reference. "You Might Not Need an Effect" is the best page in it.
6. [TanStack Query](https://tanstack.com/query/latest) and [Redux Toolkit](https://redux-toolkit.js.org/): the official guides.
7. [Next.js documentation](https://nextjs.org/docs): always read the page for your version.
8. [Testing Library](https://testing-library.com/docs/): short, clear, and good for your components.

> **Tip**
>
> To practise, build one app three times: with React alone, with TanStack Query and a router, and with Next.js. You will feel which problem each tool solves, and no article can teach you that.

> **Key idea**
>
> React changes every year, the ideas hardly ever: one owner per fact, the screen follows from the state, effects clean up, and the server has the last word.
