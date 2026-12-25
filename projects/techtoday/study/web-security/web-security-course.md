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

---

<a id="basic"></a>

## Basic

The everyday toolkit: how browsers and servers decide whom to trust, which safe defaults every site needs, and where secrets belong. After Basic you can set up a site safely and review its settings.

<a id="unit-1"></a>

## Unit 1 — How the Web Decides Whom to Trust

Requests, encryption, origins and cookies. Every attack in this course bends one of these rules, so we learn the rules first.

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
4. **A server can open the reading side** for chosen origins with CORS (a later topic).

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
