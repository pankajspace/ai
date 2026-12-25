/* ==========================================================================
   TechToday - Web Security Course Animations
   Registers onto window.COURSE_VIZ_PLUGINS before web-security-study.js mounts them.

   Widgets are written in a small step language: "tokens :: note".
   Token suffixes set state: * active, + ok, ! failed, ? waiting, ~ ghost.
   Underscores in labels become spaces. A note starting with !! is the conclusion.
   ========================================================================== */

window.COURSE_VIZ_PLUGINS = window.COURSE_VIZ_PLUGINS || [];

window.COURSE_VIZ_PLUGINS.push((api) => {
    const { VIZ, esc, svgHTML, boxHTML, capHTML, seqHTML, dataGridHTML, scene, rowHTML, stackHTML } = api;

    const SUFFIX = { "*": "act", "+": "done", "!": "out", "?": "cmp", "~": "ghost" };
    const LEGEND = [["act", "active"], ["done", "ok / done"], ["out", "failed / rejected"], ["cmp", "open question"]];
    const sp = (s) => s.replace(/_/g, " ");

    /* Split "name*" into its text and its state */
    const mark = (tok) => {
        const st = tok.length > 1 ? SUFFIX[tok.slice(-1)] : undefined;
        return st ? [tok.slice(0, -1), st] : [tok, ""];
    };

    const noteHTML = (raw) => {
        const text = raw.trim();
        const end = text.startsWith("!!");
        const html = esc(end ? text.slice(2).trim() : text)
            .replace(/`([^`]+)`/g, "<code>$1</code>")
            .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
        return end ? `<b>Conclusion.</b> ${html}` : html;
    };

    const split = (step) => {
        const i = step.indexOf("::");
        return [step.slice(0, i).trim(), step.slice(i + 2)];
    };

    /* Register a widget: steps is an array, or { value: [label, steps, extra] } for variants */
    const register = (name, title, steps, render, legend, tokens = (t) => t.split(/[\s,;|]+/)) => {
        const flat = Array.isArray(steps) ? steps : Object.values(steps).flatMap((v) => v[1]);
        const used = new Set(flat.flatMap((s) => tokens(split(s)[0]).map((t) => mark(t)[1])));
        const names = legend ? legend.split("|") : [];
        VIZ[name] = {
            title,
            legend: LEGEND.map(([k, l], i) => [k, names[i] || l]).filter(([k]) => used.has(k)).map(([k, l]) => [`lg-${k}`, l]),
            build(opt) {
                const variant = Array.isArray(steps) ? null : steps[opt] || Object.values(steps)[0];
                const list = variant ? variant[1] : steps;
                const draw = render(list, variant ? variant.slice(2) : []);
                return list.map((s, i) => {
                    const [toks, note] = split(s);
                    return { stage: draw(toks, i), note: noteHTML(note) };
                });
            },
        };
        if (!Array.isArray(steps)) {
            VIZ[name].options = Object.entries(steps).map(([value, v]) => ({ value, label: v[0] }));
        }
    };

    /* Architecture diagram. nodes: "id:Label@col,row"; edges: "a>b:label"; step "&" keeps the previous state */
    const flow = (name, title, nodes, edges, steps, o = {}) =>
        register(name, title, steps, (list, extra) => {
            const N = {};
            const px = o.px || 168;
            const py = o.py || 80;
            let W = 0;
            let H = 0;
            (extra[0] || nodes).trim().split(/\s+/).forEach((t) => {
                const [, id, label, c, r] = t.match(/^(\w+):(.+)@([\d.]+),([\d.]+)$/);
                const w = Math.max(96, label.length * 8 + 22);
                const n = { x: 14 + c * px + (px - 34 - w) / 2, y: 30 + r * py, w, h: 38, label: sp(label) };
                N[id] = n;
                W = Math.max(W, n.x + w + 14);
                H = Math.max(H, n.y + 62);
            });
            const minX = Math.min(...Object.values(N).map((n) => n.x));
            Object.values(N).forEach((n) => (n.x += 14 - minX));
            W += 14 - minX;
            const E = (extra[1] || edges).trim().split(/\s+/).map((t) => {
                const [ab, label] = t.split(":");
                const [a, b] = ab.split(">");
                return { a, b, id: ab, label: label ? sp(label) : "" };
            });
            E.forEach((e) => {
                if (E.some((x) => x.a === e.b && x.b === e.a)) e.off = 7;
            });
            let st = null;
            return (toks, i) => {
                if (i === 0 || !toks.startsWith("&")) st = { n: {}, e: {}, sub: {}, elabel: {}, caps: [] };
                else st = { n: { ...st.n }, e: { ...st.e }, sub: { ...st.sub }, elabel: { ...st.elabel }, caps: [] };
                toks.replace(/^&\s*/, "").split(/\s+/).filter(Boolean).forEach((tok) => {
                    if (tok[0] === "^") return st.caps.push([W / 2, 16, sp(tok.slice(1))]);
                    const eq = tok.indexOf("=");
                    if (eq > 0) {
                        const key = tok.slice(0, eq);
                        (key.includes(">") ? st.elabel : st.sub)[key] = sp(tok.slice(eq + 1));
                        return;
                    }
                    const [id, s] = mark(tok);
                    if (id.includes(">")) st.e[id] = s === "done" ? "e-done" : s === "ghost" ? "hide" : s ? "e-act" : "e-idle";
                    else st.n[id] = s ? `n-${s}` : "n-idle";
                });
                return scene(W, H, N, E, st);
            };
        }, o.legend, (t) => t.split(/\s+/).filter((x) => !x.includes("=")));

    /* Sequence diagram. lanes "A|B|C"; step "0>1 label :: note" or "@1 local note :: note" */
    const seq = (name, title, lanes, steps, o = {}) => {
        register(name, title, steps, (list, extra) => {
            const names = (extra[0] || lanes).split("|");
            const gap = o.gap || 210;
            const L = names.map((label, i) => ({ x: 94 + i * gap, label: label.trim() }));
            const W = 188 + (names.length - 1) * gap;
            const H = 104 + list.length * 32;
            const rows = list.map((s) => split(s)[0]);
            return (_, i) => {
                const msgs = [];
                const marks = [];
                rows.slice(0, i + 1).forEach((r, k) => {
                    const y = 92 + k * 32;
                    const m = r.match(/^(\d)>(\d)([!+*?]?)\s*(.*)$/);
                    if (m) msgs.push({ from: +m[1], to: +m[2], y, text: m[4], state: k === i ? "e-act" : m[3] === "!" ? "e-idle" : "e-done" });
                    const a = r.match(/^@(\d)\s+(.*)$/);
                    if (a) marks.push({ x: L[+a[1]].x, y, text: a[2] });
                });
                return seqHTML(W, H, L, msgs, marks);
            };
        });
        VIZ[name].legend = [["lg-act", "this step"], ["lg-done", "already happened"]];
    };

    /* Labelled rows of chips: "Queue: j1 j2* | Worker: j0+" */
    const rows = (name, title, steps, legend) =>
        register(name, title, steps, () => (toks) =>
            stackHTML(...toks.split("|").map((r) => {
                const i = r.indexOf(":");
                const chips = r.slice(i + 1).trim().split(/\s+/).filter(Boolean).map((t) => {
                    const [text, s] = mark(t);
                    return { t: sp(text), c: s ? `is-${s}` : "" };
                });
                return rowHTML(sp(r.slice(0, i).trim()), chips.length ? chips : [{ t: "empty", c: "is-ghost" }]);
            })), legend);

    /* Labelled horizontal bars on one shared scale: "p50=20* p99=900!" */
    const bars = (name, title, steps, legend, unit = "") =>
        register(name, title, steps, (list) => {
            const parse = (s) => split(s)[0].split(/\s+/).filter(Boolean).map((t) => {
                const [body, st] = mark(t);
                const i = body.lastIndexOf("=");
                return { label: sp(body.slice(0, i)), v: Number(body.slice(i + 1)), st };
            });
            const max = Math.max(...list.flatMap((s) => parse(s).map((b) => b.v)), 1);
            return (toks) => {
                const bs = parse(`${toks} ::`);
                const left = Math.max(...bs.map((b) => b.label.length)) * 7.4 + 22;
                let s = "";
                bs.forEach((b, i) => {
                    const y = 12 + i * 36;
                    const w = Math.max(3, (b.v / max) * 330);
                    s += capHTML(left - 8, y + 14, b.label, "end");
                    s += `<rect x="${left}" y="${y}" width="${w.toFixed(1)}" height="24" rx="5" class="n-${b.st || "idle"}" stroke-width="2"/>`;
                    s += capHTML(left + w + 8, y + 14, `${b.v.toLocaleString("en-US")}${unit}`, "start");
                });
                return svgHTML(left + 440, 18 + bs.length * 36, s);
            };
        }, legend);

    /* Text grid: rows split by ";", cells by ",", first row is the header */
    const grid = (name, title, steps, legend) =>
        register(name, title, steps, () => (toks) => {
            const marks = {};
            const data = toks.split(";").map((r, y) => r.split(",").map((c, x) => {
                const [text, s] = y === 0 ? [c.trim(), ""] : mark(c.trim());
                if (y === 0) marks[`${y},${x}`] = "is-head";
                else if (s && s !== "ghost") marks[`${y},${x}`] = `is-${s}`;
                return sp(text);
            }));
            return dataGridHTML(data, marks);
        }, legend, (t) => t.split(";").slice(1).join(",").split(",").map((c) => c.trim()));

    flow("ws-trust-boundary", "One request crosses the trust boundary", "u:Visitor@0,0.6 b:Browser@1.2,0.6 c:Check@2.5,0.6 s:Server_code@3.75,0.6 d:Database@3.75,1.9 x:Attacker@0,1.9", "u>b b>c c>s s>d x>c", [
        "u b c s d x~ :: Left of **Check** nothing is under your control. Right of it, everything should be.",
        "u* u>b* b* b=form_checks_OK c s d x~ :: A friendly visitor fills in the form. The checks in the browser help with typos.",
        "b+ b>c* c* c=who?_what?_range? s d x~ u :: The request crosses the boundary. The server checks it again, from zero.",
        "c+ c>s* s* s=quantity_=_2 d x~ u b+ :: The values passed. Now server code may use them.",
        "s+ s>d* d* c+ x~ u b+ :: The database is reached only through checked code.",
        "x! x>c* c=quantity_=_-3 u b s d :: An attacker needs no browser and no form. A script sends the request directly.",
        "x! c! c=400_refused s d u b :: The same check stops it, because it stands on the server side of the line.",
        "x! c+ s+ d+ u b :: !!Checks in the browser are for comfort. Checks at the boundary are for security. You need both, and only the second one counts.",
    ], { px: 175, legend: "now|safe|attacker / refused" });

    rows("q-choices-facts", "Sort the fields of the checkout request", [
        "request: item quantity price userId isAdmin coupon | choices: | facts: :: Six fields arrive. For each one ask: may the user decide this?",
        "request: price userId isAdmin coupon | choices: item+ quantity* | facts: :: Item and quantity are real choices. Quantity still needs a range.",
        "request: price userId isAdmin | choices: item+ quantity+ coupon+ | facts: :: The coupon code is a choice too. If it is valid is a fact.",
        "request: userId isAdmin | choices: item+ quantity+ coupon+ | facts: price! :: The price is a fact. The browser's number is ignored.",
        "request: | choices: item+ quantity+ coupon+ | facts: price! userId! isAdmin! :: Who you are and what you may do are facts as well.",
        "server_looks_up: price=45+ userId=7+ isAdmin=false+ | choices: item+ quantity+ coupon+ :: The server takes all facts from its own tables and the session.",
        "result: total_=_45_x_2+ | choices: item+ quantity+ :: !!Take choices from the request and facts from your own data. Then a lie has nowhere to go.",
    ], "looking at it|accepted|never taken from the request");

    seq("ws-http-tamper", "The same request, written by someone else", "Browser|Attacker tool|Server", [
        "0>2 POST /buy {qty: 1} :: The browser sends what your form allows: a quantity from 1 to 10.",
        "2>0 200 OK :: Everything is normal.",
        "1>2 POST /buy {qty: -5} :: A tool sends the same request with `-5`. Your form never ran.",
        "2>1 200 OK (oops) :: Without a check on the server, the shop now owes the attacker money.",
        "1>2 X-Role: admin :: Next idea: a header that the server might believe.",
        "@2 checks every value :: Now the server validates all input and ignores the header.",
        "2>1 400 / 403 :: Both tricks stop working.",
        "0>2 POST /buy {qty: 2} :: Friendly users notice nothing.",
        "2>0 200 OK :: !!A request is a text that anybody can write. The server must judge the text, not guess the sender.",
    ], { gap: 220 });

    flow("q-signed-header", "Who wrote this header?", "c:Colleague@0,1.8 u:Ann@0,0.4 p:Login_proxy@1.4,0.4 a:App@3,0.4", "u>p p>a c>a", {
        believe: ["Believe the header", [
            "u* u>p* p a c :: Ann logs in at the proxy.",
            "p* p>a* a u+ a=X-User:_ann c :: The proxy adds `X-User: ann` and forwards the request.",
            "a+ a=hello_ann p+ u+ c :: The app believes the header. Correct so far.",
            "c! c>a* a a=X-User:_root u p :: The colleague calls port 3000 directly and writes the header by hand.",
            "c! a! a=hello_root u p :: !!Both headers look the same to the app. Text without proof is not an identity.",
        ]],
        sign: ["Signed header", [
            "u+ p* p=signs_with_key a c :: The proxy signs `ann|time` with a secret key.",
            "p+ p>a* a* a=checks_signature u+ c :: The app calculates the signature again and compares.",
            "a+ a=hello_ann p+ u+ c :: It fits. Only someone with the key could have made it.",
            "c! c>a* a* a=X-User:_root u p :: The colleague writes `root` but has no key.",
            "c! a+ a=401_bad_signature u p :: The signature does not fit the new name.",
            "c! c>a* a+ a=401_too_old u p :: Copying an old, valid header fails as well, because the time is part of the signature.",
            "a+ p+ u+ c! :: !!A signature turns a claim into proof. Closing the port for everyone but the proxy adds a second layer.",
        ]],
    }, { px: 190 });

    seq("ws-tls-handshake", "TLS 1.3 in one round trip", "Browser|Someone on the network|Server", [
        "0>2 hello + my key half :: The browser starts and sends its half of the key exchange.",
        "@1 sees a random number :: A listener sees the half, but a half is useless alone.",
        "2>0 my key half + certificate :: The server answers with its half, its certificate and a signature.",
        "@0 checks name, date, signer :: Is the name `shop.example`? Not expired? Signed by a known authority?",
        "@0 both compute the same key :: Both sides mix the two halves and get the same secret. It never travelled.",
        "0>2 GET /account (encrypted) :: The first real request is already inside the tunnel.",
        "@1 sees only noise + size :: The listener sees how much data flows, not what it says.",
        "1>2 changes one byte! :: What if the listener changes something?",
        "@2 integrity check fails :: The receiver notices it at once and closes the connection.",
        "2>0 200 OK (encrypted) :: !!TLS gives secrecy, proof of the server's name, and an alarm for changes. It says nothing about bugs in the app behind it.",
    ], { gap: 230 });

    rows("q-hsts-gap", "When can the café Wi-Fi trick the user?", {
        redirect: ["Redirect only", [
            "visit_1: http* | network: safe+ | result: 301_to_https+ :: At home, the redirect works.",
            "visit_2: http* | network: attacker! | result: fake_page! :: In the café, the attacker answers the unprotected first request.",
            "visit_3: http* | network: attacker! | result: fake_page! :: And again. The browser has learned nothing.",
            "gap: every_visit! :: !!With only a redirect, each visit begins with one request that anybody can answer.",
        ]],
        hsts: ["HSTS", [
            "visit_1: http* | network: safe+ | memory: only_https_for_1_year+ :: The first safe visit brings the HSTS header.",
            "visit_2: https+ | network: attacker! | memory: only_https+ :: The browser changes `http` to `https` by itself, before sending anything.",
            "visit_3: https+ | network: attacker! | memory: only_https+ :: The attacker has no valid certificate, so there is no fake page.",
            "gap: only_the_very_first_visit? :: !!HSTS shrinks the gap from every visit to the first one.",
        ]],
        preload: ["HSTS + preload", [
            "browser_ships_with: shop.example+ bank.example+ :: Your domain is on a list inside the browser.",
            "visit_1: https+ | network: attacker! :: Even the very first visit uses HTTPS.",
            "visit_2: https+ | network: attacker! :: And all others too.",
            "gap: none+ | price: hard_to_undo? :: !!Preload closes the gap completely. Do it when every subdomain has HTTPS, because leaving the list takes months.",
        ]],
    }, "request|safe|attack|careful");

    flow("ws-sop", "What blog.example may do to bank.example", "g:Blog_script@0,0.9 w:Browser@1.6,0.9 k:Bank_server@3.3,0.9 r:Bank_answer@1.6,2.2", "g>w w>k k>r r>g", [
        "g w=you_are_logged_in k r~ k>r~ r>g~ :: You are logged in at the bank. In another tab, a blog runs its script.",
        "g* g>w* w k r~ k>r~ r>g~ :: The blog calls `fetch(\"https://bank.example/balance\")`.",
        "w* w>k* g k r~ k>r~ r>g~ :: The browser **sends** the request. Sending is allowed.",
        "k* k>r* r=1200_EUR w g r>g~ :: The bank answers. The answer reaches the browser ...",
        "r! r>g* g! w* w=origins_differ k :: ... and stops there. The origins differ, so the script cannot **read** it.",
        "g* w=form_POST_/transfer g>w* w>k* k r~ k>r~ r>g~ :: A form post is worse: it needs no reading. The request itself is the attack.",
        "k! k=data_changed? w g r~ k>r~ r>g~ :: The SOP does not stop it. That is the job of `SameSite` cookies and CSRF checks.",
        "g w+ k+ r+ k>r~ r>g~ :: !!The same-origin policy blocks reading, not sending. Ask both questions separately.",
    ], { px: 185, legend: "now|ok|blocked / danger" });

    grid("q-parse-url", "Which host does the browser really open?", [
        "input,startsWith check,real host; https://shop.example/pay,?,?; https://shop.example.evil.com,?,?; https://shop.example@evil.com,?,?; //evil.com,?,? :: Four values for `?next=`. The check looks for the text `https://shop.example` at the start.",
        "input,startsWith check,real host; https://shop.example/pay,passes+,shop.example+; https://shop.example.evil.com,?,?; https://shop.example@evil.com,?,?; //evil.com,?,? :: The honest one passes, and it is ours.",
        "input,startsWith check,real host; https://shop.example/pay,passes+,shop.example+; https://shop.example.evil.com,passes*,evil.com!; https://shop.example@evil.com,?,?; //evil.com,?,? :: Our name is only a subdomain of evil.com here. The check does not notice.",
        "input,startsWith check,real host; https://shop.example/pay,passes+,shop.example+; https://shop.example.evil.com,passes*,evil.com!; https://shop.example@evil.com,passes*,evil.com!; //evil.com,?,? :: Everything before `@` is a user name, not a host.",
        "input,startsWith check,real host; https://shop.example/pay,passes+,shop.example+; https://shop.example.evil.com,passes*,evil.com!; https://shop.example@evil.com,passes*,evil.com!; //evil.com,refused+,evil.com! :: Two slashes mean \"same scheme, other host\". A check that allows every path starting with `/` lets it through.",
        "input,origin check,real host; https://shop.example/pay,allowed+,shop.example+; https://shop.example.evil.com,refused+,evil.com; https://shop.example@evil.com,refused+,evil.com; //evil.com,refused+,evil.com :: Parse first, and compare the origin. All four answers are right.",
        "input,origin check,real host; https://shop.example/pay,allowed+,shop.example+; https://shop.example.evil.com,refused+,evil.com; https://shop.example@evil.com,refused+,evil.com; //evil.com,refused+,evil.com :: !!A URL is a structure, not a text. Let a parser take it apart before you decide.",
    ], "tricked|correct|foreign host");

    grid("ws-cookie-flags", "One attribute at a time", [
        "threat,Secure,HttpOnly,SameSite,result; Wi-Fi listener,-,-,-,stolen!; XSS script,-,-,-,stolen!; foreign form,-,-,-,sent! :: A cookie without any attribute. Three threats, and all three succeed.",
        "threat,Secure,HttpOnly,SameSite,result; Wi-Fi listener,yes+,-,-,never on HTTP+; XSS script,yes,-,-,stolen!; foreign form,yes,-,-,sent! :: `Secure`: the cookie no longer travels over plain HTTP.",
        "threat,Secure,HttpOnly,SameSite,result; Wi-Fi listener,yes+,yes,-,never on HTTP+; XSS script,yes,yes+,-,cannot read it+; foreign form,yes,yes,-,sent! :: `HttpOnly`: `document.cookie` does not show it any more.",
        "threat,Secure,HttpOnly,SameSite,result; Wi-Fi listener,yes+,yes,Lax,never on HTTP+; XSS script,yes,yes+,Lax,cannot read it+; foreign form,yes,yes,Lax+,not sent+ :: `SameSite=Lax`: a form on another site is sent without the cookie.",
        "threat,Secure,HttpOnly,SameSite,result; XSS script,yes,yes*,Lax,acts as the user! :: One warning remains: an XSS script cannot *read* the cookie, but it can still send requests from inside your page.",
        "threat,Secure,HttpOnly,SameSite,result; Wi-Fi listener,yes+,yes,Lax,safe+; XSS script,yes,yes+,Lax,fix the XSS too*; foreign form,yes,yes,Lax+,safe+ :: !!Each attribute closes one door. Use all three, and add the `__Host-` prefix for the subdomain door.",
    ], "careful|protected|attack works");

    rows("q-cookie-role", "Three ways to remember a role", {
        plain: ["Plain cookie", [
            "cookie: role=user | server: believes_it :: The role itself is in the cookie.",
            "cookie: role=admin! | server: believes_it :: The user opens the developer tools and changes it.",
            "cookie: role=admin! | server: welcome,_admin! :: The server has no way to notice.",
            "lesson: cookies_are_input! :: !!A plain cookie is a form field with another name. Never store a decision in it.",
        ]],
        signed: ["Signed cookie", [
            "cookie: role=user sig(k3y)+ | server: signature_fits+ :: The server signs the value when it creates it.",
            "cookie: role=admin! sig(k3y) | server: checks* :: The user changes the value but cannot make a new signature.",
            "cookie: role=admin! sig(k3y)! | server: does_not_fit+ rejected+ :: The old signature does not fit the new value.",
            "cookie: role=user_(old)? sig(k3y)+ | server: still_accepted? :: A weak point: yesterday's real cookie still works, even if the role was taken away.",
            "lesson: cannot_be_forged+ cannot_be_recalled? :: !!Signing needs no table. The price is that you cannot take a cookie back before it expires.",
        ]],
        id: ["Random id", [
            "cookie: id=Zk3v...+ | table: Zk3v_is_ann,_user :: The cookie is only a number. The facts stay on the server.",
            "cookie: id=1! | table: no_such_id+ :: Guessing does not work with 256 random bits.",
            "cookie: id=Zk3v...+ | table: Zk3v_is_ann,_admin* :: You change the role in one place, and it counts at once.",
            "cookie: id=Zk3v...! | table: deleted+ :: Logout deletes the row. The number is worthless now.",
            "lesson: full_control+ one_lookup? :: !!A random id costs one lookup and gives you full control. It is the best start for most apps.",
        ]],
    }, "now|ok|attack|weak point");

    seq("ws-cors-preflight", "A page at app.example saves an order at api.example", "Page script|Browser|API", [
        "0>1 fetch PUT /orders/5 :: The script wants to send JSON with `PUT` to another origin.",
        "@1 not a simple request :: The browser does not send it yet.",
        "1>2 OPTIONS, may app.example PUT? :: It asks first. This question is the preflight.",
        "@2 looks at its list :: The API compares the origin with its exact list.",
        "2>1 yes: app.example, PUT :: The answer names the origin and the method.",
        "1>2 PUT /orders/5 :: Only now does the real request leave.",
        "2>1 200 + Allow-Origin :: The answer carries the CORS header again.",
        "1>0 the script may read it :: !!The server writes the rules and the browser applies them. Without the header, the last step would not happen.",
    ], { gap: 230 });

    grid("q-cors-debug", "Compare the question with the answer", [
        "check,page needs,server allows,ok?; origin,https://app.example,https://app.example/,?; method,PUT,GET POST,?; header,content-type,(none),? :: The browser compares three things. We do the same.",
        "check,page needs,server allows,ok?; origin,https://app.example,https://app.example/,no!; method,PUT,GET POST,?; header,content-type,(none),? :: One slash too many. Origins are compared letter by letter.",
        "check,page needs,server allows,ok?; origin,https://app.example,https://app.example/,no!; method,PUT,GET POST,no!; header,content-type,(none),? :: `PUT` is not in the list.",
        "check,page needs,server allows,ok?; origin,https://app.example,https://app.example/,no!; method,PUT,GET POST,no!; header,content-type,(none),no! :: JSON needs the header `content-type` to be allowed.",
        "check,page needs,server allows,ok?; origin,https://app.example,https://app.example,yes+; method,PUT,GET PUT,yes+; header,content-type,content-type,yes+ :: !!Three small repairs, and nothing is wider than needed. Reading beats \"allow all\".",
    ], "now|fits|does not fit");

    rows("ws-headers", "Adding one header at a time", [
        "headers: none! | open: http_visits! guessed_types! any_script! any_frame! :: A new site without security headers.",
        "headers: HSTS* | open: guessed_types! any_script! any_frame! | closed: http_visits+ :: HSTS keeps the browser on HTTPS.",
        "headers: HSTS+ nosniff* | open: any_script! any_frame! | closed: http_visits+ guessed_types+ :: `nosniff`: a text file is never treated as a script.",
        "headers: HSTS+ nosniff+ CSP* | open: any_frame! | closed: http_visits+ guessed_types+ unknown_scripts+ :: The CSP says where scripts may come from.",
        "headers: HSTS+ nosniff+ CSP_+_frame-ancestors* | open: | closed: http_visits+ guessed_types+ unknown_scripts+ foreign_frames+ :: `frame-ancestors` decides who may embed the page.",
        "new_page: added_in_March* | headers: all_of_them+ :: Because the headers are set in one place, a new page has them from birth.",
        "result: one_place+ every_page+ :: !!A few lines in one place change the default for the whole site.",
    ], "added now|protected|open");

    rows("q-header-exception", "The partner needs one page in a frame", {
        remove: ["Remove everywhere", [
            "/account: none+ | /widget: none? | /new: none+ :: All pages forbid frames. The partner's page stays empty.",
            "/account: any_site! | /widget: any_site | /new: any_site! :: The header is removed. The widget works.",
            "/account: any_site! | who_knows_why: nobody! :: The account page is open as well, and nobody wrote down the reason.",
            "result: one_wish_opened_everything! :: !!Never change a default to serve one page.",
        ]],
        name: ["Named exception", [
            "/account: none+ | /widget: none? | /new: none+ :: The same start.",
            "/account: none+ | /widget: partner.example* | /new: none+ :: Only `/widget` changes, and only for one origin.",
            "/widget: partner.example+ | reason: partner_shows_our_widget+ :: The reason stands next to the rule.",
            "result: one_page+ one_origin+ one_reason+ :: !!A small, written exception keeps the default strong.",
        ]],
    }, "changed|strict|open|does not work yet");

    rows("ws-secret-ladder", "Where does the key live?", [
        "place: source_code! | who_can_read: every_clone_for_ever! | after_a_leak: rewrite_and_replace! :: Step 0: the key stands in the code.",
        "place: .env_/_environment* | who_can_read: the_server? | after_a_leak: replace_by_hand? :: Step 1: out of the repository. Already much better.",
        "place: secret_store+ | who_can_read: named_apps+ | after_a_leak: replace_in_one_place+ :: Step 2: encrypted, with access rules.",
        "place: secret_store+ | log: app_A_read_it_at_9:02+ :: The store also writes down who read what.",
        "place: nothing_stored+ | credential: valid_for_15_minutes+ :: Step 3: the platform knows the program and gives it a short-lived credential.",
        "place: nothing_stored+ | after_a_leak: worthless_soon+ :: !!Each step makes the group of readers smaller and the life of the secret shorter.",
    ], "now|good|bad|so-so");

    rows("q-leaked-key", "Two reactions to a leaked key", {
        del: ["Delete the line", [
            "10.00: key_pushed! | old_key: works! :: The key is public.",
            "10.10: line_deleted* | old_key: works! | git_history: key! :: The newest version is clean. The history is not.",
            "10.30: somebody_uses_it! | old_key: works! :: Anyone who copied it can still use it.",
            "result: looks_clean? still_open! :: !!Deleting the line changes the picture, not the lock.",
        ]],
        rot: ["Replace the key", [
            "10.00: key_pushed! | old_key: works! :: The same mistake.",
            "10.10: new_key_created* | old_key: works? | app: uses_new_key* :: A new key goes to the app first, so nothing breaks.",
            "10.12: old_key_off* | old_key: worthless+ :: From now on, the leaked text is only text.",
            "10.30: read_the_log* | was_it_used: no+ :: Then you check what happened in those twelve minutes.",
            "11.00: clean_history+ scanner_added+ :: Tidying up comes last, together with a scanner for next time.",
            "result: 12_minutes_of_risk+ :: !!Change the lock first. Everything else can wait.",
        ]],
    }, "now|safe|danger|so-so");

    rows("q-log-fields", "A new field appears: pin", {
        hide: ["Hide known names", [
            "request: user password path | hide_list: password :: Today the list is complete.",
            "log: user+ [hidden]+ path+ :: The password is replaced.",
            "request: user password path pin* | hide_list: password :: Next month, a new field arrives.",
            "log: user+ [hidden]+ path+ pin=1234! :: !!A list of bad names is always one step behind.",
        ]],
        pick: ["Pick useful fields", [
            "request: user password path | pick_list: user path :: You name what you want to see.",
            "log: user+ path+ :: Nothing else is written.",
            "request: user password path pin* | pick_list: user path :: The new field arrives.",
            "log: user+ path+ :: !!It never reaches the log. With a list of allowed things, forgetting is harmless.",
        ]],
    }, "new|fine|leaked");

    flow("ws-basic-recap", "One request, eight protections", "b:Browser@0,0.8 t:HTTPS@1.2,0.8 s:Server@2.5,0.8 k:Secret_store@3.9,0 d:Database@3.9,1.6 o:Other_origin@0,2.1", "b>t t>s s>k s>d o>b s>b", [
        "b* b=sends_a_request t s k d o s>b~ :: A user clicks. What protects this request?",
        "b+ b>t* t* t=HSTS s k d o s>b~ :: HTTPS hides it on the road, and HSTS makes sure of it.",
        "t+ t>s* s* s=checks_every_value k d o b s>b~ :: The server treats every value as a claim.",
        "s* s>k* k* k=key_for_the_database d o b t s>b~ :: The database password comes from the store, not from the code.",
        "k+ s>d* d* s+ o b t s>b~ :: Data is read by checked code only.",
        "s>b* b* b=headers_+_cookie_flags s+ k+ d+ t+ o :: The answer carries strict headers and a well-protected cookie.",
        "o! o>b! o=wants_to_read b=CORS:_not_listed s+ k+ d+ t+ :: Another origin wants to read it. It is not on the list.",
        "b+ t+ s+ k+ d+ o :: !!Each layer is simple. Together they cover the road, the server, the browser and the secrets.",
    ], { px: 165, legend: "now|protected|refused" });

    seq("ws-csp-nonce", "A new random word for every page", "Server|Browser|Unknown script", [
        "@0 picks nonce = r7Qx :: For each response, the server creates a new random word.",
        "0>1 CSP: nonce-r7Qx + page :: The word is in the header and on the server's own script tags.",
        "@1 script nonce=r7Qx: runs :: The browser compares: the word fits.",
        "2>1 script without a nonce :: Somehow a foreign script got into the page.",
        "@1 blocked :: It has no word, so it does not run.",
        "1>0 report: script blocked :: The browser tells you about it. Now you can repair the real mistake.",
        "0>1 next page: nonce-M2kz :: The next page has another word. An old one is worthless.",
        "@1 only marked scripts run :: !!The browser does not guess what is evil. It runs only what you marked.",
    ], { gap: 230 });

    rows("q-csp-rollout", "From no policy to a strict one", [
        "week_1: Report-Only* | reports: 1200! | broken_pages: 0+ :: The policy is active, but only reports.",
        "week_2: group_the_reports* | inline_scripts: 900! extensions: 200~ chat: 100? :: Three groups explain everything.",
        "week_3: inline_scripts_get_a_nonce* | reports: 300? | broken_pages: 0+ :: The largest group first.",
        "week_4: chat_loaded_by_our_own_script* | reports: 200~ :: With `strict-dynamic`, a script that is loaded by a trusted one is allowed.",
        "week_5: enforce+ | reports: only_extensions~ | broken_pages: 0+ :: Now the header blocks for real.",
        "later: new_page_with_a_mistake? | report: next_morning+ :: !!Measure, repair, enforce. The reports stay on and watch over the future.",
    ], "now|good|problem|to do");

    flow("ws-trusted-types", "One checked door instead of many", "a:Comment@0,0 b:Search@0,1.2 c:Profile@0,2.4 p:Policy@1.7,1.2 h:innerHTML@3.3,1.2", "a>p b>p c>p p>h a>h c>h", [
        "a b c h a>h* c>h* p a>p~ b>p~ c>p~ p>h~ :: Many parts of the app write strings directly into the page.",
        "a b c h? h=which_ones_are_safe? a>h* c>h* p a>p~ b>p~ c>p~ p>h~ :: A review has to read every single place.",
        "a! a>h! h* h=plain_text_refused p b c a>p~ b>p~ c>p~ p>h~ c>h~ :: Trusted Types are on: a plain string causes an error.",
        "a* a>p* p* p=cleans_the_text h b c a>h~ c>h~ b>p~ c>p~ p>h~ :: The text goes through the policy instead.",
        "p+ p>h* h+ h=safe_object a+ b c a>h~ c>h~ b>p~ c>p~ :: The policy returns a special object, and that is accepted.",
        "b* c* b>p* c>p* p+ h+ p>h a a>h~ c>h~ :: All other parts use the same door.",
        "p* p=review_this_one a+ b+ c+ h+ p>h a>p b>p c>p a>h~ c>h~ :: !!You review one function instead of a hundred places, and the browser makes sure that nobody goes around it.",
    ], { px: 180, legend: "now|safe|refused|unclear" });

    rows("q-escape-when", "When do you escape?", {
        store: ["When storing", [
            "input: Tom_&_Jerry | database: Tom_&amp;_Jerry! :: The text is escaped before it is stored.",
            "database: Tom_&amp;_Jerry! | email: Tom_&amp;_Jerry! :: A plain text email shows the strange letters.",
            "database: Tom_&amp;_Jerry! | page: Tom_&amp;amp;_Jerry! :: The page template escapes again. Now it is wrong twice.",
            "result: damaged_data! :: !!The database cannot know where the text will be used. So it should keep the original.",
        ]],
        show: ["When showing", [
            "input: Tom_&_Jerry | database: Tom_&_Jerry+ :: The original is stored.",
            "database: Tom_&_Jerry+ | page: escape_for_HTML* :: The page uses the rule for HTML.",
            "database: Tom_&_Jerry+ | email: no_change_needed* :: The plain text email needs none.",
            "database: Tom_&_Jerry+ | link: escape_for_URL* :: A link uses the rule for URLs.",
            "result: right_everywhere+ :: !!Store the truth, and escape at the last moment, with the rule of the place where it lands.",
        ]],
    }, "now|right|wrong");

    grid("ws-fetch-metadata", "Four requests reach POST /orders", [
        "started by,Sec-Fetch-Site,decision; our own page,?,?; another website,?,?; old browser,?,?; unknown tool,?,? :: The server wants writes only from its own pages.",
        "started by,Sec-Fetch-Site,decision; our own page,same-origin+,allowed+; another website,?,?; old browser,?,?; unknown tool,?,? :: Our page: the browser itself says `same-origin`.",
        "started by,Sec-Fetch-Site,decision; our own page,same-origin+,allowed+; another website,cross-site!,refused!; old browser,?,?; unknown tool,?,? :: Another website cannot fake this header, because scripts may not set it.",
        "started by,Sec-Fetch-Site,decision; our own page,same-origin+,allowed+; another website,cross-site!,refused!; old browser,(none),check Origin*; unknown tool,?,? :: An old browser does not send it. Then the `Origin` header decides.",
        "started by,Sec-Fetch-Site,decision; our own page,same-origin+,allowed+; another website,cross-site!,refused!; old browser,(none),allowed+; unknown tool,(none) no Origin,refused! :: Neither header is there: the answer is no. That is failing closed.",
        "started by,Sec-Fetch-Site,decision; our own page,same-origin+,allowed+; another website,cross-site!,refused!; old browser,(none),allowed+; webhook,own route,signature* :: !!One rule covers all routes. Partners get a route of their own with their own proof.",
    ], "now|allowed|refused");

    rows("q-watch-refuse", "Two weeks of watching", [
        "mode: watch* | /orders_(own): 200+ | /orders_(cross): 200? :: The rule only writes a line in the log.",
        "log: /orders_12x? /payment/callback_300x? :: After two weeks you see who comes from outside.",
        "/payment/callback: real_partner* | exception: named+ :: 300 times: that is the payment company. It gets an exception.",
        "/orders: nobody_we_know! :: 12 times: no partner, no reason.",
        "mode: refuse* | /orders_(own): 200+ | /orders_(cross): 403! | /payment/callback: 200+ :: Now the rule refuses.",
        "surprises: none+ :: !!Watch first, name the exceptions, then refuse. The plan works for every new rule.",
    ], "now|fine|refused|unknown");

    flow("ws-stride", "Six questions for a photo upload", "u:User@0,0.8 a:API@1.4,0.8 s:Storage@2.8,0.8 o:Other_users@4.1,0.8 l:Log@1.4,2", "u>a a>s s>o a>l", [
        "u a s o l :: Start with the drawing. Every arrow is a place for questions.",
        "u* u>a* u=really_Ann? a s o l :: **S**poofing: is it really Ann who sends the photo?",
        "a* u>a* a=is_it_an_image? u s o l :: **T**ampering: could the file be something else?",
        "l* a>l* l=who,_when u a s o :: **R**epudiation: can we show later who uploaded it?",
        "s* s>o* o=who_may_see_it? u a l :: **I**nformation disclosure: is the photo public, or only for friends?",
        "a* a=10,000_uploads? u>a* u s o l :: **D**enial of service: what if one user sends thousands?",
        "a* s* a>s* s=whose_folder? u o l :: **E**levation of privilege: can Ann replace the photo of Bob?",
        "u+ a+ s+ o+ l+ a=5_MB,_images_only s=own_folder l=yes :: !!Six questions, and the answers are requirements now. No line of code was needed.",
    ], { px: 165, legend: "asked now|answered" });

    rows("q-share-link", "The life of a shared link", [
        "create: /share/125! | threat: guess_126? :: A number that counts up can be guessed.",
        "create: 24_random_bytes+ | threat: solved+ :: A long random token cannot.",
        "send: by_email* | threat: forwarded? :: The link may travel further than planned.",
        "use: opened_3_times* | owner_sees_it: yes+ :: The owner can see how often it was used.",
        "end: after_7_days+ | owner_can_stop_it: any_time+ :: It ends by itself, and earlier if the owner wants.",
        "after_the_end: 404+ | same_answer: ended_/_stopped_/_never_existed+ :: A stranger learns nothing from the answer.",
        "rest: whoever_has_it_can_read? | decision: accepted_by_Ann+ :: !!Create, send, use, end. Walk through the life of a thing and the threats show themselves.",
    ], "now|solved|threat|open");

    flow("ws-lockfile", "Installing with a lockfile", "d:Developer@0,0.6 l:Lockfile@1.5,0.6 r:Registry@1.5,1.9 c:Pipeline@3.1,0.6 a:App@4.4,0.6", "d>l l>c r>c c>a", [
        "d* d>l* l* l=1.3.0_+_hash r c a :: A developer adds a package. The lockfile stores the version **and** the hash.",
        "l+ l>c* c* c=npm_ci d r a :: The pipeline reads the lockfile. It chooses nothing by itself.",
        "r* r>c* c* c=compare_the_hash l+ d a :: The registry sends the file, and the hash is calculated again.",
        "c+ c>a* a+ l+ r+ d :: It fits. The app is built with exactly the reviewed package.",
        "r! r=file_was_swapped r>c* c l+ d a :: Another day: the same version, but different content.",
        "c! c=STOP:_hash_differs r! l+ d a :: The hash does not fit, and the build stops.",
        "l* l=change_=_review d* d>l* r c a+ :: A new version changes the lockfile, so a person sees it in the review.",
        "l+ c+ a+ d+ r :: !!The lockfile turns \"whatever is newest today\" into \"exactly what we looked at\".",
    ], { px: 160, legend: "now|fits|does not fit" });

    rows("q-update-or-wait", "Two dangers on the scale", [
        "A_design_library: new:_1_hour? | old_version: no_known_hole+ :: The old version is fine. The new one is unknown.",
        "A_design_library: wait+ | cost: old_colours_for_3_days+ :: Waiting costs nothing.",
        "B_web_server: new:_1_hour? | old_version: attacked_today! :: Here the old version is the greater danger.",
        "B_web_server: read_test_update+ | today: yes* :: Look at the change, test it, and take it today.",
        "C_date_library: 10_days_old+ | old_version: small_bugs? :: Many others have used it for ten days.",
        "C_date_library: with_the_next_batch+ :: !!Without a known hole, wait a few days. With one, move fast. The question is which version is the greater danger.",
    ], "now|fine|danger|unknown");

    flow("ws-pipeline", "Two jobs with a door between them", "p:Pull_request@0,0.6 t:Test_job@1.4,0.6 r:Review@2.75,0.6 d:Release_job@4.1,0.6 c:Cloud@4.1,1.9", "p>t t>r r>d d>c c>d", [
        "p* p=foreign_code? t r d c :: A change arrives, perhaps from a stranger.",
        "p+ p>t* t* t=no_secrets,_read-only r d c :: The test job runs it. There is nothing to steal here.",
        "t+ t>r* r* r=a_person_reads_it p+ d c :: The tests pass, and a person looks at the change.",
        "r+ r>d* d* d=only_main p+ t+ c :: Only merged code reaches the release job.",
        "d* d>c* c* c=who_are_you? r+ p+ t+ :: The release job has no stored key. It proves its identity to the cloud.",
        "c+ c>d* d* d=10-minute_credential r+ p+ t+ :: It gets a credential that is worthless ten minutes later.",
        "d+ c+ r+ t+ p+ :: !!Foreign code never meets a secret, and the only powerful credential lives for minutes.",
    ], { px: 165, legend: "now|done|danger|unknown" });

    rows("q-split-job", "One job becomes two", [
        "all-in-one: foreign_code! deploy_key! write_rights! :: All three dangers in one room.",
        "all-in-one: any_pull_request_can_read_the_key! :: A stranger's test could print the key. Nobody needs to approve anything.",
        "test: foreign_code? | release: deploy_key? write_rights? :: Split it: foreign code on one side, the key on the other.",
        "test: read-only+ no_secrets+ | release: only_main+ needs_approval+ :: Each job gets only what it needs.",
        "test: worst_case:_a_red_build+ | release: only_reviewed_code+ :: Now the worst case is harmless.",
        "rule: foreign_code never_meets a_secret :: !!You do not have to trust strangers. You only have to give their code an empty room.",
    ], "now|safe|danger|needs care");

    flow("ws-log-alert", "From an event to a person", "a:App@0,0.6 l:Log_store@1.5,0.6 r:Rule@2.9,0.6 p:Person@4.2,0.6 x:Server_disk@1.5,1.9", "a>l l>r r>p a>x", [
        "a* a=access_refused l r p x :: The app refuses a request and writes one event.",
        "a+ a>l* l* l=user_7,_invoice_991 r p x :: The event goes to another system at once.",
        "x! x=log_deleted l+ a r p a>x* :: Even if someone deletes the log on the server, the copy is safe.",
        "l+ l>r* r* r=1_in_a_minute a p x :: The rule counts. One refused request is normal.",
        "l+ l>r* r* r=20_in_a_minute a p x :: Twenty in a minute are not.",
        "r+ r>p* p* p=clear_task l+ a x :: Now a person gets a message that says what to do.",
        "p+ p=account_blocked r+ l+ a+ x :: They act within minutes instead of months.",
        "a+ l+ r+ p+ x :: !!Log many things, alert on few. Every alert must lead to an action.",
    ], { px: 160, legend: "now|done|lost" });

    rows("q-window", "Limit: 5 refusals in 60 seconds", [
        "ann: 0s* | in_window: 1 | alert: no+ :: Ann clicks a wrong link.",
        "ann: 0s~ 200s* | in_window: 1 | alert: no+ :: Three minutes later again. The first one has left the window.",
        "script: 1s* 2s* | in_window: 2 | alert: no+ :: Now a script starts to try numbers.",
        "script: 1s 2s 3s* 4s* | in_window: 4 | alert: no+ :: Four in four seconds. Still below the limit.",
        "script: 1s 2s 3s 4s 5s* | in_window: 5! | alert: YES! :: The fifth one reaches the limit. One alert goes out.",
        "script: 1s 2s 3s 4s 5s 6s* 7s* | in_window: 7! | alert: already_sent? :: More refusals follow, but nobody is called again.",
        "result: people_are_ignored+ scripts_are_seen+ :: !!A limit with a time window separates mistakes from patterns.",
    ], "new|quiet|alarm|held back");

    rows("q-hash-chain", "Every entry holds the one before it", [
        "1: ann_logs_in hash_A* :: The first hash is calculated from the text.",
        "1: ann_logs_in hash_A+ | 2: exports_500 hash(A_+_text)_=_B* :: The second one also contains hash A.",
        "1: ann_logs_in hash_A+ | 2: exports_500 hash_B+ | 3: logs_out hash(B_+_text)_=_C* :: And so on. Each entry holds on to the one before.",
        "2: exports_5! hash_B? | 3: logs_out hash_C :: Somebody changes 500 to 5.",
        "2: exports_5! hash_should_be_X! | 3: logs_out hash_C :: The text no longer fits its hash.",
        "2: exports_5! hash_X? | 3: logs_out hash_C! :: If they repair hash 2, then entry 3 no longer fits.",
        "other_account: newest_hash_=_C+ | log: does_not_match! :: They would have to rebuild everything, and the copy of the newest hash still gives them away.",
        "result: changes_are_visible+ :: !!A chain does not stop a change. It makes sure that nobody can hide it.",
    ], "calculated now|fits|changed|repaired by hand");

    rows("ws-fail-closed", "The permission service goes down", {
        open: ["Fail open", [
            "start: allowed_=_true? :: The program begins with a yes.",
            "ask: service_down! | allowed: true? :: The question fails, and nobody changes the value.",
            "catch: empty! | allowed: true! :: The error is swallowed.",
            "result: everybody_is_in! nobody_noticed! :: !!A fault became an open door, and the log is empty.",
        ]],
        closed: ["Fail closed", [
            "start: allowed_=_false+ :: The program begins with a no.",
            "ask: service_down! | allowed: false+ :: The question fails. The value is still no.",
            "catch: log_+_alert* | allowed: false+ :: The error is written down, and an alert rings.",
            "user: \"please_try_again,_id_a81f\"+ :: The user gets a short and honest message.",
            "result: nobody_is_in+ team_knows_it+ :: !!The same fault, but a safe state. Users wait for some minutes, and no data is lost.",
        ]],
    }, "now|safe|bad|risky");

    rows("q-transaction", "Ann pays Bob 50, and the program crashes", {
        two: ["Two updates", [
            "ann: 100 | bob: 0 | sum: 100+ :: The start.",
            "ann: 50* | bob: 0 | sum: 50? :: Step 1 is done and final.",
            "ann: 50 | bob: 0 | crash: here! :: The program stops before step 2.",
            "ann: 50! | bob: 0! | sum: 50! :: !!50 are gone. No line of code was wrong, only the plan for the bad day was missing.",
        ]],
        one: ["One transaction", [
            "ann: 100 | bob: 0 | sum: 100+ :: The same start, but with `BEGIN`.",
            "ann: 50? | bob: 0 | state: not_final? :: Step 1 is only a draft for now.",
            "ann: 50? | bob: 0 | crash: here! :: The program stops.",
            "ann: 100+ | bob: 0+ | state: ROLLBACK* :: The database throws the draft away.",
            "ann: 50+ | bob: 50+ | sum: 100+ :: On the second try, both steps become final together.",
            "rule: all_or_nothing+ :: !!A transaction decides beforehand what a crash means: nothing happened.",
        ]],
    }, "changed|correct|wrong|not final");

    flow("ws-incident", "The five phases", "p:Prepare@0,0.6 n:Notice@1.25,0.6 c:Contain@2.5,0.6 r:Recover@3.75,0.6 l:Learn@3.75,1.9", "p>n n>c c>r r>l l>p", [
        "p* p=plan,_backups n c r l :: Most of the work happens on a calm day.",
        "p+ p>n* n* n=09:14_alert c r l :: An alert rings. Is it real? How bad is it?",
        "n+ n>c* c* c=key_off,_account_closed p+ r l :: Stop the damage first. The cause can wait.",
        "c* c=copy_the_logs n+ p+ r l :: Save the evidence before you repair anything.",
        "c+ c>r* r* r=close_the_hole p+ n+ l :: Now close the hole ...",
        "r* r=clean_backup c+ p+ n+ l :: ... and restore from a backup that is older than the beginning.",
        "r+ r>l* l* l=why_was_it_possible? c+ p+ n+ :: Afterwards, ask about the system and not about the guilty person.",
        "l+ l>p* p* p=better_plan r+ c+ n+ :: !!The circle closes: every incident improves the preparation for the next one.",
    ], { px: 158, legend: "now|done" });

    rows("q-whys", "Two endings of the same report", {
        person: ["Stop at the person", [
            "fact: key_was_stolen! :: What happened.",
            "why: Tom_was_careless? :: The first explanation is a name.",
            "action: \"be_more_careful\"? | changed: nothing! :: The action changes no system.",
            "next_year: another_tired_person! :: !!The same thing will happen again, with another name.",
        ]],
        system: ["Go on to the system", [
            "fact: key_was_stolen! :: The same fact.",
            "why: it_was_in_a_script* :: First why.",
            "why: no_scanner_looked_at_old_files* :: Second why.",
            "why: the_key_lived_for_four_years* :: Third why. Now we are at things that we can build.",
            "action: scan_the_history+ keys_end_after_90_days+ :: Two actions that also work on a bad day.",
            "next_year: a_mistake_stays_small+ :: !!Keep asking until the answer is something you can change for everybody.",
        ]],
    }, "asked now|works|problem|weak");

    flow("ws-review-flow", "Six steps of a review", "a:1_Asset@0,0.3 d:2_Data_flow@1.5,0.3 c:3_Check@3,0.3 f:4_Default@3,1.7 x:5_Fix@1.5,1.7 t:6_Test@0,1.7", "a>d d>c c>f f>x x>t", [
        "a* a=order_data d c f x t :: What would hurt? Here: the orders of all customers.",
        "a+ a>d* d* d=app_>_API_>_DB c f x t :: Which way does the data take, and where are the borders?",
        "d+ d>c* c* c=who_may_read? a+ f x t :: Where is the decision made?",
        "c+ c>f* f* f=copies_any_Origin a+ d+ x t :: What happens if nobody thinks about it? Here the default is \"everyone\".",
        "f! f>x* x* x=exact_list a+ d+ c+ t :: The smallest strong fix.",
        "x+ x>t* t* t=it_is_refused a+ d+ c+ f+ :: A test for the \"no\".",
        "a+ d+ c+ f+ x+ t+ :: !!Six steps, always in the same order. The order helps you to see what is missing.",
    ], { px: 180, legend: "now|done|finding" });

    grid("q-case-study", "Five findings in the shop", [
        "area,today,risk,after; CORS,copies any Origin,?,-; pipeline,one job for all,?,-; cookie,no flags,?,-; CSP,none,?,-; errors,stack trace,?,- :: Five areas, one rule for each.",
        "area,today,risk,after; CORS,copies any Origin!,25*,-; pipeline,one job for all,?,-; cookie,no flags,?,-; CSP,none,?,-; errors,stack trace,?,- :: Every page in the world may read order data, with the cookie of the user.",
        "area,today,risk,after; CORS,copies any Origin!,25,-; pipeline,one job for all!,25*,-; cookie,no flags,?,-; CSP,none,?,-; errors,stack trace,?,- :: A stranger's pull request shares a room with the deploy key.",
        "area,today,risk,after; CORS,copies any Origin!,25,-; pipeline,one job for all!,25,-; cookie,no flags!,16*,-; CSP,none!,9*,-; errors,stack trace!,6*,- :: The other three are smaller but quick to repair.",
        "area,today,risk,after; CORS,copies any Origin,25,exact list+; pipeline,one job for all,25,two jobs+; cookie,no flags!,16,-; CSP,none!,9,-; errors,stack trace!,6,- :: Repair from the top.",
        "area,today,risk,after; CORS,copies any Origin,25,exact list+; pipeline,one job for all,25,two jobs+; cookie,no flags,16,all flags+; CSP,none,9,report-only+; errors,stack trace,6,id only+ :: !!Five small changes. None of them needed a new product, only a list and a fixed order.",
    ], "rated now|repaired|finding");

    rows("ws-layers", "A foreign text on its way through four walls", [
        "text: contains_a_script? | walls: escaping CSP HttpOnly alert :: Four walls, and none of them is perfect.",
        "text: stopped+ | walls: escaping+ CSP HttpOnly alert :: Usually the first wall is enough.",
        "text: passes! | walls: escaping_forgotten_here! CSP HttpOnly alert :: One day, someone forgets it in one place.",
        "text: stopped+ | walls: escaping! CSP+ HttpOnly alert :: The second wall does not know about the mistake, and it holds.",
        "text: passes! | walls: escaping! CSP_too_wide! HttpOnly+ alert* :: On a very bad day, two walls fail. The cookie still cannot be read ...",
        "text: noticed+ | walls: escaping! CSP! HttpOnly+ alert+ :: ... and you know about it within minutes.",
        "idea: different_walls+ different_holes+ :: !!Do not look for the perfect wall. Build several that fail for different reasons.",
    ], "now|holds|hole|unknown");

    rows("ws-pitfalls", "Eight mistakes, three roots", [
        "mistakes: check_in_browser! hidden_URL! | root: trust_in_the_client* :: Two mistakes with the same root: the client is believed.",
        "cure: decide_on_the_server+ :: The server decides, always.",
        "mistakes: copied_Origin! unsafe-inline! no_certificate_check! | root: \"make_the_error_go_away\"* :: Three mistakes come from removing an error message.",
        "cure: understand_the_message+ :: The message was the protection. Read it first.",
        "mistakes: one_key_for_all! empty_catch! secret_in_frontend! | root: only_the_good_day_was_planned* :: Three mistakes come from planning only the good day.",
        "cure: ask_\"what_if?\"+ :: What if it leaks, fails or is forgotten?",
        "roots: client* shortcut* good_day* :: !!You do not need to remember a hundred mistakes. Three roots are enough.",
    ], "root|cure|mistake");

    flow("ws-final-map", "The whole course on one page", "p:Plan@0,0.4 s:Supply@1.3,0.4 l:Pipeline@2.6,0.4 r:Server@3.9,0.4 b:Browser@3.9,1.8 o:Logs@2.6,1.8 i:Incident@1.3,1.8", "p>s s>l l>r r>b r>o o>i i>p", [
        "p* p=threat_model s l r b o i :: It begins with a drawing and a talk (topic 13).",
        "p+ p>s* s* s=lockfile l r b o i :: Foreign code comes in with exact versions (14).",
        "s+ s>l* l* l=two_jobs p+ r b o i :: The pipeline ships it without long-lived keys (15).",
        "l+ l>r* r* r=checks,_secrets p+ s+ b o i :: The server checks all values and fails closed (1, 2, 8, 17).",
        "r+ r>b* b* b=headers,_CSP p+ s+ l+ o i :: The browser enforces your rules (3 to 7, 10 to 12).",
        "r+ r>o* o* o=events_+_alerts b+ p+ s+ l+ i :: The log sees what happens (16).",
        "o+ o>i* i* i=calm_plan r+ b+ p+ s+ l+ :: When it matters, everyone knows their part (18).",
        "i+ i>p* p* p=better_next_time s+ l+ r+ b+ o+ :: !!Security is a circle. Each round makes the next problem smaller.",
    ], { px: 160, legend: "now|done" });
});
