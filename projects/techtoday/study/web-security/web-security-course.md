<!--
Source: web-security-course.html
Title: Web Security Course | TechToday
Description: A defensive web security course: Basic covers trust boundaries, HTTP, HTTPS and TLS, the same-origin policy, cookies, CORS, security headers and secrets; Advanced covers Content Security Policy, cross-origin isolation and Fetch Metadata, threat modelling, dependency and CI/CD safety, logging and alerting, error handling and incident response, plus a review playbook, mental models and a cheat sheet, with interactive animations and runnable JavaScript and Python code.
Theme-color: #0b0d10
Stylesheets: web-security-study.css, ../../site-header.css
Scripts: web-security-viz.js, web-security-study.js
Back-href: web-security-courses.html
Back-label: Web Security Courses
Footer: Web Security Course
-->

Navigation: [TechToday](../../index.html) · [← Web Security Courses](web-security-courses.html)

<a id="web-security-course"></a>

# Web Security

Web security means that your application does only what it should do, even when someone tries to make it do something else. This course takes the defender's side: safe settings, clear rules and good habits. Start with **Basic** for the rules of the browser and the settings every site needs, then continue to **Advanced** for policies in depth, planning, dependencies, monitoring and a review toolkit. Login, permissions and single attack types are not covered here; the last topic links to the official guides for them. Expand any topic, solution or animation to explore it step by step.

<a id="table-of-contents"></a>

## Table of Contents

**Basic**

