/* ==========================================================================
   TechToday - MERN Stack Course Animations
   Registers onto window.COURSE_VIZ_PLUGINS before mern-stack-study.js mounts them.

   Widgets are written in a small step language: "tokens :: note".
   Token suffixes set state: * active, + ok, ! failed, ? waiting, ~ ghost.
   Underscores in labels become spaces. A note starting with !! is the conclusion.
   ========================================================================== */

window.COURSE_VIZ_PLUGINS = window.COURSE_VIZ_PLUGINS || [];

window.COURSE_VIZ_PLUGINS.push((api) => {
    const { VIZ, esc, svgHTML, boxHTML, capHTML, seqHTML, dataGridHTML, scene, rowHTML, stackHTML } = api;

    const SUFFIX = { "*": "act", "+": "done", "!": "out", "?": "cmp", "~": "ghost" };
    const LEGEND = [["act", "active"], ["done", "ok / done"], ["out", "failed / rejected"], ["cmp", "waiting / degraded"]];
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
    const register = (name, title, steps, render, legend) => {
        const flat = Array.isArray(steps) ? steps : Object.values(steps).flatMap((v) => v[1]);
        const used = new Set(flat.flatMap((s) => split(s)[0].split(/[\s,;|]+/).map((t) => mark(t)[1])));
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
        }, o.legend);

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
                const [text, s] = mark(c.trim());
                if (y === 0) marks[`${y},${x}`] = "is-head";
                else if (s && s !== "ghost") marks[`${y},${x}`] = `is-${s === "out" ? "cmp" : s}`;
                return sp(text);
            }));
            return dataGridHTML(data, marks);
        }, legend);

    flow("mern-request-trip", "One click through all four letters", "b:React@0,0.6 e:Express@1.6,0.6 m:MongoDB@3.2,0.6", "b>e e>b e>m m>e", [
        "b* e m b=click_\"5_stars\" :: A visitor clicks. React calls your click handler.",
        "b+ b>e* e* m b>e=POST_/reviews :: The handler sends an HTTP request with JSON to the server.",
        "b? e* m e=who_are_you? :: Express runs **inside Node.js**. First it checks who is asking.",
        "b? e* m e=stars:_1_to_5? :: Then it checks the data. The browser could have sent anything.",
        "b? e+ e>m* m* e>m=insertOne :: Only now the server talks to the database.",
        "b? m+ m>e* e* m>e=ok m=saved :: MongoDB writes the document and confirms.",
        "m+ e+ e>b* b* e>b=201_+_JSON m=saved :: The server answers with a status code and JSON.",
        "m+ e+ b+ b=shows_review m=saved :: React puts the new review into its state, and the page changes.",
        "b+ e+ m+ :: !!Three programs, two arrows in each direction. Each feature you build is a variation of this trip.",
    ], { px: 185, legend: "working|done||waiting" });

    grid("q-where-rule", "What happens if someone skips the check?", [
        "rule,skipped...,home; A) red field,?,?; B) own orders,?,?; C) unique email,?,?; D) real price,?,? :: Four rules look for a home. One question decides.",
        "rule,skipped...,home; A) red field,only less nice*,?; B) own orders,?,?; C) unique email,?,?; D) real price,?,? :: Without A, the form is less friendly. Nothing is damaged.",
        "rule,skipped...,home; A) red field,only less nice,browser+; B) own orders,data stolen*,?; C) unique email,?,?; D) real price,?,? :: Without B, strangers read orders. That is harmful.",
        "rule,skipped...,home; A) red field,only less nice,browser+; B) own orders,data stolen,server+; C) unique email,?,?; D) real price,book for 1 cent*,? :: Without D, someone pays one cent.",
        "rule,skipped...,home; A) red field,only less nice,browser+; B) own orders,data stolen,server+; C) unique email,2 at the same time*,?; D) real price,book for 1 cent,server+ :: C is special. Two sign-ups in the same millisecond both see \"email is free\".",
        "rule,skipped...,home; A) red field,only less nice,browser+; B) own orders,data stolen,server+; C) unique email,2 at the same time,database+; D) real price,book for 1 cent,server+ :: Only the database sees both writes, so only it can refuse the second.",
        "rule,skipped...,home; A) red field,only less nice,browser+; B) own orders,data stolen,server+; C) unique email,2 at the same time,database+; D) real price,book for 1 cent,server+ :: !!Comfort lives in the browser, safety on the server, and guarantees under competition in the database.",
    ], "look here|decided");

    flow("q-empty-list", "Cut the path in half", "r:React@0,0.6 n:Network_tab@1.4,0.6 s:Server@2.8,0.6 d:Database@4.2,0.6", "r>n n>s s>d", [
        "r! n s d r=empty_list :: No books on the page. Four places could be guilty.",
        "r n* s d n=look_here_first :: Start in the middle: what did `/api/books` answer?",
        "r+ n+ s* d* n=200_and_[] :: The answer arrived and it is an empty list. React shows exactly what it got, so it is innocent.",
        "r+ n+ s* d* s=find({}) :: Two suspects are left. Cut again: run the same query in mongosh.",
        "r+ n+ s* d+ d=3_books :: mongosh finds three books. The database is innocent too.",
        "r+ n+ s! d+ s=wrong_database_name :: Only the server is left. It is connected to `test`, not to `shop`.",
        "r+ n+ s+ d+ r=3_books s=/shop_in_URL :: The database name was missing in the connection address.",
        "r+ n+ s+ d+ :: !!Look in the middle first. Every look removes half of the suspects.",
    ], { px: 160, legend: "checking|innocent|guilty" });

    flow("mern-dev-ports", "Three programs, three ports", "b:Browser@0,0.6 v:Vite_:5173@1.6,0 e:Express_:3000@1.6,1.3 m:MongoDB_:27017@3.4,1.3", "b>v v>e e>m", [
        "b v e m :: Nothing runs yet. You have three commands to start.",
        "m* m=docker_start b v e :: First the database. It waits on port 27017.",
        "m+ e* e>m* e=node_--watch b v :: Then the server. It connects to the database before it accepts requests.",
        "m+ e+ v* v=npm_run_dev b :: Then Vite, which serves the React files.",
        "b* b>v* v* e+ m+ b=localhost:5173 :: You open **Vite's** address, not the one of Express.",
        "b+ v* v>e* e* m+ v>e=/api :: When the page asks for `/api/...`, Vite passes the request on to Express.",
        "b+ v+ e* e>m* m* :: Express asks MongoDB.",
        "b+ v+ e* e=saved_a_file:_restart m+ :: You save a server file. Only Express restarts. Browser and database do not notice.",
        "b+ v+ e+ m+ :: !!Remember the three doors: 5173, 3000, 27017. Most setup errors are one closed door.",
    ], { px: 185, legend: "active|running" });

    rows("q-start-order", "Server and database start together", {
        listen: ["Listen first", [
            "server: listening* | database: starting? | user: :: The port is open after 100 ms.",
            "server: listening | database: starting? | user: GET_/books* :: The first user arrives.",
            "server: query_fails! | database: starting? | user: 500! :: There is no connection yet, so the user gets an error.",
            "server: listening | database: ready+ | user: 500! reload* :: A second later the database is up.",
            "server: listening+ | database: ready+ | user: 500! 200+ :: !!It works in the end, but \"started\" was a false promise for the first users.",
        ]],
        connect: ["Connect first", [
            "server: try_1* | database: starting? | user: :: The server tries to connect. The port is still closed.",
            "server: try_1! wait_1s? | database: starting? | user: :: Refused. It waits a second.",
            "server: try_1! try_2! wait_2s? | database: starting? | user: :: Refused again. It waits longer.",
            "server: try_1! try_2! try_3+ | database: ready+ | user: :: Connected.",
            "server: listening+ | database: ready+ | user: 200+ :: Now it opens the port. The first request works.",
            "server: listening+ | database: ready+ | user: 200+ :: !!Open the door only when you can serve. Then load balancers and tests can trust the port.",
        ]],
    }, "now|working|error|waiting");

    rows("mern-module-once", "A module runs once", [
        "db.js: not_loaded~ | books.js: | orders.js: :: Two files need the database connection.",
        "db.js: runs* | books.js: import* | orders.js: :: `books.js` imports `db.js`. Node runs the file.",
        "db.js: pool_#1+ | books.js: pool_#1+ | orders.js: :: The result is stored in Node's module cache.",
        "db.js: pool_#1 | books.js: pool_#1+ | orders.js: import* :: Now `orders.js` imports the same file.",
        "db.js: pool_#1* | books.js: pool_#1+ | orders.js: from_the_cache* :: Node does **not** run it again. It hands out the stored module.",
        "db.js: pool_#1+ | books.js: pool_#1+ | orders.js: pool_#1+ :: Both files hold the same object.",
        "db.js: pool_#1+ | books.js: pool_#1+ | orders.js: pool_#1+ :: !!One file, one run, one shared object. Perfect for a connection pool, dangerous for data about one user.",
    ], "now|shared object");

    rows("q-shared-variable", "Where do you keep the current user?", {
        module: ["let currentUser at the top", [
            "variable: empty~ | Ann: | Bob: :: One variable for the whole process.",
            "variable: Ann* | Ann: request* | Bob: :: Ann's request writes her name and starts a database call.",
            "variable: Ann | Ann: waiting? | Bob: request* :: While Ann waits, Bob's request begins.",
            "variable: Bob! | Ann: waiting? | Bob: waiting? :: Bob overwrites the same variable.",
            "variable: Bob! | Ann: sees_Bob's_orders! | Bob: waiting? :: Ann's request continues and reads the variable.",
            "variable: Bob! | Ann: sees_Bob's_orders! | Bob: ok :: !!A module variable belongs to everybody. With one user in development, you never see this bug.",
        ]],
        req: ["req.user on each request", [
            "req_1: | req_2: :: Every request has its own object.",
            "req_1: user=Ann* | req_2: :: Ann's name is stored on **her** request.",
            "req_1: user=Ann waiting? | req_2: user=Bob* :: Bob's name goes onto his request.",
            "req_1: user=Ann+ Ann's_orders+ | req_2: user=Bob waiting? :: Ann's request continues and finds Ann.",
            "req_1: Ann's_orders+ | req_2: Bob's_orders+ :: !!What belongs to one request must travel with that request.",
        ]],
    }, "now|correct|wrong|waiting");

    seq("mern-one-waiter", "One thread, two visitors", "Ann|Node (your code)|Database|Bob", {
        wait: ["Waiting is cheap", [
            "0>1 GET /books/dune :: Ann asks for a book. Node runs your handler.",
            "1>2 findOne(dune) :: The handler reaches `await`. The question goes to the database.",
            "@1 free again :: Node does not stand still. Ann's function is paused, the thread is free.",
            "3>1 GET /books/emma :: Bob arrives and is served at once.",
            "1>2 findOne(emma) :: Now two questions are on their way.",
            "2>1 Dune :: The first answer arrives. Ann's function continues after `await`.",
            "1>0 200 Dune :: Ann has her book.",
            "2>1 Emma :: The second answer arrives ...",
            "1>3 200 Emma :: !!One thread served both, because waiting costs no thread.",
        ]],
        block: ["Calculating blocks", [
            "0>1 GET /report :: Ann asks for a report.",
            "@1 loop, 2 seconds :: The handler calculates in a long loop. There is no `await` in it.",
            "3>1 GET /books/emma :: Bob asks for one small thing.",
            "@1 still looping... :: Nobody is there to read his request.",
            "1>0 200 report :: After two seconds Ann gets her report.",
            "1>2 findOne(emma) :: Only now Bob's request begins.",
            "2>1 Emma :: 5 milliseconds of work ...",
            "1>3 200 Emma (2 s late) :: !!A long calculation makes **everybody** wait. Split it, or move it to a worker.",
        ]],
    }, { gap: 200 });

    bars("q-three-calls", "Three calls of 30 ms", {
        seq: ["One after the other", [
            "book=30* total=30 :: `await book` takes 30 ms.",
            "book=30+ reviews=30* total=60 :: `await reviews` starts only now, although it needed nothing from `book`.",
            "book=30+ reviews=30+ author=30* total=90 :: Then the author.",
            "book=30+ reviews=30+ author=30+ total=90! :: The user waits for the sum.",
            "total=90! :: !!Line by line means: add up all the waiting times.",
        ]],
        par: ["Draw the dependencies", [
            "book=30* reviews=30* total=30 :: `book` and `reviews` start together. Both need only the ID.",
            "book=30+ reviews=30+ total=30 :: After 30 ms, both are there.",
            "book=30+ reviews=30+ author=30* total=60 :: `author` really needs the book, so it waits for it.",
            "book=30+ reviews=30+ author=30+ total=60+ :: 60 ms instead of 90.",
            "total=60+ :: !!The longest chain of dependencies decides the time, not the number of calls.",
        ]],
    }, "running|done|too slow", " ms");

    rows("q-limit", "Six emails, limit two", [
        "queue: 1 2 3 4 5 6 | in_the_air: | sent: :: Six emails wait. Two workers are allowed.",
        "queue: 3 4 5 6 | in_the_air: 1* 2* | sent: :: Each worker takes one from the same list.",
        "queue: 4 5 6 | in_the_air: 3* 2 | sent: 1+ :: Email 1 is finished. Its worker takes the next one at once.",
        "queue: 5 6 | in_the_air: 3 4* | sent: 1+ 2+ :: Same for the other worker.",
        "queue: 6 | in_the_air: 5* 4 | sent: 1+ 2+ 3+ :: There are never more than two in the air.",
        "queue: | in_the_air: 5 6* | sent: 1+ 2+ 3+ 4+ :: The list is empty.",
        "queue: | in_the_air: | sent: 1+ 2+ 3+ 4+ 5+ 6+ :: Both workers find nothing more and stop.",
        "sent: 1+ 2+ 3+ 4+ 5+ 6+ :: !!The number of workers is the limit. Not too slow, and not too much for the other side.",
    ], "just started|sent");

    seq("mern-http-exchange", "Create a book over HTTP", "Browser|Server", [
        "0>1 POST /api/books :: The first line: method and path. It says what should happen, and to what.",
        "0>1 Content-Type: application/json :: Headers follow. This one tells the server how to read the body.",
        "0>1 Cookie: sid=8f3a :: The server has no memory, so the browser shows its proof again on every request.",
        "0>1 { title: Dune, price: 9.5 } :: The body: the data itself, as text.",
        "@1 check, save :: The server does its work. The browser waits.",
        "1>0 201 Created :: The status comes first. The browser knows that it worked before it reads anything else.",
        "1>0 Location: /api/books/dune :: A header says where the new thing lives.",
        "1>0 { id: dune, title: Dune } :: The body contains the saved book.",
        "@1 forgets everything :: !!One question, one answer, then both sides forget. Everything the server must know travels with each request.",
    ], { gap: 330 });

    grid("q-status", "From a problem to a status code", [
        "case,who must act?,code; A) price abc,?,?; B) no login,?,?; C) not admin,?,?; D) no such book,?,?; E) email taken,?,?; F) database down,?,? :: Do not guess the number. Ask who can fix it.",
        "case,who must act?,code; A) price abc,client*,4xx; B) no login,client*,4xx; C) not admin,client*,4xx; D) no such book,client*,4xx; E) email taken,client*,4xx; F) database down,?,? :: In five cases the client must change something: family 4xx.",
        "case,who must act?,code; A) price abc,client,4xx; B) no login,client,4xx; C) not admin,client,4xx; D) no such book,client,4xx; E) email taken,client,4xx; F) database down,server*,503+ :: F is not the client's fault: 5xx. It will pass, so 503.",
        "case,who must act?,code; A) price abc,correct it,400+; B) no login,client,4xx; C) not admin,client,4xx; D) no such book,client,4xx; E) email taken,client,4xx; F) database down,server,503+ :: Wrong input: 400.",
        "case,who must act?,code; A) price abc,correct it,400+; B) no login,log in,401+; C) not admin,nothing helps,403+; D) no such book,client,4xx; E) email taken,client,4xx; F) database down,server,503+ :: Would logging in help? Yes: 401. No: 403.",
        "case,who must act?,code; A) price abc,correct it,400+; B) no login,log in,401+; C) not admin,nothing helps,403+; D) no such book,check the URL,404+; E) email taken,choose another,409+; F) database down,server,503+ :: The last two: not there, and in conflict with what is there.",
        "case,who must act?,code; A) price abc,correct it,400+; B) no login,log in,401+; C) not admin,nothing helps,403+; D) no such book,check the URL,404+; E) email taken,choose another,409+; F) database down,server,503+ :: !!First the family (who must act), then the number (how).",
    ], "deciding|decided");

    rows("mern-route-match", "GET /books/new goes down the list", {
        wrong: ["/books/:id first", [
            "request: GET_/books/new* | list: /books /books/:id /books/new | answer: :: Express starts at the top.",
            "request: GET_/books/new | list: /books* /books/:id /books/new | answer: :: `/books` does not match the whole path. Next.",
            "request: GET_/books/new | list: /books~ /books/:id* /books/new | answer: :: `:id` accepts any text. \"new\" is text.",
            "request: params.id=new* | list: /books~ /books/:id+ /books/new | answer: 404_Book_not_found! :: It matches, so this handler answers. No book has the ID \"new\".",
            "request: params.id=new | list: /books~ /books/:id+ /books/new! | answer: 404_Book_not_found! :: The third route is never asked.",
            "list: /books/:id+ /books/new! :: !!The first match wins, even if a better one stands below.",
        ]],
        right: ["/books/new first", [
            "request: GET_/books/new* | list: /books /books/new /books/:id | answer: :: The same request, but the fixed path stands higher.",
            "request: GET_/books/new | list: /books~ /books/new* /books/:id | answer: :: \"/books/new\" matches exactly.",
            "request: GET_/books/new | list: /books~ /books/new+ /books/:id | answer: the_form+ :: The right handler answers.",
            "request: GET_/books/dune* | list: /books~ /books/new~ /books/:id+ | answer: Dune+ :: Other paths pass by and still reach `:id`.",
            "list: /books/new+ /books/:id+ :: !!From special to general: fixed paths first, parameters after them.",
        ]],
    }, "checking|match|never reached / wrong");

    grid("q-query", "What arrives, and what the code sees", [
        "URL,req.query.page,after checking; ?page=2,\"2\",?; ?page=abc,\"abc\",?; ?page=-5,\"-5\",?; ?page=1&page=2,[\"1\"_\"2\"],? :: Everything in a URL is text. Twice the same name gives an array.",
        "URL,req.query.page,after checking; ?page=2,\"2\"*,2+; ?page=abc,\"abc\",?; ?page=-5,\"-5\",?; ?page=1&page=2,[\"1\"_\"2\"],? :: `parseInt` turns the text into a number.",
        "URL,req.query.page,after checking; ?page=2,\"2\",2+; ?page=abc,\"abc\"*,1+; ?page=-5,\"-5\",?; ?page=1&page=2,[\"1\"_\"2\"],? :: Not a number: `NaN || 1` gives 1.",
        "URL,req.query.page,after checking; ?page=2,\"2\",2+; ?page=abc,\"abc\",1+; ?page=-5,\"-5\"*,1+; ?page=1&page=2,[\"1\"_\"2\"],? :: Too small: `Math.max` lifts it to 1.",
        "URL,req.query.page,after checking; ?page=2,\"2\",2+; ?page=abc,\"abc\",1+; ?page=-5,\"-5\",1+; ?page=1&page=2,[\"1\"_\"2\"]*,1+ :: The array becomes the text \"1,2\", and `parseInt` reads the 1.",
        "URL,req.query.page,after checking; ?page=2,\"2\",2+; ?page=abc,\"abc\",1+; ?page=-5,\"-5\",1+; ?page=1&page=2,[\"1\"_\"2\"],1+ :: !!Convert at the door. Behind it, every value has the right type and range.",
    ], "looking|clean");

    flow("mern-middleware-chain", "A request walks down the line", "l:Logger@0,0.6 j:JSON@1,0.6 u:Find_user@2.05,0.6 g:Is_admin?@3.2,0.6 h:Handler@4.35,0.6 e:Error_handler@4.35,1.8", "l>j j>u u>g g>h h>e", {
        ok: ["An admin", [
            "l* j u g h e~ h>e~ l=start_the_clock :: The first function writes down the time and calls `next()`.",
            "l+ l>j* j* u g h e~ h>e~ j=fills_req.body :: The next one reads the JSON body.",
            "l+ j+ j>u* u* g h e~ h>e~ u=req.user_=_Ann :: Then the cookie is checked, and `req.user` is filled.",
            "l+ j+ u+ u>g* g* h e~ h>e~ g=role_=_admin :: The guard reads `req.user` and lets Ann pass.",
            "l+ j+ u+ g+ g>h* h* e~ h>e~ h=204 :: The handler does the work and answers.",
            "l* j+ u+ g+ h+ e~ h>e~ l=204,_12_ms :: After the answer, the logger writes its line.",
            "l+ j+ u+ g+ h+ e~ h>e~ :: !!Each station adds something or lets you pass. The order is part of the program.",
        ]],
        stop: ["A customer", [
            "l* j u g h e~ h>e~ :: The same line, another visitor.",
            "l+ l>j* j* u g h e~ h>e~ :: JSON is read.",
            "l+ j+ j>u* u* g h e~ h>e~ u=req.user_=_Bob :: Bob is known ...",
            "l+ j+ u+ u>g* g! h e~ h>e~ g=403 :: ... but he is not an admin. The guard answers 403 and does **not** call `next()`.",
            "l* j+ u+ g! h~ g>h~ e~ h>e~ l=403,_3_ms h=never_runs :: The handler never runs.",
            "l+ j+ u+ g! h~ g>h~ e~ h>e~ :: !!To stop a request, answer it. To let it pass, call `next()`.",
        ]],
        err: ["The handler throws", [
            "l+ l>j+ j+ j>u+ u+ u>g+ g+ g>h* h* e :: Everything was fine until the handler.",
            "l+ j+ u+ g+ h! e h=throws :: The database query fails, and the error is thrown.",
            "l+ j+ u+ g+ h! h>e* e* e=(err,_req,_res,_next) :: Express skips everything normal and looks for a function with **four** parameters.",
            "l+ j+ u+ g+ h! e+ e=500_+_log :: It writes the details to the log and sends a short answer.",
            "l+ j+ u+ g+ h! e+ :: !!One error handler at the end catches the mistakes of all handlers.",
        ]],
    }, { px: 142, legend: "running|passed|stopped" });

    seq("q-timing", "When is the clock read?", "Browser|Logger|Handler", {
        early: ["Before next()", [
            "0>1 GET /books :: The request arrives.",
            "@1 writes: 200, 0 ms :: The logger writes its line now. 200 is only the default value.",
            "1>2 next() :: Then the handler starts.",
            "@2 20 ms of work :: The real work happens after the line was written.",
            "2>0 503 closed :: !!The log says 200 and 0 ms. The truth is 503 and 20 ms.",
        ]],
        finish: ["On finish", [
            "0>1 GET /books :: The request arrives.",
            "@1 start = now :: The logger only remembers the time and registers a listener.",
            "1>2 next() :: The handler starts.",
            "@2 20 ms of work :: It works and answers.",
            "2>0 503 closed :: The answer leaves the server.",
            "2>1 event: finish :: Now the response object reports that it is finished.",
            "@1 writes: 503, 20 ms :: !!Code before `next()` sees the request. The `finish` event sees the result.",
        ]],
    }, { gap: 250 });

    flow("mern-error-path", "Three requests, three ends", "r:Request@0,0.9 v:Validate@1.3,0.9 h:Handler@2.6,0.9 e:Error_handler@3.95,0.9 l:Log@3.95,2.1 a:Answer@5.3,0.9", "r>v v>h h>e e>l e>a", [
        "r* v h e l~ a e>l~ r=price:_-1 :: Request 1 has a negative price.",
        "r+ r>v* v! h~ v>h~ e~ h>e~ e>a~ e>l~ l~ a=400_+_fields v=schema_says_no :: It ends at the door. The answer names the wrong field.",
        "r* v h e l~ a e>l~ r=/books/nope :: Request 2 is well-formed.",
        "r+ v+ r>v+ v>h* h* e l~ a e>l~ h=throws_404 :: The book does not exist. The handler throws an **expected** error with a status.",
        "r+ v+ h! h>e* e* l~ e>l~ e>a* a=404_Book_not_found :: The error handler passes the friendly message on.",
        "r* v h e l a r=/books/dune :: Request 3 hits a bug in our code.",
        "r+ v+ h! h>e* e* l a h=TypeError :: \"Cannot read properties of null\". It has no status, so it is **unexpected**.",
        "r+ v+ h! e* e>l* l* e>a* a=500_went_wrong l=full_details :: The details go to the log. The visitor gets one neutral sentence.",
        "r+ v+ h+ e+ l+ a+ :: !!Bad input ends at the door, expected errors get a message, bugs get a log entry.",
    ], { px: 150, legend: "active|ok|failed" });

    rows("q-mass-assignment", "PATCH /me with one extra field", {
        open: ["$set: req.body", [
            "body: name=Mallory* role=admin* | document: name=Mal role=customer :: The attacker adds a field that the form does not have.",
            "body: name=Mallory role=admin | rule: none! | document: name=Mal role=customer :: The route has no list of allowed fields.",
            "document: name=Mallory+ role=customer :: The name is changed, as planned ...",
            "document: name=Mallory+ role=admin! :: ... and the role too.",
            "document: name=Mallory role=admin! :: !!Whoever writes `req.body` into the database lets the visitor decide what changes.",
        ]],
        schema: ["schema.parse(req.body)", [
            "body: name=Mallory* role=admin* | document: name=Mal role=customer :: The same request.",
            "body: name=Mallory role=admin | schema: name* | document: name=Mal role=customer :: The schema knows one field.",
            "body: name=Mallory+ role=admin~ | schema: name | document: name=Mal role=customer :: Everything else is dropped.",
            "document: name=Mallory+ role=customer+ :: Only the name is written.",
            "document: name=Mallory+ role=customer+ :: !!A list of allowed fields beats a list of forbidden ones, because you cannot forget a field.",
        ]],
    }, "sent|ok|dangerous");

    grid("mern-crud", "Four operations on one collection", [
        "_id,title,price,stock :: An empty collection. You did not have to create it or declare any fields.",
        "_id,title,price,stock; dune*,Dune*,9.5*,3*; emma*,Emma*,7*,0*; ubik*,Ubik*,8*,5* :: **Create.** `insertMany` adds three documents.",
        "_id,title,price,stock; dune+,Dune+,9.5+,3+; emma,Emma,7,0; ubik,Ubik,8,5 :: **Read one.** `findOne({ _id: \"dune\" })` goes straight to the document.",
        "_id,title,price,stock; dune,Dune,9.5,3; emma+,Emma+,7+,0+; ubik+,Ubik+,8+,5+ :: **Read many.** `find({ price: { $lt: 9 } })` describes what you want. Two documents fit.",
        "_id,title,price,stock; dune,Dune,9.5,3; emma,Emma,7,10*; ubik,Ubik,8,5 :: **Update.** `$set: { stock: 10 }` changes one field. The others stay.",
        "_id,title,price,stock; dune,Dune,9.5,3; emma,Emma,7,10; ubik!,Ubik!,8!,5! :: **Delete.** `deleteOne({ _id: \"ubik\" })` ...",
        "_id,title,price,stock; dune,Dune,9.5,3; emma,Emma,7,10 :: ... removes the document.",
        "_id,title,price,stock; dune+,Dune+,9.5+,3+; emma+,Emma+,7+,10+ :: !!Each operation has the same first argument: a filter that says which documents are meant.",
    ], "written|found|removed");

    seq("q-lost-update", "Two buyers, stock 3", "Ann|Database|Bob", {
        read: ["Read, change, write", [
            "0>1 findOne(dune) :: Ann's request reads the book.",
            "1>0 stock: 3 :: She sees 3.",
            "2>1 findOne(dune) :: Bob's request reads it too, before Ann has written.",
            "1>2 stock: 3 :: Bob also sees 3.",
            "0>1 replaceOne(stock: 2) :: Ann calculates 3 - 1 and writes 2.",
            "2>1 replaceOne(stock: 2) :: Bob calculates 3 - 1 and also writes 2.",
            "@1 stock: 2, sold: 2 :: Two books are sold, but only one is missing.",
            "@1 one sale is lost :: !!The value was old when it was written. Whoever writes last wins.",
        ]],
        inc: ["$inc", [
            "0>1 $inc: -1 :: Ann sends an instruction, not a result.",
            "@1 3 becomes 2 :: The database applies it to the current value.",
            "2>1 $inc: -1 :: Bob sends the same instruction.",
            "@1 2 becomes 1 :: It is applied to the new value.",
            "1>0 modified: 1 :: Ann bought one.",
            "1>2 modified: 1 :: !!Changes to one document happen one after the other. So send the change, not the result.",
        ]],
    }, { gap: 230 });

    rows("mern-operators", "What each update operator does to one document", [
        "views: 7 | tags: sf | reviews: ann:3 bob:5 | command: :: One document, before any change.",
        "views: 8* | tags: sf | reviews: ann:3 bob:5 | command: $inc_views_1 :: `$inc` adds to a number.",
        "views: 8 | tags: sf classic* | reviews: ann:3 bob:5 | command: $addToSet_tags_classic :: `$addToSet` adds an element.",
        "views: 8 | tags: sf classic+ | reviews: ann:3 bob:5 | command: $addToSet_tags_classic :: The same command again: it is already there, so nothing changes.",
        "views: 8 | tags: sf classic | reviews: ann:4* bob:5 | command: $set_reviews.$.stars_4 :: `$` stands for the element that the filter found.",
        "views: 8 | tags: sf classic | reviews: ann:4 bob:5! | command: $pull_reviews_by_bob :: `$pull` removes all elements that match.",
        "views: 8 | tags: sf classic | reviews: ann:4 cem:2* | command: $push_reviews_cem :: `$push` appends, every time.",
        "views: 8+ | tags: sf+ classic+ | reviews: ann:4+ cem:2+ :: !!You describe the change. The database makes it, and everything you did not name stays as it was.",
    ], "changed|unchanged / result|removed");

    flow("q-nosql-injection", "A token that is not text", "a:Attacker@0,0.6 e:Express@1.45,0.6 z:Zod@2.75,0.6 m:MongoDB@4,0.6", "a>e e>z z>m", {
        open: ["Without a check", [
            "a* e z~ m e>z~ z>m~ a=token:_{$ne:_\"\"} :: The attacker sends an object where a text is expected.",
            "a+ a>e* e* z~ m e>z~ z>m~ e=JSON_parsed :: `express.json()` turns it into a real object. That is its job.",
            "a+ e+ z~ m* e>z~ z>m~ m=token_is_not_\"\" :: Inside the filter, MongoDB reads `$ne` as an operator: \"not empty\".",
            "a+ e+ z~ m! e>z~ z>m~ m=finds_Ann :: Ann's token is not empty, so her account is found.",
            "a! e! z~ m! e>z~ z>m~ a=logged_in_as_Ann :: The attacker never knew the token.",
            "a! m! z~ e e>z~ z>m~ :: !!Data became a command. That is what every injection is.",
        ]],
        safe: ["With z.string()", [
            "a* e z m a=token:_{$ne:_\"\"} :: The same request.",
            "a+ a>e* e* z m :: Express parses the JSON.",
            "a+ e+ e>z* z* m z=is_it_a_string? :: The schema asks for a string.",
            "a+ e+ z! m~ z>m~ z=no:_an_object :: It is an object. The check fails.",
            "a! e+ z+ m~ z>m~ a=400_Invalid_input :: The database is never asked.",
            "a! z+ e+ m~ z>m~ :: !!Check the type at the door, and data stays data.",
        ]],
    }, { px: 158, legend: "active|ok|attack / refused" });

    flow("mern-mongoose-save", "What Book.create() does", "i:Input@0,0.6 c:Cast@1.2,0.6 v:Validate@2.4,0.6 h:Hooks@3.6,0.6 d:Driver@4.8,0.6 m:MongoDB@6,0.6", "i>c c>v v>h h>d d>m", {
        good: ["A good book", [
            "i* c v h d m i=price:_\"9.5\" :: You pass a plain object. The price is a text.",
            "i+ i>c* c* v h d m c=price:_9.5 :: **Casting**: the schema says Number, so the text becomes a number.",
            "i+ c* v h d m c=colour_dropped :: `colour` is not in the schema. It is dropped silently.",
            "i+ c+ c>v* v* h d m v=required,_min,_enum :: **Validation**: every rule is checked.",
            "i+ c+ v+ v>h* h* d m h=pre(\"save\") :: Your own hooks run, for example to build a slug.",
            "i+ c+ v+ h+ h>d* d* d>m* m* d=insertOne :: Only now something travels to the database.",
            "i+ c+ v+ h+ d+ m+ m=saved :: !!Schema rules live in your Node process. The database only sees the finished document.",
        ]],
        bad: ["A bad book", [
            "i* c v h d m i=price:_-1 :: A negative price and no title.",
            "i+ i>c* c+ v h d m c=nothing_to_convert :: Casting works. -1 is a number.",
            "i+ c+ c>v* v* h d m v=title?_price? :: Validation checks **all** fields, not only the first.",
            "i+ c+ v! h~ d~ m~ v>h~ h>d~ d>m~ v=2_errors :: Two rules are broken.",
            "i! c+ v! h~ d~ m~ v>h~ h>d~ d>m~ i=ValidationError :: `create` rejects with an error that lists both fields.",
            "i! v! c+ h~ d~ m~ v>h~ h>d~ d>m~ :: !!Bad data stops before the network. Nothing was sent.",
        ]],
    }, { px: 138, legend: "now|done|stopped" });

    seq("q-unique-email", "Two sign-ups in the same moment", "Request 1|Database|Request 2", {
        check: ["exists(), then create()", [
            "0>1 exists(ann@x.io)? :: Request 1 asks whether the email is taken.",
            "2>1 exists(ann@x.io)? :: Request 2 asks the same.",
            "1>0 no :: Free.",
            "1>2 no :: Also free, because nobody has written yet.",
            "0>1 insert ann@x.io :: Request 1 creates the account.",
            "2>1 insert ann@x.io :: So does request 2.",
            "@1 2 accounts! :: !!The answer \"it is free\" was old by the time it was used.",
        ]],
        index: ["Unique index", [
            "0>1 insert ann@x.io :: Request 1 simply tries.",
            "@1 index: ann@x.io is new :: The index has no such entry. Accepted.",
            "2>1 insert ann@x.io :: Request 2 tries too.",
            "@1 index: already there :: The index refuses the second entry.",
            "1>0 ok -> 201 :: Request 1 answers 201.",
            "1>2 E11000 -> 409 :: !!The database handles writes to an index one by one, so exactly one can win.",
        ]],
    }, { gap: 230 });

    rows("mern-embed-reference", "The order page needs one order with its lines", {
        embed: ["Lines embedded", [
            "orders: o1 | query: :: The order contains its lines.",
            "orders: o1* | query: findOne(o1)* :: One query ...",
            "orders: o1+ | page: address+ 2_x_Dune+ 1_x_Emma+ | query: 1_trip+ :: ... and the whole invoice is there.",
            "orders: o1* | write: add_line* | query: atomic+ :: A change to the order and its lines is one atomic write.",
            "orders: o1 | question: can_it_grow_for_ever?* | answer: no,_a_few_lines+ :: The list stays short. Embedding is safe.",
            "orders: o1+ | page: complete+ :: !!Read together, written together, limited in size: embed it.",
        ]],
        reference: ["Customer referenced", [
            "orders: o1:customer=ann | customers: ann :: The order holds only Ann's ID.",
            "orders: o1* | customers: ann | query: 1st_trip* :: First query: the order.",
            "orders: o1+ | customers: ann* | query: 2nd_trip* :: Second query (populate): the customer.",
            "orders: o1 o2 o3 | customers: ann* | write: new_email* :: Ann changes her email. One document is updated, not one per order.",
            "orders: o1 o2 o3 | customers: ann+ | write: done+ :: All orders see the new email at once.",
            "orders: o1+ | customers: ann+ :: !!Lives its own life, is shared, changes by itself: reference it.",
        ]],
        copy: ["Price copied", [
            "books: dune:9.50 | order: empty~ :: Ann buys Dune for 9.50.",
            "books: dune:9.50 | order: dune:9.50* :: The price is copied into the order.",
            "books: dune:12.00* | order: dune:9.50 :: Next week the shop raises the price.",
            "books: dune:12.00 | order: dune:9.50+ | invoice: 9.50+ :: The invoice still shows what Ann paid.",
            "books: dune:12.00 | order: dune:9.50+ :: !!A fact from the past is copied, because it must not change with the present.",
        ]],
    }, "now|good|problem");

    bars("q-comments", "MB read for one page view", {
        embed: ["All comments embedded", [
            "5_comments=0.01* :: A normal post. Perfect.",
            "5_comments=0.01 1,000=0.24* :: A busy one. Still fine.",
            "5_comments=0.01 1,000=0.24 20,000=4.7! :: A famous one: 5 MB are read to show 3 comments.",
            "20,000=4.7! 68,000=16! :: At about 68,000 the document reaches 16 MB. The next comment **cannot be saved**.",
            "68,000=16! :: !!A list without an upper limit does not belong inside a document.",
        ]],
        subset: ["Newest 3 + own collection", [
            "5_comments=0.01* :: The post keeps only the newest three comments and a counter.",
            "5_comments=0.01 1,000=0.01* :: With 1,000 comments the post is just as small.",
            "5_comments=0.01 1,000=0.01 80,000=0.01+ :: With 80,000 as well.",
            "80,000=0.01+ \"show_more\"_page=0.01* :: \"Show more\" reads 20 comments from their own collection.",
            "80,000=0.01+ \"show_more\"_page=0.01+ :: !!Embed the few that you always show, reference the many that you rarely need.",
        ]],
    }, "reading|good|too big", " MB");

    rows("mern-four-states", "The four faces of a list", {
        ok: ["Everything works", [
            "state: loading* | page: Loading... | request: sent* :: First drawing: there is no data yet, so the page says so.",
            "state: loading | page: Loading... | request: waiting? :: The effect has sent the request.",
            "state: success* | page: Loading... | request: 200_[Dune]+ :: The answer arrives and goes into the state.",
            "state: success+ | page: Dune+ | request: done :: React draws again, now with data.",
            "state: success+ | page: Dune+ :: !!You wrote what each state looks like. Nobody had to remove the loading text by hand.",
        ]],
        empty: ["No data", [
            "state: loading* | page: Loading... | request: sent* :: The same start.",
            "state: success* | page: ? | request: 200_[]+ :: The answer is fine, but the list is empty.",
            "state: success | page: blank! :: Without a case for \"empty\", the page shows nothing. Users think that it is broken.",
            "state: success | page: No_books_yet+ [Add_one]+ :: With the case, they know what to do next.",
            "state: success+ | page: No_books_yet+ :: !!Empty is not an error and not loading. It needs its own face.",
        ]],
        error: ["The server fails", [
            "state: loading* | page: Loading... | request: sent* :: The same start.",
            "state: loading | page: Loading... | request: 500! :: The server answers with an error.",
            "state: loading! | page: Loading_for_ever! :: Without `catch`, the page waits for ever.",
            "state: error* | page: Could_not_load+ [Try_again]+ :: With it, the user knows and can act.",
            "state: error+ | page: Could_not_load+ [Try_again]+ :: !!Loading, error, empty, success. Ask for all four on every screen.",
        ]],
    }, "now|good|problem|waiting");

    seq("q-search-race", "Type \"du\", then \"dune\"", "Input|Page|Server", {
        naive: ["Show what arrives", [
            "0>2 search du :: The first request leaves.",
            "0>2 search dune :: The user types on. The second request leaves.",
            "2>1 results: dune :: The second answer is faster. The page is correct.",
            "@1 shows dune :: For a moment, everything looks fine.",
            "2>1 results: du :: Then the slow, old answer arrives ...",
            "@1 shows du! :: ... and overwrites the new one.",
            "@1 input: dune, list: du :: !!Answers can overtake each other. The last answer is not the newest question.",
        ]],
        abort: ["Abort the old request", [
            "0>2 search du :: The first request leaves.",
            "0>2 abort du :: The user types on. First the old request is cancelled ...",
            "0>2 search dune :: ... then the new one leaves.",
            "2>1 results: dune :: Its answer arrives.",
            "@1 shows dune :: No old answer can come any more.",
            "@1 input: dune, list: dune :: !!Only the newest question is allowed to have an answer.",
        ]],
    }, { gap: 230 });

    flow("mern-proxy-cors", "How the page reaches the API", "", "", {
        blocked: ["Two origins, no CORS", [
            "p s :: The page comes from port 5173, the API lives on port 3000.",
            "p* p>s* s p>s=GET_/books :: The page calls the other origin directly.",
            "p s* s=200_[Dune] :: The server receives the request and answers normally!",
            "p? s+ s>p* s>p=no_permission_header :: But the answer has no `Access-Control-Allow-Origin`.",
            "p! s+ s>p! p=blocked_by_browser :: The **browser** hides it from your JavaScript.",
            "p! s+ :: !!The request worked. Only reading the answer was forbidden.",
        ], "p:Page_:5173@0,0.6 s:Express_:3000@2.4,0.6", "p>s s>p"],
        proxy: ["Vite proxy", [
            "p v s :: The page only talks to its own origin.",
            "p* p>v* v p>v=/api/books s :: It calls `/api/books`, without host and port.",
            "p+ v* v>s* s :: Vite sees `/api` and passes the request on. Between servers there is no CORS.",
            "p v s* s=200_[Dune] :: Express answers Vite.",
            "s+ v+ v>p* p* p=same_origin :: For the browser, the answer came from port 5173.",
            "p+ v+ s+ p=Dune :: !!One origin, no problem. In production, one server for both does the same.",
        ], "p:Page@0,0.6 v:Vite_:5173@1.6,0.6 s:Express_:3000@3.2,0.6", "p>v v>p v>s"],
        cors: ["CORS header", [
            "p s :: Two origins again, but now the server uses the `cors` package.",
            "p* p>s* s p>s=OPTIONS_/books :: Before a POST with JSON, the browser asks first.",
            "p s* s>p* s>p=allowed:_5173,_POST :: The server lists who may do what.",
            "p* p>s* s p>s=POST_/books :: Now the real request is sent.",
            "p s+ s>p* s>p=201_+_permission :: The answer carries the permission again.",
            "p+ s+ p=may_read_it :: !!The server gives permission, and the browser enforces it.",
        ], "p:Page_:5173@0,0.6 s:Express_:3000@2.4,0.6", "p>s s>p"],
    }, { px: 185, legend: "active|ok|blocked|not sure yet" });

    seq("q-preflight", "DELETE from another origin", "Your code|Browser|Server", {
        hand: ["Headers only in app.delete", [
            "0>1 fetch DELETE /books/1 :: Your code wants to delete.",
            "@1 not a simple request :: DELETE needs permission first.",
            "1>2 OPTIONS /books/1 :: The browser asks with a different method.",
            "2>1 200, no permissions :: `app.delete` is not used for OPTIONS. Nobody adds the headers.",
            "1>0 TypeError: blocked :: The browser gives up.",
            "@2 DELETE never arrived :: !!Your route was fine, but nobody ever called it.",
        ]],
        cors: ["app.use(cors())", [
            "0>1 fetch DELETE /books/1 :: The same call.",
            "1>2 OPTIONS /books/1 :: The browser asks.",
            "2>1 204 Allow-Methods: DELETE :: The middleware answers every OPTIONS request.",
            "1>2 DELETE /books/1 :: Now the real request goes out.",
            "2>1 204 + Allow-Origin :: The route does its work.",
            "1>0 ok :: !!Middleware above the routes also answers the question before the request.",
        ]],
    }, { gap: 230 });

    flow("mern-crud-slice", "One slice through all layers", "f:Form@0,0.6 c:api.js@1.15,0.6 r:Route@2.3,0.6 z:Schema@3.45,0.6 m:Model@4.6,0.6 l:List@0,1.9", "f>c c>r r>z z>m c>l", [
        "f c r z m* l m=stars,_text,_book :: Step 1: the shape of the data.",
        "f c r* z* m+ l r=POST_/reviews z=stars_1-5 :: Step 2: the route and its rules. Tested with curl, without any page.",
        "f c* r+ z+ m+ l c=api(path,_opts) :: Step 3: the API client.",
        "f* c+ r+ z+ m+ l* l=all_four_states :: Step 4: form and list. The slice is complete.",
        "f* f>c* c* r z m l f=\"Loved_it\" :: Now it runs: the form gives its data to the client.",
        "f+ c+ c>r* r* r>z* z* m l :: The route checks the input.",
        "r+ z+ z>m* m* f c l m=insertOne :: The model saves it.",
        "m+ z+ r+ c* c>l* l* f l=+_Loved_it :: 201 with the saved review comes back, and the list gets a new row.",
        "f+ c+ r+ z+ m+ l+ :: !!Thin, but complete. The next feature is the next slice.",
    ], { px: 146, legend: "working|done" });

    rows("q-delete-returns", "Delete a review, the server says 403", {
        hope: ["Change the page and hope", [
            "page: Good Bad* | database: Good Bad | server: :: The user clicks \"delete\" on Bad.",
            "page: Good | database: Good Bad | server: DELETE* :: The row disappears at once. The request is on its way.",
            "page: Good | database: Good Bad | server: 403! :: Not your review: refused. Nobody reads the answer.",
            "page: Good! | database: Good Bad :: The page now claims something that is not true.",
            "page: Good Bad! | database: Good Bad :: After a reload, the review is back. The user is confused.",
            "page: Good Bad | database: Good Bad :: !!A request without a look at its answer is only a wish.",
        ]],
        undo: ["Keep a copy, undo on error", [
            "page: Good Bad* | copy: | server: :: The same click.",
            "page: Good | copy: Good Bad* | server: DELETE* :: First keep the old list, then remove the row.",
            "page: Good | copy: Good Bad | server: 403! :: Refused, and this time someone looks.",
            "page: Good Bad+ | copy: used+ | message: Could_not_delete* :: The old list comes back, with an explanation.",
            "page: Good Bad+ | database: Good Bad+ :: !!Fast for the user, and still true in the end.",
        ]],
    }, "now|true|not true");

    seq("mern-login-session", "Login, a request, logout", "Browser|Server|Database", [
        "0>1 POST /login ann, password :: The password travels once, over HTTPS.",
        "1>2 find user ann :: The server loads the stored hash.",
        "@1 scrypt: hashes match :: It hashes the password again and compares. The password itself is stored nowhere.",
        "1>2 insert session 8f3a -> ann :: It creates a long random number and remembers whose it is.",
        "1>0 Set-Cookie: sid=8f3a; HttpOnly :: The browser stores the cookie. Scripts cannot read it.",
        "0>1 GET /orders + Cookie: 8f3a :: From now on, the browser sends the cookie on its own.",
        "1>2 who is 8f3a? :: The number alone says nothing, so the server looks it up.",
        "2>1 ann :: The middleware sets `req.userId = \"ann\"`.",
        "1>0 200 Ann's orders :: The route works for Ann.",
        "0>1 POST /logout :: Later Ann logs out.",
        "1>2 delete session 8f3a :: !!The entry is gone, so the cookie is worthless, even if someone copied it. The server is always in control.",
    ], { gap: 235 });

    rows("q-token-storage", "A bad script runs on your page", {
        local: ["Token in localStorage", [
            "localStorage: token=eyJ... | script: :: The token lies in a place that every script may read.",
            "localStorage: token=eyJ...* | script: reads_it* :: One line is enough for the bad script.",
            "localStorage: token | script: sends_it_away! :: It sends the token to its own server.",
            "attacker: uses_it_from_home! | valid_for: 7_days! :: The attacker works from their own computer, for as long as the token is valid.",
            "attacker: uses_it_from_home! :: !!What your code can read, foreign code on your page can read too.",
        ]],
        cookie: ["HttpOnly cookie", [
            "cookie: sid=8f3a_HttpOnly | script: :: The session ID is in an HttpOnly cookie.",
            "cookie: sid=8f3a_HttpOnly+ | script: document.cookie* :: The script asks for the cookies ...",
            "cookie: sid=8f3a_HttpOnly+ | script: empty! :: ... and gets nothing.",
            "cookie: safe+ | script: can_still_send_requests? :: While the page is open, it can still act in the user's name.",
            "cookie: safe+ | script: gone_when_the_tab_closes+ :: But it cannot take the proof home.",
            "cookie: safe+ :: !!HttpOnly does not stop the script. It keeps the damage small and short.",
        ]],
    }, "trying|safe|stolen / blocked|still possible");

    flow("mern-deploy", "One service for client and API", "b:Browser@0,0.9 h:HTTPS_proxy@1.35,0.9 e:Express@2.75,0.9 s:dist/_files@4.15,0 m:Atlas@4.15,1.8", "b>h h>e e>s e>m", [
        "b h e s m e=node_server.js :: One Node process, one folder with built files, one managed database.",
        "b* b>h* h* e s m b=/books/dune :: Somebody opens an address of your shop.",
        "b h+ h>e* e* s m h=ends_HTTPS :: The host's proxy handles HTTPS and passes the request on.",
        "h+ e* e>s* s* m b s=index.html :: No file and no `/api`, so Express sends `index.html`.",
        "h+ e* e>s* s* m b=loads_JS s=app-a1b2.js :: The page asks for its JavaScript. This file may be kept for a year.",
        "b* b>h* h>e* e* s+ m b=/api/books/dune e=API_route :: React starts and asks the API.",
        "b h+ e+ e>m* m* s+ m=same_region :: Express asks the database, which stands close by.",
        "b+ h+ e+ s+ m+ b=shows_the_book :: !!One address for everything: no CORS, simple cookies, one thing to deploy.",
    ], { px: 160, legend: "active|done" });

    seq("q-reload-404", "/books/dune: click or reload", "Browser|React Router|Server", {
        click: ["Click on a link", [
            "0>1 click /books/dune :: The user clicks. React Router catches the click.",
            "@1 route /books/:id matches :: It changes the address and draws the book page.",
            "1>2 GET /api/books/dune :: Only the data comes from the server.",
            "2>1 200 Dune :: The page is complete.",
            "@2 never saw /books/dune :: !!The server was never asked for this address.",
        ]],
        reload: ["Reload, no fallback", [
            "@0 F5 :: The page and its JavaScript are thrown away.",
            "0>2 GET /books/dune :: Now the browser asks the **server** for this address.",
            "@2 no such file :: There is no file with this name.",
            "2>0 404 :: The user sees an error. React Router never started.",
            "@1 not loaded :: !!Without index.html there is no React and no router.",
        ]],
        fixed: ["Reload with fallback", [
            "@0 F5 :: The same reload.",
            "0>2 GET /books/dune :: The same question to the server.",
            "2>0 200 index.html :: Not a file, not /api: send the page.",
            "0>1 start :: React starts, and the router reads the address.",
            "@1 /books/:id matches :: It draws the book page.",
            "1>2 GET /api/books/dune :: !!The server delivers the app, and the router decides what the address means.",
        ]],
    }, { gap: 230 });

    flow("mern-basic-map", "The whole app on one page", "p:Component@0,0 a:api.js@1.25,0 w:Middleware@2.5,0 r:Router@3.75,0 h:Handler@5,0 o:Mongoose@5,1.3 d:MongoDB@3.75,1.3 x:Error_handler@2.5,1.3", "p>a a>w w>r r>h h>o o>d h>x x>a", [
        "p* a w r h o d x p=form,_state :: The user does something. A component reacts.",
        "p+ p>a* a* w r h o d x a=JSON,_errors :: The API client turns it into a request.",
        "a+ a>w* w* p+ r h o d x w=json,_session :: The server reads the body and finds out who is asking.",
        "p+ a+ w+ w>r* r* h o d x :: The router finds the right function.",
        "p+ a+ w+ r+ r>h* h* o d x h=validate,_work :: The handler checks the input and does the work.",
        "p+ a+ w+ r+ h+ h>o* o* o>d* d* x o=rules d=atomic_write :: The model checks the rules, and the database saves.",
        "p+ a+ w+ r+ h! h>x* x* x>a* o d x=4xx_or_500 :: If something fails, the error handler answers.",
        "p+ a+ w+ r+ h+ o+ d+ x+ :: !!This is Basic. Advanced looks inside each of these boxes.",
    ], { px: 150, legend: "active|done|failed" });

    rows("mern-event-loop", "What runs next?", [
        "running: file_callback* | nextTick: | promises: | timers: | immediate: | output: :: A file was read. Its callback starts in the poll phase.",
        "running: file_callback* | nextTick: | promises: | timers: timeout? | immediate: immediate? | output: :: `setTimeout` and `setImmediate` only put a note into their boxes.",
        "running: file_callback* | nextTick: tick? | promises: then? | timers: timeout? | immediate: immediate? | output: :: So do `nextTick` and the finished promise.",
        "running: file_callback* | nextTick: tick? | promises: then? | timers: timeout? | immediate: immediate? | output: sync+ :: The callback runs **to its end** before anything else gets a turn.",
        "running: tick* | nextTick: | promises: then? | timers: timeout? | immediate: immediate? | output: sync+ nextTick+ :: Now the microtasks. `nextTick` goes first.",
        "running: then* | nextTick: | promises: | timers: timeout? | immediate: immediate? | output: sync+ nextTick+ promise+ :: Then the finished promises.",
        "running: immediate* | nextTick: | promises: | timers: timeout? | immediate: | output: sync+ nextTick+ promise+ immediate+ :: After poll comes the check phase: `setImmediate`.",
        "running: timeout* | nextTick: | promises: | timers: | immediate: | output: sync+ nextTick+ promise+ immediate+ timeout+ :: A new round begins with the timers.",
        "running: | output: sync+ nextTick+ promise+ immediate+ timeout+ :: !!Finish the current function, then microtasks, then the next phase. Always in this order.",
    ], "running|done||waiting");

    rows("q-order-puzzle", "Sort the lines into boxes", [
        "now: | nextTick: | promises: | timers: | output: :: Go through the code from top to bottom.",
        "now: | nextTick: | promises: | timers: A* | output: :: Line 1: a timer. A goes into the timer box.",
        "now: B* | nextTick: | promises: | timers: A | output: B+ :: Line 2: an async function runs immediately, up to its first `await`. B is written.",
        "now: | nextTick: | promises: C* | timers: A | output: B+ :: The rest after `await null` waits in the promise box.",
        "now: | nextTick: D* | promises: C | timers: A | output: B+ :: Line 3: D waits in the nextTick box.",
        "now: E* | nextTick: D | promises: C | timers: A | output: B+ E+ :: Line 4: E is written at once.",
        "now: | nextTick: | promises: C | timers: A | output: B+ E+ D* :: The script is at its end. First box: nextTick.",
        "now: | nextTick: | promises: | timers: A | output: B+ E+ D+ C* :: Second box: promises.",
        "now: | nextTick: | promises: | timers: | output: B+ E+ D+ C+ A* :: Last: the timer.",
        "output: B+ E+ D+ C+ A+ :: !!Now, then nextTick, then promises, then timers. With the boxes, every such puzzle is easy.",
    ], "just placed|written");

    seq("q-give-way", "A report and a health check", "Report|Event loop|Health check", {
        block: ["One long loop", [
            "0>1 start calculating :: The report begins.",
            "2>1 GET /health :: The health check arrives after 5 ms.",
            "@1 busy... :: Nobody looks at it.",
            "@1 busy... :: Still busy. The check has a time limit.",
            "0>1 finished after 80 ms :: The report is ready.",
            "1>2 200 (75 ms late) :: Only now the answer.",
            "@2 maybe already killed :: !!For the outside world, a busy server and a dead server look the same.",
        ]],
        split: ["In portions", [
            "0>1 portion 1 :: The report calculates for 2 ms and gives the thread back.",
            "2>1 GET /health :: The health check arrives.",
            "1>2 200 :: It is answered in the next gap.",
            "0>1 portion 2 :: The report continues.",
            "2>1 GET /books :: Another visitor.",
            "1>2 200 :: Answered in the next gap as well.",
            "0>1 portion 50, finished :: !!A few milliseconds slower for one, no waiting for all others.",
        ]],
    }, { gap: 230 });

    rows("mern-backpressure", "A fast sender and a slow receiver", {
        ignore: ["Ignoring write() = false", [
            "sender: 1 2 3 4 5 6 7 8 | buffer_(max_3): | receiver: :: Eight chunks, a buffer for three, and a slow receiver.",
            "sender: 4 5 6 7 8 | buffer_(max_3): 1* 2* 3* | receiver: :: The first three fill the buffer. `write()` now returns `false`.",
            "sender: 7 8 | buffer_(max_3): 2 3 4! 5! 6! | receiver: 1+ :: The sender does not look and goes on. The buffer accepts everything.",
            "sender: | buffer_(max_3): 2! 3! 4! 5! 6! 7! 8! | receiver: 1+ :: Everything that has not been received lies in memory.",
            "buffer: 7_chunks! | receiver: 1+ :: !!With 10 GB instead of 8 chunks, the process dies.",
        ]],
        respect: ["Waiting for drain", [
            "sender: 1 2 3 4 5 6 7 8 | buffer_(max_3): | receiver: :: The same situation.",
            "sender: 4 5 6 7 8 | buffer_(max_3): 1* 2* 3* | receiver: :: `write()` returns `false`: full.",
            "sender: 4? 5 6 7 8 | buffer_(max_3): 2 3 | receiver: 1+ :: The sender **waits**.",
            "sender: 4? 5 6 7 8 | buffer_(max_3): | receiver: 1+ 2+ 3+ :: The buffer runs empty and reports `drain`.",
            "sender: 7 8 | buffer_(max_3): 4* 5* 6* | receiver: 1+ 2+ 3+ :: Now the next three.",
            "sender: | buffer_(max_3): | receiver: 1+ 2+ 3+ 4+ 5+ 6+ 7+ 8+ :: In the end everything has arrived.",
            "buffer: never_more_than_3+ :: !!The slowest part sets the pace, and memory stays small. `pipeline()` does this for you.",
        ]],
    }, "in the buffer|received|too much|waiting");

    bars("q-export-memory", "Memory for an export", {
        array: ["toArray() and join()", [
            "1,000_orders=2* :: With test data nobody notices anything.",
            "1,000_orders=2 100,000=60* :: With 100,000 orders: 60 MB for one request.",
            "1,000_orders=2 100,000=60 1,000,000=600! :: A million: 600 MB.",
            "1,000_orders=2 100,000=60 1,000,000=600! 2,000,000=1200! :: Two million: more than the server has. It crashes, for all users.",
            "2,000,000=1200! :: !!Memory grows with the data. One day the data wins.",
        ]],
        stream: ["Cursor and pipeline", [
            "1,000_orders=2* :: The same small export.",
            "1,000_orders=2 100,000=3* :: One portion after the other: 3 MB.",
            "1,000_orders=2 100,000=3 1,000,000=3* :: A million: still 3 MB.",
            "1,000_orders=2 100,000=3 1,000,000=3 2,000,000=3+ :: Two million: it only takes longer.",
            "2,000,000=3+ :: !!Memory depends on the size of a portion, not on the size of the data. (The numbers are rough examples.)",
        ]],
    }, "measuring|constant|too much", " MB");

    flow("mern-worker-pool", "A pool of two workers", "r:Requests@0,0.9 m:Main_thread@1.35,0.9 q:Queue@2.7,0.9 a:Worker_1@4.1,0 b:Worker_2@4.1,1.8", "r>m m>q q>a q>b a>m b>m", [
        "r m q a b a>m~ b>m~ a=sleeping b=sleeping :: Two workers were started with the server. They wait.",
        "r* r=3_PDFs r>m* m* q a b a>m~ b>m~ :: Three requests need a PDF, 300 ms of CPU each.",
        "r m+ m>q* q* q=1,_2,_3 a b a>m~ b>m~ :: The main thread only puts tasks into a queue. That takes microseconds.",
        "m+ q>a* a* a=PDF_1 q>b* b* b=PDF_2 q=3 r a>m~ b>m~ :: Each worker takes one task.",
        "m* m=answers_/books a* a=PDF_1 b* b=PDF_2 q? q=3 r a>m~ b>m~ :: Meanwhile the main thread serves other visitors.",
        "a+ a>m* m* a=done q? q=3 b* b=PDF_2 r b>m~ :: PDF 1 is ready and travels back.",
        "q>a* a* a=PDF_3 q=empty b* b=PDF_2 m r a>m~ b>m~ :: Worker 1 takes the last task.",
        "a+ b+ m+ q+ r+ :: !!The main thread hands over and collects. The number of workers, not the number of requests, decides how much runs at once.",
    ], { px: 160, legend: "active|done||waiting" });

    flow("q-shared-nothing", "Two copies of the server", "b:Browser@0,0.9 l:Load_balancer@1.4,0.9 p:Process_1@2.9,0 q:Process_2@2.9,1.8 r:Redis@4.3,0.9", "b>l l>p l>q p>r q>r", {
        memory: ["Sessions in memory", [
            "b l p q r~ p>r~ q>r~ :: Two processes, each with its own memory.",
            "b* b>l* l* l>p* p* p=session:_ann q r~ p>r~ q>r~ b=login :: The login lands on process 1. It stores the session in a variable.",
            "b+ p+ p=session:_ann l q r~ p>r~ q>r~ :: Ann is logged in.",
            "b* b>l* l* l>q* q* p=session:_ann q=no_session r~ p>r~ q>r~ b=/orders :: The next request goes to process 2.",
            "b! b=401 q! q=who_is_this? p=session:_ann l r~ p>r~ q>r~ :: It has never heard of Ann.",
            "b! q! p l r~ p>r~ q>r~ :: !!Logged in on every second click. Memory is private to each process.",
        ]],
        shared: ["Sessions in Redis", [
            "b l p q r :: Now there is one shared store.",
            "b* b>l* l* l>p* p* p>r* r* r=ann q b=login :: The login writes the session to Redis.",
            "b+ p+ r+ r=ann l q :: Neither process keeps anything.",
            "b* b>l* l* l>q* q* q>r* r* r=ann p b=/orders :: The next request goes to process 2, which asks Redis.",
            "b+ b=200 q+ r+ p l :: It finds Ann.",
            "b+ l+ p+ q+ r+ :: !!If a process keeps nothing, you can start, stop and add processes at any time.",
        ]],
    }, { px: 165, legend: "active|ok|problem" });

    bars("mern-heap-leak", "Heap after each garbage collection", {
        healthy: ["Healthy", [
            "hour_0=50* :: Directly after the start: 50 MB.",
            "hour_0=50 hour_1=52* :: After an hour of traffic and a clean-up: 52.",
            "hour_0=50 hour_1=52 hour_8=51* :: After eight hours: 51.",
            "hour_0=50 hour_1=52 hour_8=51 day_5=52+ :: After five days: 52.",
            "day_5=52+ :: !!In between it goes up and down. What counts is that the lowest points stay level.",
        ]],
        leak: ["Leaking", [
            "hour_0=50* :: The same start.",
            "hour_0=50 hour_1=70* :: After an hour: 70. That could still be chance.",
            "hour_0=50 hour_1=70 hour_8=210! :: After eight hours: 210. A straight line up.",
            "hour_0=50 hour_1=70 hour_8=210! day_2=980! :: On day two almost 1 GB. The garbage collector works all the time, and requests get slow.",
            "day_2=980! limit=1000! :: Then: \"JavaScript heap out of memory\".",
            "hour_1=70 day_2=980! :: !!Rising lowest points mean: something is still holding on to old objects.",
        ]],
    }, "now|stable|growing", " MB");

    rows("q-lru", "An LRU cache with three places", [
        "oldest_->_newest: | action: set_a :: Three places are free.",
        "oldest_->_newest: a* | action: set_a :: The first entry.",
        "oldest_->_newest: a b* c* | action: set_b,_set_c :: Now the cache is full. `a` is the oldest.",
        "oldest_->_newest: b c a* | action: get_a :: Someone reads `a`. It moves to the end: just used.",
        "oldest_->_newest: b! c a | action: set_d :: `d` is new, and there is no free place. The first one must go.",
        "oldest_->_newest: c a d* | action: set_d | thrown_out: b! :: `b` was not used for the longest time.",
        "oldest_->_newest: c+ a+ d+ | size: always_3_at_most+ :: !!Every use moves an entry to the end. So the first one is always the best one to throw away.",
    ], "touched|kept|removed");

    rows("mern-pipeline", "Three orders flow through the stages", [
        "stage: input* | documents: ann:paid(dune,emma) bob:paid(dune) ann:cancelled(ubik) :: Three orders at the beginning.",
        "stage: $match* | documents: ann:paid(dune,emma)+ bob:paid(dune)+ ann:cancelled(ubik)! :: `$match` keeps only the paid ones. The rest is gone for all later stages.",
        "stage: $unwind* | documents: ann:dune* ann:emma* bob:dune* :: `$unwind` makes one document per line.",
        "stage: $group* | documents: dune:2+1? emma:1? :: `$group` puts equal books together ...",
        "stage: $group | documents: dune:3+ emma:1+ :: ... and adds up the quantities.",
        "stage: $sort* | documents: dune:3+ emma:1+ :: `$sort` puts the best seller first.",
        "stage: $limit* | documents: dune:3+ emma:1+ :: `$limit` ends the list. Two small documents travel to the server.",
        "documents: dune:3+ emma:1+ :: !!Each stage sees only what the previous one lets through. So throw away as early as possible.",
    ], "current stage|result|removed|being collected");

    grid("q-unwind-copies", "One order with 5 shipping and three lines", {
        wrong: ["$unwind, then $sum", [
            "order,shipping,line :: One order. Shipping costs 5 once.",
            "order,shipping,line; 1,5*,10+20+30 :: That is how it is stored.",
            "order,shipping,line; 1,5*,10; 1,5*,20; 1,5*,30 :: `$unwind` makes three documents. Each one **copies** the shipping.",
            "order,shipping,line; 1,5!,10; 1,5!,20; 1,5!,30; sum,15!,60+ :: The sum of the lines is right, but the shipping is counted three times.",
            "order,shipping,line; sum,15!,60+ :: !!After `$unwind`, every field of the order exists once per line.",
        ]],
        right: ["Sum inside the array", [
            "order,shipping,lines,goods; 1,5,10+20+30, :: The same order.",
            "order,shipping,lines,goods; 1,5,10+20+30,60* :: `$sum: \"$lines.sum\"` adds up **inside** the document.",
            "order,shipping,lines,goods; 1,5,10+20+30,60; sum,5+,,60+ :: Now there is still one document per order, so both sums are right.",
            "order,shipping,lines,goods; sum,5+,,60+ :: !!If you do not need single lines, do not unwind.",
        ]],
    }, "look here|right|counted too often");

    rows("mern-lookup", "Books meet authors", [
        "books: dune:7 emma:8 anon:99 | authors: 7:Herbert 8:Austen | result: :: Books store only the ID of the author.",
        "books: dune:7* emma:8 anon:99 | authors: 7:Herbert* 8:Austen | result: :: `$lookup` takes the first book and searches for `_id: 7`.",
        "books: dune:7 emma:8 anon:99 | authors: 7:Herbert 8:Austen | result: dune+[Herbert]+ :: The match is added as an **array**.",
        "books: dune:7 emma:8* anon:99 | authors: 7:Herbert 8:Austen* | result: dune+[Herbert]+ emma+[Austen]+ :: The same for the second one.",
        "books: dune:7 emma:8 anon:99* | authors: 7:Herbert 8:Austen | result: dune+[Herbert]+ emma+[Austen]+ anon+[]? :: No author 99. The book stays, with an empty array.",
        "result: dune:Herbert+ emma:Austen+ anon:unknown+ :: `$first` takes the element out, and `$ifNull` fills the gap.",
        "books: 3 | searches_in_authors: 3* :: One search per document. Without an index on the foreign field, each one would read the whole collection.",
        "result: dune:Herbert+ emma:Austen+ anon:unknown+ :: !!A left join: nothing gets lost, and partners arrive as an array. Join few documents, with an index.",
    ], "searching|joined||no partner");

    rows("q-top-per-group", "The top 3 of each category in one pass", [
        "sf: a:9 b:8 c:7 d:6 | art: e:30 f:20 :: `partitionBy` cuts the books into categories.",
        "sf: a:9* b:8 c:7 d:6 | art: e:30* f:20 | number: 1 :: In each group, numbering begins again at 1.",
        "sf: a:9+ b:8* c:7 d:6 | art: e:30+ f:20* | number: 2 :: Sorted by price, from high to low.",
        "sf: a:9+ b:8+ c:7* d:6 | art: e:30+ f:20+ | number: 3 :: Number 3.",
        "sf: a:9+ b:8+ c:7+ d:6! | art: e:30+ f:20+ | number: 4 :: `d` gets number 4. `$match: { rank: { $lte: 3 } }` removes it.",
        "sf: a+ b+ c+ | art: e+ f+ :: `$group` collects what is left.",
        "sf: a+ b+ c+ | art: e+ f+ :: !!A window function numbers without merging. Then the top 3 is only a filter.",
    ], "gets its number|in the result|removed");

    seq("q-n-plus-one", "100 orders with customer names", "Server|MongoDB", {
        loop: ["One query per line", [
            "0>1 find orders, limit 100 :: One query for the list.",
            "1>0 100 orders :: So far, so good.",
            "0>1 customer of order 1 :: The loop asks for the first customer ...",
            "1>0 Ann :: ... and waits for the answer.",
            "0>1 customer of order 2 :: Then for the second ...",
            "1>0 Bob :: ... and waits again.",
            "@0 98 more times :: The more lines, the more trips.",
            "@0 101 trips :: !!N + 1 queries. It hides in loops with `await`, and in small helper functions.",
        ]],
        in: ["$in", [
            "0>1 find orders, limit 100 :: The same first query.",
            "1>0 100 orders :: The list.",
            "@0 collect ids: 10 different :: Many orders belong to the same customers.",
            "0>1 find customers { $in: [10 ids] } :: One question for all of them.",
            "1>0 10 customers :: One answer.",
            "@0 join with a Map :: Put them together in memory.",
            "@0 2 trips :: !!Two trips for 10 lines, for 100 and for 1,000.",
        ]],
    }, { gap: 330 });

    flow("mern-btree", "Find price 57 among 100 million", "r:30_|_60_|_90@2,0 a:10_|_20@0,1.1 b:40_|_50@1.35,1.1 c:70_|_80@2.7,1.1 d:95_|_98@4,1.1 l:51..59@1.35,2.2 x:Document@3.1,2.2", "r>a r>b r>c r>d b>l l>x", [
        "r a b c d l x :: The index is a flat tree. Each node holds sorted values and fits into one read.",
        "r* a b c d l x r=57_is_between_30_and_60 :: Start at the root. 57 lies between 30 and 60.",
        "r+ r>b* b* a~ c~ d~ r>a~ r>c~ r>d~ l x :: So go to the second child. All others are out: three quarters of the data with one look.",
        "r+ b* a~ c~ d~ r>a~ r>c~ r>d~ r>b+ l x b=57_is_above_50 :: 57 is above 50: take the last branch.",
        "r+ b+ b>l* l* r>b+ a~ c~ d~ r>a~ r>c~ r>d~ x l=57_found :: In the leaf, the values stand side by side in order.",
        "l+ l>x* x* r+ b+ r>b+ b>l+ a~ c~ d~ r>a~ r>c~ r>d~ x={_price:_57,_..._} :: The entry points to the document. This step is called FETCH.",
        "l* l=57,_58,_59_... r+ b+ r>b+ b>l+ x+ a~ c~ d~ r>a~ r>c~ r>d~ l>x :: For a range, simply continue to the right. The next values are already sorted.",
        "r+ b+ l+ x+ r>b+ b>l+ l>x+ a b=3_steps c d :: !!Real nodes have hundreds of values, so four or five steps are enough for 100 million entries.",
    ], { px: 160, py: 82, legend: "looking here|on the way|" });

    grid("q-esr", "shop = berlin, total >= 50, newest first, limit 2", {
        ers: ["{ shop, total, at }", [
            "shop,total,at; berlin,55,3; berlin,60,9; berlin,75,1; berlin,80,7; berlin,95,4 :: The index is sorted by total. All five entries match.",
            "shop,total,at; berlin*,55*,3*; berlin,60,9; berlin,75,1; berlin,80,7; berlin,95,4 :: The first entry is from day 3. Is that the newest? Nobody knows yet.",
            "shop,total,at; berlin*,55*,3*; berlin*,60*,9*; berlin*,75*,1*; berlin*,80*,7*; berlin*,95*,4* :: So **all** matches must be read ...",
            "shop,total,at; berlin,60,9+; berlin,80,7+; berlin,95,4!; berlin,55,3!; berlin,75,1! :: ... and sorted by date in memory. Three of them for nothing.",
            "shop,total,at; berlin,60,9+; berlin,80,7+ :: !!With a range in the middle, the sorting of the index is lost.",
        ]],
        esr: ["{ shop, at, total }", [
            "shop,at,total; berlin,9,60; berlin,8,40; berlin,7,80; berlin,4,95; berlin,3,55 :: Inside berlin, the index is sorted by date.",
            "shop,at,total; berlin,9+,60+; berlin,8,40; berlin,7,80; berlin,4,95; berlin,3,55 :: Newest first: 60 is enough. First hit.",
            "shop,at,total; berlin,9+,60+; berlin,8,40!; berlin,7,80; berlin,4,95; berlin,3,55 :: 40 is too small. Skip it, without loading the document.",
            "shop,at,total; berlin,9+,60+; berlin,8,40!; berlin,7+,80+; berlin,4,95; berlin,3,55 :: Second hit. **Stop.**",
            "shop,at,total; berlin,9+,60+; berlin,7+,80+ :: !!Equality finds the place, the sort order is already there, and the range only filters along the way.",
        ]],
    }, "reading|hit|for nothing");

    bars("mern-explain", "Work for 20 results out of 1,000,000 documents", [
        "returned=20* :: 20 results are wanted. How many documents are read for them?",
        "returned=20 COLLSCAN=1000000! :: Without an index: all of them. 50,000 reads per hit.",
        "returned=20 COLLSCAN=1000000! { status }=400000! :: An index on `status` finds 400,000 paid orders. Better, but still bad.",
        "returned=20 { status }=400000! { status, total }=60000! :: With the total as well, 60,000 are left, but they must be sorted.",
        "returned=20 { status, total }=60000! { status, at, total }=31+ :: With ESR: 31 entries read for 20 hits.",
        "returned=20 { status, at, total }=31+ :: This is what a good plan looks like: read is about equal to returned.",
        "returned=20 { status, at, total }=31+ :: !!Do not ask \"is an index used?\". Ask \"how much is read for one hit?\".",
    ].map((s) => s.replace(/\{ ([^}]*) \}=/g, (_, k) => `{_${k.replace(/ /g, "_")}_}=`)), "wanted|good|wasteful");

    flow("q-read-plan", "Read the plan from the inside out", "i:IXSCAN@0,0.6 f:FETCH@1.5,0.6 s:SORT@3,0.6 l:LIMIT@4.4,0.6", "i>f f>s s>l", {
        before: ["{ status }", [
            "i f s l :: The innermost stage comes first: on the left here, at the bottom in the output.",
            "i* f s l i=80,000_keys :: The index on `status` finds 80,000 entries.",
            "i+ i>f* f* s l f=80,000_documents :: Each of them is loaded.",
            "i+ f+ f>s* s! l s=sorts_80,000 :: All are sorted in memory. The first result appears only after the last document.",
            "i+ f+ s! s>l* l* l=20 :: 20 are returned. 79,980 were loaded for nothing.",
            "i f! s! l :: !!An index is used, and the plan is still bad. Look at the numbers, not at the word IXSCAN.",
        ]],
        after: ["{ status, at: -1 }", [
            "i f s~ l f>s~ s>l~ :: The same query with one more field in the index.",
            "i* f s~ l f>s~ s>l~ i=already_sorted :: The entries are sorted by date. No SORT stage is needed.",
            "i+ i>f* f* s~ l f>s~ s>l~ f=1_document :: The first document can go straight to the result.",
            "i+ f* i>f* s~ l* f>s~ s>l~ i=20_keys f=20_documents l=20 :: After 20 hits everything stops.",
            "i+ f+ s~ l+ f>s~ s>l~ :: !!Keys, documents and results are all 20. There is nothing left to improve.",
        ]],
    }, { px: 160, legend: "working|fine|wasteful" });

    rows("mern-patterns", "One question, one pattern", {
        subset: ["Subset", [
            "problem: page_shows_3_of_10,000_reviews* :: The page needs only a few of very many.",
            "book: title review_1 review_2 ... review_10,000! :: Everything embedded: too large.",
            "book: title | reviews: 1 2 3 ... 10,000 :: Everything outside: a second query for each page view.",
            "book: title newest_3+ | reviews: 1 2 3 ... 10,000 :: The newest three are **also** in the book.",
            "book: title newest_3+ | page: 1_query+ :: !!Subset: the visible part inside, the rest outside.",
        ]],
        computed: ["Computed", [
            "problem: average_of_5,000_ratings,_on_each_view* :: The same calculation, again and again.",
            "reads: 10,000_per_hour | writes: 3_per_hour :: Reads are far more frequent than writes.",
            "on_write: count+1* sum+5* avg* :: So calculate when a rating is **written**.",
            "book: count=5001 sum=21004 avg=4.2+ | on_read: nothing_to_do+ :: The page only shows a field.",
            "book: avg=4.2+ | at_night: recalculate? :: !!Computed: calculate rarely, read often, and check once per night.",
        ]],
        bucket: ["Bucket", [
            "problem: 1_tiny_document_per_second* :: 86,400 documents per day and sensor.",
            "documents: 10:00:01! 10:00:02! 10:00:03! ...! :: Each has its own ID, field names and index entries.",
            "bucket: 10:00_[60_values]+ :: One document per minute instead.",
            "index: 60x_smaller+ :: The index shrinks by the same factor.",
            "bucket: 10:00_[60_values]+ :: !!Bucket: pack what is read together. Time series collections do it for you.",
        ]],
    }, "problem|solution|too much|extra step");

    rows("mern-transaction", "Bob orders Dune and Emma", [
        "outside: dune:3 emma:0 orders:1 | session: :: The state before. Emma is sold out.",
        "outside: dune:3 emma:0 orders:1 | session: started* :: `withTransaction` opens a private view of the data.",
        "outside: dune:3 emma:0 orders:1 | session: dune:2* :: Dune: 3 is enough, so take one. Only Bob's session sees this.",
        "outside: dune:3 emma:0 orders:1 | session: dune:2 emma:0_-_no_match! :: Emma: the filter `stock >= 1` finds nothing.",
        "outside: dune:3 emma:0 orders:1 | session: throw! :: The function throws, and the transaction is **aborted**.",
        "outside: dune:3+ emma:0+ orders:1+ | session: :: The private view is thrown away. For all others, nothing has ever happened.",
        "outside: dune:3+ emma:0+ orders:1+ :: !!Everything or nothing. The error is the undo button.",
    ], "in the session|valid|failed");

    seq("q-transfer", "10 euros from Ann to Bob, with a crash", "Server|ann|bob", {
        two: ["Two updates", [
            "@1 1500 :: Ann has 15 euros, Bob has 2. Together 17.",
            "0>1 $inc -1000 :: The first update is saved at once.",
            "@1 500 :: Ann has 5 euros.",
            "@0 CRASH :: The server dies before the second update.",
            "@2 still 200 :: Bob got nothing.",
            "@0 sum: 700 instead of 1700 :: !!10 euros have disappeared, and nobody knows it.",
        ]],
        tx: ["One transaction", [
            "@1 1500 :: The same start.",
            "0>1 $inc -1000 (session) :: The change is only in the session.",
            "@0 CRASH :: The server dies.",
            "@1 1500 :: No commit has arrived, so MongoDB discards the session.",
            "0>1 $inc -1000 (session) :: Second attempt after the restart.",
            "0>2 $inc +1000 (session) :: Now both changes are in the session.",
            "0>2 commit :: Both become visible in the same moment.",
            "@0 sum: 1700 :: !!Before, during and after: the sum is always 17 euros.",
        ]],
    }, { gap: 230 });

    flow("mern-replica-set", "The primary dies", "c:Your_app@0,0.9 p:Member_A@1.6,0.9 q:Member_B@3.2,0 r:Member_C@3.2,1.8", "c>p p>q p>r c>q q>r", [
        "c p+ q r p=PRIMARY q=secondary r=secondary c>q~ q>r~ :: Three servers with the same data. A is the primary.",
        "c* c>p* p* q r p=order_7 q=secondary r=secondary c>q~ q>r~ :: All writes go to A.",
        "c? p+ p>q* q* q=order_7 r p=order_7 c>q~ q>r~ :: B copies the change from the oplog.",
        "c+ p+ q+ p=order_7 q=order_7 r c=ok:_majority c>q~ q>r~ :: Two of three have it. That is the majority, and your app hears \"ok\".",
        "p! c q r p=DEAD c>p! p>q~ p>r~ c>q~ q>r~ :: A dies. For some seconds nobody accepts writes.",
        "p! q* r* q=vote_for_me r=yes q>r* c>p~ p>q~ p>r~ c>q~ c=driver_waits :: B asks C for its vote. Two of three is a majority.",
        "p! q+ r q=PRIMARY,_order_7 r=secondary c* c>q* c>p~ p>q~ p>r~ q>r :: B is the new primary. The driver finds it and repeats the write.",
        "p? q+ r+ c+ p=back_as_secondary q=PRIMARY c>q+ c>p~ p>q~ p>r~ q>r+ :: A comes back later and catches up.",
        "c+ p+ q+ r+ :: !!With `majority`, the new primary has everything that your app was promised.",
    ], { px: 175, legend: "active|ok|failed|waiting" });

    seq("q-read-own-write", "Save the address, show the page", "Browser|Primary|Secondary", {
        old: ["Read from the secondary", [
            "0>1 PUT address: Oak 9 :: The change goes to the primary.",
            "1>0 ok :: Saved.",
            "0>2 GET address :: The page is loaded again and asks a secondary.",
            "2>0 Elm 4 (old) :: It has not received the change yet.",
            "1>2 oplog: Oak 9 :: A few milliseconds later it arrives.",
            "@0 user saves again... :: !!The data was safe, but the user believes that it was lost.",
        ]],
        own: ["Read from the primary", [
            "0>1 PUT address: Oak 9 :: The same change.",
            "1>0 ok :: Saved.",
            "0>1 GET address :: Own data is read from the primary.",
            "1>0 Oak 9 :: It always has the newest state.",
            "1>2 oplog: Oak 9 :: The copy takes its time. Nobody notices.",
            "@2 lists and reports :: !!Own changes from the primary, the rest from anywhere.",
        ]],
    }, { gap: 240 });

    flow("mern-sharding", "find({ customer: \"ann\" }) with two shard keys", "c:App@0,0.95 m:mongos@1.3,0.95 a:Shard_1@2.8,0 b:Shard_2@2.8,0.95 d:Shard_3@2.8,1.9", "c>m m>a m>b m>d", {
        key: ["Key: customer", [
            "c m a b d a=ann..fred b=gina..mia d=nora..zoe :: Each shard has a range of customers.",
            "c* c>m* m* a=ann..fred b=gina..mia d=nora..zoe b d a :: The app asks the router.",
            "c+ m* m=ann_is_in_shard_1 a=ann..fred b=gina..mia d=nora..zoe a b d :: The router knows the ranges.",
            "m+ m>a* a* a=ann..fred b~ d~ m>b~ m>d~ c :: Only shard 1 gets the question.",
            "a+ m+ c+ c=12_orders b~ d~ m>b~ m>d~ :: One shard worked, two were free for others.",
            "c+ m+ a+ b d :: !!Three shards can serve three times as many such queries.",
        ]],
        id: ["Key: _id hashed", [
            "c m a b d a=mixed b=mixed d=mixed :: The orders are spread by the hash of their ID.",
            "c* c>m* m* a b d a=mixed b=mixed d=mixed :: The same question.",
            "m? m=where_is_ann? c a b d a=mixed b=mixed d=mixed :: The router cannot know. Ann's orders are everywhere.",
            "m* m>a* m>b* m>d* a* b* d* c? :: It must ask all of them.",
            "a+ b+ d? m? c? d=slow_today m=waiting :: Two are ready. The third one is slow.",
            "a+ b+ d+ m+ c+ c=12_orders :: !!All shards worked for one small query. More shards do not help here.",
        ]],
    }, { px: 165, legend: "active|done||waiting" });

    bars("q-scatter", "Slow queries when every shard is slow 1 % of the time", [
        "1_shard=1* :: One shard is asked: 1 in 100 queries is slow.",
        "1_shard=1 3_shards=3* :: Three are asked, and you wait for the slowest.",
        "1_shard=1 3_shards=3 12_shards=11.4! :: With twelve, every ninth query is slow.",
        "1_shard=1 3_shards=3 12_shards=11.4! 50_shards=39.5! :: With fifty, two out of five.",
        "50_shards=39.5! with_the_shard_key=1+ :: With the shard key in the query, only one shard is asked, no matter how many there are.",
        "50_shards=39.5! with_the_shard_key=1+ :: !!Growing helps only if a query stays on one shard.",
    ], "asked|good|too many", " %");

    seq("mern-populate", "Book.find().populate(\"author\")", "Your code|Mongoose|MongoDB", [
        "0>1 find().populate(author) :: You build a query. Nothing is sent yet.",
        "0>1 await :: Only now it begins.",
        "1>2 books.find({}) :: First query: the books.",
        "2>1 Dune:7, Emma:8, Dosadi:7 :: They contain only the IDs of the authors.",
        "@1 collect ids: 7, 8 :: Mongoose collects the different IDs.",
        "1>2 authors.find({ _id: { $in: [7, 8] } }) :: Second query: all needed authors at once.",
        "2>1 Herbert, Austen :: Two documents.",
        "@1 put them together :: Mongoose replaces each ID with the document.",
        "1>0 books with authors :: !!Two trips, no matter how many books. But every further level of populate is another trip.",
    ], { gap: 260 });

    rows("q-hook-bypass", "Two ways to change a password", {
        save: ["user.save()", [
            "input: \"new_secret\"* | hook: | database: old_hash :: Someone changes the password.",
            "input: \"new_secret\" | hook: pre(\"save\")* | database: old_hash :: `save()` runs the hook.",
            "input: \"new_secret\" | hook: hashed+ | database: old_hash :: It turns the text into a hash.",
            "hook: hashed+ | database: new_hash+ :: Only the hash is saved.",
            "database: new_hash+ :: !!This path is safe, and all your tests use it.",
        ]],
        update: ["User.updateOne()", [
            "input: \"new_secret\"* | hook: | database: old_hash :: The password reset is written by a colleague.",
            "input: \"new_secret\" | hook: not_called! | database: old_hash :: `updateOne` goes directly to the database. The `save` hook does not run.",
            "hook: not_called! | database: \"new_secret\"! :: The plain text is saved.",
            "database: \"new_secret\"! | error: none! :: No error, no warning.",
            "database: \"new_secret\"! :: !!Do not hide safety in a hook. Make one method the only door.",
        ]],
    }, "now|safe|dangerous");

    flow("mern-change-stream", "One write, several listeners", "a:Admin_script@0,0 s:Server@0,1.6 d:orders@1.6,0.8 o:oplog@2.9,0.8 w:Change_stream@4.2,0.8 l:Live_page@5.6,0 i:Search_index@5.6,1.6", "a>d s>d d>o o>w w>l w>i", [
        "a s d o w l i w=watching :: Your program listens to the collection `orders`.",
        "s* s>d* d* a o w l i d=status:_paid :: The server changes an order.",
        "s+ d+ d>o* o* a w l i o=entry_841 :: Like every write, it is noted in the oplog.",
        "o+ o>w* w* a s d l i w=token_841 :: The change stream delivers the entry.",
        "w+ w>l* l* w>i* i* a s d o :: Your code informs the live page and the search index.",
        "a* a>d* d* s o w l i d=price_changed :: Now a script writes, one that knows nothing about all this.",
        "a+ d+ d>o* o* o>w* w* w>l* w>i* l* i* s w=token_842 :: It is noticed as well. Nobody had to remember to report it.",
        "a+ s+ d+ o+ w+ l+ i+ :: !!Listen at the source. Then no way of writing can be forgotten.",
    ], { px: 145, legend: "active|done" });

    rows("q-prefix", "Which titles must be read for \"du\"?", {
        any: ["/du/i", [
            "index: anna dubliners dune emma momo ubik | read: | found: :: A sorted list of titles.",
            "index: anna* dubliners dune emma momo ubik | read: 1* | found: :: \"du\" could stand anywhere in the word. So start at the beginning.",
            "index: anna dubliners* dune* emma momo ubik | read: 3* | found: dubliners+ dune+ :: Two hits. But there could be more.",
            "index: anna dubliners dune emma* momo* ubik* | read: 6! | found: dubliners+ dune+ :: Every title is checked.",
            "read: all! | found: dubliners+ dune+ :: !!The order of the index is of no use, because the beginning is not known.",
        ]],
        range: ["\"du\" to \"du\\uffff\"", [
            "index: anna dubliners dune emma momo ubik | read: | found: :: The same list.",
            "index: anna~ dubliners* dune emma momo ubik | read: 1* | found: dubliners+ :: Jump directly to the first entry with \"du\".",
            "index: anna~ dubliners+ dune* emma momo ubik | read: 2* | found: dubliners+ dune+ :: The neighbour also fits.",
            "index: anna~ dubliners+ dune+ emma! momo~ ubik~ | read: 3 | found: dubliners+ dune+ :: \"emma\" is outside the range. Stop.",
            "read: 3+ | found: dubliners+ dune+ :: !!In a sorted list, equal beginnings are neighbours.",
        ]],
    }, "reading|hit|not needed / too much");

    rows("mern-mini-express", "The list and the index i", [
        "layers: use_/ GET_/hello GET_/fail error | i: 0 | request: GET_/fail* :: Four layers were added. A request comes in.",
        "layers: use_/* GET_/hello GET_/fail error | i: 1 | request: X-Mini=yes+ :: Layer 1 fits every path. It sets a header and calls `next()`.",
        "layers: use_/+ GET_/hello~ GET_/fail error | i: 2 | request: wrong_path :: Layer 2 is for another path. The loop continues on its own.",
        "layers: use_/+ GET_/hello~ GET_/fail* error | i: 3 | request: handler_runs* :: Layer 3 fits. Its async function starts ...",
        "layers: use_/+ GET_/hello~ GET_/fail! error | i: 3 | request: promise_rejected! :: ... and fails. The promise is rejected.",
        "layers: use_/+ GET_/hello~ GET_/fail! error | i: 3 | request: next(err)* :: `.catch(next)` turns this into `next(err)`.",
        "layers: use_/+ GET_/hello~ GET_/fail! error* | i: 4 | request: 4_parameters+ :: Now only layers with four parameters count. This one fits.",
        "layers: use_/+ GET_/hello~ GET_/fail! error+ | request: 500_caught_boom+ :: It answers. Nobody calls `next()`, and the loop ends.",
        "layers: a_list+ | next(): i++_and_go_on+ :: !!That is all of Express: a list, an index, and two ways to continue.",
    ], "running|done|failed");

    rows("q-four-params", "Who gets the error?", {
        three: ["(err, req, res)", [
            "handler: throws* | your_function: length=3 | default: length=4 :: A route throws an error.",
            "handler: throws! | your_function: length=3* | default: length=4 :: Express looks at your function: 3 parameters.",
            "handler: throws! | your_function: skipped! | default: length=4 :: So it is a normal middleware, and those are skipped now.",
            "handler: throws! | your_function: skipped! | default: HTML_page! :: The built-in handler answers with an HTML page.",
            "your_function: skipped! :: !!The name `err` means nothing to Express. It only counts.",
        ]],
        four: ["(err, req, res, next)", [
            "handler: throws* | your_function: length=4 | default: length=4 :: The same error.",
            "handler: throws! | your_function: length=4* | default: length=4 :: Four parameters: an error handler.",
            "handler: throws! | your_function: runs+ | default: not_needed~ :: Your function is called with the error.",
            "handler: throws! | your_function: 500_JSON+ | default: not_needed~ :: The React app gets JSON, as expected.",
            "your_function: 500_JSON+ :: !!Write all four parameters, even if you do not use `next`.",
        ]],
    }, "looking|works|error / skipped");

    flow("mern-layers", "A request through the layers", "h:HTTP@0,0.9 r:Route@1.2,0.9 s:Service@2.5,0.9 p:Repository@3.9,0.9 d:MongoDB@5.3,0.9 j:Night_job@1.2,2.1 t:Test@2.5,2.1 f:Fake@3.9,2.1", "h>r r>s s>p p>d j>s t>s s>f", {
        request: ["A normal request", [
            "h* r s p d j~ t~ f~ j>s~ t>s~ s>f~ h=POST_/orders :: An HTTP request arrives.",
            "h+ h>r* r* r=body_->_lines s p d j~ t~ f~ j>s~ t>s~ s>f~ :: The route reads the body and calls one function.",
            "h+ r+ r>s* s* s=shipping_free? p d j~ t~ f~ j>s~ t>s~ s>f~ :: The service applies the rules. It does not know what HTTP is.",
            "h+ r+ s? s>p* p* p=find_by_ids d j~ t~ f~ j>s~ t>s~ s>f~ :: It asks the repository for books.",
            "p+ p>d* d* s? h+ r+ j~ t~ f~ j>s~ t>s~ s>f~ :: Only the repository speaks to MongoDB.",
            "d+ p+ s+ s=order r* r=201_+_JSON h j~ t~ f~ j>s~ t>s~ s>f~ :: The result goes back. The route turns it into a status and JSON.",
            "h+ r+ s+ p+ d+ j~ t~ f~ j>s~ t>s~ s>f~ :: !!Each layer translates once. The rules stand in the middle, free of technology.",
        ]],
        reuse: ["Other doors", [
            "s j r~ h~ p d t f~ h>r~ r>s~ s>f~ t>s~ :: The same service, now without HTTP.",
            "j* j>s* s* s=cancel(id) r~ h~ p d t f~ h>r~ r>s~ s>f~ t>s~ :: The nightly job calls the same function as the route.",
            "j+ s+ s>p* p* p>d* d* r~ h~ t f~ h>r~ r>s~ s>f~ t>s~ :: The same rules, the same queries.",
            "t* t>s* s* f p~ d~ s>p~ p>d~ r~ h~ h>r~ r>s~ j j>s~ :: A test calls it as well.",
            "t* s>f* f* f=a_Map s* p~ d~ s>p~ p>d~ r~ h~ h>r~ r>s~ j j>s~ :: Instead of the repository, it passes in a simple object.",
            "t+ s+ f+ p~ d~ s>p~ p>d~ r~ h~ h>r~ r>s~ j j>s~ t=0.3_ms :: No server, no database, less than a millisecond.",
            "s+ j+ t+ r h p d f h>r r>s s>p p>d s>f :: !!If the rules need no technology, everyone can use them: routes, jobs and tests.",
        ]],
    }, { px: 146, legend: "active|done||waiting" });

    flow("q-fake-repo", "One service, two worlds", "m:main.js@0,0 t:test.js@0,1.6 s:Service@1.7,0.8 r:Real_repository@3.4,0 f:Fake_(a_Map)@3.4,1.6", "m>s t>s s>r s>f", [
        "m t s r f s=needs:_books.findMany :: The service only says what it **needs**.",
        "m* m>s* s* s>r* r* t f s>f t>s :: In real operation, `main.js` passes in the repository with MongoDB.",
        "m+ s+ r+ t f s=needs:_books.findMany r=query,_index,_network :: The service calls `findMany`. It does not know what is behind it.",
        "t* t>s* s* s>f* f* m r s>r m>s :: In the test, `test.js` passes in an object with the same function.",
        "t* s* f+ f=2999_cents m r s>r m>s :: The fake returns exactly the border value that you want to test.",
        "t+ s+ f+ t=shipping_=_490 m r s>r m>s :: Result: 490. The next value, 3000, gives 0.",
        "m+ t+ s+ r+ f+ :: !!Pass dependencies in instead of importing them. Then every part can be replaced.",
    ], { px: 170, legend: "active|done" });

    rows("mern-pagination", "Page 2, while a new book appears", {
        offset: ["Offset: skip 3", [
            "list: G F E D C B A | page_1: | page_2: :: Seven books, newest first. Three per page.",
            "list: G* F* E* D C B A | page_1: G F E | page_2: :: Page 1: skip 0, limit 3.",
            "list: H* G F E D C B A | page_1: G F E | page_2: :: While you read, a new book H appears at the top. Everything moves down by one.",
            "list: H~ G~ F~ E* D* C* B A | page_1: G F E | page_2: E! D C :: Page 2: skip 3. The first three are now H, G, F. So E appears **again**.",
            "page_1: G F E | page_2: E! D C :: Deep in the list, `skip` also reads and throws away everything before it.",
            "page_1: G F E! | page_2: E! D C :: !!Offset counts positions, and positions move.",
        ]],
        cursor: ["Cursor: after E", [
            "list: G F E D C B A | page_1: | page_2: :: The same list.",
            "list: G* F* E* D C B A | page_1: G F E+ | cursor: E* :: Page 1 also returns a bookmark: the last entry was E.",
            "list: H* G F E D C B A | page_1: G F E | cursor: E :: H appears at the top. The bookmark does not move.",
            "list: H G F E+ D* C* B* A | page_1: G F E | page_2: D+ C+ B+ :: Page 2: three books **after E**. The index jumps right there.",
            "page_1: G F E | page_2: D+ C+ B+ | page_3: A+ :: Nothing twice, nothing missing.",
            "page_1: G+ F+ E+ | page_2: D+ C+ B+ :: !!A cursor names a value, not a position. It stays right and is equally fast on every page.",
        ]],
    }, "reading|correct|twice");

    seq("q-idempotency", "Pay, and the answer gets lost", "App|Server|keys", {
        none: ["Without a key", [
            "0>1 POST /orders :: The customer pays.",
            "@1 order 1 created :: The server creates the order.",
            "1>0 201 ... lost :: The train enters a tunnel. The answer never arrives.",
            "@0 did it work? :: The app does not know. It tries again.",
            "0>1 POST /orders :: The same request.",
            "@1 order 2 created :: For the server, this is a new order.",
            "1>0 201 order 2 :: !!Two orders, two payments, one angry customer.",
        ]],
        key: ["Idempotency-Key", [
            "0>1 POST /orders, key 7f3a :: The app has invented a key for this **purchase**.",
            "1>2 insert 7f3a :: The server reserves the key. It is new.",
            "@1 order 1 created :: It does the work ...",
            "1>2 store the answer under 7f3a :: ... and keeps the answer.",
            "1>0 201 ... lost :: The answer is lost again.",
            "0>1 POST /orders, key 7f3a :: Second attempt with the **same** key.",
            "1>2 insert 7f3a: already there :: The unique key refuses it.",
            "2>1 stored answer: order 1 :: So the server reads what it answered the first time.",
            "1>0 201 order 1 :: !!One purchase, one order, no matter how often the app asks.",
        ]],
    }, { gap: 260 });

    seq("mern-refresh-rotation", "Refresh tokens are used once", "Ann|Server|Thief", [
        "0>1 login :: Ann logs in.",
        "1>0 access (10 min) + R1 :: She gets a short access token and the refresh token R1.",
        "@2 steals R1 :: A thief copies R1 from her computer.",
        "0>1 refresh with R1 :: After ten minutes, Ann's browser asks for a new token.",
        "@1 R1 used, issue R2 :: R1 is crossed out. R2 belongs to the same family.",
        "1>0 access + R2 :: Ann notices nothing.",
        "2>1 refresh with R1 :: Now the thief tries the stolen token.",
        "@1 R1 used twice: theft! :: The server knows: two people have this token.",
        "@1 delete the whole family :: It cannot know who is the real Ann. So it ends **all** tokens of this family.",
        "1>2 401 :: The thief is out.",
        "1>0 401, please log in :: !!Ann must log in once more. In return, a theft lasts minutes and not months.",
    ], { gap: 250 });

    seq("q-refresh-once", "Three requests meet an expired token", "Page|Client code|Server", {
        naive: ["Everyone refreshes", [
            "0>1 books, cart, me :: The page starts three requests.",
            "1>2 three times: expired :: All three get 401.",
            "1>2 refresh with R1 :: The first one renews the token.",
            "2>1 R2 :: R1 is now used.",
            "1>2 refresh with R1 :: The second one also sends R1.",
            "@2 used twice: theft! :: The protection strikes.",
            "2>0 logged out :: !!The app has attacked itself.",
        ]],
        once: ["One shared promise", [
            "0>1 books, cart, me :: The same three requests.",
            "1>2 three times: expired :: All get 401.",
            "1>2 refresh with R1 :: The first one starts the refresh and stores the **promise**.",
            "@1 the others wait for it :: The second and third find a running refresh and wait.",
            "2>1 access + R2 :: One answer for all.",
            "1>2 books, cart, me again :: All three repeat their request with the new token.",
            "2>0 200, 200, 200 :: !!`running ??= refresh()` - one line, and the race is gone.",
        ]],
    }, { gap: 250 });

    seq("mern-idor", "Ann changes the number in the address", "Ann|Route|Database", {
        hole: ["Only logged in?", [
            "0>1 GET /orders/o1 :: Ann opens her own order.",
            "1>0 her order :: All is fine.",
            "0>1 GET /orders/o2 :: She changes one character in the address.",
            "@1 logged in? yes :: The route checks the login. Ann is logged in.",
            "1>2 findOne({ _id: o2 }) :: It asks for the order, without asking **whose** it is.",
            "2>1 Bob's order :: The database returns what was asked for.",
            "1>0 200 Bob's address :: !!Logged in does not mean allowed. A small script now copies all orders.",
        ]],
        safe: ["Rule in the query", [
            "0>1 GET /orders/o2 :: The same attempt.",
            "@1 logged in? yes: ann :: The route knows who is asking.",
            "1>2 findOne({ _id: o2, customer: ann }) :: The owner is part of the question.",
            "2>1 null :: There is no order o2 that belongs to Ann.",
            "1>0 404 Not found :: She does not even learn that o2 exists.",
            "@2 nothing left the database :: !!What the query cannot find, the route cannot give away.",
        ]],
    }, { gap: 270 });

    flow("q-tenant", "Who adds the tenant?", "r:Route@0,0.6 w:forTenant(acme)@1.7,0.6 c:invoices@3.5,0.6", "r>w w>c", [
        "r w c c=acme_and_zeta :: One collection with the invoices of two companies.",
        "r* w c r=find({_open_}) c=acme_and_zeta :: A new developer writes a query and forgets the tenant.",
        "r+ r>w* w* c w=AND_tenantId:_acme c=acme_and_zeta :: The query goes through the wrapper, which adds the condition.",
        "w+ w>c* c* r c=only_acme :: The database sees both conditions.",
        "c+ w+ r+ r=2_invoices_of_acme :: The result is right, although the developer forgot something.",
        "r* r=tenantId:_zeta r>w* w* w=AND_tenantId:_acme c :: And if somebody asks for the other tenant on purpose?",
        "w+ w>c+ c! c=zeta_AND_acme:_none r=[] :: Both conditions together match nothing.",
        "r+ w+ c+ :: !!Do not hope that nobody forgets. Build it so that forgetting is impossible.",
    ], { px: 185, legend: "active|done|empty" });

    seq("mern-oauth", "Sign in with Google", "Browser|Your server|Google", [
        "0>1 GET /auth/google :: Ann clicks \"Sign in with Google\".",
        "@1 state, verifier, nonce :: Your server invents three random values and stores them in the session.",
        "1>0 redirect to Google + challenge :: The browser is sent to Google. Only the hash of the verifier travels along.",
        "0>2 password, second factor :: Ann logs in **at Google**. Your app sees none of it.",
        "2>0 redirect /callback?code&state :: Google sends her back with a short-lived code.",
        "0>1 GET /callback?code&state :: The browser delivers the code.",
        "@1 state matches? yes :: Your server checks that this login was started here.",
        "1>2 code + verifier + secret :: Now server talks to server. The browser does not see this.",
        "2>1 ID token: sub 1098, email :: Google checks everything and answers who Ann is.",
        "@1 find or create user 1098 :: Your server finds the user by `sub`.",
        "1>0 Set-Cookie: sid=8f3a :: !!At the end stands your own, normal session. Google was only the witness.",
    ], { gap: 260 });

    seq("q-oauth-state", "The link of the attacker", "Attacker|Ann's browser|Your server", {
        open: ["Without state", [
            "@0 starts a login with his account :: The attacker begins a login and stops before the last step.",
            "0>1 /callback?code=HIS_CODE :: He sends Ann the link, hidden in a picture.",
            "1>2 GET /callback?code=HIS_CODE :: Her browser opens it.",
            "@2 the code is valid :: It is a real code. It just belongs to the attacker.",
            "2>1 logged in (as him) :: Ann is now in **his** account and does not notice.",
            "@1 saves her credit card :: What she saves there, he can read.",
            "@0 reads it :: !!The code was genuine, but the login was not hers.",
        ]],
        state: ["With state", [
            "0>1 /callback?code=HIS_CODE&state=xyz :: The same link.",
            "1>2 GET /callback... :: Her browser opens it.",
            "@2 state in Ann's session? none :: Ann has never started a login.",
            "2>1 403 not started here :: The server refuses.",
            "@1 nothing happened :: Ann stays in her own account.",
            "@0 gets nothing :: !!`state` ties the end of a login to its beginning, in the same browser.",
        ]],
    }, { gap: 250 });

    seq("mern-csrf", "A foreign page sends a form", "evil.example|Browser|shop.example", {
        none: ["SameSite=None", [
            "@1 cookie sid of the shop :: Ann is logged in to the shop.",
            "0>1 hidden form + submit() :: She opens an evil page in another tab. It contains a form that sends itself.",
            "1>2 POST /me/email + Cookie: sid :: The browser sends it to the shop **with her cookie**.",
            "@2 it is Ann! :: For the server, the request looks genuine.",
            "2>1 204 changed :: Her email address now belongs to the attacker.",
            "0>2 forgot password... :: !!The attacker never saw the cookie. He let the browser use it.",
        ]],
        lax: ["SameSite=Lax", [
            "@1 cookie sid; SameSite=Lax :: The same cookie, one more word.",
            "0>1 hidden form + submit() :: The same evil page.",
            "@1 POST from a foreign page :: The browser compares the origin of the page with the target.",
            "1>2 POST /me/email, no cookie :: It leaves the cookie out.",
            "2>1 401 who are you? :: The server does not know who is asking.",
            "@2 nothing changed :: !!`Lax` is the default in many browsers. Set it yourself anyway, and check the origin as a second layer.",
        ]],
    }, { gap: 270 });

    bars("q-rate-limit", "Attempts that get through, of 10,000", {
        ip: ["Limit per IP only", [
            "A:_1_computer=20+ :: Attack A comes from one address. After 20 attempts it is over.",
            "A:_1_computer=20+ B:_many_computers,_many_accounts=10000! :: Attack B: each computer tries once. The limit never strikes.",
            "A:_1_computer=20+ B:_many_computers,_many_accounts=10000! C:_many_computers,_one_account=10000! :: Attack C: the same.",
            "B:_many_computers,_many_accounts=10000! C:_many_computers,_one_account=10000! :: !!Addresses are cheap. An IP limit stops only simple attacks.",
        ]],
        both: ["IP + account", [
            "A:_1_computer=10+ :: The account limit is lower: 10 attempts for A.",
            "A:_1_computer=10+ C:_many_computers,_one_account=10+ :: C is stopped as well: all attempts aim at the same account.",
            "A:_1_computer=10+ C:_many_computers,_one_account=10+ B:_many_computers,_many_accounts=10000! :: B gets through: one try per account is normal behaviour.",
            "A:_1_computer=10+ C:_many_computers,_one_account=10+ B:_many_computers,_many_accounts=10000! :: !!B needs other answers: forbid leaked passwords, second factor, and an alarm when the overall rate of failures rises.",
        ]],
    }, "now|stopped|gets through");

    seq("mern-presigned", "Upload a cover, directly to the storage", "Browser|Your server|Storage", [
        "0>1 POST /uploads (png, 48 KB) :: The browser asks for permission. It sends no file yet.",
        "@1 allowed? size and type ok? :: The server checks login, size and type.",
        "@1 key = random, state = waiting :: It invents a name and makes a note in MongoDB.",
        "1>0 signed URL, 5 minutes :: It signs a permission. No request to the storage is needed for this.",
        "0>2 PUT 48 KB :: The browser sends the bytes **directly** to the storage.",
        "@2 signature ok? stored :: The storage checks the signature and saves the file.",
        "0>1 done :: The browser says that it is finished.",
        "1>2 HEAD: is it there? :: The server does not simply believe it.",
        "2>1 yes, 48 KB :: Size and first bytes are right.",
        "@1 state = ready :: !!Your server decided everything and carried nothing.",
    ], { gap: 260 });

    bars("q-upload-memory", "Memory for 200 uploads of 100 MB (container: 1,000 MB)", [
        "limit=1000 memoryStorage=100* :: One upload with `memoryStorage`: 100 MB. In a test, that is fine.",
        "limit=1000 memoryStorage=900* :: Nine at the same time: 900 MB.",
        "limit=1000 memoryStorage=1100! :: Eleven: over the limit. The process is killed, and **all** uploads are lost.",
        "limit=1000 memoryStorage=20000! :: All 200 would need 20 GB.",
        "limit=1000 stream=13+ :: As a stream, there is only one small piece per upload in memory.",
        "limit=1000 stream=13+ presigned=0+ :: With presigned URLs, not a single byte passes through your server.",
        "limit=1000 stream=13+ presigned=0+ :: !!Memory = size in RAM x simultaneous users. Make the first factor small.",
    ], "uploading|fine|crash", " MB");

    rows("mern-stale-time", "One cache entry over time (staleTime: 60 s)", [
        "time: 0_s | cache: empty~ | page: Loading... | request: sent* :: The first component asks for `[\"reviews\"]`. The cache is empty.",
        "time: 0_s | cache: empty~ | page: Loading... | request: shared* :: A second component wants the same key. It joins the running request.",
        "time: 1_s | cache: fresh+ | page: 10_reviews+ | request: done :: The answer is stored and serves both.",
        "time: 30_s | cache: fresh+ | page: 10_reviews+ | request: none+ :: You leave the page and come back. 30 seconds are less than 60: no request.",
        "time: 90_s | cache: stale? | page: 10_reviews+ | request: in_the_background* :: After 90 seconds the entry is **stale**. It is shown at once and renewed at the same time.",
        "time: 91_s | cache: fresh+ | page: 12_reviews+ | request: done :: The new data replaces the old. No loading text appeared.",
        "time: 95_s | cache: invalidated! | page: 12_reviews | request: sent* :: You write a review. `invalidateQueries` makes the entry old immediately.",
        "time: 96_s | cache: fresh+ | page: 13_reviews+ | request: done :: !!Fresh: use it. Stale: use it and renew it. Invalidated: renew it now.",
    ], "loading|good|marked as old|stale");

    rows("q-invalidate", "Keys are built like folders", {
        dune: ["[\"books\", \"dune\"]", [
            "books: page_1 dune dune/reviews | me: me :: Four entries in the cache.",
            "books: page_1 dune* dune/reviews | me: me :: The key itself is hit.",
            "books: page_1 dune! dune/reviews! | me: me :: So is everything **below** it: the reviews.",
            "books: page_1? dune! dune/reviews! | me: me+ :: The list also shows the average, and it stays old.",
            "books: page_1? dune! dune/reviews! | me: me+ :: !!Exact, but the list was forgotten here.",
        ]],
        books: ["[\"books\"]", [
            "books: page_1 dune dune/reviews | me: me :: The same four entries.",
            "books: page_1* dune* dune/reviews* | me: me :: `[\"books\"]` is the beginning of three keys.",
            "books: page_1! dune! dune/reviews! | me: me+ :: All three are marked as old.",
            "books: page_1+ dune? dune/reviews? | me: me+ :: Only what is **visible** is loaded at once. The rest waits until somebody needs it.",
            "books: page_1+ dune? dune/reviews? | me: me+ :: !!Rather one level too high than one too low. Invisible entries cost nothing.",
        ]],
    }, "hit|fine|marked as old|old");

    seq("mern-realtime", "Order status: paid, then shipped", "Browser|Server", {
        poll: ["Polling", [
            "0>1 status? :: The browser asks.",
            "1>0 paid :: Paid.",
            "0>1 status? :: Five seconds later it asks again.",
            "1>0 paid :: Nothing new. This trip was for nothing.",
            "@1 shipped :: The order is shipped.",
            "0>1 status? :: Up to five seconds pass before the next question.",
            "1>0 shipped :: !!Simple and robust. The price is many questions and a small delay.",
        ]],
        sse: ["SSE", [
            "0>1 GET /orders/live :: The browser asks once.",
            "1>0 id: 1, paid ... :: The answer begins, but does not end.",
            "@1 shipped :: The order is shipped.",
            "1>0 id: 2, shipped :: The server writes one more line. It arrives at once.",
            "@0 connection lost :: A tunnel. The browser reconnects on its own ...",
            "0>1 GET, Last-Event-ID: 2 :: ... and says what it has seen.",
            "1>0 id: 3, delivered :: !!One question, many answers, and a bookmark for the way back.",
        ]],
        ws: ["WebSocket", [
            "0>1 GET + Upgrade :: The browser asks to change the protocol.",
            "1>0 101 Switching Protocols :: From now on, both may speak at any time.",
            "0>1 join: order-7 :: The browser joins a room.",
            "1>0 paid :: The server sends.",
            "0>1 where is my parcel? :: The browser sends too, without a new request.",
            "1>0 Bob from support: ... :: Someone answers.",
            "@1 rooms, heartbeats, reconnect :: !!The most powerful way, and the one with the most work. Use it when **both** sides speak often.",
        ]],
    }, { gap: 340 });

    flow("q-two-servers", "Ann is on server 1, Bob on server 2", "a:Ann@0,0 b:Bob@0,1.8 s:Server_1@1.5,0 t:Server_2@1.5,1.8 r:Redis_channel@3.1,0.9", "a>s s>r r>s r>t t>b s>a", {
        local: ["Without a channel", [
            "a b s t r~ s>r~ r>s~ r>t~ :: Two servers. Each knows only its own connections.",
            "a* a>s* s* b t r~ s>r~ r>s~ r>t~ a=\"hello\" :: Ann sends a message to the room.",
            "a s* s=who_is_in_the_room? b t r~ s>r~ r>s~ r>t~ :: Server 1 looks at its list: only Ann.",
            "a s t b! b=sees_nothing r~ s>r~ r>s~ r>t~ :: Bob is in the room too, but server 1 does not know him.",
            "a s t b! r~ s>r~ r>s~ r>t~ :: !!With one server it works perfectly. With the second one, half of the messages are gone.",
        ]],
        redis: ["With pub/sub", [
            "a b s t r r=both_listen :: Both servers listen to the same channel.",
            "a* a>s* s* b t r a=\"hello\" :: Ann sends her message.",
            "s+ s>r* r* a b t :: Server 1 does not deliver it itself. It publishes it.",
            "r+ r>s* r>t* s* t* a b :: Redis gives it to **all** listeners, also to the sender.",
            "s+ t+ t>b* b+ s>a* a+ r b=\"hello\" :: Each server delivers to its own connections.",
            "a+ b+ s+ t+ r+ :: !!A connection belongs to one process. So events must reach every process.",
        ]],
    }, { px: 175, legend: "active|done|nothing arrives" });

    seq("mern-cache-aside", "Read, read, write, read", "Server|Redis|MongoDB", [
        "0>1 GET book:dune :: First look into the cache.",
        "1>0 (nil) :: Miss: there is nothing.",
        "0>2 findOne(dune) :: So ask the database.",
        "2>0 { price: 9 } :: That took 8 ms.",
        "0>1 SET book:dune EX 60 :: Keep a copy for 60 seconds.",
        "0>1 GET book:dune :: The next request ...",
        "1>0 { price: 9 } :: ... is a hit: 0.3 ms, and the database notices nothing.",
        "0>2 updateOne(price: 12) :: The price changes. First the truth ...",
        "0>1 DEL book:dune :: ... then throw away the copy.",
        "0>1 GET book:dune -> miss :: The next reader finds nothing ...",
        "0>2 findOne(dune): 12 :: !!... and fetches the new price. On writing, delete the copy. Do not repair it.",
    ], { gap: 250 });

    rows("q-stampede", "The key expires. Five requests arrive", {
        naive: ["Everybody calculates", [
            "cache: list+ | requests: | database: :: The list is in the cache. All is quiet.",
            "cache: expired! | requests: 1 2 3 4 5 | database: :: The key expires, and five requests arrive.",
            "cache: empty! | requests: 1* 2* 3* 4* 5* | database: :: Each looks into the cache and finds nothing.",
            "cache: empty! | requests: 1? 2? 3? 4? 5? | database: query! query! query! query! query! :: Each starts the same heavy query.",
            "cache: empty! | requests: 1? 2? 3? 4? 5? | database: slower! and_slower! :: Together they slow down the database, so even more requests arrive in the meantime.",
            "cache: list+ | database: 5_times_the_same_work! :: !!The more popular a key, the harder the moment when it expires.",
        ]],
        single: ["Single flight", [
            "cache: expired! | requests: 1 2 3 4 5 | running: | database: :: The same moment.",
            "cache: empty | requests: 1* 2 3 4 5 | running: promise* | database: query* :: The first request starts the query and stores its promise.",
            "cache: empty | requests: 1? 2? 3? 4? 5? | running: promise* | database: query* :: All others find the promise and wait for it.",
            "cache: list+ | requests: 1? 2? 3? 4? 5? | running: done+ | database: 1_query+ :: The result arrives and is stored.",
            "cache: list+ | requests: 1+ 2+ 3+ 4+ 5+ | database: 1_query+ :: All five are answered.",
            "cache: list+ | database: 1_query+ :: !!Do not only cache results. Share work that is already running.",
        ]],
    }, "now|done|problem|waiting");

    rows("mern-queue", "The mail server is busy", [
        "api: POST_/orders* | waiting: | worker: | failed: :: A customer orders.",
        "api: 201+ | waiting: mail_o1* | worker: | failed: :: The API saves the order, adds a job and answers after 20 ms.",
        "api: | waiting: | worker: mail_o1* | failed: :: The worker takes the job.",
        "api: | waiting: | worker: mail_o1! | failed: :: The mail server says \"busy\".",
        "api: 201+ | waiting: mail_o1_(in_2_s)? | worker: free | failed: :: The job goes back with a delay. Meanwhile, new orders are accepted as usual.",
        "api: | waiting: mail_o1_(in_4_s)? | worker: free | failed: :: Second failure, longer pause.",
        "api: | waiting: | worker: mail_o1+ | failed: :: Third attempt: sent.",
        "api: | waiting: | worker: | failed: mail_o9! :: A job that fails every time ends up in the list of failed jobs. An alarm calls a human.",
        "api: fast+ | worker: patient+ :: !!The customer waits only for what is important. The rest may take its time.",
    ], "now|done|failed|waiting");

    bars("q-backoff", "When does attempt n take place? (the mail server is down for 3,600 s)", {
        now: ["Immediately, 3 attempts", [
            "outage=3600 attempt_1=0! :: The first attempt fails.",
            "outage=3600 attempt_1=0! attempt_2=0! :: The second one, a millisecond later, as well.",
            "outage=3600 attempt_1=0! attempt_2=0! attempt_3=0! :: And the third. Now the job is given up.",
            "outage=3600 attempt_3=0! :: !!All attempts are used up before anybody at the mail service has even noticed the problem.",
        ]],
        exp: ["Exponential, 12 attempts", [
            "outage=3600 attempt_1=0! attempt_2=2! attempt_3=6! :: The first ones come quickly. This helps with short hiccups.",
            "outage=3600 attempt_3=6! attempt_6=62! :: After a minute, six attempts have been made.",
            "outage=3600 attempt_6=62! attempt_9=510! :: Then it gets calmer. The mail server is not flooded.",
            "outage=3600 attempt_9=510! attempt_11=2046! :: After half an hour, still failing.",
            "outage=3600 attempt_11=2046! attempt_12=4094+ :: Attempt 12 comes after the outage: sent.",
            "outage=3600 attempt_12=4094+ :: !!Doubling the pause covers seconds and hours with few attempts.",
        ]],
    }, "now|success|failed", " s");

    flow("mern-shared-schema", "One schema, two checks", "s:shared/_NewReview@1.7,0 f:Form@0.4,1.2 r:Route@3,1.2 a:Attacker@0.4,2.4 m:MongoDB@4.5,1.2", "s>f s>r f>r a>r r>m", [
        "s* f r a~ m a>r~ s=text_>=_10_characters :: The rule is written down once, in `shared`.",
        "s+ s>f* f* s>r* r* a~ m a>r~ :: Form and route import the same file.",
        "f* f=\"Great\":_too_short s+ s>f+ s>r+ r a~ m a>r~ :: The user types five letters. The form reports it at once, without a request.",
        "f+ f>r* r* s+ s>f+ s>r+ a~ m a>r~ f=\"Great_until...\" :: Now the text is long enough. The form sends it.",
        "r+ r>m* m+ f+ s+ s>f+ s>r+ a~ a>r~ r=checked_again :: The route checks it again with the same rule and saves it.",
        "a* a>r* r* a=\"x\"_with_curl f s+ s>f+ s>r+ m :: Someone calls the API without the form.",
        "a! a=400 a>r r+ r=same_message f s+ s>f+ s>r+ m :: The same rule, the same message.",
        "s+ f+ r+ m+ s>f+ s>r+ :: !!The form checks for comfort, the route for safety. With one file, they can never disagree.",
    ], { px: 158, legend: "active|ok|refused" });

    flow("q-import-graph", "How Mongoose got into the browser", "c:client/main@0,0.9 i:shared/index@1.5,0.9 r:shared/review@3,0 b:shared/Book@3,1.8 z:zod@4.4,0 m:mongoose@4.4,1.8", "c>i i>r i>b r>z b>m", [
        "c i r b z m c=needs_NewReview :: The client needs only one schema.",
        "c* c>i* i* r b z m :: It imports it from the collecting file `shared/index`.",
        "c+ i+ i>r* r* r>z* z* b m c>i+ :: That file leads to the schema and to Zod. This is what we want.",
        "c+ i+ i>b! b! r+ z+ m c>i+ i>r+ r>z+ :: But it also exports the model ...",
        "b! b>m! m! m=1_MB c+ i+ r+ z+ c>i+ i>r+ r>z+ i>b! :: ... and the model needs Mongoose. All of this is now in the bundle.",
        "b~ m~ i>b~ b>m~ i* i=only_review c+ r+ z+ c>i+ i>r+ r>z+ :: The model moves to `server/`. The connection is cut.",
        "c+ i+ r+ z+ b~ m~ i>b~ b>m~ c>i+ i>r+ r>z+ :: !!An import pulls in everything behind it. Check the chain, not only the first line.",
    ], { px: 162, legend: "active|wanted|unwanted" });

    flow("mern-test-levels", "What each kind of test covers", "p:Page@0,0.7 r:Route@1.3,0.7 s:Service@2.6,0.7 m:MongoDB@3.9,0.7 x:Payment@3.9,1.9", "p>r r>s s>m s>x", {
        unit: ["Unit test", [
            "p~ r~ s m~ x~ p>r~ r>s~ s>m~ s>x~ :: Only the rules, nothing around them.",
            "s* s=shipping(3000) p~ r~ m~ x~ p>r~ r>s~ s>m~ s>x~ :: Call a function with a border value.",
            "s+ s=0_cents,_0.1_ms p~ r~ m~ x~ p>r~ r>s~ s>m~ s>x~ :: Compare the result. Hundreds of these run in a second.",
            "s+ m? m=query_correct? r? r=status_correct? p~ x~ p>r~ r>s~ s>m~ s>x~ :: But nobody has checked the route and the query.",
            "s+ :: !!Fast and exact, but blind to everything between the parts.",
        ]],
        integration: ["Integration test", [
            "p~ r s m x p>r~ :: Route, service and a **real** MongoDB. Only the payment is replaced.",
            "p~ r* r=POST_/orders p>r~ s m x :: The test sends a real HTTP request.",
            "p~ r+ r>s* s* p>r~ m x :: Middleware, validation and rules run as in production.",
            "p~ r+ s+ s>m* m* s>x* x=fake:_paid p>r~ :: The query runs on a real database. The payment answers what the test needs.",
            "p~ r+ s+ m+ x+ p>r~ r=201 m=stock:_0 :: The test checks the answer **and** the database.",
            "p~ p>r~ r+ s+ m+ :: !!20 ms per test, and most real mistakes are found here.",
        ]],
        e2e: ["End to end", [
            "p r s m x :: Everything, with a real browser.",
            "p* r s m x p=click_\"Buy\" :: Playwright clicks like a customer.",
            "p+ p>r* r* r>s* s* s>m* m* s>x* x* x=test_mode :: The click goes through all parts.",
            "p* p=\"Thank_you\" r+ s+ m+ x+ :: The test waits until the page shows \"Thank you\".",
            "p+ r+ s+ m+ x+ p=5_seconds :: Slow, and more easily disturbed.",
            "p+ r+ s+ m+ x+ :: !!Only for the few journeys that must never break.",
        ]],
    }, { px: 160, legend: "active|checked||not checked" });

    rows("q-mock-lies", "The query contains a typo: autor", {
        mock: ["Mocked collection", [
            "route: find({_autor:_\"herbert\"_})* | collection: mock | test: :: The field is called `author`. The route is wrong.",
            "route: find({_autor:_\"herbert\"_}) | collection: mock:_always_[Dune]* | test: :: The mock does not look at the filter at all.",
            "collection: [Dune] | test: 1_book_expected:_ok+ :: The test is happy.",
            "test: green+ | production: empty_list! :: In production, nobody finds a book.",
            "test: green! :: !!This test only checks that the mock returns what you told it to return.",
        ]],
        real: ["Real MongoDB", [
            "route: find({_autor:_\"herbert\"_})* | collection: Dune:herbert Emma:austen | test: :: The same mistake, with real data.",
            "route: find({_autor:_\"herbert\"_}) | collection: Dune:herbert* Emma:austen* | test: :: The database really searches.",
            "collection: 0_hits! | test: 1_book_expected* :: No document has a field `autor`.",
            "test: red! | production: never_got_there+ :: The test fails, five seconds after the typo.",
            "test: red! | production: safe+ :: !!Mock what belongs to others. Your own database belongs in the test.",
        ]],
    }, "now|good|wrong");

    flow("mern-observability", "The alarm goes off at 14:05", "a:Alarm@0,0.7 m:Metrics@1.3,0.7 t:Traces@2.6,0.7 l:Logs@3.9,0.7 f:Repair@5.2,0.7", "a>m m>t t>l l>f", [
        "a* m t l f a=orders_slow! :: The phone rings. The alarm says what users feel: orders take too long.",
        "a+ a>m* m* t l f m=p95:_4_s,_since_14:05 :: The dashboard shows **what** and **since when**. Only `POST /orders`, not the other routes.",
        "a+ m+ m>t* t* l f t=payment:_4,020_ms :: A trace of a slow request shows **where**: the payment takes 4 of 4.1 seconds.",
        "a+ m+ t+ t>l* l* f l=r-88:_retry_3,_timeout :: With the request ID, you find the log lines. They say **why**.",
        "a+ m+ t+ l+ l>f* f* f=time_limit_1_s :: Now you can act: shorter time limit, fewer retries.",
        "a m* t l f+ m=p95:_0.3_s :: The metric proves that it worked.",
        "a+ m+ t+ l+ f+ :: !!Metrics say what, traces say where, logs say why. In this order you search from large to small.",
    ], { px: 148, legend: "looking|done" });

    bars("q-percentiles", "100 requests, sorted by duration", [
        "p50=60* :: 94 requests take 60 ms. The one in the middle, p50, is one of them.",
        "p50=60 average=120* :: The average is 120 ms. Not a single request took this long.",
        "p50=60 average=120 p95=1060! :: The 95th of 100 takes 1,060 ms. These are the customers who complain.",
        "p50=60 average=120 p95=1060! p99=1060! :: So does the 99th.",
        "p50=60+ average=120? p95=1060! :: If a page makes 10 requests, 46 % of the visitors meet a slow one.",
        "p50=60+ average=120? p95=1060! :: !!The average describes nobody. Watch p95 and p99.",
    ], "look here|typical|slow|misleading", " ms");

    rows("mern-docker-layers", "You change one letter in server.js", {
        bad: ["COPY . . first", [
            "layers: base COPY_everything npm_ci build :: Four layers. All of them are in the cache.",
            "change: server.js* | layers: base+ COPY_everything npm_ci build :: Docker checks from top to bottom. The base is unchanged.",
            "change: server.js* | layers: base+ COPY_everything! npm_ci build :: `COPY . .` contains your file. Its content is new.",
            "layers: base+ COPY_everything! npm_ci! build! :: From the first changed layer on, **everything** runs again.",
            "time: 60_s_for_npm_ci! 20_s_for_build! :: One letter, 80 seconds.",
            "layers: base+ COPY_everything! npm_ci! build! :: !!A change throws away all layers below it.",
        ]],
        good: ["package.json first", [
            "layers: base COPY_package.json npm_ci COPY_code build :: One line more.",
            "change: server.js* | layers: base+ COPY_package.json+ npm_ci COPY_code build :: `package.json` has not changed ...",
            "change: server.js* | layers: base+ COPY_package.json+ npm_ci+ COPY_code build :: ... so the packages come from the cache.",
            "layers: base+ COPY_package.json+ npm_ci+ COPY_code! build! :: Only from the code on, the work is done again.",
            "time: 0_s_for_npm_ci+ 20_s_for_build* :: 20 seconds instead of 80.",
            "layers: base+ COPY_package.json+ npm_ci+ COPY_code! build! :: !!Rarely changed things to the top, frequently changed things to the bottom.",
        ]],
    }, "changed|from the cache|built again");

    flow("q-container-localhost", "MONGO_URL in the api container", "", "", {
        wrong: ["localhost", [
            "a m :: Two containers. Each one is like a computer of its own.",
            "a* m a=calls_localhost:27017 :: The app calls `localhost`.",
            "a! m a=that_is_api :: That is the `api` container. Port 27017 is not open there.",
            "a! m a=ECONNREFUSED m=waits_in_vain :: The database is running, but nobody talks to it.",
            "a! m :: !!`localhost` always means \"myself\", for each container a different place.",
        ], "a:api@0,0.9 m:mongo@2.2,0.9", "a>m"],
        right: ["mongo", [
            "a m :: Compose puts both into a common network.",
            "a* m a=calls_mongo:27017 :: The app uses the **name of the service**.",
            "a* a>m* m* m=172.20.0.3 :: The network translates the name into an address.",
            "a+ m+ a>m+ a=connected :: Connected.",
            "a+ m+ a>m+ :: !!Between containers, use the service name. The address comes from the environment.",
        ], "a:api@0,0.9 m:mongo@2.2,0.9", "a>m"],
    }, { px: 180, legend: "active|connected|failed" });

    rows("mern-rolling", "From version 1 to version 2, without a pause", [
        "containers: v1+ v1+ v1+ | traffic: v1 | database: old_shape :: Three containers run version 1.",
        "containers: v1+ v1+ v1+ v2:starts* | traffic: v1 | database: old_shape :: One new container starts. It gets no traffic yet.",
        "containers: v1+ v1+ v1+ v2:ready+ | traffic: v1 v2 | database: old_shape :: Its `/ready` answers 200. Now it gets requests.",
        "containers: v1:finishing? v1+ v1+ v2+ | traffic: v1 v2 | database: old_shape* :: One old container gets SIGTERM. It finishes its requests and stops.",
        "containers: v1+ v2+ v2+ | traffic: v1 v2 | database: old_shape* :: For some minutes, **both** versions work with the same data.",
        "containers: v2+ v2+ v2+ | traffic: v2 | database: old_shape :: All new. If something is wrong, the same procedure leads back.",
        "containers: v2+ v2+ v2+ | database: old_and_new_shape* :: Only now the migration converts the data.",
        "containers: v2+ v2+ v2+ | traffic: v2+ :: !!Every version must work with the data and the clients of the version before it. Then releases are boring.",
    ], "in progress|running|stopped|finishing");

    seq("q-502", "A container is stopped", "Balancer|Container|Kubernetes", {
        hard: ["Stop at once", [
            "0>1 GET /a :: A request is being processed.",
            "2>1 SIGTERM :: The container is to stop.",
            "@1 process ends :: It ends immediately.",
            "1>0 connection cut: 502 :: Request A is cut off in the middle.",
            "0>1 GET /b :: The balancer has not noticed anything yet and sends the next one.",
            "1>0 refused: 502 :: Nobody is there.",
            "@0 notices after 2 s :: !!Two gaps: running requests, and those that come too late.",
        ]],
        soft: ["Graceful", [
            "0>1 GET /a :: The same start.",
            "2>1 SIGTERM :: The container is to stop.",
            "@1 /ready answers 503 :: First it only reports: please send nobody else.",
            "1>0 200 for A :: Request A is finished in peace.",
            "0>1 GET /b :: One more request arrives.",
            "1>0 200 for B :: It is still answered, because the door is still open.",
            "@0 notices: no more traffic :: Now the balancer has understood.",
            "@1 close server, then database :: Only now everything is closed.",
            "@2 exit code 0 :: !!Report, wait, finish, close. Nobody saw an error.",
        ]],
    }, { gap: 250 });

    flow("mern-bottleneck", "Where is the narrow place?", "u:Users@0,0.7 s:Server_CPU@1.4,0.7 p:Connection_pool@2.9,0.7 d:MongoDB@4.5,0.7", "u>s s>p p>d", [
        "u s p d s=15_% p=5_of_5_in_use d=20_% :: Everything is slow, although server and database have hardly anything to do.",
        "u* s? p! d s=15_% p=5_of_5,_80_waiting d=20_% :: The narrow place is in between: five connections, 80 queries in line.",
        "u* s* p! d s=4_servers? p=20_connections d=60_% :: More servers would bring more connections, but also more load. The cause remains.",
        "u p* d* d=query:_50_->_5_ms s p=5_of_5 :: Better: an index makes the query ten times faster. Each connection is free ten times as often.",
        "u+ s+ p+ d+ s=15_% p=2_of_5 d=8_% :: The queue is gone, with the same hardware.",
        "u* s! p+ d+ s=95_% p=4_of_5 d=25_% :: A year later: ten times as many users. Now the CPU of the server is the narrow place.",
        "u+ s+ p+ d+ s=3_copies p=4_of_5_each d=70_% :: Now more copies help. And the next narrow place is already in sight.",
        "u+ s+ p+ d+ :: !!Find the narrowest place, widen it, measure again. Everything else is money without effect.",
    ], { px: 165, legend: "look here|fine|overloaded|idle" });

    bars("q-pool", "Queries per second that fit through (needed: 200)", [
        "needed=200* :: 200 queries per second are wanted.",
        "needed=200 pool_5,_50_ms=100! :: Five connections, 50 ms per query: each manages 20 per second, together 100. Too few.",
        "needed=200 pool_5,_50_ms=100! pool_20,_50_ms=400+ :: Twenty connections: 400. That works, but the database has to do more at the same time.",
        "needed=200 pool_5,_50_ms=100! pool_20,_50_ms=400+ pool_5,_5_ms=1000+ :: Or a faster query: with only five connections, 1,000 fit through.",
        "needed=200 pool_20,_50_ms=400+ pool_5,_5_ms=1000+ :: !!Throughput = connections / duration. The duration is usually the better lever.",
    ], "needed|enough|queue builds up", "/s");

    bars("q-shedding", "Requests that are answered in time, per second (capacity 100, arriving 150)", {
        all: ["Accept everything", [
            "second_1=100+ :: At first, everything looks good: 100 are answered.",
            "second_1=100+ second_5=100? :: But the line grows by 50 each second. The wait is now 2.5 seconds.",
            "second_1=100+ second_5=100? second_10=100? :: After 10 seconds: 5 seconds of waiting. The first users give up.",
            "second_1=100+ second_5=100? second_10=100? second_30=0! :: After 30 seconds, everybody waits longer than they are willing to.",
            "second_30=0! :: !!The server works at full power, and nobody is satisfied.",
        ]],
        shed: ["Refuse early", [
            "second_1=100+ :: 100 are answered, 50 get a 503 at once.",
            "second_1=100+ second_5=100+ :: No line builds up.",
            "second_1=100+ second_5=100+ second_10=100+ :: Those who are served are served quickly.",
            "second_1=100+ second_5=100+ second_10=100+ second_30=100+ :: Also after 30 seconds. And the 50 others try again later.",
            "second_30=100+ :: !!Two thirds happy is better than nobody happy.",
        ]],
    }, "now|in time|too late|waiting", "/s");

    rows("mern-incident", "14:05, orders fail", [
        "time: 14:05 | users: errors! | you: alarm* :: 3 % of all requests answer 500.",
        "time: 14:07 | users: errors! | you: what_has_changed?* | answer: release_at_14:02 :: First question: what has changed?",
        "time: 14:09 | users: errors? | you: roll_back* :: Do not search for the mistake now. First help the users.",
        "time: 14:12 | users: ok+ | you: check_the_metric+ :: The error rate falls to zero. The damage is stopped.",
        "time: 14:30 | users: ok+ | you: compare_old_and_new* | guess: field_renamed :: Now in peace: one guess.",
        "time: 14:40 | users: ok+ | you: test_the_guess+ | proof: old_tabs_send_\"name\" :: Check it with a number from the log. It is right.",
        "time: next_day | users: ok+ | you: report* | change: test_with_the_old_client+ :: The report asks: why could this happen? A new test closes the gap.",
        "users: ok+ | team: wiser+ :: !!First stop the damage, then understand it, then prevent it.",
    ], "now|good|users suffer|recovering");

    rows("q-breaker", "The circuit breaker", [
        "breaker: closed+ | failures: 0 | service: asked+ | user: paid+ :: Normal operation. Every call goes through.",
        "breaker: closed | failures: 1* | service: timeout! | user: waits_1_s! :: The service hangs. First failure.",
        "breaker: closed | failures: 2* | service: timeout! | user: waits_1_s! :: Second.",
        "breaker: OPEN! | failures: 3* | service: timeout! | user: waits_1_s! :: Third. Now the breaker opens.",
        "breaker: OPEN! | failures: 3 | service: left_in_peace+ | user: answer_at_once* :: For a while, nobody asks the service. Users hear \"try again later\" at once, and nothing piles up.",
        "breaker: half_open? | failures: 3 | service: one_test_call* | user: :: After the pause, exactly one call is let through.",
        "breaker: closed+ | failures: 0 | service: ok+ | user: paid+ :: It works. Back to normal.",
        "breaker: closed+ :: !!A part that is broken should fail quickly, so that it does not take the others with it.",
    ], "now|good|bad|trying");

    flow("mern-checkout", "One order, from the click to the email", "b:Browser@0,0.9 s:Server@1.35,0.9 m:MongoDB@2.8,0 p:Payment@2.8,1.9 o:Outbox_relay@4.25,0 e:Email@4.25,1.9", "b>s s>m b>p p>s m>o o>e", [
        "b* b>s* s* m p o e b=key_k1 :: Ann clicks \"Buy\". The browser sends the cart and a key.",
        "b s+ s>m* m* p o e m=stock-1,_reserved :: One transaction: take the books, create the order as `reserved`.",
        "b* m+ s+ b>p* p* o e m=reserved b=pays :: Ann pays at the payment service.",
        "b* b=\"success\" m? m=still_reserved p s o e :: She comes back with \"success\". We show \"checking\", because this is only a claim.",
        "p* p>s* s* p>s=signed_webhook b m o e m=reserved :: The payment service reports directly to the server, with a signature.",
        "s+ s>m* m* m=paid_+_note p+ b o e :: One transaction: the state becomes `paid`, and a note goes into the outbox.",
        "b+ b=shows_\"paid\" m+ m=paid m>o* o* s p e :: The page sees the new state. The relay finds the note.",
        "o+ o>e* e+ m=paid b+ s p e=one_email :: The confirmation goes out, once.",
        "b+ s+ m+ p+ o+ e+ :: !!Four small steps. Each can be repeated, and each leaves its result in the database.",
    ], { px: 162, legend: "active|done||not certain yet" });

    seq("q-state-race", "Webhook and cancellation at the same moment", "Webhook|orders: k1|Job", [
        "@1 state: reserved :: The order is reserved. The 15 minutes are just over.",
        "0>1 reserved -> paid ? :: The webhook wants to set it to `paid`.",
        "2>1 reserved -> cancelled ? :: In the same moment, the job wants to cancel it.",
        "@1 one after the other :: MongoDB puts changes to one document in a line.",
        "1>0 matched: 1 :: The webhook was first. The state is now `paid`.",
        "1>2 matched: 0 :: The job demands `state: reserved`. That is no longer true, so nothing happens.",
        "@2 return, stock stays :: The job sees 0 and does not give the books back.",
        "@1 state: paid :: !!The filter is the rule, and the database is the referee.",
    ], { gap: 260 });

    flow("mern-playbook", "From a sentence to a solution", "t:Task@0,0.7 n:Numbers@1.2,0.7 b:Three_boxes@2.45,0.7 s:Simple_version@3.85,0.7 w:What_if?@5.25,0.7 r:Repair@5.25,2", "t>n n>b b>s s>w w>r r>w", [
        "t* n b s w r r>w~ t=\"count_the_views\" :: A task, half a sentence long.",
        "t+ t>n* n* b s w r r>w~ n=50_per_second :: First the numbers: how many, how often, how exact?",
        "t+ n+ n>b* b* s w r r>w~ b=page_->_POST_->_$inc :: Draw the three boxes and what travels between them.",
        "t+ n+ b+ b>s* s* w r r>w~ s=upsert_+_$inc :: The simplest correct version: one atomic update per view.",
        "s+ s>w* w* t+ n+ b+ r r>w~ w=100,000/s? :: Now ask \"what if?\". Twice at once: fine. A crash: fine. A hundred thousand per second: not fine.",
        "w! w>r* r* t+ n+ b+ s+ r>w~ r=collect_in_Redis :: Repair exactly this weakness: collect in Redis and write once per second.",
        "r+ r>w* w* t+ n+ b+ s+ w=enough_for_now? :: Ask again. Do we have 100,000 per second? No, 50. So leave the repair out for now.",
        "t+ n+ b+ s+ w+ r~ w>r~ r>w~ :: !!The simple version wins, and you know exactly when it will stop being enough.",
    ], { px: 148, legend: "thinking|decided|weakness" });

    grid("mern-which-picture", "From the symptom to the picture", [
        "symptom,picture,what to look for; wrong now and then,?,?; all slow at once,?,?; one query slow,?,?; old data,?,? :: Four problems. Which picture helps?",
        "symptom,picture,what to look for; wrong now and then,timeline: 2 columns*,await between read and write*; all slow at once,?,?; one query slow,?,?; old data,?,? :: \"Now and then\" smells like a race: two columns, time runs down.",
        "symptom,picture,what to look for; wrong now and then,timeline: 2 columns+,await between read and write; all slow at once,one lane*,long function*; one query slow,?,?; old data,?,? :: Everything slow at the same time: the lane of the event loop.",
        "symptom,picture,what to look for; wrong now and then,timeline: 2 columns+,await between read and write; all slow at once,one lane+,long function; one query slow,sorted list*,hits not side by side*; old data,?,? :: One slow query: write down ten entries of the index.",
        "symptom,picture,what to look for; wrong now and then,timeline: 2 columns+,await between read and write; all slow at once,one lane+,long function; one query slow,sorted list+,hits not side by side; old data,copy with a date*,who deletes it?* :: Old data: where are the copies, and who throws them away?",
        "symptom,picture,what to look for; wrong now and then,timeline: 2 columns+,await between read and write+; all slow at once,one lane+,long function+; one query slow,sorted list+,hits not side by side+; old data,copy with a date+,who deletes it?+ :: Each picture comes with one question.",
        "symptom,picture,what to look for; wrong now and then,timeline: 2 columns+,await between read and write+; all slow at once,one lane+,long function+; one query slow,sorted list+,hits not side by side+; old data,copy with a date+,who deletes it?+ :: !!Choose the picture by the symptom. Then the sentence that is not true shows you the bug.",
    ], "choosing|chosen");

    rows("mern-rules", "Check a route with rules of thumb", [
        "route: GET_/orders | queries: ? | read/result: ? | list: ? | time: ? :: A route from a review. Check one rule after the other.",
        "route: GET_/orders | queries: 41!  | read/result: ? | list: ? | time: 220_ms :: 41 queries for 40 lines: N+1.",
        "route: GET_/orders | queries: 2+ | read/result: ? | list: ? | time: 60_ms :: Collect the IDs and ask with `$in`: two queries.",
        "route: GET_/orders | queries: 2+ | read/result: 300_:_1! | list: ? | time: 60_ms :: `explain`: 300 documents read for each result.",
        "route: GET_/orders | queries: 2+ | read/result: 1_:_1+ | list: ? | time: 9_ms :: An index on customer and date.",
        "route: GET_/orders | queries: 2+ | read/result: 1_:_1+ | list: no_limit! | time: 9_ms :: And what about the customer with 60,000 orders? There is no `limit`.",
        "route: GET_/orders | queries: 2+ | read/result: 1_:_1+ | list: limit_20,_cursor+ | time: 6_ms :: 20 per page, with a cursor.",
        "route: GET_/orders+ | time: 220_->_6_ms+ :: !!Three rules, five minutes, 36 times faster. Rules of thumb show where to look first.",
    ], "now|fine|breaks a rule");

    flow("mern-final-map", "The complete picture", "u:Browser@0,0.9 c:CDN@1.15,0.9 a:API_x3@2.3,0.9 r:Redis@3.6,0 m:MongoDB_x3@3.6,0.9 q:Queue@3.6,1.8 w:Worker@4.85,1.8 s:Storage@1.15,2.1", "u>c c>a a>r a>m a>q q>w w>m u>s", [
        "u* c a r m q w s :: You know every box now. A visitor opens the shop.",
        "u+ u>c* c* a r m q w s c=files,_public_lists :: The CDN delivers files and public answers.",
        "u+ c+ c>a* a* r m q w s a=session,_schema,_owner :: The API checks: who, what, whose. Three copies, none of which remembers anything.",
        "a+ a>r* r* u+ c+ m q w s r=copies_with_TTL :: Is there a copy in Redis?",
        "a+ r+ a>m* m* u+ c+ q w s m=indexes,_transactions :: If not, ask the truth: MongoDB, with the right index.",
        "a+ m+ r+ a>q* q* u+ c+ w s q=at_least_once :: What can wait goes into the queue.",
        "q+ q>w* w* w>m* a+ m+ r+ u+ c+ s w=mail,_invoice :: The worker does it, repeats it if necessary, and writes down the result.",
        "u* u>s* s* a+ c+ r+ m+ q+ w+ s=presigned_upload :: Large files go directly into the storage.",
        "u+ c+ a+ r+ m+ q+ w+ s+ :: !!You do not need all of this on the first day. Start with three boxes, and add the next one when a number asks for it.",
    ], { px: 148, legend: "active|done" });
});