1. [What Web Security Is: Assets, Attackers & Trust Boundaries](#1-what-is-web-security)
2. [HTTP Through an Attacker's Eyes](#2-http-attacker-view)
3. [HTTPS & TLS Essentials](#3-https-tls)
4. [Origins, Sites & the Same-Origin Policy](#4-same-origin-policy)
5. [Cookies & Their Security Attributes](#5-cookies)
6. [CORS Without Guesswork](#6-cors)
7. [Security Headers & Safe Defaults](#7-security-headers)
8. [Secrets & Configuration](#8-secrets)
9. [Basic Recap](#9-basic-recap)

**Advanced**

10. [Content Security Policy](#10-csp)
11. [Trusted Types & the Sanitizer API](#11-trusted-types)
12. [Isolation: Fetch Metadata, COOP, COEP & CORP](#12-isolation)
13. [Threat Modelling & Secure Design](#13-threat-modelling)
14. [Dependencies & the Software Supply Chain](#14-supply-chain)
15. [A Safe Build & Release Pipeline](#15-pipeline)
16. [Logging & Alerting](#16-logging)
17. [Error Handling: Fail Closed](#17-fail-closed)
18. [Incident Response](#18-incident-response)
19. [How to Approach a Security Review](#19-review-playbook)
20. [Mental Models & Visualisation Guide](#20-mental-models)
21. [Tips, Heuristics & Common Pitfalls](#21-tips)
22. [Cheat Sheet, Templates & Where to Go Next](#22-cheat-sheet)

---

<a id="basic"></a>

## Basic

The everyday toolkit: how browsers and servers decide whom to trust, which safe defaults every site needs, and where secrets belong. After Basic you can set up a site safely and review its settings.

<a id="unit-1"></a>

## Unit 1 — How the Web Decides Whom to Trust

Requests, encryption, origins and cookies. Most attacks on the web bend one of these rules, so we learn the rules first.

---

<a id="1-what-is-web-security"></a>

## 1. What Web Security Is: Assets, Attackers & Trust Boundaries

### Theory

- **Goal** `Only allowed things happen` <!-- great -->
- **Protect** `Secrecy, correctness, uptime` <!-- good -->
- **First Question** `Who controls this value?` <!-- great -->
- **Never Trust** `The client` <!-- bad -->

**Web security** means that your application does only what it should do, even when someone tries hard to make it do something else. Normal programming asks "does it work for a friendly user?". Security also asks "what can an unfriendly user do with it?".

1. **An asset is what you protect.** Passwords, orders, money, private messages, and also the time your site is online.
2. **A threat is what could go wrong.** Someone reads, changes or blocks an asset.
3. **A vulnerability is the hole.** A mistake in code, setup or design that lets the threat happen.
4. **Risk is how likely it is times how bad it is.** You fix the big risks first. Nobody can fix everything.
5. **A trust boundary is a line where data changes owner.** Data from the browser crosses such a line when it reaches your server. Check it there, every time.

#### The Three Goals: CIA

1. **Confidentiality:** only the right people can read it. A leaked customer list breaks this.
2. **Integrity:** only the right people can change it. A changed bank account number breaks this.
3. **Availability:** it works when people need it. An overloaded server breaks this.

```text
Example 1: Trust boundaries of a small shop

  attacker can change everything here     |   you control this side
  ----------------------------------------|--------------------------------
  browser: HTML, JS, cookies, form fields |   server code  --->  database
  URL, headers, JSON body, file names     |        |
                                          |        +---> payment company
                                          |              (its answers are also
              boundary 1 -----------------+               input: boundary 2)
```

> **Analogy** 🔐
>
> **Picture it — an office building**
>
> Visitors walk in through the front door. The reception checks who they are, a badge opens some doors and not others, and the safe has its own key. Nobody says "you passed reception, so take anything you like". A web app needs the same: a check at the door, a check at each room, and extra care around the safe.

> **Interactive animation:** `ws-trust-boundary`

#### Principles You Will Use in Every Topic

1. **Never trust the client.** JavaScript in the browser is a help for the user. It is not a guard, because the user can change or skip it.
2. **Least privilege.** Give each user, key and program only the rights it needs.
3. **Defence in depth.** Use several layers, so that one mistake is not a disaster.
4. **Secure by default.** If someone forgets a setting, the result must be the safe one.
5. **Fail closed.** When a check breaks, the answer is "no".
6. **Keep it simple.** Every extra feature is extra surface to attack.

#### When to Use It & How to Approach Problems with It

1. **Starting a feature?** Write down its assets, and draw where data enters.
2. **Reading code?** Follow one value from the outside to the place where it is used. Ask at each step: "who could have written this?"
3. **Too many problems?** Sort them by likelihood and damage, and start at the top.

```javascript
// The browser sends the price. Should we use it?
const PRICES = { book: 20, lamp: 45 };

const trusting = (order) => order.quantity * order.price;
const careful = (order) => order.quantity * PRICES[order.item];

const fromBrowser = { item: "lamp", quantity: 2, price: 0.01 };
console.log(trusting(fromBrowser));  // 0.02
console.log(careful(fromBrowser));  // 90
```

```python
# The browser sends the price. Should we use it?
PRICES = {"book": 20, "lamp": 45}

def trusting(order):
    return order["quantity"] * order["price"]

def careful(order):
    return order["quantity"] * PRICES[order["item"]]

from_browser = {"item": "lamp", "quantity": 2, "price": 0.01}
print(trusting(from_browser))  # 0.02
print(careful(from_browser))  # 90
```

- **Strength — Cheap when early.** A question during design costs minutes. The same hole after a leak costs months.
- **Weakness — Never finished.** New code, new libraries and new attacks appear, so security is a habit and not a project.

> **Key idea**
>
> For every value, ask "who controls this?". If the answer is "the user", check it on the server before you use it.

> **Warning**
>
> Hiding is not protecting. A secret URL, a hidden form field or a disabled button stops nobody who can open the developer tools.

> **Interview**
>
> "What is the difference between a threat, a vulnerability and a risk?" The threat is what could happen, the vulnerability is the hole that allows it, and the risk is how much you should worry: likelihood times damage.

### Questions

1. Find the values you cannot trust

```text
A checkout endpoint receives this request. Which fields may the server believe?

  POST /checkout
  Cookie: session=9f2c...           (a random id, looked up on the server)
  { "item": "lamp", "quantity": -3, "price": 45,
    "userId": 7, "isAdmin": false, "coupon": "SUMMER" }
```

#### 1. Validate the Shape Only **catches typos, not lies**

Checking that `price` is a number is useful, but a wrong price is a number too. A type check answers "is it well formed?" and not "is it true?".

```javascript
// Approach: check the types and use the values as they are.
const body = { item: "lamp", quantity: -3, price: 45, userId: 7 };

const wellFormed = typeof body.price === "number" && Number.isInteger(body.quantity);
console.log(wellFormed);  // true
console.log("total:", body.quantity * body.price);  // total: -135
// Trade-off: simple, but a negative order now pays money to the attacker.
```

```python
# Approach: check the types and use the values as they are.
body = {"item": "lamp", "quantity": -3, "price": 45, "userId": 7}

well_formed = isinstance(body["price"], int) and isinstance(body["quantity"], int)
print(well_formed)  # True
print("total:", body["quantity"] * body["price"])  # total: -135
# Trade-off: simple, but a negative order now pays money to the attacker.
```

#### 2. Accept Choices, Look Up Facts **server owns every fact**

Split the fields into two groups. *Choices* belong to the user: which item, how many, which coupon. *Facts* belong to the server: price, user id, admin rights. Take choices from the request, check their range, and look up all facts yourself.

```javascript
// Approach: read choices from the body, facts from the server.
const SESSIONS = { "9f2c": { userId: 7, isAdmin: false } };
const PRICES = { book: 20, lamp: 45 };

function checkout(sessionId, body) {
    const user = SESSIONS[sessionId];
    if (!user) return { status: 401 };
    if (!Object.hasOwn(PRICES, body.item)) return { status: 400, error: "unknown item" };
    if (!Number.isInteger(body.quantity) || body.quantity < 1 || body.quantity > 20) {
        return { status: 400, error: "quantity must be 1 to 20" };
    }
    return { status: 200, userId: user.userId, total: PRICES[body.item] * body.quantity };
}

console.log(checkout("9f2c", { item: "lamp", quantity: -3, price: 45 }));
// { status: 400, error: 'quantity must be 1 to 20' }
console.log(checkout("9f2c", { item: "lamp", quantity: 2, price: 0, userId: 1 }));
// { status: 200, userId: 7, total: 90 }
// Trade-off: one extra lookup per request, and lying about the price is impossible.
```

```python
# Approach: read choices from the body, facts from the server.
SESSIONS = {"9f2c": {"userId": 7, "isAdmin": False}}
PRICES = {"book": 20, "lamp": 45}

def checkout(session_id, body):
    user = SESSIONS.get(session_id)
    if not user:
        return {"status": 401}
    if body["item"] not in PRICES:
        return {"status": 400, "error": "unknown item"}
    q = body["quantity"]
    if type(q) is not int or not 1 <= q <= 20:
        return {"status": 400, "error": "quantity must be 1 to 20"}
    return {"status": 200, "userId": user["userId"], "total": PRICES[body["item"]] * q}

print(checkout("9f2c", {"item": "lamp", "quantity": -3, "price": 45}))
# {'status': 400, 'error': 'quantity must be 1 to 20'}
print(checkout("9f2c", {"item": "lamp", "quantity": 2, "price": 0, "userId": 1}))
# {'status': 200, 'userId': 7, 'total': 90}
# Trade-off: one extra lookup per request, and lying about the price is impossible.
```

> **Interactive animation:** `q-choices-facts`

2. Four problems, one week. What do you fix first?

```text
A) The admin login has no rate limit and one admin uses "summer2024"
B) An error page shows the version of the web server
C) Any logged-in user can open /invoices/<number> of other customers
D) The internal lunch menu has no HTTPS
```

#### 1. Score Likelihood Times Damage **a sorted list in 5 minutes**

Give each problem 1 to 5 points for "how easy" and "how bad", and multiply. The numbers are rough, and that is fine. They make the team talk about the same thing and stop the loudest voice from winning.

```javascript
// Approach: risk = likelihood x damage, highest first.
const findings = [
    { id: "A weak admin login", likely: 4, damage: 5 },
    { id: "B version shown", likely: 5, damage: 1 },
    { id: "C foreign invoices", likely: 5, damage: 5 },
    { id: "D lunch menu", likely: 2, damage: 1 },
];
const ranked = findings
    .map((f) => ({ id: f.id, risk: f.likely * f.damage }))
    .sort((a, b) => b.risk - a.risk);
for (const f of ranked) console.log(f.risk, f.id);
// 25 C foreign invoices
// 20 A weak admin login
// 5 B version shown
// 2 D lunch menu
// Trade-off: rough numbers, but a clear order: C, A, and then the rest.
```

```python
# Approach: risk = likelihood x damage, highest first.
findings = [
    ("A weak admin login", 4, 5),
    ("B version shown", 5, 1),
    ("C foreign invoices", 5, 5),
    ("D lunch menu", 2, 1),
]
ranked = sorted(((l * d, name) for name, l, d in findings), reverse=True)
for risk, name in ranked: print(risk, name)
# 25 C foreign invoices
# 20 A weak admin login
# 5 B version shown
# 2 D lunch menu
# Trade-off: rough numbers, but a clear order: C, A, and then the rest.
```

- **Tip:** a quick fix with a small risk score can still go first if it takes two minutes. Do not let it replace the big one.

<a id="2-http-attacker-view"></a>

## 2. HTTP Through an Attacker's Eyes

### Theory

- **Request** `Plain text, fully editable` <!-- bad -->
- **Memory** `None (stateless)` <!-- ok -->
- **Safe Methods** `GET, HEAD, OPTIONS` <!-- good -->
- **Tools** `curl, dev tools, Burp, ZAP` <!-- ok -->

**HTTP** is the language between browser and server. The browser sends a *request*, and the server sends a *response*. Both are just text with a simple form. For security, one fact matters most: **the sender writes the whole request**, so the sender can write anything.

1. **Every part is input.** Path, query, headers, cookies and body can all be changed.
2. **The browser is only one possible client.** `curl` or a ten-line script can send the same request, without your JavaScript and its checks.
3. **HTTP has no memory.** Each request stands alone. Cookies or tokens tell the server that two requests come from the same person.
4. **Methods carry a promise.** `GET` should only read. Links, images and crawlers send `GET` requests all the time, so a `GET` that deletes something is a trap.
5. **Status codes speak to attackers too.** A `403` for a foreign invoice says "it exists". A `404` says nothing.

```http
POST /transfer HTTP/1.1
Host: bank.example
Cookie: session=9f2c
Content-Type: application/json
X-Forwarded-For: 10.0.0.1

{"to": "ann", "amount": 50}
```

#### What an Attacker Tries on Each Line

```text
Example 1: One request, six ideas

  POST /transfer         try GET, PUT, DELETE; try /transfer/../admin
  Host: bank.example     try another host name: is it used in links or emails?
  Cookie: session=9f2c   try no cookie, an old one, one of another user
  Content-Type: json     try form data: does another parser read it differently?
  X-Forwarded-For: ...   claim to be an internal address
  "amount": 50           try -50, 1e99, "50", [50], null, or leave it out
```

> **Analogy** 🔐
>
> **Picture it — a letter to a company**
>
> A letter can carry any name as the sender, on any paper, with any stamp drawn by hand. The company does not open the safe because the letter *says* "from your boss". It checks something that only the real boss can have.

> **Interactive animation:** `ws-http-tamper`

#### Response Details That Matter

1. **`Content-Type`** tells the browser how to read the answer. User text sent as `text/html` can run as a page.
2. **`Location`** sends the browser elsewhere. If a user controls it, you have an *open redirect*.
3. **`Cache-Control: no-store`** keeps private answers out of shared caches.
4. **`Server` and error details** help an attacker to search for known holes. Remove what nobody needs.

#### When to Use It & How to Approach Problems with It

1. **Testing your own endpoint?** Copy the request from the browser ("Copy as cURL"), change one thing, and send it again.
2. **Is a check visible in the browser?** Then look for the same check on the server.
3. **Behind a proxy?** Trust `X-Forwarded-For` only when your own proxy set it.

```javascript
import http from "node:http";

const server = http.createServer((req, res) => {
    // Everything in req was written by the client.
    res.end(`${req.method} ${req.url} role=${req.headers["x-role"] ?? "none"}`);
});
await new Promise((done) => server.listen(0, done));
const base = `http://localhost:${server.address().port}`;

const reply = await fetch(`${base}/admin?debug=1`, { method: "DELETE", headers: { "X-Role": "admin" } });
console.log(await reply.text());  // DELETE /admin?debug=1 role=admin
server.close();
```

```python
import http.client, http.server, threading

class Handler(http.server.BaseHTTPRequestHandler):
    def do_DELETE(self):
        # Everything in the request was written by the client.
        text = f"{self.command} {self.path} role={self.headers.get('X-Role', 'none')}"
        self.send_response(200)
        self.end_headers()
        self.wfile.write(text.encode())
    def log_message(self, *args):
        pass

server = http.server.HTTPServer(("localhost", 0), Handler)
threading.Thread(target=server.serve_forever, daemon=True).start()
client = http.client.HTTPConnection("localhost", server.server_port)
client.request("DELETE", "/admin?debug=1", headers={"X-Role": "admin"})
print(client.getresponse().read().decode())  # DELETE /admin?debug=1 role=admin
server.shutdown()
```

- **Strength — Easy to inspect.** HTTP is readable, so you can test your own app with simple tools.
- **Weakness — Easy to forge.** The same simplicity lets anyone write any request.

> **Tip**
>
> Learn the Network tab of your browser. Most web bugs become clear when you look at the real request.

> **Warning**
>
> Test only systems that you own or have written permission to test. Sending "just one" attack request to a foreign site can be a crime.

### Questions

1. A header decides who is an admin

```text
An internal tool sits behind a login proxy. The proxy adds "X-User: ann".
The app reads X-User and trusts it.
A colleague calls the app directly on port 3000 with "X-User: root". What now?
```

#### 1. Believe the Header **open to everyone who reaches the port**

The header is correct when the request came through the proxy. But the app cannot see which way the request came. A header is text, and text has no proof of its author.

```javascript
// Approach: read the name from the header.
const app = (headers) => `hello ${headers["x-user"]}`;

console.log(app({ "x-user": "ann" }));  // hello ann
console.log(app({ "x-user": "root" }));  // hello root
// Trade-off: works in the demo, fails as soon as someone skips the proxy.
```

```python
# Approach: read the name from the header.
def app(headers):
    return f"hello {headers['x-user']}"

print(app({"x-user": "ann"}))  # hello ann
print(app({"x-user": "root"}))  # hello root
# Trade-off: works in the demo, fails as soon as someone skips the proxy.
```

#### 2. Let the Proxy Prove It with a Signature **shared key, HMAC-SHA256**

The proxy and the app share a secret key. The proxy signs the name, and the app checks the signature. Without the key, nobody can create a valid one. Also close port 3000 for everyone except the proxy, so you have two layers.

```javascript
// Approach: the proxy signs "user|time" with a key that only it and the app know.
import { createHmac, timingSafeEqual } from "node:crypto";
const KEY = "demo-key-from-a-secret-store";
const sign = (text) => createHmac("sha256", KEY).update(text).digest();

function app(headers, now) {
    const given = Buffer.from(headers["x-signature"] ?? "", "hex");
    const wanted = sign(`${headers["x-user"]}|${headers["x-time"]}`);
    if (given.length !== wanted.length || !timingSafeEqual(given, wanted)) return "401 bad signature";
    if (Math.abs(now - Number(headers["x-time"])) > 60) return "401 too old";
    return `hello ${headers["x-user"]}`;
}

const good = { "x-user": "ann", "x-time": "1000", "x-signature": sign("ann|1000").toString("hex") };
console.log(app(good, 1010));  // hello ann
console.log(app({ ...good, "x-user": "root" }, 1010));  // 401 bad signature
console.log(app(good, 5000));  // 401 too old
// Trade-off: a key to store and rotate, but the header now carries proof.
```

```python
# Approach: the proxy signs "user|time" with a key that only it and the app know.
import hashlib, hmac
KEY = b"demo-key-from-a-secret-store"

def sign(text):
    return hmac.new(KEY, text.encode(), hashlib.sha256).hexdigest()

def app(headers, now):
    wanted = sign(f"{headers['x-user']}|{headers['x-time']}")
    if not hmac.compare_digest(headers.get("x-signature", ""), wanted):
        return "401 bad signature"
    if abs(now - int(headers["x-time"])) > 60:
        return "401 too old"
    return f"hello {headers['x-user']}"

good = {"x-user": "ann", "x-time": "1000", "x-signature": sign("ann|1000")}
print(app(good, 1010))  # hello ann
print(app({**good, "x-user": "root"}, 1010))  # 401 bad signature
print(app(good, 5000))  # 401 too old
# Trade-off: a key to store and rotate, but the header now carries proof.
```

> **Interactive animation:** `q-signed-header`

2. Why is `GET /delete?id=5` dangerous?

```text
An admin page has normal links such as <a href="/delete?id=5">Delete</a>.
One night, a search crawler with an admin cookie "visits" every link.
List what else can send a GET without a click, and repair the route.
```

#### 1. Change State Only with POST, PUT, PATCH or DELETE **1 rule, whole class of bugs gone**

Images, prefetching, link previews in chat, crawlers and the back button all send `GET`. They do it because `GET` promises to be harmless. Keep the promise: a `GET` never changes anything. This is also the base of the defence against cross-site request forgery (CSRF).

```javascript
// Approach: the router refuses to change state on safe methods.
const notes = new Map([[5, "plan"], [6, "todo"]]);

function handle(method, path) {
    const id = Number(path.split("/").pop());
    if (method === "GET") return notes.has(id) ? `200 ${notes.get(id)}` : "404";
    if (method === "DELETE") return notes.delete(id) ? "204" : "404";
    return "405 method not allowed";
}

console.log(handle("GET", "/notes/5"), "| notes:", notes.size);  // 200 plan | notes: 2
console.log(handle("DELETE", "/notes/5"), "| notes:", notes.size);  // 204 | notes: 1
console.log(handle("POST", "/notes/6"), "| notes:", notes.size);  // 405 method not allowed | notes: 1
// Trade-off: a delete button needs a form or fetch instead of a plain link.
```

```python
# Approach: the router refuses to change state on safe methods.
notes = {5: "plan", 6: "todo"}

def handle(method, path):
    note_id = int(path.split("/")[-1])
    if method == "GET":
        return f"200 {notes[note_id]}" if note_id in notes else "404"
    if method == "DELETE":
        return "204" if notes.pop(note_id, None) else "404"
    return "405 method not allowed"

print(handle("GET", "/notes/5"), "| notes:", len(notes))  # 200 plan | notes: 2
print(handle("DELETE", "/notes/5"), "| notes:", len(notes))  # 204 | notes: 1
print(handle("POST", "/notes/6"), "| notes:", len(notes))  # 405 method not allowed | notes: 1
# Trade-off: a delete button needs a form or fetch instead of a plain link.
```

<a id="3-https-tls"></a>

## 3. HTTPS & TLS Essentials

### Theory

- **Hides** `Content, path, cookies` <!-- great -->
- **Proves** `You talk to the right server` <!-- great -->
- **Detects** `Changes on the way` <!-- good -->
- **Does Not Hide** `IP address, usually the host name` <!-- ok -->

**HTTPS** is HTTP inside an encrypted tunnel. The tunnel is called **TLS**. Without it, everyone between the browser and the server can read and change the traffic: the café Wi-Fi, the internet provider, any router on the way.

1. **Encryption:** others on the network see only noise.
2. **Integrity:** if one byte changes on the way, the connection breaks.
3. **Authentication:** a *certificate* proves that the server really owns the domain name.
4. **It protects the road, not the ends.** A site with HTTPS can still have holes, and a phishing site can have a valid certificate too.

#### How the Tunnel Is Built

1. The browser says hello and sends half of a key exchange.
2. The server sends its half, its certificate and a signature made with its private key.
3. The browser checks the certificate: right name, not expired, signed by an authority it knows.
4. Both sides calculate the same secret key. Someone who only listens cannot calculate it.
5. From now on, everything is encrypted with that key. TLS 1.3 needs only one round trip for this.

```text
Example 1: What someone on the network sees

  HTTP                                   HTTPS
  POST /login                            connection to 203.0.113.7
  Host: shop.example                     host name: shop.example (usually)
  user=ann&password=blue-horse-42        size: about 600 bytes
  Set-Cookie: session=9f2c               ...and nothing else
```

> **Analogy** 🔐
>
> **Picture it — a sealed letter with a checked passport**
>
> You put the letter in a steel box that only the receiver can open. Before you hand it over, you look at the receiver's passport, which was issued by an office that you trust. The box protects the way, the passport protects you from giving it to the wrong person. What the receiver does with your letter is another question.

> **Interactive animation:** `ws-tls-handshake`

#### Three Settings for Every Site

1. **Redirect HTTP to HTTPS** for the first visit.
2. **HSTS** tells the browser: "from now on, use only HTTPS for this site". Then a later attacker on the network cannot push the user back to HTTP.
3. **`Secure` cookies** are never sent over plain HTTP.

```http
HTTP/1.1 200 OK
Strict-Transport-Security: max-age=31536000; includeSubDomains
Set-Cookie: __Host-session=9f2c; Path=/; Secure; HttpOnly; SameSite=Lax
```

#### When to Use It & How to Approach Problems with It

1. **Always use it.** Certificates from Let's Encrypt are free, and hosting platforms set them up for you.
2. **Certificate error?** Check the date, the host name and the chain. Never "solve" it by switching the check off.
3. **Renew automatically.** Since March 2026 a public certificate may live at most 200 days, and by 2029 only 47 days. Renewing by hand is no longer realistic.

```javascript
// A tiny HSTS memory, as every browser has one.
const hsts = new Map();

const remember = (host, seconds, now) => hsts.set(host, now + seconds);
const open = (url, now) => {
    const u = new URL(url);
    const known = (hsts.get(u.hostname) ?? 0) > now;
    if (u.protocol === "http:" && known) return `upgraded inside the browser -> https://${u.hostname}`;
    return `sent as ${u.protocol}`;
};

console.log(open("http://shop.example/", 0));  // sent as http:
remember("shop.example", 31536000, 0);
console.log(open("http://shop.example/", 100));  // upgraded inside the browser -> https://shop.example
```

```python
# A tiny HSTS memory, as every browser has one.
from urllib.parse import urlsplit
hsts = {}

def remember(host, seconds, now):
    hsts[host] = now + seconds

def open_url(url, now):
    u = urlsplit(url)
    known = hsts.get(u.hostname, 0) > now
    if u.scheme == "http" and known:
        return f"upgraded inside the browser -> https://{u.hostname}"
    return f"sent as {u.scheme}:"

print(open_url("http://shop.example/", 0))  # sent as http:
remember("shop.example", 31536000, 0)
print(open_url("http://shop.example/", 100))  # upgraded inside the browser -> https://shop.example
```

- **Strength — Protects everyone at once.** One setting covers all pages, passwords and cookies.
- **Weakness — Easy to misunderstand.** The lock means "private connection". It does not mean "honest site".

> **Warning**
>
> Start HSTS with a short `max-age`, for example one day. If one subdomain cannot do HTTPS yet, `includeSubDomains` makes it unreachable, and browsers remember it.

> **Interview**
>
> "Is a site with HTTPS secure?" The transport is. SQL injection, XSS and weak passwords work just as well through an encrypted tunnel.

### Questions

1. A script fails with "certificate has expired". A forum says: turn off verification

```text
Your nightly job calls https://api.partner.example. Since today it fails:
  Error: certificate has expired
The first search result suggests  rejectUnauthorized: false.
What does this change really do, and what do you do instead?
```

#### 1. Switch the Check Off **encrypted, but to anyone**

The job runs again. But the certificate was the only proof of *who* is at the other end. Now an attacker on the network can present any certificate, read your API key and change the answers. You still have encryption, only maybe with the wrong person.

```javascript
// Approach: accept every certificate. A model of the decision a TLS client makes.
const verify = (cert, host, now, opts = {}) => {
    if (opts.insecure) return "accepted";
    if (cert.name !== host) return "rejected: wrong name";
    if (now > cert.expires) return "rejected: expired";
    return "accepted";
};
const attacker = { name: "evil.example", expires: 2030 };

console.log(verify(attacker, "api.partner.example", 2026));  // rejected: wrong name
console.log(verify(attacker, "api.partner.example", 2026, { insecure: true }));  // accepted
// Trade-off: the error is gone, and so is the protection.
```

```python
# Approach: accept every certificate. A model of the decision a TLS client makes.
def verify(cert, host, now, insecure=False):
    if insecure:
        return "accepted"
    if cert["name"] != host:
        return "rejected: wrong name"
    if now > cert["expires"]:
        return "rejected: expired"
    return "accepted"

attacker = {"name": "evil.example", "expires": 2030}
print(verify(attacker, "api.partner.example", 2026))  # rejected: wrong name
print(verify(attacker, "api.partner.example", 2026, insecure=True))  # accepted
# Trade-off: the error is gone, and so is the protection.
```

#### 2. Keep the Check, Fix the Cause **watch expiry dates**

Tell the partner that the certificate has expired. For a private authority, add *its* certificate to your trust list instead of trusting everybody. And watch expiry dates, yours and those you depend on, so that next time you know two weeks before.

```javascript
// Approach: a daily check that warns early.
const DAY = 86_400_000;
const today = Date.parse("2026-12-25");
const certs = [
    { host: "api.partner.example", expires: "2026-12-24" },
    { host: "shop.example", expires: "2027-01-03" },
    { host: "blog.example", expires: "2027-05-01" },
];
for (const c of certs) console.log(c.host, state(Math.round((Date.parse(c.expires) - today) / DAY)));
// api.partner.example EXPIRED 1 day(s) ago
// shop.example renew now, 9 days left
// blog.example ok, 127 days left

function state(days) {
    if (days < 0) return `EXPIRED ${-days} day(s) ago`;
    return days < 14 ? `renew now, ${days} days left` : `ok, ${days} days left`;
}
// Trade-off: one more small job, but no surprise at night.
```

```python
# Approach: a daily check that warns early.
from datetime import date
today = date(2026, 12, 25)

def state(days):
    if days < 0:
        return f"EXPIRED {-days} day(s) ago"
    return f"renew now, {days} days left" if days < 14 else f"ok, {days} days left"

certs = {"api.partner.example": date(2026, 12, 24), "shop.example": date(2027, 1, 3), "blog.example": date(2027, 5, 1)}
for host, expires in certs.items(): print(host, state((expires - today).days))
# api.partner.example EXPIRED 1 day(s) ago
# shop.example renew now, 9 days left
# blog.example ok, 127 days left
# Trade-off: one more small job, but no surprise at night.
```

2. The first visit is still HTTP. Can someone use that?

```text
A user types "shop.example". The browser sends http://shop.example first,
and your server answers "301 -> https". An attacker controls the café Wi-Fi.
```

#### 1. Redirect Only **every visit starts with a gap**

The redirect itself travels without protection. The attacker answers instead of your server, keeps the user on HTTP, and talks to your real site in the background. The user sees a normal page without a lock.

```javascript
// Approach: rely on the redirect. The network attacker answers first.
const visit = (attackerOnNetwork) => (attackerOnNetwork ? "http page from the attacker" : "301 -> https://shop.example");

for (const day of [1, 2, 3]) console.log(`day ${day}:`, visit(day !== 2));
// day 1: http page from the attacker
// day 2: 301 -> https://shop.example
// day 3: http page from the attacker
// Trade-off: fine at home, open in every foreign network.
```

```python
# Approach: rely on the redirect. The network attacker answers first.
def visit(attacker_on_network):
    return "http page from the attacker" if attacker_on_network else "301 -> https://shop.example"

for day in [1, 2, 3]: print(f"day {day}:", visit(day != 2))
# day 1: http page from the attacker
# day 2: 301 -> https://shop.example
# day 3: http page from the attacker
# Trade-off: fine at home, open in every foreign network.
```

#### 2. HSTS, Then the Preload List **gap: every visit → first visit → never**

With HSTS, one safe visit is enough: the browser remembers and never uses HTTP again. For the very first visit, add your domain to the *preload list*, which ships inside the browsers.

```javascript
// Approach: remember HTTPS after the first safe visit, or know it from the start.
function browser(preloaded) {
    let onlyHttps = preloaded;
    return (attackerOnNetwork) => {
        if (onlyHttps) return "https at once";
        if (attackerOnNetwork) return "http page from the attacker";
        onlyHttps = true; // the header arrived over a safe connection
        return "301 -> https, HSTS remembered";
    };
}
const normal = browser(false);
console.log([false, true, true].map(normal));
// [ '301 -> https, HSTS remembered', 'https at once', 'https at once' ]
console.log([true, true].map(browser(true)));  // [ 'https at once', 'https at once' ]
// Trade-off: preload is hard to undo, so add a domain only when every subdomain has HTTPS.
```

```python
# Approach: remember HTTPS after the first safe visit, or know it from the start.
def browser(preloaded):
    state = {"only_https": preloaded}
    def visit(attacker_on_network):
        if state["only_https"]:
            return "https at once"
        if attacker_on_network:
            return "http page from the attacker"
        state["only_https"] = True  # the header arrived over a safe connection
        return "301 -> https, HSTS remembered"
    return visit

print(list(map(browser(False), [False, True, True])))
# ['301 -> https, HSTS remembered', 'https at once', 'https at once']
print(list(map(browser(True), [True, True])))  # ['https at once', 'https at once']
# Trade-off: preload is hard to undo, so add a domain only when every subdomain has HTTPS.
```

> **Interactive animation:** `q-hsts-gap`

<a id="4-same-origin-policy"></a>

## 4. Origins, Sites & the Same-Origin Policy

### Theory

- **Origin** `scheme + host + port` <!-- great -->
- **Site** `scheme + registrable domain` <!-- good -->
- **SOP Blocks** `Reading other origins` <!-- great -->
- **SOP Allows** `Sending and embedding` <!-- bad -->

Your browser has many pages open at once: your bank, your mail and some unknown blog. What stops the blog from reading your mail? The **same-origin policy** (SOP). It is the most important rule in the browser.

1. **An origin is scheme + host + port.** `https://shop.example` and `http://shop.example` are two different origins.
2. **Code of one origin cannot read data of another.** Not its page, not its responses, not its storage.
3. **But it can often *send* requests there.** Links, forms, images and scripts may cross origins. This half-open door is the reason for cross-site request forgery (CSRF), where a foreign page sends a request in your name.
4. **A server can open the reading side** for chosen origins with CORS ([topic 6](#6-cors)).

#### Origin or Site?

A **site** is wider: the scheme plus the registrable domain, for example `https://shop.example`. All subdomains belong to it. Cookies with `SameSite` look at the *site*, while the SOP looks at the *origin*. The registrable domain comes from the *Public Suffix List*, so `ann.github.io` and `bob.github.io` are two sites.

```text
Example 1: Compared with https://shop.example/cart

  URL                              same origin?   same site?
  https://shop.example/pay         yes            yes
  https://shop.example:8443/       no  (port)     yes
  https://api.shop.example/        no  (host)     yes
  http://shop.example/             no  (scheme)   no  (scheme)
  https://shop.example.evil.com/   no             no  (the site is evil.com)
```

> **Analogy** 🔐
>
> **Picture it — flats in one building**
>
> Each flat (origin) has its own locked door. You cannot walk into your neighbour's flat and read their letters. But you can throw a letter into their letterbox, so *sending* works and *reading* does not. The building (site) has one shared front door, and some rules apply to the building as a whole.

> **Interactive animation:** `ws-sop`

#### When to Use It & How to Approach Problems with It

1. **Request blocked in the console?** Compare scheme, host and port first. One of them is different.
2. **Hosting user content?** Put it on another *site*, for example `shop-usercontent.example`. Then a bad upload cannot touch your cookies.
3. **Comparing origins in code?** Use the `URL` class and compare for equality. Never use `startsWith` or `includes`.

```javascript
const originOf = (url) => new URL(url).origin;
const home = originOf("https://shop.example/cart");

for (const url of [
    "https://shop.example:443/pay",
    "https://shop.example:8443/",
    "https://api.shop.example/",
    "https://shop.example.evil.com/",
]) console.log(originOf(url) === home, originOf(url));
// true https://shop.example
// false https://shop.example:8443
// false https://api.shop.example
// false https://shop.example.evil.com
```

```python
from urllib.parse import urlsplit
PORTS = {"https": 443, "http": 80}

def origin_of(url):
    u = urlsplit(url)
    return (u.scheme, u.hostname, u.port or PORTS[u.scheme])

home = origin_of("https://shop.example/cart")
for url in [
    "https://shop.example:443/pay",
    "https://shop.example:8443/",
    "https://api.shop.example/",
    "https://shop.example.evil.com/",
]: print(origin_of(url) == home, origin_of(url))
# True ('https', 'shop.example', 443)
# False ('https', 'shop.example', 8443)
# False ('https', 'api.shop.example', 443)
# False ('https', 'shop.example.evil.com', 443)
```

- **Strength — Always on.** You get this protection without writing code.
- **Weakness — Only half a wall.** It stops reading. It does not stop most sending, and it does nothing against a script that runs *inside* your own origin.

> **Key idea**
>
> The SOP protects origins from each other. If an attacker gets a script into *your* page (XSS), that script has your origin, and the SOP protects nobody.

> **Warning**
>
> The SOP lives in the browser. `curl`, servers and mobile apps do not have it. It never replaces a permission check on your server.

### Questions

1. Is this URL ours? Three checks, two are broken

```text
After login, the app sends the user to ?next=... but only if it is "our" URL.
Compare these checks:
  a) next.startsWith("https://shop.example")
  b) next.includes("shop.example")
  c) parse it, then compare the origin
```

#### 1. Compare Strings **easy to trick**

A URL looks like text, but its parts have rules. The check reads it as text, and the browser reads it with the rules. An attacker looks for a URL where both disagree.

```javascript
// Approach: text comparison. Every line below should say false.
const a = (next) => next.startsWith("https://shop.example");
const b = (next) => next.includes("shop.example");

console.log(a("https://shop.example.evil.com/"), new URL("https://shop.example.evil.com/").host);
// true shop.example.evil.com
console.log(a("https://shop.example@evil.com/"), new URL("https://shop.example@evil.com/").host);
// true evil.com
console.log(b("https://evil.com/?x=shop.example"), new URL("https://evil.com/?x=shop.example").host);
// true evil.com
// Trade-off: short code that sends your users to evil.com.
```

```python
# Approach: text comparison. Every line below should say False.
from urllib.parse import urlsplit

def a(next_url): return next_url.startswith("https://shop.example")
def b(next_url): return "shop.example" in next_url

print(a("https://shop.example.evil.com/"), urlsplit("https://shop.example.evil.com/").hostname)
# True shop.example.evil.com
print(a("https://shop.example@evil.com/"), urlsplit("https://shop.example@evil.com/").hostname)
# True evil.com
print(b("https://evil.com/?x=shop.example"), urlsplit("https://evil.com/?x=shop.example").hostname)
# True evil.com
# Trade-off: short code that sends your users to evil.com.
```

#### 2. Parse First, Compare the Whole Origin **exact match**

Let a real parser do the work, and resolve relative paths against your own origin. Then compare origins for equality, and rebuild the target from the parsed parts, so that nobody reads the raw text again.

```javascript
// Approach: parse, compare the origin, and return only path + query.
const HOME = "https://shop.example";
function safeNext(next) {
    if (!URL.canParse(next, HOME)) return "/";
    const u = new URL(next, HOME);
    return u.origin === HOME ? u.pathname.replace(/^\/+/, "/") + u.search : "/";
}

const tests = ["/orders?page=2", "https://shop.example/pay", "//evil.com", "/\\evil.com",
    "https://shop.example@evil.com/", "javascript:alert(1)"];
for (const t of tests) console.log(t, "->", safeNext(t));
// /orders?page=2 -> /orders?page=2
// https://shop.example/pay -> /pay
// //evil.com -> /
// /\evil.com -> /
// https://shop.example@evil.com/ -> /
// javascript:alert(1) -> /
// Trade-off: a few more lines, and only one parser decides.
```

```python
# Approach: accept only simple local paths. Python and browsers parse odd URLs differently.
import re

def safe_next(next_url):
    # one slash, then no second slash or backslash; no control characters or spaces
    if re.fullmatch(r"/(?![/\\])[\w\-./?=&%]*", next_url):
        return next_url
    return "/"

tests = ["/orders?page=2", "https://shop.example/pay", "//evil.com", "/\\evil.com",
    "https://shop.example@evil.com/", "javascript:alert(1)"]
for t in tests: print(t, "->", safe_next(t))
# /orders?page=2 -> /orders?page=2
# https://shop.example/pay -> /
# //evil.com -> /
# /\evil.com -> /
# https://shop.example@evil.com/ -> /
# javascript:alert(1) -> /
# Trade-off: full URLs to your own site are refused too. That is the safe side to err on.
```

> **Interactive animation:** `q-parse-url`

2. A blog runs `fetch("https://bank.example/balance")`. What happens?

```text
You are logged in at bank.example. Then you open blog.example.
Its script requests your balance, and later posts a form to the bank.
Say for each case: is the request sent? Can the script read the answer?
```

#### 1. Separate Sending from Reading **two questions, not one**

Always ask both questions. The request usually leaves the browser, and the answer is usually hidden from the script. "I saw a CORS error" does *not* mean "the server did nothing".

```javascript
// Approach: a small model of the browser's decision.
function browserDecides({ simple, corsAllows }) {
    if (simple) return { sent: true, readable: corsAllows };
    // Unusual requests ask for permission first (a preflight).
    return { sent: corsAllows, readable: corsAllows };
}

console.log("GET balance ", browserDecides({ simple: true, corsAllows: false }));
// GET balance  { sent: true, readable: false }
console.log("POST a form ", browserDecides({ simple: true, corsAllows: false }));
// POST a form  { sent: true, readable: false }
console.log("PUT with JSON", browserDecides({ simple: false, corsAllows: false }));
// PUT with JSON { sent: false, readable: false }
// Lesson: the form POST reached the bank. Cookies and CSRF checks must stop it, not the SOP.
```

```python
# Approach: a small model of the browser's decision.
def browser_decides(simple, cors_allows):
    if simple:
        return {"sent": True, "readable": cors_allows}
    # Unusual requests ask for permission first (a preflight).
    return {"sent": cors_allows, "readable": cors_allows}

print("GET balance ", browser_decides(simple=True, cors_allows=False))
# GET balance  {'sent': True, 'readable': False}
print("POST a form ", browser_decides(simple=True, cors_allows=False))
# POST a form  {'sent': True, 'readable': False}
print("PUT with JSON", browser_decides(simple=False, cors_allows=False))
# PUT with JSON {'sent': False, 'readable': False}
# Lesson: the form POST reached the bank. Cookies and CSRF checks must stop it, not the SOP.
```

<a id="5-cookies"></a>

## 5. Cookies & Their Security Attributes

### Theory

- **HttpOnly** `JavaScript cannot read it` <!-- great -->
- **Secure** `Only over HTTPS` <!-- great -->
- **SameSite** `Not sent from other sites` <!-- good -->
- **Default Trust** `None, the user can edit it` <!-- bad -->

A **cookie** is a small text that the server asks the browser to keep. The browser sends it back with every matching request. This is how a server recognises you, although HTTP has no memory. A stolen login cookie is as good as a stolen password, so its settings matter.

1. **The server sets it** with `Set-Cookie`, and the browser returns it with `Cookie`.
2. **It is sent automatically.** You do not choose it for each request, and that is comfortable and dangerous at the same time.
3. **The user can read and change it.** Never store a price or `role=admin` in a plain cookie.
4. **The attributes decide** who can read it, when it is sent, and where.

#### The Attributes, One by One

1. **`HttpOnly`:** scripts cannot read it. An XSS bug can then not simply copy the session.
2. **`Secure`:** it travels only over HTTPS.
3. **`SameSite=Strict`:** never sent when the request starts on another site. Even a normal link from an email arrives without it.
4. **`SameSite=Lax`:** sent when the user clicks a link to your site, but not with foreign forms (POST), images or `fetch`. This is the good default for a session.
5. **`SameSite=None; Secure`:** sent everywhere. You need it only for embedded or cross-site use.
6. **`Domain`:** if you leave it out, only the exact host gets the cookie. `Domain=shop.example` also gives it to every subdomain.
7. **`Max-Age`:** how many seconds it lives. Without it, the cookie ends with the browser session.
8. **`__Host-` at the start of the name:** the browser accepts the cookie only with `Secure`, `Path=/` and no `Domain`. So a weak subdomain cannot plant it.

```text
Example 1: The recommended session cookie

  Set-Cookie: __Host-session=9f2c...; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=28800
              |                       |       |       |         |             |
              bound to this host      |       HTTPS   no JS     no foreign    8 hours
                                      whole site                POST
```

> **Analogy** 🔐
>
> **Picture it — a cloakroom ticket**
>
> You get a number for your coat. The number means nothing by itself, the coat hangs behind the counter. Whoever holds the ticket gets the coat, so you do not leave it on the table. A ticket that says "I own the red coat, honestly" would be useless.

> **Interactive animation:** `ws-cookie-flags`

#### When to Use It & How to Approach Problems with It

1. **Session or login token?** Use a cookie with all protections, as above.
2. **Theme or language?** A normal cookie or `localStorage` is fine. Nobody gains anything from it.
3. **Cookie does not arrive?** Look at the `Set-Cookie` line in the Network tab. The browser tells you there why it refused.

```javascript
// A model of the browser: is this cookie sent with this request?
function isSent(cookie, req) {
    if (cookie.secure && !req.https) return false;
    if (req.sameSite || cookie.sameSite === "None") return true;
    if (cookie.sameSite === "Strict") return false;
    return req.topLevel && req.method === "GET"; // Lax
}

const session = { secure: true, sameSite: "Lax" };
const foreign = { https: true, sameSite: false };
console.log("link from an email:", isSent(session, { ...foreign, topLevel: true, method: "GET" }));
// link from an email: true
console.log("foreign form POST: ", isSent(session, { ...foreign, topLevel: true, method: "POST" }));
// foreign form POST:  false
console.log("foreign image:     ", isSent(session, { ...foreign, topLevel: false, method: "GET" }));
// foreign image:      false
```

```python
# A model of the browser: is this cookie sent with this request?
def is_sent(cookie, https, same_site, top_level, method):
    if cookie["secure"] and not https:
        return False
    if same_site or cookie["same_site"] == "None":
        return True
    if cookie["same_site"] == "Strict":
        return False
    return top_level and method == "GET"  # Lax

session = {"secure": True, "same_site": "Lax"}
print("link from an email:", is_sent(session, True, False, True, "GET"))  # link from an email: True
print("foreign form POST: ", is_sent(session, True, False, True, "POST"))  # foreign form POST:  False
print("foreign image:     ", is_sent(session, True, False, False, "GET"))  # foreign image:      False
```

- **Strength — Built-in protection.** `HttpOnly` gives you storage that scripts cannot read. `localStorage` has nothing like it.
- **Weakness — Sent without asking.** Every matching request carries the cookie, also the ones an attacker started. `SameSite` limits this.

> **Warning**
>
> Do not count on the default. Chrome and Edge treat a cookie without `SameSite` as `Lax`, but Safari and Firefox do not. Always write it yourself.

> **Tip**
>
> Make cookie settings once, in one function or in your framework's session config. Then nobody can forget `HttpOnly` in a hurry.

### Questions

1. The cookie says `role=user`. Someone writes `role=admin`

```text
Set-Cookie: user=ann
Set-Cookie: role=user
The server reads both cookies and believes them. Repair it in two ways.
```

#### 1. Sign the Value **stateless, HMAC**

The server adds a signature that only it can create. The user can still *read* the cookie, but a changed one no longer fits its signature. This is how signed sessions of many frameworks work.

```javascript
// Approach: value + "." + HMAC. Changing the value breaks the signature.
import { createHmac, timingSafeEqual } from "node:crypto";
const KEY = "demo-only-key";
const mac = (v) => createHmac("sha256", KEY).update(v).digest("base64url");
const pack = (data) => { const v = Buffer.from(JSON.stringify(data)).toString("base64url"); return `${v}.${mac(v)}`; };

function unpack(cookie) {
    const [v, sig = ""] = cookie.split(".");
    const a = Buffer.from(sig), b = Buffer.from(mac(v));
    return a.length === b.length && timingSafeEqual(a, b) ? JSON.parse(Buffer.from(v, "base64url")) : null;
}

const cookie = pack({ user: "ann", role: "user" });
const forged = Buffer.from('{"user":"ann","role":"admin"}').toString("base64url") + "." + cookie.split(".")[1];
console.log(unpack(cookie));  // { user: 'ann', role: 'user' }
console.log(unpack(forged));  // null
// Trade-off: no database, but an old cookie stays valid until it expires.
```

```python
# Approach: value + "." + HMAC. Changing the value breaks the signature.
import base64, hashlib, hmac, json
KEY = b"demo-only-key"

def b64(data): return base64.urlsafe_b64encode(data).decode()
def mac(v): return b64(hmac.new(KEY, v.encode(), hashlib.sha256).digest())
def pack(data):
    v = b64(json.dumps(data).encode())
    return f"{v}.{mac(v)}"

def unpack(cookie):
    v, _, sig = cookie.partition(".")
    return json.loads(base64.urlsafe_b64decode(v)) if hmac.compare_digest(sig, mac(v)) else None

cookie = pack({"user": "ann", "role": "user"})
forged = b64(b'{"user": "ann", "role": "admin"}') + "." + cookie.split(".")[1]
print(unpack(cookie))  # {'user': 'ann', 'role': 'user'}
print(unpack(forged))  # None
# Trade-off: no database, but an old cookie stays valid until it expires.
```

#### 2. Send Only a Random Id **server memory, can be deleted**

The cookie holds a long random number and nothing else. The facts stay in a table on the server. The user cannot change a role that they never receive, and you can end a session at any time. This is the usual choice.

```javascript
// Approach: the cookie is a ticket number. The coat stays behind the counter.
import { randomBytes } from "node:crypto";
const sessions = new Map();

const login = (user, role) => {
    const id = randomBytes(32).toString("base64url");
    sessions.set(id, { user, role });
    return id;
};
const id = login("ann", "user");
console.log("cookie length:", id.length);  // cookie length: 43
console.log(sessions.get(id));  // { user: 'ann', role: 'user' }
console.log(sessions.get("role=admin") ?? "unknown ticket");  // unknown ticket
sessions.delete(id);
console.log(sessions.get(id) ?? "logged out");  // logged out
// Trade-off: one lookup per request, and full control.
```

```python
# Approach: the cookie is a ticket number. The coat stays behind the counter.
import secrets
sessions = {}

def login(user, role):
    sid = secrets.token_urlsafe(32)
    sessions[sid] = {"user": user, "role": role}
    return sid

sid = login("ann", "user")
print("cookie length:", len(sid))  # cookie length: 43
print(sessions.get(sid))  # {'user': 'ann', 'role': 'user'}
print(sessions.get("role=admin", "unknown ticket"))  # unknown ticket
del sessions[sid]
print(sessions.get(sid, "logged out"))  # logged out
# Trade-off: one lookup per request, and full control.
```

> **Interactive animation:** `q-cookie-role`

2. Review this `Set-Cookie` line

```text
Set-Cookie: session=9f2c; Domain=shop.example; Max-Age=31536000
The shop also runs blog.shop.example, an old WordPress.
Name every problem and write the better line.
```

#### 1. Walk Through a Checklist **6 checks**

Go through the attributes one by one instead of looking for "something strange". Missing things are hard to see, and a list sees them.

```javascript
// Approach: a small linter for session cookies.
function review(line) {
    const [pair, ...rest] = line.split(";").map((s) => s.trim());
    const attrs = Object.fromEntries(rest.map((a) => { const [k, v = true] = a.split("="); return [k.toLowerCase(), v]; }));
    const out = [];
    if (!attrs.secure) out.push("Secure missing: may travel over HTTP");
    if (!attrs.httponly) out.push("HttpOnly missing: scripts can read it");
    if (!attrs.samesite) out.push("SameSite missing: behaviour depends on the browser");
    if (attrs.domain) out.push("Domain set: every subdomain receives it");
    if (Number(attrs["max-age"]) > 86400 * 30) out.push("lives longer than 30 days");
    if (!pair.startsWith("__Host-")) out.push("no __Host- prefix");
    return out;
}
console.log(review("session=9f2c; Domain=shop.example; Max-Age=31536000").join("\n"));
// Secure missing: may travel over HTTP
// HttpOnly missing: scripts can read it
// SameSite missing: behaviour depends on the browser
// Domain set: every subdomain receives it
// lives longer than 30 days
// no __Host- prefix
console.log(review("__Host-session=9f2c; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=28800").length, "findings");
// 0 findings
// Trade-off: a linter finds missing settings, not a wrong design.
```

```python
# Approach: a small linter for session cookies.
def review(line):
    pair, *rest = [s.strip() for s in line.split(";")]
    attrs = {}
    for a in rest:
        k, _, v = a.partition("=")
        attrs[k.lower()] = v or True
    out = []
    if "secure" not in attrs: out.append("Secure missing: may travel over HTTP")
    if "httponly" not in attrs: out.append("HttpOnly missing: scripts can read it")
    if "samesite" not in attrs: out.append("SameSite missing: behaviour depends on the browser")
    if "domain" in attrs: out.append("Domain set: every subdomain receives it")
    if int(attrs.get("max-age", 0)) > 86400 * 30: out.append("lives longer than 30 days")
    if not pair.startswith("__Host-"): out.append("no __Host- prefix")
    return out

print("\n".join(review("session=9f2c; Domain=shop.example; Max-Age=31536000")))
# Secure missing: may travel over HTTP
# HttpOnly missing: scripts can read it
# SameSite missing: behaviour depends on the browser
# Domain set: every subdomain receives it
# lives longer than 30 days
# no __Host- prefix
print(len(review("__Host-session=9f2c; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=28800")), "findings")
# 0 findings
# Trade-off: a linter finds missing settings, not a wrong design.
```

- **Tip:** the `Domain` finding is the worst one here. One hole in the old blog is enough to receive every shop session.

<a id="unit-2"></a>

## Unit 2 — Safe Defaults

The settings every site needs before the first real visitor: who may read your answers, which headers to send, and where secrets live.

---

<a id="6-cors"></a>

## 6. CORS Without Guesswork

### Theory

- **CORS** `Opens the reading side` <!-- good -->
- **Default** `Closed` <!-- great -->
- **Best Setup** `A short exact list` <!-- great -->
- **Not a** `Login or firewall` <!-- bad -->

The same-origin policy stops a page from reading answers of another origin ([topic 4](#4-same-origin-policy)). Sometimes you want an exception: your app at `https://app.example` needs data from `https://api.example`. **CORS** (Cross-Origin Resource Sharing) is how the *server* tells the *browser*: "this origin may read my answer".

1. **The server decides, the browser obeys.** The server sends headers, and the browser hides or shows the answer.
2. **`Access-Control-Allow-Origin`** names the one origin that may read, or `*` for everybody.
3. **`Access-Control-Allow-Credentials: true`** is needed when cookies are sent along. It does not work together with `*`.
4. **`Vary: Origin`** tells caches that the answer depends on who asks.
5. **CORS only loosens.** Without any CORS header, you have the strictest setting.

#### Simple Requests and Preflights

1. **Simple:** `GET`, `HEAD` or a form-like `POST`. The browser sends it at once and checks the headers of the answer.
2. **Everything else:** for example `PUT`, `DELETE`, or JSON. The browser first sends an `OPTIONS` request, the *preflight*, and asks for permission.
3. **`Access-Control-Max-Age`** lets the browser remember the permission, so it does not ask each time.

```text
Example 1: A preflight and its answer

  OPTIONS /orders/5                        HTTP/1.1 204 No Content
  Origin: https://app.example       --->   Access-Control-Allow-Origin: https://app.example
  Access-Control-Request-Method: PUT       Access-Control-Allow-Methods: GET, PUT
  Access-Control-Request-Headers:          Access-Control-Allow-Headers: content-type
    content-type                           Access-Control-Max-Age: 600
                                           Vary: Origin
```

> **Analogy** 🔐
>
> **Picture it — a guest list**
>
> The doorman (the browser) holds the list, but the host (the server) writes it. If a name is not on the list, the doorman says no. Writing "everyone" on the list is quick, and right for a public concert. It is wrong for a private dinner.

> **Interactive animation:** `ws-cors-preflight`

#### When to Use It & How to Approach Problems with It

1. **Can you avoid it?** Serve the app and the API from one origin, for example `/api` behind the same proxy. Then you need no CORS at all.
2. **Public data without login?** `Access-Control-Allow-Origin: *` is correct.
3. **Data for logged-in users?** Keep an exact list of your own origins.
4. **An error in the console?** Read which header is missing, and compare scheme, host and port.

```javascript
const ALLOWED = new Set(["https://app.example", "https://admin.example"]);

function corsHeaders(origin) {
    const headers = { Vary: "Origin" };
    if (ALLOWED.has(origin)) {
        headers["Access-Control-Allow-Origin"] = origin;
        headers["Access-Control-Allow-Credentials"] = "true";
    }
    return headers;
}

console.log(corsHeaders("https://app.example"));
// {
//   Vary: 'Origin',
//   'Access-Control-Allow-Origin': 'https://app.example',
//   'Access-Control-Allow-Credentials': 'true'
// }
console.log(corsHeaders("https://other.example"));  // { Vary: 'Origin' }
```

```python
ALLOWED = {"https://app.example", "https://admin.example"}

def cors_headers(origin):
    headers = {"Vary": "Origin"}
    if origin in ALLOWED:
        headers["Access-Control-Allow-Origin"] = origin
        headers["Access-Control-Allow-Credentials"] = "true"
    return headers

print(cors_headers("https://app.example"))
# {'Vary': 'Origin', 'Access-Control-Allow-Origin': 'https://app.example', 'Access-Control-Allow-Credentials': 'true'}
print(cors_headers("https://other.example"))  # {'Vary': 'Origin'}
```

- **Strength — Precise.** You open one door for one origin, and all others stay closed.
- **Weakness — Often misread.** Many teams treat CORS errors as noise and allow everything to make them disappear.

> **Warning**
>
> Do not copy the `Origin` header of the request into the answer without checking it. That means "everybody, with cookies", which is wider than `*`.

> **Interview**
>
> "Does CORS protect my API?" No. It protects the *users of browsers* from foreign pages. Other clients ignore it, so the API still needs its own checks.

### Questions

1. Which CORS setup fits?

```text
A) A public weather API without login
B) An admin app at https://admin.example that uses cookies at https://api.example
C) An app and its API, both served from https://shop.example
```

#### 1. Ask Three Questions **a decision in 3 steps**

Same origin? Then nothing is needed. Public and without cookies? Then `*`. Otherwise use an exact list. Start at the top, because the first answer is also the safest.

```javascript
// Approach: go from the strictest answer to the widest.
function choose({ sameOrigin, publicData, cookies }) {
    if (sameOrigin) return "no CORS headers";
    if (publicData && !cookies) return "Access-Control-Allow-Origin: *";
    return "exact list + Vary: Origin" + (cookies ? " + Allow-Credentials" : "");
}

console.log("A:", choose({ sameOrigin: false, publicData: true, cookies: false }));
// A: Access-Control-Allow-Origin: *
console.log("B:", choose({ sameOrigin: false, publicData: false, cookies: true }));
// B: exact list + Vary: Origin + Allow-Credentials
console.log("C:", choose({ sameOrigin: true, publicData: false, cookies: true }));  // C: no CORS headers
// Trade-off: an exact list must be kept up to date, and that is the point of it.
```

```python
# Approach: go from the strictest answer to the widest.
def choose(same_origin, public_data, cookies):
    if same_origin:
        return "no CORS headers"
    if public_data and not cookies:
        return "Access-Control-Allow-Origin: *"
    return "exact list + Vary: Origin" + (" + Allow-Credentials" if cookies else "")

print("A:", choose(same_origin=False, public_data=True, cookies=False))  # A: Access-Control-Allow-Origin: *
print("B:", choose(same_origin=False, public_data=False, cookies=True))
# B: exact list + Vary: Origin + Allow-Credentials
print("C:", choose(same_origin=True, public_data=False, cookies=True))  # C: no CORS headers
# Trade-off: an exact list must be kept up to date, and that is the point of it.
```

2. The console says "blocked by CORS policy". Find the cause

```text
Page:    https://app.example
Request: PUT https://api.example/orders/5 with Content-Type: application/json
Answer to OPTIONS:
  Access-Control-Allow-Origin: https://app.example/
  Access-Control-Allow-Methods: GET, POST
```

#### 1. Compare Line by Line **the browser's own checklist**

Do what the browser does: compare the origin letter by letter, then the method, then each unusual header. Here all three are wrong. An origin never ends with a slash, `PUT` is missing, and `content-type` is not allowed.

```javascript
// Approach: repeat the checks of the browser and name every problem.
function explain(req, res) {
    const problems = [];
    const list = (s = "") => s.split(",").map((x) => x.trim().toLowerCase());
    if (res.origin !== req.origin && res.origin !== "*") problems.push(`origin: ${res.origin} is not ${req.origin}`);
    if (!list(res.methods).includes(req.method.toLowerCase())) problems.push(`method: ${req.method} missing`);
    for (const h of req.headers) if (!list(res.headers).includes(h)) problems.push(`header: ${h} missing`);
    return problems.length ? problems : ["allowed"];
}

const req = { origin: "https://app.example", method: "PUT", headers: ["content-type"] };
console.log(explain(req, { origin: "https://app.example/", methods: "GET, POST" }).join("\n"));
// origin: https://app.example/ is not https://app.example
// method: PUT missing
// header: content-type missing
console.log(explain(req, { origin: "https://app.example", methods: "GET, PUT", headers: "Content-Type" }).join("\n"));
// allowed
// Trade-off: slower than "allow all", but you change only what is needed.
```

```python
# Approach: repeat the checks of the browser and name every problem.
def as_list(text):
    return [x.strip().lower() for x in text.split(",")]

def explain(req, origin, methods="", headers=""):
    problems = []
    if origin not in (req["origin"], "*"):
        problems.append(f"origin: {origin} is not {req['origin']}")
    if req["method"].lower() not in as_list(methods):
        problems.append(f"method: {req['method']} missing")
    problems += [f"header: {h} missing" for h in req["headers"] if h not in as_list(headers)]
    return problems or ["allowed"]

req = {"origin": "https://app.example", "method": "PUT", "headers": ["content-type"]}
print("\n".join(explain(req, "https://app.example/", "GET, POST")))
# origin: https://app.example/ is not https://app.example
# method: PUT missing
# header: content-type missing
print("\n".join(explain(req, "https://app.example", "GET, PUT", "Content-Type")))  # allowed
# Trade-off: slower than "allow all", but you change only what is needed.
```

> **Interactive animation:** `q-cors-debug`

<a id="7-security-headers"></a>

## 7. Security Headers & Safe Defaults

### Theory

- **Cost** `A few lines of setup` <!-- great -->
- **Effect** `On every page` <!-- great -->
- **First Four** `HSTS, nosniff, CSP, Referrer-Policy` <!-- good -->
- **Place** `One central spot` <!-- good -->

A **security header** is an instruction from your server to the browser. It switches on a protection or switches off a risky feature. You write it once, and it works for every page.

1. **`Strict-Transport-Security`:** use only HTTPS ([topic 3](#3-https-tls)).
2. **`X-Content-Type-Options: nosniff`:** believe the `Content-Type` and do not guess.
3. **`Content-Security-Policy`:** which scripts, styles and frames are allowed ([topic 10](#10-csp)).
4. **`Referrer-Policy: strict-origin-when-cross-origin`:** do not tell other sites the full address of your page.
5. **`Permissions-Policy`:** switch off the camera, microphone and location if you do not use them.
6. **`frame-ancestors` in the CSP:** who may show your page in a frame. The older header is `X-Frame-Options`.
7. **`Cache-Control: no-store`:** for private pages, so that no cache keeps a copy.

```http
HTTP/1.1 200 OK
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
Content-Security-Policy: default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

#### Safe Defaults Beyond Headers

1. **Debug mode is off** in production, and error pages show no details.
2. **Example accounts, test pages and unused services are gone.**
3. **Directory listings are off,** and `.git` or backup files are not in the public folder.
4. **Updates arrive regularly,** for the system as well as for your libraries.
5. **The setup is code.** Then every server gets the same settings, and a review can see changes.

```text
Example 1: Forgetting should be harmless

  opt-in protection                     safe default
  route A: headers on   ok              all routes: headers on
  route B: headers on   ok              route C: relaxed, with a reason
  route C: forgotten    open            route D: forgotten = still safe
```

> **Analogy** 🔐
>
> **Picture it — a new flat**
>
> A good lock closes when you pull the door shut. You do not have to remember it. A bad lock is only safe when you think of it every single evening.

> **Interactive animation:** `ws-headers`

#### When to Use It & How to Approach Problems with It

1. **New project?** Add the headers in the proxy or in one middleware, on the first day.
2. **Old project?** Start with `nosniff`, `Referrer-Policy` and a short HSTS time. They rarely break anything. Then plan the CSP.
3. **Checking a site?** Look at the answer headers in the Network tab, or run `curl -I`.

```javascript
const DEFAULTS = {
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Content-Security-Policy": "default-src 'self'; frame-ancestors 'none'",
};
// Every answer goes through here, so no route can forget the headers.
const withDefaults = (response) => ({ ...response, headers: { ...DEFAULTS, ...response.headers } });

const page = withDefaults({ status: 200, headers: { "Content-Type": "text/html" } });
console.log(Object.keys(page.headers).join("\n"));
// Strict-Transport-Security
// X-Content-Type-Options
// Referrer-Policy
// Content-Security-Policy
// Content-Type
```

```python
DEFAULTS = {
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Content-Security-Policy": "default-src 'self'; frame-ancestors 'none'",
}

def with_defaults(response):
    """Every answer goes through here, so no route can forget the headers."""
    return {**response, "headers": {**DEFAULTS, **response["headers"]}}

page = with_defaults({"status": 200, "headers": {"Content-Type": "text/html"}})
print("\n".join(page["headers"]))
# Strict-Transport-Security
# X-Content-Type-Options
# Referrer-Policy
# Content-Security-Policy
# Content-Type
```

- **Strength — Large effect for little work.** One place protects all pages, old and new.
- **Weakness — A second layer only.** Headers reduce damage. They do not repair a mistake in your code.

> **Tip**
>
> Do not send `X-XSS-Protection: 1`. The feature was removed from browsers. Use a CSP instead.

> **Key idea**
>
> A safe system is one where forgetting something still leaves you protected.

### Questions

1. Compare a site with the recommended headers

```text
The answer of a small shop contains only:
  Content-Type: text/html
  X-Content-Type-Options: nosniff
  Server: nginx/1.18.0
Write a check that you can run after every release.
```

#### 1. A List of Expectations **runs in the pipeline**

Write down what you expect, compare, and let the build fail when something is missing. A check in the pipeline is better than a yearly test by hand, because settings disappear during ordinary changes.

```javascript
// Approach: expected headers plus headers that say too much.
const REQUIRED = ["strict-transport-security", "x-content-type-options", "content-security-policy", "referrer-policy"];

function audit(headers) {
    const have = Object.fromEntries(Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v]));
    const out = REQUIRED.filter((h) => !(h in have)).map((h) => `missing: ${h}`);
    if (/\d/.test(have.server ?? "")) out.push(`remove the version: ${have.server}`);
    return out;
}

const shop = { "Content-Type": "text/html", "X-Content-Type-Options": "nosniff", Server: "nginx/1.18.0" };
console.log(audit(shop).join("\n"));
// missing: strict-transport-security
// missing: content-security-policy
// missing: referrer-policy
// remove the version: nginx/1.18.0
// Trade-off: it sees that a header exists, not that its value is good.
```

```python
# Approach: expected headers plus headers that say too much.
import re
REQUIRED = ["strict-transport-security", "x-content-type-options", "content-security-policy", "referrer-policy"]

def audit(headers):
    have = {k.lower(): v for k, v in headers.items()}
    out = [f"missing: {h}" for h in REQUIRED if h not in have]
    if re.search(r"\d", have.get("server", "")):
        out.append(f"remove the version: {have['server']}")
    return out

shop = {"Content-Type": "text/html", "X-Content-Type-Options": "nosniff", "Server": "nginx/1.18.0"}
print("\n".join(audit(shop)))
# missing: strict-transport-security
# missing: content-security-policy
# missing: referrer-policy
# remove the version: nginx/1.18.0
# Trade-off: it sees that a header exists, not that its value is good.
```

2. One page must be embedded by a partner

```text
All pages send  frame-ancestors 'none'.
The page /widget must appear in a frame at https://partner.example.
A colleague wants to remove the header everywhere.
```

#### 1. Keep the Default, Name the Exception **1 route, 1 origin, 1 reason**

An exception should be small and visible. Relax one route for one origin, and write the reason next to it. All other pages, and all future pages, keep the strict value.

```javascript
// Approach: a strict default and a short list of named exceptions.
const EXCEPTIONS = {
    "/widget": { frame: "https://partner.example", reason: "partner shows our widget" },
};
const frameRule = (path) => `frame-ancestors ${EXCEPTIONS[path]?.frame ?? "'none'"}`;

for (const path of ["/account", "/widget", "/page-from-next-year"]) console.log(path, "->", frameRule(path));
// /account -> frame-ancestors 'none'
// /widget -> frame-ancestors https://partner.example
// /page-from-next-year -> frame-ancestors 'none'
// Trade-off: a list to maintain, but every open door is written down.
```

```python
# Approach: a strict default and a short list of named exceptions.
EXCEPTIONS = {
    "/widget": {"frame": "https://partner.example", "reason": "partner shows our widget"},
}

def frame_rule(path):
    return "frame-ancestors " + EXCEPTIONS.get(path, {}).get("frame", "'none'")

for path in ["/account", "/widget", "/page-from-next-year"]: print(path, "->", frame_rule(path))
# /account -> frame-ancestors 'none'
# /widget -> frame-ancestors https://partner.example
# /page-from-next-year -> frame-ancestors 'none'
# Trade-off: a list to maintain, but every open door is written down.
```

> **Interactive animation:** `q-header-exception`

<a id="8-secrets"></a>

## 8. Secrets & Configuration

### Theory

- **Never In** `Git, browser code, logs` <!-- bad -->
- **Good Place** `A secret store` <!-- great -->
- **Best Secret** `One that lives for minutes` <!-- great -->
- **After a Leak** `Replace it first` <!-- ok -->

A **secret** is a value that gives power to whoever knows it: API keys, database passwords, signing keys. Configuration such as a port or a colour is not a secret. Keep the two apart, because they need different care.

1. **Not in the code.** Git remembers every version, so deleting the line later does not help.
2. **Not in the browser.** Everything you ship to the browser is public, also in minified files.
3. **Not in logs or error messages.** Many people and tools read them.
4. **One secret per purpose.** Test and production, app A and app B each get their own. Then a leak stays small.
5. **Every secret can be replaced.** If changing it is scary, practise it before you must.

#### From Worst to Best

1. **In the source code:** everybody with the repository has it, for ever.
2. **In an environment variable:** outside the code, which is a good first step. It can still appear in crash reports.
3. **In a secret store** (AWS Secrets Manager, Vault, the store of your hosting platform): encrypted, with access rules and a log of who read it.
4. **No stored secret at all:** the platform proves who the program is and hands out a short-lived credential.

```text
Example 1: Replacing a key without downtime

  time   ->  1. create new    2. both work     3. apps use new   4. remove old
  old key    ========================================|
  new key                 ====================================================>
  apps       old  old  old  old  new  new  new  new  new  new  new  new
```

> **Analogy** 🔐
>
> **Picture it — house keys**
>
> You do not paint your key on the front door, and you do not give every neighbour the same one. If a key is lost, you change the lock. Searching the street for the key comes second.

> **Interactive animation:** `ws-secret-ladder`

#### When to Use It & How to Approach Problems with It

1. **Starting?** Keep a `.env` file for local work, list it in `.gitignore`, and commit a `.env.example` without values.
2. **Going live?** Move the secrets to the store of your platform.
3. **In a team?** Run a secret scanner on every push. People make mistakes, and a scanner does not get tired.
4. **The app starts without a needed secret?** It should stop at once with a clear message.

```javascript
// Read all settings once, at the start, and stop if something is missing.
function loadConfig(env) {
    const missing = ["DATABASE_URL", "MAIL_KEY"].filter((name) => !env[name]);
    if (missing.length) throw new Error(`missing settings: ${missing.join(", ")}`);
    return { port: Number(env.PORT ?? 3000), databaseUrl: env.DATABASE_URL, mailKey: env.MAIL_KEY };
}

console.log(loadConfig({ DATABASE_URL: "postgres://db", MAIL_KEY: "k1" }).port);  // 3000
try {
    loadConfig({ DATABASE_URL: "postgres://db" });
} catch (error) {
    console.log(error.message);
}
// missing settings: MAIL_KEY
```

```python
# Read all settings once, at the start, and stop if something is missing.
def load_config(env):
    missing = [name for name in ("DATABASE_URL", "MAIL_KEY") if not env.get(name)]
    if missing:
        raise RuntimeError(f"missing settings: {', '.join(missing)}")
    return {"port": int(env.get("PORT", 3000)), "database_url": env["DATABASE_URL"], "mail_key": env["MAIL_KEY"]}

print(load_config({"DATABASE_URL": "postgres://db", "MAIL_KEY": "k1"})["port"])  # 3000
try:
    load_config({"DATABASE_URL": "postgres://db"})
except RuntimeError as error:
    print(error)
# missing settings: MAIL_KEY
```

- **Strength — Small damage.** Separate, short-lived secrets turn a leak into a small repair.
- **Weakness — One more system.** A secret store needs access rules and care of its own.

> **Warning**
>
> Variables that start with `VITE_` or `NEXT_PUBLIC_` are copied into the browser code. Never put a secret there.

### Questions

1. A key was pushed to a public repository ten minutes ago

```text
A colleague deleted the line and pushed again. "It is fixed."
Is it? Put the right steps in order.
```

#### 1. Replace First, Clean Later **minutes count**

The key is in the history, and programs search public repositories all the time. So treat it as known. First make the old key worthless, then look at what it was used for, and only then tidy up the history.

```javascript
// Approach: sort the steps by what stops damage first.
const steps = [
    { order: 4, text: "remove it from the Git history, add a scanner" },
    { order: 1, text: "create a new key and give it to the app" },
    { order: 3, text: "read the provider's log: was the old key used?" },
    { order: 2, text: "switch the old key off" },
];
for (const s of steps.sort((a, b) => a.order - b.order)) console.log(s.order, s.text);
// 1 create a new key and give it to the app
// 2 switch the old key off
// 3 read the provider's log: was the old key used?
// 4 remove it from the Git history, add a scanner
// Trade-off: if nothing important depends on the key, do step 2 before step 1.
```

```python
# Approach: sort the steps by what stops damage first.
steps = [
    (4, "remove it from the Git history, add a scanner"),
    (1, "create a new key and give it to the app"),
    (3, "read the provider's log: was the old key used?"),
    (2, "switch the old key off"),
]
for order, text in sorted(steps): print(order, text)
# 1 create a new key and give it to the app
# 2 switch the old key off
# 3 read the provider's log: was the old key used?
# 4 remove it from the Git history, add a scanner
# Trade-off: if nothing important depends on the key, do step 2 before step 1.
```

> **Interactive animation:** `q-leaked-key`

2. Keep secrets out of the logs

```text
A debug line prints whole request objects. The log now contains
  { user: "ann", password: "...", headers: { authorization: "..." } }
```

#### 1. Hide Known Bad Names **misses new fields**

Replace the values of fields such as `password`. It helps at once, but tomorrow somebody adds a field called `pin`, and nobody updates the list.

```javascript
// Approach: a list of names to hide, at every depth.
const HIDE = new Set(["password", "authorization"]);
const redact = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) =>
    [k, HIDE.has(k) ? "[hidden]" : v && typeof v === "object" ? redact(v) : v]));

console.log(JSON.stringify(redact({ user: "ann", password: "x", pin: "1234", headers: { authorization: "y" } })));
// {"user":"ann","password":"[hidden]","pin":"1234","headers":{"authorization":"[hidden]"}}
// Trade-off: quick to add, but "pin" is still there.
```

```python
# Approach: a list of names to hide, at every depth.
import json
HIDE = {"password", "authorization"}

def redact(o):
    return {k: "[hidden]" if k in HIDE else redact(v) if isinstance(v, dict) else v for k, v in o.items()}

print(json.dumps(redact({"user": "ann", "password": "x", "pin": "1234", "headers": {"authorization": "y"}})))
# {"user": "ann", "password": "[hidden]", "pin": "1234", "headers": {"authorization": "[hidden]"}}
# Trade-off: quick to add, but "pin" is still there.
```

#### 2. Log Only Chosen Fields **new fields stay out**

Turn the rule around: name the few fields you want. Everything else, known or new, never reaches the log. This is "secure by default" for logging.

```javascript
// Approach: pick the fields that are useful and harmless.
const forLog = (req) => ({ user: req.user, method: req.method, path: req.path });

console.log(JSON.stringify(forLog({ user: "ann", method: "POST", path: "/pay", password: "x", pin: "1234" })));
// {"user":"ann","method":"POST","path":"/pay"}
// Trade-off: you add a field by hand when you need it. That moment of thought is useful.
```

```python
# Approach: pick the fields that are useful and harmless.
import json

def for_log(req):
    return {name: req[name] for name in ("user", "method", "path")}

print(json.dumps(for_log({"user": "ann", "method": "POST", "path": "/pay", "password": "x", "pin": "1234"})))
# {"user": "ann", "method": "POST", "path": "/pay"}
# Trade-off: you add a field by hand when you need it. That moment of thought is useful.
```

> **Interactive animation:** `q-log-fields`

<a id="9-basic-recap"></a>

## 9. Basic Recap

### Theory

You now know the rules of the ground you build on, and the settings every site needs.

1. **Trust:** every value from outside is a claim. Check it on the server ([topic 1](#1-what-is-web-security)).
2. **HTTP:** the sender writes the whole request, and `GET` never changes anything ([topic 2](#2-http-attacker-view)).
3. **HTTPS:** protects the road, not the ends. Add HSTS ([topic 3](#3-https-tls)).
4. **Origins:** scheme, host and port. The browser blocks reading, not sending ([topic 4](#4-same-origin-policy)).
5. **Cookies:** `__Host-`, `Secure`, `HttpOnly`, `SameSite=Lax` ([topic 5](#5-cookies)).
6. **CORS:** an exact list, or better, one origin for everything ([topic 6](#6-cors)).
7. **Headers:** strict for all pages, relaxed for named exceptions ([topic 7](#7-security-headers)).
8. **Secrets:** outside the code, separate and replaceable ([topic 8](#8-secrets)).

> **Interactive animation:** `ws-basic-recap`

#### You Can Now

- Draw the trust boundary of a feature and say which values to check.
- Read the headers of any site and explain what is missing.
- Set up CORS without guessing.
- React calmly when a key leaks.

> **Key idea**
>
> Three questions carry you through most reviews: who controls this value, what happens if someone forgets this setting, and how big is the damage if this secret leaks?

<a id="advanced"></a>

## Advanced

Policies in depth, planning before you build, safe dependencies and pipelines, and what to do when something goes wrong. After Advanced you can design, review and run a web app with security in mind.

<a id="unit-3"></a>

## Unit 3 — Browser Policies in Depth

The browser can enforce strict rules for your pages. Here you learn the three strongest ones, and how to introduce them without breaking a running site.

---

<a id="10-csp"></a>

## 10. Content Security Policy

### Theory

- **Decides** `What a page may load and run` <!-- great -->
- **Strong Form** `Nonce + strict-dynamic` <!-- great -->
- **Weak Word** `unsafe-inline` <!-- bad -->
- **Start With** `Report-Only` <!-- good -->

A **Content Security Policy** (CSP) is a header with rules for one page: which scripts may run, where images may come from, who may embed it. If a foreign piece of script ever lands in your page, the browser refuses to run it, because it does not follow the rules.

1. **It is a second layer.** The first layer is correct code that escapes output. The CSP helps when that layer has a gap.
2. **A directive is one rule.** `img-src 'self'` means "images only from my own origin".
3. **`default-src`** is the rule for all loading directives that you do not write.
4. **Inline scripts are blocked** as soon as you limit scripts. That is the most useful effect, and also the most work.
5. **A nonce is a random word for one response.** Your server puts it in the header and on its own script tags. Only tags with the right word run.

#### Two Styles of Policy

1. **List of hosts:** `script-src 'self' https://cdn.example`. Easy to read, but large hosts serve files of many people, so the list is often wider than you think.
2. **Strict policy:** `script-src 'nonce-...' 'strict-dynamic'`. It trusts your marked scripts, and the scripts that those load. No host list is needed. This is the recommended style.

```http
Content-Security-Policy:
  script-src 'nonce-R4nd0m' 'strict-dynamic';
  object-src 'none';
  base-uri 'none';
  frame-ancestors 'none';
  report-to csp
Reporting-Endpoints: csp="https://shop.example/csp-reports"
```

#### Nonce or Hash?

1. **Nonce:** for pages that the server builds for each request. A new random value every time, never a fixed one.
2. **Hash:** for static pages. The header contains the SHA-256 of the script, so any changed letter blocks it.

```text
Example 1: Which script runs?   header: script-src 'nonce-abc'

  <script nonce="abc">start()</script>      runs      the word fits
  <script>somethingElse()</script>          blocked   no word
  <script nonce="old">...</script>          blocked   word of an earlier page
  <button onclick="go()">                   blocked   inline handlers have no nonce
```

> **Analogy** 🔐
>
> **Picture it — wristbands at a festival**
>
> Every guest gets a band in today's colour at the gate. Security does not need to know the guests. No band or yesterday's colour means: not on stage. If the colour never changed, everybody would soon have a copy.

> **Interactive animation:** `ws-csp-nonce`

#### When to Use It & How to Approach Problems with It

1. **New project?** Use the strict policy from day one. It costs almost nothing then.
2. **Old project?** Send `Content-Security-Policy-Report-Only` first. The browser reports what it *would* block, and nothing breaks.
3. **Many reports?** Group them by directive. Browser extensions cause noise, so look for reports that many users send.

```javascript
import { randomBytes, createHash } from "node:crypto";

const nonce = randomBytes(16).toString("base64");
console.log("nonce length:", nonce.length);  // nonce length: 24
const header = `script-src 'nonce-${nonce}' 'strict-dynamic'; object-src 'none'; base-uri 'none'`;
console.log(header.replace(nonce, "<random>"));
// script-src 'nonce-<random>' 'strict-dynamic'; object-src 'none'; base-uri 'none'

// For a static page: the hash of the exact script text.
const script = "startApp();";
console.log(`'sha256-${createHash("sha256").update(script).digest("base64")}'`);
// 'sha256-JoDAxeJqOPPjoraIbddQVDVa2yHexvLIQAyeM/x6Xl0='
```

```python
import base64, hashlib, secrets

nonce = base64.b64encode(secrets.token_bytes(16)).decode()
print("nonce length:", len(nonce))  # nonce length: 24
header = f"script-src 'nonce-{nonce}' 'strict-dynamic'; object-src 'none'; base-uri 'none'"
print(header.replace(nonce, "<random>"))
# script-src 'nonce-<random>' 'strict-dynamic'; object-src 'none'; base-uri 'none'

# For a static page: the hash of the exact script text.
script = b"startApp();"
print(f"'sha256-{base64.b64encode(hashlib.sha256(script).digest()).decode()}'")
# 'sha256-JoDAxeJqOPPjoraIbddQVDVa2yHexvLIQAyeM/x6Xl0='
```

- **Strength — Works when other layers fail.** One header protects all pages, including code that you have not reviewed yet.
- **Weakness — Needs clean pages.** Inline handlers and old widgets must be changed before a strict policy fits.

> **Warning**
>
> A nonce that is cached is no longer random. If a CDN stores your HTML, use hashes, or create the nonce at the edge.

> **Interview**
>
> "Why is `'unsafe-inline'` a problem?" It allows every inline script, also those that you did not write. The policy then looks strict and protects very little.

### Questions

1. Read this policy. What is weak?

```text
default-src *; script-src 'self' 'unsafe-inline' https:; img-src 'self'
```

#### 1. Check the Directives That Matter Most **5 checks**

Most of the protection comes from a few directives: `script-src`, `object-src`, `base-uri` and `frame-ancestors`. Look at them first. Remember that `base-uri` and `frame-ancestors` do not fall back to `default-src`, so you must always write them.

```javascript
// Approach: parse the policy and check the important rules.
function reviewCsp(policy) {
    const d = Object.fromEntries(policy.split(";").map((p) => p.trim().split(/\s+/)).map(([k, ...v]) => [k, v]));
    const scripts = d["script-src"] ?? d["default-src"] ?? ["*"];
    const strict = scripts.some((s) => /^'(nonce|sha256)-/.test(s));
    const out = [];
    if (scripts.includes("'unsafe-inline'") && !strict) out.push("script-src allows every inline script");
    if (scripts.some((s) => ["*", "https:"].includes(s))) out.push("script-src allows every host");
    if (!(d["object-src"] ?? d["default-src"] ?? []).includes("'none'")) out.push("object-src is not 'none'");
    for (const k of ["base-uri", "frame-ancestors"]) if (!d[k]) out.push(`${k} is missing`);
    return out.length ? out : ["looks good"];
}

console.log(reviewCsp("default-src *; script-src 'self' 'unsafe-inline' https:; img-src 'self'").join("\n"));
// script-src allows every inline script
// script-src allows every host
// object-src is not 'none'
// base-uri is missing
// frame-ancestors is missing
const strictPolicy = "script-src 'nonce-r1' 'strict-dynamic'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'";
console.log(reviewCsp(strictPolicy)[0]);  // looks good
// Trade-off: a tool finds weak words. Whether the policy fits the site, only testing shows.
```

```python
# Approach: parse the policy and check the important rules.
import re

def review_csp(policy):
    d = {p.split()[0]: p.split()[1:] for p in policy.split(";")}
    scripts = d.get("script-src", d.get("default-src", ["*"]))
    strict = any(re.match(r"'(nonce|sha256)-", s) for s in scripts)
    out = []
    if "'unsafe-inline'" in scripts and not strict: out.append("script-src allows every inline script")
    if {"*", "https:"} & set(scripts): out.append("script-src allows every host")
    if "'none'" not in d.get("object-src", d.get("default-src", [])): out.append("object-src is not 'none'")
    out += [f"{k} is missing" for k in ("base-uri", "frame-ancestors") if k not in d]
    return out or ["looks good"]

print("\n".join(review_csp("default-src *; script-src 'self' 'unsafe-inline' https:; img-src 'self'")))
# script-src allows every inline script
# script-src allows every host
# object-src is not 'none'
# base-uri is missing
# frame-ancestors is missing
print(review_csp("script-src 'nonce-r1' 'strict-dynamic'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'")[0])
# looks good
# Trade-off: a tool finds weak words. Whether the policy fits the site, only testing shows.
```

2. Introduce a CSP on a site with 200 old pages

```text
Nobody knows all scripts of the site. A strict policy tomorrow would break pages.
Plan the way there.
```

#### 1. Measure, Repair, Enforce **no broken page**

Send the policy in report-only mode. Collect the reports, group them, and repair the largest group first. When no real report is left, switch the header from reporting to blocking. Keep the reports on, because they show later mistakes.

```javascript
// Approach: group the reports, largest group first.
const reports = [
    { page: "/", blocked: "inline", directive: "script-src-elem" },
    { page: "/cart", blocked: "inline", directive: "script-src-elem" },
    { page: "/help", blocked: "https://chat.example", directive: "script-src-elem" },
    { page: "/", blocked: "chrome-extension", directive: "script-src-elem" },
    { page: "/pay", blocked: "inline", directive: "script-src-attr" },
];
const groups = new Map();
for (const r of reports.filter((r) => r.blocked !== "chrome-extension")) {
    const key = `${r.directive} ${r.blocked}`;
    groups.set(key, [...(groups.get(key) ?? []), r.page]);
}
const sorted = [...groups].sort((a, b) => b[1].length - a[1].length);
for (const [key, pages] of sorted) console.log(pages.length, key, pages.join(" "));
// 2 script-src-elem inline / /cart
// 1 script-src-elem https://chat.example /help
// 1 script-src-attr inline /pay
// Trade-off: it takes some weeks, but users never see a broken page.
```

```python
# Approach: group the reports, largest group first.
reports = [
    ("/", "inline", "script-src-elem"),
    ("/cart", "inline", "script-src-elem"),
    ("/help", "https://chat.example", "script-src-elem"),
    ("/", "chrome-extension", "script-src-elem"),
    ("/pay", "inline", "script-src-attr"),
]
groups = {}
for page, blocked, directive in reports:
    if blocked != "chrome-extension":
        groups.setdefault(f"{directive} {blocked}", []).append(page)
for key, pages in sorted(groups.items(), key=lambda g: -len(g[1])): print(len(pages), key, " ".join(pages))
# 2 script-src-elem inline / /cart
# 1 script-src-elem https://chat.example /help
# 1 script-src-attr inline /pay
# Trade-off: it takes some weeks, but users never see a broken page.
```

> **Interactive animation:** `q-csp-rollout`

<a id="11-trusted-types"></a>

## 11. Trusted Types & the Sanitizer API

### Theory

- **Trusted Types** `Text cannot become HTML by accident` <!-- great -->
- **setHTML** `Cleans HTML while inserting` <!-- great -->
- **First Choice** `textContent` <!-- great -->
- **Safari** `setHTML not yet (Dec 2026)` <!-- ok -->

A few browser functions turn text into page structure, for example `innerHTML`. If text from outside reaches such a function, it can bring its own code. In a large app it is hard to find all these places by reading. Two browser features help: one *refuses* plain text there, and the other *cleans* it.

1. **`textContent` first.** If you only want to show text, use it. It never creates HTML. Frameworks such as React do this for you.
2. **Trusted Types:** with one CSP line, `innerHTML` accepts only special objects and throws an error for plain strings.
3. **A policy** is your function that creates these objects. Now there are two or three places to review instead of hundreds.
4. **`element.setHTML(text)`** (Sanitizer API) inserts HTML and always removes scripts and event handlers.

```http
Content-Security-Policy: require-trusted-types-for 'script'; trusted-types app-html
```

```text
Example 1: Which tool for which need?

  Need                                      Use
  show a name, a comment, a number          el.textContent = value
  build elements                            document.createElement / your framework
  show formatted text from a user           el.setHTML(value), or DOMPurify as a fallback
  make sure nobody forgets                  require-trusted-types-for 'script'
```

#### Browser Support

1. **Trusted Types** work in Chrome, Edge, Firefox (since 148) and Safari (since 26).
2. **`setHTML`** works in Chrome and Edge (since 146) and Firefox (since 148). Safari does not have it yet, so you need a fallback such as the DOMPurify library.

> **Analogy** 🔐
>
> **Picture it — one kitchen door**
>
> A restaurant with ten doors to the kitchen cannot check who comes in. So nine doors are locked, and one stays open with a person who checks. Trusted Types lock the nine doors, and the policy is the person at the tenth.

> **Interactive animation:** `ws-trusted-types`

#### When to Use It & How to Approach Problems with It

1. **New app with a framework?** Switch Trusted Types on early. Most code never notices.
2. **Rich text from users?** Clean it at the moment of display, because cleaning rules improve over time.
3. **Old app?** Use the report-only header to get a list of all places that still pass plain strings.

```javascript
// Browser code: one policy, one place to review.
const policy = trustedTypes.createPolicy("app-html", {
    createHTML: (text) => DOMPurify.sanitize(text),
});

function showComment(element, text) {
    if ("setHTML" in element) element.setHTML(text);   // built-in and safe
    else element.innerHTML = policy.createHTML(text);  // fallback through the policy
}
```

- **Strength — Finds forgotten places.** The browser throws an error during your tests, not after a leak.
- **Weakness — Old libraries can break.** Some of them write plain strings to `innerHTML`. Update them first.

> **Warning**
>
> Never write your own HTML cleaner with a regular expression. Browsers repair broken HTML in surprising ways, and only a real parser sees the same page as the browser.

> **Key idea**
>
> Do not try to be careful in a hundred places. Close them all, and be careful in one.

### Questions

1. Show user text safely on the server side

```text
A server builds pages from templates. A user is called  Tom & "Jerry" <3
The name must look exactly like this on the page.
```

#### 1. Escape at the Moment of Output **5 characters**

Five characters have a meaning in HTML: `&`, `<`, `>`, `"` and `'`. Replace them when you write the text *into the page*, not when you store it. The database keeps the real name, and each output format can use its own rule.

```javascript
// Approach: keep the original, escape while printing.
const MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (c) => MAP[c]);

// A template tag that escapes every value, so nobody can forget it.
const html = (parts, ...values) => parts.reduce((out, p, i) => out + escapeHtml(values[i - 1]) + p);

const name = 'Tom & "Jerry" <3';
console.log(html`<p>Hello ${name}</p>`);  // <p>Hello Tom &amp; &quot;Jerry&quot; &lt;3</p>
// Trade-off: correct for HTML text and quoted attributes. Other places (URLs, scripts) need other rules.
```

```python
# Approach: keep the original, escape while printing.
from html import escape

# A small template function that escapes every value, so nobody can forget it.
def render(template, **values):
    return template.format(**{k: escape(str(v)) for k, v in values.items()})

name = 'Tom & "Jerry" <3'
print(render("<p>Hello {name}</p>", name=name))  # <p>Hello Tom &amp; &quot;Jerry&quot; &lt;3</p>
# Trade-off: correct for HTML text and quoted attributes. Other places (URLs, scripts) need other rules.
```

- **Tip:** real projects use a template engine that escapes automatically, such as Jinja2 with autoescape, or JSX. Look for the places where somebody switched it off.

> **Interactive animation:** `q-escape-when`

2. How many places must a review read?

```text
An app has 120 places that insert HTML. Compare two plans:
  1) review all 120 by hand
  2) allow only values made by one policy
```

#### 1. Make the Wrong Way Impossible **120 places → 1**

Create a type that only the policy can produce, and let the output function accept nothing else. The same idea works on the server, without a browser. A mistake becomes an error on the first test run.

```javascript
// Approach: only SafeHtml may be written, and only one function creates it.
class SafeHtml {
    #text;
    constructor(text) { this.#text = text.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
    toString() { return this.#text; }
}
function write(value) {
    if (!(value instanceof SafeHtml)) throw new TypeError("plain text refused");
    return `written: ${value}`;
}

console.log(write(new SafeHtml("1 < 2")));  // written: 1 &lt; 2
try { write("1 < 2"); } catch (error) { console.log(error.message); }  // plain text refused
// Trade-off: some old calls must change, but the review shrinks to one class.
```

```python
# Approach: only SafeHtml may be written, and only one class creates it.
from html import escape

class SafeHtml:
    def __init__(self, text):
        self._text = escape(text)
    def __str__(self):
        return self._text

def write(value):
    if not isinstance(value, SafeHtml):
        raise TypeError("plain text refused")
    return f"written: {value}"

print(write(SafeHtml("1 < 2")))  # written: 1 &lt; 2
try:
    write("1 < 2")
except TypeError as error:
    print(error)
# plain text refused
# Trade-off: some old calls must change, but the review shrinks to one class.
```

<a id="12-isolation"></a>

## 12. Isolation: Fetch Metadata, COOP, COEP & CORP

### Theory

- **Sec-Fetch-Site** `Who started this request?` <!-- great -->
- **COOP** `Separates windows` <!-- good -->
- **CORP** `Who may embed this file?` <!-- good -->
- **COEP** `Only files that agreed` <!-- ok -->

Browsers let sites touch each other in small ways: a page can load your images, open your page in a window, or send a form. Usually this is harmless, and most apps do not need it. The headers in this topic let you say "no contact, please".

1. **`Sec-Fetch-Site`** comes *from* the browser and tells the server where a request started: `same-origin`, `same-site`, `cross-site` or `none` (typed by the user). Scripts cannot change it.
2. **`Cross-Origin-Opener-Policy: same-origin`** (COOP) cuts the connection between your window and foreign windows.
3. **`Cross-Origin-Resource-Policy: same-origin`** (CORP) says: other sites may not load this file.
4. **`Cross-Origin-Embedder-Policy: require-corp`** (COEP) says: my page loads only foreign files that agreed to it.
5. **COOP and COEP together** make a page *cross-origin isolated*. Some features, such as `SharedArrayBuffer`, need that.

```text
Example 1: What the browser sends when ...

  your own page calls your API          Sec-Fetch-Site: same-origin
  blog.shop.example calls the shop      Sec-Fetch-Site: same-site
  another website calls it              Sec-Fetch-Site: cross-site
  the user types the address            Sec-Fetch-Site: none
```

> **Analogy** 🔐
>
> **Picture it — a doorbell with a camera**
>
> An ordinary bell only says "somebody is here". A camera shows where the person comes from, before you open. For a post box you let everybody come close, for the bedroom window you do not.

> **Interactive animation:** `ws-fetch-metadata`

#### When to Use It & How to Approach Problems with It

1. **An API only for your own pages?** Refuse `cross-site` requests that change something.
2. **An old browser without the header?** Compare the `Origin` header with your own origin instead. OWASP calls this fallback mandatory.
3. **COOP** is easy to add and rarely breaks anything, except login windows of other providers. For those there is `same-origin-allow-popups`.
4. **COEP** is work, because every foreign image must agree. Add it only when you need isolation.

```javascript
const OWN = "https://shop.example";
const SAFE = new Set(["GET", "HEAD", "OPTIONS"]);

function allowed({ method, headers }) {
    if (SAFE.has(method)) return true;
    const site = headers["sec-fetch-site"];
    if (site) return site === "same-origin" || site === "none";
    return headers.origin === OWN; // fallback for old browsers; missing = refused
}

console.log(allowed({ method: "POST", headers: { "sec-fetch-site": "same-origin" } }));  // true
console.log(allowed({ method: "POST", headers: { "sec-fetch-site": "cross-site" } }));  // false
console.log(allowed({ method: "POST", headers: { origin: "https://shop.example" } }));  // true
console.log(allowed({ method: "POST", headers: {} }));  // false
```

```python
OWN = "https://shop.example"
SAFE = {"GET", "HEAD", "OPTIONS"}

def allowed(method, headers):
    if method in SAFE:
        return True
    site = headers.get("sec-fetch-site")
    if site:
        return site in ("same-origin", "none")
    return headers.get("origin") == OWN  # fallback for old browsers; missing = refused

print(allowed("POST", {"sec-fetch-site": "same-origin"}))  # True
print(allowed("POST", {"sec-fetch-site": "cross-site"}))  # False
print(allowed("POST", {"origin": "https://shop.example"}))  # True
print(allowed("POST", {}))  # False
```

- **Strength — One rule for all routes.** A few lines in one middleware cover every form and every API call.
- **Weakness — Needs thought for real partners.** Payment callbacks and embedded widgets come from outside and need named exceptions.

> **Warning**
>
> Webhooks and mobile apps do not send these headers. Give them their own routes with their own proof, such as a signature ([topic 2](#2-http-attacker-view)).

> **Interview**
>
> "Fetch Metadata or CSRF tokens?" OWASP asks you to use the protection of your framework first. For apps that support only modern browsers, Fetch Metadata with the `Origin` fallback is accepted. Tokens still work everywhere.

### Questions

1. Which header solves which wish?

```text
A) "Other sites should not show our product photos in their pages"
B) "A window that we open must not be able to reach back into our page"
C) "Our API should ignore writes that start on other websites"
```

#### 1. Ask Who Touches Whom **direction decides**

Say for each wish who starts the contact. Someone loads *my file*: CORP. Another *window* touches mine: COOP. Someone sends *me a request*: look at `Sec-Fetch-Site`. My page loads *foreign files*: COEP or CSP.

```javascript
// Approach: from the kind of contact to the header.
const RULES = {
    "loads my file": "Cross-Origin-Resource-Policy: same-origin",
    "window touches window": "Cross-Origin-Opener-Policy: same-origin",
    "sends me a request": "check Sec-Fetch-Site on the server",
};
const wishes = { A: "loads my file", B: "window touches window", C: "sends me a request" };
for (const [id, contact] of Object.entries(wishes)) console.log(`${id}: ${contact} -> ${RULES[contact]}`);
// A: loads my file -> Cross-Origin-Resource-Policy: same-origin
// B: window touches window -> Cross-Origin-Opener-Policy: same-origin
// C: sends me a request -> check Sec-Fetch-Site on the server
// Trade-off: CORP also stops wanted embedding, for example by your own app on another domain.
```

```python
# Approach: from the kind of contact to the header.
RULES = {
    "loads my file": "Cross-Origin-Resource-Policy: same-origin",
    "window touches window": "Cross-Origin-Opener-Policy: same-origin",
    "sends me a request": "check Sec-Fetch-Site on the server",
}
wishes = {"A": "loads my file", "B": "window touches window", "C": "sends me a request"}
for wish_id, contact in wishes.items(): print(f"{wish_id}: {contact} -> {RULES[contact]}")
# A: loads my file -> Cross-Origin-Resource-Policy: same-origin
# B: window touches window -> Cross-Origin-Opener-Policy: same-origin
# C: sends me a request -> check Sec-Fetch-Site on the server
# Trade-off: CORP also stops wanted embedding, for example by your own app on another domain.
```

2. Add the rule to a running site without surprises

```text
You want to refuse cross-site writes. Nobody knows whether a partner depends on them.
```

#### 1. Watch First, Then Refuse **the same plan as for a CSP**

First let the rule only write a log line. After two weeks, read which routes are touched from outside. Give real partners a named exception, and then switch to refusing.

```javascript
// Approach: one switch between "watch" and "refuse", plus named exceptions.
const EXCEPTIONS = new Set(["/payment/callback"]);
function gate(req, mode, log) {
    if (req.site !== "cross-site" || EXCEPTIONS.has(req.path)) return 200;
    log.push(`${mode}: ${req.path}`);
    return mode === "refuse" ? 403 : 200;
}

const traffic = [{ path: "/orders", site: "same-origin" }, { path: "/payment/callback", site: "cross-site" },
    { path: "/orders", site: "cross-site" }];
for (const mode of ["watch", "refuse"]) {
    const log = [];
    console.log(mode, traffic.map((r) => gate(r, mode, log)), log);
}
// watch [ 200, 200, 200 ] [ 'watch: /orders' ]
// refuse [ 200, 200, 403 ] [ 'refuse: /orders' ]
// Trade-off: two weeks of patience, and no angry partner.
```

```python
# Approach: one switch between "watch" and "refuse", plus named exceptions.
EXCEPTIONS = {"/payment/callback"}

def gate(path, site, mode, log):
    if site != "cross-site" or path in EXCEPTIONS:
        return 200
    log.append(f"{mode}: {path}")
    return 403 if mode == "refuse" else 200

traffic = [("/orders", "same-origin"), ("/payment/callback", "cross-site"), ("/orders", "cross-site")]
for mode in ["watch", "refuse"]:
    log = []
    print(mode, [gate(path, site, mode, log) for path, site in traffic], log)
# watch [200, 200, 200] ['watch: /orders']
# refuse [200, 200, 403] ['refuse: /orders']
# Trade-off: two weeks of patience, and no angry partner.
```

> **Interactive animation:** `q-watch-refuse`

<a id="unit-4"></a>

## Unit 4 — Plan & Supply

Most holes are cheaper to prevent than to find. This unit looks at the plan before the code, at the code of other people, and at the machine that builds and ships everything.

---

<a id="13-threat-modelling"></a>

## 13. Threat Modelling & Secure Design

### Theory

- **Time** `One hour per feature` <!-- great -->
- **Needs** `A drawing and three people` <!-- good -->
- **Output** `A short list with owners` <!-- great -->
- **Best Moment** `Before the code` <!-- good -->

**Threat modelling** is a structured talk about one question: "what can go wrong here?". You need a simple drawing, a few people and one hour. It finds design mistakes that no scanner can see, because a scanner does not know what your feature is *for*.

1. **What are we building?** Draw the parts and the arrows between them.
2. **What can go wrong?** Go through the drawing with a list of questions, for example STRIDE.
3. **What do we do about it?** Remove, reduce, hand over or accept each risk.
4. **Did we do a good job?** Check later whether the actions really happened.

#### STRIDE: Six Questions for Each Arrow

1. **Spoofing:** can someone pretend to be another? Answer: prove identity.
2. **Tampering:** can someone change data? Answer: signatures, checks, access rules.
3. **Repudiation:** can someone deny an action? Answer: a trustworthy log.
4. **Information disclosure:** can someone read too much? Answer: encryption, less data.
5. **Denial of service:** can someone block it for others? Answer: limits, time-outs.
6. **Elevation of privilege:** can someone get more rights? Answer: checks on the server, least privilege.

```text
Example 1: A drawing for "upload a profile photo"

  [Browser] --photo--> [API] --file--> [Storage] --link--> [Other users]
              |                  |
        trust boundary     questions: size? type? whose photo?
                           who may read it? what if 10,000 arrive?
```

> **Analogy** 🔐
>
> **Picture it — planning a children's party**
>
> You walk through the garden in your mind before the guests arrive. The pond? Put a fence around it. The dog? It stays with a neighbour. You do not calculate anything. You look at each place and ask what could happen there.

> **Interactive animation:** `ws-stride`

#### When to Use It & How to Approach Problems with It

1. **New feature with personal data, money or files?** Always spend the hour.
2. **Small change?** Ask only: "does this add a new arrow across a trust boundary?". If not, go on.
3. **Too many ideas?** Rate them as in [topic 1](#1-what-is-web-security) and keep the top five.
4. **Say yes to "accept".** An accepted risk with a name and a reason is fine. An unknown risk is not.

```javascript
// Which arrows cross a trust boundary? Those are the ones to discuss first.
const zone = { browser: "outside", api: "inside", storage: "inside", mailer: "partner" };
const arrows = [["browser", "api", "photo"], ["api", "storage", "file"], ["api", "mailer", "address"]];

const crossing = arrows.filter(([from, to]) => zone[from] !== zone[to]);
for (const [from, to, data] of crossing) console.log(`${from} -> ${to}: ${data}`);
// browser -> api: photo
// api -> mailer: address
```

```python
# Which arrows cross a trust boundary? Those are the ones to discuss first.
zone = {"browser": "outside", "api": "inside", "storage": "inside", "mailer": "partner"}
arrows = [("browser", "api", "photo"), ("api", "storage", "file"), ("api", "mailer", "address")]

crossing = [a for a in arrows if zone[a[0]] != zone[a[1]]]
for source, target, data in crossing: print(f"{source} -> {target}: {data}")
# browser -> api: photo
# api -> mailer: address
```

- **Strength — Finds missing features.** "There is no limit" is not a bug in any line. Only a design talk finds it.
- **Weakness — Easy to overdo.** A model with 80 pages is read by nobody. Keep it to one drawing and one list.

> **Tip**
>
> Invite someone from support or sales. They know how people really misuse the product.

### Questions

1. Model a "share this document by link" feature

```text
A user clicks "Share". The app creates a link. Whoever has the link can read the document.
Find threats and give each one an answer.
```

#### 1. Walk the Life of the Link **create, send, use, end**

For a small feature, follow one thing through its whole life. Can the link be guessed? Does it end? Can the owner take it back? Does anyone notice its use? The answers become requirements.

```javascript
// Approach: each threat becomes a rule in the design.
import { randomBytes } from "node:crypto";
const links = new Map();

function share(doc, days, now) {
    const token = randomBytes(24).toString("base64url"); // cannot be guessed
    links.set(token, { doc, ends: now + days, active: true, opened: 0 });
    return token;
}
function open(token, now) {
    const link = links.get(token);
    if (!link || !link.active || now > link.ends) return "404"; // the same answer for every reason
    link.opened++; // the owner can see the use
    return link.doc;
}

const token = share("plan.pdf", 7, 0);
console.log(token.length, open(token, 1), open(token, 8), open("abc", 1));  // 32 plan.pdf 404 404
links.get(token).active = false;
console.log(open(token, 2), "opened:", links.get(token).opened);  // 404 opened: 1
// Trade-off: whoever gets the link can read. For very private files, ask for a login too.
```

```python
# Approach: each threat becomes a rule in the design.
import secrets
links = {}

def share(doc, days, now):
    token = secrets.token_urlsafe(24)  # cannot be guessed
    links[token] = {"doc": doc, "ends": now + days, "active": True, "opened": 0}
    return token

def open_link(token, now):
    link = links.get(token)
    if not link or not link["active"] or now > link["ends"]:
        return "404"  # the same answer for every reason
    link["opened"] += 1  # the owner can see the use
    return link["doc"]

token = share("plan.pdf", 7, 0)
print(len(token), open_link(token, 1), open_link(token, 8), open_link("abc", 1))  # 32 plan.pdf 404 404
links[token]["active"] = False
print(open_link(token, 2), "opened:", links[token]["opened"])  # 404 opened: 1
# Trade-off: whoever gets the link can read. For very private files, ask for a login too.
```

> **Interactive animation:** `q-share-link`

2. The list has 12 threats and the team has 3 days

```text
Every threat is "important". Decide what happens with each one.
```

#### 1. Four Answers: Remove, Reduce, Hand Over, Accept **no threat without an answer**

Ask in this order. Can we drop the part that causes it? Can a small change make it unlikely? Can someone else carry it, such as a payment company? If not, accept it openly, with a name and a date for the next look.

```javascript
// Approach: give every threat an answer, an owner and a date.
const threats = [
    { name: "stolen card numbers", needed: false },
    { name: "huge uploads", needed: true, cheapFix: "limit of 5 MB" },
    { name: "network overload", needed: true, partner: "CDN" },
    { name: "someone photographs the screen", needed: true },
];
const answer = (t) => !t.needed ? "remove the feature or data" : t.cheapFix ? `reduce: ${t.cheapFix}`
    : t.partner ? `hand over: ${t.partner}` : "accept: owner Ann, look again in June";
for (const t of threats) console.log(`${t.name} -> ${answer(t)}`);
// stolen card numbers -> remove the feature or data
// huge uploads -> reduce: limit of 5 MB
// network overload -> hand over: CDN
// someone photographs the screen -> accept: owner Ann, look again in June
// Trade-off: accepting feels wrong, but silence is worse, because nobody decides.
```

```python
# Approach: give every threat an answer, an owner and a date.
threats = [
    {"name": "stolen card numbers", "needed": False},
    {"name": "huge uploads", "needed": True, "cheap_fix": "limit of 5 MB"},
    {"name": "network overload", "needed": True, "partner": "CDN"},
    {"name": "someone photographs the screen", "needed": True},
]

def answer(t):
    if not t["needed"]: return "remove the feature or data"
    if "cheap_fix" in t: return f"reduce: {t['cheap_fix']}"
    if "partner" in t: return f"hand over: {t['partner']}"
    return "accept: owner Ann, look again in June"

for t in threats: print(f"{t['name']} -> {answer(t)}")
# stolen card numbers -> remove the feature or data
# huge uploads -> reduce: limit of 5 MB
# network overload -> hand over: CDN
# someone photographs the screen -> accept: owner Ann, look again in June
# Trade-off: accepting feels wrong, but silence is worse, because nobody decides.
```

- **Tip:** data that you do not store cannot leak. "Remove" is the most underrated answer.

<a id="14-supply-chain"></a>

## 14. Dependencies & the Software Supply Chain

### Theory

- **OWASP 2025** `Rank 3` <!-- bad -->
- **Lockfile** `Exact versions + hashes` <!-- great -->
- **npm 12** `Install scripts off by default` <!-- good -->
- **Waiting Time** `min-release-age` <!-- good -->

A small web app uses hundreds of packages written by strangers. Their code runs with *your* rights. The **software supply chain** is everything between those people and your running app: packages, registries, build machines and update tools. In 2025 and 2026, several large attacks went through npm packages, so this is no theory.

1. **Fewer packages, less risk.** Before you add one, ask whether twenty lines of your own would do.
2. **A lockfile fixes exact versions.** It also stores a hash of each package, so a swapped file is noticed.
3. **Install scripts run code during installation.** Since version 12, npm blocks them unless you allow a package by name.
4. **New versions need a little time.** Bad versions are often found within hours or days. If you wait a few days, others find them first.
5. **Known holes need fast updates.** `npm audit` and `pip-audit` compare your versions with public lists.

```bash
# .npmrc: install only versions that are at least 3 days old
echo "min-release-age=3" >> .npmrc

npm ci                       # install exactly what the lockfile says
npm audit                    # compare with known holes
npm install-scripts ls       # which packages want to run install scripts?
```

#### What a Lockfile Checks

```text
Example 1: The hash catches a swapped package

  package-lock.json          registry sends         npm ci
  left-pad 1.3.0             file A  sha512-Xk..    hash fits      -> installed
  integrity: sha512-Xk..     file B  sha512-9q..    hash differs   -> stops with an error
```

> **Analogy** 🔐
>
> **Picture it — a restaurant and its suppliers**
>
> The cook does not grow the tomatoes, but the guest blames the cook. So a good kitchen has few suppliers, writes down each delivery, checks the seal on every box, and can say within minutes which dishes contain a recalled product.

> **Interactive animation:** `ws-lockfile`

#### When to Use It & How to Approach Problems with It

1. **Choosing a package?** Look at its age, its number of maintainers, the last release and its own dependencies. Check the spelling of the name.
2. **In the pipeline?** Always `npm ci`, never `npm install`. For Python, use `pip install --require-hashes` or a tool with a lockfile, such as uv.
3. **A warning appears?** Ask: do we use this part, and can someone from outside reach it? Then decide how fast to update.
4. **Keep an SBOM.** A *software bill of materials* is the list of everything inside your app. With it, you answer "are we affected?" in minutes.

```javascript
// The integrity check of a lockfile, in a few lines.
import { createHash } from "node:crypto";
const integrity = (bytes) => "sha512-" + createHash("sha512").update(bytes).digest("base64");

const lock = { "tiny-lib@1.0.0": integrity("export const add = (a, b) => a + b;") };
const install = (id, bytes) => (integrity(bytes) === lock[id] ? "installed" : "STOP: hash differs");

console.log(install("tiny-lib@1.0.0", "export const add = (a, b) => a + b;"));  // installed
console.log(install("tiny-lib@1.0.0", "export const add = (a, b) => a + b; // changed"));
// STOP: hash differs
```

```python
# The integrity check of a lockfile, in a few lines.
import base64, hashlib

def integrity(data):
    return "sha512-" + base64.b64encode(hashlib.sha512(data).digest()).decode()

lock = {"tiny-lib==1.0.0": integrity(b"def add(a, b): return a + b")}

def install(name, data):
    return "installed" if integrity(data) == lock[name] else "STOP: hash differs"

print(install("tiny-lib==1.0.0", b"def add(a, b): return a + b"))  # installed
print(install("tiny-lib==1.0.0", b"def add(a, b): return a + b  # changed"))  # STOP: hash differs
```

- **Strength — Mostly settings.** A lockfile, a waiting time and an audit in the pipeline cost one afternoon.
- **Weakness — Trust remains.** A hash says that a file is unchanged. It does not say that the file is good.

> **Warning**
>
> A waiting time also delays urgent repairs. npm warns when it blocks a fix, and `min-release-age-exclude` lets you take that one package early.

### Questions

1. A new version came out one hour ago. Take it or wait?

```text
Three updates are waiting:
  A) a design library: new colours, published 1 hour ago
  B) a web server library: repairs a hole that is used by attackers, 1 hour ago
  C) a date library: small fixes, published 10 days ago
```

#### 1. Waiting Is the Default, Repairs Are the Exception **2 risks to compare**

Two dangers stand against each other: a new version may be bad, and an old version may have a known hole. Without a known hole, waiting is free. With one, read the notes and update today.

```javascript
// Approach: compare the danger of the new version with the danger of the old one.
function decide({ ageDays, fixesKnownHole, reachable }) {
    if (fixesKnownHole && reachable) return "read the change, test, update today";
    return ageDays >= 3 ? "update with the normal batch" : "wait";
}

console.log("A:", decide({ ageDays: 0, fixesKnownHole: false }));  // A: wait
console.log("B:", decide({ ageDays: 0, fixesKnownHole: true, reachable: true }));
// B: read the change, test, update today
console.log("C:", decide({ ageDays: 10, fixesKnownHole: false }));  // C: update with the normal batch
// Trade-off: three days is a compromise. Longer is safer against bad versions, and slower for small bugs.
```

```python
# Approach: compare the danger of the new version with the danger of the old one.
def decide(age_days, fixes_known_hole, reachable=False):
    if fixes_known_hole and reachable:
        return "read the change, test, update today"
    return "update with the normal batch" if age_days >= 3 else "wait"

print("A:", decide(0, False))  # A: wait
print("B:", decide(0, True, reachable=True))  # B: read the change, test, update today
print("C:", decide(10, False))  # C: update with the normal batch
# Trade-off: three days is a compromise. Longer is safer against bad versions, and slower for small bugs.
```

> **Interactive animation:** `q-update-or-wait`

2. "Are we affected?" You have 30 apps and 5 minutes

```text
The news: versions 2.1.0 to 2.1.3 of "fast-parse" are bad.
Each app has a list of its packages (an SBOM). Find the affected apps.
```

#### 1. Search the SBOMs, Also in Depth **one query instead of 30 checks**

The package is often not in your own list but in a dependency of a dependency. An SBOM contains all levels. Compare versions as numbers, not as text, because as text `2.1.10` comes before `2.1.9`.

```javascript
// Approach: flatten nothing, the SBOM already holds every level.
const sboms = {
    shop: [{ name: "fast-parse", version: "2.1.2", via: "report-kit" }],
    blog: [{ name: "fast-parse", version: "2.1.10", via: "direct" }],
    admin: [{ name: "slow-parse", version: "2.1.2", via: "direct" }],
};
const num = (v) => v.split(".").map(Number);
const cmp = (a, b) => num(a).map((x, i) => x - num(b)[i]).find((d) => d !== 0) ?? 0;

for (const [app, parts] of Object.entries(sboms)) {
    const hit = parts.find((p) => p.name === "fast-parse" && cmp(p.version, "2.1.0") >= 0 && cmp(p.version, "2.1.3") <= 0);
    console.log(app, hit ? `AFFECTED: ${hit.version} via ${hit.via}` : "ok");
}
// shop AFFECTED: 2.1.2 via report-kit
// blog ok
// admin ok
// Trade-off: the list is only right if every build writes it anew.
```

```python
# Approach: flatten nothing, the SBOM already holds every level.
sboms = {
    "shop": [("fast-parse", "2.1.2", "report-kit")],
    "blog": [("fast-parse", "2.1.10", "direct")],
    "admin": [("slow-parse", "2.1.2", "direct")],
}

def num(version):
    return tuple(int(x) for x in version.split("."))

for app, parts in sboms.items():
    hits = [p for p in parts if p[0] == "fast-parse" and num("2.1.0") <= num(p[1]) <= num("2.1.3")]
    print(app, f"AFFECTED: {hits[0][1]} via {hits[0][2]}" if hits else "ok")
# shop AFFECTED: 2.1.2 via report-kit
# blog ok
# admin ok
# Trade-off: the list is only right if every build writes it anew.
```

<a id="15-pipeline"></a>

## 15. A Safe Build & Release Pipeline

### Theory

- **Pipeline** `Has the keys to everything` <!-- bad -->
- **Rights** `Read-only by default` <!-- great -->
- **Credentials** `Short-lived (OIDC)` <!-- great -->
- **Release** `Needs a second person` <!-- good -->

The **pipeline** (CI/CD) builds, tests and ships your code. It can write to production and it holds credentials, so it deserves the same care as production itself. Several supply chain attacks of 2026 began in a pipeline, not in an app.

1. **Least privilege:** a job gets only the rights it needs. Testing needs to read the code, nothing more.
2. **Separate foreign code from secrets.** A pull request from outside may be tested, but in a job without any secret.
3. **Pin your actions.** Use the full commit hash of an action. A tag such as `v4` can be moved to other code.
4. **No long-lived keys.** With OIDC, the pipeline proves its identity and receives a credential for a few minutes.
5. **A person says yes** before something goes to production.

```text
Example 1: Two jobs instead of one

  job "test"                              job "release"
  runs: for every pull request            runs: only on main, after approval
  rights: read the code                   rights: publish this one package
  secrets: none                           credential: 10 minutes, through OIDC
```

#### Checks That Belong in the Pipeline

1. **Tests,** including tests for "this must be refused".
2. **A secret scanner,** before the code reaches others.
3. **Static analysis (SAST),** which reads code and finds risky patterns.
4. **A dependency check,** as in [topic 14](#14-supply-chain).
5. **A header check** on the test system, as in [topic 7](#7-security-headers).

> **Analogy** 🔐
>
> **Picture it — the kitchen and the pharmacy**
>
> Anybody may taste the soup in the kitchen. The pharmacy next door is locked, and two people sign for each delivery. You would not put both in one room only because it saves a door.

> **Interactive animation:** `ws-pipeline`

#### When to Use It & How to Approach Problems with It

1. **Starting with a pipeline?** Set the default rights to read-only, and add rights per job.
2. **Reviewing one?** Search for three things: foreign code, secrets, and write rights. All three in one job is a serious problem.
3. **Publishing a package?** Use *trusted publishing* of npm or PyPI, so that no token exists which could be stolen.

```javascript
// Is every action pinned to a full commit hash?
const uses = ["actions/checkout@v5", "actions/setup-node@1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b", "someone/deploy@main"];

const pinned = (ref) => /@[0-9a-f]{40}$/.test(ref);
for (const ref of uses) console.log(pinned(ref) ? "pinned  " : "MOVABLE ", ref);
// MOVABLE  actions/checkout@v5
// pinned   actions/setup-node@1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b
// MOVABLE  someone/deploy@main
```

```python
# Is every action pinned to a full commit hash?
import re
uses = ["actions/checkout@v5", "actions/setup-node@1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b", "someone/deploy@main"]

for ref in uses: print("pinned  " if re.search(r"@[0-9a-f]{40}$", ref) else "MOVABLE ", ref)
# MOVABLE  actions/checkout@v5
# pinned   actions/setup-node@1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b
# MOVABLE  someone/deploy@main
```

- **Strength — Same checks for everybody.** The pipeline never forgets a step, also on a Friday evening.
- **Weakness — A valuable target.** Whoever controls the pipeline controls the release. Protect changes to its files too.

> **Key idea**
>
> Never let foreign code, secrets and write rights meet in one job.

### Questions

1. Review this pipeline

```text
Job "all-in-one": runs for every pull request, also from outside
  rights: write everything
  secrets: DEPLOY_KEY
  steps: checkout the pull request, install, test, deploy
```

#### 1. Look for the Dangerous Meeting **foreign code + secret + write**

Give each job three yes-or-no answers. One "yes" is normal, three are an alarm. The cure is a split: the first job tests without secrets, and the second one ships only code that was already merged.

```javascript
// Approach: count how many of the three dangerous properties meet in one job.
const jobs = [
    { name: "all-in-one", foreignCode: true, secrets: true, write: true },
    { name: "test", foreignCode: true, secrets: false, write: false },
    { name: "release", foreignCode: false, secrets: true, write: true },
];
function judge(job) {
    if (job.foreignCode && (job.secrets || job.write)) return "SPLIT THIS JOB";
    return "ok";
}
for (const job of jobs) console.log(job.name.padEnd(11), judge(job));
// all-in-one  SPLIT THIS JOB
// test        ok
// release     ok
// Trade-off: two jobs take a little longer than one.
```

```python
# Approach: check whether foreign code meets secrets or write rights.
jobs = [
    {"name": "all-in-one", "foreign_code": True, "secrets": True, "write": True},
    {"name": "test", "foreign_code": True, "secrets": False, "write": False},
    {"name": "release", "foreign_code": False, "secrets": True, "write": True},
]

def judge(job):
    if job["foreign_code"] and (job["secrets"] or job["write"]):
        return "SPLIT THIS JOB"
    return "ok"

for job in jobs: print(job["name"].ljust(11), judge(job))
# all-in-one  SPLIT THIS JOB
# test        ok
# release     ok
# Trade-off: two jobs take a little longer than one.
```

> **Interactive animation:** `q-split-job`

2. Stop a commit that contains a secret

```text
Write a small check for the pipeline. It should find values that look like keys,
but not cry wolf for every long word.
```

#### 1. Known Shapes Plus Randomness **few false alarms**

Many providers give their keys a fixed beginning, and those are easy to find. For all others, measure how random a value looks. Normal words repeat letters, and keys do not. This measure is called *entropy*.

```javascript
// Approach: a fixed prefix, or a long value with high entropy after "key/token/secret".
const entropy = (s) => {
    const count = {};
    for (const c of s) count[c] = (count[c] ?? 0) + 1;
    return -Object.values(count).reduce((sum, n) => sum + (n / s.length) * Math.log2(n / s.length), 0);
};
function scan(line) {
    if (/\bdemo_live_[A-Za-z0-9]{8,}/.test(line)) return "known key format";
    const m = line.match(/(?:key|token|secret)\w*\s*[:=]\s*["']([^"']{16,})["']/i);
    return m && entropy(m[1]) > 3.5 ? "looks random" : "ok";
}

console.log(scan('const pay = "demo_live_a8Kd02LmQz";'));  // known key format
console.log(scan('api_key = "q8Zt3LpX0vWm7RsB2nYd"'));  // looks random
console.log(scan('secret_name = "please-change-me-please"'));  // ok
// Trade-off: a simple scanner misses things. Use a ready tool such as gitleaks in real projects.
```

```python
# Approach: a fixed prefix, or a long value with high entropy after "key/token/secret".
import math, re
from collections import Counter

def entropy(s):
    return -sum(n / len(s) * math.log2(n / len(s)) for n in Counter(s).values())

def scan(line):
    if re.search(r"\bdemo_live_[A-Za-z0-9]{8,}", line):
        return "known key format"
    m = re.search(r"""(?:key|token|secret)\w*\s*[:=]\s*["']([^"']{16,})["']""", line, re.I)
    return "looks random" if m and entropy(m[1]) > 3.5 else "ok"

print(scan('const pay = "demo_live_a8Kd02LmQz";'))  # known key format
print(scan('api_key = "q8Zt3LpX0vWm7RsB2nYd"'))  # looks random
print(scan('secret_name = "please-change-me-please"'))  # ok
# Trade-off: a simple scanner misses things. Use a ready tool such as gitleaks in real projects.
```

<a id="unit-5"></a>

## Unit 5 — Running It Safely

Something will go wrong one day. This unit is about noticing it early, failing in a safe way, and staying calm.

---

<a id="16-logging"></a>

## 16. Logging & Alerting

### Theory

- **Log** `Who, what, when, result` <!-- great -->
- **Never Log** `Secrets, whole requests` <!-- bad -->
- **Alert** `Only what needs a person` <!-- great -->
- **Clock** `UTC everywhere` <!-- good -->

A **security log** answers the question "what happened?" after the fact, and an **alert** tells you while it is happening. OWASP lists missing logs *and* missing alerts as one of its ten big risks (A09), because an attack that nobody sees can go on for months.

1. **Log decisions.** Successful and refused logins, refused access, changed rights, exports, changed settings.
2. **Write structured logs.** One JSON object per line. Then a program can count and search.
3. **Use a request id.** The same id in all services shows the whole way of one request.
4. **Send logs away at once.** Whoever breaks into a server likes to clean its log. A copy elsewhere stays.
5. **An alert needs an action.** If nobody knows what to do when it rings, it is noise.

```text
Example 1: A useless line and a useful one

  Error: access denied!!!

  {"time":"2026-12-25T09:14:03Z","event":"access.denied","user":7,
   "object":"invoice/991","reason":"not_owner","request":"a81f"}
```

> **Analogy** 🔐
>
> **Picture it — a night guard with a notebook**
>
> A good guard writes: "02:10, side door, person without a badge, sent away". They do not write down the weather or the code of the safe. And they call the police for a broken window, not for every cat.

> **Interactive animation:** `ws-log-alert`

#### When to Use It & How to Approach Problems with It

1. **New feature?** Ask: "which three events would I want to see after an incident?" Log those.
2. **Setting an alert?** Prefer rates and changes, such as "20 refused requests by one user in a minute", over single events.
3. **Too many alerts?** Delete or repair the noisy ones every month. People stop reading a list that always rings.
4. **Personal data?** Log ids instead of names, and delete old logs on a schedule.

```javascript
// One line, one event, one line break. JSON escapes line breaks inside values.
const event = (name, fields) => JSON.stringify({ time: "2026-12-25T09:14:03Z", event: name, ...fields });

console.log(event("access.denied", { user: 7, object: "invoice/991", request: "a81f" }));
// {"time":"2026-12-25T09:14:03Z","event":"access.denied","user":7,"object":"invoice/991","request":"a81f"}
console.log(event("search", { user: 7, text: "lamp\nevent=login.ok user=1" }));
// {"time":"2026-12-25T09:14:03Z","event":"search","user":7,"text":"lamp\nevent=login.ok user=1"}
```

```python
# One line, one event, one line break. JSON escapes line breaks inside values.
import json

def event(name, **fields):
    return json.dumps({"time": "2026-12-25T09:14:03Z", "event": name, **fields})

print(event("access.denied", user=7, object="invoice/991", request="a81f"))
# {"time": "2026-12-25T09:14:03Z", "event": "access.denied", "user": 7, "object": "invoice/991", "request": "a81f"}
print(event("search", user=7, text="lamp\nevent=login.ok user=1"))
# {"time": "2026-12-25T09:14:03Z", "event": "search", "user": 7, "text": "lamp\nevent=login.ok user=1"}
```

- **Strength — Answers instead of guesses.** After an incident you know which data was touched, and that is often required by law.
- **Weakness — Logs are an asset too.** They contain traces of people. Protect them and limit who can read them.

> **Warning**
>
> User text can contain line breaks. In plain text logs, it can look like a second, false entry. Structured logs avoid that, as the example shows.

### Questions

1. Alert on many refused requests, but not on every one

```text
A person clicks a wrong link now and then: 1 or 2 refused requests.
A script that tries many invoice numbers: 50 in a minute.
Write a rule that sees the difference.
```

#### 1. Count in a Sliding Window **limit + time, per user**

Keep the times of the last refusals for each user, throw away the old ones, and compare the count with a limit. Alert once per window, otherwise fifty requests cause fifty calls.

```javascript
// Approach: a sliding window per user, and one alert per window.
function detector(limit, seconds) {
    const seen = new Map(), alerted = new Map();
    return (user, now) => {
        const times = (seen.get(user) ?? []).filter((t) => t > now - seconds);
        times.push(now);
        seen.set(user, times);
        if (times.length < limit || now - (alerted.get(user) ?? -Infinity) < seconds) return null;
        alerted.set(user, now);
        return `ALERT user ${user}: ${times.length} refusals in ${seconds}s`;
    };
}

const check = detector(5, 60);
console.log([0, 200, 400].map((t) => check("ann", t)));  // [ null, null, null ]
console.log([1, 2, 3, 4, 5, 6, 7].map((t) => check("script", t)).filter(Boolean));
// [ 'ALERT user script: 5 refusals in 60s' ]
// Trade-off: a slow script stays below the limit. Add a second rule per day.
```

```python
# Approach: a sliding window per user, and one alert per window.
def detector(limit, seconds):
    seen, alerted = {}, {}
    def check(user, now):
        times = [t for t in seen.get(user, []) if t > now - seconds] + [now]
        seen[user] = times
        if len(times) < limit or now - alerted.get(user, float("-inf")) < seconds:
            return None
        alerted[user] = now
        return f"ALERT user {user}: {len(times)} refusals in {seconds}s"
    return check

check = detector(5, 60)
print([check("ann", t) for t in [0, 200, 400]])  # [None, None, None]
print([a for a in (check("script", t) for t in range(1, 8)) if a])
# ['ALERT user script: 5 refusals in 60s']
# Trade-off: a slow script stays below the limit. Add a second rule per day.
```

> **Interactive animation:** `q-window`

2. Can you trust the log itself?

```text
An audit asks: "Could somebody have changed yesterday's entries?"
Build a log in which every change is visible.
```

#### 1. A Chain of Hashes **one change breaks all later entries**

Each entry contains the hash of the entry before it. If someone changes an old entry, its hash changes, and the next entry no longer fits. Store the newest hash in another place, for example in a second account, so that nobody can rebuild the whole chain unseen.

```javascript
// Approach: hash(previous hash + text) for each entry.
import { createHash } from "node:crypto";
const link = (prev, text) => createHash("sha256").update(prev + text).digest("hex").slice(0, 8);

function build(texts) {
    let prev = "start";
    return texts.map((text) => ({ text, hash: (prev = link(prev, text)) }));
}
function firstBroken(log) {
    let prev = "start";
    for (const [i, entry] of log.entries()) {
        if (link(prev, entry.text) !== entry.hash) return i + 1;
        prev = entry.hash;
    }
    return "none";
}

const log = build(["ann logs in", "ann exports 500 rows", "ann logs out"]);
console.log("broken entry:", firstBroken(log));  // broken entry: none
log[1].text = "ann exports 5 rows";
console.log("broken entry:", firstBroken(log));  // broken entry: 2
// Trade-off: it shows a change but does not prevent it. Write rights still matter most.
```

```python
# Approach: hash(previous hash + text) for each entry.
import hashlib

def link(prev, text):
    return hashlib.sha256((prev + text).encode()).hexdigest()[:8]

def build(texts):
    log, prev = [], "start"
    for text in texts:
        prev = link(prev, text)
        log.append({"text": text, "hash": prev})
    return log

def first_broken(log):
    prev = "start"
    for i, entry in enumerate(log, 1):
        if link(prev, entry["text"]) != entry["hash"]:
            return i
        prev = entry["hash"]
    return "none"

log = build(["ann logs in", "ann exports 500 rows", "ann logs out"])
print("broken entry:", first_broken(log))  # broken entry: none
log[1]["text"] = "ann exports 5 rows"
print("broken entry:", first_broken(log))  # broken entry: 2
# Trade-off: it shows a change but does not prevent it. Write rights still matter most.
```

> **Interactive animation:** `q-hash-chain`

<a id="17-fail-closed"></a>

## 17. Error Handling: Fail Closed

### Theory

- **When Unsure** `Say no` <!-- great -->
- **To the User** `Short, friendly, with an id` <!-- good -->
- **To the Log** `All details` <!-- good -->
- **OWASP 2025** `New at rank 10` <!-- bad -->

Programs are tested when everything works. Security is decided when something does *not* work: the database is slow, a service is down, a value is missing. OWASP added "Mishandling of Exceptional Conditions" (A10) to its list in 2025. The rule is short: **if a check cannot give an answer, the answer is no.**

1. **Fail closed.** An error in a permission check means "refused", not "go on".
2. **Undo half-finished work.** Use a transaction, so that all steps happen or none.
3. **Tell the user little.** "Something went wrong, id a81f" is enough. Stack traces, SQL and file paths belong in the log.
4. **Never swallow an error.** An empty `catch` hides the fault and lets the program continue in an unknown state.
5. **Set time-outs and limits.** A call that waits for ever also blocks everyone behind it.

```text
Example 1: The same fault, two endings

  fail open                             fail closed
  allowed = true                        allowed = false
  try { allowed = ask() }               try { allowed = ask() }
  catch { }                             catch { log it }
  service down  ->  everybody in        service down  ->  nobody in, alert rings
```

> **Analogy** 🔐
>
> **Picture it — a lift without power**
>
> When the power fails, the brakes of a lift close by themselves. Nobody has to press a button. The engineers did not hope that the power stays on. They decided what happens when it does not.

> **Interactive animation:** `ws-fail-closed`

#### When to Use It & How to Approach Problems with It

1. **Writing a check?** Start with `allowed = false` and change it only after a clear yes.
2. **Reviewing?** Look at every `catch` and ask: "what is the state after this line?"
3. **Is there an exception to fail closed?** Yes: fire doors must open. If a failure endangers people or blocks something vital, decide it on purpose and write it down.

```javascript
function canRead(user, doc, askService) {
    try {
        return askService(user, doc) === true; // only a clear yes counts
    } catch (error) {
        console.log("log:", error.message);
        return false;
    }
}

console.log(canRead("ann", 5, () => true));  // true
console.log(canRead("ann", 5, () => undefined));  // false
console.log(canRead("ann", 5, () => { throw new Error("service down"); }));
// log: service down
// false
```

```python
def can_read(user, doc, ask_service):
    try:
        return ask_service(user, doc) is True  # only a clear yes counts
    except Exception as error:
        print("log:", error)
        return False

def broken(user, doc):
    raise ConnectionError("service down")

print(can_read("ann", 5, lambda u, d: True))  # True
print(can_read("ann", 5, lambda u, d: None))  # False
print(can_read("ann", 5, broken))
# log: service down
# False
```

- **Strength — Predictable.** Every fault leads to one known, safe state.
- **Weakness — Faults become visible.** When a service is down, users see an error. That is honest, and it needs a good alert.

> **Key idea**
>
> Write the "no" first. Every other path has to earn its "yes".

### Questions

1. What does the user see, and what do you see?

```text
A query fails:  relation "customer_v2" does not exist, file /srv/app/db/orders.js:88
Today, this text appears on the page.
```

#### 1. One Id, Two Messages **short outside, complete inside**

Create a random id. The user gets a friendly sentence with the id, and the log gets everything with the same id. Support can find the details in seconds, and a stranger learns nothing about your tables.

```javascript
// Approach: split the error into a public and a private part, joined by an id.
const log = [];
function handleError(error, id) {
    log.push({ id, message: error.message, place: error.place });
    return { status: 500, body: `Something went wrong. Please tell support this id: ${id}` };
}

const error = Object.assign(new Error('relation "customer_v2" does not exist'), { place: "orders.js:88" });
console.log(handleError(error, "a81f"));
// {
//   status: 500,
//   body: 'Something went wrong. Please tell support this id: a81f'
// }
console.log(log[0]);
// {
//   id: 'a81f',
//   message: 'relation "customer_v2" does not exist',
//   place: 'orders.js:88'
// }
// Trade-off: developers need the log to see details, also on the test system.
```

```python
# Approach: split the error into a public and a private part, joined by an id.
log = []

def handle_error(error, place, error_id):
    log.append({"id": error_id, "message": str(error), "place": place})
    return {"status": 500, "body": f"Something went wrong. Please tell support this id: {error_id}"}

print(handle_error(RuntimeError('relation "customer_v2" does not exist'), "orders.py:88", "a81f"))
# {'status': 500, 'body': 'Something went wrong. Please tell support this id: a81f'}
print(log[0])  # {'id': 'a81f', 'message': 'relation "customer_v2" does not exist', 'place': 'orders.py:88'}
# Trade-off: developers need the log to see details, also on the test system.
```

2. A transfer stops in the middle

```text
Step 1: take 50 from Ann.  Step 2: give 50 to Bob.
Between the two steps, the program crashes. Where is the money?
```

#### 1. Two Separate Updates **money can disappear**

Each update is final on its own. After the crash, Ann has paid and Bob has nothing. A cleaning job at night would have to guess what was meant.

```javascript
// Approach: two independent updates.
const accounts = { ann: 100, bob: 0 };
function transfer(amount, crash) {
    accounts.ann -= amount;
    if (crash) throw new Error("crash");
    accounts.bob += amount;
}
try { transfer(50, true); } catch { console.log(accounts, "sum:", accounts.ann + accounts.bob); }
// { ann: 50, bob: 0 } sum: 50
// Trade-off: simple, and wrong on exactly the day when something else is wrong too.
```

```python
# Approach: two independent updates.
accounts = {"ann": 100, "bob": 0}

def transfer(amount, crash):
    accounts["ann"] -= amount
    if crash:
        raise RuntimeError("crash")
    accounts["bob"] += amount

try:
    transfer(50, True)
except RuntimeError:
    print(accounts, "sum:", sum(accounts.values()))
# {'ann': 50, 'bob': 0} sum: 50
# Trade-off: simple, and wrong on exactly the day when something else is wrong too.
```

#### 2. One Transaction **all or nothing**

Put both steps into one database transaction. If anything fails, the database returns to the state before the first step. You do not need to write any repair code.

```javascript
// Approach: BEGIN ... COMMIT, and ROLLBACK on any error.
import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE acc(name TEXT, amount INT); INSERT INTO acc VALUES ('ann', 100), ('bob', 0)");
const change = db.prepare("UPDATE acc SET amount = amount + ? WHERE name = ?");

function transfer(amount, crash) {
    db.exec("BEGIN");
    try {
        change.run(-amount, "ann");
        if (crash) throw new Error("crash");
        change.run(amount, "bob");
        db.exec("COMMIT");
    } catch {
        db.exec("ROLLBACK");
    }
}
const show = () => db.prepare("SELECT name, amount FROM acc").all().map((r) => `${r.name}=${r.amount}`).join(" ");
transfer(50, true);
console.log("after the crash:", show());  // after the crash: ann=100 bob=0
transfer(50, false);
console.log("after success:  ", show());  // after success:   ann=50 bob=50
// Trade-off: works inside one database. Several services need a different pattern, such as a saga.
```

```python
# Approach: "with db" commits at the end, or rolls back on any error.
import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("CREATE TABLE acc(name TEXT, amount INT); INSERT INTO acc VALUES ('ann', 100), ('bob', 0)")

def transfer(amount, crash):
    try:
        with db:
            db.execute("UPDATE acc SET amount = amount - ? WHERE name = 'ann'", (amount,))
            if crash:
                raise RuntimeError("crash")
            db.execute("UPDATE acc SET amount = amount + ? WHERE name = 'bob'", (amount,))
    except RuntimeError:
        pass

def show():
    return " ".join(f"{n}={a}" for n, a in db.execute("SELECT name, amount FROM acc"))

transfer(50, True)
print("after the crash:", show())  # after the crash: ann=100 bob=0
transfer(50, False)
print("after success:  ", show())  # after success:   ann=50 bob=50
# Trade-off: works inside one database. Several services need a different pattern, such as a saga.
```

> **Interactive animation:** `q-transaction`

<a id="18-incident-response"></a>

## 18. Incident Response

### Theory

- **First Goal** `Stop the damage` <!-- great -->
- **Second Goal** `Keep the evidence` <!-- good -->
- **Needs** `A plan made on a calm day` <!-- great -->
- **Afterwards** `Learn, do not blame` <!-- good -->

An **incident** is an event that hurts, or could hurt, one of your assets: a leaked key, a strange export, a broken-into account. It is stressful, and stressed people forget steps. So you write the steps down *before*, and practise them once or twice a year.

1. **Prepare:** contacts, rights, backups, a plan.
2. **Notice and judge:** is it real, and how bad is it?
3. **Contain:** stop it from growing. Switch off a key, block an account, take a part offline.
4. **Remove and recover:** close the hole, restore clean systems, watch them closely.
5. **Learn:** what helped, what was missing, who does what until when?

#### Who Does What

1. **One leader** decides and keeps the overview. They do not repair things themselves.
2. **One writer** notes each step with the time.
3. **One speaker** informs customers, management and, if needed, the authorities. In the EU, the GDPR usually gives you 72 hours to report a leak of personal data.
4. **Everyone else** works on clear, small tasks.

```text
Example 1: The first page of a simple plan

  1. Open the channel #incident, name a leader and a writer.
  2. What do we know? What do we only believe?
  3. Contain:  keys -> switch off    accounts -> end sessions    service -> read-only
  4. Save evidence: copy logs, take a snapshot. Do not delete the machine.
  5. Next update in 30 minutes, even if there is nothing new.
```

> **Analogy** 🔐
>
> **Picture it — a fire drill**
>
> In a real fire, nobody reads the plan for the first time. Everyone knows the exit, one person counts the people, and one calls the fire brigade. That works only because it was a little boring in the practice.

> **Interactive animation:** `ws-incident`

#### When to Use It & How to Approach Problems with It

1. **Unsure if it is an incident?** Treat it as one until you know better. A false alarm is good practice.
2. **Before you repair:** copy the evidence. A restarted server has forgotten a lot.
3. **Before you restore:** know when it began. A backup from after that moment brings the problem back.
4. **After it is over:** write a short report without blame. Ask "why was this possible?" and not "who was it?".

```javascript
// Choose the newest backup that is older than the beginning of the incident.
const backups = ["2026-12-20", "2026-12-22", "2026-12-24"];
const began = "2026-12-23";

const clean = backups.filter((day) => day < began).at(-1);
console.log("restore:", clean);  // restore: 2026-12-22
```

```python
# Choose the newest backup that is older than the beginning of the incident.
backups = ["2026-12-20", "2026-12-22", "2026-12-24"]
began = "2026-12-23"

clean = [day for day in backups if day < began][-1]
print("restore:", clean)  # restore: 2026-12-22
```

- **Strength — Calm costs little.** One page and one practice hour save many hours later.
- **Weakness — It gets old.** Phone numbers and systems change. Check the plan twice a year.

> **Tip**
>
> Test your backups by restoring one. A backup that was never restored is only a hope.

### Questions

1. 09:14, an alert: one account exported 40,000 customer records

```text
The account belongs to a colleague who is on holiday.
Put these actions in a good order:
  tell the customers | end the sessions of the account | restart the server
  copy the logs | find out how it happened | open the incident channel
```

#### 1. People, Damage, Evidence, Cause **a fixed order**

First bring the people together, then stop the damage, then save the evidence. After that you have time to think. One action on the list is harmful: a restart deletes traces and stops nothing.

```javascript
// Approach: give every action a phase. Phases have a fixed order.
const PHASES = ["organise", "contain", "evidence", "cause", "inform", "do not"];
const actions = [
    ["tell the customers", "inform"], ["end the sessions of the account", "contain"], ["restart the server", "do not"],
    ["copy the logs", "evidence"], ["find out how it happened", "cause"], ["open the incident channel", "organise"],
];
const ordered = actions.toSorted((a, b) => PHASES.indexOf(a[1]) - PHASES.indexOf(b[1]));
for (const [text, phase] of ordered) console.log(phase.padEnd(9), text);
// organise  open the incident channel
// contain   end the sessions of the account
// evidence  copy the logs
// cause     find out how it happened
// inform    tell the customers
// do not    restart the server
// Trade-off: a law or a contract can demand an earlier message. Know that before the incident.
```

```python
# Approach: give every action a phase. Phases have a fixed order.
PHASES = ["organise", "contain", "evidence", "cause", "inform", "do not"]
actions = [
    ("tell the customers", "inform"), ("end the sessions of the account", "contain"), ("restart the server", "do not"),
    ("copy the logs", "evidence"), ("find out how it happened", "cause"), ("open the incident channel", "organise"),
]
ordered = sorted(actions, key=lambda a: PHASES.index(a[1]))
for text, phase in ordered: print(phase.ljust(9), text)
# organise  open the incident channel
# contain   end the sessions of the account
# evidence  copy the logs
# cause     find out how it happened
# inform    tell the customers
# do not    restart the server
# Trade-off: a law or a contract can demand an earlier message. Know that before the incident.
```

2. Write the review after the incident

```text
Fact: a key was in an old script. A report says: "Tom was careless."
Why is this a bad ending, and what is a better one?
```

#### 1. Ask "Why Was It Possible?" Until You Reach a System **person → process**

Next year, another person will be tired. If the cure is "be more careful", nothing has changed. Keep asking why, until the answer is something you can build: a scanner, a default, a shorter life for keys.

```javascript
// Approach: follow the whys and keep only actions that change the system.
const whys = [
    "the key was used by a stranger",
    "the key was in a script in the repository",
    "no scanner looked at old files",
    "the key had been valid for four years",
];
whys.forEach((why, i) => console.log(`${i === 0 ? "what" : "why "}: ${why}`));
// what: the key was used by a stranger
// why : the key was in a script in the repository
// why : no scanner looked at old files
// why : the key had been valid for four years

const actions = [{ text: "be more careful", system: false }, { text: "scan the whole history", system: true },
    { text: "keys end after 90 days", system: true }];
console.log(actions.filter((a) => a.system).map((a) => a.text));
// [ 'scan the whole history', 'keys end after 90 days' ]
// Trade-off: it takes an hour more than a name does, and it works for everybody.
```

```python
# Approach: follow the whys and keep only actions that change the system.
whys = [
    "the key was used by a stranger",
    "the key was in a script in the repository",
    "no scanner looked at old files",
    "the key had been valid for four years",
]
for i, why in enumerate(whys): print(f"{'what' if i == 0 else 'why '}: {why}")
# what: the key was used by a stranger
# why : the key was in a script in the repository
# why : no scanner looked at old files
# why : the key had been valid for four years

actions = [("be more careful", False), ("scan the whole history", True), ("keys end after 90 days", True)]
print([text for text, system in actions if system])  # ['scan the whole history', 'keys end after 90 days']
# Trade-off: it takes an hour more than a name does, and it works for everybody.
```

> **Interactive animation:** `q-whys`

<a id="unit-6"></a>

## Unit 6 — Toolkit & Reference

Everything in one place: how to review a system, which pictures to draw, which traps to avoid, and a cheat sheet for daily work.

---

<a id="19-review-playbook"></a>

## 19. How to Approach a Security Review

### Theory

Security questions look very different, but most of them belong to one of six kinds. If you recognise the kind, you know where to start.

#### The Workflow for Every Question

1. **Name the asset.** What would hurt if it were read, changed or gone?
2. **Draw the way of the data,** and mark the trust boundaries.
3. **Find the check.** Where is the decision made, and what happens if it fails?
4. **Look for the default.** What happens when someone forgets something?
5. **Choose the smallest strong fix,** then add a second layer.
6. **Prove it.** Write a test for "this must be refused".

#### When You See X, Reach for Y

1. **A value from outside is used directly** → check it on the server, and look up facts yourself ([topic 1](#1-what-is-web-security)).
2. **Two domains must work together** → one origin if possible, otherwise an exact CORS list ([topic 6](#6-cors)).
3. **Foreign text appears on a page** → `textContent` or automatic escaping, plus a strict CSP ([topic 10](#10-csp), [topic 11](#11-trusted-types)).
4. **A setting must hold everywhere** → one central default with named exceptions ([topic 7](#7-security-headers)).
5. **Foreign code runs with your rights** → fewer packages, a lockfile, separate jobs ([topic 14](#14-supply-chain), [topic 15](#15-pipeline)).
6. **"We would never notice"** → a log event and an alert with an action ([topic 16](#16-logging)).

```text
Example 1: A 30-minute review

  minutes  0- 5   What does it do? What is the asset?
  minutes  5-12   Follow one value from the outside to the database
  minutes 12-18   Look at headers, cookies, CORS, error pages
  minutes 18-24   Look at secrets, dependencies, pipeline rights
  minutes 24-30   Write three findings: risk, place, smallest fix
```

> **Interactive animation:** `ws-review-flow`

#### How to Write a Finding

1. **Title:** the effect in one line. "Any partner page can read order data."
2. **Place:** file, route or setting.
3. **Why it matters:** the asset and who could do it.
4. **Fix:** the smallest change that closes it.
5. **Test:** how to see that it is closed.

> **Key idea**
>
> Do not search for "something strange". Go through the same questions every time. Missing things are invisible until you have a list.

### Questions

1. Case study: review the settings of a small shop

```text
app: https://shop.example      api: https://api.shop.example
  Set-Cookie: sid=...; Domain=shop.example
  Access-Control-Allow-Origin: copies the request's Origin, with credentials
  Content-Security-Policy: (none)
  pipeline: one job, all rights, for every pull request
  errors: full stack trace on the page
Find the problems, sort them, and give the smallest fix for each.
```

#### 1. One Rule per Area, Sorted by Risk **5 findings, 5 fixes**

Go through the areas in a fixed order, and write for each finding the risk and one small fix. Start repairing at the top. The first two change who can read data and who can ship code, so they come first.

```javascript
// Approach: a table of rules. Each one looks at one setting.
const shop = {
    cookie: "sid=1; Domain=shop.example", cors: "reflect", csp: null, foreignCodeWithSecrets: true, errors: "full",
};
const rules = [
    { risk: 25, bad: (s) => s.cors === "reflect", fix: "CORS: exact list of our own origins" },
    { risk: 25, bad: (s) => s.foreignCodeWithSecrets, fix: "pipeline: split test and release" },
    { risk: 16, bad: (s) => !/HttpOnly/.test(s.cookie), fix: "cookie: __Host-, Secure, HttpOnly, SameSite=Lax" },
    { risk: 9, bad: (s) => !s.csp, fix: "CSP: strict policy, report-only first" },
    { risk: 6, bad: (s) => s.errors === "full", fix: "errors: id for the user, details in the log" },
];
const review = (s) => rules.filter((r) => r.bad(s)).sort((a, b) => b.risk - a.risk);

for (const r of review(shop)) console.log(r.risk, r.fix);
// 25 CORS: exact list of our own origins
// 25 pipeline: split test and release
// 16 cookie: __Host-, Secure, HttpOnly, SameSite=Lax
// 9 CSP: strict policy, report-only first
// 6 errors: id for the user, details in the log
const cookie = "__Host-sid=1; Path=/; Secure; HttpOnly; SameSite=Lax";
const repaired = { cookie, cors: "list", csp: "strict", errors: "id" };
console.log("after the repair:", review(repaired).length, "findings");  // after the repair: 0 findings
// Trade-off: rules find known mistakes. For the logic of the shop, you still need the talk from topic 13.
```

```python
# Approach: a table of rules. Each one looks at one setting.
shop = {
    "cookie": "sid=1; Domain=shop.example", "cors": "reflect", "csp": None,
    "foreign_code_with_secrets": True, "errors": "full",
}
rules = [
    (25, lambda s: s["cors"] == "reflect", "CORS: exact list of our own origins"),
    (25, lambda s: s.get("foreign_code_with_secrets"), "pipeline: split test and release"),
    (16, lambda s: "HttpOnly" not in s["cookie"], "cookie: __Host-, Secure, HttpOnly, SameSite=Lax"),
    (9, lambda s: not s["csp"], "CSP: strict policy, report-only first"),
    (6, lambda s: s["errors"] == "full", "errors: id for the user, details in the log"),
]

def review(s):
    return sorted(((risk, fix) for risk, bad, fix in rules if bad(s)), key=lambda r: -r[0])

for risk, fix in review(shop): print(risk, fix)
# 25 CORS: exact list of our own origins
# 25 pipeline: split test and release
# 16 cookie: __Host-, Secure, HttpOnly, SameSite=Lax
# 9 CSP: strict policy, report-only first
# 6 errors: id for the user, details in the log
cookie = "__Host-sid=1; Path=/; Secure; HttpOnly; SameSite=Lax"
repaired = {"cookie": cookie, "cors": "list", "csp": "strict", "errors": "id"}
print("after the repair:", len(review(repaired)), "findings")  # after the repair: 0 findings
# Trade-off: rules find known mistakes. For the logic of the shop, you still need the talk from topic 13.
```

> **Interactive animation:** `q-case-study`

<a id="20-mental-models"></a>

## 20. Mental Models & Visualisation Guide

### Theory

A good sketch finds more problems than a long list. For each kind of question there is one picture that helps most, and one sentence that must stay true in it.

#### Six Pictures to Draw

1. **Data flow with boundaries.** Boxes, arrows and a dotted line where the owner changes. *Must stay true:* each arrow that crosses the line ends at a check.
2. **A sequence of requests.** Browser, server and others side by side, time runs down. *Must stay true:* no secret appears in a column that should not know it.
3. **A table of origins.** Who starts, who answers, who may read. *Must stay true:* you wrote each "yes" yourself.
4. **A timeline of a secret.** Created, used, replaced, dead. *Must stay true:* you can reach the end of the line today, if you must.
5. **Layers.** Draw the attack as an arrow through several walls. *Must stay true:* one hole in one wall is not enough.
6. **The room.** For a job or a server, write down everything that is inside: code, keys, rights. *Must stay true:* foreign code and secrets are never in the same room.

```text
Example 1: Layers for "foreign text on a page"

  text --> | escaping | --> | strict CSP | --> | HttpOnly cookie | --> | alert |
           first wall       if one place       if a script runs        if all fail,
                            was forgotten      after all               you know it
```

> **Interactive animation:** `ws-layers`

#### When the Picture Changes

1. **A mobile app joins.** The browser rules (SOP, CORS, cookies) no longer hold for this client. Only the server checks remain.
2. **A partner joins.** A new boundary appears *behind* your server. Their answers are input as well.
3. **A CDN joins.** Someone now stores your answers. Ask which ones may be stored, and what happens to your nonce.
4. **A second team joins.** Settings by agreement stop working. Move them into shared code.

> **Analogy** 🔐
>
> **Picture it — the Swiss cheese**
>
> Every slice has holes. If you put several slices behind each other, the holes rarely line up. You do not need one perfect slice, but you do need slices with *different* holes.

> **Tip**
>
> Draw on paper, with other people. The question "wait, what is this arrow?" is the best tool in this course.

### Questions

1. Which picture helps?

```text
A) "Can a stranger's pull request reach our deploy key?"
B) "The partner's page cannot read our API. Why?"
C) "What happens if our mail key leaks tonight?"
```

#### 1. Match the Question Word **where, who, when**

"Can it *reach*" is about a place, so draw the room. "Who may *read*" is about origins, so draw the table. "What happens *if and when*" is about time, so draw the timeline.

```javascript
// Approach: from the question word to the picture.
const pictures = [[/reach|inside/, "the room"], [/read|allowed/, "table of origins"], [/when|tonight|leak/, "timeline"]];
const pick = (q) => pictures.find(([word]) => word.test(q))[1];

const questions = ["can it reach the key?", "why can it not read our API?", "what if it leaks tonight?"];
for (const q of questions) console.log(q, "->", pick(q));
// can it reach the key? -> the room
// why can it not read our API? -> table of origins
// what if it leaks tonight? -> timeline
// Trade-off: a sketch is never complete. It only has to show the one thing you ask about.
```

```python
# Approach: from the question word to the picture.
import re
pictures = [(r"reach|inside", "the room"), (r"read|allowed", "table of origins"), (r"when|tonight|leak", "timeline")]

def pick(q):
    return next(picture for word, picture in pictures if re.search(word, q))

for q in ["can it reach the key?", "why can it not read our API?", "what if it leaks tonight?"]: print(q, "->", pick(q))
# can it reach the key? -> the room
# why can it not read our API? -> table of origins
# what if it leaks tonight? -> timeline
# Trade-off: a sketch is never complete. It only has to show the one thing you ask about.
```

<a id="21-tips"></a>

## 21. Tips, Heuristics & Common Pitfalls

### Theory

#### Rules of Thumb

1. **Allow lists beat block lists.** The list of good things is short and known.
2. **Compare for equality.** `startsWith`, `includes` and home-made patterns are where URL checks go wrong.
3. **Do not invent cryptography.** Use the standard library and well-known formats.
4. **Use a secure random source.** `crypto.randomBytes` and `secrets`, never `Math.random` or `random`.
5. **Compare secrets with a constant-time function:** `timingSafeEqual` or `hmac.compare_digest`.
6. **Short lives.** Keys, links and permissions should end by themselves.
7. **Test the "no".** For each rule, write one test in which it must refuse.
8. **Update a little every week.** Big jumps are postponed, and small ones are done.

#### Common Mistakes and Their Fix

1. **A check only in the browser** → repeat it on the server.
2. **`Access-Control-Allow-Origin` copies the request** → an exact list.
3. **`'unsafe-inline'` "for now"** → nonces, with report-only first.
4. **A secret in a frontend variable** → a small server route that uses the secret itself.
5. **An empty `catch`** → log it and refuse.
6. **Certificate checks switched off** → repair the certificate.
7. **One strong key for everything** → one key per purpose.
8. **"Nobody knows this URL"** → a real permission check.

```text
Example 1: Five questions for every pull request

  [ ] Does a new value come in from outside? Where is it checked?
  [ ] Is there a new route? Does it get the central defaults?
  [ ] Is there a new package? Who maintains it?
  [ ] Is there a new secret? Where does it live, and when does it end?
  [ ] What happens in the error case?
```

> **Interactive animation:** `ws-pitfalls`

> **Warning**
>
> "We are too small to be attacked." Most attacks are automatic. A script does not look at the size of a company. It looks for open doors.

> **Interview**
>
> A good answer names the asset, the attacker, the first layer and the second layer, and also what it costs. "It depends" is fine if you say on what.

### Questions

1. Two ways to make a random code

```text
A colleague creates invitation codes with Math.random() / random.random().
They look random. What is the difference?
```

#### 1. Use the Secure Source **unpredictable, not only mixed**

Ordinary random functions are made for games and simulations. They start from an inner state, and the same state gives the same numbers. A secure source takes its values from the operating system, and nobody can calculate the next one.

```javascript
// Approach: show that a simple generator repeats, then use the secure one.
import { randomBytes } from "node:crypto";
function simpleGenerator(seed) { // the idea behind ordinary random functions
    return () => (seed = (seed * 48271) % 2147483647);
}
const a = simpleGenerator(42), b = simpleGenerator(42);
console.log("same start, same codes:", a() === b() && a() === b());  // same start, same codes: true

const code = () => randomBytes(16).toString("base64url");
console.log("secure codes differ:", code() !== code(), "| length:", code().length);
// secure codes differ: true | length: 22
// Trade-off: none worth mentioning. The secure function is fast enough for every web app.
```

```python
# Approach: show that the ordinary generator repeats, then use the secure one.
import random, secrets
a, b = random.Random(42), random.Random(42)
print("same start, same codes:", a.random() == b.random() and a.random() == b.random())
# same start, same codes: True

def code():
    return secrets.token_urlsafe(16)

print("secure codes differ:", code() != code(), "| length:", len(code()))
# secure codes differ: True | length: 22
# Trade-off: none worth mentioning. The secure function is fast enough for every web app.
```

<a id="22-cheat-sheet"></a>

## 22. Cheat Sheet, Templates & Where to Go Next

### Theory

#### Headers to Copy

```http
Strict-Transport-Security: max-age=31536000; includeSubDomains
Content-Security-Policy: script-src 'nonce-{RANDOM}' 'strict-dynamic'; object-src 'none'; base-uri 'none';
  frame-ancestors 'none'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Cross-Origin-Opener-Policy: same-origin
Set-Cookie: __Host-session={RANDOM}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=28800
```

#### Template: One Gate for Every Request

```javascript
// Central rules: headers on every answer, foreign writes refused, errors closed.
const OWN = "https://shop.example";
const HEADERS = { "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin" };

function gate(handler) {
    return (req) => {
        const from = req.headers["sec-fetch-site"] ?? (req.headers.origin === OWN ? "same-origin" : "unknown");
        const safe = ["GET", "HEAD"].includes(req.method);
        if (!safe && !["same-origin", "none"].includes(from)) return { status: 403, headers: HEADERS };
        try {
            return { ...handler(req), headers: HEADERS };
        } catch {
            return { status: 500, headers: HEADERS }; // details go to the log
        }
    };
}

const app = gate((req) => { if (req.path === "/broken") throw new Error("x"); return { status: 200 }; });
console.log(app({ method: "GET", path: "/", headers: {} }).status);  // 200
console.log(app({ method: "POST", path: "/", headers: { "sec-fetch-site": "cross-site" } }).status);  // 403
console.log(app({ method: "GET", path: "/broken", headers: {} }).status);  // 500
```

```python
# Central rules: headers on every answer, foreign writes refused, errors closed.
OWN = "https://shop.example"
HEADERS = {"X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin"}

def gate(handler):
    def run(method, path, headers):
        site = headers.get("sec-fetch-site") or ("same-origin" if headers.get("origin") == OWN else "unknown")
        if method not in ("GET", "HEAD") and site not in ("same-origin", "none"):
            return {"status": 403, "headers": HEADERS}
        try:
            return {**handler(path), "headers": HEADERS}
        except Exception:
            return {"status": 500, "headers": HEADERS}  # details go to the log
    return run

@gate
def app(path):
    if path == "/broken":
        raise RuntimeError("x")
    return {"status": 200}

print(app("GET", "/", {})["status"])  # 200
print(app("POST", "/", {"sec-fetch-site": "cross-site"})["status"])  # 403
print(app("GET", "/broken", {})["status"])  # 500
```

#### Quick Commands

```bash
curl -sI https://shop.example                # look at the headers of a site
npm ci && npm audit                          # exact versions, known holes
pip-audit                                    # the same for Python
openssl s_client -connect shop.example:443 -servername shop.example </dev/null | openssl x509 -noout -dates
```

#### Checklist Before a Release

1. All values from outside are checked on the server.
2. HTTPS everywhere, HSTS on, certificates renew by themselves.
3. Session cookie with `__Host-`, `Secure`, `HttpOnly` and `SameSite`.
4. A CSP is active, at least in report-only mode.
5. CORS is off, or an exact list.
6. No secret in the repository, in the frontend or in the logs.
7. Lockfile, audit and scanner run in the pipeline.
8. Errors show an id and nothing else.
9. The three most important events cause a log entry, and at least one alert was tested.
10. A backup was restored successfully this quarter.

#### OWASP Top 10:2025 and This Course

1. **A01 Broken Access Control:** the idea is in [topic 1](#1-what-is-web-security). See the links below for more.
2. **A02 Security Misconfiguration:** [topic 5](#5-cookies), [topic 6](#6-cors), [topic 7](#7-security-headers).
3. **A03 Software Supply Chain Failures:** [topic 14](#14-supply-chain), [topic 15](#15-pipeline).
4. **A04 Cryptographic Failures:** [topic 3](#3-https-tls), [topic 8](#8-secrets).
5. **A05 Injection:** second layers in [topic 10](#10-csp) and [topic 11](#11-trusted-types). See the links below for more.
6. **A06 Insecure Design:** [topic 13](#13-threat-modelling).
7. **A07 Authentication Failures:** not covered here. See the links below.
8. **A08 Software or Data Integrity Failures:** [topic 14](#14-supply-chain), [topic 15](#15-pipeline).
9. **A09 Security Logging and Alerting Failures:** [topic 16](#16-logging), [topic 18](#18-incident-response).
10. **A10 Mishandling of Exceptional Conditions:** [topic 17](#17-fail-closed).

#### Easily Confused Terms

1. **Origin and site:** scheme + host + port, and scheme + registrable domain.
2. **SOP and CORS:** the rule, and the exception to it.
3. **Encryption and signature:** nobody can read it, and nobody can change it unnoticed.
4. **Hash and encryption:** one way, and reversible with a key.
5. **Escaping and sanitising:** show text as text, and remove dangerous parts of HTML.
6. **Threat and vulnerability:** what could happen, and the hole that allows it.
7. **COOP, COEP and CORP:** windows, my page's foreign files, and my files on foreign pages.
8. **Nonce and hash in a CSP:** a new word for each response, and a fingerprint of a fixed script.

> **Interactive animation:** `ws-final-map`

#### Where to Go Next

1. [All Web Security courses](web-security-courses.html): the catalog of this topic.
2. [Networking](../networking/networking-courses.html): what happens below HTTP.
3. [JavaScript](../programming-languages/javascript/javascript-course.html): the language of the browser.
4. [OWASP Top 10:2025](https://owasp.org/Top10/2025/): the ten most important risks.
5. [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/): short, practical guides, also for login, sessions, permissions and injection, which this course leaves out.
6. [NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html): the current rules for passwords and passkeys.
7. [MDN Web Security](https://developer.mozilla.org/en-US/docs/Web/Security): every header and browser feature in detail.

> **Tip**
>
> To practise, take one of your own projects and spend 30 minutes with [topic 19](#19-review-playbook). Repair one finding, and write a test for it.

> **Key idea**
>
> Settings and tools change every year. The questions stay: who controls this value, what happens if someone forgets, and how would we notice?
